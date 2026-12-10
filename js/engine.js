// デートスポット対決エンジン（DOM に触らない純粋ロジック）
//
// 流れ：
//   createBattle() → 3 つのデートスポットを選び、両者に初期手札 3 枚を配る
//   beginTurn(st)  → ターン 1〜5 開始。エネルギー = ターン数 + ボーナス、1 枚ドロー
//   resolveTurn(st, [plans0, plans1])
//     → リードしている側が先行で公開（同点は交互）
//     → 各カードの効果・スポット初登場効果を発動
//     → ターン終了効果（ルーフトップ・垢抜け・沼らせ）
//     → 5 ターン終了時に制圧スポット数（同点なら合計魅力）で勝敗確定

import { RULES, SPOTS, SPOT_MAP } from './rules.js';
import { CARD_MAP, cardStats } from './cards.js';
import { shuffle, clone } from './util.js';

const SPOT_IDX = [0, 1, 2];

export const hasKw = (u, kw) => !!u && u.kw.includes(kw);

function emit(st, e) {
  st.ev.push(e);
}

function flush(st) {
  const e = st.ev;
  st.ev = [];
  return e;
}

/** ユニット 1 体のスナップショット（画面表示用） */
export function snapUnit(u) {
  return {
    uid: u.uid,
    k: u.k,
    id: u.id,
    sup: !!u.sup,
    owner: u.owner,
    spot: u.spot,
    name: u.name,
    tag: u.tag,
    cost: u.cost,
    base: u.base,
    perm: u.perm,
    power: u.power,
    kw: [...u.kw],
    token: !!u.token,
  };
}

/**
 * 盤面全体の魅力（常時スキル・スポット効果・相性マッチ）を純粋に再計算する
 */
export function computeBoard(st) {
  const spots = st.spots.map((sp, si) => {
    const def = SPOT_MAP[sp.id];
    const sideUnits = [0, 1].map((pi) => st.players[pi].spots[si]);
    const sums = [0, 0];
    const chems = [{ bonus: 0, tags: [] }, { bonus: 0, tags: [] }];

    for (const pi of [0, 1]) {
      const allies = sideUnits[pi];
      const enemies = sideUnits[1 - pi];
      const allMyUnits = st.players[pi].spots.flat();

      // ユニットごとの現在魅力を計算
      allies.forEach((u, idx) => {
        let bonus = 0;

        // 自身の常時スキル
        for (const f of u.fx) {
          if (f.on !== 'ongoing') continue;
          if (f.op === 'soloBonus' && allies.length === 1) bonus += f.n;
          else if (f.op === 'duoBonus' && allies.some((o) => o !== u && o.tag === u.tag)) bonus += f.n;
          else if (f.op === 'crowdBonus') bonus += Math.max(0, allies.length - 1) * f.n;
          else if (f.op === 'rivalBonus') bonus += enemies.length * f.n;
        }

        // 他味方の常時オーラ（同スポット／同タグ全体）
        for (const o of allies) {
          if (o === u) continue;
          for (const f of o.fx) {
            if (f.on === 'ongoing' && f.op === 'auraSpot') bonus += f.n;
          }
        }
        for (const o of allMyUnits) {
          if (o === u) continue;
          for (const f of o.fx) {
            if (f.on === 'ongoing' && f.op === 'auraTag' && o.tag === u.tag) bonus += f.n;
          }
        }

        // デートスポット効果
        const r = def.rule;
        if (r.op === 'tagBonus' && u.tag === r.tag) bonus += r.n;
        else if (r.op === 'costHigh' && u.cost >= r.min) bonus += r.n;
        else if (r.op === 'costLow' && u.cost <= r.max) bonus += r.n;
        else if (r.op === 'firstBonus' && idx === 0) bonus += r.n;
        else if (r.op === 'fullBonus' && allies.length >= RULES.slotsPerSpot) bonus += r.n;

        u.power = Math.max(0, u.base + u.perm + bonus);
        sums[pi] += u.power;
      });

      // 相性マッチ（同スポットに同趣味タグ 2 人以上でボーナス）
      const counts = {};
      for (const u of allies) counts[u.tag] = (counts[u.tag] || 0) + 1;
      let chemBonus = 0;
      const chemTags = [];
      for (const [tag, cnt] of Object.entries(counts)) {
        if (cnt >= 2) {
          const b = RULES.pairBonus[Math.min(3, cnt)] * (def.rule.op === 'doublePair' ? 2 : 1);
          chemBonus += b;
          chemTags.push({ tag, cnt, bonus: b });
        }
      }
      chems[pi] = { bonus: chemBonus, tags: chemTags };
      sums[pi] += chemBonus;
    }

    const winner = sums[0] > sums[1] ? 0 : sums[1] > sums[0] ? 1 : -1;
    return { id: sp.id, p0: sums[0], p1: sums[1], chem0: chems[0], chem1: chems[1], winner };
  });

  const wins = [0, 0];
  const totals = [0, 0];
  for (const s of spots) {
    if (s.winner === 0) wins[0]++;
    else if (s.winner === 1) wins[1]++;
    totals[0] += s.p0;
    totals[1] += s.p1;
  }
  const leader = wins[0] > wins[1] ? 0
    : wins[1] > wins[0] ? 1
      : totals[0] > totals[1] ? 0
        : totals[1] > totals[0] ? 1
          : -1;

  return { spots, wins, totals, leader };
}

/**
 * 対戦を作る
 * @param {object} o
 * @param {Array<Array<{id,sup,k}>>} o.decks [自分, 相手]
 * @param {string[]} [o.spots] テスト用にスポット ID を固定したいとき（3 つ）
 * @param {number} [o.first] 同点時の初期先行（0 か 1）
 * @param {Function} [o.rnd]
 */
export function createBattle({ decks, spots = null, first = 0, rnd = Math.random }) {
  let chosen;
  if (spots && spots.length === RULES.spots) {
    chosen = spots.map((id) => ({ id, firstDrawUsed: false }));
  } else {
    const pool = [...SPOTS];
    shuffle(pool, rnd);
    chosen = pool.slice(0, RULES.spots).map((s) => ({ id: s.id, firstDrawUsed: false }));
  }

  const st = {
    turn: 0,
    first,
    winner: null,
    uid: 1,
    spots: chosen,
    players: [],
    ev: [],
    stats: [0, 1].map(() => ({ played: 0, events: 0, chemPeak: 0 })),
  };

  for (let i = 0; i < 2; i++) {
    const deck = decks[i].map((c, j) => ({ id: c.id, sup: !!c.sup, k: c.k ?? `${i}-${j}` }));
    shuffle(deck, rnd);
    st.players.push({
      energy: 0,
      maxEnergy: 0,
      nextBonus: 0,
      deck,
      hand: [],
      spots: SPOT_IDX.map(() => []),
    });
  }

  for (let i = 0; i < 2; i++) {
    for (let j = 0; j < RULES.startHand; j++) drawCard(st, i);
  }
  st.ev = [];
  return st;
}

function drawCard(st, pi) {
  const p = st.players[pi];
  if (!p.deck.length) return null;
  if (p.hand.length >= RULES.handMax) return null;
  const c = p.deck.pop();
  p.hand.push(c);
  emit(st, { t: 'draw', p: pi, card: { ...c }, hand: p.hand.length, deck: p.deck.length });
  return c;
}

/** ターン開始（エネルギー設定＋1 枚ドロー） */
export function beginTurn(st) {
  if (st.winner !== null) return [];
  st.turn++;
  emit(st, { t: 'turn', turn: st.turn, maxTurns: RULES.turns });
  for (const pi of [0, 1]) {
    const p = st.players[pi];
    const base = Math.min(RULES.energyCap, st.turn);
    p.maxEnergy = base + p.nextBonus;
    p.energy = p.maxEnergy;
    p.nextBonus = 0;
    emit(st, { t: 'energy', p: pi, energy: p.energy, max: p.maxEnergy });
    drawCard(st, pi);
  }
  emit(st, { t: 'scores', board: computeBoard(st) });
  return flush(st);
}

/**
 * 今の状態で、カード（手札インデックス hi）を出せるスポットのリストを返す
 * stagedCounts: [s0, s1, s2] このターンにすでに予約したユニット数
 */
export function legalTargets(st, pi, hi, stagedCounts = [0, 0, 0], energyLeft = null) {
  if (st.winner !== null) return [];
  const p = st.players[pi];
  const card = p.hand[hi];
  if (!card) return [];
  const s = cardStats(card.id, card.sup);
  const avail = energyLeft === null ? p.energy : energyLeft;
  if (s.cost > avail) return [];
  if (s.type === 'unit') {
    const out = [];
    for (const si of SPOT_IDX) {
      if (p.spots[si].length + (stagedCounts[si] || 0) < RULES.slotsPerSpot) {
        out.push({ kind: 'spot', spot: si });
      }
    }
    return out;
  }
  if (s.target === 'spot') {
    return SPOT_IDX.map((si) => ({ kind: 'spot', spot: si }));
  }
  return [{ kind: 'global', spot: null }];
}

function makeUnit(st, pi, spot, card, token = false) {
  const s = cardStats(card.id, card.sup);
  return {
    uid: st.uid++,
    k: card.k || `tok-${st.uid}`,
    id: s.id,
    sup: !!card.sup,
    owner: pi,
    spot,
    name: s.name,
    tag: s.tag,
    cost: s.cost,
    base: s.power,
    perm: 0,
    power: s.power,
    kw: [...s.kw],
    fx: s.fx.map((f) => ({ ...f })),
    token,
  };
}

function summonUnit(st, pi, spot, card, token = false) {
  const list = st.players[pi].spots[spot];
  if (list.length >= RULES.slotsPerSpot) return null;
  const u = makeUnit(st, pi, spot, card, token);
  list.push(u);
  computeBoard(st);
  emit(st, { t: 'summon', p: pi, spot, unit: snapUnit(u), token });

  // 初デート待ち合わせ：最初の 1 回だけドロー
  const spState = st.spots[spot];
  const spDef = SPOT_MAP[spState.id];
  if (spDef.rule.op === 'firstDraw' && !spState.firstDrawUsed) {
    spState.firstDrawUsed = true;
    emit(st, { t: 'spotTrigger', p: pi, spot, label: `${spDef.name}：+1ドロー` });
    drawCard(st, pi);
  }
  return u;
}

function strongestEnemy(st, pi, spot) {
  computeBoard(st);
  const enemies = st.players[1 - pi].spots[spot];
  if (!enemies.length) return null;
  // ガード持ち以外を優先せず、単純に最高魅力（同値は先頭）を選ぶ。ガード持ちならガードで防ぐ
  return enemies.reduce((best, u) => (u.power > best.power ? u : best), enemies[0]);
}

function applyDebuff(st, u, n) {
  if (!u || n <= 0) return false;
  if (hasKw(u, 'guard')) {
    emit(st, { t: 'guardBlock', p: u.owner, spot: u.spot, uid: u.uid });
    return false;
  }
  u.perm -= n;
  computeBoard(st);
  emit(st, { t: 'debuff', p: u.owner, spot: u.spot, uid: u.uid, n, power: u.power });
  return true;
}

function applyBuff(st, u, n) {
  if (!u || n <= 0) return;
  u.perm += n;
  computeBoard(st);
  emit(st, { t: 'buff', p: u.owner, spot: u.spot, uid: u.uid, n, power: u.power });
}

function applyFx(st, pi, spot, fxList, srcUnit = null) {
  const me = st.players[pi];
  const op = st.players[1 - pi];

  for (const f of fxList) {
    switch (f.op) {
      case 'buffSpotAllies': {
        if (spot === null || spot === undefined) break;
        const targets = me.spots[spot].filter((u) => u !== srcUnit);
        for (const u of targets) applyBuff(st, u, f.n);
        break;
      }
      case 'buffOtherSpots': {
        for (const si of SPOT_IDX) {
          if (si === spot) continue;
          for (const u of me.spots[si]) applyBuff(st, u, f.n);
        }
        break;
      }
      case 'buffAllAllies': {
        for (const si of SPOT_IDX) {
          for (const u of me.spots[si]) {
            if (u === srcUnit) continue;
            applyBuff(st, u, f.n);
          }
        }
        break;
      }
      case 'buffTagAll': {
        const tag = srcUnit?.tag;
        if (!tag) break;
        for (const si of SPOT_IDX) {
          for (const u of me.spots[si]) {
            if (u !== srcUnit && u.tag === tag) applyBuff(st, u, f.n);
          }
        }
        break;
      }
      case 'debuffSpotEnemies': {
        if (spot === null || spot === undefined) break;
        for (const u of [...op.spots[spot]]) applyDebuff(st, u, f.n);
        break;
      }
      case 'debuffAllEnemies': {
        for (const si of SPOT_IDX) {
          for (const u of [...op.spots[si]]) applyDebuff(st, u, f.n);
        }
        break;
      }
      case 'debuffStrongest': {
        if (spot === null || spot === undefined) break;
        const t = strongestEnemy(st, pi, spot);
        if (t) applyDebuff(st, t, f.n);
        break;
      }
      case 'destroyStrongest': {
        if (spot === null || spot === undefined) break;
        const t = strongestEnemy(st, pi, spot);
        if (!t) break;
        if (hasKw(t, 'guard')) {
          emit(st, { t: 'guardBlock', p: t.owner, spot: t.spot, uid: t.uid });
          break;
        }
        const arr = op.spots[spot];
        const idx = arr.indexOf(t);
        if (idx >= 0) arr.splice(idx, 1);
        computeBoard(st);
        emit(st, { t: 'destroy', p: t.owner, spot, uid: t.uid, name: t.name });
        break;
      }
      case 'moveEnemy': {
        if (spot === null || spot === undefined) break;
        const t = strongestEnemy(st, pi, spot);
        if (!t) break;
        if (hasKw(t, 'guard')) {
          emit(st, { t: 'guardBlock', p: t.owner, spot: t.spot, uid: t.uid });
          break;
        }
        const others = SPOT_IDX.filter((si) => si !== spot && op.spots[si].length < RULES.slotsPerSpot);
        if (!others.length) break;
        // 相手の現在スコアが低いスポットへ飛ばす
        const b = computeBoard(st);
        others.sort((a, c) => (pi === 0 ? b.spots[a].p1 - b.spots[c].p1 : b.spots[a].p0 - b.spots[c].p0));
        const dest = others[0];
        const fromArr = op.spots[spot];
        const idx = fromArr.indexOf(t);
        if (idx >= 0) fromArr.splice(idx, 1);
        t.spot = dest;
        op.spots[dest].push(t);
        computeBoard(st);
        emit(st, { t: 'move', p: t.owner, from: spot, to: dest, uid: t.uid, unit: snapUnit(t) });
        break;
      }
      case 'summonHere': {
        if (spot === null || spot === undefined) break;
        summonUnit(st, pi, spot, { id: f.token, sup: false, k: `tok-${st.uid}` }, true);
        break;
      }
      case 'summonOther': {
        const others = SPOT_IDX.filter((si) => si !== spot && me.spots[si].length < RULES.slotsPerSpot);
        if (!others.length) break;
        // 自分の現在スコアが低いスポットへ呼ぶ
        const b = computeBoard(st);
        others.sort((a, c) => (pi === 0 ? b.spots[a].p0 - b.spots[c].p0 : b.spots[a].p1 - b.spots[c].p1));
        summonUnit(st, pi, others[0], { id: f.token, sup: false, k: `tok-${st.uid}` }, true);
        break;
      }
      case 'summonAll': {
        for (const si of SPOT_IDX) {
          if (me.spots[si].length < RULES.slotsPerSpot) {
            summonUnit(st, pi, si, { id: f.token, sup: false, k: `tok-${st.uid}` }, true);
          }
        }
        break;
      }
      case 'draw': {
        for (let i = 0; i < (f.n || 1); i++) drawCard(st, pi);
        break;
      }
      case 'nextEnergy': {
        me.nextBonus += f.n || 1;
        emit(st, { t: 'nextEnergy', p: pi, n: f.n || 1 });
        break;
      }
      case 'giveGuard': {
        if (spot === null || spot === undefined) break;
        for (const u of me.spots[spot]) {
          if (!u.kw.includes('guard')) {
            u.kw.push('guard');
            emit(st, { t: 'kw', p: pi, spot, uid: u.uid, kw: 'guard' });
          }
        }
        break;
      }
      default:
        break;
    }
  }
}

function executePlay(st, pi, play) {
  const p = st.players[pi];
  const hi = p.hand.findIndex((c) => c.k === play.k);
  if (hi < 0) return false;
  const card = p.hand[hi];
  const s = cardStats(card.id, card.sup);
  if (s.cost > p.energy) return false;
  if (s.type === 'unit') {
    if (play.spot === null || play.spot === undefined) return false;
    if (p.spots[play.spot].length >= RULES.slotsPerSpot) return false;
  }

  p.hand.splice(hi, 1);
  p.energy -= s.cost;
  st.stats[pi].played++;
  if (s.type === 'spell') st.stats[pi].events++;

  emit(st, { t: 'play', p: pi, card: { ...card }, spot: play.spot ?? null, energy: p.energy });

  if (s.type === 'unit') {
    const u = summonUnit(st, pi, play.spot, card, false);
    if (u) {
      const onPlay = u.fx.filter((f) => f.on === 'play');
      if (onPlay.length) applyFx(st, pi, play.spot, onPlay, u);
    }
  } else {
    applyFx(st, pi, play.spot ?? null, s.fx, null);
  }
  emit(st, { t: 'scores', board: computeBoard(st) });
  return true;
}

/**
 * 1 ターン分の両者の行動を同時公開で解決する
 * @param {object} st
 * @param {Array<Array<{k:string, spot:number|null}>>} plans [自分, 相手]
 */
export function resolveTurn(st, plans = [[], []]) {
  if (st.winner !== null) return [];

  // 公開順（リード側が先行、同点ならターン交互）
  const pre = computeBoard(st);
  const prio = pre.leader !== -1 ? pre.leader : (st.turn % 2 === 1 ? st.first : 1 - st.first);
  const order = [prio, 1 - prio];

  for (const pi of order) {
    for (const play of plans[pi] || []) {
      executePlay(st, pi, play);
    }
  }

  // ターン終了時効果
  // 1. スポット効果（ルーフトップ）
  for (const si of SPOT_IDX) {
    const def = SPOT_MAP[st.spots[si].id];
    if (def.rule.op === 'endGrow') {
      for (const pi of order) {
        for (const u of st.players[pi].spots[si]) {
          applyBuff(st, u, def.rule.n);
        }
      }
    }
  }

  // 2. メンバーの終了時キーワード（垢抜け・沼らせ）
  for (const pi of order) {
    for (const si of SPOT_IDX) {
      for (const u of [...st.players[pi].spots[si]]) {
        if (hasKw(u, 'grow')) applyBuff(st, u, 1);
        if (hasKw(u, 'charm')) {
          const t = strongestEnemy(st, pi, si);
          if (t) applyDebuff(st, t, 1);
        }
      }
    }
  }

  const board = computeBoard(st);
  for (const pi of [0, 1]) {
    const chemTotal = board.spots.reduce((acc, s) => acc + (pi === 0 ? s.chem0.bonus : s.chem1.bonus), 0);
    st.stats[pi].chemPeak = Math.max(st.stats[pi].chemPeak, chemTotal);
  }
  emit(st, { t: 'scores', board });

  // 最終ターン終了なら勝敗決定
  if (st.turn >= RULES.turns) {
    st.winner = board.leader === -1 ? 'draw' : board.leader;
    emit(st, { t: 'end', winner: st.winner, board });
  }
  return flush(st);
}

/** 降参 */
export function surrender(st, pi) {
  if (st.winner !== null) return [];
  st.winner = 1 - pi;
  emit(st, { t: 'end', winner: st.winner, surrendered: true, board: computeBoard(st) });
  return flush(st);
}

/** 盤面の深いコピー（AI の先読み用） */
export function cloneState(st) {
  return clone(st);
}

/** 自分の盤面で最も活躍したメンバー（リザルト MVP 用） */
export function findMvp(st, pi = 0) {
  computeBoard(st);
  let best = null;
  for (const si of SPOT_IDX) {
    for (const u of st.players[pi].spots[si]) {
      if (u.token) continue;
      if (!best || u.power > best.power) {
        best = { id: u.id, sup: u.sup, power: u.power, spot: si };
      }
    }
  }
  return best;
}
