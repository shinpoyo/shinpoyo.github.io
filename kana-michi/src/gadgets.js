// しかけ・ひも・滑車・光の粒・しかけの輪（spec 6-3・7-1、木工おもちゃ質感アップグレード）
// 経過秒 → 状態計算 と Canvas 2D 描画。

import { clamp, measurePolyline, samplePolyline } from "./geometry.js";
import { gadgetRingSpec } from "./layout.js";

const PINWHEEL_COLORS = ["#FF6B6B", "#FFD93D", "#6BCB77", "#4D96FF"];
const PINWHEEL_SHADE = ["#E35252", "#E8BE24", "#4FB35B", "#377EE6"];
const WOOD = "#8B5E3C";
const WOOD_DARK = "#6F472B";
const WOOD_LIGHT = "#C69C6D";
const WOOD_HI = "#DFBC91";
const CUP_RIM = "#A47A4F";
const BELL_BODY = "#F2C14E";
const BELL_RIM = "#DDA83A";
const CLAPPER = "#B9852A";
const GATE_DOOR = "#6D597A";
const GATE_BOX = "#4E3F5A";
const STRING_COLOR = "#B08968";
const LIGHT_CORE = "#FFF3B0";
const LIGHT_GLOW = "#FFD23F";
const SHADOW_SOFT = "rgba(91, 70, 54, 0.14)";

function deg2rad(d) {
  return (d * Math.PI) / 180;
}

export function rotatePoint([px, py], [ox, oy], deg) {
  const rad = deg2rad(deg);
  const c = Math.cos(rad);
  const s = Math.sin(rad);
  const dx = px - ox;
  const dy = py - oy;
  return [ox + dx * c - dy * s, oy + dx * s + dy * c];
}

function easeInOutQuad(u) {
  return u < 0.5 ? 2 * u * u : 1 - 2 * (1 - u) * (1 - u);
}

// しかけの現在状態を、動き出しからの経過秒 elapsed（未発動なら -1）から計算する
// resetFactor (0..1): 失敗後に静止形へ直線的に戻す割合
export function evalGadgetState(gadget, elapsed, resetFactor = 0) {
  const k = 1 - clamp(resetFactor, 0, 1);
  if (elapsed < 0) {
    return {
      active: false,
      angle: 0,
      dominoT: -1,
      tilt: 0,
      open: 0,
      ringU: null,
      resetFactor: 0,
    };
  }

  const ringU = resetFactor === 0 && elapsed >= 0 && elapsed < 0.3 ? elapsed / 0.3 : null;

  if (gadget.kind === "pinwheel") {
    const u = clamp(elapsed / 1.0, 0, 1);
    const eased = 1 - (1 - u) * (1 - u);
    const rawAngle = 720 * eased;
    const angle = resetFactor > 0 ? (rawAngle % 360) * k : rawAngle;
    return { active: true, angle, dominoT: -1, tilt: 0, open: 0, ringU, resetFactor };
  }

  if (gadget.kind === "bell") {
    let rawAngle = 0;
    if (elapsed <= 1.2) {
      rawAngle = 24 * (1 - elapsed / 1.2) * Math.sin(2 * Math.PI * 2.5 * elapsed);
    }
    return {
      active: true,
      angle: rawAngle * k,
      dominoT: -1,
      tilt: 0,
      open: 0,
      ringU,
      resetFactor,
    };
  }

  if (gadget.kind === "domino") {
    return {
      active: true,
      angle: 0,
      dominoT: elapsed,
      tilt: 0,
      open: 0,
      ringU,
      resetFactor,
    };
  }

  if (gadget.kind === "seesaw") {
    let rawTilt = 0;
    if (elapsed >= 0.2) {
      const u = clamp((elapsed - 0.2) / 0.3, 0, 1);
      rawTilt = 16 * easeInOutQuad(u);
    }
    return {
      active: true,
      angle: 0,
      dominoT: -1,
      tilt: rawTilt * k,
      open: 0,
      ringU,
      resetFactor,
    };
  }

  if (gadget.kind === "gate") {
    const rawOpen = clamp(elapsed / 0.15, 0, 1);
    return {
      active: true,
      angle: 0,
      dominoT: -1,
      tilt: 0,
      open: rawOpen * k,
      ringU,
      resetFactor,
    };
  }

  return { active: false, angle: 0, dominoT: -1, tilt: 0, open: 0, ringU: null, resetFactor };
}

// ひもの付け根座標（spec 6-3）
export function gadgetAnchor(gadget, state) {
  if (gadget.kind === "pinwheel") return [gadget.x, gadget.y];
  if (gadget.kind === "bell") return [gadget.x, gadget.y - 20];
  if (gadget.kind === "seesaw") {
    const tilt = state?.tilt ?? 0;
    return rotatePoint([gadget.x + 80, gadget.y - 5], [gadget.x, gadget.y], -tilt);
  }
  if (gadget.kind === "gate") return [gadget.x, gadget.y + 20];
  return [gadget.x, gadget.y];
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

export function drawPinwheel(ctx, x, y, angleDeg = 0, scale = 1) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  // やわらかい壁の影
  ctx.save();
  ctx.translate(2, 4);
  ctx.strokeStyle = SHADOW_SOFT;
  ctx.lineWidth = 7;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(0, 50);
  ctx.stroke();
  ctx.restore();

  // 棒（#8B5E3C 太さ 6px、下へ 50px + 細いハイライト）
  ctx.strokeStyle = WOOD;
  ctx.lineWidth = 6;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(0, 50);
  ctx.stroke();

  ctx.strokeStyle = "rgba(255, 240, 220, 0.35)";
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(-1.2, 4);
  ctx.lineTo(-1.2, 46);
  ctx.stroke();

  // 羽根 4枚（折り紙風 2トーン陰影付き）
  ctx.save();
  ctx.rotate(deg2rad(angleDeg));
  for (let i = 0; i < 4; i++) {
    ctx.save();
    ctx.rotate(deg2rad(i * 90 - 45));
    // 影
    ctx.fillStyle = "rgba(91, 70, 54, 0.1)";
    ctx.beginPath();
    ctx.moveTo(1, 3);
    ctx.lineTo(31, 3);
    ctx.lineTo(16, 18);
    ctx.closePath();
    ctx.fill();

    // 本体
    const grad = ctx.createLinearGradient(0, 0, 26, 14);
    grad.addColorStop(0, PINWHEEL_COLORS[i]);
    grad.addColorStop(1, PINWHEEL_SHADE[i]);
    ctx.fillStyle = grad;
    ctx.strokeStyle = PINWHEEL_SHADE[i];
    ctx.lineWidth = 1.5;
    ctx.lineJoin = "round";
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(30, 0);
    ctx.lineTo(15, 15);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // 羽根の光沢ライン
    ctx.strokeStyle = "rgba(255, 255, 255, 0.45)";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(6, 2.5);
    ctx.lineTo(23, 2.5);
    ctx.stroke();
    ctx.restore();
  }
  ctx.restore();

  // 中心の白い留め具（半径 5px・ぷっくりハイライト）
  ctx.fillStyle = "#FFFFFF";
  ctx.strokeStyle = WOOD;
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.arc(0, 0, 5, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = "#FFD23F";
  ctx.beginPath();
  ctx.arc(0, 0, 2.2, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

export function drawBell(ctx, x, y, angleDeg = 0, scale = 1) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ctx.translate(-x, -y);

  const py = y - 44;

  // 腕木（幅 36px）＋影＋木玉
  ctx.strokeStyle = SHADOW_SOFT;
  ctx.lineWidth = 7;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(x - 18, py + 3);
  ctx.lineTo(x + 18, py + 3);
  ctx.stroke();

  ctx.strokeStyle = WOOD;
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(x - 18, py);
  ctx.lineTo(x + 18, py);
  ctx.stroke();

  ctx.strokeStyle = "rgba(255, 240, 220, 0.4)";
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(x - 15, py - 1.5);
  ctx.lineTo(x + 15, py - 1.5);
  ctx.stroke();

  for (const bx of [x - 18, x + 18]) {
    ctx.fillStyle = WOOD_LIGHT;
    ctx.strokeStyle = WOOD;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.arc(bx, py, 4.4, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }

  // 振り子部分
  ctx.translate(x, py);
  ctx.rotate(deg2rad(angleDeg));
  ctx.translate(-x, -py);

  // ひも
  ctx.strokeStyle = STRING_COLOR;
  ctx.lineWidth = 3;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(x, py);
  ctx.lineTo(x, y - 18);
  ctx.stroke();

  // 舌
  ctx.fillStyle = CLAPPER;
  ctx.beginPath();
  ctx.arc(x, y + 18, 4.8, 0, Math.PI * 2);
  ctx.fill();

  // 釣り鐘のやわらかい影
  ctx.save();
  ctx.translate(2, 4);
  ctx.fillStyle = SHADOW_SOFT;
  ctx.beginPath();
  ctx.moveTo(x - 20, y + 14);
  ctx.bezierCurveTo(x - 17, y + 6, x - 14, y + 2, x - 13, y - 6);
  ctx.bezierCurveTo(x - 12, y - 16, x - 6, y - 20, x, y - 20);
  ctx.bezierCurveTo(x + 6, y - 20, x + 12, y - 16, x + 13, y - 6);
  ctx.bezierCurveTo(x + 14, y + 2, x + 17, y + 6, x + 20, y + 14);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  // 釣り鐘本体（メタリック金グラデーション）
  const bGrad = ctx.createLinearGradient(x - 18, y - 16, x + 18, y + 12);
  bGrad.addColorStop(0, "#FFE28A");
  bGrad.addColorStop(0.45, BELL_BODY);
  bGrad.addColorStop(1, "#D69E2E");
  ctx.fillStyle = bGrad;
  ctx.strokeStyle = "#C68F25";
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(x - 20, y + 14);
  ctx.bezierCurveTo(x - 17, y + 6, x - 14, y + 2, x - 13, y - 6);
  ctx.bezierCurveTo(x - 12, y - 16, x - 6, y - 20, x, y - 20);
  ctx.bezierCurveTo(x + 6, y - 20, x + 12, y - 16, x + 13, y - 6);
  ctx.bezierCurveTo(x + 14, y + 2, x + 17, y + 6, x + 20, y + 14);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // 下のふち
  ctx.fillStyle = BELL_RIM;
  roundRectPath(ctx, x - 21, y + 11, 42, 6.5, 3.2);
  ctx.fill();

  // 左上の白いつや（3px、不透明度 0.85）
  ctx.strokeStyle = "rgba(255, 255, 255, 0.85)";
  ctx.lineWidth = 3;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(x - 7, y - 13);
  ctx.quadraticCurveTo(x - 9, y - 5, x - 11, y + 4);
  ctx.stroke();

  ctx.restore();
}

export function drawDomino(ctx, x, y, n, elapsed = -1, resetFactor = 0) {
  const k = 1 - clamp(resetFactor, 0, 1);
  const shelfW = (n - 1) * 30 + 40;
  ctx.save();

  // 板の影
  ctx.fillStyle = SHADOW_SOFT;
  roundRectPath(ctx, x - 20, y + 3, shelfW, 7, 3.5);
  ctx.fill();

  // 板（木グラデ）
  const pGrad = ctx.createLinearGradient(0, y, 0, y + 7);
  pGrad.addColorStop(0, WOOD_HI);
  pGrad.addColorStop(0.5, WOOD_LIGHT);
  pGrad.addColorStop(1, CUP_RIM);
  ctx.fillStyle = pGrad;
  roundRectPath(ctx, x - 20, y, shelfW, 6.5, 3);
  ctx.fill();

  for (let i = 0; i < n; i++) {
    const cx = x + i * 30;
    const u = elapsed < 0 ? 0 : clamp((elapsed - i * 0.11) / 0.18, 0, 1);
    const ang = 80 * u * u * k;

    ctx.save();
    ctx.translate(cx + 6, y);
    ctx.rotate(deg2rad(ang));
    ctx.translate(-(cx + 6), -y);

    // 影
    ctx.fillStyle = "rgba(91, 70, 54, 0.12)";
    roundRectPath(ctx, cx - 4, y - 48, 12, 48, 2.5);
    ctx.fill();

    // ドミノ 1枚（アイボリー立体感・ふち #555 2px）
    const dGrad = ctx.createLinearGradient(cx - 6, y - 50, cx + 6, y);
    dGrad.addColorStop(0, "#FFFFFF");
    dGrad.addColorStop(1, "#F3ECE2");
    ctx.fillStyle = dGrad;
    ctx.strokeStyle = "#555555";
    ctx.lineWidth = 2;
    roundRectPath(ctx, cx - 6, y - 50, 12, 50, 2.5);
    ctx.fill();
    ctx.stroke();

    // 真ん中の横線
    ctx.lineWidth = 1.5;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(cx - 3, y - 25);
    ctx.lineTo(cx + 3, y - 25);
    ctx.stroke();

    // 点 2つ
    ctx.fillStyle = "#555555";
    ctx.beginPath();
    ctx.arc(cx, y - 37, 2.1, 0, Math.PI * 2);
    ctx.arc(cx, y - 13, 2.1, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  }
  ctx.restore();
}

export function drawSeesaw(ctx, gadget, tiltDeg = 0) {
  const { x, y } = gadget;
  const [cx, cy] = gadget.cup;
  ctx.save();

  // 三角台の影
  ctx.fillStyle = SHADOW_SOFT;
  ctx.beginPath();
  ctx.moveTo(x + 2, y + 3);
  ctx.lineTo(x - 14, y + 29);
  ctx.lineTo(x + 18, y + 29);
  ctx.closePath();
  ctx.fill();

  // 三角の台（幅 30px、高さ 26px、木グラデ）
  const baseGrad = ctx.createLinearGradient(x - 15, y, x + 15, y + 26);
  baseGrad.addColorStop(0, "#9E6E49");
  baseGrad.addColorStop(1, WOOD_DARK);
  ctx.fillStyle = baseGrad;
  ctx.strokeStyle = WOOD_DARK;
  ctx.lineWidth = 2.5;
  ctx.lineJoin = "round";
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.lineTo(x - 15, y + 26);
  ctx.lineTo(x + 15, y + 26);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // 傾く板と皿
  ctx.translate(x, y);
  ctx.rotate(deg2rad(-tiltDeg));
  ctx.translate(-x, -y);

  // 板の影
  ctx.fillStyle = SHADOW_SOFT;
  roundRectPath(ctx, x - 80, y - 7, 160, 10, 4);
  ctx.fill();

  // 板 160x10px（木グラデ＋上ハイライト）
  const bGrad = ctx.createLinearGradient(0, y - 10, 0, y);
  bGrad.addColorStop(0, WOOD_HI);
  bGrad.addColorStop(0.55, WOOD_LIGHT);
  bGrad.addColorStop(1, CUP_RIM);
  ctx.fillStyle = bGrad;
  ctx.strokeStyle = CUP_RIM;
  ctx.lineWidth = 1.4;
  roundRectPath(ctx, x - 80, y - 10, 160, 10, 4.5);
  ctx.fill();
  ctx.stroke();

  // さじ形の皿（半円 半径 20px）
  const cupGrad = ctx.createLinearGradient(cx - 18, cy, cx + 18, cy + 20);
  cupGrad.addColorStop(0, WOOD_HI);
  cupGrad.addColorStop(1, CUP_RIM);
  ctx.fillStyle = cupGrad;
  ctx.strokeStyle = WOOD;
  ctx.lineWidth = 2;
  ctx.lineJoin = "round";
  ctx.beginPath();
  ctx.arc(cx, cy, 20, 0, Math.PI, false);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // 皿の内側の陰影
  ctx.fillStyle = "rgba(139, 94, 60, 0.34)";
  ctx.beginPath();
  ctx.arc(cx, cy + 1, 14, 0, Math.PI, false);
  ctx.closePath();
  ctx.fill();

  // 支点の真鍮リベット
  ctx.fillStyle = "#F2C14E";
  ctx.strokeStyle = WOOD_DARK;
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.arc(x, y - 5, 3.6, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.restore();
}

// ゲート（スタートの戸も同じ形: 箱は下側、戸を先に描いて箱の後ろへ下へ 44px 下がる）
export function drawGate(ctx, x, y, open = 0) {
  ctx.save();
  const dy = y - 20 + 44 * open;

  // 戸の影
  ctx.fillStyle = SHADOW_SOFT;
  roundRectPath(ctx, x - 3, dy + 2, 9, 40, 3);
  ctx.fill();

  // 戸（8x40、#6D597A + ハイライト）
  const doorGrad = ctx.createLinearGradient(x - 4, dy, x + 4, dy);
  doorGrad.addColorStop(0, "#856F96");
  doorGrad.addColorStop(0.55, GATE_DOOR);
  doorGrad.addColorStop(1, "#554361");
  ctx.fillStyle = doorGrad;
  roundRectPath(ctx, x - 4, dy, 8, 40, 3.5);
  ctx.fill();

  // 箱（16x10、#4E3F5A、筒の下側 + リベット）
  ctx.fillStyle = SHADOW_SOFT;
  roundRectPath(ctx, x - 7, y + 22, 16, 10, 3);
  ctx.fill();

  ctx.fillStyle = GATE_BOX;
  roundRectPath(ctx, x - 8, y + 20, 16, 10, 3);
  ctx.fill();

  ctx.fillStyle = "rgba(255, 255, 255, 0.28)";
  roundRectPath(ctx, x - 6, y + 21.5, 12, 2.5, 1.2);
  ctx.fill();
  ctx.restore();
}

export function drawGadget(ctx, gadget, state) {
  if (gadget.kind === "pinwheel") {
    drawPinwheel(ctx, gadget.x, gadget.y, state.angle);
  } else if (gadget.kind === "bell") {
    drawBell(ctx, gadget.x, gadget.y, state.angle);
  } else if (gadget.kind === "domino") {
    drawDomino(ctx, gadget.x, gadget.y, gadget.n, state.dominoT, state.resetFactor);
  } else if (gadget.kind === "seesaw") {
    drawSeesaw(ctx, gadget, state.tilt);
  } else if (gadget.kind === "gate") {
    drawGate(ctx, gadget.x, gadget.y, state.open);
  }
}

// しかけの輪（spec 6-3・P7: 白い輪 太さ 4px、0.3 秒で半径 +16px、不透明度 0.6 -> 0）
export function drawGadgetRing(ctx, gadget, u) {
  if (u === null || u === undefined || u < 0 || u >= 1) return;
  const sp = gadgetRingSpec(gadget);
  const r = sp.r + 16 * u;
  const fade = 1 - u;

  ctx.save();
  ctx.strokeStyle = `rgba(255, 210, 63, ${(0.55 * fade).toFixed(3)})`;
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.arc(sp.x, sp.y, r, 0, Math.PI * 2);
  ctx.stroke();

  ctx.shadowColor = `rgba(255, 210, 63, ${(0.75 * fade).toFixed(3)})`;
  ctx.shadowBlur = 6;
  ctx.strokeStyle = `rgba(255, 255, 255, ${(0.6 * fade).toFixed(3)})`;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(sp.x, sp.y, r, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();
}

// ひも・滑車・光の粒（spec 6-3・7-1）
export function drawStringLink(ctx, level, gadget, gadgetStates, lightU) {
  const prev = level.gadgets.find((h) => h.id === gadget.trigger.id);
  if (!prev) return;
  const prevState = gadgetStates.get(prev.id);
  const curState = gadgetStates.get(gadget.id);
  const pts = [
    gadgetAnchor(prev, prevState),
    ...(gadget.trigger.via || []),
    gadgetAnchor(gadget, curState),
  ];

  ctx.save();
  // ひもの淡い影
  ctx.strokeStyle = "rgba(91, 70, 54, 0.08)";
  ctx.lineWidth = 3.5;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.beginPath();
  ctx.moveTo(pts[0][0], pts[0][1] + 2);
  for (let i = 1; i < pts.length; i++) {
    ctx.lineTo(pts[i][0], pts[i][1] + 2);
  }
  ctx.stroke();

  // ひも
  ctx.strokeStyle = STRING_COLOR;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) {
    ctx.lineTo(pts[i][0], pts[i][1]);
  }
  ctx.stroke();

  // 滑車（角ごとに 半径 8.5px 木グラデ＋ハイライト軸）
  for (const [vx, vy] of gadget.trigger.via || []) {
    ctx.fillStyle = SHADOW_SOFT;
    ctx.beginPath();
    ctx.arc(vx + 1, vy + 2.5, 8.5, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = WOOD;
    ctx.strokeStyle = WOOD_DARK;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.arc(vx, vy, 8.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = WOOD_HI;
    ctx.beginPath();
    ctx.arc(vx, vy, 3.4, 0, Math.PI * 2);
    ctx.fill();
  }

  // 光の粒（0 <= lightU <= 1）
  if (lightU !== null && lightU !== undefined && lightU >= 0 && lightU <= 1) {
    const m = measurePolyline(pts);
    const p = samplePolyline(m, m.length * lightU);
    const grad = ctx.createRadialGradient(p.x, p.y, 2, p.x, p.y, 20);
    grad.addColorStop(0, LIGHT_GLOW);
    grad.addColorStop(0.55, "rgba(255, 210, 63, 0.6)");
    grad.addColorStop(1, "rgba(255, 210, 63, 0)");
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(p.x, p.y, 20, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = LIGHT_CORE;
    ctx.beginPath();
    ctx.arc(p.x, p.y, 7, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.restore();
}
