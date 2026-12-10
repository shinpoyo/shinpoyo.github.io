// デッキまわり：カードの価値の目安・おまかせ編成・チェック

import { RULES, RARITIES } from './rules.js';
import { CARD_MAP, cardStats } from './cards.js';

const KW_VALUE = {
  fly: (s) => s.atk * 0.55,
  double: (s) => s.atk * 0.9,
  poison: () => 2.6,
  pierce: () => 0.5,
  sweep: (s) => s.atk * 0.45,
  drain: (s) => s.atk * 0.35,
  barrier: () => 1.6,
  armor: () => 1.6,
  grow: () => 2.4,
  regen: () => 1.2,
};

function fxValue(f, s) {
  const n = f.n || 0;
  switch (f.op) {
    case 'dmgFront': return n * 0.8;
    case 'dmgEnemyUnits': return n * (s.type === 'spell' ? 1.8 : 1.6);
    case 'dmgHero': return n * 0.9;
    case 'healHero': return f.on === 'start' ? n * 1.6 : n * 0.55;
    case 'draw': return n * 1.8;
    case 'buffAdj': return ((f.a || 0) + (f.h || 0)) * 0.9;
    case 'buffTarget': return ((f.a || 0) + (f.h || 0)) * 1.0;
    case 'summonAdj': return 1.8;
    case 'summonEmpty': return 3.6;
    case 'returnHand': return 3;
    case 'freezeFront': return 1.5;
    case 'destroyFront': return 5;
    case 'dmgTarget': return n * 1.3;
    case 'freezeTarget': return 1.2;
    case 'destroyTarget': return 7;
    case 'giveKw': return 2;
    default: return 0;
  }
}

/** 強さの目安（コストあたりの得）。おまかせ編成とシミュレーションの「選ぶ人」が使う */
export function cardValue(id, sup = false) {
  const s = cardStats(id, sup);
  let v = 0;
  if (s.type === 'unit') {
    v += 1 + s.atk * 1.0 + s.hp * 0.75;
    for (const k of s.kw) v += KW_VALUE[k] ? KW_VALUE[k](s) : 0;
  }
  for (const f of s.fx) {
    let x = fxValue(f, s);
    if (f.on === 'start' && f.op === 'dmgFront') x = f.n * 1.6;
    v += x;
  }
  // コストに対する得。大きいカードは一度に動くので少し得
  return v - s.cost * 1.85 + (s.cost >= 5 ? 0.6 : 0) + 2;
}

export function countById(cards) {
  const m = {};
  for (const c of cards) m[c.id] = (m[c.id] || 0) + 1;
  return m;
}

/** コストごとの枚数 [0〜1, 2, 3, 4, 5, 6, 7+] */
export function curveOf(cards) {
  const out = [0, 0, 0, 0, 0, 0, 0];
  for (const c of cards) {
    const cost = cardStats(c.id, c.sup).cost;
    out[Math.min(6, Math.max(0, cost - 1))]++;
  }
  return out;
}

export function rolesOf(cards) {
  const out = { atk: 0, def: 0, sup: 0, spl: 0 };
  for (const c of cards) out[CARD_MAP[c.id].role]++;
  return out;
}

export function avgCost(cards) {
  if (!cards.length) return 0;
  return cards.reduce((a, c) => a + cardStats(c.id, c.sup).cost, 0) / cards.length;
}

/** 補充カード（デッキが足りないとき） */
export function fillers(n, start = 0) {
  return Array.from({ length: n }, (_, i) => ({ id: 'recruit', sup: false, k: `fill-${start + i}`, filler: true }));
}

/**
 * 獲得したカードからおまかせでデッキをえらぶ（k の配列を返す）
 * 価値の高い順に、同名 3 枚まで。コストが重すぎないように低コストを確保する
 */
export function autoPick(pool, size = RULES.deckSize) {
  const scored = pool
    .filter((c) => !c.filler)
    .map((c) => ({ c, v: cardValue(c.id, c.sup) + (c.sup ? 0.3 : 0) + RARITIES[CARD_MAP[c.id].rarity].rank * 0.15 }))
    .sort((a, b) => b.v - a.v);
  const chosen = [];
  const count = {};
  const take = (x) => {
    chosen.push(x);
    count[x.c.id] = (count[x.c.id] || 0) + 1;
  };
  const okCopy = (x) => (count[x.c.id] || 0) < RULES.maxCopies;
  const cost = (x) => cardStats(x.c.id, x.c.sup).cost;

  // 低コスト（2 以下）を最低 6 枚、重いもの（5 以上）は最大 5 枚
  for (const x of scored) {
    if (chosen.filter((y) => cost(y) <= 2).length >= 6) break;
    if (cost(x) <= 2 && okCopy(x)) take(x);
  }
  for (const x of scored) {
    if (chosen.length >= size) break;
    if (chosen.includes(x) || !okCopy(x)) continue;
    if (cost(x) >= 5 && chosen.filter((y) => cost(y) >= 5).length >= 5) continue;
    take(x);
  }
  for (const x of scored) {
    if (chosen.length >= size) break;
    if (!chosen.includes(x) && okCopy(x)) take(x);
  }
  return chosen.map((x) => x.c.k);
}

/** えらんだ k からデッキを作る。足りなければ補充カードを足す */
export function buildDeck(pool, keys, size = RULES.deckSize) {
  const byK = new Map(pool.map((c) => [c.k, c]));
  const deck = keys.map((k) => byK.get(k)).filter(Boolean).slice(0, size);
  if (deck.length < size) deck.push(...fillers(size - deck.length));
  return deck;
}

/** デッキの問題点（なければ空） */
export function deckProblems(cards, size = RULES.deckSize) {
  const out = [];
  const real = cards.filter((c) => !c.filler);
  if (real.length > size) out.push(`デッキは ${size} 枚までです`);
  const cnt = countById(real);
  for (const [id, n] of Object.entries(cnt)) {
    if (n > RULES.maxCopies) out.push(`「${CARD_MAP[id].name}」は ${RULES.maxCopies} 枚までです`);
  }
  return out;
}

/** デッキの名前（いちばんめずらしいカードから） */
export function deckName(pool, keys) {
  const set = new Set(keys);
  const cards = pool.filter((c) => set.has(c.k));
  let best = null;
  for (const c of cards) {
    const m = CARD_MAP[c.id];
    const score = RARITIES[m.rarity].rank * 10 + (c.sup ? 3 : 0) + m.cost * 0.1;
    if (!best || score > best.score) best = { score, name: m.name };
  }
  return best ? `${best.name}デッキ` : 'デッキ';
}
