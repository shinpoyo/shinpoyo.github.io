// 曲線と折れ線の純粋関数（spec 5-2）
// 四則演算・Math.sqrt・Math.abs・Math.min・Math.max のみ使用。

export function clamp(v, lo, hi) {
  return Math.max(lo, Math.min(hi, v));
}

export function dist(ax, ay, bx, by) {
  const dx = bx - ax;
  const dy = by - ay;
  return Math.sqrt(dx * dx + dy * dy);
}

export function dot(ax, ay, bx, by) {
  return ax * bx + ay * by;
}

// 一様 Catmull-Rom スプライン（両はしは端の点を2回使う、各区間 seg 等分）
export function catmullRom(pts, seg = 8) {
  const n = pts.length;
  if (n === 0) return [];
  if (n === 1) return [[pts[0][0], pts[0][1]]];
  const atPt = (i) => pts[Math.max(0, Math.min(n - 1, i))];
  const out = [[pts[0][0], pts[0][1]]];
  for (let i = 0; i < n - 1; i++) {
    const p0 = atPt(i - 1);
    const p1 = atPt(i);
    const p2 = atPt(i + 1);
    const p3 = atPt(i + 2);
    for (let k = 1; k <= seg; k++) {
      if (k === seg) {
        out.push([p2[0], p2[1]]);
      } else {
        const t = k / seg;
        const t2 = t * t;
        const t3 = t2 * t;
        const x =
          0.5 *
          (2 * p1[0] +
            (-p0[0] + p2[0]) * t +
            (2 * p0[0] - 5 * p1[0] + 4 * p2[0] - p3[0]) * t2 +
            (-p0[0] + 3 * p1[0] - 3 * p2[0] + p3[0]) * t3);
        const y =
          0.5 *
          (2 * p1[1] +
            (-p0[1] + p2[1]) * t +
            (2 * p0[1] - 5 * p1[1] + 4 * p2[1] - p3[1]) * t2 +
            (-p0[1] + 3 * p1[1] - 3 * p2[1] + p3[1]) * t3);
        out.push([x, y]);
      }
    }
  }
  return out;
}

// 折れ線の小区間・長さ・接線を前計算する
export function measurePolyline(poly) {
  const segs = [];
  let total = 0;
  for (let i = 0; i < poly.length - 1; i++) {
    const x0 = poly[i][0];
    const y0 = poly[i][1];
    const x1 = poly[i + 1][0];
    const y1 = poly[i + 1][1];
    const dx = x1 - x0;
    const dy = y1 - y0;
    const len = Math.sqrt(dx * dx + dy * dy);
    if (len === 0) continue;
    const tx = dx / len;
    const ty = dy / len;
    segs.push({
      x0,
      y0,
      x1,
      y1,
      dx,
      dy,
      len,
      tx,
      ty,
      s0: total,
      s1: total + len,
    });
    total += len;
  }
  const first = segs[0] || { x0: poly[0][0], y0: poly[0][1], tx: 1, ty: 0 };
  const last = segs[segs.length - 1] || {
    x1: poly[poly.length - 1][0],
    y1: poly[poly.length - 1][1],
    tx: 1,
    ty: 0,
  };
  return {
    poly,
    segs,
    length: total,
    mouthA: {
      x: poly[0][0],
      y: poly[0][1],
      inX: first.tx,
      inY: first.ty,
    },
    mouthB: {
      x: poly[poly.length - 1][0],
      y: poly[poly.length - 1][1],
      inX: -last.tx,
      inY: -last.ty,
    },
  };
}

export function buildTubeCurve(pts, seg = 8) {
  return measurePolyline(catmullRom(pts, seg));
}

// 道のり s における座標・単位接線・小区間番号を返す
export function samplePolyline(measured, s) {
  const segs = measured.segs;
  if (segs.length === 0) {
    const p = measured.poly[0] || [0, 0];
    return { x: p[0], y: p[1], tx: 1, ty: 0, segIndex: 0 };
  }
  const clamped = clamp(s, 0, measured.length);
  for (let i = 0; i < segs.length; i++) {
    const g = segs[i];
    if (clamped <= g.s1 || i === segs.length - 1) {
      const u = g.len > 0 ? (clamped - g.s0) / g.len : 0;
      return {
        x: g.x0 + g.dx * u,
        y: g.y0 + g.dy * u,
        tx: g.tx,
        ty: g.ty,
        segIndex: i,
      };
    }
  }
  const last = segs[segs.length - 1];
  return {
    x: last.x1,
    y: last.y1,
    tx: last.tx,
    ty: last.ty,
    segIndex: segs.length - 1,
  };
}

// 道のり s が属する小区間番号を返す
export function segmentIndexAt(measured, s) {
  const segs = measured.segs;
  if (segs.length <= 1) return 0;
  if (s <= 0) return 0;
  if (s >= measured.length) return segs.length - 1;
  for (let i = 0; i < segs.length; i++) {
    if (s <= segs[i].s1) return i;
  }
  return segs.length - 1;
}
