// ?debug=1 のときだけ動的に読み込まれるデバッグ表示と window.__kana（AC-D1・AC-D2）

export function initDebug(controller) {
  const panel = document.createElement("div");
  panel.id = "debug-panel";
  document.body.appendChild(panel);

  window.__kana = {
    level(n) {
      controller.debugOpenLevel(n);
      return controller.getDebugState();
    },
    put(arr) {
      controller.debugPutLetters(arr);
      return controller.getDebugState();
    },
    roll() {
      return controller.debugRoll();
    },
    hash() {
      return controller.getDebugState().hash;
    },
  };

  return {
    update(info) {
      const levelStr = info.levelId ? String(info.levelId) : "-";
      const lettersStr = info.letters.length
        ? info.letters.map((c) => c || "?").join(",")
        : "-";
      const resultStr = info.result || "-";
      const endTickStr = info.endTick !== null ? String(info.endTick) : "-";
      const hashStr = info.hash || "--------";
      const timeStr = info.timeSec.toFixed(2);
      panel.textContent =
        `L${levelStr} [${lettersStr}] ${resultStr} tick:${endTickStr}\n` +
        `hash:${hashStr} t:${timeStr}s`;
    },
  };
}
