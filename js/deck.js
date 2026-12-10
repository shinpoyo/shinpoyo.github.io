// デッキまわり（10 枚デッキ・趣味タグ相性対応のおまかせ編成）

import { RULES, RARITIES, ALL_TAGS, UNIT_TAGS } from './rules.js';
import { CARD_MAP, cardStats } from './cards.js';

function fxValue(f, s) {
  const n = f.n || 0;
  switch (f.op) {
    case 'buffSpotAllies': return n * 1.9;
    case 'buffOtherSpots': return n * 2.4;
    case 'buffAllAllies': return n * 3.8;
    case 'buffTagAll': return n * 2.4;
    case 'debuffSpotEnemies': return n * 2.1;
    case 'debuffAllEnemies': return n * 3.2;
    case 'debuffStrongest': return n * 1.3;
    case 'destroyStrongest': return 6.2;
    case 'moveEnemy': return 2.4;
    case 'summonHere': return 2.5;
    case 'summonOther': return 2.6;
    case 'summonAll': return 5.5;
    case 'draw': return n * 2.1;
    case 'nextEnergy': return n * 2.2;
    case 'giveGuard': return 1.8;
    case 'soloBonus': return n * 0.9;
    case 'duoBonus': return n * 1.1;
    case 'crowdBonus': return n * 1.5;
    case 'rivalBonus': return n * 1.4;
    case 'auraSpot': return n * 1.8;
    case 'auraTag': return n * 2.5;
    default: return 0;
  }
}

/** 単体の強さの目安（コストあたりの得）。おまかせ編成とシミュレーションが使う */
export function cardValue(id, sup = false) {
  const s = cardStats(id, sup);
  let v = s.type === 'unit' ? s.power : 0;
  if (s.kw.includes('guard')) v += 1.0;
  if (s.kw.includes('grow')) v += 2.4;
  if (s.kw.includes('charm')) v += 2.2;
  for (const f of s.fx) v += fxValue(f, s);
  return v - s.cost * 1.35 + (s.cost >= 4 ? 0.5 : 0) + 2;
}

export function countById(cards) {
  const m = {};
  for (const c of cards) m[c.id] = (m[c.id] || 0) + 1;
  return m;
}

/** コストごとの枚数 [1, 2, 3, 4, 5+] */
export function curveOf(cards) {
  const out = [0, 0, 0, 0, 0];
  for (const c of cards) {
    const cost = cardStats(c.id, c.sup).cost;
    out[Math.min(4, Math.max(0, cost - 1))]++;
  }
  return out;
}

/** 趣味タグごとの枚数 */
export function tagsOf(cards) {
  const out = Object.fromEntries(ALL_TAGS.map((t) => [t, 0]));
  for (const c of cards) {
    const tag = CARD_MAP[c.id]?.tag;
    if (tag && tag in out) out[tag]++;
  }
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
 * 獲得したカードからおまかせで 10 枚デッキを選ぶ（k の配列を返す）
 * 価値＋趣味タグ相性（同じタグが固まると強い）＋コストバランス（1〜2コストを最低3枚、4〜5コストは最大4枚）
 */
export function autoPick(pool, size = RULES.deckSize) {
  const clean = pool.filter((c) => !c.filler);
  const tagCnt = tagsOf(clean);
  const scored = clean
    .map((c) => {
      const m = CARD_MAP[c.id];
      const syn = m.tag !== 'event' && (tagCnt[m.tag] || 0) >= 3 ? 0.55 : 0;
      const v = cardValue(c.id, c.sup) + (c.sup ? 0.45 : 0) + RARITIES[m.rarity].rank * 0.2 + syn;
      return { c, v };
    })
    .sort((a, b) => b.v - a.v);

  const chosen = [];
  const count = {};
  const take = (x) => {
    chosen.push(x);
    count[x.c.id] = (count[x.c.id] || 0) + 1;
  };
  const okCopy = (x) => (count[x.c.id] || 0) < RULES.maxCopies;
  const cost = (x) => cardStats(x.c.id, x.c.sup).cost;

  // 低コスト（1〜2）を最低 3 枚確保
  for (const x of scored) {
    if (chosen.filter((y) => cost(y) <= 2).length >= 3) break;
    if (cost(x) <= 2 && okCopy(x)) take(x);
  }
  // 重いカード（4〜5）は最大 4 枚までに抑える
  for (const x of scored) {
    if (chosen.length >= size) break;
    if (chosen.includes(x) || !okCopy(x)) continue;
    if (cost(x) >= 4 && chosen.filter((y) => cost(y) >= 4).length >= 4) continue;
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

/** デッキの名前（いちばん多い趣味タグ＋エースから命名） */
export function deckName(pool, keys) {
  const set = new Set(keys);
  const cards = pool.filter((c) => set.has(c.k));
  const cnt = tagsOf(cards);
  let topTag = null;
  let topN = 0;
  for (const t of UNIT_TAGS) {
    if (cnt[t] > topN) {
      topN = cnt[t];
      topTag = t;
    }
  }
  let best = null;
  for (const c of cards) {
    const m = CARD_MAP[c.id];
    const score = RARITIES[m.rarity].rank * 10 + (c.sup ? 3 : 0) + m.cost * 0.1;
    if (!best || score > best.score) best = { score, name: m.name };
  }
  if (best) return `${best.name}デッキ`;
  return topTag ? 'オリジナルデッキ' : 'デッキ';
}
