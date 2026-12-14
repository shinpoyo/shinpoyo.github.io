// 端末内の日本語音声だけで字を読み上げる（spec 8章）

let cachedVoice = null;
let initialized = false;

function pickLocalJapaneseVoice() {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) {
    cachedVoice = null;
    return null;
  }
  try {
    const voices = window.speechSynthesis.getVoices() || [];
    cachedVoice =
      voices.find(
        (v) =>
          v &&
          v.localService === true &&
          typeof v.lang === "string" &&
          v.lang.toLowerCase().startsWith("ja")
      ) || null;
  } catch {
    cachedVoice = null;
  }
  return cachedVoice;
}

export function initSpeech() {
  if (initialized) return;
  initialized = true;
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
  pickLocalJapaneseVoice();
  try {
    window.speechSynthesis.addEventListener("voiceschanged", () => {
      pickLocalJapaneseVoice();
    });
  } catch {
    // voiceschanged 未対応ブラウザは無視
  }
}

export function speakLetter(ch, soundEnabled) {
  if (!soundEnabled || !ch) return;
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
  if (!initialized) initSpeech();
  const voice = cachedVoice || pickLocalJapaneseVoice();
  if (!voice) return; // 端末内の日本語の声が無ければ読み上げない

  try {
    window.speechSynthesis.cancel();
    const utt = new SpeechSynthesisUtterance(ch);
    utt.voice = voice;
    utt.lang = voice.lang || "ja-JP";
    utt.rate = 0.9;
    utt.pitch = 1.1;
    window.speechSynthesis.speak(utt);
  } catch {
    // 読み上げエラーでゲームを止めない
  }
}

export function stopSpeech() {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
  try {
    window.speechSynthesis.cancel();
  } catch {
    // 無視
  }
}
