// 保存と読み込み（localStorage）
// v3: ヒーロー1人＋10人スワイプ候補＋3人選出バトル構成

const KEY = 'swipedeck.v3';
export const SLOTS = 3;

export function empty() {
  return {
    v: 3,
    current: null, // { name, heroId, pool:[{id,sup,k}], lastParty:[k,k,k], fresh:[] }
    saved: Array.from({ length: SLOTS }, () => null),
    run: null, // プレイ途中の出会い or 5人抜きチャレンジ
    beaten: [],
    unlocked: [],
    dex: { seen: {}, got: {}, sup: {} },
    rec: { drafts: 0, battles: 0, wins: 0, losses: 0, draws: 0, best: 0, clears: 0 },
    tips: { draft: false, party: false, battle: false },
    settings: { sound: true, fast: false, reduce: false },
  };
}

export function load() {
  const base = empty();
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return base;
    const d = JSON.parse(raw);
    if (!d || typeof d !== 'object') return base;
    return {
      ...base,
      ...d,
      saved: Array.from({ length: SLOTS }, (_, i) => d.saved?.[i] ?? null),
      dex: {
        seen: { ...(d.dex?.seen || {}) },
        got: { ...(d.dex?.got || {}) },
        sup: { ...(d.dex?.sup || {}) },
      },
      rec: { ...base.rec, ...(d.rec || {}) },
      tips: { ...base.tips, ...(d.tips || {}) },
      settings: { ...base.settings, ...(d.settings || {}) },
    };
  } catch {
    return base;
  }
}

export function save(data) {
  try {
    localStorage.setItem(KEY, JSON.stringify(data));
  } catch {
    // プライベートモード等で保存できなくても続行
  }
}

export function clear() {
  try {
    localStorage.removeItem(KEY);
  } catch {
    // 何もしない
  }
  return empty();
}
