// HUD の位置と大きさ（spec 3-1）、想定する画面（3-2）、絵の範囲・演出の位置（6-4-2）、visibleLayers（AC19）

import { buildTubeCurve, catmullRom, clamp, samplePolyline } from "./geometry.js";

export const LOGICAL_W = 1280;
export const LOGICAL_H = 720;
export const COURSE_H = 560;
export const HUD_Y = 560;
export const BTN_DEPTH = 6;

export const EFFECT_SAFE = Object.freeze({
  x0: 16,
  y0: 16,
  x1: 1264,
  y1: 544,
});

// spec 3-2 想定する 6つの画面
export const TARGET_SCREENS = Object.freeze([
  Object.freeze({ name: "基準・PC", width: 1280, height: 720 }),
  Object.freeze({ name: "タブレット横 16:10", width: 1280, height: 800 }),
  Object.freeze({ name: "タブレット横 4:3", width: 1024, height: 768 }),
  Object.freeze({ name: "タブレット横（大きめ）", width: 1180, height: 820 }),
  Object.freeze({ name: "スマホ横 19.5:9", width: 844, height: 390 }),
  Object.freeze({ name: "スマホ横 16:9（小さめ）", width: 667, height: 375 }),
]);

// spec 3-1 固定ボタン配置
export const HUD_BOXES = Object.freeze({
  back: Object.freeze({ x: 16, y: 574, w: 124, h: 124 }),
  sound: Object.freeze({ x: 156, y: 574, w: 124, h: 124 }),
  roll: Object.freeze({ x: 1048, y: 574, w: 216, h: 124 }),
  replay: Object.freeze({ x: 380, y: 574, w: 260, h: 124 }),
  next: Object.freeze({ x: 660, y: 574, w: 260, h: 124 }),
  start: Object.freeze({ x: 500, y: 420, w: 280, h: 124 }),
  restart: Object.freeze({ x: 500, y: 540, w: 280, h: 124 }),
  titleCard: Object.freeze({ x: 320, y: 260, w: 640, h: 200 }),
  bubble: Object.freeze({ x: 380, y: 235, w: 520, h: 90 }),
});

export const TILE_SIZE = 124;
export const TILE_GAP = 20;
export const TILE_Y = 574;
export const TRAY_PAD = 10;

export function trayLayout(count) {
  const n = count;
  const totalW = n * TILE_SIZE + Math.max(0, n - 1) * TILE_GAP;
  const x0 = LOGICAL_W / 2 - totalW / 2;
  const tiles = [];
  for (let i = 0; i < n; i++) {
    tiles.push({
      index: i,
      x: x0 + i * (TILE_SIZE + TILE_GAP),
      y: TILE_Y,
      w: TILE_SIZE,
      h: TILE_SIZE,
    });
  }
  return {
    x0,
    totalW,
    tiles,
    base: {
      x: x0 - TRAY_PAD,
      y: TILE_Y - TRAY_PAD,
      w: totalW + TRAY_PAD * 2,
      h: TILE_SIZE + TRAY_PAD * 2,
    },
  };
}

export function trayTileCenter(tray, ch) {
  const idx = tray.indexOf(ch);
  const lay = trayLayout(tray.length);
  const t = lay.tiles[Math.max(0, idx)];
  return [t.x + t.w / 2, t.y + t.h / 2];
}

export function slotRect(slot) {
  return { x: slot.x - 10, y: slot.y - 10, w: 220, h: 220 };
}

export function slotCenter(slot) {
  return [slot.x + 100, slot.y + 100];
}

// 画面スケーリング計算（spec 3-2）
export function viewportTransform(width, height) {
  const s = Math.min(width / LOGICAL_W, height / LOGICAL_H);
  const w = LOGICAL_W * s;
  const h = LOGICAL_H * s;
  const x = (width - w) / 2;
  const y = (height - h) / 2;
  return { s, x, y, w, h };
}

// spec 6-4-2 演出の位置
export function dekitaPos(goal) {
  return {
    x: clamp(goal.x, 186, 1094),
    y: clamp(goal.y - 150, 66, 494),
  };
}

export function hanamaruPos(goal) {
  return {
    x: clamp(goal.x, 90, 1190),
    y: clamp(goal.y - 40, 90, 470),
  };
}

export function flowerPos(goal) {
  return { x: goal.x, y: goal.y - 56 };
}

// spec 6-3 しかけの輪の基準点と初期半径
export function gadgetRingSpec(g) {
  if (g.kind === "pinwheel") return { x: g.x, y: g.y, r: 30 };
  if (g.kind === "bell") return { x: g.x, y: g.y, r: 20 };
  if (g.kind === "domino") return { x: g.x, y: g.y - 25, r: 25 };
  if (g.kind === "seesaw") return { x: g.cup[0], y: g.cup[1], r: 30 };
  if (g.kind === "gate") return { x: g.x, y: g.y, r: 22 };
  return { x: g.x, y: g.y, r: 24 };
}

// ひもの付け根（静止時・spec 6-3）
export function gadgetAnchorStatic(g) {
  if (g.kind === "pinwheel") return [g.x, g.y];
  if (g.kind === "bell") return [g.x, g.y - 20];
  if (g.kind === "seesaw") return [g.x + 80, g.y - 5];
  if (g.kind === "gate") return [g.x, g.y + 20];
  return [g.x, g.y];
}

function makeRect(name, x0, y0, x1, y1) {
  return { name, x: x0, y: y0, w: x1 - x0, h: y1 - y0 };
}

// AC16: あそぶ画面の HUD の四角（下の厚み 6px を含む）
export function hudRects(levelOrCount = 4) {
  const count =
    typeof levelOrCount === "number"
      ? levelOrCount
      : levelOrCount?.tray?.length ?? 4;
  const lay = trayLayout(count);
  const out = [
    {
      name: "もどる",
      x: HUD_BOXES.back.x,
      y: HUD_BOXES.back.y,
      w: HUD_BOXES.back.w,
      h: HUD_BOXES.back.h + BTN_DEPTH,
    },
    {
      name: "おと",
      x: HUD_BOXES.sound.x,
      y: HUD_BOXES.sound.y,
      w: HUD_BOXES.sound.w,
      h: HUD_BOXES.sound.h + BTN_DEPTH,
    },
    {
      name: "トレイの台",
      x: lay.base.x,
      y: lay.base.y,
      w: lay.base.w,
      h: lay.base.h,
    },
    {
      name: "ころがす",
      x: HUD_BOXES.roll.x,
      y: HUD_BOXES.roll.y,
      w: HUD_BOXES.roll.w,
      h: HUD_BOXES.roll.h + BTN_DEPTH,
    },
    {
      name: "もういちど みる",
      x: HUD_BOXES.replay.x,
      y: HUD_BOXES.replay.y,
      w: HUD_BOXES.replay.w,
      h: HUD_BOXES.replay.h + BTN_DEPTH,
    },
    {
      name: "つぎへ",
      x: HUD_BOXES.next.x,
      y: HUD_BOXES.next.y,
      w: HUD_BOXES.next.w,
      h: HUD_BOXES.next.h + BTN_DEPTH,
    },
  ];
  for (const t of lay.tiles) {
    out.push({
      name: `字タイル${t.index}`,
      x: t.x,
      y: t.y,
      w: t.w,
      h: t.h + BTN_DEPTH,
    });
  }
  return out;
}

// AC18 用: 画面に同時に表示される押せるもののリスト（押せる範囲＝厚みを含まない本体）
export function pressableRectsForPhase(level, phase) {
  const out = [
    { name: "もどる", ...HUD_BOXES.back },
    { name: "おと", ...HUD_BOXES.sound },
  ];
  if (phase === "select") {
    const lay = trayLayout(level.tray.length);
    for (const t of lay.tiles) {
      out.push({ name: `字タイル${t.index}`, x: t.x, y: t.y, w: t.w, h: t.h });
    }
    out.push({ name: "ころがす", ...HUD_BOXES.roll });
    level.slots.forEach((s, i) => {
      out.push({ name: `わく${i}`, ...slotRect(s) });
    });
  } else if (phase === "clear") {
    out.push({ name: "もういちど みる", ...HUD_BOXES.replay });
    out.push({ name: "つぎへ", ...HUD_BOXES.next });
  }
  return out;
}

// AC16・AC17: コースの絵の範囲（spec 6-4-2）
export function courseRects(level) {
  const out = [];
  for (const t of level.tubes) {
    const poly = catmullRom(t.pts);
    for (let i = 0; i < poly.length - 1; i++) {
      const [ax, ay] = poly[i];
      const [bx, by] = poly[i + 1];
      out.push(
        makeRect(
          `筒 ${t.id}`,
          Math.min(ax, bx) - 20,
          Math.min(ay, by) - 20,
          Math.max(ax, bx) + 20,
          Math.max(ay, by) + 20
        )
      );
    }
    if (t.start) {
      const [sx, sy] = t.pts[0];
      out.push(makeRect(`スタート玉 ${t.start}`, sx - 16, sy - 16, sx + 16, sy + 16));
    }
  }
  const tA = level.tubes.find((t) => t.start === "A");
  if (tA) {
    const gA = samplePolyline(buildTubeCurve(tA.pts), 24);
    out.push(makeRect("スタートの戸", gA.x - 8, gA.y - 20, gA.x + 8, gA.y + 64));
  }
  level.slots.forEach((s, i) => {
    out.push(makeRect(`わく${i + 1}`, s.x - 10, s.y - 10, s.x + 210, s.y + 210));
  });
  for (const g of level.gadgets) {
    if (g.kind === "pinwheel") {
      out.push(makeRect("かざぐるま", g.x - 46, g.y - 46, g.x + 46, g.y + 50));
    } else if (g.kind === "bell") {
      out.push(makeRect("すず", g.x - 36, g.y - 47, g.x + 36, g.y + 36));
    } else if (g.kind === "domino") {
      out.push(
        makeRect("ドミノ", g.x - 41, g.y - 66, g.x + (g.n - 1) * 30 + 56, g.y + 6)
      );
    } else if (g.kind === "seesaw") {
      out.push(makeRect("シーソー", g.x - 112, g.y - 60, g.x + 104, g.y + 30));
    } else if (g.kind === "gate") {
      out.push(makeRect("ゲート", g.x - 38, g.y - 38, g.x + 38, g.y + 76));
    }
    if (g.trigger && g.trigger.string) {
      const prev = level.gadgets.find((h) => h.id === g.trigger.id);
      const pts = [gadgetAnchorStatic(prev), ...g.trigger.via, gadgetAnchorStatic(g)];
      for (let i = 0; i < pts.length - 1; i++) {
        const [ax, ay] = pts[i];
        const [bx, by] = pts[i + 1];
        out.push(
          makeRect(
            "ひも",
            Math.min(ax, bx) - 3,
            Math.min(ay, by) - 3,
            Math.max(ax, bx) + 3,
            Math.max(ay, by) + 3
          )
        );
      }
      for (const [vx, vy] of g.trigger.via) {
        out.push(makeRect("滑車", vx - 8, vy - 8, vx + 8, vy + 8));
      }
    }
  }
  for (const [nx, ny, nw, nh] of level.nets) {
    out.push({ name: "ネット", x: nx, y: ny, w: nw, h: nh });
  }
  out.push(
    makeRect("鉢", level.goal.x - 42, level.goal.y + 4, level.goal.x + 42, level.goal.y + 60)
  );
  return out;
}

// AC16・AC17: 演出の絵の範囲（spec 6-4-2。すべて x 16〜1264, y 16〜544 に収める）
export function effectRects(level) {
  const out = [];
  const d = dekitaPos(level.goal);
  out.push(makeRect("できた！", d.x - 170, d.y - 50, d.x + 170, d.y + 50));
  const h = hanamaruPos(level.goal);
  out.push(makeRect("はなまる", h.x - 74, h.y - 74, h.x + 74, h.y + 74));
  const f = flowerPos(level.goal);
  out.push(makeRect("花", f.x - 38, f.y - 38, f.x + 38, f.y + 38));
  const cx0 = clamp(level.goal.x - 110, 24, 1256) - 8;
  const cx1 = clamp(level.goal.x + 110, 24, 1256) + 8;
  const cy0 = Math.max(level.goal.y - 220, 24) - 8;
  const cy1 = Math.min(536, level.goal.y) + 8;
  out.push(makeRect("紙ふぶき", cx0, cy0, cx1, cy1));
  out.push(makeRect("おしい！", 640 - 200, 200 - 50, 640 + 200, 200 + 50));
  out.push(makeRect("吹き出し", 640 - 260, 280 - 45, 640 + 260, 280 + 45));
  for (const g of level.gadgets) {
    const sp = gadgetRingSpec(g);
    const R = sp.r + 16;
    out.push(makeRect(`しかけの輪(${g.id})`, sp.x - R, sp.y - R, sp.x + R, sp.y + R));
  }
  return out;
}

export function rectOverlapArea(a, b) {
  const x0 = Math.max(a.x, b.x);
  const y0 = Math.max(a.y, b.y);
  const x1 = Math.min(a.x + a.w, b.x + b.w);
  const y1 = Math.min(a.y + a.h, b.y + b.h);
  if (x1 <= x0 || y1 <= y0) return 0;
  return (x1 - x0) * (y1 - y0);
}

export function rectGap(a, b) {
  const dx = Math.max(0, Math.max(b.x - (a.x + a.w), a.x - (b.x + b.w)));
  const dy = Math.max(0, Math.max(b.y - (a.y + a.h), a.y - (b.y + b.h)));
  return Math.sqrt(dx * dx + dy * dy);
}

export function rectInside(r, x0, y0, x1, y1, eps = 0.01) {
  return (
    r.x >= x0 - eps &&
    r.y >= y0 - eps &&
    r.x + r.w <= x1 + eps &&
    r.y + r.h <= y1 + eps
  );
}

export const PHASES = Object.freeze([
  "titleCard",
  "select",
  "run",
  "goal",
  "clear",
  "fail",
  "replay",
]);

// AC19: phase ごとの表示層の出し分け
export function visibleLayers(phase) {
  switch (phase) {
    case "titleCard":
      return {
        titleCard: true,
        course: false,
        navHud: false,
        trayHud: false,
        trayInteractive: false,
        trayOpacity: 0,
        clearHud: false,
      };
    case "select":
      return {
        titleCard: false,
        course: true,
        navHud: true,
        trayHud: true,
        trayInteractive: true,
        trayOpacity: 1,
        clearHud: false,
      };
    case "run":
    case "fail":
      return {
        titleCard: false,
        course: true,
        navHud: true,
        trayHud: true,
        trayInteractive: false,
        trayOpacity: 0.45,
        clearHud: false,
      };
    case "goal":
    case "replay":
      return {
        titleCard: false,
        course: true,
        navHud: true,
        trayHud: false,
        trayInteractive: false,
        trayOpacity: 0,
        clearHud: false,
      };
    case "clear":
      return {
        titleCard: false,
        course: true,
        navHud: true,
        trayHud: false,
        trayInteractive: false,
        trayOpacity: 0,
        clearHud: true,
      };
    default:
      throw new Error(`Unknown phase: ${phase}`);
  }
}
