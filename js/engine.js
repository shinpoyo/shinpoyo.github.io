// 対戦のルール（DOM に触らない。画面は返ってくるイベントを見てアニメーションする）
//
// 流れ：beginTurn（ターン開始時の効果・エネルギー・ドロー）→ playCard を好きなだけ
//       → endTurn（自分のユニットが左のレーンから順に攻撃 → 相手のターンへ）
//
// ユニットは出したターンから攻撃する。正面に敵ユニットがいればそれを、いなければ相手を攻撃する。
// 攻撃は「攻撃する側だけ」がダメージを与える（反撃はない）。

import { RULES } from './rules.js';
import { cardStats } from './cards.js';
import { shuffle } from './util.js';

const LANES = [...Array(RULES.lanes).keys()];

export const has = (u, kw) => !!u && u.kw.includes(kw);

function emit(st, e) {
  st.ev.push(e);
}

function flush(st) {
  const e = st.ev;
  st.ev = [];
  return e;
}

export const unitRef = (u) => ({ kind: 'unit', uid: u.uid, p: u.owner, lane: u.lane });

export function snap(u) {
  return {
    uid: u.uid, k: u.k, id: u.id, sup: u.sup, owner: u.owner, lane: u.lane, name: u.name, cost: u.cost,
    atk: u.atk, hp: u.hp, maxHp: u.maxHp, kw: [...u.kw], shield: u.shield, frozen: u.frozen, token: !!u.token,
  };
}

function alive(st, u) {
  return !!u && u.hp > 0 && st.players[u.owner].lanes[u.lane] === u;
}

/**
 * 対戦を作る
 * @param {object} o
 * @param {Array<Array<{id,sup,k}>>} o.decks [自分, 相手]
 * @param {number} [o.first] 先攻（0 か 1）
 * @param {number[]} [o.hp]
 * @param {Function} [o.rnd]
 */
export function createBattle({ decks, first = 0, hp = [RULES.heroHp, RULES.heroHp], rnd = Math.random }) {
  const st = {
    turn: 0,
    active: first,
    first,
    winner: null,
    uid: 1,
    players: [],
    ev: [],
    stats: [0, 1].map(() => ({ dealt: 0, healed: 0, played: 0, kills: 0, byCard: {} })),
  };
  for (let i = 0; i < 2; i++) {
    const deck = decks[i].map((c, j) => ({ id: c.id, sup: !!c.sup, k: c.k ?? `${i}-${j}` }));
    shuffle(deck, rnd);
    st.players.push({
      hp: hp[i], maxHp: hp[i], energy: 0, maxEnergy: 0,
      deck, hand: [], grave: [], lanes: LANES.map(() => null), fatigue: 0, turns: 0,
    });
  }
  for (let i = 0; i < 2; i++) {
    const n = i === first ? RULES.startHand[0] : RULES.startHand[1];
    for (let j = 0; j < n; j++) drawCard(st, i);
  }
  st.ev = [];
  return st;
}

// ---------------------------------------------------------------- 基本の処理

function drawCard(st, pi) {
  const p = st.players[pi];
  if (!p.deck.length) {
    p.fatigue++;
    emit(st, { t: 'fatigue', p: pi, n: p.fatigue });
    damageHero(st, pi, p.fatigue, null);
    return null;
  }
  const c = p.deck.pop();
  if (p.hand.length >= RULES.handMax) {
    p.grave.push(c);
    emit(st, { t: 'burn', p: pi, card: c });
    return null;
  }
  p.hand.push(c);
  emit(st, { t: 'draw', p: pi, card: c, hand: p.hand.length, deck: p.deck.length });
  return c;
}

function credit(st, src, d) {
  if (!src || d <= 0) return;
  const s = st.stats[src.owner];
  s.dealt += d;
  s.byCard[src.k] = (s.byCard[src.k] || 0) + d;
}

/** ユニットにダメージ。実際に入ったダメージを返す */
function damageUnit(st, u, n, src) {
  if (n <= 0 || u.hp <= 0) return 0;
  if (u.shield) {
    u.shield = false;
    emit(st, { t: 'shield', to: unitRef(u) });
    return 0;
  }
  let d = n;
  if (has(u, 'armor')) d = Math.max(0, d - 1);
  if (d <= 0) {
    emit(st, { t: 'block', to: unitRef(u) });
    return 0;
  }
  u.hp -= d;
  emit(st, { t: 'damage', to: unitRef(u), n: d, hp: u.hp });
  credit(st, src, d);
  if (src && src.kw && has(src, 'poison') && u.hp > 0) {
    u.hp = 0;
    emit(st, { t: 'poison', to: unitRef(u) });
  }
  return d;
}

function damageHero(st, pi, n, src) {
  if (n <= 0 || st.winner !== null) return 0;
  const p = st.players[pi];
  p.hp -= n;
  emit(st, { t: 'damage', to: { kind: 'hero', p: pi }, n, hp: p.hp });
  credit(st, src, n);
  checkWin(st);
  return n;
}

function healHero(st, pi, n) {
  const p = st.players[pi];
  const before = p.hp;
  p.hp = Math.min(p.maxHp, p.hp + n);
  const d = p.hp - before;
  if (d > 0) {
    st.stats[pi].healed += d;
    emit(st, { t: 'heal', to: { kind: 'hero', p: pi }, n: d, hp: p.hp });
  }
  return d;
}

function buffUnit(st, u, a = 0, h = 0) {
  u.atk += a;
  u.hp += h;
  u.maxHp += h;
  emit(st, { t: 'buff', to: unitRef(u), a, h, atk: u.atk, hp: u.hp, maxHp: u.maxHp });
}

function freezeUnit(st, u) {
  u.frozen = true;
  emit(st, { t: 'freeze', to: unitRef(u) });
}

function destroyUnit(st, u) {
  u.hp = 0;
  emit(st, { t: 'destroy', to: unitRef(u) });
}

function makeUnit(st, pi, card, s, lane) {
  return {
    uid: st.uid++, k: card.k, id: card.id, sup: !!card.sup, owner: pi, lane, name: s.name, cost: s.cost,
    atk: s.atk, hp: s.hp, maxHp: s.hp, kw: [...s.kw], shield: s.kw.includes('barrier'), frozen: false,
    fx: s.fx, token: !!card.token,
  };
}

function summonToken(st, pi, id, lane) {
  const s = cardStats(id);
  const u = makeUnit(st, pi, { id, sup: false, k: `tok-${st.uid}`, token: true }, s, lane);
  st.players[pi].lanes[lane] = u;
  emit(st, { t: 'summon', p: pi, lane, unit: snap(u), token: true });
  return u;
}

function checkWin(st) {
  if (st.winner !== null) return;
  const [a, b] = st.players;
  if (a.hp <= 0 && b.hp <= 0) st.winner = 'draw';
  else if (a.hp <= 0) st.winner = 1;
  else if (b.hp <= 0) st.winner = 0;
  if (st.winner !== null) emit(st, { t: 'end', winner: st.winner });
}

/** 耐久 0 以下のユニットを場から取りのぞき、「倒れたとき」の効果を出す */
function resolveDeaths(st) {
  for (let guard = 0; guard < 30; guard++) {
    const dead = [];
    for (let pi = 0; pi < 2; pi++) {
      for (const u of st.players[pi].lanes) if (u && u.hp <= 0) dead.push(u);
    }
    if (!dead.length) return;
    for (const u of dead) {
      const p = st.players[u.owner];
      if (p.lanes[u.lane] !== u) continue;
      p.lanes[u.lane] = null;
      st.stats[1 - u.owner].kills++;
      emit(st, { t: 'death', to: unitRef(u), id: u.id });
      let toGrave = !u.token;
      for (const f of u.fx) {
        if (f.on !== 'death') continue;
        if (f.op === 'returnHand') {
          if (p.hand.length < RULES.handMax) {
            const card = { id: u.id, sup: u.sup, k: u.k };
            p.hand.push(card);
            toGrave = false;
            emit(st, { t: 'return', p: u.owner, card, hand: p.hand.length });
          }
        } else {
          runFx(st, f, { pi: u.owner, src: u });
        }
      }
      if (toGrave) p.grave.push({ id: u.id, sup: u.sup, k: u.k });
    }
    if (st.winner !== null) return;
  }
}

// ---------------------------------------------------------------- 効果

function runFx(st, f, ctx) {
  const { pi, src } = ctx;
  const me = st.players[pi];
  const op = st.players[1 - pi];
  const tgt = ctx.target && alive(st, ctx.target) ? ctx.target : null;
  switch (f.op) {
    case 'dmgFront': {
      const t = op.lanes[src.lane];
      if (t) damageUnit(st, t, f.n, null);
      break;
    }
    case 'dmgEnemyUnits':
      for (const t of [...op.lanes]) if (t) damageUnit(st, t, f.n, null);
      break;
    case 'dmgHero':
      damageHero(st, 1 - pi, f.n, src || null);
      break;
    case 'healHero':
      healHero(st, pi, f.n);
      break;
    case 'draw':
      for (let i = 0; i < f.n; i++) drawCard(st, pi);
      break;
    case 'buffAdj':
      for (const l of [src.lane - 1, src.lane + 1]) {
        const t = me.lanes[l];
        if (t) buffUnit(st, t, f.a, f.h);
      }
      break;
    case 'summonAdj':
      for (const l of [src.lane - 1, src.lane + 1]) {
        if (l >= 0 && l < RULES.lanes && !me.lanes[l]) {
          summonToken(st, pi, f.token, l);
          break;
        }
      }
      break;
    case 'summonEmpty':
      for (const l of LANES) if (!me.lanes[l]) summonToken(st, pi, f.token, l);
      break;
    case 'freezeFront': {
      const t = op.lanes[src.lane];
      if (t) freezeUnit(st, t);
      break;
    }
    case 'destroyFront': {
      const t = op.lanes[src.lane];
      if (t) destroyUnit(st, t);
      break;
    }
    case 'dmgTarget':
      if (tgt) damageUnit(st, tgt, f.n, null);
      break;
    case 'freezeTarget':
      if (tgt) freezeUnit(st, tgt);
      break;
    case 'destroyTarget':
      if (tgt) destroyUnit(st, tgt);
      break;
    case 'buffTarget':
      if (tgt) buffUnit(st, tgt, f.a, f.h);
      break;
    case 'giveKw':
      if (tgt) {
        if (!tgt.kw.includes(f.kw)) tgt.kw.push(f.kw);
        if (f.kw === 'barrier') tgt.shield = true;
        emit(st, { t: 'kw', to: unitRef(tgt), kw: f.kw });
      }
      break;
    default:
      throw new Error(`unknown effect: ${f.op}`);
  }
}

// ---------------------------------------------------------------- ターン

/** 手番のプレイヤーのターンをはじめる */
export function beginTurn(st) {
  if (st.winner !== null) return flush(st);
  const pi = st.active;
  const p = st.players[pi];
  st.turn++;
  p.turns++;
  emit(st, { t: 'turn', p: pi, turn: st.turn, n: p.turns });
  for (const l of LANES) {
    const u = p.lanes[l];
    if (!u) continue;
    if (has(u, 'grow')) buffUnit(st, u, 1, 1);
    if (has(u, 'regen') && u.hp < u.maxHp) {
      const n = u.maxHp - u.hp;
      u.hp = u.maxHp;
      emit(st, { t: 'heal', to: unitRef(u), n, hp: u.hp });
    }
    for (const f of u.fx) {
      if (f.on === 'start' && alive(st, u)) {
        emit(st, { t: 'trigger', to: unitRef(u), on: 'start' });
        runFx(st, f, { pi, src: u });
      }
    }
    resolveDeaths(st);
    if (st.winner !== null) return flush(st);
  }
  p.maxEnergy = Math.min(RULES.energyCap, p.maxEnergy + 1);
  p.energy = p.maxEnergy;
  emit(st, { t: 'energy', p: pi, energy: p.energy, max: p.maxEnergy });
  if (!(pi === st.first && p.turns === 1)) drawCard(st, pi);
  return flush(st);
}

/** その手札で選べる対象（出せないときは空） */
export function targetsFor(st, pi, hi) {
  if (st.winner !== null) return [];
  const p = st.players[pi];
  const c = p.hand[hi];
  if (!c) return [];
  const s = cardStats(c.id, c.sup);
  if (s.cost > p.energy) return [];
  if (s.type === 'unit') return LANES.map((lane) => ({ kind: 'lane', lane }));
  if (s.target === 'enemy') {
    return LANES.filter((l) => st.players[1 - pi].lanes[l]).map((lane) => ({ kind: 'enemy', lane }));
  }
  if (s.target === 'ally') {
    return LANES.filter((l) => p.lanes[l]).map((lane) => ({ kind: 'ally', lane }));
  }
  return [{ kind: 'none' }];
}

const sameTarget = (a, b) => a.kind === b.kind && (a.lane ?? -1) === (b.lane ?? -1);

/** カードを使う */
export function playCard(st, pi, hi, target) {
  if (st.winner !== null) return flush(st);
  if (pi !== st.active) throw new Error('not your turn');
  const p = st.players[pi];
  const c = p.hand[hi];
  if (!c) throw new Error('no card');
  if (!targetsFor(st, pi, hi).some((t) => sameTarget(t, target))) throw new Error('illegal target');
  const s = cardStats(c.id, c.sup);
  p.energy -= s.cost;
  p.hand.splice(hi, 1);
  st.stats[pi].played++;
  emit(st, { t: 'play', p: pi, card: c, target, cost: s.cost, energy: p.energy });

  if (s.type === 'unit') {
    const l = target.lane;
    const old = p.lanes[l];
    if (old) {
      p.lanes[l] = null;
      if (!old.token) p.grave.push({ id: old.id, sup: old.sup, k: old.k });
      emit(st, { t: 'leave', to: unitRef(old) });
    }
    const u = makeUnit(st, pi, c, s, l);
    p.lanes[l] = u;
    emit(st, { t: 'summon', p: pi, lane: l, unit: snap(u) });
    for (const f of u.fx) {
      if (f.on !== 'play') continue;
      emit(st, { t: 'trigger', to: unitRef(u), on: 'play' });
      runFx(st, f, { pi, src: u });
      resolveDeaths(st);
      if (st.winner !== null) break;
    }
  } else {
    p.grave.push(c);
    const side = target.kind === 'enemy' ? 1 - pi : pi;
    const t = target.kind === 'enemy' || target.kind === 'ally' ? st.players[side].lanes[target.lane] : null;
    for (const f of s.fx) {
      runFx(st, f, { pi, src: null, target: t });
      resolveDeaths(st);
      if (st.winner !== null) break;
    }
  }
  return flush(st);
}

function strike(st, u, n) {
  const pi = u.owner;
  const ei = 1 - pi;
  const ep = st.players[ei];
  const front = ep.lanes[u.lane];
  if (front && !has(u, 'fly')) {
    emit(st, { t: 'attack', from: unitRef(u), to: unitRef(front), n });
    const before = front.hp;
    const d = damageUnit(st, front, u.atk, u);
    if (has(u, 'drain')) healHero(st, pi, Math.min(d, before));
    if (has(u, 'pierce') && front.hp <= 0 && d > before) damageHero(st, ei, d - before, u);
  } else {
    emit(st, { t: 'attack', from: unitRef(u), to: { kind: 'hero', p: ei }, n });
    const d = damageHero(st, ei, u.atk, u);
    if (has(u, 'drain')) healHero(st, pi, d);
  }
  if (has(u, 'sweep') && st.winner === null) {
    for (const l of [u.lane - 1, u.lane + 1]) {
      const t = ep.lanes[l];
      if (!t) continue;
      const before = t.hp;
      const d = damageUnit(st, t, u.atk, u);
      if (has(u, 'drain')) healHero(st, pi, Math.min(d, before));
    }
  }
  resolveDeaths(st);
}

/** 手番のプレイヤーのユニットが左から順に攻撃する（ターンは渡さない） */
export function attackPhase(st) {
  if (st.winner !== null) return flush(st);
  const pi = st.active;
  const p = st.players[pi];
  emit(st, { t: 'attackPhase', p: pi });
  for (const l of LANES) {
    const u = p.lanes[l];
    if (!u) continue;
    if (u.frozen) {
      u.frozen = false;
      emit(st, { t: 'thaw', to: unitRef(u) });
      continue;
    }
    const strikes = has(u, 'double') ? 2 : 1;
    for (let i = 0; i < strikes; i++) {
      if (st.winner !== null || !alive(st, u) || u.atk <= 0) break;
      strike(st, u, i);
    }
    if (st.winner !== null) break;
  }
  return flush(st);
}

/** ターンを相手に渡し、相手のターンをはじめる */
export function passTurn(st) {
  if (st.winner !== null) return flush(st);
  if (st.turn >= RULES.turnLimit) {
    const [a, b] = st.players;
    st.winner = a.hp === b.hp ? 'draw' : a.hp > b.hp ? 0 : 1;
    emit(st, { t: 'end', winner: st.winner, byLimit: true });
    return flush(st);
  }
  st.active = 1 - st.active;
  return beginTurn(st);
}

/** ターン終了（攻撃 → 相手のターン開始まで） */
export function endTurn(st) {
  const a = attackPhase(st);
  if (st.winner !== null) return a;
  return a.concat(passTurn(st));
}

export function surrender(st, pi) {
  if (st.winner !== null) return flush(st);
  st.winner = 1 - pi;
  emit(st, { t: 'end', winner: st.winner, surrender: true });
  return flush(st);
}

/** いちばんダメージを与えたカード（リザルトの MVP） */
export function mvpOf(st, pi) {
  const by = st.stats[pi].byCard;
  let best = null;
  for (const [k, v] of Object.entries(by)) if (!best || v > best.v) best = { k, v };
  return best;
}
