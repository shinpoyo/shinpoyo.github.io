// 字データ（spec 5-3・7・7-1）。200x200 の字の箱の中の座標。

import { catmullRom } from "./geometry.js";

export const LETTER_BOX = 200;
export const LETTER_LIST = Object.freeze(["こ", "へ", "し", "く"]);

export const LETTERS = Object.freeze({
  こ: Object.freeze([
    Object.freeze({
      rail: false,
      pts: Object.freeze([
        Object.freeze([50, 64]),
        Object.freeze([98, 58]),
        Object.freeze([146, 52]),
        Object.freeze([130, 76]),
      ]),
    }),
    Object.freeze({
      rail: true,
      pts: Object.freeze([
        Object.freeze([48, 118]),
        Object.freeze([52, 140]),
        Object.freeze([72, 152]),
        Object.freeze([110, 156]),
        Object.freeze([160, 152]),
      ]),
    }),
  ]),
  へ: Object.freeze([
    Object.freeze({
      rail: true,
      pts: Object.freeze([
        Object.freeze([18, 122]),
        Object.freeze([44, 96]),
        Object.freeze([66, 78]),
        Object.freeze([80, 82]),
        Object.freeze([120, 116]),
        Object.freeze([184, 160]),
      ]),
    }),
  ]),
  し: Object.freeze([
    Object.freeze({
      rail: true,
      pts: Object.freeze([
        Object.freeze([58, 14]),
        Object.freeze([58, 80]),
        Object.freeze([60, 130]),
        Object.freeze([70, 160]),
        Object.freeze([92, 176]),
        Object.freeze([122, 172]),
        Object.freeze([152, 150]),
        Object.freeze([176, 118]),
      ]),
    }),
  ]),
  く: Object.freeze([
    Object.freeze({
      rail: true,
      pts: Object.freeze([
        Object.freeze([138, 18]),
        Object.freeze([100, 62]),
        Object.freeze([62, 100]),
        Object.freeze([100, 140]),
        Object.freeze([140, 184]),
      ]),
    }),
  ]),
});

export const LETTER_COLOR = Object.freeze({
  こ: "#FF8FA3",
  へ: "#6CCB6C",
  し: "#6FA8FF",
  く: "#FFAA33",
});

// 字の色を白と 70% まぜた色（spec 7）
export const LETTER_INNER = Object.freeze({
  こ: "#FFDDE3",
  へ: "#D3EFD3",
  し: "#D4E5FF",
  く: "#FFE6C2",
});

// 字の口の輪（spec 7-1）
export const LETTER_RING = Object.freeze({
  こ: "#CE7982",
  へ: "#67A35C",
  し: "#698BC3",
  く: "#CE8C34",
});

// 字タイルの字の内側（spec 7-1）
export const TILE_INNER = Object.freeze({
  こ: "#FFC7D1",
  へ: "#B6E5B6",
  し: "#B7D4FF",
  く: "#FFD599",
});

export function getLetterPolys(ch, bx = 0, by = 0, scale = 1) {
  const strokes = LETTERS[ch];
  if (!strokes) return [];
  return strokes.map((st) => ({
    rail: st.rail,
    poly: catmullRom(st.pts).map(([x, y]) => [bx + x * scale, by + y * scale]),
  }));
}
