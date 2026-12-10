// 出会い（10 人スワイプ）のロジック。画面には触らない
// ・同じプロフィールは 1 回しか出ない（リアルなマッチングアプリ体験）
// ・選んだヒーローと同じ趣味タグの人は少し出会いやすくなる

import { RULES, DRAFT } from './rules.js';
import { CARD_MAP, draftPool, rarityWeight } from './cards.js';
import { mulberry32, pickWeighted } from './util.js';

function drawNext(d, pool, rnd) {
  const usedIds = new Set([...d.ownedIds, ...d.shownIds]);
  let cands = pool.filter((c) => !usedIds.has(c.id));
  if (!cands.length) cands = pool.filter((c) => !d.shownIds.includes(c.id));
  if (!cands.length) cands = pool;

  const weights = cands.map((c) => {
    let w = rarityWeight(c);
    if (d.heroTag && c.tag === d.heroTag) w *= 1.45;
    return w;
  });
  const picked = pickWeighted(cands, weights, rnd);
  d.shownIds.push(picked.id);
  return { id: picked.id, k: `${d.seed.toString(36)}-${d.seq++}` };
}

/**
 * 出会いの状態を作る
 * @param {{size:number, maxPicks:number, supers:number, undos:number}} cfg
 * @param {{seed?:number, unlocked?:string[], owned?:Array<{id:string}>, heroTag?:string}} o
 */
export function createDraft(cfg = DRAFT, o = {}) {
  const seed = (o.seed ?? ((Date.now() ^ (Math.random() * 1e9)) >>> 0)) >>> 0;
  const rnd = mulberry32(seed);
  const pool = draftPool(o.unlocked || []);
  const ownedIds = (o.owned || []).filter((c) => !c.filler).map((c) => c.id);
  const d = {
    seed,
    size: cfg.size,
    maxPicks: cfg.maxPicks,
    supersMax: cfg.supers,
    supers: cfg.supers,
    undos: cfg.undos,
    heroTag: o.heroTag || null,
    ownedIds,
    shownIds: [],
    seq: 0,
    cards: [],
    index: 0,
    picks: [],
    log: [],
    done: false,
  };
  for (let i = 0; i < cfg.size; i++) {
    d.cards.push(drawNext(d, pool, rnd));
  }
  return d;
}

export const current = (d) => (d.done ? null : d.cards[d.index] ?? null);
export const canSuper = (d) => !d.done && d.supers > 0 && d.picks.length < d.maxPicks;
export const remaining = (d) => Math.max(0, d.size - d.index);

/** LIKE / NOPE / SUPER LIKE を決める */
export function decide(d, action) {
  if (d.done) return null;
  const entry = current(d);
  if (!entry) return null;
  if (action === 'super' && !canSuper(d)) return null;
  if (action === 'like' && d.picks.length >= d.maxPicks) return null;

  let pick = null;
  if (action === 'like' || action === 'super') {
    pick = { id: entry.id, sup: action === 'super', k: entry.k };
    d.picks.push(pick);
    if (action === 'super') d.supers--;
  }
  d.log.push({ a: action, entry, pick });
  d.index++;
  if (d.index >= d.size || d.picks.length >= d.maxPicks) d.done = true;
  return { action, entry, pick, done: d.done };
}

/** 1 つ前にもどす */
export function undo(d) {
  if (d.undos <= 0 || !d.log.length) return null;
  const last = d.log.pop();
  d.index--;
  d.done = false;
  d.undos--;
  if (last.pick) {
    d.picks.pop();
    if (last.a === 'super') d.supers++;
  }
  return last;
}

/** とちゅうで終わらせる */
export function finish(d) {
  d.done = true;
}

export function copyCount(picks, id) {
  return picks.filter((p) => p.id === id).length;
}

export function maxCopiesOk(picks) {
  const m = {};
  for (const p of picks) {
    m[p.id] = (m[p.id] || 0) + 1;
    if (m[p.id] > RULES.maxCopies) return false;
  }
  return true;
}

export function cardOf(entry) {
  return entry ? CARD_MAP[entry.id] : null;
}
