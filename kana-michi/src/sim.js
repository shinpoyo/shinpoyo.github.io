// 玉の物理シミュレーション（spec 4-2・4-3・4-4・4-6・5-1・5-2）
// 純粋関数。DOM・Audio・禁止APIに一切触れない。

import { buildTubeCurve, dist, dot, samplePolyline, segmentIndexAt } from "./geometry.js";
import { LETTERS } from "./letters.js";

export const PHYS = Object.freeze({
  DT: 1 / 240,
  G: 900,
  MU: 40,
  V_MAX: 760,
  KEEP: 0.9,
  R_MOUTH: 30,
  R_FUNNEL: 44,
  R_CUP: 44,
  R_GOAL: 44,
  BRAKE_LEN: 160,
  V_BRAKE_END: 120,
  V_STALL: 6,
  STALL_TICKS: 120,
  MAX_TICKS: 4800,
});

export function gadgetEndOffsetTicks(gadget) {
  switch (gadget.kind) {
    case "pinwheel":
      return Math.round(0.2 * 240);
    case "bell":
      return Math.round(0.1 * 240);
    case "domino":
      return Math.round(((gadget.n - 1) * 0.11 + 0.18) * 240);
    case "seesaw":
      return Math.round(0.5 * 240);
    case "gate":
      return Math.round(0.15 * 240);
    default:
      return 0;
  }
}

function buildAllTubes(level, letters, P) {
  const tubes = [];
  for (const t of level.tubes) {
    const curve = buildTubeCurve(t.pts);
    tubes.push({
      id: t.id,
      isLetter: false,
      slotIndex: -1,
      letterChar: null,
      start: t.start || null,
      capA: !!t.capA,
      funnelA: !!t.funnelA,
      brake: t.brake
        ? {
            len: t.brake.len !== undefined ? t.brake.len : P.BRAKE_LEN,
            vEnd: t.brake.vEnd !== undefined ? t.brake.vEnd : P.V_BRAKE_END,
          }
        : null,
      curve,
    });
  }

  for (let i = 0; i < level.slots.length; i++) {
    const ch = letters[i];
    const slot = level.slots[i];
    if (!ch || !LETTERS[ch]) continue;
    const strokes = LETTERS[ch];
    let railIdx = 0;
    for (const st of strokes) {
      if (!st.rail) continue;
      const shifted = st.pts.map(([x, y]) => [slot.x + x, slot.y + y]);
      const curve = buildTubeCurve(shifted);
      tubes.push({
        id: `slot${i}_${ch}_${railIdx}`,
        isLetter: true,
        slotIndex: i,
        letterChar: ch,
        start: null,
        capA: false,
        funnelA: false,
        brake: null,
        curve,
      });
      railIdx += 1;
    }
  }

  return tubes;
}

function makeBall(id, startTube, initiallyHeld) {
  const startPt = startTube.curve.poly[0];
  return {
    id,
    mode: initiallyHeld ? "held" : "tube",
    tube: initiallyHeld ? null : startTube,
    startTube,
    s: 0,
    v: 0,
    x: startPt[0],
    y: startPt[1],
    vx: 0,
    vy: 0,
    stallTicks: 0,
    lastNonZeroDir: 0,
    dirChanges: 0,
    exitedMouths: new Set(),
    caughtGadgetId: null,
    releaseTick: -1,
  };
}

export function simulate(level, letters, params) {
  const P = params ? { ...PHYS, ...params } : PHYS;
  const tubes = buildAllTubes(level, letters, P);

  const startTubeA = tubes.find((t) => t.start === "A");
  const startTubeB = tubes.find((t) => t.start === "B") || null;

  const ballA = makeBall("A", startTubeA, false);
  const ballB = startTubeB ? makeBall("B", startTubeB, true) : null;
  const balls = ballB ? [ballA, ballB] : [ballA];

  const seesaws = level.gadgets.filter((g) => g.kind === "seesaw");

  // 診断用（各口・鉢・皿への最近接情報）
  const proximity = [];
  const trackProx = (key, targetX, targetY, inX, inY) => {
    proximity.push({
      key,
      targetX,
      targetY,
      inX,
      inY,
      minDist: Infinity,
      dotAtMin: 0,
      tickAtMin: -1,
      ballAtMin: null,
    });
  };
  for (const t of tubes) {
    if (!t.capA) {
      trackProx(`${t.id}:A`, t.curve.mouthA.x, t.curve.mouthA.y, t.curve.mouthA.inX, t.curve.mouthA.inY);
    }
    trackProx(`${t.id}:B`, t.curve.mouthB.x, t.curve.mouthB.y, t.curve.mouthB.inX, t.curve.mouthB.inY);
  }
  trackProx("goal", level.goal.x, level.goal.y, 0, 0);
  for (const ss of seesaws) {
    trackProx(`cup:${ss.id}`, ss.cup[0], ss.cup[1], 0, 0);
  }

  const maxLen = (P.MAX_TICKS + 1) * 2;
  const rawTrackA = new Float64Array(maxLen);
  const rawTrackB = ballB ? new Float64Array(maxLen) : null;
  const rawTubeSpeed = new Float64Array(P.MAX_TICKS + 1);

  const events = [];
  const gadgetsOut = [];
  const gadgetState = new Map();
  for (const g of level.gadgets) {
    gadgetState.set(g.id, { fired: false, startTick: -1, endTick: -1 });
  }
  let gadgetCount = 0;

  let maxTubeSpeed = 0;
  let tubeSpeedSum = 0;
  let tubeSpeedSamples = 0;

  // tick 0: 玉 A のスタート
  events.push({ tick: 0, type: "release", ball: "A" });
  rawTrackA[0] = ballA.x;
  rawTrackA[1] = ballA.y;
  if (ballB && rawTrackB) {
    rawTrackB[0] = ballB.x;
    rawTrackB[1] = ballB.y;
  }
  rawTubeSpeed[0] = 0;

  let result = null;
  let reason = null;
  let endTick = 0;

  const updateProximityAir = (ball, tick) => {
    const sp = Math.sqrt(ball.vx * ball.vx + ball.vy * ball.vy);
    for (const pr of proximity) {
      const d = dist(ball.x, ball.y, pr.targetX, pr.targetY);
      if (d < pr.minDist) {
        pr.minDist = d;
        pr.dotAtMin = sp > 0 ? dot(ball.vx / sp, ball.vy / sp, pr.inX, pr.inY) : 0;
        pr.tickAtMin = tick;
        pr.ballAtMin = ball.id;
      }
    }
  };

  const stepBallInTube = (ball, tick) => {
    const tube = ball.tube;
    const curve = tube.curve;
    const L = curve.length;
    const segIdx = segmentIndexAt(curve, ball.s);
    const seg = curve.segs[segIdx];
    const g = P.G * seg.ty;

    let a = 0;
    const inBrake =
      tube.brake !== null && ball.s >= L - tube.brake.len && ball.v > tube.brake.vEnd;

    if (inBrake) {
      const rem = L - ball.s;
      if (rem < 1) {
        ball.v = tube.brake.vEnd;
        a = 0;
      } else {
        a = (tube.brake.vEnd * tube.brake.vEnd - ball.v * ball.v) / (2 * rem);
      }
    } else if (ball.v !== 0) {
      const signV = ball.v > 0 ? 1 : -1;
      a = g - P.MU * signV;
    } else {
      if (Math.abs(g) <= P.MU) {
        a = 0;
      } else {
        const signG = g > 0 ? 1 : -1;
        a = g - P.MU * signG;
      }
    }

    const prevV = ball.v;
    ball.v = ball.v + a * P.DT;

    if (
      prevV !== 0 &&
      ((prevV > 0 && ball.v < 0) || (prevV < 0 && ball.v > 0)) &&
      Math.abs(g) <= P.MU
    ) {
      ball.v = 0;
    }

    if (Math.abs(ball.v) > P.V_MAX) {
      ball.v = P.V_MAX * (ball.v > 0 ? 1 : -1);
    }

    ball.s = ball.s + ball.v * P.DT;

    // 向き変化カウント（同じ筒内）
    const curDir = ball.v > 0 ? 1 : ball.v < 0 ? -1 : 0;
    if (curDir !== 0) {
      if (ball.lastNonZeroDir === 0) {
        ball.lastNonZeroDir = curDir;
      } else if (ball.lastNonZeroDir !== curDir) {
        ball.dirChanges += 1;
        ball.lastNonZeroDir = curDir;
      }
    }

    // 端点チェック
    if (ball.s < 0) {
      if (tube.capA) {
        ball.s = 0;
        ball.v = -0.4 * ball.v;
        if (Math.abs(ball.v) < 30) ball.v = 0;
        const pt = samplePolyline(curve, 0);
        ball.x = pt.x;
        ball.y = pt.y;
      } else {
        const firstSeg = curve.segs[0];
        const vx = ball.v * firstSeg.tx;
        const vy = ball.v * firstSeg.ty;
        ball.x = curve.mouthA.x;
        ball.y = curve.mouthA.y;
        ball.vx = vx;
        ball.vy = vy;
        ball.mode = "air";
        ball.tube = null;
        ball.stallTicks = 0;
        ball.exitedMouths.add(`${tube.id}:A`);
        events.push({ tick, type: "tubeExit", ball: ball.id, tubeId: tube.id, vx, vy });
        if (tube.isLetter) {
          events.push({
            tick,
            type: "letterOut",
            ball: ball.id,
            slot: tube.slotIndex,
            letter: tube.letterChar,
          });
        }
        return null;
      }
    } else if (ball.s > L) {
      const lastSeg = curve.segs[curve.segs.length - 1];
      const vx = ball.v * lastSeg.tx;
      const vy = ball.v * lastSeg.ty;
      ball.x = curve.mouthB.x;
      ball.y = curve.mouthB.y;
      ball.vx = vx;
      ball.vy = vy;
      ball.mode = "air";
      ball.tube = null;
      ball.stallTicks = 0;
      ball.exitedMouths.add(`${tube.id}:B`);
      events.push({ tick, type: "tubeExit", ball: ball.id, tubeId: tube.id, vx, vy });
      if (tube.isLetter) {
        events.push({
          tick,
          type: "letterOut",
          ball: ball.id,
          slot: tube.slotIndex,
          letter: tube.letterChar,
        });
      }
      return null;
    } else {
      const pt = samplePolyline(curve, ball.s);
      ball.x = pt.x;
      ball.y = pt.y;
    }

    const absV = Math.abs(ball.v);
    if (absV > maxTubeSpeed) maxTubeSpeed = absV;
    tubeSpeedSum += absV;
    tubeSpeedSamples += 1;

    if (absV < P.V_STALL) {
      ball.stallTicks += 1;
    } else {
      ball.stallTicks = 0;
    }

    if (ball.stallTicks >= P.STALL_TICKS || ball.dirChanges >= 2) {
      ball.mode = "fail";
      events.push({ tick, type: "fail", ball: ball.id, reason: "stall" });
      return "stall";
    }
    return null;
  };

  const stepBallInAir = (ball, tick) => {
    // 半陰的オイラー法
    ball.vy = ball.vy + P.G * P.DT;
    ball.x = ball.x + ball.vx * P.DT;
    ball.y = ball.y + ball.vy * P.DT;

    updateProximityAir(ball, tick);

    // 1. 鉢（ゴール）
    if (dist(ball.x, ball.y, level.goal.x, level.goal.y) <= P.R_GOAL) {
      ball.mode = "goal";
      events.push({ tick, type: "goalIn", ball: ball.id });
      return null;
    }

    // 2. シーソーの皿
    for (const ss of seesaws) {
      if (dist(ball.x, ball.y, ss.cup[0], ss.cup[1]) <= P.R_CUP) {
        ball.mode = "caught";
        ball.caughtGadgetId = ss.id;
        events.push({ tick, type: "catch", ball: ball.id, gadgetId: ss.id });
        return null;
      }
    }

    // 3. 筒の口（最も近いもの、同距離なら先に書かれた筒）
    let best = null;
    for (const t of tubes) {
      // 口A
      if (!t.capA && !ball.exitedMouths.has(`${t.id}:A`)) {
        const m = t.curve.mouthA;
        const r = t.funnelA ? P.R_FUNNEL : P.R_MOUTH;
        const d = dist(ball.x, ball.y, m.x, m.y);
        if (d <= r && dot(ball.vx, ball.vy, m.inX, m.inY) > 0) {
          if (best === null || d < best.d) {
            best = { tube: t, end: "A", mouth: m, d };
          }
        }
      }
      // 口B
      if (!ball.exitedMouths.has(`${t.id}:B`)) {
        const m = t.curve.mouthB;
        const r = P.R_MOUTH;
        const d = dist(ball.x, ball.y, m.x, m.y);
        if (d <= r && dot(ball.vx, ball.vy, m.inX, m.inY) > 0) {
          if (best === null || d < best.d) {
            best = { tube: t, end: "B", mouth: m, d };
          }
        }
      }
    }

    if (best !== null) {
      const speed = Math.sqrt(ball.vx * ball.vx + ball.vy * ball.vy);
      const enterSpeed = P.KEEP * speed;
      ball.mode = "tube";
      ball.tube = best.tube;
      ball.s = best.end === "A" ? 0 : best.tube.curve.length;
      ball.v = best.end === "A" ? enterSpeed : -enterSpeed;
      ball.x = best.mouth.x;
      ball.y = best.mouth.y;
      ball.stallTicks = 0;
      ball.dirChanges = 0;
      ball.lastNonZeroDir = best.end === "A" ? (enterSpeed > 0 ? 1 : 0) : enterSpeed > 0 ? -1 : 0;

      events.push({
        tick,
        type: "capture",
        ball: ball.id,
        tubeId: best.tube.id,
        end: best.end,
      });
      if (best.tube.isLetter) {
        events.push({
          tick,
          type: "letterIn",
          ball: ball.id,
          slot: best.tube.slotIndex,
          letter: best.tube.letterChar,
        });
      }
      return null;
    }

    // 4. ネット
    for (const [nx, ny, nw, nh] of level.nets) {
      if (ball.x >= nx && ball.x <= nx + nw && ball.y >= ny && ball.y <= ny + nh) {
        ball.mode = "fail";
        events.push({ tick, type: "fail", ball: ball.id, reason: "net" });
        return "net";
      }
    }

    // 5. 画面外
    if (ball.x < -60 || ball.x > 1340 || ball.y > 640) {
      ball.mode = "fail";
      events.push({ tick, type: "fail", ball: ball.id, reason: "out" });
      return "out";
    }

    return null;
  };

  for (let tick = 1; tick <= P.MAX_TICKS; tick++) {
    // 玉 B のゲート解放タイミング確認
    if (ballB && ballB.mode === "held" && ballB.releaseTick === tick) {
      ballB.mode = "tube";
      ballB.tube = ballB.startTube;
      ballB.s = 0;
      ballB.v = 0;
      ballB.stallTicks = 0;
      ballB.dirChanges = 0;
      ballB.lastNonZeroDir = 0;
      events.push({ tick, type: "release", ball: "B" });
    }

    let failedReason = null;

    // 玉 A → 玉 B の順で 1つずつ更新
    for (const ball of balls) {
      if (ball.mode === "tube") {
        failedReason = stepBallInTube(ball, tick);
      } else if (ball.mode === "air") {
        failedReason = stepBallInAir(ball, tick);
      }
      if (failedReason !== null) break;
    }

    // 失敗していなければしかけの判定
    if (failedReason === null) {
      let progress = true;
      while (progress) {
        progress = false;
        for (const g of level.gadgets) {
          const st = gadgetState.get(g.id);
          if (st.fired) continue;
          const tr = g.trigger;
          let shouldFire = false;
          if (tr.on === "ball") {
            const b = tr.ball === "B" ? ballB : ballA;
            if (b && b.mode !== "held" && dist(b.x, b.y, tr.x, tr.y) <= tr.r) {
              shouldFire = true;
            }
          } else if (tr.on === "catch") {
            const b = tr.ball === "B" ? ballB : ballA;
            if (b && b.mode === "caught" && b.caughtGadgetId === g.id) {
              shouldFire = true;
            }
          } else if (tr.on === "after") {
            const prev = gadgetState.get(tr.id);
            if (prev && prev.fired) {
              const targetTick = prev.endTick + Math.round(tr.delay * 240);
              if (tick >= targetTick) {
                shouldFire = true;
              }
            }
          }

          if (shouldFire) {
            st.fired = true;
            st.startTick = tick;
            st.endTick = tick + gadgetEndOffsetTicks(g);
            gadgetCount += 1;
            const gEntry = { id: g.id, kind: g.kind, k: gadgetCount, tick };
            if (g.kind === "domino") gEntry.n = g.n;
            gadgetsOut.push(gEntry);
            events.push({ tick, type: "gadget", id: g.id, kind: g.kind, k: gadgetCount });
            if (g.kind === "gate" && ballB && g.ball === "B" && ballB.mode === "held") {
              ballB.releaseTick = st.endTick;
            }
            progress = true;
          }
        }
      }
    }

    // track と筒内最大速さを記録
    rawTrackA[tick * 2] = ballA.x;
    rawTrackA[tick * 2 + 1] = ballA.y;
    if (ballB && rawTrackB) {
      rawTrackB[tick * 2] = ballB.x;
      rawTrackB[tick * 2 + 1] = ballB.y;
    }
    let frameTubeSpeed = 0;
    for (const ball of balls) {
      if (ball.mode === "tube") {
        const av = Math.abs(ball.v);
        if (av > frameTubeSpeed) frameTubeSpeed = av;
      }
    }
    rawTubeSpeed[tick] = frameTubeSpeed;

    if (failedReason !== null) {
      result = "fail";
      reason = failedReason;
      endTick = tick;
      break;
    }

    const targetBall = level.goalBall === "B" ? ballB : ballA;
    if (targetBall && targetBall.mode === "goal") {
      result = "goal";
      reason = null;
      endTick = tick;
      break;
    }
  }

  if (result === null) {
    result = "fail";
    reason = "timeout";
    endTick = P.MAX_TICKS;
    events.push({ tick: P.MAX_TICKS, type: "fail", ball: level.goalBall, reason: "timeout" });
  }

  const finalLen = (endTick + 1) * 2;
  const trackA = rawTrackA.slice(0, finalLen);
  const trackB = rawTrackB ? rawTrackB.slice(0, finalLen) : null;
  const tubeSpeed = rawTubeSpeed.slice(0, endTick + 1);

  return {
    result,
    reason,
    endTick,
    events,
    track: { A: trackA, B: trackB },
    gadgets: gadgetsOut,
    tubeSpeed,
    stats: {
      maxTubeSpeed,
      avgTubeSpeed: tubeSpeedSamples > 0 ? tubeSpeedSum / tubeSpeedSamples : 0,
      tubeSpeedSamples,
    },
    proximity,
  };
}
