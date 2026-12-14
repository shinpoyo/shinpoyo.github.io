// ビート・音の予定表・再生時間換算・演出時刻定数（spec 0-2・4-6・6-1〜6-6）
// 純粋関数。DOM・Audio に触れない。

import { PHYS } from "./sim.js";

// K1: ため（0.50秒ふるえ + 0.15秒ゲート開き = 0.65秒）
export const START_SHAKE_DURATION = 0.5;
export const START_GATE_DURATION = 0.15;
export const START_DELAY = 0.65;

// K9: 「し」上向き飛び出しスロー
export const SLOW_HOLD = 0.5;
export const SLOW_RAMP = 0.15;
export const SLOW_RATE = 0.5;
const SLOW_SIM_HOLD = SLOW_HOLD * SLOW_RATE; // 0.25s
const SLOW_SIM_RAMP = 0.5 * (SLOW_RATE + 1.0) * SLOW_RAMP; // 0.1125s

// K8・K10: ゴール演出の時間割
export const GOAL_SETTLE_TIME = 0.26;
export const GOAL_SILENCE = Object.freeze([0.26, 0.66]);
export const GOAL_BUTTONS_DELAY = 2.2;

// 6-5: 失敗演出の合計時間
export const FAIL_TOTAL_DURATION = 2.4;

// 6-2: つながりの音階（K6: ド・レ・ミ・ソ・ラ・高いド）
export const CHAIN_SCALE = Object.freeze([
  523.25,
  587.33,
  659.25,
  783.99,
  880.0,
  1046.5,
]);

export function chainFrequency(k) {
  const idx = Math.max(0, Math.min(CHAIN_SCALE.length - 1, k - 1));
  return CHAIN_SCALE[idx];
}

// AC4・AC-D1: イベント列の FNV-1a 32bit ハッシュ（8桁16進）
export function eventsHash(events) {
  const json = JSON.stringify(events);
  const bytes = new TextEncoder().encode(json);
  let h = 0x811c9dc5;
  for (let i = 0; i < bytes.length; i++) {
    h ^= bytes[i];
    h = Math.imul(h, 0x01000193) >>> 0;
  }
  return h.toString(16).padStart(8, "0");
}

const DIRECT_BEAT_TYPES = new Set([
  "release",
  "letterIn",
  "capture",
  "gadget",
  "catch",
  "goalIn",
]);

// 4-6: ビートの tick 配列を返す
export function beats(result) {
  const letterOutKeys = new Set();
  for (const ev of result.events) {
    if (ev.type === "letterOut") {
      letterOutKeys.add(`${ev.tick}:${ev.ball}`);
    }
  }
  const out = [];
  for (const ev of result.events) {
    if (DIRECT_BEAT_TYPES.has(ev.type)) {
      out.push(ev.tick);
    } else if (ev.type === "tubeExit" && letterOutKeys.has(`${ev.tick}:${ev.ball}`)) {
      out.push(ev.tick);
    }
  }
  return out;
}

// K9: 最初の「し」上向き飛び出しのシミュレーション時刻（無ければ null）
export function findSlowTriggerSimTime(result) {
  const shiOut = new Set();
  for (const ev of result.events) {
    if (ev.type === "letterOut" && ev.letter === "し") {
      shiOut.add(`${ev.tick}:${ev.ball}`);
    }
  }
  for (const ev of result.events) {
    if (ev.type === "tubeExit" && ev.vy < 0 && shiOut.has(`${ev.tick}:${ev.ball}`)) {
      return ev.tick * PHYS.DT;
    }
  }
  return null;
}

// K9: スロー開始からの実時間 u 秒に対する再生速度
export function slowRateAt(u) {
  if (u < 0) return 1;
  if (u < SLOW_HOLD) return SLOW_RATE;
  if (u < SLOW_HOLD + SLOW_RAMP) {
    return SLOW_RATE + (1 - SLOW_RATE) * ((u - SLOW_HOLD) / SLOW_RAMP);
  }
  return 1;
}

// K1・K9・AC10: 「ころがす」押下からシミュレーション時刻 simTime に達するまでの実時間（秒）
export function toRealTime(result, simTime, reducedMotion = false) {
  if (reducedMotion) {
    return START_DELAY + simTime;
  }
  const t0 = findSlowTriggerSimTime(result);
  if (t0 === null || simTime <= t0) {
    return START_DELAY + simTime;
  }
  const ds = simTime - t0;
  if (ds <= SLOW_SIM_HOLD) {
    return START_DELAY + t0 + ds / SLOW_RATE;
  }
  if (ds <= SLOW_SIM_HOLD + SLOW_SIM_RAMP) {
    const dsRamp = ds - SLOW_SIM_HOLD;
    // 0.5 * tau + ((1 - 0.5) / (2 * 0.15)) * tau^2 = dsRamp
    const a = (1 - SLOW_RATE) / (2 * SLOW_RAMP);
    const b = SLOW_RATE;
    const tau = (-b + Math.sqrt(b * b + 4 * a * dsRamp)) / (2 * a);
    return START_DELAY + t0 + SLOW_HOLD + tau;
  }
  const dsAfter = ds - (SLOW_SIM_HOLD + SLOW_SIM_RAMP);
  return START_DELAY + t0 + SLOW_HOLD + SLOW_RAMP + dsAfter;
}

// K8・AC10: goalIn からの経過 t 秒での、玉の鉢の中心からの上向きずれ（px）
export function goalBallOffset(t) {
  if (t >= 0.1 && t < 0.18) {
    const u = (t - 0.1) / 0.08;
    return 8 * 4 * u * (1 - u);
  }
  if (t >= 0.18 && t < 0.26) {
    const u = (t - 0.18) / 0.08;
    return 3 * 4 * u * (1 - u);
  }
  return 0;
}

// K6・K7・6-2・6-3・6-6・AC9: シミュレーション結果から音の予定表を作る
export function soundPlan(result) {
  const plan = [];
  const letterInKeys = new Set();
  const shiOutKeys = new Set();
  const gadgetMap = new Map();

  for (const g of result.gadgets || []) {
    gadgetMap.set(g.id, g);
  }
  for (const ev of result.events) {
    if (ev.type === "letterIn") letterInKeys.add(`${ev.tick}:${ev.ball}`);
    if (ev.type === "letterOut" && ev.letter === "し") shiOutKeys.add(`${ev.tick}:${ev.ball}`);
  }

  for (const ev of result.events) {
    const tick = ev.tick;
    const time = tick * PHYS.DT;

    if (ev.type === "letterIn") {
      plan.push({ tick, time, kind: "powan", ball: ev.ball, letter: ev.letter });
    } else if (ev.type === "capture") {
      if (!letterInKeys.has(`${ev.tick}:${ev.ball}`)) {
        plan.push({ tick, time, kind: "koto", ball: ev.ball, tubeId: ev.tubeId });
      }
    } else if (ev.type === "tubeExit") {
      if (ev.vy < 0 && shiOutKeys.has(`${ev.tick}:${ev.ball}`)) {
        plan.push({ tick, time, kind: "shu", ball: ev.ball });
      }
    } else if (ev.type === "gadget") {
      const freq = chainFrequency(ev.k);
      if (ev.kind === "pinwheel") {
        plan.push({ tick, time, kind: "chain", k: ev.k, gadgetId: ev.id, gadgetKind: ev.kind, freq });
        plan.push({ tick, time, kind: "fiiin", k: ev.k, gadgetId: ev.id, gadgetKind: ev.kind });
      } else if (ev.kind === "bell") {
        // すずはつながり音と二重に鳴らさず、すずの音色をその周波数で鳴らす（spec 6-2）
        plan.push({ tick, time, kind: "bell", k: ev.k, gadgetId: ev.id, gadgetKind: ev.kind, freq });
      } else if (ev.kind === "domino") {
        plan.push({ tick, time, kind: "chain", k: ev.k, gadgetId: ev.id, gadgetKind: ev.kind, freq });
        const meta = gadgetMap.get(ev.id);
        const n = meta && meta.n ? meta.n : 5;
        for (let i = 0; i < n; i++) {
          const dtTick = Math.round((i * 0.11 + 0.18) * 240);
          const tTick = tick + dtTick;
          if (tTick <= result.endTick) {
            plan.push({
              tick: tTick,
              time: tTick * PHYS.DT,
              kind: "ka",
              index: i,
              freq: 2500 + i * 200,
              gadgetId: ev.id,
            });
          }
        }
      } else if (ev.kind === "seesaw") {
        plan.push({ tick, time, kind: "chain", k: ev.k, gadgetId: ev.id, gadgetKind: ev.kind, freq });
        const tCreak = tick + Math.round(0.2 * 240);
        const tThud = tick + Math.round(0.5 * 240);
        if (tCreak <= result.endTick) {
          plan.push({ tick: tCreak, time: tCreak * PHYS.DT, kind: "seesawCreak", gadgetId: ev.id });
        }
        if (tThud <= result.endTick) {
          plan.push({ tick: tThud, time: tThud * PHYS.DT, kind: "seesawThud", gadgetId: ev.id });
        }
      } else if (ev.kind === "gate") {
        plan.push({ tick, time, kind: "chain", k: ev.k, gadgetId: ev.id, gadgetKind: ev.kind, freq });
        plan.push({ tick, time, kind: "kacha", gadgetId: ev.id });
      }
    } else if (ev.type === "goalIn") {
      plan.push({ tick, time, kind: "koton", ball: ev.ball });
    } else if (ev.type === "fail") {
      plan.push({ tick, time, kind: "poyon", ball: ev.ball, reason: ev.reason });
    }
  }

  plan.sort((a, b) => a.tick - b.tick);
  return plan;
}
