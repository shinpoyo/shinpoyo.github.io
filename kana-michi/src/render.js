// Canvas 2D 描画（spec 6-1・6-4・6-5・7・7-1、木工おもちゃ箱ビジュアルアップグレード）

import { buildTubeCurve, clamp, dist, samplePolyline } from "./geometry.js";
import { LETTER_COLOR, LETTER_INNER, LETTER_RING, TILE_INNER, getLetterPolys } from "./letters.js";
import {
  COURSE_H,
  LOGICAL_H,
  LOGICAL_W,
  dekitaPos,
  hanamaruPos,
} from "./layout.js";
import { STRINGS } from "./strings.js";
import {
  drawBell,
  drawGadget,
  drawGadgetRing,
  drawGate,
  drawPinwheel,
  drawStringLink,
} from "./gadgets.js";

export const UI_FONT =
  '"Hiragino Maru Gothic ProN", "Rounded Mplus 1c", "BIZ UDPGothic", "Yu Gothic UI", "Meiryo", sans-serif';

const COLORS = {
  bgTop: "#FFF4E0",
  bgBottom: "#E3F2FF",
  tubeOuter: "#BFE3FF",
  tubeInner: "#EEF8FF",
  mouth: "#8CC8F0",
  frame: "#A0A0A0",
  ink: "#5B4636",
  ballA: "#FFD23F",
  ballAEdge: "#E0A800",
  ballADot: "#F4B400",
  ballB: "#8FE3CF",
  ballBEdge: "#3BB59A",
  ballBDot: "#61CAB2",
  pupil: "#33261B",
  net: "#D4A373",
  bristle: "#F6C1D0",
  pot: "#E07A5F",
  potRim: "#C8644A",
  pillar: "#C9A98A",
  stem: "#4CAF50",
  petal: "#FF9EC4",
  petalLight: "#FFC3DC",
  flowerCenter: "#FFD23F",
  red: "#E5484D",
  orange: "#FF8C42",
  returnArc: "#8CC8F0",
  confetti: ["#FF9EC4", "#FFD23F", "#6CCB6C", "#6FA8FF", "#FFAA33", "#FF8FA3"],
};

const CLOUD_SEEDS = [
  { x0: 280, y: 70, w: 150 },
  { x0: 560, y: 150, w: 120 },
  { x0: 1000, y: 230, w: 170 },
];

// レベルごとの折れ線キャッシュ
const levelCurveCache = new WeakMap();

function getLevelCurves(level) {
  let cached = levelCurveCache.get(level);
  if (!cached) {
    const tubes = level.tubes.map((t) => ({
      tube: t,
      measured: buildTubeCurve(t.pts),
    }));
    const startA = tubes.find((e) => e.tube.start === "A");
    const startGatePos = startA ? samplePolyline(startA.measured, 24) : null;
    cached = { tubes, startGatePos };
    levelCurveCache.set(level, cached);
  }
  return cached;
}

function roundRectPath(ctx, x, y, w, h, r) {
  const rr = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rr, y);
  ctx.lineTo(x + w - rr, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + rr);
  ctx.lineTo(x + w, y + h - rr);
  ctx.quadraticCurveTo(x + w, y + h, x + w - rr, y + h);
  ctx.lineTo(x + rr, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - rr);
  ctx.lineTo(x, y + rr);
  ctx.quadraticCurveTo(x, y, x + rr, y);
  ctx.closePath();
}

function tracePoly(ctx, poly) {
  if (!poly || poly.length < 2) return;
  ctx.beginPath();
  ctx.moveTo(poly[0][0], poly[0][1]);
  for (let i = 1; i < poly.length; i++) {
    ctx.lineTo(poly[i][0], poly[i][1]);
  }
}

// きらめき星（4芒星・演出の彩り用）
function drawSparkle(ctx, x, y, r, color = "#FFD23F", alpha = 1) {
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(x, y - r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.quadraticCurveTo(x, y, x, y + r);
  ctx.quadraticCurveTo(x, y, x - r, y);
  ctx.quadraticCurveTo(x, y, x, y - r);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

// 背景グラデーション＋やわらかい陽だまり（1280x720 全面）
export function drawSky(ctx) {
  const grad = ctx.createLinearGradient(0, 0, 0, LOGICAL_H);
  grad.addColorStop(0, COLORS.bgTop);
  grad.addColorStop(0.55, "#F6F6F2");
  grad.addColorStop(1, COLORS.bgBottom);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, LOGICAL_W, LOGICAL_H);

  // 左上からのやさしい昼の光
  const sun = ctx.createRadialGradient(220, 80, 20, 220, 80, 620);
  sun.addColorStop(0, "rgba(255, 252, 236, 0.55)");
  sun.addColorStop(1, "rgba(255, 252, 236, 0)");
  ctx.fillStyle = sun;
  ctx.fillRect(0, 0, LOGICAL_W, LOGICAL_H);
}

// クラフト有孔ボード風の極淡いドット模様（おもちゃの壁掛け盤面感）
function drawPegboardDots(ctx, maxH = COURSE_H) {
  ctx.save();
  ctx.fillStyle = "rgba(182, 148, 110, 0.14)";
  for (let y = 28; y < maxH - 12; y += 48) {
    for (let x = 28; x < LOGICAL_W - 12; x += 48) {
      ctx.beginPath();
      ctx.arc(x, y, 2.2, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.restore();
}

// 雲 3つ（立体感の淡い底影＋白い本体）
export function drawClouds(ctx, elapsedSec, reducedMotion = false) {
  const span = LOGICAL_W + 220;
  const shift = reducedMotion ? 0 : (elapsedSec / 40) * span;
  ctx.save();
  for (const c of CLOUD_SEEDS) {
    const x = ((c.x0 + shift + 200) % span) - 200;
    const y = c.y;
    const k = c.w / 160;

    // 雲の下の淡い水色トーン
    ctx.fillStyle = "rgba(208, 229, 248, 0.45)";
    ctx.beginPath();
    ctx.ellipse(x + 44 * k, y + 4 * k, 46 * k, 23 * k, 0, 0, Math.PI * 2);
    ctx.moveTo(x + 84 * k + 42 * k, y - 8 * k);
    ctx.ellipse(x + 84 * k, y - 8 * k, 42 * k, 29 * k, 0, 0, Math.PI * 2);
    ctx.moveTo(x + 122 * k + 38 * k, y + 6 * k);
    ctx.ellipse(x + 122 * k, y + 6 * k, 38 * k, 21 * k, 0, 0, Math.PI * 2);
    ctx.fill("nonzero");

    // 雲の本体（白 0.85）
    ctx.fillStyle = "rgba(255, 255, 255, 0.86)";
    ctx.beginPath();
    ctx.ellipse(x + 44 * k, y, 46 * k, 24 * k, 0, 0, Math.PI * 2);
    ctx.moveTo(x + 84 * k + 42 * k, y - 12 * k);
    ctx.ellipse(x + 84 * k, y - 12 * k, 42 * k, 30 * k, 0, 0, Math.PI * 2);
    ctx.moveTo(x + 122 * k + 38 * k, y + 2 * k);
    ctx.ellipse(x + 122 * k, y + 2 * k, 38 * k, 22 * k, 0, 0, Math.PI * 2);
    ctx.fill("nonzero");
  }
  ctx.restore();
}

// 筒の立体アクリルガラス描画（壁落ち影＋外 40px＋内 28px＋上下ツヤ線）
function drawTubeLayers(ctx, poly, outerColor, innerColor, width = 40, outerAlpha = 0.72) {
  const k = width / 40;
  ctx.save();
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  // 盤面へのやわらかい落ち影
  ctx.save();
  ctx.translate(0, 5 * k);
  ctx.strokeStyle = "rgba(91, 70, 54, 0.085)";
  ctx.lineWidth = 40 * k;
  tracePoly(ctx, poly);
  ctx.stroke();
  ctx.restore();

  // 外側の筒
  ctx.save();
  ctx.globalAlpha = outerAlpha;
  ctx.strokeStyle = outerColor;
  ctx.lineWidth = 40 * k;
  tracePoly(ctx, poly);
  ctx.stroke();
  ctx.restore();

  // 内側のガラス空洞
  ctx.strokeStyle = innerColor;
  ctx.lineWidth = 28 * k;
  tracePoly(ctx, poly);
  ctx.stroke();

  // 上側のくっきりツヤ線（8px 上）
  ctx.save();
  ctx.translate(0, -8 * k);
  ctx.strokeStyle = "rgba(255, 255, 255, 0.88)";
  ctx.lineWidth = 4.2 * k;
  tracePoly(ctx, poly);
  ctx.stroke();
  ctx.restore();

  // 下側のさりげないガラス反射線
  ctx.save();
  ctx.translate(0, 7 * k);
  ctx.strokeStyle = "rgba(255, 255, 255, 0.4)";
  ctx.lineWidth = 2 * k;
  tracePoly(ctx, poly);
  ctx.stroke();
  ctx.restore();

  ctx.restore();
}

function drawMouthRing(ctx, x, y, color, k = 1) {
  ctx.save();
  ctx.strokeStyle = "rgba(91, 70, 54, 0.14)";
  ctx.lineWidth = 4.5 * k;
  ctx.beginPath();
  ctx.arc(x, y + 1.5 * k, 17 * k, 0, Math.PI * 2);
  ctx.stroke();

  ctx.strokeStyle = color;
  ctx.lineWidth = 4 * k;
  ctx.beginPath();
  ctx.arc(x, y, 17 * k, 0, Math.PI * 2);
  ctx.stroke();

  // 口金の上ハイライト
  ctx.strokeStyle = "rgba(255, 255, 255, 0.65)";
  ctx.lineWidth = 1.8 * k;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.arc(x, y, 17 * k, -Math.PI * 0.78, -Math.PI * 0.22);
  ctx.stroke();
  ctx.restore();
}

function drawMouthLid(ctx, x, y, color, k = 1) {
  ctx.save();
  ctx.fillStyle = "rgba(91, 70, 54, 0.14)";
  ctx.beginPath();
  ctx.arc(x, y + 2 * k, 17.5 * k, 0, Math.PI * 2);
  ctx.fill();

  const grad = ctx.createRadialGradient(x - 5 * k, y - 5 * k, 2 * k, x, y, 18 * k);
  grad.addColorStop(0, "#BDE2FA");
  grad.addColorStop(0.55, color);
  grad.addColorStop(1, "#6EB1DC");
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(x, y, 17 * k, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = "rgba(255, 255, 255, 0.65)";
  ctx.lineWidth = 2 * k;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.arc(x, y, 12.5 * k, -Math.PI * 0.82, -Math.PI * 0.25);
  ctx.stroke();
  ctx.restore();
}

function drawFunnel(ctx, poly) {
  const [x0, y0] = poly[0];
  const [x1, y1] = poly[1];
  const dx = x1 - x0;
  const dy = y1 - y0;
  const l = Math.hypot(dx, dy) || 1;
  const ux = dx / l;
  const uy = dy / l;
  const nx = -uy;
  const ny = ux;
  const Q = (a, b) => [x0 + ux * a + nx * b, y0 + uy * a + ny * b];
  const pts = [Q(0, -20), Q(0, 20), Q(-24, 35), Q(-24, -35)];

  ctx.save();
  ctx.beginPath();
  ctx.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
  ctx.closePath();

  ctx.save();
  ctx.globalAlpha = 0.72;
  ctx.fillStyle = COLORS.tubeOuter;
  ctx.fill();
  ctx.restore();

  ctx.strokeStyle = COLORS.mouth;
  ctx.lineWidth = 3;
  ctx.lineJoin = "round";
  ctx.stroke();
  ctx.restore();
}

// ブレーキの毛（spec 7・7-1: 8px おき・内壁 ±14px から中心へ 10px・玉通過時は進行方向へ 20° なびく）
function drawBristles(ctx, measured, brakeLen, balls) {
  const L = measured.length;
  const s0 = Math.max(0, L - brakeLen);
  ctx.save();
  ctx.strokeStyle = COLORS.bristle;
  ctx.lineWidth = 2;
  ctx.lineCap = "round";

  for (let s = s0 + 4; s <= L - 4; s += 8) {
    const p = samplePolyline(measured, s);
    let bendDeg = 0;
    if (balls) {
      for (const b of balls) {
        if (!b || b.hidden) continue;
        if (dist(b.x, b.y, p.x, p.y) <= 28) {
          bendDeg = 20;
          break;
        }
      }
    }
    const rad = (bendDeg * Math.PI) / 180;
    const c = Math.cos(rad);
    const sn = Math.sin(rad);
    const nx = -p.ty;
    const ny = p.tx;

    for (const side of [1, -1]) {
      const bx = p.x + nx * 14 * side;
      const by = p.y + ny * 14 * side;
      const ix = -nx * side;
      const iy = -ny * side;
      const ex = bx + 10 * (ix * c + p.tx * sn);
      const ey = by + 10 * (iy * c + p.ty * sn);
      ctx.beginPath();
      ctx.moveTo(bx, by);
      ctx.lineTo(ex, ey);
      ctx.stroke();
    }
  }
  ctx.restore();
}

function drawCourseTube(ctx, entry, balls) {
  const { tube, measured } = entry;
  const poly = measured.poly;
  drawTubeLayers(ctx, poly, COLORS.tubeOuter, COLORS.tubeInner, 40, 0.72);
  if (tube.brake) {
    const len = tube.brake.len !== undefined ? tube.brake.len : 160;
    drawBristles(ctx, measured, len, balls);
  }
  if (tube.funnelA) {
    drawFunnel(ctx, poly);
  }
  const a = poly[0];
  const b = poly[poly.length - 1];
  if (tube.capA) {
    drawMouthLid(ctx, a[0], a[1], COLORS.mouth);
  } else {
    drawMouthRing(ctx, a[0], a[1], COLORS.mouth);
  }
  drawMouthRing(ctx, b[0], b[1], COLORS.mouth);
}

// 字の筒（コース用・飛んでいく字用）
export function drawLetterTube(ctx, ch, bx, by, scale = 1, showRings = true) {
  const strokes = getLetterPolys(ch, bx, by, scale);
  for (const st of strokes) {
    drawTubeLayers(ctx, st.poly, LETTER_COLOR[ch], LETTER_INNER[ch], 40 * scale, 0.78);
    if (st.rail && showRings) {
      const a = st.poly[0];
      const b = st.poly[st.poly.length - 1];
      drawMouthRing(ctx, a[0], a[1], LETTER_RING[ch], scale);
      drawMouthRing(ctx, b[0], b[1], LETTER_RING[ch], scale);
    }
  }
}

// 字タイル用の描画（spec 7-1: 124x124 内に 0.5倍、外 20px 不透明・内 10px・つや 2px を 4px 上へ）
export function drawLetterTileCanvas(canvas, ch) {
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  canvas.width = Math.round(116 * dpr);
  canvas.height = Math.round(116 * dpr);
  const ctx = canvas.getContext("2d");
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, 116, 116);

  const strokes = getLetterPolys(ch, 8, 8, 0.5);
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  for (const st of strokes) {
    // わずかな立体ドロップシャドウ
    ctx.save();
    ctx.translate(0, 2.5);
    ctx.strokeStyle = "rgba(91, 70, 54, 0.14)";
    ctx.lineWidth = 20;
    tracePoly(ctx, st.poly);
    ctx.stroke();
    ctx.restore();

    ctx.strokeStyle = LETTER_COLOR[ch];
    ctx.lineWidth = 20;
    tracePoly(ctx, st.poly);
    ctx.stroke();

    ctx.strokeStyle = TILE_INNER[ch];
    ctx.lineWidth = 10;
    tracePoly(ctx, st.poly);
    ctx.stroke();

    ctx.save();
    ctx.translate(0, -4);
    ctx.strokeStyle = "rgba(255, 255, 255, 0.85)";
    ctx.lineWidth = 2.2;
    tracePoly(ctx, st.poly);
    ctx.stroke();
    ctx.restore();
  }
}

// 影ヒント（spec 7: 太さ 40px・黒 0.12）
function drawShadowHint(ctx, ch, slot) {
  const strokes = getLetterPolys(ch, slot.x, slot.y, 1);
  ctx.save();
  ctx.strokeStyle = "rgba(91, 70, 54, 0.13)";
  ctx.lineWidth = 40;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  for (const st of strokes) {
    tracePoly(ctx, st.poly);
    ctx.stroke();
  }
  ctx.restore();
}

// 文字（白ステッカーふち＋やわらかい暖色影・太さ 700）
export function drawStyledText(
  ctx,
  text,
  x,
  y,
  size,
  fill,
  outline = 0,
  alpha = 1,
  dropShadow = false
) {
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.font = `700 ${size}px ${UI_FONT}`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  if (outline > 0) {
    if (dropShadow) {
      ctx.save();
      ctx.shadowColor = "rgba(91, 70, 54, 0.24)";
      ctx.shadowBlur = 10;
      ctx.shadowOffsetY = 5;
      ctx.strokeStyle = "#FFFFFF";
      ctx.lineWidth = outline * 2;
      ctx.lineJoin = "round";
      ctx.strokeText(text, x, y);
      ctx.restore();
    } else {
      ctx.strokeStyle = "#FFFFFF";
      ctx.lineWidth = outline * 2;
      ctx.lineJoin = "round";
      ctx.strokeText(text, x, y);
    }
  }
  ctx.fillStyle = fill;
  ctx.fillText(text, x, y);
  ctx.restore();
}

// わく（あたたかい凹みポケット＋光る選択枠＋点線流れ）
function drawSlotFrame(ctx, slot, opts) {
  const {
    selected = false,
    empty = true,
    isRunning = false,
    showHint = false,
    clockSec = 0,
    reducedMotion = false,
    shakeX = 0,
  } = opts;

  const op = empty ? 1 : isRunning ? 0.35 : 0.65;
  const rx = slot.x - 10;
  const ry = slot.y - 10;

  ctx.save();
  ctx.translate(shakeX, 0);

  // やわらかい半透明ポケット下地（空わくの収まり感）
  if (!isRunning) {
    ctx.save();
    roundRectPath(ctx, rx, ry, 220, 220, 24);
    ctx.fillStyle = empty
      ? selected
        ? "rgba(255, 251, 238, 0.58)"
        : "rgba(255, 252, 246, 0.36)"
      : "rgba(255, 253, 248, 0.16)";
    ctx.fill();
    if (selected) {
      ctx.strokeStyle = "rgba(255, 200, 70, 0.38)";
      ctx.lineWidth = 10;
      ctx.stroke();
    }
    ctx.restore();
  }

  // 点線枠
  ctx.globalAlpha = op;
  ctx.strokeStyle = selected ? "#B98856" : COLORS.frame;
  ctx.lineWidth = selected ? 6 : 4;
  ctx.setLineDash([14, 10]);
  if (selected && !reducedMotion) {
    ctx.lineDashOffset = -(clockSec * 24);
  }
  roundRectPath(ctx, rx, ry, 220, 220, 24);
  ctx.stroke();
  ctx.setLineDash([]);

  if (empty) {
    const qAlpha = selected
      ? reducedMotion
        ? 0.92
        : 0.8 + 0.2 * Math.sin((clockSec * Math.PI * 2) / 1.6)
      : 0.78;
    drawStyledText(
      ctx,
      STRINGS.questionMark,
      slot.x + 100,
      slot.y + 100,
      96,
      selected ? "#B98856" : COLORS.frame,
      showHint ? 4 : 3,
      qAlpha
    );
  }
  ctx.restore();
}

// ネット（spec 7・7-1・6-5: 落ちたときは玉の x で 12px 下向きたわみ 0.40 秒で 3回ゆれて戻る）
function drawNet(ctx, [x, y, w, h], bounce) {
  let deflect = 0;
  let hitX = x + w / 2;
  if (bounce && bounce.t >= 0 && bounce.t <= 0.4) {
    const u = bounce.t / 0.4;
    deflect = 12 * (1 - u) * (0.35 + 0.65 * Math.cos(u * Math.PI * 6));
    hitX = clamp(bounce.x, x, x + w);
  }

  const sagAt = (xx) => {
    const u = (xx - x) / w;
    let dy = 40 * u * (1 - u);
    if (deflect !== 0) {
      const distRatio = Math.abs(xx - hitX) / 130;
      if (distRatio < 1) {
        const weight = 0.5 * (1 + Math.cos(Math.PI * distRatio));
        dy += deflect * weight;
      }
    }
    return dy;
  };

  const topY = (xx) => y + sagAt(xx);
  const botY = (xx) => y + h - 12 + sagAt(xx);
  const N = Math.max(2, Math.round(w / 24));

  ctx.save();
  ctx.strokeStyle = COLORS.net;
  ctx.lineWidth = 3;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  ctx.beginPath();
  for (let i = 0; i <= N; i++) {
    const xx = x + (w * i) / N;
    const yy = topY(xx);
    if (i === 0) ctx.moveTo(xx, yy);
    else ctx.lineTo(xx, yy);
  }
  ctx.stroke();

  ctx.beginPath();
  for (let i = 0; i <= N; i++) {
    const xx = x + (w * i) / N;
    const yy = botY(xx);
    if (i === 0) ctx.moveTo(xx, yy);
    else ctx.lineTo(xx, yy);
  }
  ctx.stroke();

  for (let xx = x; xx < x + w; xx += 24) {
    const x2 = Math.min(x + w, xx + 24);
    ctx.beginPath();
    ctx.moveTo(xx, topY(xx));
    ctx.lineTo(x2, botY(x2));
    ctx.moveTo(x2, topY(x2));
    ctx.lineTo(xx, botY(xx));
    ctx.stroke();
  }
  ctx.restore();
}

// 玉（ころりん A / ちびころ B。立体グラデ＋つや＋うすピンクのほっぺ＋K3 転がり＆目線）
export function drawBall(ctx, x, y, opts = {}) {
  const {
    kind = "A",
    rollRad = 0.35,
    dirX = 0,
    dirY = 0,
    mood = "normal",
    scale = 1,
    scaleX = 1,
    scaleY = 1,
  } = opts;
  const isA = kind === "A";
  const k = (isA ? 1 : 0.85) * scale;
  const r = (isA ? 14 : 12) * scale;
  const fill = isA ? COLORS.ballA : COLORS.ballB;
  const hiColor = isA ? "#FFF199" : "#C9F8EC";
  const loColor = isA ? "#F6B91E" : "#5FD3B8";
  const edge = isA ? COLORS.ballAEdge : COLORS.ballBEdge;
  const dotColor = isA ? COLORS.ballADot : COLORS.ballBDot;
  const sw = (isA ? 2.2 : 3) * scale;

  ctx.save();
  ctx.translate(x, y);
  if (scaleX !== 1 || scaleY !== 1) {
    ctx.scale(scaleX, scaleY);
  }

  // 立体球体グラデーション
  const grad = ctx.createRadialGradient(-r * 0.32, -r * 0.35, r * 0.1, 0, 0, r);
  grad.addColorStop(0, hiColor);
  grad.addColorStop(0.52, fill);
  grad.addColorStop(1, loColor);

  ctx.fillStyle = grad;
  ctx.strokeStyle = edge;
  ctx.lineWidth = sw;
  ctx.beginPath();
  ctx.arc(0, 0, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // 転がり模様の点 3つ（120° おき）
  ctx.fillStyle = dotColor;
  for (let i = 0; i < 3; i++) {
    const a = rollRad + (i * Math.PI * 2) / 3;
    ctx.beginPath();
    ctx.arc(Math.cos(a) * 8 * k, Math.sin(a) * 8 * k, 2 * k, 0, Math.PI * 2);
    ctx.fill();
  }

  // さりげないほっぺ（ピンク）
  ctx.fillStyle = isA ? "rgba(255, 130, 120, 0.38)" : "rgba(255, 138, 160, 0.38)";
  for (const sx of [-1, 1]) {
    ctx.beginPath();
    ctx.ellipse(sx * 7.8 * k, 2.8 * k, 2.5 * k, 1.5 * k, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  // 左上の小さなツヤ
  ctx.fillStyle = "rgba(255, 255, 255, 0.5)";
  ctx.beginPath();
  ctx.ellipse(-4.5 * k, -8 * k, 3.6 * k, 1.8 * k, -0.4, 0, Math.PI * 2);
  ctx.fill();

  // 目（回転しない。黒目は進む向きへ 1.5px ずれる）
  const dLen = Math.hypot(dirX, dirY);
  const ux = dLen > 1e-4 ? dirX / dLen : 0;
  const uy = dLen > 1e-4 ? dirY / dLen : 0;

  for (const sx of [-1, 1]) {
    const ex = sx * 5 * k;
    const ey = -3 * k;

    ctx.fillStyle = "#FFFFFF";
    ctx.beginPath();
    ctx.arc(ex, ey, 4.5 * k, 0, Math.PI * 2);
    ctx.fill();

    const px = ex + ux * 1.5 * k;
    const py = ey + uy * 1.5 * k;
    ctx.fillStyle = COLORS.pupil;
    ctx.beginPath();
    ctx.arc(px, py, 2.25 * k, 0, Math.PI * 2);
    ctx.fill();

    // 小さな目のキャッチライト
    if (scale >= 1.5) {
      ctx.fillStyle = "#FFFFFF";
      ctx.beginPath();
      ctx.arc(px - 0.8 * k, py - 0.8 * k, 0.75 * k, 0, Math.PI * 2);
      ctx.fill();
    }

    if (mood === "sad") {
      ctx.fillStyle = fill;
      ctx.beginPath();
      ctx.arc(ex, ey, 4.9 * k, Math.PI, 0, false);
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = edge;
      ctx.lineWidth = 1.5 * scale;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(ex - 4.4 * k, ey);
      ctx.lineTo(ex + 4.4 * k, ey);
      ctx.stroke();
    }
  }
  ctx.restore();
}

// ease-out-back（c1 = 2.165 で最大 1.15 倍。spec 6-4）
export function easeOutBack(u) {
  if (u <= 0) return 0;
  if (u >= 1) return 1;
  const c1 = 2.165;
  const c3 = c1 + 1;
  const v = u - 1;
  return 1 + c3 * v * v * v + c1 * v * v;
}

// 花（6枚のふっくらグラデ花びら＋立体黄中心）
export function drawFlower(ctx, x, y, scales, k = 1) {
  ctx.save();
  let maxScale = 0;
  for (let i = 0; i < 6; i++) {
    const s = scales[i];
    if (s <= 0) continue;
    if (s > maxScale) maxScale = s;
    const rad = ((-90 + i * 60) * Math.PI) / 180;
    const px = x + Math.cos(rad) * 15 * s * k;
    const py = y + Math.sin(rad) * 15 * s * k;
    ctx.save();
    ctx.translate(px, py);
    ctx.rotate(rad + Math.PI / 2);
    const pGrad = ctx.createRadialGradient(0, -4 * s * k, 1, 0, 0, 14 * s * k);
    pGrad.addColorStop(0, COLORS.petalLight);
    pGrad.addColorStop(0.65, COLORS.petal);
    pGrad.addColorStop(1, "#F27FAA");
    ctx.fillStyle = pGrad;
    ctx.beginPath();
    ctx.ellipse(0, 0, 8.2 * s * k, 13.2 * s * k, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  if (maxScale > 0) {
    const cr = 12 * k * Math.max(0.5, Math.min(1, maxScale));
    const cGrad = ctx.createRadialGradient(x - cr * 0.3, y - cr * 0.3, cr * 0.1, x, y, cr);
    cGrad.addColorStop(0, "#FFF09A");
    cGrad.addColorStop(0.6, COLORS.flowerCenter);
    cGrad.addColorStop(1, "#F2B61D");
    ctx.fillStyle = cGrad;
    ctx.strokeStyle = "#E6A516";
    ctx.lineWidth = 1.6 * k;
    ctx.beginPath();
    ctx.arc(x, y, cr, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }
  ctx.restore();
}

function drawSprout(ctx, sx, top) {
  ctx.save();
  ctx.strokeStyle = COLORS.stem;
  ctx.lineWidth = 2.5;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(sx, top);
  ctx.lineTo(sx, top - 4);
  ctx.stroke();

  ctx.fillStyle = COLORS.stem;
  ctx.save();
  ctx.translate(sx - 4, top - 6);
  ctx.rotate((-26 * Math.PI) / 180);
  ctx.beginPath();
  ctx.ellipse(0, 0, 4.2, 2.6, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  ctx.save();
  ctx.translate(sx + 4, top - 6);
  ctx.rotate((26 * Math.PI) / 180);
  ctx.beginPath();
  ctx.ellipse(0, 0, 4.2, 2.6, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
  ctx.restore();
}

// 鉢の奥・柱・右のふちの芽・玉のうしろから伸びる茎（玉より先に描く）
export function drawPotBack(ctx, goal, goalT = -1, floorY = 524, scale = 1) {
  const gx = goal.x;
  const gy = goal.y;

  ctx.save();
  ctx.translate(gx, gy);
  ctx.scale(scale, scale);
  ctx.translate(-gx, -gy);

  const localTop = gy + 4;
  if (floorY > gy + 60 * scale) {
    const pillarH = (floorY - (gy + 60 * scale)) / scale;
    const pilGrad = ctx.createLinearGradient(gx - 8, 0, gx + 8, 0);
    pilGrad.addColorStop(0, "#DEC2A4");
    pilGrad.addColorStop(0.55, COLORS.pillar);
    pilGrad.addColorStop(1, "#B08D6E");
    ctx.fillStyle = pilGrad;
    ctx.fillRect(gx - 8, localTop + 56, 16, pillarH);
  }

  // 右のふちに芽だけ
  drawSprout(ctx, gx + 30, localTop);

  // 0.66〜0.86 秒で玉のうしろから茎が真上へ 56px のびる（ease-out）
  if (goalT >= 0.66) {
    const u = clamp((goalT - 0.66) / 0.2, 0, 1);
    const e = 1 - (1 - u) * (1 - u);
    ctx.strokeStyle = COLORS.stem;
    ctx.lineWidth = 5.5;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(gx, localTop);
    ctx.lineTo(gx, gy - 56 * e);
    ctx.stroke();
  }

  // 鉢本体の立体グラデ（奥）
  const potGrad = ctx.createLinearGradient(gx - 42, localTop, gx + 42, localTop);
  potGrad.addColorStop(0, "#EB8D73");
  potGrad.addColorStop(0.45, COLORS.pot);
  potGrad.addColorStop(1, "#C96348");
  ctx.fillStyle = potGrad;
  ctx.beginPath();
  ctx.moveTo(gx - 42, localTop);
  ctx.lineTo(gx + 42, localTop);
  ctx.lineTo(gx + 30, localTop + 56);
  ctx.lineTo(gx - 30, localTop + 56);
  ctx.closePath();
  ctx.fill();

  ctx.restore();
}

// 鉢の手前のふち（玉のあとに描く・spec 6-1・P9）
export function drawPotFront(ctx, goal, scale = 1) {
  const gx = goal.x;
  const gy = goal.y;
  const localTop = gy + 4;
  const hw = (dy) => 42 - (12 * dy) / 56;
  const h8 = hw(8);
  const h22 = hw(22);

  ctx.save();
  ctx.translate(gx, gy);
  ctx.scale(scale, scale);
  ctx.translate(-gx, -gy);

  // 上のふちから下へ 14px の鉢前面
  const frontGrad = ctx.createLinearGradient(gx - h8, localTop, gx + h8, localTop);
  frontGrad.addColorStop(0, "#EB8D73");
  frontGrad.addColorStop(0.45, COLORS.pot);
  frontGrad.addColorStop(1, "#C96348");
  ctx.fillStyle = frontGrad;
  ctx.beginPath();
  ctx.moveTo(gx - h8, localTop + 7.5);
  ctx.lineTo(gx + h8, localTop + 7.5);
  ctx.lineTo(gx + h22, localTop + 22);
  ctx.lineTo(gx - h22, localTop + 22);
  ctx.closePath();
  ctx.fill();

  // ふち直下の影ライン
  ctx.fillStyle = "rgba(130, 52, 34, 0.22)";
  ctx.fillRect(gx - h8 + 1, localTop + 8, h8 * 2 - 2, 3);

  // 上のふち 8px の帯（立体グラデ＋上ハイライト）
  const rimGrad = ctx.createLinearGradient(gx - 42, localTop, gx + 42, localTop);
  rimGrad.addColorStop(0, "#DC7A5E");
  rimGrad.addColorStop(0.45, COLORS.potRim);
  rimGrad.addColorStop(1, "#B25239");
  ctx.fillStyle = rimGrad;
  ctx.beginPath();
  ctx.moveTo(gx - 42, localTop);
  ctx.lineTo(gx + 42, localTop);
  ctx.lineTo(gx + h8, localTop + 8);
  ctx.lineTo(gx - h8, localTop + 8);
  ctx.closePath();
  ctx.fill();

  ctx.strokeStyle = "rgba(255, 224, 208, 0.45)";
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(gx - 39, localTop + 1.5);
  ctx.lineTo(gx + 39, localTop + 1.5);
  ctx.stroke();

  ctx.restore();
}

function drawPotFlower(ctx, goal, goalT) {
  if (goalT < 0.86) return;
  const scales = [0, 1, 2, 3, 4, 5].map((i) =>
    easeOutBack(clamp((goalT - 0.86 - 0.05 * i) / 0.25, 0, 1))
  );
  drawFlower(ctx, goal.x, goal.y - 56, scales, 1);
}

// 紙ふぶき 12枚（spec 6-4・6-4-2・reduced-motion 時は描かない）
function drawConfetti(ctx, goal, u, reducedMotion) {
  if (reducedMotion || u <= 0 || u >= 1) return;
  const gx = goal.x;
  const gy = goal.y;
  const e = 1 - (1 - u) * (1 - u);
  const minY = Math.max(gy - 220, 24);

  ctx.save();
  for (let i = 0; i < 12; i++) {
    const h = 140 + ((i * 37) % 81);
    const spread = (((i * 53) % 13) - 6) * 16;
    let x = gx + spread * e + Math.sin(u * 6 + i) * 6;
    let y = gy - 40 - (h - 40) * e;
    x = clamp(x, Math.max(24, gx - 110), Math.min(1256, gx + 110));
    y = clamp(y, minY, Math.min(536, gy));
    const rot = ((i * 47 + u * 300 * (i % 2 ? 1 : -1)) * Math.PI) / 180;

    ctx.save();
    ctx.globalAlpha = 1 - u;
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.fillStyle = COLORS.confetti[i % COLORS.confetti.length];
    ctx.beginPath();
    ctx.ellipse(0, 0, 5, 8, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  ctx.restore();
}

// 赤いはなまる（spec 6-4・6-4-2）
function drawHanamaru(ctx, goal, progress) {
  if (progress <= 0) return;
  const h = hanamaruPos(goal);
  const N = 150;
  const count = Math.round(N * clamp(progress, 0, 1));
  if (count < 2) return;

  ctx.save();
  ctx.shadowColor = "rgba(229, 72, 77, 0.25)";
  ctx.shadowBlur = 8;
  ctx.strokeStyle = COLORS.red;
  ctx.lineWidth = 8.5;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.beginPath();
  for (let i = 0; i <= count; i++) {
    const u = i / N;
    const a = (-135 * Math.PI) / 180 + u * 1.25 * Math.PI * 2;
    const r = 70 - 14 * u;
    const px = h.x + r * Math.cos(a);
    const py = h.y + r * Math.sin(a);
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.stroke();
  ctx.restore();
}

// 失敗でスタートへ戻る点線の弧
function drawReturnArc(ctx, fromPt, toPt) {
  ctx.save();
  ctx.strokeStyle = COLORS.returnArc;
  ctx.lineWidth = 4;
  ctx.setLineDash([10, 10]);
  ctx.lineCap = "round";
  ctx.beginPath();
  const steps = 32;
  for (let i = 0; i <= steps; i++) {
    const u = i / steps;
    const x = fromPt[0] + (toPt[0] - fromPt[0]) * u;
    const y = fromPt[1] + (toPt[1] - fromPt[1]) * u - 120 * 4 * u * (1 - u);
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.stroke();
  ctx.restore();
}

// 空のわく吹き出し「？に もじを いれてね」（木色枠＋やわらかい影・内側白維持）
function drawSpeechBubble(ctx, alpha) {
  if (alpha <= 0) return;
  const x = 640 - 260;
  const y = 280 - 45;
  const cx = 640;
  const by = y + 90;

  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.shadowColor = "rgba(91, 70, 54, 0.18)";
  ctx.shadowBlur = 16;
  ctx.shadowOffsetY = 6;
  ctx.fillStyle = "#FFFDF8";
  ctx.strokeStyle = "#C69C6D";
  ctx.lineWidth = 4;
  roundRectPath(ctx, x, y, 520, 90, 30);
  ctx.fill();
  ctx.shadowColor = "transparent";
  ctx.stroke();

  // 下向きのしっぽ
  ctx.beginPath();
  ctx.moveTo(cx - 16, by - 1);
  ctx.lineTo(cx, by + 22);
  ctx.lineTo(cx + 16, by - 1);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // しっぽ付け根の線を消す
  ctx.strokeStyle = "#FFFDF8";
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(cx - 13, by - 1);
  ctx.lineTo(cx + 13, by - 1);
  ctx.stroke();

  drawStyledText(ctx, STRINGS.emptySlotHint, cx, y + 45, 36, COLORS.ink, 0, alpha);
  ctx.restore();
}

// メインのあそぶ画面コース描画（描画順は spec 6-1 厳守、y < 560 クリップ）
export function renderPlayScene(ctx, state) {
  const {
    level,
    letters,
    selectedSlot,
    showCourse,
    showHint,
    isRunning,
    clockSec,
    reducedMotion,
    slotShake,
    bubbleAlpha,
    playSnapshot,
  } = state;

  drawSky(ctx);

  if (!showCourse || !level) {
    drawPegboardDots(ctx, LOGICAL_H);
    drawClouds(ctx, clockSec, reducedMotion);
    return;
  }

  const curves = getLevelCurves(level);

  ctx.save();
  ctx.beginPath();
  ctx.rect(0, 0, LOGICAL_W, COURSE_H);
  ctx.clip();

  // 1. ペグボード質感＆雲（背景）
  drawPegboardDots(ctx, COURSE_H);
  drawClouds(ctx, clockSec, reducedMotion);

  const gadgetStates = playSnapshot.gadgetStates;
  const stringLights = playSnapshot.stringLights;

  // 2. ひも・滑車・光の粒
  for (const g of level.gadgets) {
    if (g.trigger && g.trigger.on === "after" && g.trigger.string) {
      const lightU = stringLights.has(g.id) ? stringLights.get(g.id) : null;
      drawStringLink(ctx, level, g, gadgetStates, lightU);
    }
  }

  // 3. ネット
  for (const n of level.nets) {
    drawNet(ctx, n, playSnapshot.netBounce);
  }

  // 4. 筒（コース）
  for (const entry of curves.tubes) {
    drawCourseTube(ctx, entry, playSnapshot.balls);
  }

  // 5. 影ヒント・わく・筒（字）
  level.slots.forEach((slot, idx) => {
    const ch = letters[idx] || null;
    const answerCh = level.answer[idx];
    if (showHint && !isRunning && (!ch || ch !== answerCh)) {
      drawShadowHint(ctx, answerCh, slot);
    }
    const shakeX =
      slotShake && slotShake.indices.includes(idx) ? slotShake.offsetX : 0;
    drawSlotFrame(ctx, slot, {
      selected: !isRunning && selectedSlot === idx,
      empty: !ch,
      isRunning,
      showHint,
      clockSec,
      reducedMotion,
      shakeX,
    });
    if (ch) {
      drawLetterTube(ctx, ch, slot.x, slot.y, 1, true);
    }
  });

  // 6. しかけ（＋スタートの戸）
  for (const g of level.gadgets) {
    const gs = gadgetStates.get(g.id);
    drawGadget(ctx, g, gs);
  }
  if (curves.startGatePos) {
    drawGate(ctx, curves.startGatePos.x, curves.startGatePos.y, playSnapshot.startGateOpen);
  }

  // 7. 鉢の奥・柱・右ふちの芽・玉のうしろの茎
  drawPotBack(ctx, level.goal, playSnapshot.goalT, 524, 1);

  // 失敗で戻る点線の弧（玉の後ろ）
  for (const arc of playSnapshot.returnArcs || []) {
    drawReturnArc(ctx, arc.from, arc.to);
  }

  // 8. 玉
  for (const b of playSnapshot.balls) {
    if (!b || b.hidden) continue;
    drawBall(ctx, b.x, b.y, {
      kind: b.kind,
      rollRad: b.rollRad,
      dirX: b.dirX,
      dirY: b.dirY,
      mood: b.mood,
      scale: 1,
    });
  }

  // 9. 鉢の手前のふち（玉のあと・P9）
  drawPotFront(ctx, level.goal, 1);

  // 10. 花
  if (playSnapshot.goalT >= 0.86) {
    drawPotFlower(ctx, level.goal, playSnapshot.goalT);
  }

  // 11. しかけの輪（P7）
  for (const g of level.gadgets) {
    const gs = gadgetStates.get(g.id);
    if (gs && gs.ringU !== null) {
      drawGadgetRing(ctx, g, gs.ringU);
    }
  }

  // 12. 紙ふぶき
  if (playSnapshot.goalT >= 0.86) {
    const u = (playSnapshot.goalT - 0.86) / (2.2 - 0.86);
    drawConfetti(ctx, level.goal, u, reducedMotion);
  }

  // 13. 演出の文字（はなまる・できた！・おしい！・吹き出し）
  if (playSnapshot.goalT >= 1.06) {
    const hp = clamp((playSnapshot.goalT - 1.06) / 0.7, 0, 1);
    drawHanamaru(ctx, level.goal, hp);
  }
  if (playSnapshot.goalT >= 0.96) {
    const sc = Math.min(1, 0.5 + (0.5 * (playSnapshot.goalT - 0.96)) / 0.2);
    const d = dekitaPos(level.goal);
    ctx.save();
    ctx.translate(d.x, d.y);
    ctx.scale(sc, sc);
    drawStyledText(ctx, STRINGS.success, 0, 0, 80, COLORS.red, 6, 1, true);
    if (!reducedMotion) {
      const pulse = 0.75 + 0.25 * Math.sin(clockSec * 7);
      drawSparkle(ctx, -162, -26, 10 * pulse, "#FFD23F", 0.95);
      drawSparkle(ctx, 162, -22, 8 * pulse, "#FF9EC4", 0.95);
    }
    ctx.restore();
  }

  if (playSnapshot.failTextAlpha > 0) {
    drawStyledText(
      ctx,
      STRINGS.fail,
      640,
      200,
      72,
      COLORS.orange,
      6,
      playSnapshot.failTextAlpha,
      true
    );
  }

  if (bubbleAlpha > 0) {
    drawSpeechBubble(ctx, bubbleAlpha);
  }

  ctx.restore();
}

// やさしい木のおもちゃ台＋丘（タイトル・めんえらびの共通下地）
function drawStorybookHorizon(ctx, shelfY = 588) {
  ctx.save();
  // 奥の淡い丘
  ctx.fillStyle = "rgba(182, 224, 178, 0.34)";
  ctx.beginPath();
  ctx.moveTo(0, shelfY + 20);
  ctx.quadraticCurveTo(320, shelfY - 58, 660, shelfY - 12);
  ctx.quadraticCurveTo(1000, shelfY + 28, 1280, shelfY - 40);
  ctx.lineTo(1280, LOGICAL_H);
  ctx.lineTo(0, LOGICAL_H);
  ctx.closePath();
  ctx.fill();

  // 手前のあたたかい木製おもちゃ棚
  const shelfGrad = ctx.createLinearGradient(0, shelfY, 0, LOGICAL_H);
  shelfGrad.addColorStop(0, "#F5E0C2");
  shelfGrad.addColorStop(1, "#E7C9A1");
  ctx.fillStyle = shelfGrad;
  ctx.fillRect(0, shelfY, LOGICAL_W, LOGICAL_H - shelfY);

  // 棚の上端エッジ
  ctx.fillStyle = "#D4AE80";
  ctx.fillRect(0, shelfY, LOGICAL_W, 5);
  ctx.fillStyle = "rgba(255, 252, 245, 0.7)";
  ctx.fillRect(0, shelfY + 5, LOGICAL_W, 3);
  ctx.restore();
}

// タイトル専用：特製積み木＆ガラス筒ロゴ「もじのみち」
function drawTitleLogo(ctx, clockSec, reducedMotion) {
  const chars = Array.from(STRINGS.title); // ["も", "じ", "の", "み", "ち"]
  const tileSpec = [
    { fill: "#FFE4EA", border: "#FF8FA3", edge: "#DF6F85", tilt: -0.07, dy: 4 },
    { fill: "#FFF0D6", border: "#FFAA33", edge: "#D9861A", tilt: 0.05, dy: -6 },
    { fill: "#E1F6E1", border: "#6CCB6C", edge: "#4CA84C", tilt: -0.04, dy: 2 },
    { fill: "#E0EEFF", border: "#6FA8FF", edge: "#4D86DF", tilt: 0.06, dy: -5 },
    { fill: "#FFE4EA", border: "#FF8FA3", edge: "#DF6F85", tilt: -0.06, dy: 5 },
  ];

  // ロゴの背後をやさしく通る装飾ガラス筒リボン
  const ribbon = [
    [220, 198],
    [390, 152],
    [640, 178],
    [890, 148],
    [1060, 192],
  ];
  const ribbonCurve = buildTubeCurve(ribbon);
  drawTubeLayers(ctx, ribbonCurve.poly, COLORS.tubeOuter, COLORS.tubeInner, 34, 0.65);
  drawMouthRing(ctx, ribbon[0][0], ribbon[0][1], COLORS.mouth, 0.85);
  drawMouthRing(ctx, ribbon[ribbon.length - 1][0], ribbon[ribbon.length - 1][1], COLORS.mouth, 0.85);

  const spacing = 132;
  const startX = 640 - spacing * 2;
  const baseY = 166;

  chars.forEach((ch, i) => {
    const t = tileSpec[i % tileSpec.length];
    const bob = reducedMotion ? 0 : Math.sin(clockSec * 2.2 + i * 0.7) * 3.5;
    const cx = startX + i * spacing;
    const cy = baseY + t.dy + bob;

    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(t.tilt);

    // 接地影
    ctx.fillStyle = "rgba(91, 70, 54, 0.16)";
    roundRectPath(ctx, -56, -50, 112, 116, 28);
    ctx.fill();

    // 下の立体厚み（積み木リップ）
    ctx.fillStyle = t.edge;
    roundRectPath(ctx, -58, -52, 116, 112, 28);
    ctx.fill();

    // 積み木本体
    ctx.fillStyle = t.fill;
    ctx.strokeStyle = t.border;
    ctx.lineWidth = 6;
    roundRectPath(ctx, -58, -58, 116, 112, 28);
    ctx.fill();
    ctx.stroke();

    // 上部のぷっくりツヤ弧
    ctx.fillStyle = "rgba(255, 255, 255, 0.68)";
    roundRectPath(ctx, -44, -50, 88, 18, 9);
    ctx.fill();

    // 文字本体（白ステッカー縁＋こげ茶）
    drawStyledText(ctx, ch, 0, -1, 78, COLORS.ink, 5, 1);

    ctx.restore();
  });

  // 周囲の小さなきらめき
  const sp = reducedMotion ? 1 : 0.75 + 0.25 * Math.sin(clockSec * 4);
  drawSparkle(ctx, 274, 96, 12 * sp, "#FFD23F", 0.95);
  drawSparkle(ctx, 1006, 98, 11 * sp, "#FF9EC4", 0.95);
  drawSparkle(ctx, 972, 232, 8 * sp, "#6CCB6C", 0.85);
  drawSparkle(ctx, 304, 234, 8 * sp, "#6FA8FF", 0.85);
}

// タイトル画面の Canvas 描画（木工おもちゃ箱ビネット＋特製積み木ロゴ＋弾むころりん）
export function renderTitleScene(ctx, clockSec, reducedMotion) {
  drawSky(ctx);
  drawPegboardDots(ctx, 558);
  drawClouds(ctx, clockSec, reducedMotion);
  drawStorybookHorizon(ctx, 558);

  // 左の装飾ビネット（カーブガラス筒＋くるくる回る風車）
  const leftTube = buildTubeCurve([
    [52, 276],
    [118, 340],
    [186, 424],
    [252, 472],
  ]);
  drawTubeLayers(ctx, leftTube.poly, COLORS.tubeOuter, COLORS.tubeInner, 34, 0.7);
  drawMouthLid(ctx, 52, 276, COLORS.mouth, 0.85);
  drawMouthRing(ctx, 252, 472, COLORS.mouth, 0.85);
  drawPinwheel(ctx, 166, 294, reducedMotion ? 18 : clockSec * 42, 1.15);

  // 右の装飾ビネット（ゆれる金のすず＋棚にぴったり置いた咲いた鉢植え）
  const bellSwing = reducedMotion ? 0 : Math.sin(clockSec * 2.1) * 7;
  drawBell(ctx, 1094, 274, bellSwing, 1.15);

  const decoGoal = { x: 1112, y: 493 };
  drawPotBack(ctx, decoGoal, 2.0, 0, 1.08);
  drawPotFront(ctx, decoGoal, 1.08);
  drawFlower(ctx, decoGoal.x, decoGoal.y - 60, [1, 1, 1, 1, 1, 1], 1.1);

  // 特製ロゴ「もじのみち」
  drawTitleLogo(ctx, clockSec, reducedMotion);

  // 玉「ころりん」3倍（半径 42px）が題字の下で 1.0 秒周期に 12px はずむ（接地影＋ぷるん伸縮）
  const phase = reducedMotion ? 0 : Math.abs(Math.sin(clockSec * Math.PI));
  const bounce = phase * 12;
  const sx = reducedMotion ? 1 : 1 + (1 - phase) * 0.06 - phase * 0.03;
  const sy = reducedMotion ? 1 : 1 - (1 - phase) * 0.06 + phase * 0.03;

  // 接地影
  ctx.save();
  ctx.fillStyle = "rgba(91, 70, 54, 0.14)";
  ctx.beginPath();
  ctx.ellipse(640, 378, 36 - bounce * 0.6, 8 - bounce * 0.15, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  drawBall(ctx, 640, 326 - bounce, {
    kind: "A",
    rollRad: 0.35,
    dirX: 0,
    dirY: 0,
    mood: "normal",
    scale: 3,
    scaleX: sx,
    scaleY: sy,
  });

  // 横で小さく弾むちびころ（さりげない相棒）
  const miniPhase = reducedMotion ? 0 : Math.abs(Math.sin(clockSec * Math.PI + 0.9));
  const miniBounce = miniPhase * 8;
  ctx.save();
  ctx.fillStyle = "rgba(91, 70, 54, 0.12)";
  ctx.beginPath();
  ctx.ellipse(736, 378, 18 - miniBounce * 0.35, 5, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  drawBall(ctx, 736, 348 - miniBounce, {
    kind: "B",
    rollRad: 0.6,
    dirX: -1,
    dirY: -0.2,
    mood: "normal",
    scale: 1.8,
  });
}

// めんえらび画面の背景 Canvas 描画
export function renderSelectScene(ctx, clockSec, reducedMotion) {
  drawSky(ctx);
  drawPegboardDots(ctx, 560);
  drawClouds(ctx, clockSec, reducedMotion);
  drawStorybookHorizon(ctx, 558);

  // 左右の控えめなおもちゃ装飾（6カードと完全に離した外縁、鉢は棚にぴったり接地）
  drawPinwheel(ctx, 136, 396, reducedMotion ? 12 : clockSec * 36, 1.05);
  const rightGoal = { x: 1144, y: 501 };
  drawPotBack(ctx, rightGoal, 2.0, 0, 0.95);
  drawPotFront(ctx, rightGoal, 0.95);
  drawFlower(ctx, rightGoal.x, rightGoal.y - 53, [1, 1, 1, 1, 1, 1], 0.95);
}

// 花びらスカラップガーランド（旗は一切使わず丸い半円の花びら飾り）
function drawScallopGarland(ctx, x0, y0, x1, y1, count) {
  const palette = ["#FF9EC4", "#FFD23F", "#6CCB6C", "#6FA8FF", "#FFAA33"];
  ctx.save();
  ctx.strokeStyle = "#C69C6D";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(x0, y0);
  ctx.quadraticCurveTo((x0 + x1) / 2, (y0 + y1) / 2 + 44, x1, y1);
  ctx.stroke();

  for (let i = 1; i < count; i++) {
    const t = i / count;
    const inv = 1 - t;
    const cx = (x0 + x1) / 2;
    const cy = (y0 + y1) / 2 + 44;
    const px = inv * inv * x0 + 2 * inv * t * cx + t * t * x1;
    const py = inv * inv * y0 + 2 * inv * t * cy + t * t * y1;
    const tx = 2 * inv * (cx - x0) + 2 * t * (x1 - cx);
    const ty = 2 * inv * (cy - y0) + 2 * t * (y1 - cy);
    const ang = Math.atan2(ty, tx);

    ctx.save();
    ctx.translate(px, py);
    ctx.rotate(ang);
    ctx.fillStyle = palette[i % palette.length];
    ctx.beginPath();
    ctx.arc(0, 0, 14, 0, Math.PI, false);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = "rgba(255,255,255,0.45)";
    ctx.beginPath();
    ctx.arc(-4, 4, 3, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  ctx.restore();
}

// おわり画面の Canvas 描画（木製プランター棚に並んだ6つの鉢＋花びらガーランド＋喜ぶ玉たち）
export function renderEndingScene(ctx, clockSec, endingElapsed, reducedMotion) {
  drawSky(ctx);
  drawPegboardDots(ctx, 524);
  drawClouds(ctx, clockSec, reducedMotion);
  drawStorybookHorizon(ctx, 524);

  // 左右上コーナーの丸い花びらガーランド
  drawScallopGarland(ctx, -10, 26, 360, -6, 9);
  drawScallopGarland(ctx, 920, -6, 1290, 26, 9);

  // 「ぜんぶ できたね！」＋キラキラ
  drawStyledText(ctx, STRINGS.allClear, 640, 144, 62, COLORS.red, 7, 1, true);
  const sp = reducedMotion ? 1 : 0.75 + 0.25 * Math.sin(clockSec * 5);
  drawSparkle(ctx, 320, 126, 13 * sp, "#FFD23F", 0.95);
  drawSparkle(ctx, 960, 126, 13 * sp, "#FF9EC4", 0.95);
  drawSparkle(ctx, 366, 178, 8 * sp, "#6FA8FF", 0.85);
  drawSparkle(ctx, 916, 178, 8 * sp, "#6CCB6C", 0.85);

  // 6つの鉢を乗せる木製プランター棚（y=468）
  ctx.save();
  ctx.fillStyle = "rgba(91, 70, 54, 0.14)";
  roundRectPath(ctx, 152, 474, 976, 22, 11);
  ctx.fill();

  const shelfGrad = ctx.createLinearGradient(0, 466, 0, 488);
  shelfGrad.addColorStop(0, "#E5C298");
  shelfGrad.addColorStop(0.55, "#C69C6D");
  shelfGrad.addColorStop(1, "#A67C52");
  ctx.fillStyle = shelfGrad;
  roundRectPath(ctx, 150, 466, 980, 22, 11);
  ctx.fill();

  ctx.fillStyle = "rgba(255, 250, 240, 0.45)";
  roundRectPath(ctx, 162, 469, 956, 4, 2);
  ctx.fill();
  ctx.restore();

  // 6つの鉢（0.8倍）と花（1.5倍）を 0.15 秒ずつ順に咲かせる
  for (let i = 0; i < 6; i++) {
    const gx = 240 + i * 160;
    const gy = 420;
    const goal = { x: gx, y: gy };
    const startT = 0.2 + i * 0.15;
    const localT = endingElapsed - startT;
    const stemProgress = clamp(localT / 0.18, 0, 1);

    drawPotBack(ctx, goal, -1, 0, 0.8);
    if (stemProgress > 0) {
      const e = 1 - (1 - stemProgress) * (1 - stemProgress);
      ctx.save();
      ctx.strokeStyle = COLORS.stem;
      ctx.lineWidth = 5;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(gx, gy + 4 * 0.8);
      ctx.lineTo(gx, gy - 56 * e);
      ctx.stroke();
      ctx.restore();
    }
    drawPotFront(ctx, goal, 0.8);

    const flowerLocal = localT - 0.12;
    if (flowerLocal > 0) {
      const scales = [0, 1, 2, 3, 4, 5].map((p) =>
        easeOutBack(clamp((flowerLocal - p * 0.03) / 0.25, 0, 1))
      );
      drawFlower(ctx, gx, gy - 56, scales, 1.5);
    }
  }

  // 棚の左右でよろこんで跳ねるころりん＆ちびころ
  const bA = reducedMotion ? 0 : Math.abs(Math.sin(clockSec * Math.PI * 1.4)) * 12;
  const bB = reducedMotion ? 0 : Math.abs(Math.sin(clockSec * Math.PI * 1.4 + 1.1)) * 10;
  drawBall(ctx, 114, 434 - bA, { kind: "A", rollRad: 0.4, dirX: 1, dirY: -0.2, scale: 1.8 });
  drawBall(ctx, 1166, 438 - bB, { kind: "B", rollRad: 0.5, dirX: -1, dirY: -0.2, scale: 1.7 });
}

// 飛んでいく字のオーバーレイ描画（トレイより上の層・spec 4-1・7-1）
export function renderFlyingOverlay(ctx, flying) {
  ctx.clearRect(0, 0, LOGICAL_W, LOGICAL_H);
  if (!flying) return;
  const t = clamp(flying.elapsed / 0.25, 0, 1);
  const s = 0.6 + 0.4 * t;
  const cx = flying.from[0] + (flying.to[0] - flying.from[0]) * t;
  const cy = flying.from[1] + (flying.to[1] - flying.from[1]) * t;
  drawLetterTube(ctx, flying.ch, cx - 100 * s, cy - 100 * s, s, true);
}
