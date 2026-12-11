// 疑似3Dの歩道・街並み・キャラクター・演出を canvas に描く
import { TYPES, PLAYER_LOOK, ACTIONS, CROWD } from './data.js';

const CAM_BACK = 6.2; // カメラは自分の 6.2m 後ろ
const CAM_H = 3.9; // カメラの高さ（近づいた相手が自分の頭に隠れにくい高さ）
const NEAR = 0.6;
const FAR = 150;
const WALL_X = -2.05;
const CURB_X = 2.05;
const OUT = '#2b2235';
export const FONT = '"M PLUS Rounded 1c", "Hiragino Maru Gothic ProN", "Yu Gothic", system-ui, sans-serif';
export const DISPLAY = '"Dela Gothic One", "M PLUS Rounded 1c", "Hiragino Sans", sans-serif';
const TAU = Math.PI * 2;
const SFX = Object.fromEntries(ACTIONS.map((a) => [a.id, a.sfx]));
const ACT_COLOR = { skip: '#ffd21f', dance: '#ff5fa2', arms: '#ff8a2a', sing: '#3fd0c0', noise: '#a383ff' };

const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
const rand = (a, b) => a + Math.random() * (b - a);
function rng(seed) {
  let s = seed % 2147483647 || 1;
  return () => (s = (s * 16807) % 2147483647) / 2147483647;
}

// ---------- 小さな描画ヘルパー（person の中は 1 = 1m の座標） ----------
function rrPath(ctx, x, y, w, h, r) {
  r = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}
function rr(ctx, x, y, w, h, r, fill, lw) {
  rrPath(ctx, x, y, w, h, r);
  ctx.fillStyle = fill;
  ctx.fill();
  if (lw) {
    ctx.lineWidth = lw;
    ctx.strokeStyle = OUT;
    ctx.stroke();
  }
}
function oval(ctx, x, y, rx, ry, fill, lw) {
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, 0, 0, TAU);
  ctx.fillStyle = fill;
  ctx.fill();
  if (lw) {
    ctx.lineWidth = lw;
    ctx.strokeStyle = OUT;
    ctx.stroke();
  }
}
function poly(ctx, pts) {
  ctx.beginPath();
  ctx.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
}
function stroke2(ctx, pts, w, color, lw) {
  poly(ctx, pts);
  ctx.lineWidth = w + lw * 2;
  ctx.strokeStyle = OUT;
  ctx.stroke();
  ctx.lineWidth = w;
  ctx.strokeStyle = color;
  ctx.stroke();
}
function shade(hex, amt) {
  const n = parseInt(hex.slice(1), 16);
  const f = (c) => clamp(Math.round(c + (amt < 0 ? c : 255 - c) * amt), 0, 255);
  return `rgb(${f(n >> 16)},${f((n >> 8) & 255)},${f(n & 255)})`;
}
export function outlined(ctx, text, x, y, size, fill, stroke = OUT, font = DISPLAY, weight = 400) {
  ctx.font = `${weight} ${size}px ${font}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.lineJoin = 'round';
  ctx.lineWidth = Math.max(3, size * 0.22);
  ctx.strokeStyle = stroke;
  ctx.strokeText(text, x, y);
  ctx.fillStyle = fill;
  ctx.fillText(text, x, y);
}

// ---------- 人を描く ----------
const FACES = {
  neutral: { eyes: 'dot', brows: 'flat', mouth: 'line' },
  down: { eyes: 'down', brows: 'worried', mouth: 'tiny' },
  happy: { eyes: 'arc', brows: 'up', mouth: 'smile', blush: true },
  sing: { eyes: 'arc', brows: 'up', mouth: 'o', blush: true },
  surprised: { eyes: 'big', brows: 'up', mouth: 'o' },
  scared: { eyes: 'small', brows: 'worried', mouth: 'wavy', sweat: true },
  angry: { eyes: 'dot', brows: 'angry', mouth: 'frown', anger: true },
  annoyed: { eyes: 'half', brows: 'flat', mouth: 'line' },
  smug: { eyes: 'half', brows: 'up', mouth: 'smirk' },
  frozen: { eyes: 'blank', brows: 'up', mouth: 'line', lines: true },
  dizzy: { eyes: 'x', brows: 'worried', mouth: 'wavy' },
  phone: { eyes: 'down', brows: 'flat', mouth: 'tiny', glow: true },
  sweat: { eyes: 'dot', brows: 'worried', mouth: 'line', sweat: true },
  focus: { eyes: 'dot', brows: 'angry', mouth: 'line', sweat: true },
};

function arm(ctx, s, a1, a2, x, y, color, skin, lw) {
  const ex = x + s * Math.sin(a1) * 0.27;
  const ey = y + Math.cos(a1) * 0.27;
  const hx = ex + s * Math.sin(a2) * 0.25;
  const hy = ey + Math.cos(a2) * 0.25;
  stroke2(ctx, [[x, y], [ex, ey], [hx, hy]], 0.13, color, lw);
  oval(ctx, hx, hy, 0.062, 0.062, skin, lw);
  return [hx, hy];
}

function torsoDetail(ctx, L, shY, hipY, b, lw, back, k) {
  const w = 0.22 * b;
  if (back) {
    rr(ctx, -0.17, shY - 0.07, 0.34, 0.17, 0.08, shade(L.top, -0.14), lw);
    if (L.backText && k > 30) {
      ctx.save();
      ctx.scale(1 / k, 1 / k);
      outlined(ctx, L.backText, 0, (shY + hipY) * 0.5 * k + 0.04 * k, 0.16 * k, '#fff', shade(L.top, -0.35), DISPLAY);
      ctx.restore();
    }
    return;
  }
  ctx.lineWidth = lw;
  ctx.strokeStyle = OUT;
  switch (L.outfit) {
    case 'gakuran': {
      rr(ctx, -0.1, shY - 0.07, 0.2, 0.08, 0.03, shade(L.top, -0.25), lw);
      for (let i = 0; i < 4; i++) oval(ctx, 0, shY + 0.08 + i * 0.11, 0.022, 0.022, '#e7c24a', lw * 0.6);
      break;
    }
    case 'aloha': {
      poly(ctx, [[-0.1, shY - 0.04], [0, shY + 0.16], [0.1, shY - 0.04]]);
      ctx.fillStyle = L.skin || '#e9b98f';
      ctx.fill();
      ctx.stroke();
      for (const [fx, fy] of [[-0.14 * b, shY + 0.14], [0.12 * b, shY + 0.26], [-0.06 * b, shY + 0.36], [0.15 * b, shY + 0.05]]) {
        for (let i = 0; i < 5; i++) oval(ctx, fx + Math.cos((i * TAU) / 5) * 0.03, fy + Math.sin((i * TAU) / 5) * 0.03, 0.025, 0.025, '#fff3d6');
        oval(ctx, fx, fy, 0.018, 0.018, '#ffcf1f');
      }
      ctx.beginPath();
      ctx.moveTo(-0.12, shY);
      ctx.quadraticCurveTo(0, shY + 0.26, 0.12, shY);
      ctx.lineWidth = 0.022;
      ctx.strokeStyle = '#f2c12e';
      ctx.stroke();
      break;
    }
    case 'suit': {
      poly(ctx, [[-0.09, shY - 0.04], [0, shY + 0.2], [0.09, shY - 0.04]]);
      ctx.fillStyle = '#fff';
      ctx.fill();
      ctx.stroke();
      poly(ctx, [[0, shY + 0.0], [0.035, shY + 0.06], [0.022, shY + 0.34], [0, shY + 0.39], [-0.022, shY + 0.34], [-0.035, shY + 0.06]]);
      ctx.closePath();
      ctx.fillStyle = L.tie;
      ctx.fill();
      ctx.lineWidth = lw * 0.8;
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(-0.09, shY - 0.03);
      ctx.lineTo(-0.02, shY + 0.26);
      ctx.moveTo(0.09, shY - 0.03);
      ctx.lineTo(0.02, shY + 0.26);
      ctx.strokeStyle = shade(L.top, -0.35);
      ctx.stroke();
      break;
    }
    case 'stripe': {
      ctx.save();
      rrPath(ctx, -w, shY - 0.04, 2 * w, hipY - shY + 0.12, 0.11);
      ctx.clip();
      ctx.fillStyle = L.stripe;
      for (let y = shY + 0.04; y < hipY + 0.1; y += 0.12) ctx.fillRect(-w - 0.05, y, 2 * w + 0.1, 0.055);
      ctx.restore();
      rrPath(ctx, -w, shY - 0.04, 2 * w, hipY - shY + 0.12, 0.11);
      ctx.lineWidth = lw;
      ctx.strokeStyle = OUT;
      ctx.stroke();
      // 白い手袋の代わりの、赤いスカーフ
      poly(ctx, [[-0.12, shY - 0.03], [0.12, shY - 0.03], [0, shY + 0.1]]);
      ctx.closePath();
      ctx.fillStyle = '#d8262f';
      ctx.fill();
      ctx.stroke();
      break;
    }
    case 'jersey': {
      for (const sx of [-1, 1]) rr(ctx, sx * w * 0.78 - 0.025, shY, 0.05, hipY - shY + 0.04, 0.02, '#ffffff');
      ctx.beginPath();
      ctx.moveTo(0, shY - 0.03);
      ctx.lineTo(0, hipY + 0.06);
      ctx.lineWidth = 0.02;
      ctx.strokeStyle = shade(L.top, -0.4);
      ctx.stroke();
      rr(ctx, -0.11, shY - 0.07, 0.22, 0.07, 0.03, shade(L.top, -0.2), lw);
      break;
    }
    default: {
      // パーカー
      ctx.beginPath();
      ctx.moveTo(-0.05, shY + 0.01);
      ctx.lineTo(-0.06, shY + 0.15);
      ctx.moveTo(0.05, shY + 0.01);
      ctx.lineTo(0.06, shY + 0.15);
      ctx.lineWidth = 0.018;
      ctx.strokeStyle = '#f4f1ea';
      ctx.stroke();
      rr(ctx, -w * 0.62, hipY - 0.2, w * 1.24, 0.13, 0.05, shade(L.top, -0.12), lw * 0.7);
    }
  }
}

function hairFront(ctx, L, hy, R, lw) {
  ctx.fillStyle = L.hair;
  ctx.strokeStyle = OUT;
  ctx.lineWidth = lw;
  switch (L.hairStyle) {
    case 'bowl': {
      ctx.beginPath();
      ctx.arc(0, hy, R + 0.035, Math.PI, TAU);
      ctx.lineTo(R + 0.035, hy + 0.1);
      ctx.lineTo(R - 0.045, hy + 0.1);
      ctx.lineTo(R - 0.045, hy - 0.035);
      ctx.lineTo(-R + 0.045, hy - 0.035);
      ctx.lineTo(-R + 0.045, hy + 0.1);
      ctx.lineTo(-R - 0.035, hy + 0.1);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      break;
    }
    case 'pompadour': {
      ctx.beginPath();
      ctx.arc(0, hy, R + 0.02, Math.PI * 1.02, Math.PI * 1.98);
      ctx.lineTo(R - 0.03, hy - 0.1);
      ctx.quadraticCurveTo(0, hy - 0.2, -R + 0.03, hy - 0.1);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.ellipse(0.02, hy - R - 0.03, 0.28, 0.15, -0.08, 0, TAU);
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(0.02, hy - R - 0.03, 0.18, Math.PI * 1.15, Math.PI * 1.45);
      ctx.strokeStyle = 'rgba(255,255,255,.45)';
      ctx.lineWidth = 0.025;
      ctx.stroke();
      break;
    }
    case 'beanie': {
      for (const s of [-1, 1]) {
        poly(ctx, [[s * (R - 0.02), hy - 0.03], [s * (R + 0.07), hy + 0.07], [s * (R - 0.09), hy + 0.02]]);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      }
      ctx.beginPath();
      ctx.arc(0, hy - 0.04, R + 0.03, Math.PI, TAU);
      ctx.closePath();
      ctx.fillStyle = L.hat;
      ctx.fill();
      ctx.stroke();
      rr(ctx, -R - 0.05, hy - 0.1, 2 * R + 0.1, 0.1, 0.04, shade(L.hat, -0.2), lw);
      oval(ctx, 0, hy - R - 0.09, 0.07, 0.07, '#f4efe0', lw);
      break;
    }
    case 'side': {
      ctx.beginPath();
      ctx.arc(0, hy, R + 0.03, Math.PI, TAU);
      ctx.lineTo(R + 0.03, hy + 0.05);
      ctx.lineTo(R - 0.04, hy - 0.02);
      ctx.quadraticCurveTo(0.05, hy - 0.05, -0.08, hy - 0.14);
      ctx.quadraticCurveTo(-0.2, hy - 0.06, -R + 0.02, hy + 0.01);
      ctx.lineTo(-R - 0.03, hy + 0.05);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      break;
    }
    case 'afro': {
      ctx.beginPath();
      ctx.arc(0, hy, R + 0.05, Math.PI * 1.05, Math.PI * 1.95);
      ctx.quadraticCurveTo(0, hy - 0.12, -R * 0.95, hy - 0.08);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      break;
    }
    case 'beret': {
      ctx.beginPath();
      ctx.ellipse(-0.03, hy - R + 0.04, R + 0.1, 0.11, -0.12, 0, TAU);
      ctx.fillStyle = L.hat;
      ctx.fill();
      ctx.stroke();
      rr(ctx, -0.04, hy - R - 0.1, 0.05, 0.06, 0.02, L.hat, lw);
      break;
    }
    case 'bob': {
      ctx.beginPath();
      ctx.arc(0, hy, R + 0.04, Math.PI, TAU);
      ctx.lineTo(R + 0.04, hy + 0.02);
      ctx.lineTo(R - 0.06, hy - 0.03);
      ctx.lineTo(-R + 0.06, hy - 0.03);
      ctx.lineTo(-R - 0.04, hy + 0.02);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      break;
    }
    default: {
      ctx.beginPath();
      ctx.arc(0, hy, R + 0.03, Math.PI, TAU);
      ctx.lineTo(R + 0.03, hy - 0.02);
      ctx.quadraticCurveTo(0, hy - 0.12, -R - 0.03, hy - 0.02);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }
  }
}

function faceFeatures(ctx, L, expr, hy, R, lw) {
  const f = FACES[expr] || FACES.neutral;
  const eX = 0.105;
  const eY = hy + 0.045;
  const mY = hy + 0.175;
  const thin = Math.max(lw, 0.022);
  if (f.glow) oval(ctx, 0, hy + 0.12, 0.2, 0.13, 'rgba(120,205,255,.35)');
  if (f.blush) for (const s of [-1, 1]) oval(ctx, s * 0.17, hy + 0.11, 0.05, 0.028, 'rgba(255,120,140,.45)');
  ctx.strokeStyle = OUT;
  ctx.fillStyle = OUT;
  ctx.lineWidth = thin;
  if (L.shades) {
    for (const s of [-1, 1]) rr(ctx, s * eX - 0.078, eY - 0.048, 0.156, 0.088, 0.035, '#17141f', lw);
    ctx.beginPath();
    ctx.moveTo(-eX + 0.078, eY - 0.01);
    ctx.lineTo(eX - 0.078, eY - 0.01);
    ctx.lineWidth = thin;
    ctx.strokeStyle = OUT;
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(-eX - 0.04, eY - 0.03);
    ctx.lineTo(-eX - 0.01, eY - 0.03);
    ctx.moveTo(eX - 0.04, eY - 0.03);
    ctx.lineTo(eX - 0.01, eY - 0.03);
    ctx.strokeStyle = 'rgba(255,255,255,.6)';
    ctx.lineWidth = 0.016;
    ctx.stroke();
    ctx.strokeStyle = OUT;
    ctx.lineWidth = thin;
  } else {
    for (const s of [-1, 1]) {
      const x = s * eX;
      switch (f.eyes) {
        case 'down':
          ctx.beginPath();
          ctx.arc(x, eY - 0.01, 0.034, Math.PI * 0.15, Math.PI * 0.85);
          ctx.stroke();
          break;
        case 'arc':
          ctx.beginPath();
          ctx.arc(x, eY + 0.025, 0.038, Math.PI * 1.15, Math.PI * 1.85);
          ctx.stroke();
          break;
        case 'big':
          oval(ctx, x, eY, 0.058, 0.062, '#fff', thin);
          oval(ctx, x, eY + 0.005, 0.026, 0.03, OUT);
          break;
        case 'small':
          oval(ctx, x, eY, 0.05, 0.054, '#fff', thin);
          oval(ctx, x, eY, 0.013, 0.013, OUT);
          break;
        case 'blank':
          oval(ctx, x, eY, 0.055, 0.058, '#fff', thin);
          break;
        case 'half':
          oval(ctx, x, eY + 0.012, 0.03, 0.026, OUT);
          ctx.beginPath();
          ctx.moveTo(x - 0.045, eY - 0.008);
          ctx.lineTo(x + 0.045, eY - 0.008);
          ctx.stroke();
          break;
        case 'x':
          ctx.beginPath();
          ctx.moveTo(x - 0.035, eY - 0.035);
          ctx.lineTo(x + 0.035, eY + 0.035);
          ctx.moveTo(x + 0.035, eY - 0.035);
          ctx.lineTo(x - 0.035, eY + 0.035);
          ctx.stroke();
          break;
        default:
          oval(ctx, x, eY, 0.03, 0.045, OUT);
          oval(ctx, x + 0.01, eY - 0.015, 0.01, 0.012, '#fff');
      }
    }
  }
  if (L.glasses) {
    for (const s of [-1, 1]) {
      ctx.beginPath();
      ctx.arc(s * eX, eY, 0.068, 0, TAU);
      ctx.strokeStyle = '#3d3a52';
      ctx.lineWidth = thin;
      ctx.stroke();
    }
    ctx.beginPath();
    ctx.moveTo(-eX + 0.068, eY);
    ctx.lineTo(eX - 0.068, eY);
    ctx.stroke();
  }
  // まゆ
  ctx.strokeStyle = OUT;
  ctx.lineWidth = 0.028;
  ctx.beginPath();
  for (const s of [-1, 1]) {
    const x = s * eX;
    const by = eY - (L.shades ? 0.1 : 0.088);
    if (f.brows === 'up') {
      ctx.moveTo(x - 0.045, by + 0.005);
      ctx.quadraticCurveTo(x, by - 0.03, x + 0.045, by + 0.005);
    } else if (f.brows === 'angry') {
      ctx.moveTo(x - s * 0.045, by + 0.025);
      ctx.lineTo(x + s * 0.05, by - 0.018);
    } else if (f.brows === 'worried') {
      ctx.moveTo(x - s * 0.045, by - 0.02);
      ctx.lineTo(x + s * 0.05, by + 0.015);
    } else {
      ctx.moveTo(x - 0.045, by);
      ctx.lineTo(x + 0.045, by);
    }
  }
  ctx.stroke();
  // 口
  ctx.lineWidth = thin;
  ctx.beginPath();
  switch (f.mouth) {
    case 'tiny':
      ctx.moveTo(-0.02, mY);
      ctx.lineTo(0.02, mY);
      ctx.stroke();
      break;
    case 'smile':
      ctx.moveTo(-0.07, mY - 0.015);
      ctx.quadraticCurveTo(0, mY + 0.09, 0.07, mY - 0.015);
      ctx.closePath();
      ctx.fillStyle = '#c0384a';
      ctx.fill();
      ctx.stroke();
      break;
    case 'o':
      ctx.ellipse(0, mY + 0.01, 0.035, 0.045, 0, 0, TAU);
      ctx.fillStyle = '#7a2433';
      ctx.fill();
      ctx.stroke();
      break;
    case 'wavy':
      ctx.moveTo(-0.06, mY);
      for (let i = 1; i <= 4; i++) ctx.lineTo(-0.06 + i * 0.03, mY + (i % 2 ? -0.018 : 0.012));
      ctx.stroke();
      break;
    case 'frown':
      ctx.arc(0, mY + 0.05, 0.05, Math.PI * 1.2, Math.PI * 1.8);
      ctx.stroke();
      break;
    case 'smirk':
      ctx.moveTo(-0.05, mY);
      ctx.quadraticCurveTo(0.01, mY + 0.03, 0.06, mY - 0.03);
      ctx.stroke();
      break;
    default:
      ctx.moveTo(-0.04, mY);
      ctx.lineTo(0.04, mY);
      ctx.stroke();
  }
  if (f.sweat) {
    const x = R - 0.01;
    const y = hy - 0.1;
    ctx.beginPath();
    ctx.moveTo(x, y - 0.065);
    ctx.quadraticCurveTo(x + 0.05, y + 0.01, x, y + 0.035);
    ctx.quadraticCurveTo(x - 0.05, y + 0.01, x, y - 0.065);
    ctx.fillStyle = '#8fd3ff';
    ctx.fill();
    ctx.lineWidth = thin * 0.8;
    ctx.stroke();
  }
  if (f.anger) {
    const x = R - 0.07;
    const y = hy - R + 0.07;
    ctx.strokeStyle = '#e0303a';
    ctx.lineWidth = 0.026;
    ctx.beginPath();
    for (let i = 0; i < 4; i++) {
      const a = (i * Math.PI) / 2 + Math.PI / 4;
      const cx = x + Math.cos(a) * 0.045;
      const cy = y + Math.sin(a) * 0.045;
      ctx.moveTo(cx + Math.cos(a + 2.2) * 0.03, cy + Math.sin(a + 2.2) * 0.03);
      ctx.quadraticCurveTo(cx - Math.cos(a) * 0.02, cy - Math.sin(a) * 0.02, cx + Math.cos(a - 2.2) * 0.03, cy + Math.sin(a - 2.2) * 0.03);
    }
    ctx.stroke();
  }
  if (f.lines) {
    ctx.strokeStyle = '#5a6fd6';
    ctx.lineWidth = 0.018;
    ctx.beginPath();
    for (const x of [-0.13, -0.045, 0.045, 0.13]) {
      ctx.moveTo(x, hy - R + 0.06);
      ctx.lineTo(x, hy - 0.04);
    }
    ctx.stroke();
  }
}

// 1 人を描く。sx, sy は足もとの画面座標、k は 1m あたりのピクセル数
export function person(ctx, sx, sy, k, L, P) {
  const b = L.build || 1;
  const back = P.facing === 'back';
  const lw = Math.max(0.026, 1.3 / k);
  ctx.save();
  ctx.fillStyle = 'rgba(30,24,44,.22)';
  ctx.beginPath();
  ctx.ellipse(sx, sy, 0.36 * b * k, 0.1 * k, 0, 0, TAU);
  ctx.fill();
  ctx.translate(sx + (P.jx || 0) * k, sy - (P.bounce || 0) * k);
  ctx.scale(k, k);
  if (P.tilt) {
    ctx.translate(0, -0.55);
    ctx.rotate(P.tilt);
    ctx.translate(0, 0.55);
  }
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  const hipY = -0.62;
  const shY = L.hunch ? -1.05 : -1.1;
  const hy = (L.hunch ? -1.37 : -1.44) + (P.headBob || 0);
  const R = 0.29;
  const spread = P.spread || 1;
  for (const s of [-1, 1]) {
    const lift = s < 0 ? P.liftL || 0 : P.liftR || 0;
    const fx = s * 0.11 * b * spread;
    const fy = -0.06 - lift;
    stroke2(ctx, [[s * 0.1 * b, hipY], [fx, fy]], 0.155, L.bottom, lw);
    oval(ctx, fx, fy + 0.02, 0.095, 0.055, L.shoe, lw);
  }
  if (L.backpack && !back) rr(ctx, -0.28 * b, shY - 0.12, 0.56 * b, 0.56, 0.12, L.backpack, lw);
  rr(ctx, -0.22 * b, shY - 0.04, 0.44 * b, hipY - shY + 0.12, 0.11, L.top, lw);
  torsoDetail(ctx, L, shY, hipY, b, lw, back, k);
  if (L.backpack && !back) {
    for (const s of [-1, 1]) stroke2(ctx, [[s * 0.14 * b, shY - 0.02], [s * 0.15 * b, shY + 0.3]], 0.05, shade(L.backpack, -0.2), lw * 0.6);
  }
  const hands = [];
  for (const s of [-1, 1]) {
    const [a1, a2] = s < 0 ? P.armL : P.armR;
    hands.push(arm(ctx, s, a1, a2, s * 0.2 * b, shY + 0.05, L.top, L.skin, lw));
  }
  if (L.briefcase) {
    const [hx, hy2] = hands[1];
    rr(ctx, hx - 0.14, hy2 + 0.03, 0.28, 0.2, 0.03, L.briefcase, lw);
    ctx.beginPath();
    ctx.moveTo(hx - 0.05, hy2 + 0.03);
    ctx.lineTo(hx - 0.05, hy2 - 0.01);
    ctx.lineTo(hx + 0.05, hy2 - 0.01);
    ctx.lineTo(hx + 0.05, hy2 + 0.03);
    ctx.lineWidth = lw;
    ctx.strokeStyle = OUT;
    ctx.stroke();
  }
  if (L.phone && !back) {
    const px = (hands[0][0] + hands[1][0]) / 2;
    const py = (hands[0][1] + hands[1][1]) / 2;
    rr(ctx, px - 0.06, py - 0.1, 0.12, 0.18, 0.025, '#2a2a33', lw);
    rr(ctx, px - 0.045, py - 0.085, 0.09, 0.14, 0.012, '#8fd8ff');
  }
  // 頭
  if (!back && L.hairStyle === 'afro') oval(ctx, 0, hy - 0.1, R + 0.2, R + 0.15, L.hair, lw);
  if (!back && L.hairStyle === 'bob') rr(ctx, -R - 0.06, hy - 0.08, 2 * R + 0.12, R + 0.27, 0.12, L.hair, lw);
  for (const s of [-1, 1]) oval(ctx, s * (R - 0.01), hy + 0.04, 0.06, 0.075, L.skin, lw);
  if (back) {
    oval(ctx, 0, hy, R, R * 0.97, L.hair, lw);
    ctx.beginPath();
    ctx.arc(-0.06, hy - 0.08, 0.12, Math.PI * 1.1, Math.PI * 1.6);
    ctx.strokeStyle = 'rgba(255,255,255,.22)';
    ctx.lineWidth = 0.03;
    ctx.stroke();
  } else {
    oval(ctx, 0, hy, R, R * 0.97, L.skin, lw);
    hairFront(ctx, L, hy, R, lw);
    faceFeatures(ctx, L, P.expr || 'neutral', hy, R, lw);
    if (L.mime) {
      ctx.strokeStyle = OUT;
      ctx.lineWidth = 0.02;
      ctx.beginPath();
      for (const s of [-1, 1]) {
        ctx.moveTo(s * 0.1, hy - 0.11);
        ctx.lineTo(s * 0.1, hy - 0.05);
        ctx.moveTo(s * 0.1, hy + 0.06);
        ctx.lineTo(s * 0.1, hy + 0.11);
      }
      ctx.stroke();
    }
    if (L.headphones) {
      ctx.beginPath();
      ctx.arc(0, hy - 0.02, R + 0.09, Math.PI * 1.08, Math.PI * 1.92);
      ctx.lineWidth = 0.05 + lw * 2;
      ctx.strokeStyle = OUT;
      ctx.stroke();
      ctx.lineWidth = 0.05;
      ctx.strokeStyle = '#f2c12e';
      ctx.stroke();
      for (const s of [-1, 1]) rr(ctx, s * (R + 0.03) - 0.055, hy - 0.04, 0.11, 0.18, 0.045, '#f2c12e', lw);
    }
  }
  ctx.restore();
}

// カード用の顔アップ
export function drawPortrait(cv, type, expr = 'neutral') {
  const T = TYPES[type];
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  const size = cv.clientWidth || 56;
  if (cv.width !== Math.round(size * dpr)) {
    cv.width = Math.round(size * dpr);
    cv.height = Math.round(size * dpr);
  }
  const ctx = cv.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, size, size);
  const P = { facing: 'front', expr, armL: [0.12, 0.05], armR: [0.12, 0.05] };
  person(ctx, size / 2, 1.97 * size, size * 1.02, T.look, P);
}

// ---------- 街並み ----------
const FACADES = ['#f3e2c7', '#ecc9b2', '#cfe3d6', '#d9e1f0', '#f3d58f', '#e9b8a4', '#e2ebc7', '#f4f0e6', '#cbd6ea', '#f0cfd8'];
const AWNINGS = [['#d8262f', '#ffffff'], ['#1d50a2', '#ffffff'], ['#2f8f5b', '#f6f1e3'], ['#f0a020', '#ffffff'], ['#7a4ea8', '#ffffff']];
const SIGNS = ['喫茶', '古本', 'そば', '理容', '整体', 'パン', '薬局', '眼鏡', '銭湯', '酒店', '花屋', '金物', '写真館', '洋品店', 'たばこ'];

class Street {
  constructor(seed) {
    this.r = rng(seed);
    this.L = [];
    this.R = [];
    this.props = [];
    this.zl = -12;
    this.zr = -12;
    this.zp = -12;
    this.pi = 0;
  }
  pick(a) {
    return a[Math.floor(this.r() * a.length)];
  }
  ensure(zMin, zMax) {
    const r = this.r;
    while (this.zl < zMax) {
      const len = 4 + r() * 6;
      const kind = r() < 0.55 ? 'shop' : r() < 0.55 ? 'house' : 'flat';
      const h = kind === 'house' ? 5.4 + r() * 1.6 : kind === 'shop' ? 6 + r() * 5 : 11 + r() * 9;
      this.L.push({ z0: this.zl, z1: this.zl + len, h, kind, c: this.pick(FACADES), aw: this.pick(AWNINGS), sign: kind === 'shop' && r() < 0.85 ? this.pick(SIGNS) : null, vend: kind !== 'shop' && r() < 0.4 ? (r() < 0.5 ? '#d8262f' : '#1d50a2') : null });
      this.zl += len;
    }
    while (this.zr < zMax) {
      const len = 5 + r() * 9;
      this.R.push({ z0: this.zr, z1: this.zr + len, h: 6 + r() * 16, c: this.pick(FACADES) });
      this.zr += len;
    }
    while (this.zp < zMax) {
      const i = this.pi++;
      if (i % 2 === 0) this.props.push({ kind: 'pole', x: 2.45, z: this.zp + 2 });
      else this.props.push({ kind: 'tree', x: 2.65, z: this.zp + 3, s: 0.9 + r() * 0.3, c: r() });
      if (r() < 0.2) this.props.push({ kind: 'mirror', x: 2.33, z: this.zp + 7.5 });
      this.zp += 11;
    }
    if (this.L.length > 60 || this.props.length > 60 || this.R.length > 60) {
      const keep = (o) => (o.z1 ?? o.z) > zMin;
      this.L = this.L.filter(keep);
      this.R = this.R.filter(keep);
      this.props = this.props.filter(keep);
    }
  }
}

// 行動中のポーズ（自分にも、マネする相手にも使う）
function actPose(P, id, u, dur) {
  switch (id) {
    case 'skip': {
      const v = u / dur;
      P.bounce = Math.abs(Math.sin(v * Math.PI * 2)) * 0.28;
      const left = v % 0.5 < 0.25;
      P.liftL = left ? 0.22 : 0;
      P.liftR = left ? 0 : 0.22;
      P.armL = left ? [1.0, 1.5] : [0.3, 0.2];
      P.armR = left ? [0.3, 0.2] : [1.0, 1.5];
      break;
    }
    case 'dance': {
      const beat = Math.floor(u / 0.32) % 2;
      P.armL = beat ? [2.5, 2.75] : [0.5, 0.3];
      P.armR = beat ? [0.5, 0.3] : [2.5, 2.75];
      P.tilt = Math.sin(u * 9.8) * 0.13;
      P.bounce = Math.abs(Math.sin(u * 9.8)) * 0.06;
      P.spread = 1.5;
      P.liftL = P.liftR = 0;
      break;
    }
    case 'arms': {
      const o = (clamp(u / 0.14, 0, 1) * Math.PI) / 2;
      P.armL = [o, o];
      P.armR = [o, o];
      P.spread = 1.6;
      P.liftL = P.liftR = 0;
      P.bounce = u < 0.2 ? Math.sin((u / 0.2) * Math.PI) * 0.06 : 0;
      break;
    }
    case 'sing':
      P.armR = [0.55, -2.6];
      P.armL = [1.3 + Math.sin(u * 3) * 0.2, 1.7];
      P.tilt = Math.sin(u * 2.6) * 0.05;
      break;
    case 'noise':
      P.jx = Math.sin(u * 80) * 0.012;
      P.armL = [0.45, -1.9];
      P.armR = [0.45, -1.9];
      P.bounce = 0;
      P.liftL = P.liftR = 0;
      break;
  }
}

export class Scene {
  constructor(canvas) {
    this.cv = canvas;
    this.ctx = canvas.getContext('2d');
    this.street = new Street(20261205);
    this.W = 0;
    this.H = 0;
    this.dpr = 1;
    this.fx = [];
    this.safeTop = 0;
    this.pp = 0;
    this.t = 0;
    this.shake = 0;
    this.bandR = 0.54;
    this.emitT = 0;
    this.curAct = null;
    this.clouds = Array.from({ length: 6 }, (_, i) => ({ x: i / 6 + Math.random() * 0.1, y: 0.12 + Math.random() * 0.4, s: 0.6 + Math.random() * 0.8 }));
    const r = rng(77);
    this.skyline = Array.from({ length: 40 }, (_, i) => ({ x: (i / 40) * 2 - 1 + r() * 0.02, w: 0.03 + r() * 0.05, h: 0.2 + r() * 0.8 }));
    this.resize(true);
  }

  resize(force) {
    const r = this.cv.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const W = Math.max(1, Math.round(r.width));
    const H = Math.max(1, Math.round(r.height));
    if (!force && W === this.W && H === this.H && dpr === this.dpr) return;
    this.W = W;
    this.H = H;
    this.dpr = dpr;
    this.cv.width = Math.round(W * dpr);
    this.cv.height = Math.round(H * dpr);
    const u = Math.min(W, H * 0.62);
    this.F = (0.86 * u * CAM_BACK) / 3.8;
    this.feetY = H * 0.75;
    this.hy = this.feetY - (CAM_H * this.F) / CAM_BACK;
    this.cx = W / 2;
  }

  // 世界の点（x, 高さ y, カメラからの奥行き Z）を画面へ
  P(x, y, Z) {
    const k = this.F / Z;
    return [this.cx + x * k, this.hy + (CAM_H - y) * k];
  }

  // 吹き出し・表情は、相手 1 人ずつに持たせる（100人行列で何人もしゃべるため）
  say(e, text, style = 'say', life = 1.8) {
    if (e) e._bubble = { text, style, t: 0, life, at: this.t };
  }
  setExpr(e, name, dur = 1.2) {
    if (!e) return;
    e._expr = name;
    e._exprUntil = this.t + dur;
  }
  clearNpc() {}
  burst(kind, n = 18) {
    const s = this.ps;
    if (!s) return;
    const y = s.head;
    const colors = ['#ffd21f', '#ff5fa2', '#3fd0c0', '#a383ff', '#ff8a2a', '#ffffff'];
    for (let i = 0; i < n; i++) {
      const a = rand(0, TAU);
      const v = rand(80, 220);
      this.fx.push({ k: 'confetti', x: s.sx, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 120, life: rand(0.8, 1.3), max: 1.3, c: colors[i % colors.length], rot: rand(0, TAU), vr: rand(-10, 10) });
    }
  }
  // 相手の横に浮かぶ短い文字（効いた・逆効果など）
  // ゲージの右どなりに出す（吹き出しとは重ならない高さ）
  popText(e, text, color, size = 17) {
    const s = e && e._ns;
    if (!s) return;
    this.ctx.font = `400 ${size}px ${DISPLAY}`;
    const w = this.ctx.measureText(text).width + 8;
    const x = clamp(s.sx + 54 + w / 2, w / 2 + 6, this.W - w / 2 - 6);
    const y = Math.max(s.top - 18, this.safeTop + 8) + 4;
    this.fx.push({ k: 'text', x, y, vx: 0, vy: -10, life: 1.1, max: 1.1, ch: text, c: color, size });
  }
  // 画面のまん中あたりに大きく出す文字（100人行列の「まとめて！」など）
  banner(text, color) {
    const y = Math.max(this.safeTop + 54, this.H * 0.3);
    this.fx.push({ k: 'text', x: this.W / 2, y, vx: 0, vy: -14, life: 1.2, max: 1.2, ch: text, c: color, size: 26 });
  }
  stars(e, shake = 0.35) {
    const s = e && e._ns;
    if (!s) return;
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * TAU;
      this.fx.push({ k: 'star', x: s.sx, y: s.top + 20, vx: Math.cos(a) * 160, vy: Math.sin(a) * 160, life: 0.6, max: 0.6 });
    }
    this.shake = Math.max(this.shake, shake);
  }

  draw(G, dt) {
    const ctx = this.ctx;
    const crowd = G.crowd;
    const e = G.enc;
    const npcs = crowd ? crowd.walkers : e ? [e] : [];
    const pe = crowd ? crowd.playerView : e; // 自分の動き（行動・よろけ）
    this.t += dt;
    this.safeTop = G.safeTop || 0;
    for (const w of npcs) w._np = (w._np || 0) + Math.max(0, w.nv) * dt * (TAU / 1.1);
    const pv = crowd ? crowd.playerV : e ? e.playerV : 1.35;
    this.pp += Math.max(0, pv) * dt * (TAU / 1.25);
    ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    ctx.save();
    if (this.shake > 0) {
      this.shake -= dt;
      const m = this.shake * 22;
      ctx.translate(rand(-m, m), rand(-m, m));
    }
    const camZ = G.z - CAM_BACK;
    this.street.ensure(camZ - 2, camZ + FAR);
    this.sky();
    this.ground(camZ);
    this.band(crowd ? crowd.front : e, dt);
    for (const b of this.street.L) this.facadeL(b, camZ);
    this.rail(camZ);
    this.wires(camZ);
    const items = [];
    for (const p of this.street.props) {
      const Z = p.z - camZ;
      if (Z > NEAR && Z < FAR) items.push({ Z, p });
    }
    for (const w of npcs) {
      w._ns = null;
      if (CAM_BACK + w.d > 0.9 && w.d < 70) items.push({ Z: CAM_BACK + w.d, npc: w });
    }
    items.push({ Z: CAM_BACK, player: true });
    items.sort((a, b) => b.Z - a.Z);
    for (const it of items) {
      if (it.p) this.prop(it.p, it.Z);
      else if (it.npc) this.drawNpc(it.npc, it.Z);
      else this.drawPlayer(pe);
    }
    this.ns = e ? e._ns : null;
    this.overlays(G, pe, npcs, dt);
    this.updateFx(dt);
    ctx.restore();
  }

  sky() {
    const { ctx, W, hy } = this;
    const g = ctx.createLinearGradient(0, 0, 0, hy);
    g.addColorStop(0, '#4fa8ee');
    g.addColorStop(0.75, '#a6dbf7');
    g.addColorStop(1, '#fff1c9');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, hy + 2);
    ctx.fillStyle = 'rgba(255,255,255,.92)';
    for (const c of this.clouds) {
      const x = (((c.x + this.t * 0.005 * c.s) % 1.3) - 0.15) * W;
      const y = hy * c.y;
      const s = 22 * c.s;
      ctx.beginPath();
      ctx.ellipse(x, y, s * 1.6, s * 0.55, 0, 0, TAU);
      ctx.ellipse(x - s * 0.6, y - s * 0.25, s * 0.7, s * 0.55, 0, 0, TAU);
      ctx.ellipse(x + s * 0.5, y - s * 0.35, s * 0.8, s * 0.65, 0, 0, TAU);
      ctx.fill();
    }
    const u = Math.min(W, this.H * 0.62);
    ctx.fillStyle = '#b8cbe2';
    for (const b of this.skyline) {
      const x = this.cx + b.x * u * 0.9;
      const h = b.h * u * 0.09;
      ctx.fillRect(x, hy - h, b.w * u * 0.6, h + 1);
    }
  }

  gquad(x0, x1, z0, z1, camZ, fill) {
    const Z0 = Math.max(z0 - camZ, NEAR);
    const Z1 = Math.min(z1 - camZ, FAR);
    if (Z1 <= Z0) return;
    const a = this.P(x0, 0, Z0);
    const b = this.P(x1, 0, Z0);
    const c = this.P(x1, 0, Z1);
    const d = this.P(x0, 0, Z1);
    const ctx = this.ctx;
    ctx.beginPath();
    ctx.moveTo(a[0], a[1]);
    ctx.lineTo(b[0], b[1]);
    ctx.lineTo(c[0], c[1]);
    ctx.lineTo(d[0], d[1]);
    ctx.closePath();
    ctx.fillStyle = fill;
    ctx.fill();
  }

  // 壁の面（x 一定）の上の四角
  wquad(x, y0, y1, Z0, Z1, fill, line) {
    Z0 = Math.max(Z0, NEAR);
    Z1 = Math.min(Z1, FAR);
    if (Z1 <= Z0) return;
    const ctx = this.ctx;
    const a = this.P(x, y0, Z0);
    const b = this.P(x, y0, Z1);
    const c = this.P(x, y1, Z1);
    const d = this.P(x, y1, Z0);
    ctx.beginPath();
    ctx.moveTo(a[0], a[1]);
    ctx.lineTo(b[0], b[1]);
    ctx.lineTo(c[0], c[1]);
    ctx.lineTo(d[0], d[1]);
    ctx.closePath();
    ctx.fillStyle = fill;
    ctx.fill();
    if (line) {
      ctx.strokeStyle = line;
      ctx.lineWidth = 1;
      ctx.stroke();
    }
  }

  ground(camZ) {
    const { ctx, W, H, hy } = this;
    ctx.fillStyle = '#5d6170';
    ctx.fillRect(0, hy, W, H - hy);
    // 向かい側の歩道と建物
    this.gquad(9.3, 11.6, camZ, camZ + FAR, camZ, '#cfc2a8');
    for (let i = this.street.R.length - 1; i >= 0; i--) {
      const b = this.street.R[i];
      const Z0 = b.z0 - camZ;
      const Z1 = b.z1 - camZ;
      if (Z1 < NEAR || Z0 > FAR) continue;
      this.wquad(11.6, 0, b.h, Z0, Z1, b.c, 'rgba(60,50,70,.35)');
      if (Z0 < 70) for (let y = 2.8; y < b.h - 1; y += 3) this.wquad(11.59, y, y + 1.2, Z0 + 0.6, Z1 - 0.6, '#8fb3cc');
    }
    // 車道の線
    this.gquad(2.55, 2.68, camZ, camZ + FAR, camZ, '#f2f2ee');
    this.gquad(9.12, 9.25, camZ, camZ + FAR, camZ, '#f2f2ee');
    for (let z = Math.floor(camZ / 8) * 8; z < camZ + FAR; z += 8) this.gquad(5.9, 6.05, z, z + 3.5, camZ, '#f2f2ee');
    // 歩道
    this.gquad(WALL_X, CURB_X, camZ, camZ + FAR, camZ, '#dccfb4');
    const step = 0.6;
    ctx.lineWidth = 1;
    for (let z = Math.ceil((camZ + NEAR) / step) * step; z < camZ + 46; z += step) {
      const Z = z - camZ;
      const a = this.P(WALL_X, 0, Z);
      const b = this.P(CURB_X, 0, Z);
      ctx.strokeStyle = `rgba(130,108,76,${clamp(0.42 - Z / 100, 0.06, 0.4)})`;
      ctx.beginPath();
      ctx.moveTo(a[0], a[1]);
      ctx.lineTo(b[0], b[1]);
      if (Z < 24) {
        const row = Math.round(z / step);
        for (let x = WALL_X + (row % 2 ? 0.45 : 0.9); x < CURB_X - 0.1; x += 0.9) {
          const p = this.P(x, 0, Z);
          const q = this.P(x, 0, Z + step);
          ctx.moveTo(p[0], p[1]);
          ctx.lineTo(q[0], q[1]);
        }
      }
      ctx.stroke();
    }
    // 点字ブロック
    this.gquad(0.95, 1.25, camZ, camZ + FAR, camZ, '#f2c230');
    ctx.fillStyle = 'rgba(160,110,10,.35)';
    for (let z = Math.ceil((camZ + 1) / 0.3) * 0.3; z < camZ + 16; z += 0.3) {
      const Z = z - camZ;
      const k = this.F / Z;
      for (const x of [1.02, 1.1, 1.18]) {
        const [px, py] = this.P(x, 0, Z);
        ctx.beginPath();
        ctx.ellipse(px, py, 0.022 * k, 0.012 * k, 0, 0, TAU);
        ctx.fill();
      }
    }
    // 縁石
    this.gquad(CURB_X, CURB_X + 0.2, camZ, camZ + FAR, camZ, '#efeeea');
    this.gquad(CURB_X + 0.2, CURB_X + 0.26, camZ, camZ + FAR, camZ, '#9c9ea6');
  }

  // 自分の進路（相手がこの帯の外へ出れば成功）
  band(e, dt) {
    const target = e && !e.result ? e.playerR + e.T.r : e ? this.bandR : 0.54;
    this.bandR += (target - this.bandR) * (1 - Math.exp(-dt * 14));
    if (!e || e.result || e.d < 0.3) return;
    const r = this.bandR;
    const Z0 = CAM_BACK;
    const Z1 = CAM_BACK + e.d;
    const ctx = this.ctx;
    const a = this.P(-r, 0, Z0);
    const b = this.P(r, 0, Z0);
    const c = this.P(r, 0, Z1);
    const d = this.P(-r, 0, Z1);
    const g = ctx.createLinearGradient(0, a[1], 0, c[1]);
    g.addColorStop(0, 'rgba(255,255,255,.34)');
    g.addColorStop(1, 'rgba(255,255,255,.04)');
    ctx.beginPath();
    ctx.moveTo(a[0], a[1]);
    ctx.lineTo(b[0], b[1]);
    ctx.lineTo(c[0], c[1]);
    ctx.lineTo(d[0], d[1]);
    ctx.closePath();
    ctx.fillStyle = g;
    ctx.fill();
    ctx.setLineDash([6, 6]);
    ctx.lineWidth = 1.5;
    ctx.strokeStyle = 'rgba(255,255,255,.55)';
    ctx.beginPath();
    ctx.moveTo(a[0], a[1]);
    ctx.lineTo(d[0], d[1]);
    ctx.moveTo(b[0], b[1]);
    ctx.lineTo(c[0], c[1]);
    ctx.stroke();
    ctx.setLineDash([]);
  }

  facadeL(b, camZ) {
    const Z0 = b.z0 - camZ;
    const Z1 = b.z1 - camZ;
    if (Z1 < NEAR || Z0 > FAR) return;
    const x = WALL_X;
    this.wquad(x, 0, b.h, Z0, Z1, b.c, 'rgba(60,50,70,.4)');
    this.wquad(x, b.h - 0.35, b.h, Z0, Z1, shade(b.c, -0.25));
    if (Z0 > 75) return;
    const ctx = this.ctx;
    // 上の階の窓
    const top = b.kind === 'house' ? b.h - 1.2 : b.h - 1;
    for (let y = b.kind === 'shop' ? 3.5 : 2.9; y + 1.1 < top; y += 2.9) {
      for (let z = b.z0 + 0.6; z + 0.9 < b.z1 - 0.3; z += 1.7) {
        this.wquad(x, y, y + 1.1, z - camZ, z + 0.9 - camZ, '#8fb7d6', 'rgba(60,50,70,.5)');
        if (b.kind === 'flat') this.wquad(x, y - 0.25, y + 0.1, z - 0.3 - camZ, z + 1.2 - camZ, 'rgba(255,255,255,.55)');
      }
    }
    if (b.kind === 'shop') {
      this.wquad(x, 0.12, 2.35, b.z0 + 0.35 - camZ, b.z1 - 0.35 - camZ, '#a7cde0', 'rgba(60,50,70,.55)');
      for (let z = b.z0 + 1.5; z < b.z1 - 0.5; z += 1.3) this.wquad(x, 0.12, 2.35, z - camZ, z + 0.06 - camZ, '#6c7c8c');
      // ひさし
      const za = b.z0 + 0.2;
      const zb = b.z1 - 0.2;
      for (let z = za, i = 0; z < zb; z += 0.55, i++) {
        const z2 = Math.min(z + 0.55, zb);
        const Za = Math.max(z - camZ, NEAR);
        const Zb = z2 - camZ;
        if (Zb <= Za) continue;
        const p1 = this.P(x, 2.8, Za);
        const p2 = this.P(x, 2.8, Zb);
        const p3 = this.P(x + 0.6, 2.38, Zb);
        const p4 = this.P(x + 0.6, 2.38, Za);
        ctx.beginPath();
        ctx.moveTo(p1[0], p1[1]);
        ctx.lineTo(p2[0], p2[1]);
        ctx.lineTo(p3[0], p3[1]);
        ctx.lineTo(p4[0], p4[1]);
        ctx.closePath();
        ctx.fillStyle = b.aw[i % 2];
        ctx.fill();
      }
      // 袖看板
      if (b.sign && b.z0 + 0.5 - camZ > NEAR + 0.5) {
        const Z = b.z0 + 0.5 - camZ;
        const n = b.sign.length;
        const [x0, y0] = this.P(x + 0.12, 3.15 + n * 0.42, Z);
        const [x1, y1] = this.P(x + 0.58, 3.0, Z);
        ctx.fillStyle = '#fffdf6';
        ctx.fillRect(x0, y0, x1 - x0, y1 - y0);
        ctx.lineWidth = Math.max(1, (x1 - x0) * 0.08);
        ctx.strokeStyle = b.aw[0];
        ctx.strokeRect(x0, y0, x1 - x0, y1 - y0);
        const fs = (x1 - x0) * 0.62;
        if (fs > 7) {
          ctx.fillStyle = b.aw[0] === '#ffffff' ? OUT : b.aw[0];
          ctx.font = `800 ${fs}px ${FONT}`;
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          const gap = (y1 - y0) / n;
          for (let i = 0; i < n; i++) ctx.fillText(b.sign[i], (x0 + x1) / 2, y0 + gap * (i + 0.5));
        }
      }
    } else {
      if (b.kind === 'house') {
        this.wquad(x, 0, 1.35, Z0, Z1, '#bcb6ab', 'rgba(60,50,70,.45)');
        for (const y of [0.45, 0.9]) this.wquad(x, y, y + 0.03, Z0, Z1, 'rgba(90,80,70,.35)');
      } else {
        this.wquad(x, 0.1, 2.4, b.z0 + 0.8 - camZ, b.z0 + 2.4 - camZ, '#7fa3bd', 'rgba(60,50,70,.55)');
      }
      if (b.vend) {
        const z = b.z1 - 1.6;
        this.wquad(x + 0.01, 0, 1.85, z - camZ, z + 0.95 - camZ, b.vend, OUT);
        this.wquad(x + 0.02, 0.95, 1.7, z + 0.1 - camZ, z + 0.85 - camZ, '#f6f6ef');
        for (const y of [1.08, 1.3, 1.52]) {
          for (let i = 0; i < 4; i++) {
            const zz = z + 0.16 + i * 0.17;
            this.wquad(x + 0.03, y, y + 0.13, zz - camZ, zz + 0.09 - camZ, ['#e94b3c', '#3c8de9', '#f2c12e', '#43b26f'][(i + Math.round(y * 10)) % 4]);
          }
        }
      }
    }
  }

  rail(camZ) {
    const ctx = this.ctx;
    const x = 2.22;
    const pts = [];
    for (let z = Math.ceil((camZ + NEAR + 0.3) / 2) * 2; z < camZ + 70; z += 2) pts.push(z - camZ);
    for (let i = pts.length - 1; i > 0; i--) {
      const Za = pts[i];
      const Zb = pts[i - 1];
      for (const y of [0.55, 0.88]) {
        const a = this.P(x, y, Za);
        const b = this.P(x, y, Zb);
        ctx.beginPath();
        ctx.moveTo(a[0], a[1]);
        ctx.lineTo(b[0], b[1]);
        ctx.lineWidth = Math.max(1, (0.07 * this.F) / Zb);
        ctx.strokeStyle = '#f4f4f2';
        ctx.stroke();
      }
    }
    for (const Z of pts) {
      const [sx, sy] = this.P(x, 0, Z);
      const [, ty] = this.P(x, 0.95, Z);
      const w = Math.max(1, (0.07 * this.F) / Z);
      ctx.fillStyle = '#f4f4f2';
      ctx.fillRect(sx - w / 2, ty, w, sy - ty);
      ctx.fillStyle = 'rgba(60,60,80,.25)';
      ctx.fillRect(sx + w * 0.15, ty, w * 0.35, sy - ty);
    }
  }

  wires(camZ) {
    const poles = this.street.props.filter((p) => p.kind === 'pole' && p.z - camZ > NEAR);
    const ctx = this.ctx;
    ctx.strokeStyle = 'rgba(40,40,55,.6)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let i = 0; i + 1 < poles.length; i++) {
      const Za = poles[i].z - camZ;
      const Zb = poles[i + 1].z - camZ;
      for (const dx of [-0.6, 0, 0.6]) {
        const a = this.P(poles[i].x + dx, 7.6, Za);
        const b = this.P(poles[i + 1].x + dx, 7.6, Zb);
        const m = this.P(poles[i].x + dx, 7.1, (Za + Zb) / 2);
        ctx.moveTo(a[0], a[1]);
        ctx.quadraticCurveTo(m[0], m[1], b[0], b[1]);
      }
    }
    ctx.stroke();
  }

  prop(p, Z) {
    const ctx = this.ctx;
    const k = this.F / Z;
    const [sx, sy] = this.P(p.x, 0, Z);
    if (p.kind === 'pole') {
      const w = 0.3 * k;
      const top = this.P(p.x, 8.2, Z)[1];
      ctx.fillStyle = '#cfcac0';
      ctx.fillRect(sx - w / 2, top, w, sy - top);
      ctx.fillStyle = 'rgba(80,70,60,.25)';
      ctx.fillRect(sx + w * 0.1, top, w * 0.4, sy - top);
      // トラ巻き
      const y1 = this.P(p.x, 1.8, Z)[1];
      const n = 6;
      for (let i = 0; i < n; i++) {
        ctx.fillStyle = i % 2 ? '#1c1c22' : '#f2c230';
        ctx.fillRect(sx - w / 2, y1 + ((sy - y1) * i) / n, w, (sy - y1) / n + 0.5);
      }
      const yb = this.P(p.x, 7.6, Z)[1];
      ctx.fillStyle = '#8a8579';
      ctx.fillRect(sx - 0.75 * k, yb - 0.06 * k, 1.5 * k, 0.12 * k);
      const yt = this.P(p.x, 6.4, Z)[1];
      ctx.fillStyle = '#9da2a8';
      ctx.fillRect(sx - 0.55 * k, yt - 0.35 * k, 0.4 * k, 0.6 * k);
    } else if (p.kind === 'tree') {
      const s = p.s;
      const top = this.P(p.x, 2.3 * s, Z)[1];
      ctx.fillStyle = '#a3a39d';
      ctx.fillRect(sx - 0.55 * k, sy - 0.18 * k, 1.1 * k, 0.18 * k);
      ctx.fillStyle = '#7b5536';
      ctx.fillRect(sx - 0.11 * k, top, 0.22 * k, sy - top - 0.1 * k);
      const greens = p.c < 0.5 ? ['#3f9a52', '#55b866', '#2f7d44'] : ['#4ea35a', '#6cc36f', '#3a8a4a'];
      const cy = this.P(p.x, 3.2 * s, Z)[1];
      const blobs = [[0, 0, 1.15], [-0.7, 0.25, 0.8], [0.75, 0.2, 0.85], [0.1, -0.7, 0.85]];
      for (let i = 0; i < blobs.length; i++) {
        const [bx, by, br] = blobs[i];
        ctx.fillStyle = greens[i === 0 ? 2 : i % 2];
        ctx.beginPath();
        ctx.arc(sx + bx * s * k, cy + by * s * k, br * s * k, 0, TAU);
        ctx.fill();
      }
      ctx.fillStyle = 'rgba(255,255,255,.15)';
      ctx.beginPath();
      ctx.arc(sx - 0.3 * s * k, cy - 0.5 * s * k, 0.45 * s * k, 0, TAU);
      ctx.fill();
    } else if (p.kind === 'mirror') {
      const top = this.P(p.x, 2.9, Z)[1];
      ctx.fillStyle = '#f07c22';
      ctx.fillRect(sx - 0.045 * k, top, 0.09 * k, sy - top);
      const cy = this.P(p.x, 3.2, Z)[1];
      ctx.beginPath();
      ctx.arc(sx, cy, 0.4 * k, 0, TAU);
      ctx.fillStyle = '#f07c22';
      ctx.fill();
      const g = ctx.createLinearGradient(sx - 0.3 * k, cy - 0.3 * k, sx + 0.3 * k, cy + 0.3 * k);
      g.addColorStop(0, '#e9f6ff');
      g.addColorStop(1, '#7fb2d6');
      ctx.beginPath();
      ctx.arc(sx, cy, 0.32 * k, 0, TAU);
      ctx.fillStyle = g;
      ctx.fill();
    }
  }

  npcExpr(e) {
    if (e._expr && e._exprUntil > this.t) return e._expr;
    const id = e.T.id;
    if (e.result === 'fail') {
      if (e.failType === 'yield') return id === 'phone' ? 'phone' : id === 'timid' ? 'happy' : 'smug';
      return e.post < 1.4 ? 'dizzy' : 'annoyed';
    }
    if (e.result === 'success') return { timid: 'scared', tough: 'annoyed', music: 'happy', hurry: 'focus', phone: 'surprised', dancer: 'happy', mimic: 'surprised' }[id];
    if (e.freezeT > 0) return 'frozen';
    if (e.dodging) return { timid: 'scared', tough: 'annoyed', music: 'sing', hurry: 'focus', phone: 'surprised', dancer: 'sing', mimic: 'surprised' }[id];
    if (id === 'phone') return e.distracted ? 'phone' : 'neutral';
    if (id === 'tough') return e.ratio > 0.35 ? 'sweat' : 'neutral';
    if (id === 'timid') return e.aware ? 'sweat' : 'down';
    if (id === 'hurry') return 'focus';
    if (id === 'music') return 'sing';
    if (id === 'dancer') return e.npcAct ? 'sing' : 'happy';
    return 'neutral';
  }

  npcPose(e) {
    const id = e.T.id;
    const s = Math.sin(e._np || 0);
    const P = {
      facing: 'front',
      expr: this.npcExpr(e),
      armL: [0.12 - s * 0.1, 0.05 - s * 0.12],
      armR: [0.12 + s * 0.1, 0.05 + s * 0.12],
      liftL: Math.max(0, s) * 0.08,
      liftR: Math.max(0, -s) * 0.08,
      bounce: Math.abs(s) * 0.02,
    };
    if (id === 'tough') {
      P.armL = [0.34 - s * 0.08, 0.22];
      P.armR = [0.34 + s * 0.08, 0.22];
      P.tilt = s * 0.035;
    } else if (id === 'timid') {
      P.armL = [0.05, 0.0];
      P.armR = [0.05, 0.0];
    } else if (id === 'hurry') {
      P.armR = [0.06, 0.02];
      P.armL = [0.2 - s * 0.35, 0.1 - s * 0.45];
      P.bounce = Math.abs(s) * 0.035;
    } else if (id === 'music') {
      P.headBob = Math.sin(this.t * 7) * 0.012;
    } else if (id === 'dancer') {
      P.tilt = Math.sin(this.t * 8) * 0.06;
      P.armL = [0.5 + s * 0.3, 1.2];
      P.armR = [0.5 - s * 0.3, 1.2];
    } else if (id === 'phone') {
      const low = !e.distracted || !!e.result;
      P.armL = low ? [0.2, -1.1] : [0.25, -2.3];
      P.armR = P.armL.slice();
    }
    if (e.npcAct && !e.dodging && !e.result && e.freezeT <= 0) actPose(P, e.npcAct.id, e.npcAct.t, e.npcAct.dur);
    if (e.freezeT > 0) {
      P.liftL = P.liftR = 0;
      P.bounce = 0;
      P.armL = [0.22, 0.25];
      P.armR = [0.22, 0.25];
      P.jx = rand(-0.006, 0.006);
    } else if (e.dodging && e.result !== 'fail') {
      P.tilt = (P.tilt || 0) + e.side * 0.1 * clamp(Math.abs(e.tx - e.x) * 2, 0, 1);
      if (id === 'timid') {
        P.armL = [2.4, 2.8];
        P.armR = [2.4, 2.8];
      } else if (id === 'music') P.armR = [2.5, 2.9];
    }
    if (e.result === 'fail' && e.failType !== 'yield' && e.post < 1.1) {
      P.tilt = -0.15 * (e.side || 1);
      P.armL = [1.2, 1.6];
      P.armR = [1.2, 1.6];
      P.liftL = P.liftR = 0;
    }
    return P;
  }

  playerPose(e) {
    const s = Math.sin(this.pp);
    const P = {
      facing: 'back',
      armL: [0.14 + s * 0.1, 0.08 + s * 0.12],
      armR: [0.14 - s * 0.1, 0.08 - s * 0.12],
      liftL: Math.max(0, -s) * 0.08,
      liftR: Math.max(0, s) * 0.08,
      bounce: Math.abs(s) * 0.022,
    };
    const a = e && e.act;
    if (a) actPose(P, a.id, a.t, a.dur);
    if (e && e.result === 'fail') {
      if (e.failType === 'yield' && Math.abs(e.px) > 0.05) {
        P.tilt = e.yieldSide * 0.1;
        P.armL = [1.0, 1.4];
        P.armR = [1.0, 1.4];
      } else if (e.failType !== 'yield' && e.post < 1.0) {
        P.tilt = 0.12;
        P.armL = [1.2, 1.6];
        P.armR = [1.2, 1.6];
        P.liftL = P.liftR = 0;
      }
    }
    return P;
  }

  drawNpc(e, Z) {
    const ctx = this.ctx;
    const k = this.F / Z;
    let wob = 0;
    if (!e.result && !e.dodging && e.ratio > 0.5 && e.freezeT <= 0) wob = Math.sin(this.t * 7) * 0.12 * e.ratio;
    const [sx, sy] = this.P(e.x + wob, 0, Z);
    const P = this.npcPose(e);
    ctx.globalAlpha = clamp((Z - 1.2) / 1.6, 0, 1) * clamp((70 - e.d) / 20, 0, 1);
    person(ctx, sx, sy, k, e.T.look, P);
    ctx.globalAlpha = 1;
    e._ns = { sx, sy, k, Z, top: sy - (1.86 + (P.bounce || 0)) * k };
  }

  drawPlayer(e) {
    const k = this.F / CAM_BACK;
    const [sx, sy] = this.P(e ? e.px : 0, 0, CAM_BACK);
    const P = this.playerPose(e);
    person(this.ctx, sx, sy, k, PLAYER_LOOK, P);
    this.ps = { sx, sy, k, head: sy - (1.5 + (P.bounce || 0)) * k };
  }

  overlays(G, pe, npcs, dt) {
    const ctx = this.ctx;
    const ps = this.ps;
    const crowd = G.crowd;
    const act = pe && pe.act;
    if (act !== this.curAct) {
      this.curAct = act;
      this.emitT = 0;
      if (act && act.id === 'arms' && ps) {
        for (let i = 0; i < 16; i++) {
          const a = (i / 16) * TAU;
          this.fx.push({ k: 'ray', x: ps.sx, y: ps.head + 0.4 * ps.k, a, life: 0.45, max: 0.45 });
        }
      }
    }
    // 行動にあわせた粒
    if (act && ps) {
      this.emitT -= dt;
      if (this.emitT <= 0) {
        const id = act.id;
        if (id === 'sing') {
          this.fx.push({ k: 'note', x: ps.sx + rand(-18, 18), y: ps.head - 8, vx: rand(-18, 18), vy: -70, life: 1.3, max: 1.3, ch: Math.random() < 0.5 ? '♪' : '♫', c: ['#3fd0c0', '#ff5fa2', '#ffd21f'][Math.floor(rand(0, 3))] });
          this.emitT = 0.17;
        } else if (id === 'noise') {
          this.fx.push({ k: 'wave', x: ps.sx, y: ps.head, r: 14, life: 0.9, max: 0.9 });
          this.emitT = 0.13;
        } else if (id === 'dance') {
          for (let i = 0; i < 2; i++) this.fx.push({ k: 'spark', x: ps.sx + rand(-0.7, 0.7) * ps.k, y: ps.head + rand(-0.3, 1.2) * ps.k, life: 0.5, max: 0.5, c: ['#ffd21f', '#ff5fa2', '#fff'][i] });
          this.emitT = 0.07;
        } else if (id === 'skip') {
          this.fx.push({ k: 'dust', x: ps.sx + rand(-14, 14), y: ps.sy, life: 0.45, max: 0.45 });
          this.emitT = 0.2;
        } else this.emitT = 1;
      }
    }
    // 行列では、行動が届く範囲の人にだけゲージを出す（小さめ）
    const gw = crowd ? 46 : 66;
    const gh = crowd ? 7 : 9;
    const bubbles = [];
    // 行列では、ゲージは近い 3 人だけ（全員に出すと縦に積み重なって読めない）
    const gset = crowd ? new Set(npcs.filter((w) => !w.result && w.d > 0.5 && w.d <= CROWD.range).sort((a, b) => a.d - b.d).slice(0, 3)) : null;
    for (const e of npcs) {
      const ns = e._ns;
      if (!ns) continue;
      // 音楽好きの鼻歌
      if (e.T.id === 'music' && !e.result && ns.Z > 2 && e.d < 30) {
        e._hum = (e._hum || 0) - dt;
        if (e._hum <= 0) {
          this.fx.push({ k: 'note', x: ns.sx + ns.k * 0.3, y: ns.top + 10, vx: 12, vy: -30, life: 1.1, max: 1.1, ch: '♪', c: '#7b5cd6', small: true });
          e._hum = 0.9;
        }
      }
      if (!e.result && ns.Z > 1.6 && (!crowd || e.d <= CROWD.range + 2)) {
        // ゴゴゴ（強気な人の無言の圧）
        const T = e.T;
        if (T.silent && !e.committed && !e.playerBusy && e.block <= 0 && e.d < T.silent.far) {
          const a = clamp((T.silent.far - e.d) / 5, 0, 1);
          ctx.globalAlpha = a * 0.9;
          const off = ns.k * 0.55 + 16;
          for (let i = 0; i < 3; i++) {
            const j = Math.sin(this.t * 30 + i) * 2;
            outlined(ctx, 'ゴ', ns.sx - off + j, ns.top + 18 + i * 22, 16 + a * 6, '#7b3fd0', '#fff');
            outlined(ctx, 'ゴ', ns.sx + off - j, ns.top + 30 + i * 22, 16 + a * 6, '#7b3fd0', '#fff');
          }
          ctx.globalAlpha = 1;
        }
        if (G.gauge && (!gset || gset.has(e))) {
          const x = ns.sx - gw / 2;
          const y = Math.max(ns.top - 18, (G.safeTop || 0) + 8);
          rrPath(ctx, x - 2, y - 2, gw + 4, gh + 4, 6);
          ctx.fillStyle = 'rgba(20,18,30,.6)';
          ctx.fill();
          const r = e.committed ? 1 : e.ratio;
          if (r > 0.01) {
            rrPath(ctx, x, y, gw * r, gh, 4);
            ctx.fillStyle = e.committed ? '#ff8a2a' : r > 0.7 ? '#ffd21f' : '#6fc3ff';
            ctx.fill();
          }
          ctx.strokeStyle = '#fff';
          ctx.lineWidth = 1.5;
          rrPath(ctx, x - 2, y - 2, gw + 4, gh + 4, 6);
          ctx.stroke();
          if (e.committed) outlined(ctx, '！', x + gw + 12, y + gh / 2, crowd ? 13 : 16, '#ff8a2a', '#fff');
        }
      }
      if (e._bubble) {
        const b = e._bubble;
        b.t += dt;
        if (b.t > b.life) e._bubble = null;
        else if (ns.Z > 1.4) bubbles.push({ e, b, ns });
      }
      if (e.result === 'fail' && e.failType !== 'yield' && e.post < 1.4) {
        for (let i = 0; i < 3; i++) {
          const a = this.t * 5 + (i * TAU) / 3;
          this.star(ns.sx + Math.cos(a) * ns.k * 0.35, ns.top + 0.25 * ns.k + Math.sin(a) * ns.k * 0.1, 6);
        }
      }
      if (e.npcAct && ns.Z > 1.6) {
        ctx.save();
        ctx.translate(ns.sx + ns.k * 0.75, ns.top + ns.k * 0.5);
        ctx.rotate(0.12);
        outlined(ctx, SFX[e.npcAct.id], 0, 0, crowd ? 12 : 15, ACT_COLOR[e.npcAct.id], OUT);
        ctx.restore();
      }
    }
    // 吹き出し（行列では新しいものから 3 つまで。奥の人から描く）
    bubbles.sort((a, b) => b.b.at - a.b.at);
    const show = bubbles.slice(0, crowd ? 3 : 1).sort((a, b) => b.ns.Z - a.ns.Z);
    for (const { e, b, ns } of show) {
      const gauge = G.gauge && !e.result && (!gset || gset.has(e));
      this.drawBubble(ns.sx, Math.max(ns.top - (gauge ? 28 : 10), (G.safeTop || 0) + 46), b, crowd ? 13 : 15);
    }
    // 行動の効果音の文字
    if (act && ps) {
      const pop = act.t < 0.12 ? 0.6 + (act.t / 0.12) * 0.5 : 1.1 - Math.min(0.1, act.t - 0.12);
      ctx.save();
      ctx.translate(ps.sx - ps.k * 0.95, ps.head - 6);
      ctx.rotate(-0.14);
      ctx.scale(pop, pop);
      outlined(ctx, SFX[act.id], 0, 0, 22, ACT_COLOR[act.id], OUT);
      ctx.restore();
    }
    // 100人行列の連続成功
    if (crowd && crowd.combo >= 2) {
      const y = (G.safeTop || 0) + 22;
      const pulse = 1 + Math.max(0, 0.25 - (this.t - (crowd._comboAt || 0))) * 1.6;
      ctx.save();
      ctx.translate(this.W - 46, y + 6);
      ctx.scale(pulse, pulse);
      outlined(ctx, `${crowd.combo}`, 0, 0, 28, '#ffd21f', OUT);
      outlined(ctx, 'れんぞく', 0, 22, 12, '#fff', OUT);
      ctx.restore();
    }
    this.drawFx();
  }

  drawBubble(x, y, b, size = 15) {
    const ctx = this.ctx;
    const fade = b.t < 0.12 ? b.t / 0.12 : b.t > b.life - 0.25 ? (b.life - b.t) / 0.25 : 1;
    const sc = b.t < 0.12 ? 0.7 + 0.3 * (b.t / 0.12) : 1;
    const think = b.style === 'think';
    ctx.font = `800 ${size}px ${FONT}`;
    const w = ctx.measureText(b.text).width + 24;
    const h = Math.round(size * 2.13);
    const bx = clamp(x, w / 2 + 6, this.W - w / 2 - 6);
    ctx.save();
    ctx.globalAlpha = clamp(fade, 0, 1);
    ctx.translate(bx, y);
    ctx.scale(sc, sc);
    const tx = clamp(x - bx, -w / 2 + 14, w / 2 - 14);
    rrPath(ctx, -w / 2, -h - 8, w, h, think ? 16 : 10);
    ctx.fillStyle = think ? '#eef0ff' : '#fff';
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = OUT;
    ctx.stroke();
    if (think) {
      oval(ctx, tx, -3, 4, 4, '#eef0ff', 2);
      oval(ctx, tx + 3, 4, 2.5, 2.5, '#eef0ff', 2);
    } else {
      ctx.beginPath();
      ctx.moveTo(tx - 7, -9);
      ctx.lineTo(tx, 0);
      ctx.lineTo(tx + 7, -9);
      ctx.fillStyle = '#fff';
      ctx.fill();
      ctx.stroke();
      ctx.fillRect(tx - 6, -11, 12, 3);
    }
    ctx.fillStyle = OUT;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(b.text, 0, -h / 2 - 8);
    ctx.restore();
  }

  star(x, y, r) {
    const ctx = this.ctx;
    ctx.beginPath();
    for (let i = 0; i < 10; i++) {
      const a = (i * Math.PI) / 5 - Math.PI / 2;
      const rr2 = i % 2 ? r * 0.45 : r;
      ctx.lineTo(x + Math.cos(a) * rr2, y + Math.sin(a) * rr2);
    }
    ctx.closePath();
    ctx.fillStyle = '#ffd21f';
    ctx.fill();
    ctx.strokeStyle = OUT;
    ctx.lineWidth = 1.5;
    ctx.stroke();
  }

  updateFx(dt) {
    for (const f of this.fx) {
      f.life -= dt;
      if (f.vx != null) {
        f.x += f.vx * dt;
        f.y += f.vy * dt;
      }
      if (f.k === 'confetti') {
        f.vy += 420 * dt;
        f.rot += f.vr * dt;
      }
      if (f.k === 'wave') f.r += 150 * dt;
    }
    this.fx = this.fx.filter((f) => f.life > 0);
  }

  drawFx() {
    const ctx = this.ctx;
    for (const f of this.fx) {
      const a = clamp(f.life / f.max, 0, 1);
      ctx.globalAlpha = a;
      switch (f.k) {
        case 'note':
          outlined(ctx, f.ch, f.x + Math.sin(f.life * 6) * 6, f.y, f.small ? 14 : 22, f.c, '#fff', FONT, 800);
          break;
        case 'wave': {
          ctx.strokeStyle = '#a383ff';
          ctx.lineWidth = 3;
          ctx.beginPath();
          for (let i = 0; i <= 24; i++) {
            const th = Math.PI * (1.12 + (0.76 * i) / 24);
            const r = f.r + Math.sin(i * 1.3 + f.life * 30) * 3;
            const px = f.x + Math.cos(th) * r;
            const py = f.y + Math.sin(th) * r * 0.75;
            if (i) ctx.lineTo(px, py);
            else ctx.moveTo(px, py);
          }
          ctx.stroke();
          break;
        }
        case 'spark':
          this.star(f.x, f.y, 5 + (1 - a) * 4);
          break;
        case 'dust':
          ctx.fillStyle = '#f4efe2';
          ctx.beginPath();
          ctx.arc(f.x, f.y - (1 - a) * 10, 4 + (1 - a) * 8, 0, TAU);
          ctx.fill();
          break;
        case 'confetti':
          ctx.save();
          ctx.translate(f.x, f.y);
          ctx.rotate(f.rot);
          ctx.fillStyle = f.c;
          ctx.fillRect(-4, -2.5, 8, 5);
          ctx.restore();
          break;
        case 'star':
          this.star(f.x, f.y, 7);
          break;
        case 'text':
          outlined(ctx, f.ch, f.x, f.y, f.size || 17, f.c, '#fff');
          break;
        case 'ray': {
          const r0 = 40 + (1 - a) * 60;
          ctx.strokeStyle = '#ffd21f';
          ctx.lineWidth = 4;
          ctx.beginPath();
          ctx.moveTo(f.x + Math.cos(f.a) * r0, f.y + Math.sin(f.a) * r0 * 0.8);
          ctx.lineTo(f.x + Math.cos(f.a) * (r0 + 22), f.y + Math.sin(f.a) * (r0 + 22) * 0.8);
          ctx.stroke();
          break;
        }
      }
    }
    ctx.globalAlpha = 1;
  }
}
