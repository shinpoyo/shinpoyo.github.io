// 100人行列：ずらっと並んで来る人たちに、まとめて道を譲らせる。画面には依存しない
// 1 人ひとりの駆け引きは Encounter のまま。自分の行動は、届く範囲（CROWD.range）の全員に同時に効く
import { WORLD, TYPES, LEVELS, CROWD, CROWD_RANKS } from './data.js';
import { Encounter, ACT, makeRng } from './logic.js';

export class Crowd {
  constructor({ seed = Date.now(), level = 'normal', count = CROWD.count } = {}) {
    this.seed = Math.floor(seed) % 2147483647 || 1;
    this.rng = makeRng(this.seed);
    this.mode = 'crowd';
    this.level = LEVELS[level] ? level : 'normal';
    this.practice = null;
    this.count = count;
    this.lives = Infinity;
    this.maxLives = 0;
    this.index = 0; // 決着がついた人数
    this.score = 0;
    this.wins = 0;
    this.combo = 0;
    this.maxCombo = 0;
    this.maxGroup = 0;
    this.fails = { bump: 0, brush: 0 };
    this.history = [];
    this.act = null; // 自分がいま行っている行動
    this.seq = 0; // 行動の通し番号（まとめて避けさせたかを数える）
    this.groups = {};
    this.stagger = 0; // ぶつかってよろけている時間
    this.events = [];
    this.t = 0;
    const lv = LEVELS[this.level];
    const rng = this.rng;
    const pool = Object.entries(CROWD.weights);
    const total = pool.reduce((s, [, w]) => s + w, 0);
    const pick = () => {
      let r = rng() * total;
      for (const [id, w] of pool) if ((r -= w) < 0) return id;
      return pool[0][0];
    };
    this.walkers = [];
    let d = WORLD.spawnD;
    let prev = null;
    for (let i = 0; i < count; i++) {
      let type = pick();
      if (type === prev && rng() < 0.6) type = pick(); // 同じ人が続きすぎないように
      prev = type;
      const w = new Encounter(type, { rng, pace: lv.pace, needMul: lv.need * CROWD.need });
      w.crowd = this;
      w.no = i;
      w.d = d;
      // 左右に少しずつずらして並ぶ（ジグザグ気味にすると、後ろの人まで見える）
      w.x = w.tx = (i % 2 ? 1 : -1) * CROWD.sway * (0.35 + 0.65 * rng());
      this.walkers.push(w);
      d += CROWD.gap[0] + rng() * (CROWD.gap[1] - CROWD.gap[0]);
    }
  }

  get playerR() {
    return this.act && ACT[this.act.id].wide ? WORLD.armsR : WORLD.bodyR;
  }
  get playerV() {
    return WORLD.playerSpeed;
  }
  get lv() {
    return LEVELS[this.level];
  }
  get pace() {
    return this.lv.pace;
  }
  get over() {
    return this.index >= this.count;
  }
  canAct() {
    return !this.act && !this.over;
  }
  inRange(w) {
    return !w.result && w.d > WORLD.contactD && w.d <= CROWD.range;
  }
  // いちばん前の、まだ決着がついていない人
  get front() {
    let f = null;
    for (const w of this.walkers) if (!w.result && (!f || w.d < f.d)) f = w;
    return f;
  }

  doAction(id) {
    if (!this.canAct() || !ACT[id]) return false;
    this.seq++;
    this.act = { id, t: 0, dur: ACT[id].dur, seq: this.seq };
    for (const w of this.walkers) {
      if (!this.inRange(w)) continue;
      if (w.T.silent && w.d > CROWD.toughNear) continue; // 強気な人は、目の前でやられないかぎり気にしない
      w.act = null;
      w.doAction(id);
    }
    this.events.push({ type: 'act', id });
    return true;
  }

  step(dt) {
    this.t += dt;
    if (this.act && (this.act.t += dt) >= this.act.dur) {
      this.events.push({ type: 'actEnd', id: this.act.id });
      this.act = null;
    }
    if (this.stagger > 0) this.stagger -= dt;
    // 前の人に追いついたら、後ろで待つ（すり抜けない）
    const ws = this.walkers;
    for (let i = 0; i < ws.length; i++) {
      const w = ws[i];
      w.cap = Infinity;
      for (let j = i - 1; j >= 0 && j >= i - 4; j--) {
        const a = ws[j];
        const gap = w.d - a.d;
        if (gap < 0 || Math.abs(a.x - w.x) > 0.6) continue;
        if (gap < CROWD.follow) w.cap = Math.min(w.cap, Math.max(0, a.nv) * (gap < CROWD.follow * 0.7 ? 0.5 : 1));
        break;
      }
    }
    for (const w of ws) {
      w.step(dt);
      if (!w.events.length) continue;
      for (const ev of w.events) this.onWalker(ev, w);
      w.events.length = 0;
    }
    // 通り過ぎた人は外す
    if (ws.length && ws[0].done) this.walkers = ws.filter((w) => !w.done);
  }

  onWalker(ev, w) {
    if (ev.type === 'act' || ev.type === 'actEnd') return;
    if (ev.type === 'commit' && w.groupSeq) {
      const k = (this.groups[w.groupSeq] = (this.groups[w.groupSeq] || 0) + 1);
      w.groupK = k;
      if (k >= 2) {
        this.maxGroup = Math.max(this.maxGroup, k);
        this.events.push({ type: 'group', k, w });
      }
    }
    if (ev.type === 'success' || ev.type === 'fail') this.record(w);
    this.events.push({ ...ev, w });
  }

  record(w) {
    this.index++;
    if (w.result === 'success') {
      this.combo++;
      this.maxCombo = Math.max(this.maxCombo, this.combo);
      if (w.groupK >= 2) w.bonuses.push({ id: 'group', label: `${w.groupK}人まとめて`, pts: CROWD.group * (w.groupK - 1) });
      if (this.combo >= 2) w.bonuses.push({ id: 'combo', label: `${this.combo}連続`, pts: CROWD.combo * Math.min(this.combo, CROWD.comboMax) });
      w.points = w.bonuses.reduce((s, b) => s + b.pts, 0);
      this.score += w.points;
      this.wins++;
    } else {
      if (this.combo >= 5) this.events.push({ type: 'comboBreak', combo: this.combo });
      this.combo = 0;
      this.fails[w.failType] = (this.fails[w.failType] || 0) + 1;
      this.stagger = 0.5;
    }
    this.history.push({ type: w.type, result: w.result, failType: w.failType, points: w.points });
  }

  rank() {
    return CROWD_RANKS.find((r) => this.wins >= r.min);
  }

  // 自分の絵の動き（1 人勝負の Encounter と同じ形）
  get playerView() {
    return { px: 0, act: this.act, result: this.stagger > 0 ? 'fail' : null, failType: 'bump', post: 0.5 - this.stagger };
  }
}
