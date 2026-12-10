// CPU の考え方
// 出せる手をすべて試し、「そのあと自分の攻撃が終わった盤面」を点数にして一番よい手をえらぶ。
// 相手の次の攻撃でどれだけ痛いか（threat）も点数に入れる。強さで読みの深さや迷いが変わる。

import { RULES } from './rules.js';
import { targetsFor, playCard, attackPhase, has } from './engine.js';
import { clone } from './util.js';

export const AI_LEVELS = {
  easy: { random: 0.3, pass: 0.1, threat: 0.25, face: 1.0, lookahead: false },
  normal: { random: 0, pass: 0, threat: 0.6, face: 1.1, lookahead: false },
  hard: { random: 0, pass: 0, threat: 0.85, face: 1.2, lookahead: true },
};

const LANES = [...Array(RULES.lanes).keys()];

export function legalActions(st, pi) {
  const acts = [];
  const hand = st.players[pi].hand;
  for (let hi = 0; hi < hand.length; hi++) {
    for (const t of targetsFor(st, pi, hi)) acts.push({ hi, t });
  }
  return acts;
}

/** ユニット 1 体の価値 */
export function unitValue(u) {
  if (!u || u.hp <= 0) return 0;
  let v = 1 + u.atk * 1.0 + u.hp * 0.7;
  if (has(u, 'fly')) v += u.atk * 0.5;
  if (has(u, 'double')) v += u.atk * 0.9;
  if (has(u, 'poison')) v += 2.5;
  if (has(u, 'pierce')) v += 0.4;
  if (has(u, 'sweep')) v += u.atk * 0.4;
  if (has(u, 'drain')) v += u.atk * 0.3;
  if (u.shield) v += 1.5;
  if (has(u, 'armor')) v += 1.5;
  if (has(u, 'grow')) v += 2;
  if (has(u, 'regen')) v += 1;
  for (const f of u.fx || []) {
    if (f.on === 'start') v += 2;
    if (f.on === 'death') v += 2;
  }
  if (u.frozen) v -= u.atk * 0.6;
  return v;
}

/** 相手のユニット u が自分のユニット mine をなぐったあとの耐久 */
function hpAfterHits(u, mine) {
  let hp = mine.hp;
  let shield = mine.shield;
  const hits = has(u, 'double') ? 2 : 1;
  for (let i = 0; i < hits && hp > 0; i++) {
    if (shield) {
      shield = false;
      continue;
    }
    const d = Math.max(0, u.atk - (has(mine, 'armor') ? 1 : 0));
    if (d > 0 && has(u, 'poison')) hp = 0;
    else hp -= d;
  }
  return hp;
}

/** 盤面の点数（pi から見て） */
export function evaluate(st, pi, cfg = AI_LEVELS.normal) {
  if (st.winner !== null) return st.winner === pi ? 1e6 : st.winner === 'draw' ? -5e5 : -1e6;
  const me = st.players[pi];
  const op = st.players[1 - pi];
  let s = me.hp * 1.0 - op.hp * cfg.face;
  if (op.hp <= 6) s -= op.hp * 0.8;
  if (me.hp <= 6) s += me.hp * 0.8;

  for (const u of me.lanes) s += unitValue(u);
  for (const u of op.lanes) s -= unitValue(u);

  // 相手の次の攻撃
  let toMe = 0;
  let loss = 0;
  for (const l of LANES) {
    const u = op.lanes[l];
    if (!u || u.atk <= 0 || u.frozen) continue;
    const hits = has(u, 'double') ? 2 : 1;
    const mine = me.lanes[l];
    if (has(u, 'fly') || !mine) {
      toMe += u.atk * hits;
    } else {
      const hp = hpAfterHits(u, mine);
      if (hp <= 0) {
        loss += unitValue(mine);
        if (has(u, 'pierce')) toMe += Math.max(0, -hp);
      } else {
        loss += (mine.hp - hp) * 0.4;
      }
    }
  }
  const lethal = toMe >= me.hp ? 40 : 0;
  s -= cfg.threat * (toMe + lethal + loss * 0.8);

  // 自分の次の攻撃（相手がふさぐかもしれないので軽め）
  let pressure = 0;
  for (const l of LANES) {
    const u = me.lanes[l];
    if (!u || u.atk <= 0) continue;
    if (has(u, 'fly') || !op.lanes[l]) pressure += u.atk * (has(u, 'double') ? 2 : 1);
  }
  s += pressure * 0.25;

  s += Math.min(me.hand.length, 6) * 0.6;
  return s;
}

/** その盤面で自分の攻撃まで進めた点数 */
function scoreEnd(st, pi, cfg) {
  if (st.winner !== null) return evaluate(st, pi, cfg);
  const c = clone(st);
  attackPhase(c);
  return evaluate(c, pi, cfg);
}

/**
 * 次の 1 手を決める。null ならターン終了
 * @param {object} st 対戦の状態（書きかえない）
 * @param {number} pi CPU の番号
 * @param {'easy'|'normal'|'hard'} level
 */
export function chooseAction(st, pi, level = 'normal', rnd = Math.random) {
  const cfg = AI_LEVELS[level] || AI_LEVELS.normal;
  const acts = legalActions(st, pi);
  if (!acts.length) return null;
  if (cfg.pass && rnd() < cfg.pass) return null;
  if (cfg.random && rnd() < cfg.random) return acts[Math.floor(rnd() * acts.length)];

  let best = null;
  let bestScore = scoreEnd(st, pi, cfg) + 0.05;
  for (const a of acts) {
    const c = clone(st);
    playCard(c, pi, a.hi, a.t);
    let sc = scoreEnd(c, pi, cfg);
    if (cfg.lookahead && c.winner === null) {
      for (const b of legalActions(c, pi)) {
        const c2 = clone(c);
        playCard(c2, pi, b.hi, b.t);
        sc = Math.max(sc, scoreEnd(c2, pi, cfg) - 0.01);
      }
    }
    if (sc > bestScore) {
      bestScore = sc;
      best = a;
    }
  }
  return best;
}

/** CPU のターンの手をすべて決めて打つ（シミュレーション用。画面は 1 手ずつ chooseAction を使う） */
export function playTurn(st, pi, level, rnd = Math.random) {
  const events = [];
  for (let guard = 0; guard < 20; guard++) {
    const a = chooseAction(st, pi, level, rnd);
    if (!a) break;
    events.push(...playCard(st, pi, a.hi, a.t));
    if (st.winner !== null) break;
  }
  return events;
}
