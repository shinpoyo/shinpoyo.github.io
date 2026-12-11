// 共通の小さな道具（DOM に触らないので node のテストからも使える）

/** 種（seed）から決まった順に乱数を出す。シミュレーションとテストで再現できるようにする */
export function mulberry32(seed) {
  let a = seed >>> 0;
  return function rnd() {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function randomSeed() {
  return (Math.random() * 2 ** 32) >>> 0;
}

/** 配列をその場でまぜる（Fisher–Yates） */
export function shuffle(arr, rnd = Math.random) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

/** 重みつきで 1 つえらぶ。items と同じ長さの weights（0 以下はえらばれない） */
export function pickWeighted(items, weights, rnd = Math.random) {
  let total = 0;
  for (const w of weights) total += Math.max(0, w);
  if (total <= 0) return null;
  let r = rnd() * total;
  for (let i = 0; i < items.length; i++) {
    const w = Math.max(0, weights[i]);
    if (r < w) return items[i];
    r -= w;
  }
  return items[items.length - 1];
}

export const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));

/** 状態をまるごと写す（AI の読み・やり直し用） */
export const clone = (o) =>
  typeof structuredClone === 'function' ? structuredClone(o) : JSON.parse(JSON.stringify(o));

export const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
