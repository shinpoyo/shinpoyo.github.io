// セーブデータ。キーはゲームの id で始める（同じ shinpoyo.com のほかのゲームとぶつからないように）。
// 公開したあとはキー名を変えない（遊んだ記録が消えるため）。
export const PREFIX = '__ID__.';

export function makeSave(storage = globalThis.localStorage) {
  return {
    load(key, fallback) {
      try {
        const raw = storage?.getItem(PREFIX + key);
        return raw == null ? fallback : JSON.parse(raw);
      } catch {
        return fallback; // 壊れたデータやプライベートモードでも止まらない
      }
    },
    save(key, value) {
      try {
        storage?.setItem(PREFIX + key, JSON.stringify(value));
      } catch {
        // 容量オーバーなどは黙って諦める（遊ぶのは止めない）
      }
    },
  };
}
