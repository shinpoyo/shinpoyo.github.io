// 保存（ブラウザの localStorage）。保存できない環境（プライベートブラウズなど）でも遊べるよう、失敗は無視する

const KEY = 'swipedeck.v1';

export const SLOTS = 3; // デッキを保存できる数

export function defaults() {
  return {
    v: 1,
    settings: { sound: true, fast: false, reduce: false },
    beaten: [], // 勝ったことのある CPU の id
    unlocked: [], // 出会いに加わった報酬カードの id
    dex: { seen: {}, got: {}, sup: {} }, // 図鑑：出会った・獲得した・SUPER LIKE した
    rec: { battles: 0, wins: 0, losses: 0, draws: 0, best: 0, clears: 0, drafts: 0 },
    current: null, // いまのデッキ { name, pool:[{id,sup,k}], keys:[k] }
    saved: Array(SLOTS).fill(null), // 保存したデッキ
    run: null, // 進行中の出会い・連勝チャレンジ
    tips: {}, // 一度見た説明
  };
}

function isObj(o) {
  return !!o && typeof o === 'object' && !Array.isArray(o);
}

/** 読みこんだデータを、今の形に合わせる（欠けたところは初期値） */
export function normalize(data) {
  const base = defaults();
  if (!isObj(data) || data.v !== 1) return base;
  const out = { ...base };
  for (const key of Object.keys(base)) {
    const b = base[key];
    const d = data[key];
    if (d === undefined) continue;
    if (isObj(b)) out[key] = isObj(d) ? { ...b, ...d } : b;
    else if (Array.isArray(b)) out[key] = Array.isArray(d) ? d : b;
    else out[key] = d;
  }
  out.dex = { seen: {}, got: {}, sup: {}, ...(isObj(data.dex) ? data.dex : {}) };
  out.saved = Array.from({ length: SLOTS }, (_, i) => (Array.isArray(out.saved) && isObj(out.saved[i]) ? out.saved[i] : null));
  if (out.current && !(Array.isArray(out.current.pool) && Array.isArray(out.current.keys))) out.current = null;
  if (out.run && !isObj(out.run)) out.run = null;
  return out;
}

export function load() {
  let data = null;
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) data = JSON.parse(raw);
  } catch {
    data = null;
  }
  return normalize(data);
}

export function save(s) {
  try {
    localStorage.setItem(KEY, JSON.stringify(s));
    return true;
  } catch {
    return false;
  }
}

export function clear() {
  try {
    localStorage.removeItem(KEY);
  } catch {
    // 何もしない
  }
  return defaults();
}
