// 保存の読み書き（spec 2章: localStorage キー kana-michi:v1）
// localStorage が使えない環境でもエラーを出さず遊べる。

const STORAGE_KEY = "kana-michi:v1";

function defaultData() {
  return { cleared: [], sound: true };
}

export function loadSave() {
  try {
    if (typeof localStorage === "undefined") return defaultData();
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultData();
    const parsed = JSON.parse(raw);
    const cleared = Array.isArray(parsed?.cleared)
      ? Array.from(
          new Set(
            parsed.cleared.filter((n) => Number.isInteger(n) && n >= 1 && n <= 6)
          )
        ).sort((a, b) => a - b)
      : [];
    const sound = typeof parsed?.sound === "boolean" ? parsed.sound : true;
    return { cleared, sound };
  } catch {
    return defaultData();
  }
}

export function writeSave(data) {
  try {
    if (typeof localStorage === "undefined") return;
    const payload = {
      cleared: Array.isArray(data.cleared) ? data.cleared : [],
      sound: Boolean(data.sound),
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
  } catch {
    // 保存できない環境では無視する
  }
}
