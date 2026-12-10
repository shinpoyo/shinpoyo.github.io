// 出会い（16 枚スワイプ・最大 12 枚獲得・SUPER LIKE 2 回）の進行ロジック
// 状態はそのまま JSON で保存できる形にしている

import { RULES, DRAFT, RARITIES } from './rules.js';
import { draftPool, CARD_MAP } from './cards.js';
import { mulberry32, pickWeighted, clamp } from './util.js';

// 1〜5 コスト帯のバランス（低 1-2: 46%、中 3: 30%、高 4-5: 24%）
const BUCKET_TARGET = [0.46, 0.30, 0.24];
const bucketOf = (cost) => (cost <= 2 ? 0 : cost <= 3 ? 1 : 2);

/**
 * @param {object} cfg DRAFT か BONUS_DRAFT
 * @param {object} o
 * @param {number} o.seed
 * @param {string[]} [o.unlocked] 報酬で解放されたカード
 * @param {Array<{id}>} [o.owned] すでに持っているカード（ボーナス出会いで同名上限を数える）
 */
export function createDraft(cfg = DRAFT, { seed = 1, unlocked = [], owned = [] } = {}) {
  return {
    size: cfg.size,
    maxPicks: cfg.maxPicks,
    supers: cfg.supers,
    supersMax: cfg.supers,
    undos: cfg.undos,
    seed: seed >>> 0,
    unlocked: [...unlocked],
    owned: owned.map((c) => c.id),
    queue: [],
    index: 0,
    picks: [],
    log: [],
    done: false,
  };
}

function generate(d) {
  const i = d.queue.length;
  const rnd = mulberry32((d.seed ^ Math.imul(i + 1, 0x9e3779b1)) >>> 0);
  const pool = draftPool(d.unlocked);
  const have = {};
  for (const id of d.owned) have[id] = (have[id] || 0) + 1;
  for (const p of d.picks) have[p.id] = (have[p.id] || 0) + 1;
  const tier = {};
  for (const c of pool) tier[c.rarity] = (tier[c.rarity] || 0) + 1;
  const buckets = [0, 0, 0];
  let spells = 0;
  // 獲得済みタグが少し出やすくなると相性ビルドが楽しい（微ブースト）
  const tagHave = {};
  for (const p of d.picks) {
    const t = CARD_MAP[p.id]?.tag;
    if (t && t !== 'event') tagHave[t] = (tagHave[t] || 0) + 1;
  }
  for (const q of d.queue) {
    const c = CARD_MAP[q.id];
    buckets[bucketOf(c.cost)]++;
    if (c.type === 'spell') spells++;
  }
  const last = d.queue[i - 1]?.id;
  const weights = pool.map((c) => {
    if ((have[c.id] || 0) >= RULES.maxCopies) return 0;
    if (c.id === last) return 0;
    let w = RARITIES[c.rarity].weight / tier[c.rarity];
    const b = bucketOf(c.cost);
    w *= clamp(BUCKET_TARGET[b] / ((buckets[b] + 1) / (i + 3)), 0.5, 2);
    if (c.type === 'spell') w *= clamp(0.22 / ((spells + 1) / (i + 4)), 0.5, 2);
    if (c.tag !== 'event' && tagHave[c.tag]) w *= 1 + Math.min(0.45, tagHave[c.tag] * 0.14);
    return w;
  });
  const c = pickWeighted(pool, weights, rnd) || pool[Math.floor(rnd() * pool.length)];
  d.queue.push({ id: c.id, k: `d${d.seed.toString(36)}-${i}` });
}

/** いま提示しているカード（終わっていれば null） */
export function current(d) {
  if (d.done) return null;
  while (d.queue.length <= d.index) generate(d);
  return d.queue[d.index];
}

export const canLike = (d) => !d.done && d.picks.length < d.maxPicks;
export const canSuper = (d) => canLike(d) && d.supers > 0;
export const remaining = (d) => Math.max(0, d.size - d.index);

/**
 * 今のカードを決める
 * @param {'like'|'nope'|'super'} action
 * @returns {{card, action}|null}
 */
export function decide(d, action) {
  const c = current(d);
  if (!c) return null;
  if (action === 'super' && !canSuper(d)) return null;
  if (action === 'like' && !canLike(d)) return null;
  if (action !== 'nope') {
    d.picks.push({ id: c.id, sup: action === 'super', k: c.k });
    if (action === 'super') d.supers--;
  }
  d.log.push({ i: d.index, a: action });
  d.index++;
  if (d.index >= d.size || d.picks.length >= d.maxPicks) d.done = true;
  return { card: c, action };
}

/** ひとつ前にもどす */
export function undo(d) {
  if (d.undos <= 0 || !d.log.length) return null;
  const last = d.log.pop();
  if (last.a !== 'nope') {
    const k = d.queue[last.i].k;
    const idx = d.picks.findIndex((p) => p.k === k);
    if (idx >= 0) d.picks.splice(idx, 1);
    if (last.a === 'super') d.supers++;
  }
  d.index = last.i;
  d.done = false;
  d.undos--;
  return last;
}

/** 途中で終える */
export function finish(d) {
  d.done = true;
}
