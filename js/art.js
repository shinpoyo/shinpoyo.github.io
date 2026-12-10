// カードの絵（SVG）。体の形＋パーツの組み合わせでキャラクターを描く
// 太い輪郭線・平たい色・右下の影・左上のつや、で「ステッカー」風にそろえる
//
// spriteSVG(art) … art = { b: 体の形, c: 色, e: 目, m: 口, p: [パーツ], float, small } または { s: 呪文の絵 }

const INK = '#2b2140';
const W = 3; // 輪郭線の太さ

let seq = 0;
const nid = () => `sd${(++seq).toString(36)}`;

function hex(h) {
  let s = h.replace('#', '');
  if (s.length === 3) s = s.split('').map((x) => x + x).join('');
  const n = parseInt(s, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}
function mix(a, b, t) {
  const x = hex(a);
  const y = hex(b);
  return '#' + x.map((v, i) => Math.round(v + (y[i] - v) * t).toString(16).padStart(2, '0')).join('');
}
export const dark = (c, t = 0.3) => mix(c, '#3b2559', t);
export const light = (c, t = 0.4) => mix(c, '#fffdf0', t);

// ---------------------------------------------------------------- 図形の道具

const st = (w = W) => `stroke="${INK}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
const P = (d, fill, w = W, x = '') => `<path d="${d}" fill="${fill}" ${st(w)} ${x}/>`;
const C = (cx, cy, r, fill, w = W, x = '') => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}" ${st(w)} ${x}/>`;
const E = (cx, cy, rx, ry, fill, w = W, x = '') => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${fill}" ${st(w)} ${x}/>`;
const L = (x1, y1, x2, y2, w = W, color = INK) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"/>`;
const Q = (d, w = 2.4, color = INK) => `<path d="${d}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const R = (x, y, w, h, rx, fill, sw = W, extra = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" ${st(sw)} ${extra}/>`;

/**
 * 影とつやのある形。el(attrs) は要素の文字列を返す関数
 * 右下に暗い三日月、左上に白いつや、最後に輪郭線を重ねる
 */
function solid(el, c, o = {}) {
  const id = nid();
  const dk = o.dk || dark(c, 0.28);
  const dx = o.dx ?? -5;
  const dy = o.dy ?? -6;
  const hl = o.hl
    ? `<ellipse cx="${o.hl[0]}" cy="${o.hl[1]}" rx="${o.hl[2]}" ry="${o.hl[3]}" fill="#fff" opacity="${o.hlo ?? 0.42}"${o.hl[4] ? ` transform="rotate(${o.hl[4]} ${o.hl[0]} ${o.hl[1]})"` : ''}/>`
    : '';
  return `<clipPath id="${id}">${el('')}</clipPath>${el(`fill="${dk}"`)}<g clip-path="url(#${id})"><g transform="translate(${dx} ${dy})">${el(`fill="${c}"`)}</g>${o.inner || ''}${hl}</g>${el(`fill="none" ${st(o.w ?? W)}`)}`;
}
const sP = (d, c, o) => solid((a) => `<path d="${d}" ${a}/>`, c, o);
const sC = (cx, cy, r, c, o) => solid((a) => `<circle cx="${cx}" cy="${cy}" r="${r}" ${a}/>`, c, o);
const sE = (cx, cy, rx, ry, c, o, rot) =>
  solid((a) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}"${rot ? ` transform="rotate(${rot} ${cx} ${cy})"` : ''} ${a}/>`, c, o);
const sR = (x, y, w, h, rx, c, o) => solid((a) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" ${a}/>`, c, o);

const mirror = (svg) => `<g transform="translate(120 0) scale(-1 1)">${svg}</g>`;
const both = (svg) => svg + mirror(svg);

// ---------------------------------------------------------------- 体の形

const SKIN = '#ffd9b8';
const PANTS = '#3d3358';

/** 体を描き、顔やパーツの位置（A）を返す */
const BODIES = {
  blob(c, o) {
    const d = 'M16,104 C14,78 30,40 60,40 C90,40 106,78 104,104 Q60,111 16,104 Z';
    return {
      A: { top: 40, eyeY: 72, eyeDX: 12, mouthY: 85, hx: 60, hy: 72, hr: 38, handL: [22, 96], handR: [98, 96], sideL: 18, sideR: 102 },
      body: sP(d, c, { hl: [40, 58, 11, 7, -20], inner: o.inner }),
    };
  },
  round(c, o) {
    const r = o.small ? 27 : 30;
    const cy = o.small ? 70 : 66;
    const feet = o.float || o.noFeet ? '' : both(sE(48, cy + r - 1, 8, 5, dark(c, 0.15), { hl: null }));
    return {
      A: { top: cy - r, eyeY: cy - 4, eyeDX: r * 0.37, mouthY: cy + 9, hx: 60, hy: cy, hr: r, sideL: 60 - r, sideR: 60 + r, handL: [60 - r + 2, cy + 10], handR: [60 + r - 2, cy + 10], bottom: cy + r },
      body: feet + sC(60, cy, r, c, { hl: [60 - r * 0.42, cy - r * 0.45, r * 0.3, r * 0.2, -25], inner: o.inner }),
    };
  },
  bean(c, o) {
    const cloth = o.cloth || '#6c7bd9';
    const legs = o.skirt
      ? ''
      : sR(46, 92, 11, 16, 4, o.legs || PANTS, { hl: null }) + sR(63, 92, 11, 16, 4, o.legs || PANTS, { hl: null });
    const torso = o.skirt
      ? sP('M45,66 L75,66 Q79,66 80,71 L88,104 Q60,111 32,104 L40,71 Q41,66 45,66 Z', cloth, { inner: o.clothInner })
      : sP('M45,66 L75,66 Q79,66 80,71 L82,98 Q82,103 77,103 L43,103 Q38,103 38,98 L40,71 Q41,66 45,66 Z', cloth, { inner: o.clothInner });
    const sleeve = o.sleeve || cloth;
    const arms =
      sE(38, 80, 6.5, 11, sleeve, { hl: null }, 22) + sE(82, 80, 6.5, 11, sleeve, { hl: null }, -22) +
      sC(35, 90, 5.5, c, { hl: null }) + sC(85, 90, 5.5, c, { hl: null });
    const head = sC(60, 45, 24, c, { hl: [49, 34, 8, 5, -25] });
    return {
      A: { top: 21, eyeY: 48, eyeDX: 9, mouthY: 57, hx: 60, hy: 45, hr: 24, handL: [35, 90], handR: [85, 90], sideL: 36, sideR: 84, neck: 66 },
      body: legs + torso + arms,
      head,
    };
  },
  beast(c, o) {
    return {
      A: { top: 31, eyeY: 54, eyeDX: 13, mouthY: 80, hx: 60, hy: 60, hr: 31, sideL: 27, sideR: 93, snoutY: 72 },
      body: sE(60, 100, 27, 12, dark(c, 0.1), { hl: null }) + sE(60, 60, 33, 29, c, { hl: [45, 44, 10, 6, -25], inner: o.inner }),
    };
  },
  rock(c, o) {
    const d = 'M22,98 C14,82 20,60 36,52 C50,43 72,43 86,53 C102,63 104,86 96,98 Q60,108 22,98 Z';
    return {
      A: { top: 47, eyeY: 74, eyeDX: 12, mouthY: 86, hx: 60, hy: 76, hr: 36, sideL: 20, sideR: 100 },
      body: sP(d, c, { hl: [42, 60, 10, 5, -15], inner: o.inner }),
    };
  },
  golem(c, o) {
    const dk = dark(c, 0.12);
    return {
      A: { top: 20, eyeY: 36, eyeDX: 8, mouthY: 45, hx: 60, hy: 35, hr: 18, sideL: 14, sideR: 106 },
      body:
        sR(40, 90, 15, 18, 4, dk, { hl: null }) + sR(65, 90, 15, 18, 4, dk, { hl: null }) +
        sR(30, 46, 60, 52, 12, c, { hl: [44, 56, 9, 5], inner: o.inner }) +
        sR(12, 50, 20, 40, 8, dk, { hl: null }) + sR(88, 50, 20, 40, 8, dk, { hl: null }) +
        sR(42, 20, 36, 30, 9, c, { hl: [52, 28, 6, 3] }),
    };
  },
  ghost(c, o) {
    const d = 'M30,96 L30,58 C30,37 44,25 60,25 C76,25 90,37 90,58 L90,96 Q85,88 80,96 Q75,104 70,96 Q65,88 60,96 Q55,104 50,96 Q45,88 40,96 Q35,104 30,96 Z';
    return {
      A: { top: 25, eyeY: 55, eyeDX: 11, mouthY: 72, hx: 60, hy: 56, hr: 30, sideL: 30, sideR: 90, handL: [26, 68], handR: [94, 68] },
      body:
        sE(27, 68, 6, 9, c, { hl: null, dk: dark(c, 0.15) }, -30) + sE(93, 68, 6, 9, c, { hl: null, dk: dark(c, 0.15) }, 30) +
        sP(d, c, { hl: [46, 40, 9, 6, -25], dk: mix(c, '#9aa3d6', 0.6), inner: o.inner }),
    };
  },
  tree(c, o) {
    const d = 'M40,104 L43,58 Q43,52 49,52 L71,52 Q77,52 77,58 L80,104 Q60,110 40,104 Z';
    const bark = Q('M50,62 Q48,76 51,92', 2, dark(c, 0.4)) + Q('M70,60 Q73,74 69,96', 2, dark(c, 0.4));
    return {
      A: { top: 14, eyeY: 72, eyeDX: 9, mouthY: 87, hx: 60, hy: 38, hr: 32, sideL: 40, sideR: 80, handL: [30, 70], handR: [90, 70] },
      body: sP(d, c, { inner: bark + (o.inner || ''), hl: [52, 62, 4, 10] }) +
        Q('M40,104 Q32,104 28,108', 3) + Q('M80,104 Q88,104 92,108', 3),
    };
  },
  mushroom(c, o) {
    const stem = sP('M44,104 L46,66 Q60,70 74,66 L76,104 Q60,110 44,104 Z', '#fff1d6', { hl: [52, 76, 3, 9] });
    const cap = sP('M12,70 C12,40 34,22 60,22 C86,22 108,40 108,70 Q60,82 12,70 Z', c, { hl: [36, 38, 12, 7, -25], inner: o.inner });
    return {
      A: { top: 22, eyeY: 82, eyeDX: 8, mouthY: 93, hx: 60, hy: 48, hr: 46, sideL: 46, sideR: 74 },
      body: stem + cap,
    };
  },
  crab(c) {
    const legs = both(Q('M34,86 L20,96 L18,104', 3) + Q('M38,92 L28,102 L28,108', 3));
    const stalks = L(50, 66, 48, 48, 3) + L(70, 66, 72, 48, 3);
    const eye = (x) => C(x, 45, 7, '#fff', 2.6) + `<circle cx="${x + 1}" cy="46" r="3.4" fill="${INK}"/><circle cx="${x - 0.5}" cy="44.5" r="1.2" fill="#fff"/>`;
    return {
      A: { top: 38, eyeY: 45, eyeDX: 12, mouthY: 86, hx: 60, hy: 80, hr: 34, sideL: 26, sideR: 94 },
      body: legs + stalks + eye(48) + eye(72) + sE(60, 80, 34, 21, c, { hl: [46, 70, 10, 5, -10] }),
    };
  },
  spider(c) {
    const legs = both(
      Q('M40,58 L20,40 L8,62', 3.2) + Q('M38,66 L16,56 L6,80', 3.2) + Q('M38,74 L16,74 L8,98', 3.2) + Q('M42,82 L22,90 L18,108', 3.2),
    );
    return {
      A: { top: 37, eyeY: 60, eyeDX: 9, mouthY: 77, hx: 60, hy: 64, hr: 27 },
      body: legs + sC(60, 64, 27, c, { hl: [48, 50, 8, 5, -25] }),
    };
  },
  dragon(c, o) {
    const r = o.small ? 27 : 31;
    const cy = o.small ? 70 : 66;
    const feet = both(sE(47, cy + r - 2, 9, 6, dark(c, 0.12), { hl: null }));
    return {
      A: { top: cy - r, eyeY: cy - 6, eyeDX: r * 0.4, mouthY: cy + 8, hx: 60, hy: cy, hr: r, sideL: 60 - r, sideR: 60 + r, bottom: cy + r },
      body: feet + sC(60, cy, r, c, { hl: [60 - r * 0.42, cy - r * 0.45, r * 0.3, r * 0.2, -25], inner: o.inner }),
    };
  },
  bird(c, o) {
    return {
      A: { top: 38, eyeY: 58, eyeDX: 9.5, mouthY: 68, hx: 60, hy: 62, hr: 25, sideL: 35, sideR: 85, bottom: 87 },
      body: sC(60, 62, 25, c, { hl: [50, 50, 7, 4, -25], inner: o.inner }),
    };
  },
  mermaid(c, o) {
    const tailC = o.tail || '#2fb7a8';
    const tail = sP('M44,84 Q42,98 54,104 Q70,110 86,100 Q94,96 98,100 L104,92 Q96,94 92,88 L100,82 Q92,82 86,90 Q74,98 66,94 Q76,86 76,80 Z', tailC, { hl: [52, 94, 4, 3] });
    const torso = sP('M46,66 L74,66 Q78,66 78,72 L76,88 Q60,94 44,88 L42,72 Q42,66 46,66 Z', c, { hl: null });
    const arms = sE(38, 79, 5.5, 10, c, { hl: null }, 18) + sE(82, 79, 5.5, 10, c, { hl: null }, -18);
    return {
      A: { top: 21, eyeY: 48, eyeDX: 9, mouthY: 57, hx: 60, hy: 45, hr: 24, handL: [35, 88], handR: [85, 88], sideL: 36, sideR: 84, neck: 66 },
      body: tail + torso + arms,
      head: sC(60, 45, 24, c, { hl: [49, 34, 8, 5, -25] }),
    };
  },
  octopus(c, o) {
    const d = 'M22,76 C20,40 38,18 60,18 C82,18 100,40 98,76 Q60,88 22,76 Z';
    return {
      A: { top: 18, eyeY: 54, eyeDX: 13, mouthY: 68, hx: 60, hy: 48, hr: 38, sideL: 22, sideR: 98 },
      body: sP(d, c, { hl: [42, 34, 11, 7, -25], inner: o.inner }),
    };
  },
};

// ---------------------------------------------------------------- 顔

function blackEye(x, y, s = 1) {
  return `<ellipse cx="${x}" cy="${y}" rx="${4.3 * s}" ry="${5.4 * s}" fill="${INK}"/><circle cx="${x - 1.5 * s}" cy="${y - 2.1 * s}" r="${1.8 * s}" fill="#fff"/><circle cx="${x + 1.5 * s}" cy="${y + 2 * s}" r="${0.8 * s}" fill="#fff"/>`;
}

function eyes(type, A) {
  const y = A.eyeY;
  const x1 = 60 - A.eyeDX;
  const x2 = 60 + A.eyeDX;
  switch (type) {
    case 'round':
      return blackEye(x1, y) + blackEye(x2, y);
    case 'dot':
      return `<circle cx="${x1}" cy="${y}" r="2.8" fill="${INK}"/><circle cx="${x2}" cy="${y}" r="2.8" fill="${INK}"/>`;
    case 'happy':
      return Q(`M${x1 - 4.5},${y + 2} Q${x1},${y - 5} ${x1 + 4.5},${y + 2}`, 3) + Q(`M${x2 - 4.5},${y + 2} Q${x2},${y - 5} ${x2 + 4.5},${y + 2}`, 3);
    case 'closed':
      return Q(`M${x1 - 4.5},${y - 1} Q${x1},${y + 4} ${x1 + 4.5},${y - 1}`, 2.8) + Q(`M${x2 - 4.5},${y - 1} Q${x2},${y + 4} ${x2 + 4.5},${y - 1}`, 2.8);
    case 'closed-calm':
      return L(x1 - 5, y, x1 + 4, y + 1, 3) + L(x2 - 4, y + 1, x2 + 5, y, 3);
    case 'angry':
      return blackEye(x1, y + 1) + blackEye(x2, y + 1) + L(x1 - 6, y - 7, x1 + 4, y - 4, 3) + L(x2 + 6, y - 7, x2 - 4, y - 4, 3);
    case 'sleepy':
      return [x1, x2].map((x) => `<path d="M${x - 5},${y} Q${x},${y + 5} ${x + 5},${y} Z" fill="${INK}"/>` + L(x - 5.5, y, x + 5.5, y, 2.6)).join('');
    case 'sly':
      return [[x1, 1], [x2, -1]].map(([x, s]) => `<path d="M${x - 5},${y - 1 + s * 1.5} L${x + 5},${y - 1 - s * 1.5} Q${x + 4},${y + 5} ${x},${y + 5} Q${x - 4},${y + 5} ${x - 5},${y - 1 + s * 1.5} Z" fill="${INK}"/><circle cx="${x - 1}" cy="${y + 1.5}" r="1.3" fill="#fff"/>`).join('');
    case 'wink':
      return blackEye(x1, y) + Q(`M${x2 - 4.5},${y + 1} Q${x2},${y - 5} ${x2 + 4.5},${y + 1}`, 3);
    case 'hollow':
      return `<ellipse cx="${x1}" cy="${y}" rx="5" ry="7" fill="${INK}"/><ellipse cx="${x2}" cy="${y}" rx="5" ry="7" fill="${INK}"/><ellipse cx="${x1 - 1.4}" cy="${y - 3}" rx="1.4" ry="2" fill="#9fb0ff"/><ellipse cx="${x2 - 1.4}" cy="${y - 3}" rx="1.4" ry="2" fill="#9fb0ff"/>`;
    case 'glow':
    case 'glow-red': {
      const g = type === 'glow' ? '#ffe14d' : '#ff4d6d';
      return [x1, x2].map((x) => `<ellipse cx="${x}" cy="${y}" rx="7" ry="4.5" fill="${g}" opacity=".35"/><ellipse cx="${x}" cy="${y}" rx="4.4" ry="3" fill="${g}" ${st(2)}/>`).join('') +
        (type === 'glow-red' ? L(x1 - 6, y - 7, x1 + 4, y - 3.5, 3) + L(x2 + 6, y - 7, x2 - 4, y - 3.5, 3) : '');
    }
    case 'owl':
      return [x1, x2].map((x) => C(x, y, 8, '#fff6c9', 2.6) + `<circle cx="${x}" cy="${y}" r="4.6" fill="${INK}"/><circle cx="${x - 1.5}" cy="${y - 1.8}" r="1.6" fill="#fff"/>`).join('');
    case 'sharp':
      return [[x1, 1], [x2, -1]].map(([x, s]) => `<path d="M${x - 5 * s},${y - 3} L${x + 5 * s},${y - 0.5} Q${x + 3 * s},${y + 4} ${x},${y + 4} Q${x - 4 * s},${y + 3} ${x - 5 * s},${y - 3} Z" fill="${INK}"/><circle cx="${x}" cy="${y + 0.5}" r="1.2" fill="#fff"/>`).join('');
    case 'goggles':
      return R(x1 - 9, y - 7, 36, 14, 7, '#8a6a4a', 2.6) + C(x1, y, 7, '#bff3ff', 2.6) + C(x2, y, 7, '#bff3ff', 2.6) +
        `<circle cx="${x1}" cy="${y}" r="2.6" fill="${INK}"/><circle cx="${x2}" cy="${y}" r="2.6" fill="${INK}"/><circle cx="${x1 - 2.5}" cy="${y - 2.5}" r="1.6" fill="#fff"/><circle cx="${x2 - 2.5}" cy="${y - 2.5}" r="1.6" fill="#fff"/>`;
    case 'many':
      return blackEye(x1, y, 0.95) + blackEye(x2, y, 0.95) +
        [[46, 50], [54, 47], [66, 47], [74, 50]].map(([x, yy]) => `<circle cx="${x}" cy="${yy}" r="2.3" fill="${INK}"/><circle cx="${x - 0.6}" cy="${yy - 0.7}" r=".7" fill="#fff"/>`).join('');
    default:
      return '';
  }
}

function mouth(type, A) {
  const y = A.mouthY;
  switch (type) {
    case 'smile':
      return Q(`M55,${y - 1.5} Q60,${y + 4} 65,${y - 1.5}`, 2.6);
    case 'grin':
      return `<path d="M52.5,${y - 2} Q60,${y - 1} 67.5,${y - 2} Q66.5,${y + 8} 60,${y + 8} Q53.5,${y + 8} 52.5,${y - 2} Z" fill="#8a2a44" ${st(2.4)}/><path d="M55.5,${y + 5} Q60,${y + 2.5} 64.5,${y + 5} Q62,${y + 7.5} 60,${y + 7.5} Q58,${y + 7.5} 55.5,${y + 5} Z" fill="#ff7f96"/>`;
    case 'fang':
      return Q(`M53,${y - 1.5} Q60,${y + 4} 67,${y - 1.5}`, 2.6) + `<path d="M55.5,${y + 0.5} L57.2,${y + 5.5} L59,${y + 1.8} Z" fill="#fff" ${st(1.6)}/><path d="M61,${y + 1.8} L62.8,${y + 5.5} L64.5,${y + 0.5} Z" fill="#fff" ${st(1.6)}/>`;
    case 'o':
      return E(60, y + 1, 3.2, 3.8, '#8a2a44', 2.2);
    case 'open':
      return E(60, y + 2, 5.5, 7.5, '#4a1f3d', 2.4);
    case 'w':
      return Q(`M52.5,${y - 1} Q56.25,${y + 4} 60,${y - 0.5} Q63.75,${y + 4} 67.5,${y - 1}`, 2.6);
    case 'flat':
      return L(55, y, 65, y, 2.8);
    case 'beak':
      return `<path d="M53,${y - 3} L67,${y - 3} L60,${y + 6} Z" fill="#ffb02e" ${st(2.4)}/>` + L(54.5, y - 0.5, 65.5, y - 0.5, 1.6);
    case 'tongue':
      return Q(`M54,${y - 1.5} Q60,${y + 4} 66,${y - 1.5}`, 2.6) + `<path d="M61,${y + 1.8} Q61,${y + 7} 64.5,${y + 6.5} Q66,${y + 4} 64.5,${y + 0.6} Z" fill="#ff7f96" ${st(1.8)}/>`;
    case 'sing':
      return E(60, y + 1, 3.6, 4.6, '#8a2a44', 2.2);
    case 'mustache':
      return `<path d="M60,${y - 3} Q54,${y - 6} 47,${y - 1} Q52,${y + 2} 60,${y} Q68,${y + 2} 73,${y - 1} Q66,${y - 6} 60,${y - 3} Z" fill="#8a5a2b" ${st(2.2)}/>` + Q(`M57,${y + 4} Q60,${y + 5.5} 63,${y + 4}`, 2.2);
    default:
      return '';
  }
}

const blush = (A) =>
  `<ellipse cx="${60 - A.eyeDX - 4}" cy="${A.eyeY + 7.5}" rx="4.6" ry="2.7" fill="#ff6f9c" opacity=".5"/><ellipse cx="${60 + A.eyeDX + 4}" cy="${A.eyeY + 7.5}" rx="4.6" ry="2.7" fill="#ff6f9c" opacity=".5"/>`;

// ---------------------------------------------------------------- パーツ
// 各パーツは { back, mid, front, inner, cloth, skirt, sleeve, legs } を返す（A：位置、c：本体の色）

const GOLD = '#ffc83d';
const SILVER = '#c9d1df';
const WOOD = '#b07a45';

function hairFront(c, A, kind) {
  const { hx, hy, hr } = A;
  if (kind === 'spiky') {
    return sP(`M${hx - hr - 1},${hy + 2} L${hx - hr - 6},${hy - 12} L${hx - 16},${hy - hr + 2} L${hx - 12},${hy - hr - 9} L${hx - 2},${hy - hr + 1} L${hx + 6},${hy - hr - 10} L${hx + 12},${hy - hr + 2} L${hx + hr + 4},${hy - 16} L${hx + hr - 2},${hy - 2} Q${hx + 12},${hy - 14} ${hx - 2},${hy - 10} Q${hx - 16},${hy - 8} ${hx - hr - 1},${hy + 2} Z`, c, { hl: null });
  }
  if (kind === 'bob') {
    return sP(`M${hx - hr - 3},${hy + 10} Q${hx - hr - 4},${hy - hr - 2} ${hx},${hy - hr - 3} Q${hx + hr + 4},${hy - hr - 2} ${hx + hr + 3},${hy + 10} L${hx + hr - 3},${hy + 10} Q${hx + hr - 4},${hy - 6} ${hx + 6},${hy - 12} Q${hx - 4},${hy - 4} ${hx - hr + 2},${hy - 4} L${hx - hr + 3},${hy + 10} Z`, c, { hl: [hx - 10, hy - hr + 4, 7, 3, -15] });
  }
  if (kind === 'slick') {
    return sP(`M${hx - hr},${hy} Q${hx - hr},${hy - hr - 3} ${hx},${hy - hr - 2} Q${hx + hr},${hy - hr - 3} ${hx + hr},${hy} Q${hx + hr - 5},${hy - 12} ${hx + 6},${hy - 14} L${hx},${hy - 6} L${hx - 6},${hy - 14} Q${hx - hr + 5},${hy - 12} ${hx - hr},${hy} Z`, c, { hl: [hx - 8, hy - hr + 3, 7, 2.5, -10] });
  }
  if (kind === 'messy') {
    return sP(`M${hx - hr - 4},${hy + 4} L${hx - hr - 8},${hy - 6} L${hx - hr - 2},${hy - 12} L${hx - 18},${hy - hr - 4} L${hx - 6},${hy - hr - 1} L${hx + 2},${hy - hr - 8} L${hx + 10},${hy - hr} L${hx + 20},${hy - hr - 4} L${hx + hr + 2},${hy - 12} L${hx + hr + 8},${hy - 4} L${hx + hr + 3},${hy + 4} Q${hx + hr - 4},${hy - 10} ${hx},${hy - 11} Q${hx - hr + 4},${hy - 10} ${hx - hr - 4},${hy + 4} Z`, c, { hl: null });
  }
  if (kind === 'topknot') {
    return sC(hx, hy - hr - 6, 7, c, { hl: null }) + sP(`M${hx - hr},${hy + 2} Q${hx - hr},${hy - hr - 2} ${hx},${hy - hr - 1} Q${hx + hr},${hy - hr - 2} ${hx + hr},${hy + 2} Q${hx + hr - 6},${hy - 12} ${hx},${hy - 12} Q${hx - hr + 6},${hy - 12} ${hx - hr},${hy + 2} Z`, c, { hl: null });
  }
  if (kind === 'hero') {
    return sP(`M${hx - hr - 2},${hy + 4} L${hx - hr - 5},${hy - 10} L${hx - 14},${hy - hr - 2} L${hx - 4},${hy - hr - 8} L${hx + 4},${hy - hr - 1} L${hx + 16},${hy - hr - 6} L${hx + hr + 3},${hy - 12} L${hx + hr + 1},${hy + 4} Q${hx + hr - 6},${hy - 9} ${hx + 8},${hy - 11} L${hx + 2},${hy - 4} L${hx - 2},${hy - 12} Q${hx - hr + 4},${hy - 10} ${hx - hr - 2},${hy + 4} Z`, c, { hl: null });
  }
  // long / default：前髪
  return sP(`M${hx - hr - 1},${hy + 6} Q${hx - hr - 2},${hy - hr - 3} ${hx},${hy - hr - 2} Q${hx + hr + 2},${hy - hr - 3} ${hx + hr + 1},${hy + 6} Q${hx + hr - 6},${hy - 8} ${hx + 8},${hy - 10} Q${hx},${hy - 4} ${hx - 6},${hy - 11} Q${hx - hr + 4},${hy - 8} ${hx - hr - 1},${hy + 6} Z`, c, { hl: [hx - 9, hy - hr + 3, 7, 2.5, -10] });
}

function hairBackLong(c, A, len = 36) {
  const { hx, hy, hr } = A;
  return sP(`M${hx - hr - 3},${hy} Q${hx - hr - 6},${hy + len * 0.6} ${hx - hr - 1},${hy + len} L${hx + hr + 1},${hy + len} Q${hx + hr + 6},${hy + len * 0.6} ${hx + hr + 3},${hy} Q${hx},${hy - hr - 10} ${hx - hr - 3},${hy} Z`, c, { hl: null });
}

function wizardHat(A, c, band, big) {
  const { hx, hy, hr } = A;
  const top = hy - hr - (big ? 44 : 36);
  const brim = sE(hx, hy - hr + 7, hr + (big ? 14 : 11), 7, dark(c, 0.1), { hl: null });
  const cone = sP(`M${hx - hr + 2},${hy - hr + 6} Q${hx - 6},${top + 18} ${hx + (big ? 16 : 10)},${top} Q${hx + 4},${top + 20} ${hx + hr - 2},${hy - hr + 6} Z`, c, { hl: [hx - 6, hy - hr - 8, 3, 7, 15] });
  const b = band ? `<path d="M${hx - hr + 3},${hy - hr + 1} Q${hx},${hy - hr + 5} ${hx + hr - 3},${hy - hr + 1} L${hx + hr - 4},${hy - hr - 4} Q${hx},${hy - hr} ${hx - hr + 4},${hy - hr - 4} Z" fill="${band}" ${st(2.2)}/>` : '';
  return brim + cone + b;
}

function star(cx, cy, r, fill, w = 2) {
  const pts = [];
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const rr = i % 2 ? r * 0.45 : r;
    pts.push(`${(cx + Math.cos(a) * rr).toFixed(1)},${(cy + Math.sin(a) * rr).toFixed(1)}`);
  }
  return `<polygon points="${pts.join(' ')}" fill="${fill}" ${st(w)}/>`;
}

function flame(cx, by, h, w, c1 = '#ff7a2f', c2 = '#ffd23f') {
  const outer = `M${cx},${by - h} Q${cx + w * 0.9},${by - h * 0.45} ${cx + w * 0.55},${by - h * 0.12} Q${cx + w * 0.5},${by} ${cx},${by} Q${cx - w * 0.5},${by} ${cx - w * 0.55},${by - h * 0.12} Q${cx - w * 0.9},${by - h * 0.45} ${cx},${by - h} Z`;
  const inner = `M${cx},${by - h * 0.55} Q${cx + w * 0.45},${by - h * 0.25} ${cx + w * 0.25},${by - h * 0.06} Q${cx},${by + 1} ${cx - w * 0.25},${by - h * 0.06} Q${cx - w * 0.45},${by - h * 0.25} ${cx},${by - h * 0.55} Z`;
  return P(outer, c1, 2.6) + `<path d="${inner}" fill="${c2}"/>`;
}

const PARTS = {
  // ---- 髪
  'hair-spiky': (A) => ({ front: hairFront('#8a4b2a', A, 'spiky') }),
  'hair-bob': (A) => ({ back: hairBackLong('#ff8fbf', A, 18), front: hairFront('#ff8fbf', A, 'bob') }),
  'hair-slick': (A) => ({ front: hairFront('#2e2a40', A, 'slick') }),
  'hair-messy': (A) => ({ front: hairFront('#e6e8f0', A, 'messy') }),
  'hair-topknot': (A) => ({ front: hairFront('#2e2a40', A, 'topknot') }),
  'hair-hero': (A) => ({ front: hairFront('#e0a24a', A, 'hero') }),
  'hair-gold': (A) => ({ back: hairBackLong('#ffd34d', A, 30), front: hairFront('#ffd34d', A, 'long') }),
  'hair-pink': (A) => ({ back: hairBackLong('#ff7eb6', A, 26), front: hairFront('#ff7eb6', A, 'long') }),
  'hair-mint': (A) => ({ back: hairBackLong('#57d6b4', A, 28), front: hairFront('#57d6b4', A, 'bob') }),
  'hair-long-teal': (A) => ({ back: hairBackLong('#34c3b5', A, 46), front: hairFront('#34c3b5', A, 'long') }),
  'hair-long-blue': (A) => ({ back: hairBackLong('#4a8cff', A, 46), front: hairFront('#4a8cff', A, 'long') }),
  beard: (A) => ({
    front: sP(`M${A.hx - 15},${A.mouthY - 4} Q${A.hx},${A.mouthY - 9} ${A.hx + 15},${A.mouthY - 4} Q${A.hx + 18},${A.mouthY + 22} ${A.hx},${A.mouthY + 34} Q${A.hx - 18},${A.mouthY + 22} ${A.hx - 15},${A.mouthY - 4} Z`, '#f3f1ea', { hl: null }) +
      Q(`M${A.hx - 6},${A.mouthY + 2} Q${A.hx},${A.mouthY + 5} ${A.hx + 6},${A.mouthY + 2}`, 2.2),
  }),
  scar: (A) => ({ front: L(A.hx + 6, A.eyeY - 9, A.hx + 15, A.eyeY + 4, 2.2, '#c0563f') + L(A.hx + 7.5, A.eyeY - 4, A.hx + 13, A.eyeY - 5.5, 1.8, '#c0563f') }),

  // ---- 帽子・かぶりもの
  'hat-wizard': (A) => ({ front: wizardHat(A, '#7b5cff', GOLD) }),
  'hat-wizard-big': (A) => ({ front: wizardHat(A, '#3d4fd1', GOLD, true) + star(A.hx - 4, A.hy - A.hr - 14, 4.5, GOLD, 1.6) }),
  'hat-witch': (A) => ({ front: wizardHat(A, '#3a2d5c', '#ff7eb6') }),
  'hat-witch-mint': (A) => ({ front: wizardHat(A, '#6a4bc9', '#57d6b4', true) }),
  helmet: (A) => {
    const { hx, hy, hr } = A;
    return {
      front: sP(`M${hx - hr - 3},${hy + 12} L${hx - hr - 3},${hy - 4} Q${hx - hr - 2},${hy - hr - 4} ${hx},${hy - hr - 4} Q${hx + hr + 2},${hy - hr - 4} ${hx + hr + 3},${hy - 4} L${hx + hr + 3},${hy + 12} Q${hx},${hy + 18} ${hx - hr - 3},${hy + 12} Z`, SILVER, { hl: [hx - 10, hy - hr + 4, 8, 4, -20] }) +
        R(hx - hr + 2, hy - 1, (hr - 2) * 2, 8, 4, '#2b2140', 2) +
        `<circle cx="${hx - 7}" cy="${hy + 3}" r="2" fill="#9fe8ff"/><circle cx="${hx + 7}" cy="${hy + 3}" r="2" fill="#9fe8ff"/>` +
        L(hx, hy + 9, hx, hy + 15, 2.2),
    };
  },
  'helmet-gold': (A) => {
    const { hx, hy, hr } = A;
    return {
      front: sP(`M${hx - hr - 3},${hy + 6} Q${hx - hr - 3},${hy - hr - 5} ${hx},${hy - hr - 5} Q${hx + hr + 3},${hy - hr - 5} ${hx + hr + 3},${hy + 6} L${hx + hr - 3},${hy + 6} Q${hx + hr - 4},${hy - 10} ${hx},${hy - 11} Q${hx - hr + 4},${hy - 10} ${hx - hr + 3},${hy + 6} Z`, GOLD, { hl: [hx - 9, hy - hr + 2, 8, 3, -15] }) +
        L(hx, hy - hr - 5, hx, hy - 11, 2.4),
    };
  },
  'helmet-pot': (A) => {
    const { hx, hy, hr } = A;
    return { front: sP(`M${hx - hr - 4},${hy - 6} Q${hx - hr},${hy - hr - 6} ${hx},${hy - hr - 6} Q${hx + hr},${hy - hr - 6} ${hx + hr + 4},${hy - 6} Z`, '#9aa3b5', { hl: [hx - 8, hy - hr - 1, 7, 2.5, -10] }) + R(hx - hr - 6, hy - 9, (hr + 6) * 2, 5, 2.5, '#7d8598', 2.2) };
  },
  plume: (A) => ({ back: sP(`M${A.hx},${A.hy - A.hr - 2} Q${A.hx + 6},${A.hy - A.hr - 26} ${A.hx + 26},${A.hy - A.hr - 22} Q${A.hx + 12},${A.hy - A.hr - 12} ${A.hx + 6},${A.hy - A.hr} Z`, '#4a7dff', { hl: null }) }),
  'plume-red': (A) => ({ back: sP(`M${A.hx},${A.hy - A.hr - 3} Q${A.hx + 6},${A.hy - A.hr - 28} ${A.hx + 26},${A.hy - A.hr - 24} Q${A.hx + 12},${A.hy - A.hr - 12} ${A.hx + 6},${A.hy - A.hr} Z`, '#ff4a5a', { hl: null }) }),
  'hood-green': (A) => {
    const { hx, hy, hr } = A;
    return {
      back: sP(`M${hx - hr - 6},${hy + 16} Q${hx - hr - 8},${hy - hr - 8} ${hx + 2},${hy - hr - 8} Q${hx + hr + 10},${hy - hr - 6} ${hx + hr + 6},${hy + 16} Z`, '#3c9b4a', { hl: null }),
      front: sP(`M${hx - hr - 1},${hy + 4} Q${hx - hr},${hy - hr - 4} ${hx},${hy - hr - 4} Q${hx + hr},${hy - hr - 4} ${hx + hr + 1},${hy + 4} Q${hx + hr - 6},${hy - 13} ${hx},${hy - 13} Q${hx - hr + 6},${hy - 13} ${hx - hr - 1},${hy + 4} Z`, '#3c9b4a', { hl: null }),
    };
  },
  'hood-wolf': (A) => {
    const { hx, hy, hr } = A;
    const g = '#8d97ad';
    return {
      back: both(sP(`M${hx - 20},${hy - hr + 2} L${hx - 26},${hy - hr - 18} L${hx - 8},${hy - hr - 4} Z`, g, { hl: null })) +
        sP(`M${hx - hr - 6},${hy + 20} Q${hx - hr - 8},${hy - hr - 8} ${hx},${hy - hr - 8} Q${hx + hr + 8},${hy - hr - 8} ${hx + hr + 6},${hy + 20} Z`, g, { hl: null }),
      front: sP(`M${hx - hr - 1},${hy + 2} Q${hx - hr},${hy - hr - 4} ${hx},${hy - hr - 4} Q${hx + hr},${hy - hr - 4} ${hx + hr + 1},${hy + 2} Q${hx + hr - 5},${hy - 12} ${hx},${hy - 12} Q${hx - hr + 5},${hy - 12} ${hx - hr - 1},${hy + 2} Z`, g, { hl: null }) +
        `<path d="M${hx - 6},${hy - 12} L${hx},${hy - 7} L${hx + 6},${hy - 12} Z" fill="#fff" ${st(1.6)}/>`,
    };
  },
  'ninja-mask': (A) => {
    const { hx, hy, hr } = A;
    const m = '#3a3d5c';
    return {
      front: sP(`M${hx - hr - 1},${hy - 4} Q${hx - hr},${hy - hr - 2} ${hx},${hy - hr - 2} Q${hx + hr},${hy - hr - 2} ${hx + hr + 1},${hy - 4} L${hx + hr},${hy - 2} Q${hx},${hy - 6} ${hx - hr},${hy - 2} Z`, m, { hl: null }) +
        sP(`M${hx - hr},${hy + 9} Q${hx},${hy + 6} ${hx + hr},${hy + 9} Q${hx + hr - 2},${hy + hr - 2} ${hx},${hy + hr + 1} Q${hx - hr + 2},${hy + hr - 2} ${hx - hr},${hy + 9} Z`, m, { hl: null }) +
        R(hx - hr - 1, hy - 7, (hr + 1) * 2, 5, 2.5, '#d8324a', 2),
    };
  },
  veil: (A) => {
    const { hx, hy, hr } = A;
    return {
      back: sP(`M${hx - hr - 6},${hy - 4} Q${hx - hr - 10},${hy + 30} ${hx - hr - 4},${hy + 44} L${hx + hr + 4},${hy + 44} Q${hx + hr + 10},${hy + 30} ${hx + hr + 6},${hy - 4} Q${hx},${hy - hr - 14} ${hx - hr - 6},${hy - 4} Z`, '#f6f3ff', { hl: null }),
      front: sP(`M${hx - hr - 2},${hy + 2} Q${hx - hr - 2},${hy - hr - 5} ${hx},${hy - hr - 5} Q${hx + hr + 2},${hy - hr - 5} ${hx + hr + 2},${hy + 2} Q${hx + hr - 6},${hy - 12} ${hx},${hy - 12} Q${hx - hr + 6},${hy - 12} ${hx - hr - 2},${hy + 2} Z`, '#f6f3ff', { hl: null }) + `<circle cx="${hx}" cy="${hy - 15}" r="2.6" fill="${GOLD}" ${st(1.6)}/>`,
    };
  },
  halo: (A) => ({ front: `<ellipse cx="${A.hx}" cy="${A.hy - A.hr - 9}" rx="15" ry="4.5" fill="none" stroke="${INK}" stroke-width="6.5"/><ellipse cx="${A.hx}" cy="${A.hy - A.hr - 9}" rx="15" ry="4.5" fill="none" stroke="${GOLD}" stroke-width="3.2"/>` }),
  circlet: (A) => ({ front: Q(`M${A.hx - A.hr + 2},${A.hy - 11} Q${A.hx},${A.hy - 17} ${A.hx + A.hr - 2},${A.hy - 11}`, 3.4) + Q(`M${A.hx - A.hr + 2},${A.hy - 11} Q${A.hx},${A.hy - 17} ${A.hx + A.hr - 2},${A.hy - 11}`, 1.8, GOLD) + `<path d="M${A.hx},${A.hy - 20} L${A.hx + 4},${A.hy - 15} L${A.hx},${A.hy - 10} L${A.hx - 4},${A.hy - 15} Z" fill="#4ad7ff" ${st(1.6)}/>` }),
  crown: (A) => ({ front: sP(`M${A.hx - 14},${A.top + 4} L${A.hx - 16},${A.top - 12} L${A.hx - 7},${A.top - 4} L${A.hx},${A.top - 15} L${A.hx + 7},${A.top - 4} L${A.hx + 16},${A.top - 12} L${A.hx + 14},${A.top + 4} Z`, GOLD, { hl: null }) + `<circle cx="${A.hx}" cy="${A.top - 3}" r="2.4" fill="#ff4a6a" ${st(1.4)}/>` }),
  'crown-dark': (A) => ({ front: sP(`M${A.hx - 16},${A.hy - A.hr + 6} L${A.hx - 19},${A.hy - A.hr - 14} L${A.hx - 8},${A.hy - A.hr - 4} L${A.hx},${A.hy - A.hr - 18} L${A.hx + 8},${A.hy - A.hr - 4} L${A.hx + 19},${A.hy - A.hr - 14} L${A.hx + 16},${A.hy - A.hr + 6} Z`, '#3b2559', { hl: null }) + `<circle cx="${A.hx}" cy="${A.hy - A.hr - 3}" r="2.6" fill="#ff4d6d" ${st(1.4)}/>` }),
  tiara: (A) => ({ front: sP(`M${A.hx - 12},${A.hy - A.hr + 4} L${A.hx - 8},${A.hy - A.hr - 5} L${A.hx - 3},${A.hy - A.hr + 1} L${A.hx},${A.hy - A.hr - 9} L${A.hx + 3},${A.hy - A.hr + 1} L${A.hx + 8},${A.hy - A.hr - 5} L${A.hx + 12},${A.hy - A.hr + 4} Z`, '#e8f6ff', { hl: null }) + `<circle cx="${A.hx}" cy="${A.hy - A.hr - 1}" r="2.2" fill="#4ad7ff" ${st(1.3)}/>` }),

  // ---- 耳・角・触角
  'ears-pointy': (A) => ({ back: both(sP(`M${A.hx - A.hr + 3},${A.hy - 4} L${A.hx - A.hr - 16},${A.hy - 14} L${A.hx - A.hr + 1},${A.hy + 8} Z`, '#7cb83a', { hl: null })) }),
  'ears-cat': (A) => ({ back: both(sP(`M${A.hx - 22},${A.hy - A.hr + 12} L${A.hx - 20},${A.hy - A.hr - 10} L${A.hx - 6},${A.hy - A.hr + 4} Z`, '#7a5cc7', { hl: null })) }),
  'ears-wolf': (A, c) => ({ back: both(sP(`M${A.hx - 28},${A.hy - 10} L${A.hx - 26},${A.hy - A.hr - 18} L${A.hx - 8},${A.hy - A.hr + 2} Z`, c, { hl: null }) + `<path d="M${A.hx - 24},${A.hy - 12} L${A.hx - 23},${A.hy - A.hr - 9} L${A.hx - 13},${A.hy - A.hr + 2} Z" fill="#ffb3c7"/>`) }),
  'ears-bear': (A, c) => ({ back: both(sC(A.hx - 24, A.hy - A.hr + 4, 10, c, { hl: null }) + `<circle cx="${A.hx - 24}" cy="${A.hy - A.hr + 5}" r="5" fill="${light(c, 0.35)}"/>`) }),
  'ears-small': (A, c) => ({ back: both(sP(`M${A.hx - 28},${A.hy - 12} Q${A.hx - 30},${A.hy - A.hr - 8} ${A.hx - 14},${A.hy - A.hr + 1} Z`, c, { hl: null })) }),
  'ears-tuft': (A, c) => ({ back: both(sP(`M${A.hx - 20},${A.hy - A.hr + 6} L${A.hx - 26},${A.hy - A.hr - 12} L${A.hx - 8},${A.hy - A.hr + 2} Z`, dark(c, 0.15), { hl: null })) }),
  antenna: (A) => ({ back: both(Q(`M${A.hx - 8},${A.hy - A.hr + 4} Q${A.hx - 14},${A.hy - A.hr - 14} ${A.hx - 20},${A.hy - A.hr - 16}`, 3) + `<circle cx="${A.hx - 20}" cy="${A.hy - A.hr - 16}" r="3.6" fill="${INK}"/>`) }),
  'horns-small': (A) => ({ back: both(sP(`M${A.hx - 18},${A.hy - A.hr + 6} Q${A.hx - 24},${A.hy - A.hr - 8} ${A.hx - 16},${A.hy - A.hr - 14} Q${A.hx - 15},${A.hy - A.hr - 3} ${A.hx - 8},${A.hy - A.hr + 2} Z`, '#fff1c9', { hl: null })) }),
  'horns-big': (A) => ({ back: both(sP(`M${A.hx - 16},${A.hy - A.hr + 6} Q${A.hx - 34},${A.hy - A.hr - 6} ${A.hx - 30},${A.hy - A.hr - 26} Q${A.hx - 22},${A.hy - A.hr - 8} ${A.hx - 6},${A.hy - A.hr + 2} Z`, '#fff1c9', { hl: null })) }),
  'horns-demon': (A) => ({ back: both(sP(`M${A.hx - 16},${A.hy - A.hr + 8} Q${A.hx - 36},${A.hy - A.hr} ${A.hx - 32},${A.hy - A.hr - 22} Q${A.hx - 26},${A.hy - A.hr - 6} ${A.hx - 8},${A.hy - A.hr + 2} Z`, '#3b2559', { hl: null })) }),
  tuft: (A) => ({ front: Q(`M${A.hx - 2},${A.top + 2} Q${A.hx - 8},${A.top - 10} ${A.hx - 2},${A.top - 12}`, 3) + Q(`M${A.hx + 1},${A.top + 2} Q${A.hx + 6},${A.top - 8} ${A.hx + 10},${A.top - 8}`, 3) }),

  // ---- 顔まわり
  snout: (A, c) => ({ mid: sE(A.hx, A.snoutY, 15, 11, light(c, 0.55), { hl: null }) + `<ellipse cx="${A.hx}" cy="${A.snoutY - 4}" rx="5" ry="3.6" fill="${INK}"/><ellipse cx="${A.hx - 1.5}" cy="${A.snoutY - 5}" rx="1.6" ry="1" fill="#fff"/>` }),
  'snout-bear': (A, c) => ({ mid: sE(A.hx, A.snoutY, 14, 10.5, light(c, 0.55), { hl: null }) + `<ellipse cx="${A.hx}" cy="${A.snoutY - 4}" rx="5.4" ry="3.8" fill="${INK}"/><ellipse cx="${A.hx - 1.6}" cy="${A.snoutY - 5}" rx="1.6" ry="1" fill="#fff"/>` }),
  'snout-pig': (A) => ({ mid: sE(A.hx, A.snoutY + 1, 13, 9.5, '#ffa3b8', { hl: null }) + `<ellipse cx="${A.hx - 4.5}" cy="${A.snoutY + 1}" rx="2.4" ry="3.4" fill="${INK}"/><ellipse cx="${A.hx + 4.5}" cy="${A.snoutY + 1}" rx="2.4" ry="3.4" fill="${INK}"/>` }),
  tusks: (A) => ({ front: both(`<path d="M${A.hx - 12},${A.snoutY + 6} Q${A.hx - 20},${A.snoutY + 2} ${A.hx - 18},${A.snoutY - 8} Q${A.hx - 14},${A.snoutY - 1} ${A.hx - 8},${A.snoutY + 2} Z" fill="#fffbe8" ${st(2.2)}/>`) }),
  mane: (A, c) => ({ back: both(sP(`M${A.hx - 26},${A.hy + 2} L${A.hx - 40},${A.hy + 12} L${A.hx - 30},${A.hy + 16} L${A.hx - 38},${A.hy + 26} L${A.hx - 22},${A.hy + 24} Z`, light(c, 0.35), { hl: null })) }),
  'mane-lion': () => {
    let s = '';
    for (let i = 0; i < 14; i++) {
      const a = (i / 14) * Math.PI * 2;
      s += sC((60 + Math.cos(a) * 34).toFixed(1), (60 + Math.sin(a) * 31).toFixed(1), 12, '#c9762b', { hl: null });
    }
    return { back: s };
  },
  glasses: (A) => ({ front: C(A.hx - A.eyeDX, A.eyeY, 9.5, 'none', 2.4) + C(A.hx + A.eyeDX, A.eyeY, 9.5, 'none', 2.4) + L(A.hx - A.eyeDX + 9.5, A.eyeY, A.hx + A.eyeDX - 9.5, A.eyeY, 2.4) }),

  // ---- 翼・しっぽ
  'wings-bat': (A, c) => ({ back: both(sP(`M${A.sideL + 6},${A.hy - 6} Q${A.sideL - 14},${A.hy - 26} ${A.sideL - 26},${A.hy - 12} Q${A.sideL - 18},${A.hy - 8} ${A.sideL - 22},${A.hy + 2} Q${A.sideL - 12},${A.hy - 2} ${A.sideL - 12},${A.hy + 10} Q${A.sideL - 4},${A.hy + 2} ${A.sideL + 6},${A.hy + 10} Z`, dark(c, 0.2), { hl: null })) }),
  'wings-tiny': (A, c) => ({ back: both(sE(A.sideL + 1, A.hy + 4, 7, 11, dark(c, 0.08), { hl: null }, 30)) }),
  'wings-fairy': (A) => ({ back: both(`<ellipse cx="${A.hx - 26}" cy="${A.hy + 14}" rx="16" ry="10" transform="rotate(-35 ${A.hx - 26} ${A.hy + 14})" fill="#bff1ff" fill-opacity=".85" ${st(2.4)}/><ellipse cx="${A.hx - 22}" cy="${A.hy + 34}" rx="11" ry="7" transform="rotate(25 ${A.hx - 22} ${A.hy + 34})" fill="#ffd1ef" fill-opacity=".85" ${st(2.4)}/>`) }),
  'wings-bee': (A) => ({ back: both(`<ellipse cx="${A.hx - 20}" cy="${A.top + 2}" rx="13" ry="8" transform="rotate(-30 ${A.hx - 20} ${A.top + 2})" fill="#e9fbff" fill-opacity=".9" ${st(2.4)}/>`) }),
  'wings-feather': (A, c) => ({ back: both(sP(`M${A.sideL + 6},${A.hy - 8} Q${A.sideL - 12},${A.hy - 4} ${A.sideL - 14},${A.hy + 14} Q${A.sideL - 6},${A.hy + 10} ${A.sideL - 6},${A.hy + 20} Q${A.sideL + 2},${A.hy + 14} ${A.sideL + 6},${A.hy + 18} Z`, dark(c, 0.2), { hl: null })) }),
  'wings-dragon': (A, c) => ({ back: both(sP(`M${A.sideL + 8},${A.hy - 4} L${A.sideL - 12},${A.hy - 30} L${A.sideL - 28},${A.hy - 22} Q${A.sideL - 22},${A.hy - 10} ${A.sideL - 30},${A.hy - 2} Q${A.sideL - 18},${A.hy - 2} ${A.sideL - 20},${A.hy + 10} Q${A.sideL - 6},${A.hy + 2} ${A.sideL + 6},${A.hy + 10} Z`, '#ffcf6a', { hl: null, dk: dark(c, 0.1) }) + L(A.sideL - 12, A.hy - 30, A.sideL - 4, A.hy + 4, 2)) }),
  'wings-fire': (A) => ({ back: both(flame(A.sideL - 6, A.hy + 18, 34, 22, '#ff5a2f', '#ffd23f') + flame(A.sideL - 16, A.hy + 12, 22, 14, '#ff8a2f', '#fff1a0')) }),
  'wings-angel': (A) => ({ back: both(sP(`M${A.hx - 14},${A.neck + 6} Q${A.hx - 50},${A.neck - 30} ${A.hx - 54},${A.neck - 4} Q${A.hx - 46},${A.neck - 2} ${A.hx - 50},${A.neck + 10} Q${A.hx - 40},${A.neck + 8} ${A.hx - 42},${A.neck + 20} Q${A.hx - 30},${A.neck + 16} ${A.hx - 14},${A.neck + 22} Z`, '#ffffff', { hl: null, dk: '#dfe6ff' })) }),
  tail: (A, c) => ({ back: sP(`M${A.hx + 18},${A.bottom - 6} Q${A.hx + 44},${A.bottom - 2} ${A.hx + 46},${A.bottom - 22} L${A.hx + 54},${A.bottom - 30} L${A.hx + 48},${A.bottom - 16} Q${A.hx + 46},${A.bottom + 6} ${A.hx + 14},${A.bottom + 2} Z`, dark(c, 0.08), { hl: null }) }),
  'tail-fire': (A) => ({ back: flame(A.hx - 10, A.bottom + 18, 26, 14, '#ff5a2f', '#ffd23f') + flame(A.hx + 10, A.bottom + 18, 22, 12, '#ff5a2f', '#ffd23f') }),
  'crest-fire': (A) => ({ back: flame(A.hx - 9, A.top + 8, 22, 12, '#ff5a2f', '#ffd23f') + flame(A.hx + 9, A.top + 8, 20, 11, '#ff5a2f', '#ffd23f') + flame(A.hx, A.top + 6, 28, 14, '#ff7a2f', '#ffe36a') }),
  stinger: (A) => ({ back: `<path d="M${A.hx - 5},${A.bottom - 4} L${A.hx},${A.bottom + 12} L${A.hx + 5},${A.bottom - 4} Z" fill="${INK}"/>` }),
  'feet-bird': (A) => ({ front: both(Q(`M${A.hx - 10},${A.bottom - 2} L${A.hx - 10},${A.bottom + 8} M${A.hx - 16},${A.bottom + 10} L${A.hx - 10},${A.bottom + 7} L${A.hx - 4},${A.bottom + 10}`, 3.4, '#f08c1f')) }),

  // ---- 服（bean）
  tunic: () => ({ cloth: '#4f8ef7', clothInner: R(38, 86, 44, 5, 1, '#8a5a2b', 2) }),
  robe: () => ({ cloth: '#7b5cff', skirt: true, clothInner: L(60, 70, 60, 108, 2, dark('#7b5cff', 0.3)) }),
  'robe-star': () => ({ cloth: '#3d4fd1', skirt: true, clothInner: star(50, 90, 4, GOLD, 1.4) + star(70, 80, 3.2, GOLD, 1.2) + star(66, 98, 3, GOLD, 1.2) }),
  'robe-white': () => ({ cloth: '#f4f1ff', skirt: true, clothInner: L(60, 68, 60, 108, 3, GOLD) }),
  'robe-witch': () => ({ cloth: '#3a2d5c', skirt: true, clothInner: R(40, 82, 40, 5, 1, '#ff7eb6', 0) }),
  armor: () => ({ cloth: SILVER, sleeve: '#a9b3c6', legs: '#6c7590', clothInner: Q('M46,74 Q60,82 74,74', 2.2) + Q('M46,86 Q60,92 74,86', 2.2) }),
  'armor-light': () => ({ cloth: '#3d6fe0', sleeve: '#3d6fe0', clothInner: `<path d="M46,68 L74,68 L72,86 Q60,92 48,86 Z" fill="${SILVER}" ${st(2.2)}/>` }),
  'armor-gold': () => ({ cloth: GOLD, sleeve: '#d99a1c', legs: '#6c4a2a', clothInner: Q('M46,76 Q60,84 74,76', 2.2) + `<circle cx="60" cy="88" r="3" fill="#ff4a5a" ${st(1.4)}/>` }),
  coat: () => ({ cloth: '#eaf4ef', sleeve: '#eaf4ef', clothInner: L(60, 68, 60, 103, 2) + `<rect x="64" y="80" width="9" height="7" rx="1.5" fill="#8fd3ff" ${st(1.6)}/>` }),
  hakama: () => ({ cloth: '#f2efe6', sleeve: '#f2efe6', legs: '#34407a', clothInner: `<path d="M38,88 L82,88 L84,104 L36,104 Z" fill="#34407a" ${st(2.2)}/>` + Q('M50,67 L60,80 L70,67', 2.2) }),
  loincloth: () => ({ cloth: '#8cc63f', sleeve: '#8cc63f', legs: '#6aa22c', clothInner: `<path d="M38,90 L82,90 L76,104 L44,104 Z" fill="#9b6a3f" ${st(2.2)}/>` + Q('M52,78 Q60,82 68,78', 2, dark('#8cc63f', 0.35)) }),
  'fur-vest': () => ({ cloth: '#6f8a4a', sleeve: '#e8b48a', clothInner: `<path d="M38,66 L52,66 L52,104 L38,104 Z M82,66 L68,66 L68,104 L82,104 Z" fill="#a8774d" ${st(2.2)}/>` }),
  cape: () => ({ back: sP('M40,64 Q30,92 22,110 L98,110 Q90,92 80,64 Z', '#3a2d5c', { hl: null, dk: '#c2304a', dx: 0, dy: -6 }), cloth: '#3a2d5c', sleeve: '#3a2d5c', clothInner: `<path d="M54,66 L60,78 L66,66 Z" fill="#fff" ${st(1.6)}/>` }),
  'cape-red': () => ({ back: sP('M40,64 Q28,92 22,110 L98,110 Q92,92 80,64 Z', '#e8384f', { hl: null }) }),
  'cape-dark': () => ({ back: sP('M36,62 Q22,92 14,112 L106,112 Q98,92 84,62 Z', '#2e1f4a', { hl: null, dk: '#7b3fd1', dx: 0, dy: -5 }) + both(`<path d="M38,64 L26,50 L44,58 Z" fill="#2e1f4a" ${st(2.2)}/>`), cloth: '#2e1f4a', sleeve: '#2e1f4a' }),
  collar: () => ({ front: `<path d="M40,66 L34,52 L50,64 Z M80,66 L86,52 L70,64 Z" fill="#c2304a" ${st(2.2)}/>` }),
  scarf: () => ({ front: `<path d="M42,64 Q60,72 78,64 L78,70 Q60,78 42,70 Z" fill="#d8324a" ${st(2.2)}/><path d="M74,68 L90,76 L86,82 L72,72 Z" fill="#d8324a" ${st(2.2)}/>` }),
  'shell-top': () => ({ front: both(sP('M44,74 Q46,66 54,66 Q60,68 59,76 Q52,80 44,74 Z', '#ff9fb8', { hl: null })) }),

  // ---- 持ちもの
  sword: (A) => ({ front: `<g transform="rotate(-28 ${A.handR[0]} ${A.handR[1]})">${R(A.handR[0] - 3, A.handR[1] - 42, 6, 36, 2, '#e8eef8', 2.4)}${R(A.handR[0] - 8, A.handR[1] - 8, 16, 4.5, 2, GOLD, 2)}${R(A.handR[0] - 2.5, A.handR[1] - 4, 5, 9, 2, '#8a5a2b', 2)}</g>` + sC(A.handR[0], A.handR[1], 5.5, SKIN, { hl: null }) }),
  'sword-holy': (A) => ({ front: `<g transform="rotate(-24 ${A.handR[0]} ${A.handR[1]})"><rect x="${A.handR[0] - 7}" y="${A.handR[1] - 52}" width="14" height="46" rx="6" fill="#bff3ff" opacity=".55"/>${R(A.handR[0] - 3.5, A.handR[1] - 48, 7, 42, 2, '#f4fbff', 2.4)}${R(A.handR[0] - 10, A.handR[1] - 9, 20, 5, 2, GOLD, 2)}${R(A.handR[0] - 2.5, A.handR[1] - 5, 5, 10, 2, '#3d6fe0', 2)}</g>` + sC(A.handR[0], A.handR[1], 5.5, SKIN, { hl: null }) }),
  katana: (A) => ({ front: `<g transform="rotate(-42 ${A.handR[0]} ${A.handR[1]})"><path d="M${A.handR[0] - 2},${A.handR[1] - 8} L${A.handR[0] - 2},${A.handR[1] - 50} Q${A.handR[0] + 4},${A.handR[1] - 46} ${A.handR[0] + 3},${A.handR[1] - 8} Z" fill="#eef3fb" ${st(2.2)}/>${R(A.handR[0] - 6, A.handR[1] - 9, 12, 3.5, 1.5, GOLD, 1.8)}${R(A.handR[0] - 2.5, A.handR[1] - 6, 5, 12, 2, '#2e2a40', 2)}</g>` + sC(A.handR[0], A.handR[1], 5.5, SKIN, { hl: null }) }),
  kunai: (A) => ({ front: `<g transform="rotate(30 ${A.handR[0]} ${A.handR[1]})"><path d="M${A.handR[0]},${A.handR[1] - 24} L${A.handR[0] + 5},${A.handR[1] - 9} L${A.handR[0] - 5},${A.handR[1] - 9} Z" fill="#dfe6f2" ${st(2.2)}/>${R(A.handR[0] - 2, A.handR[1] - 9, 4, 10, 1.5, '#2e2a40', 1.8)}<circle cx="${A.handR[0]}" cy="${A.handR[1] + 4}" r="3" fill="none" ${st(1.8)}/></g>` + sC(A.handR[0], A.handR[1], 5.5, SKIN, { hl: null }) }),
  club: (A) => ({ front: `<g transform="rotate(-20 ${A.handR[0]} ${A.handR[1]})">${sP(`M${A.handR[0] - 3},${A.handR[1] + 4} L${A.handR[0] - 7},${A.handR[1] - 34} Q${A.handR[0]},${A.handR[1] - 44} ${A.handR[0] + 7},${A.handR[1] - 34} L${A.handR[0] + 3},${A.handR[1] + 4} Z`, WOOD, { hl: null })}</g>` + sC(A.handR[0], A.handR[1], 5.5, '#8cc63f', { hl: null }) }),
  staff: (A) => ({ front: R(A.handR[0] - 2.5, A.handR[1] - 56, 5, 70, 2.5, WOOD, 2.4) + `<path d="M${A.handR[0]},${A.handR[1] - 66} L${A.handR[0] + 6},${A.handR[1] - 58} L${A.handR[0]},${A.handR[1] - 50} L${A.handR[0] - 6},${A.handR[1] - 58} Z" fill="#ff7eb6" ${st(2)}/>` + sC(A.handR[0], A.handR[1], 5.5, SKIN, { hl: null }) }),
  'staff-orb': (A) => ({ front: R(A.handR[0] - 2.5, A.handR[1] - 52, 5, 66, 2.5, '#6b4a2b', 2.4) + `<circle cx="${A.handR[0]}" cy="${A.handR[1] - 60}" r="12" fill="#8fe3ff" opacity=".35"/>` + C(A.handR[0], A.handR[1] - 60, 7.5, '#8fe3ff', 2.4) + `<circle cx="${A.handR[0] - 2.5}" cy="${A.handR[1] - 62.5}" r="2.2" fill="#fff"/>` + sC(A.handR[0], A.handR[1], 5.5, SKIN, { hl: null }) }),
  wand: (A) => ({ front: L(A.handR[0], A.handR[1], A.handR[0] + 8, A.handR[1] - 22, 3) + star(A.handR[0] + 9, A.handR[1] - 26, 7, GOLD, 2) + sC(A.handR[0], A.handR[1], 5, '#ffe1ec', { hl: null }) }),
  bow: (A) => ({ front: Q(`M${A.handL[0] + 2},${A.handL[1] - 34} Q${A.handL[0] - 16},${A.handL[1]} ${A.handL[0] + 2},${A.handL[1] + 18}`, 4.6) + Q(`M${A.handL[0] + 2},${A.handL[1] - 34} Q${A.handL[0] - 16},${A.handL[1]} ${A.handL[0] + 2},${A.handL[1] + 18}`, 2.4, WOOD) + L(A.handL[0] + 2, A.handL[1] - 34, A.handL[0] + 2, A.handL[1] + 18, 1.4) + sC(A.handL[0], A.handL[1], 5.5, SKIN, { hl: null }) }),
  quiver: () => ({ back: `<g transform="rotate(-24 82 70)">${R(74, 50, 14, 34, 4, '#9b6a3f', 2.4)}${L(78, 50, 76, 38, 2.4)}${L(84, 50, 86, 40, 2.4)}<path d="M73,36 L76,40 L79,36 Z M83,38 L86,42 L89,38 Z" fill="#ff5a5a" ${st(1.4)}/></g>` }),
  shield: (A) => ({ front: sP(`M${A.handL[0] - 14},${A.handL[1] - 18} L${A.handL[0] + 12},${A.handL[1] - 18} L${A.handL[0] + 12},${A.handL[1]} Q${A.handL[0] + 10},${A.handL[1] + 14} ${A.handL[0] - 1},${A.handL[1] + 20} Q${A.handL[0] - 12},${A.handL[1] + 14} ${A.handL[0] - 14},${A.handL[1]} Z`, '#3d6fe0', { hl: null }) + star(A.handL[0] - 1, A.handL[1] - 2, 6, GOLD, 1.6) }),
  flask: (A) => ({ front: `<path d="M${A.handR[0] - 3},${A.handR[1] - 26} L${A.handR[0] + 3},${A.handR[1] - 26} L${A.handR[0] + 3},${A.handR[1] - 18} Q${A.handR[0] + 12},${A.handR[1] - 12} ${A.handR[0] + 10},${A.handR[1] - 4} Q${A.handR[0]},${A.handR[1] + 2} ${A.handR[0] - 10},${A.handR[1] - 4} Q${A.handR[0] - 12},${A.handR[1] - 12} ${A.handR[0] - 3},${A.handR[1] - 18} Z" fill="#7dffb4" ${st(2.4)}/><circle cx="${A.handR[0] + 2}" cy="${A.handR[1] - 32}" r="2.6" fill="#7dffb4" ${st(1.6)}/><circle cx="${A.handR[0] - 3}" cy="${A.handR[1] - 38}" r="1.8" fill="#7dffb4" ${st(1.4)}/>` + sC(A.handR[0], A.handR[1], 5.5, SKIN, { hl: null }) }),
  broom: () => ({ back: `<g transform="rotate(30 60 70)">${R(57, 20, 6, 70, 3, WOOD, 2.4)}<path d="M50,88 L70,88 L76,112 L44,112 Z" fill="#e8c46a" ${st(2.4)}/></g>` }),
  spear: (A) => ({ front: R(A.handR[0] - 2, A.handR[1] - 54, 4, 66, 2, WOOD, 2.2) + `<path d="M${A.handR[0]},${A.handR[1] - 68} L${A.handR[0] + 6},${A.handR[1] - 54} L${A.handR[0] - 6},${A.handR[1] - 54} Z" fill="#dfe6f2" ${st(2.2)}/>` + sC(A.handR[0], A.handR[1], 5.5, SKIN, { hl: null }) }),
  stick: (A) => ({ front: `<g transform="rotate(-15 ${A.handR[0]} ${A.handR[1]})">${R(A.handR[0] - 2.5, A.handR[1] - 34, 5, 40, 2.5, WOOD, 2.2)}</g>` + sC(A.handR[0], A.handR[1], 5.5, SKIN, { hl: null }) }),

  // ---- 体の模様（体の形に切り抜かれる）
  stripes: (A) => ({ inner: [-10, 4, 18].map((dy) => `<rect x="20" y="${A.hy + dy - 4}" width="80" height="7" fill="${INK}" opacity=".85"/>`).join('') }),
  spots: () => ({ inner: [[34, 44, 7], [62, 34, 8], [86, 48, 6], [48, 60, 5], [78, 64, 4]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" ${st(2)}/>`).join('') }),
  'spots-light': () => ({ inner: [[40, 40, 5], [76, 34, 4], [82, 56, 5], [36, 62, 3.5]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#ffc2d6" opacity=".9"/>`).join('') }),
  belly: (A, c) => ({ inner: `<ellipse cx="${A.hx}" cy="${A.hy + A.hr * 0.55}" rx="${A.hr * 0.6}" ry="${A.hr * 0.45}" fill="${light(c, 0.55)}" ${st(2.2)}/>` }),
  'belly-owl': (A) => ({ inner: `<ellipse cx="60" cy="${A.hy + 16}" rx="17" ry="13" fill="#f1dfc0" ${st(2.2)}/>` + [[54, 80], [62, 84], [58, 76], [66, 78]].map(([x, y]) => Q(`M${x - 2.5},${y} L${x},${y + 2.5} L${x + 2.5},${y}`, 1.6)).join('') }),
  cracks: () => ({ inner: Q('M72,52 L66,62 L72,70', 2.2, dark('#a4a8b4', 0.45)) + Q('M34,84 L42,88', 2.2, dark('#a4a8b4', 0.45)) }),
  moss: (A) => ({ front: `<path d="M${A.hx - 22},${A.top + 7} Q${A.hx - 16},${A.top - 3} ${A.hx - 4},${A.top + 1} Q${A.hx + 6},${A.top - 4} ${A.hx + 16},${A.top + 3} Q${A.hx + 12},${A.top + 10} ${A.hx},${A.top + 8} Q${A.hx - 12},${A.top + 12} ${A.hx - 22},${A.top + 7} Z" fill="#7ccf5a" ${st(2.2)}/>` }),
  runes: () => ({ front: `<g fill="none" stroke="#8ff0ff" stroke-width="2.6" stroke-linecap="round"><path d="M50,64 L56,72 L50,80"/><path d="M70,64 L64,72 L70,80"/><path d="M60,60 L60,86"/></g>` }),
  'skull-mark': () => ({ front: `<path d="M54,38 Q60,33 66,38 Q67,44 63,46 L57,46 Q53,44 54,38 Z" fill="#d9c8ff" ${st(1.6)}/>` }),
  leaves: (A) => ({
    front: [[40, 34, 16], [80, 34, 16], [60, 22, 18], [48, 48, 13], [74, 48, 13]].map(([x, y, r]) => sC(x, y, r, '#4fb04a', { hl: null, dk: '#2f7d3a' })).join('') +
      `<circle cx="52" cy="22" r="4" fill="#ff6a8a" ${st(1.6)}/><circle cx="78" cy="30" r="3.4" fill="#ff6a8a" ${st(1.6)}/>`,
  }),
  branches: () => ({ back: Q('M44,70 Q30,66 24,56', 4) + Q('M44,70 Q30,66 24,56', 2, '#8a5a35') + Q('M76,70 Q92,64 96,52', 4) + Q('M76,70 Q92,64 96,52', 2, '#8a5a35') + sC(22, 53, 6, '#4fb04a', { hl: null }) + sC(98, 49, 6, '#4fb04a', { hl: null }) }),
  claws: () => ({ front: both(`<g transform="rotate(-18 20 60)">${sP('M8,64 Q4,44 18,40 Q30,40 30,54 L20,56 Q18,48 14,52 Q14,60 22,60 L30,60 Q28,72 16,72 Q8,72 8,64 Z', '#ff6b4a', { hl: null })}</g>` + L(30, 72, 34, 80, 4)) }),
  tentacles: () => ({ back: [-38, -24, -10, 10, 24, 38].map((dx, i) => sP(`M${60 + dx * 0.55 - 5},70 Q${60 + dx},96 ${60 + dx * 1.25},${102 + (i % 2) * 4} Q${60 + dx * 1.35 + (dx > 0 ? 8 : -8)},${100 + (i % 2) * 4} ${60 + dx * 1.3 + (dx > 0 ? 6 : -6)},94 Q${60 + dx * 0.9 + (dx > 0 ? 4 : -4)},86 ${60 + dx * 0.55 + 5},70 Z`, '#d6406c', { hl: null })).join('') }),

  // ---- かざり・効果
  shine: () => ({ front: `<path d="M84,58 l2.5,-6 l2.5,6 l6,2.5 l-6,2.5 l-2.5,6 l-2.5,-6 l-6,-2.5 Z" fill="#fff" ${st(1.6)}/>` }),
  blush: () => ({ blush: true }),
  speed: () => ({ back: L(4, 50, 22, 50, 3) + L(2, 64, 18, 64, 3) + L(6, 78, 20, 78, 3) }),
  wisp: () => ({ front: flame(100, 46, 16, 9, '#9fb0ff', '#e9edff') + flame(16, 38, 12, 7, '#9fb0ff', '#e9edff') }),
  notes: () => ({ front: `<g fill="${INK}" stroke="${INK}" stroke-width="2.2" stroke-linecap="round"><ellipse cx="96" cy="40" rx="4" ry="3"/><line x1="99.5" y1="40" x2="99.5" y2="26"/><path d="M99.5,26 Q104,28 104,33" fill="none"/><ellipse cx="18" cy="30" rx="3.4" ry="2.6"/><line x1="21" y1="30" x2="21" y2="18"/></g>` }),
  'flame-breath': (A) => ({ front: `<g transform="rotate(-90 ${A.hx} ${A.mouthY + 8})">${flame(A.hx, A.mouthY + 30, 26, 16, '#ff5a2f', '#ffd23f')}</g>` }),
  aura: () => ({ back: flame(22, 104, 40, 18, '#7b3fd1', '#c49bff') + flame(98, 104, 44, 18, '#7b3fd1', '#c49bff') }),
};

// ---------------------------------------------------------------- 呪文の絵

const SPELLS = {
  fire: () => {
    const tongue = (d, c) => P(d, c, 2.6);
    return tongue('M52,64 Q30,92 6,104 Q24,84 30,66 Q18,74 8,72 Q26,62 44,46 Z', '#ff8a2f') +
      tongue('M56,72 Q44,98 30,114 Q36,92 40,78 Z', '#ffb02e') +
      sC(68, 50, 27, '#ff4d2e', { hl: null, dk: '#d63a2a' }) +
      `<circle cx="70" cy="48" r="18" fill="#ffa62e"/><circle cx="72" cy="46" r="10" fill="#fff3b0"/>` +
      star(92, 24, 4, '#fff3b0', 1.4) + star(100, 70, 3.2, '#fff3b0', 1.2);
  },
  spring: () =>
    sE(60, 96, 44, 12, '#6cc9ff', { hl: null, dk: '#3a8fe0' }) +
    sP('M30,92 Q30,80 40,80 L80,80 Q90,80 90,92 Z', '#b8c2d6', { hl: null }) +
    `<path d="M60,78 Q50,50 60,30 Q70,50 60,78 Z" fill="#9fe3ff" ${st(2.6)}/><path d="M60,70 Q40,60 34,44" fill="none" stroke="#9fe3ff" stroke-width="5" stroke-linecap="round"/><path d="M60,70 Q80,60 86,44" fill="none" stroke="#9fe3ff" stroke-width="5" stroke-linecap="round"/>` +
    `<path d="M60,58 C52,50 44,58 52,66 L60,74 L68,66 C76,58 68,50 60,58 Z" fill="#ff6f9c" ${st(2.4)}/>` +
    star(90, 30, 5, '#fff7c2', 1.6) + star(28, 36, 4, '#fff7c2', 1.6),
  bolt: () =>
    sP('M24,48 Q22,30 40,30 Q46,16 64,20 Q80,14 88,30 Q104,32 98,48 Z', '#8d93b8', { hl: [44, 30, 10, 4] }) +
    `<path d="M62,44 L44,76 L58,76 L50,108 L82,66 L66,66 L76,44 Z" fill="#ffe23d" ${st(3)}/>`,
  song: () => {
    const frame = 'M36,26 Q22,28 26,44 Q30,74 46,94 L74,94 Q90,74 94,44 Q98,28 84,26';
    return `<path d="${frame}" fill="none" stroke="${INK}" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/><path d="${frame}" fill="none" stroke="${GOLD}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>` +
      R(30, 36, 60, 7, 3, '#e8a92a', 2.6) +
      [46, 54, 62, 70, 78].map((x) => L(x, 43, x - (x - 60) * 0.25, 92, 1.8)).join('') +
      R(40, 90, 40, 10, 4, '#c98a1e', 2.6) +
      `<g fill="${INK}"><ellipse cx="104" cy="54" rx="5" ry="3.8"/><rect x="107.5" y="32" width="2.6" height="22"/><ellipse cx="14" cy="70" rx="4.4" ry="3.4"/><rect x="17" y="50" width="2.4" height="20"/></g>` +
      star(16, 30, 5, '#fff7c2', 1.6) + star(102, 96, 4.5, '#fff7c2', 1.6);
  },
  ice: () =>
    `<g transform="rotate(-38 60 60)">${R(55, 34, 10, 66, 4, '#cfe9ff', 2.6)}<path d="M60,0 L82,40 L60,32 L38,40 Z" fill="#9fe3ff" ${st(3)}/><path d="M60,8 L70,32 L60,28 Z" fill="#fff" opacity=".85"/><path d="M46,94 L60,104 L74,94 L70,114 L50,114 Z" fill="#9fe3ff" ${st(2.4)}/><path d="M48,56 L40,50 M72,64 L80,58 M50,78 L42,74" stroke="#e8f7ff" stroke-width="3" stroke-linecap="round"/></g>` +
    star(28, 34, 4, '#e8f7ff', 1.4) + star(94, 92, 5, '#e8f7ff', 1.4),
  blizzard: () => {
    const flake = (x, y, r) => `<g stroke="${INK}" stroke-width="5" stroke-linecap="round">${[0, 60, 120].map((a) => `<line x1="${x}" y1="${y - r}" x2="${x}" y2="${y + r}" transform="rotate(${a} ${x} ${y})"/>`).join('')}</g><g stroke="#e8f7ff" stroke-width="2.4" stroke-linecap="round">${[0, 60, 120].map((a) => `<line x1="${x}" y1="${y - r}" x2="${x}" y2="${y + r}" transform="rotate(${a} ${x} ${y})"/>`).join('')}</g>`;
    return sP('M18,52 Q16,32 36,32 Q42,18 60,20 Q78,14 86,30 Q106,30 102,52 Z', '#dfe8f7', { hl: [40, 30, 10, 4] }) +
      flake(36, 74, 10) + flake(64, 88, 12) + flake(90, 70, 9) +
      `<path d="M14,100 Q40,92 56,104 Q74,116 104,102" fill="none" stroke="#bfe8ff" stroke-width="4" stroke-linecap="round"/>`;
  },
  trumpet: () =>
    `<g transform="rotate(-18 60 60)">${R(24, 54, 56, 10, 4, GOLD, 2.6)}${sP('M78,59 L102,38 Q110,59 102,80 Z', GOLD, { hl: null, dk: '#d99a1c' })}${R(30, 46, 6, 26, 2, '#e8a92a', 2.2)}${R(42, 46, 6, 26, 2, '#e8a92a', 2.2)}${R(54, 46, 6, 26, 2, '#e8a92a', 2.2)}<path d="M40,64 L40,92 L64,86 L64,64 Z" fill="#e8384f" ${st(2.4)}/>${star(52, 77, 5, '#fff', 1.4)}</g>`,
  seal: () =>
    `<g transform="rotate(-8 60 60)">${R(34, 12, 52, 96, 4, '#fff6dc', 2.8)}${R(40, 18, 40, 84, 2, 'none', 1.6)}<circle cx="60" cy="60" r="14" fill="none" stroke="#e8384f" stroke-width="4"/><path d="M52,52 L68,68 M68,52 L52,68" stroke="#e8384f" stroke-width="4" stroke-linecap="round"/>${L(48, 30, 72, 30, 3)}${L(48, 90, 72, 90, 3)}${L(60, 30, 60, 42, 3)}${L(60, 78, 60, 90, 3)}</g>` +
    Q('M20,40 Q30,30 34,36', 3) + Q('M100,84 Q92,96 86,90', 3),
  meteor: () =>
    `<path d="M14,10 Q40,30 56,52" fill="none" stroke="#ff8a3d" stroke-width="22" stroke-linecap="round" opacity=".55"/><path d="M8,26 Q34,40 50,58" fill="none" stroke="#ffd23f" stroke-width="10" stroke-linecap="round" opacity=".7"/>` +
    sC(68, 70, 26, '#8b6a5a', { hl: [58, 58, 8, 5] }) + `<circle cx="74" cy="78" r="5" fill="${dark('#8b6a5a', 0.3)}"/><circle cx="60" cy="72" r="3" fill="${dark('#8b6a5a', 0.3)}"/><circle cx="78" cy="62" r="3.4" fill="${dark('#8b6a5a', 0.3)}"/>`,
  holysword: () =>
    `<circle cx="60" cy="58" r="40" fill="#fff6b0" opacity=".55"/>` +
    sP('M22,108 Q22,90 40,86 L80,86 Q98,90 98,108 Z', '#a4a8b4', { hl: null }) +
    R(55, 14, 10, 74, 3, '#f4fbff', 2.6) + R(42, 30, 36, 7, 3, GOLD, 2.4) + R(55, 10, 10, 20, 3, '#3d6fe0', 2.4) +
    `<path d="M60,4 L64,10 L60,16 L56,10 Z" fill="#4ad7ff" ${st(1.6)}/>` + star(24, 30, 5, '#fff', 1.4) + star(96, 40, 6, '#fff', 1.4),
};

// ---------------------------------------------------------------- 組み立て

/** 絵の中身（<svg> の内側）を返す */
export function spriteInner(art) {
  if (!art) return '';
  if (art.s) return (SPELLS[art.s] || (() => ''))();
  const parts = (art.p || []).map((name) => [name, PARTS[name]]).filter(([, f]) => f);
  const bodyFn = BODIES[art.b] || BODIES.round;
  // 先に体の位置だけ知るため、いったん仮に作る
  const probe = bodyFn(art.c, { small: false });
  const results = parts.map(([, f]) => f(probe.A, art.c) || {});
  const opt = { small: art.small && art.b !== 'bean', float: art.float, inner: '', cloth: null, skirt: false };
  for (const r of results) {
    if (r.inner) opt.inner += r.inner;
    if (r.cloth) opt.cloth = r.cloth;
    if (r.skirt) opt.skirt = true;
    if (r.sleeve) opt.sleeve = r.sleeve;
    if (r.legs) opt.legs = r.legs;
    if (r.clothInner) opt.clothInner = r.clothInner;
  }
  const body = bodyFn(art.c, opt);
  const A = body.A;
  // 体の位置が変わる形（small）は、パーツも作り直す
  const res = opt.small ? parts.map(([, f]) => f(A, art.c) || {}) : results;
  const back = res.map((r) => r.back || '').join('');
  const mid = res.map((r) => r.mid || '').join('');
  const front = res.map((r) => r.front || '').join('');
  const hasBlush = res.some((r) => r.blush);
  const face = eyes(art.e, A) + mouth(art.m, A) + (hasBlush ? blush(A) : '');
  const ground = `<ellipse cx="60" cy="111" rx="${art.float ? 22 : 34}" ry="${art.float ? 3.5 : 5}" fill="#000" opacity="${art.float ? 0.12 : 0.18}"/>`;
  let inner = back + body.body + (body.head || '') + mid + face + front;
  if (art.float) inner = `<g transform="translate(0 -5)">${inner}</g>`;
  if (art.small && art.b === 'bean') inner = `<g transform="translate(60 112) scale(.86) translate(-60 -112)">${inner}</g>`;
  return ground + inner;
}

/** カードの絵（svg 要素の文字列） */
export function spriteSVG(art, cls = 'sprite') {
  return `<svg class="${cls}" viewBox="-4 -6 128 124" aria-hidden="true" focusable="false">${spriteInner(art)}</svg>`;
}
