// すれ違い 1 回分の駆け引き（Encounter）と、10 人勝負の進み方（Run）。画面には依存しない
import { WORLD, SCORE, ACTIONS, TYPES, FIRST_AVOID, RANKS, RANK_OVER } from './data.js';

export const ACT = Object.fromEntries(ACTIONS.map((a) => [a.id, a]));
export const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);

// 再現できる乱数（Park–Miller）
export function makeRng(seed) {
  let s = Math.floor(Math.abs(seed)) % 2147483647 || 1;
  return () => (s = (s * 16807) % 2147483647) / 2147483647;
}

// 距離による効き目：遠いと弱く、近いほど強い
export const reach = (d) => clamp(1.45 - d / 14, 0.3, 1.25);

export class Encounter {
  constructor(type, { rng = Math.random, diff = 0 } = {}) {
    const T = TYPES[type];
    const j = (a) => 1 + (rng() * 2 - 1) * a;
    this.T = T;
    this.type = type;
    this.rng = rng;
    this.speed = T.speed * j(0.05) * (1 + 0.08 * diff);
    this.need = 100 * j(0.06) * (1 + 0.2 * diff); // ゆずり度がこれに届くと、避けると決める
    this.react = Math.max(0.06, T.react * j(0.2));
    this.d = WORLD.spawnD; // 相手との距離
    this.x = (rng() * 2 - 1) * 0.08; // 相手の横の位置（0 が自分の進路）
    this.tx = this.x;
    this.px = 0; // 自分の横の位置（譲ってしまったときだけ動く）
    this.ptx = 0;
    this.pressure = 0;
    this.t = 0;
    this.act = null; // 自分がいま行っている行動
    this.uses = {};
    this.used = [];
    this.committed = false;
    this.commitT = 0;
    this.trigger = null; // 避けると決めたきっかけ（行動 id か 'silent'）
    this.dodging = false;
    this.dodgeD = null; // 避け始めた距離
    this.side = 0;
    this.dodgeSpeed = T.dodgeSpeed;
    this.mag = T.dodgeMag;
    this.freezeT = 0;
    this.froze = false;
    this.distracted = !!T.phone;
    this.attention = 0;
    this.soundNotice = false;
    this.aware = !T.unaware;
    this.block = 0; // 強気な人：なめられている間は無言の圧が効かない
    this.thought = 0;
    this.maxX = 0;
    this.result = null;
    this.failType = null;
    this.bonuses = [];
    this.points = 0;
    this.post = 0;
    this.playerV = WORLD.playerSpeed;
    this.done = false;
    this.events = [];
    this.lastAct = null; // 直前の行動（不思議な人はこれと同じだとマネして終わる）
    this.usedIds = new Set();
    this.copyQ = null; // マネ・踊り返しの予約
    this.npcAct = null; // 相手が今している動き（マネ・踊り返し）
    this.hyped = false;
    this.triggerVariety = 0;
  }

  get ratio() {
    return clamp(this.pressure / this.need, 0, 1);
  }
  get playerR() {
    return this.act && ACT[this.act.id].wide ? WORLD.armsR : WORLD.bodyR;
  }
  canAct() {
    return !this.result && !this.act;
  }
  emit(type, data = {}) {
    this.events.push({ type, ...data });
  }

  doAction(id) {
    if (!this.canAct() || !ACT[id]) return false;
    const A = ACT[id];
    const n = this.uses[id] || 0;
    this.uses[id] = n + 1;
    const variety = [...this.usedIds].filter((x) => x !== id).length; // これより前に使った、ちがう行動の数
    this.act = { id, t: 0, dur: A.dur, hab: 0.55 ** n, first: true, noticeMult: null, prev: this.lastAct, variety };
    this.lastAct = id;
    this.usedIds.add(id);
    const c = this.T.copies;
    if (c && (c === 'all' || c.includes(id)) && !this.result) this.copyQ = { id, t: 0.35 };
    this.used.push({ id, d: this.d });
    this.emit('act', { id });
    return true;
  }

  step(dt) {
    const T = this.T;
    this.t += dt;
    if (this.act) this.tickAction(dt);

    // マネ・踊り返し
    if (this.copyQ && (this.copyQ.t -= dt) <= 0) {
      if (!this.result && !this.dodging && this.freezeT <= 0) {
        this.npcAct = { id: this.copyQ.id, t: 0, dur: ACT[this.copyQ.id].dur };
        this.emit('copy', { id: this.copyQ.id });
      }
      this.copyQ = null;
    }
    if (this.npcAct && ((this.npcAct.t += dt) >= this.npcAct.dur || this.dodging || this.result)) this.npcAct = null;

    if (!this.result) {
      if (this.block > 0) this.block -= dt;
      if (T.phone && !this.distracted && !this.committed) {
        this.attention -= dt;
        if (this.attention <= 0 && !this.act) {
          this.distracted = true;
          this.emit('unnotice');
        }
      }
      if (T.silent && !this.committed) {
        if (!this.act && this.block <= 0) {
          const c = clamp((T.silent.far - this.d) / (T.silent.far - T.silent.near), 0, 1);
          this.pressure += T.silent.rate * (this.need / 100) * c * dt; // 難しくなっても、待てば同じ距離で効く
          if (this.pressure >= this.need) this.commit('silent');
        }
        const r = this.ratio;
        if (this.thought < 1 && r > 0.35) {
          this.thought = 1;
          this.emit('think', { level: 1 });
        } else if (this.thought === 1 && r > 0.72) {
          this.thought = 2;
          this.emit('think', { level: 2 });
        }
      }
      if (this.freezeT > 0) {
        this.freezeT -= dt;
        if (this.freezeT <= 0) {
          this.commitT = 0;
          this.dodgeSpeed = T.dodgeSpeed * 1.3;
          this.mag = Math.max(this.mag, 1.55);
          this.emit('unfreeze');
        }
      } else if (this.committed && !this.dodging) {
        this.commitT -= dt;
        if (this.commitT <= 0) this.startDodge();
      }
      // 両手を広げられたら、避けている途中でも幅を合わせる
      if (this.dodging) {
        const need = this.playerR + T.r + 0.08;
        if (Math.abs(this.tx) < need) this.tx = this.side * Math.min(WORLD.walkHalf, need);
      }
    }

    // 前後の動き
    let pv = WORLD.playerSpeed;
    let nv = this.freezeT > 0 ? 0 : this.speed;
    if (this.result) {
      this.post += dt;
      if (this.failType === 'bump' || this.failType === 'brush') {
        if (this.post < 0.3) {
          pv = -0.7;
          nv = -0.9;
        } else if (this.post < 1.0 || Math.abs(this.x) < 0.6) {
          pv = 0;
          nv = 0;
          if (this.post >= 1.0 && !this.dodging) {
            this.dodging = true;
            this.dodgeSpeed = 2;
            this.tx = this.side * 0.95;
          }
        }
      } else if (this.failType === 'yield') {
        this.ptx = this.d > -1.2 ? this.yieldSide * 0.9 : 0;
      }
    }
    this.playerV = pv;
    this.d -= (pv + nv) * dt;

    // 横の動き
    const sp = this.dodging ? this.dodgeSpeed : 1.2;
    this.x += clamp(this.tx - this.x, -sp * dt, sp * dt);
    this.px += clamp(this.ptx - this.px, -3.2 * dt, 3.2 * dt);
    this.maxX = Math.max(this.maxX, Math.abs(this.x));

    if (!this.result) {
      // 動く気配のない相手が目の前まで来たら、思わず譲ってしまう
      if (this.d <= WORLD.yieldD && !this.committed && this.aware && !this.distracted && this.freezeT <= 0) this.fail('yield');
      else if (this.d <= WORLD.contactD) this.resolve();
    }
    if (this.result && this.d < WORLD.doneD) this.done = true;
  }

  tickAction(dt) {
    const a = this.act;
    const A = ACT[a.id];
    const t0 = a.t;
    a.t += dt;
    const w0 = A.win[0] * A.dur;
    const w1 = A.win[1] * A.dur;
    const ov = Math.min(a.t, w1) - Math.max(t0, w0);
    if (ov > 0 && !this.result) this.pulse(a, A, ov / (w1 - w0));
    if (a.t >= a.dur) {
      this.act = null;
      this.emit('actEnd', { id: a.id });
    }
  }

  pulse(a, A, frac) {
    const T = this.T;
    const first = a.first;
    a.first = false;
    let m = T.mult[A.id];
    if (T.phone) {
      if (this.distracted) {
        if (A.kind !== 'sound') {
          if (first) this.emit('ignored', { id: A.id });
          return;
        }
        this.distracted = false;
        this.soundNotice = true;
        a.noticeMult = T.phone.sound[A.id];
        if (first) this.emit('notice', { id: A.id });
      }
      if (a.noticeMult != null) m = a.noticeMult;
      this.attention = T.phone.attention;
    }
    this.aware = true;
    if (T.mimic) m = a.prev === A.id ? 0 : m * (1 + T.mimic.variety * a.variety);
    if (first) {
      if (a.noticeMult == null) this.emit('react', { id: A.id, kind: T.mimic && a.prev === A.id ? 'copied' : this.kindOf(A, m) });
      if (T.hype && A.id === 'dance' && !this.hyped && this.d > T.hype.d) {
        this.hyped = true;
        this.speed *= T.hype.speed;
        this.need *= T.hype.need;
        this.emit('hype');
      }
      if (T.provoke && A.id === 'arms') {
        this.need *= T.provoke;
        this.emit('provoke');
      }
      if (T.freeze && A.startle && !this.froze && !this.committed && this.d < T.freeze.maxD) {
        this.froze = true;
        this.freezeT = T.freeze.dur;
        this.pressure = Math.max(this.pressure, this.need);
        this.commit(A.id);
        this.emit('freeze');
      }
    }
    if (m < 0 && T.silent) this.block = Math.max(this.block, a.dur - a.t + T.silent.block);
    this.pressure = Math.max(0, this.pressure + A.power * m * reach(this.d) * a.hab * frac);
    if (!this.committed && this.pressure >= this.need) this.commit(A.id);
  }

  kindOf(A, m) {
    if (this.T.match === A.id) return 'match';
    if (m < 0) return 'bad';
    if (m >= 1.8) return 'strong';
    if (m >= 0.9) return 'ok';
    return 'weak';
  }

  commit(trigger) {
    const T = this.T;
    const A = ACT[trigger];
    this.committed = true;
    this.trigger = trigger;
    this.triggerVariety = this.act ? this.act.variety : 0;
    this.commitT = this.react;
    let mag = T.dodgeMag;
    if (A && A.startle && !T.silent) mag *= 1.45; // びっくりして大きく避ける
    if ((A && A.wide) || (this.act && ACT[this.act.id].wide)) mag = Math.max(mag, T.wideMag || 1.32);
    this.mag = clamp(mag, 0.6, WORLD.walkHalf);
    this.emit('commit', { trigger });
  }

  startDodge() {
    this.dodging = true;
    this.dodgeD = this.d;
    this.side = Math.abs(this.x) > 0.04 ? Math.sign(this.x) : this.rng() < 0.5 ? -1 : 1;
    this.tx = this.side * this.mag;
    this.emit('dodge', { side: this.side });
  }

  resolve() {
    const clear = this.playerR + this.T.r;
    if (Math.abs(this.x) >= clear - 0.02) this.succeed();
    else this.fail(this.dodging && this.freezeT <= 0 && !this.distracted ? 'brush' : 'bump');
  }

  succeed() {
    const b = [{ id: 'base', label: '成功', pts: SCORE.base }];
    const dd = this.dodgeD;
    if (dd != null && dd < WORLD.edgeD) b.push({ id: 'edge', label: 'ギリギリ', pts: SCORE.edge });
    else if (dd != null && dd < WORLD.justD) b.push({ id: 'just', label: '直前', pts: SCORE.just });
    if (Math.max(this.maxX, Math.abs(this.tx)) >= WORLD.bigX) b.push({ id: 'big', label: '大きく避けた', pts: SCORE.big });
    if (this.matched()) b.push({ id: 'match', label: this.T.matchLabel, pts: SCORE.match });
    this.result = 'success';
    this.bonuses = b;
    this.points = b.reduce((s, x) => s + x.pts, 0);
    this.emit('success', { points: this.points });
  }

  matched() {
    const m = this.T.match;
    if (m === 'silent') return this.used.length === 0;
    if (m === 'combo') return this.soundNotice && !!ACT[this.trigger] && ACT[this.trigger].kind === 'look';
    if (m === 'skip') return this.trigger === 'skip' && !this.froze;
    if (m === 'variety') return !!ACT[this.trigger] && this.triggerVariety >= 2;
    return this.trigger === m;
  }

  fail(type) {
    this.result = 'fail';
    this.failType = type;
    this.points = 0;
    this.freezeT = 0;
    if (type === 'yield') {
      this.yieldSide = this.x > 0 ? -1 : 1;
      this.ptx = this.yieldSide * 0.9;
    } else if (!this.side) {
      this.side = Math.abs(this.x) > 0.02 ? Math.sign(this.x) : this.rng() < 0.5 ? -1 : 1;
    }
    this.emit('fail', { failType: type });
  }
}

// 10 人勝負（practice を渡すと、その相手だけが出続ける練習）
export class Run {
  constructor({ seed = Date.now(), count = 10, lives = 3, practice = null } = {}) {
    this.seed = Math.floor(seed) % 2147483647 || 1;
    this.rng = makeRng(this.seed);
    this.practice = practice;
    this.count = practice ? Infinity : count;
    this.maxLives = lives;
    this.lives = practice ? Infinity : lives;
    this.index = 0;
    this.score = 0;
    this.wins = 0;
    this.history = [];
    this.order = practice ? [] : buildOrder(this.rng, count);
  }
  nextType() {
    return this.practice || this.order[this.index];
  }
  spawn() {
    const diff = this.practice ? 0 : clamp((this.index - 4) / 5, 0, 1);
    return new Encounter(this.nextType(), { rng: this.rng, diff });
  }
  record(enc) {
    this.index++;
    this.history.push({ type: enc.type, result: enc.result, failType: enc.failType, points: enc.points, bonuses: enc.bonuses.map((b) => b.label) });
    if (enc.result === 'success') {
      this.score += enc.points;
      this.wins++;
    } else this.lives--;
  }
  get over() {
    return this.lives <= 0 || this.index >= this.count;
  }
  rank() {
    if (this.lives <= 0) return RANK_OVER;
    return RANKS.find((r) => this.score >= r.min);
  }
  toJSON() {
    return { seed: this.seed, index: this.index, lives: this.lives, score: this.score, wins: this.wins, history: this.history, order: this.order };
  }
  static from(o) {
    const r = new Run({ seed: o.seed + o.index * 7919 });
    Object.assign(r, { index: o.index, lives: o.lives, score: o.score, wins: o.wins, history: o.history, order: o.order });
    return r;
  }
}

// 10 人の並び：7 種類を「袋」に入れてシャッフルし、袋が空になったら入れ直す。
// 1 勝負でいろいろな相手に会え、同じ相手が続くこともない。
// 1 人目だけは、ふつうの攻め方が通じない相手（強気・不思議な人）を避ける。
function buildOrder(rng, count) {
  const all = Object.keys(TYPES);
  const shuffle = (a) => {
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };
  const out = [];
  let bag = [];
  while (out.length < count) {
    if (!bag.length) bag = shuffle(all.slice());
    const prev = out[out.length - 1];
    let i = bag.findIndex((t) => t !== prev && !(out.length === 0 && FIRST_AVOID.includes(t)));
    if (i < 0) i = 0;
    out.push(bag.splice(i, 1)[0]);
  }
  return out;
}
