// 計算結果の再生、K1 ため、K7 同フレーム音発火、K9 スロー、6-4 ゴール / 6-5 失敗の時間割

import { clamp, dist } from "./geometry.js";
import { PHYS, gadgetEndOffsetTicks } from "./sim.js";
import {
  FAIL_TOTAL_DURATION,
  GOAL_BUTTONS_DELAY,
  GOAL_SETTLE_TIME,
  SLOW_HOLD,
  SLOW_RAMP,
  START_DELAY,
  START_GATE_DURATION,
  START_SHAKE_DURATION,
  eventsHash,
  findSlowTriggerSimTime,
  goalBallOffset,
  slowRateAt,
  soundPlan,
} from "./plan.js";
import { evalGadgetState, rotatePoint } from "./gadgets.js";

function precomputeRollAngles(track, radius) {
  if (!track) return null;
  const count = track.length / 2;
  const angles = new Float64Array(count);
  let acc = 0;
  angles[0] = 0;
  for (let i = 1; i < count; i++) {
    const dx = track[i * 2] - track[(i - 1) * 2];
    const dy = track[i * 2 + 1] - track[(i - 1) * 2 + 1];
    const step = Math.sqrt(dx * dx + dy * dy);
    const sign = dx < -1e-4 ? -1 : 1;
    acc += (sign * step) / radius;
    angles[i] = acc;
  }
  return angles;
}

function sampleTrack(track, rollAngles, simTime, endTick) {
  const fTick = clamp(simTime / PHYS.DT, 0, endTick);
  const i0 = Math.floor(fTick);
  const i1 = Math.min(endTick, i0 + 1);
  const frac = fTick - i0;
  const x0 = track[i0 * 2];
  const y0 = track[i0 * 2 + 1];
  const x1 = track[i1 * 2];
  const y1 = track[i1 * 2 + 1];
  const x = x0 + (x1 - x0) * frac;
  const y = y0 + (y1 - y0) * frac;
  const rollRad = rollAngles[i0] + (rollAngles[i1] - rollAngles[i0]) * frac;

  // 進行方向（止まっているときは 0,0）
  let dirX = x1 - x0;
  let dirY = y1 - y0;
  if (i0 === i1 && i0 > 0) {
    dirX = track[i0 * 2] - track[(i0 - 1) * 2];
    dirY = track[i0 * 2 + 1] - track[(i0 - 1) * 2 + 1];
  }
  if (Math.hypot(dirX, dirY) < 0.05) {
    dirX = 0;
    dirY = 0;
  }
  return { x, y, rollRad, dirX, dirY };
}

function easeInOut(u) {
  return u < 0.5 ? 2 * u * u : 1 - 2 * (1 - u) * (1 - u);
}

export class PlaybackController {
  constructor(audio, callbacks = {}) {
    this.audio = audio;
    this.cb = callbacks;
    this.reset(null);
  }

  reset(level) {
    if (this.audio) this.audio.stopAll();
    this.level = level;
    this.mode = "idle"; // idle | windup | running | goal | clear | fail
    this.isReplay = false;
    this.result = null;
    this.hash = "";
    this.plan = [];
    this.soundIndex = 0;
    this.windupElapsed = 0;
    this.kachaFired = false;
    this.simTime = 0;
    this.postElapsed = 0;
    this.slowTriggerSimTime = null;
    this.slowUsed = false;
    this.slowActive = false;
    this.slowElapsed = 0;
    this.rollA = null;
    this.rollB = null;
    this.goalKotoFired = false;
    this.goalSilenceApplied = false;
    this.goalChordFired = false;
    this.failHyurunFired = false;
    this.failSnapshotPos = { A: null, B: null };
    this.failBallId = null;
    this.catchEvents = new Map();
    this.gadgetStartSec = new Map();
    this.releaseBSec = Infinity;
  }

  // 新規走行開始（または同じ計算結果でのリプレイ開始）
  start(level, result, { isReplay = false, reducedMotion = false } = {}) {
    if (this.audio) this.audio.stopAll();
    this.level = level;
    this.result = result;
    this.isReplay = isReplay;
    this.hash = eventsHash(result.events);
    this.plan = soundPlan(result);
    this.soundIndex = 0;

    this.mode = "windup";
    this.windupElapsed = 0;
    this.kachaFired = false;
    this.simTime = 0;
    this.postElapsed = 0;

    this.slowTriggerSimTime = reducedMotion ? null : findSlowTriggerSimTime(result);
    this.slowUsed = false;
    this.slowActive = false;
    this.slowElapsed = 0;

    this.rollA = precomputeRollAngles(result.track.A, 14);
    this.rollB = precomputeRollAngles(result.track.B, 12);

    this.goalKotoFired = false;
    this.goalSilenceApplied = false;
    this.goalChordFired = false;
    this.failHyurunFired = false;
    this.failSnapshotPos = { A: null, B: null };

    const failEv = result.events.find((e) => e.type === "fail");
    this.failBallId = failEv ? failEv.ball : null;

    this.catchEvents = new Map();
    for (const ev of result.events) {
      if (ev.type === "catch") {
        this.catchEvents.set(ev.ball, {
          tick: ev.tick,
          sec: ev.tick * PHYS.DT,
          gadgetId: ev.gadgetId,
        });
      }
    }

    this.gadgetStartSec = new Map();
    for (const g of result.gadgets) {
      this.gadgetStartSec.set(g.id, g.tick * PHYS.DT);
    }

    const relB = result.events.find((e) => e.type === "release" && e.ball === "B");
    this.releaseBSec = relB ? relB.tick * PHYS.DT : Infinity;
  }

  replay(reducedMotion = false) {
    if (!this.level || !this.result) return;
    this.start(this.level, this.result, { isReplay: true, reducedMotion });
  }

  stop() {
    if (this.audio) this.audio.stopAll();
    this.mode = "idle";
    this.simTime = 0;
    this.windupElapsed = 0;
    this.postElapsed = 0;
    this.slowActive = false;
  }

  // デバッグ表示用の現在再生位置（秒）
  getPlaybackSeconds() {
    if (this.mode === "idle") return 0;
    if (this.mode === "windup") return this.windupElapsed;
    return START_DELAY + this.simTime + this.postElapsed;
  }

  _fireSoundsUpToTick(maxTick) {
    while (this.soundIndex < this.plan.length && this.plan[this.soundIndex].tick <= maxTick) {
      const item = this.plan[this.soundIndex];
      this.soundIndex += 1;
      if (this.audio) {
        this.audio.playPlanItem(item);
      }
    }
  }

  update(rawDt, reducedMotion = false) {
    if (!this.level || this.mode === "idle") return;
    // 1フレーム最大 0.05 秒で切る（spec 6-1）
    const dt = Math.min(Math.max(0, rawDt), 0.05);

    if (this.mode === "windup") {
      this.windupElapsed += dt;
      if (!this.kachaFired && this.windupElapsed >= START_SHAKE_DURATION) {
        this.kachaFired = true;
        if (this.audio) this.audio.playKacha();
      }
      if (this.windupElapsed >= START_DELAY) {
        const overflow = this.windupElapsed - START_DELAY;
        this.windupElapsed = START_DELAY;
        this.mode = "running";
        this.simTime = 0;
        this._fireSoundsUpToTick(0);
        if (overflow > 0) {
          this._advanceRunning(overflow, reducedMotion);
        }
      }
      return;
    }

    if (this.mode === "running") {
      this._advanceRunning(dt, reducedMotion);
      return;
    }

    if (this.mode === "goal" || this.mode === "clear") {
      this.postElapsed += dt;
      if (!this.goalKotoFired && this.postElapsed >= 0.18) {
        this.goalKotoFired = true;
        if (this.audio) this.audio.playKoto(0.5);
      }
      if (!this.goalSilenceApplied && this.postElapsed >= GOAL_SETTLE_TIME) {
        this.goalSilenceApplied = true;
        if (this.audio) this.audio.stopRolling(true);
      }
      if (!this.goalChordFired && this.postElapsed >= 0.66) {
        this.goalChordFired = true;
        if (this.audio) this.audio.playBloomChord();
      }
      if (this.mode === "goal" && this.postElapsed >= GOAL_BUTTONS_DELAY) {
        this.mode = "clear";
        if (this.cb.onClearReady) this.cb.onClearReady();
      }
      return;
    }

    if (this.mode === "fail") {
      this.postElapsed += dt;
      if (!this.failHyurunFired && this.postElapsed >= 1.4) {
        this.failHyurunFired = true;
        if (this.audio) this.audio.playHyurun();
      }
      if (this.postElapsed >= FAIL_TOTAL_DURATION) {
        this.mode = "idle";
        this.postElapsed = 0;
        this.simTime = 0;
        if (this.audio) this.audio.stopRolling(true);
        if (this.cb.onFailDone) this.cb.onFailDone();
      }
    }
  }

  _advanceRunning(dt, reducedMotion) {
    const endSim = this.result.endTick * PHYS.DT;
    let rate = 1;

    if (!reducedMotion && this.slowActive) {
      rate = slowRateAt(this.slowElapsed);
      this.slowElapsed += dt;
      if (this.slowElapsed >= SLOW_HOLD + SLOW_RAMP) {
        this.slowActive = false;
      }
    }

    const prevSim = this.simTime;
    this.simTime += dt * rate;

    // K9: 「し」から上向き飛び出しの瞬間を越えたらスロー開始（1走行1回まで）
    if (
      !reducedMotion &&
      !this.slowUsed &&
      this.slowTriggerSimTime !== null &&
      prevSim < this.slowTriggerSimTime &&
      this.simTime >= this.slowTriggerSimTime
    ) {
      this.slowUsed = true;
      this.slowActive = true;
      this.slowElapsed = 0;
    }

    const curTick = Math.min(this.result.endTick, Math.floor(this.simTime / PHYS.DT));
    this._fireSoundsUpToTick(curTick);

    if (this.simTime >= endSim) {
      this.simTime = endSim;
      this._fireSoundsUpToTick(this.result.endTick);
      if (this.audio) this.audio.stopRolling(false);

      if (this.result.result === "goal") {
        this.mode = "goal";
        this.postElapsed = 0;
        if (this.cb.onGoal) this.cb.onGoal(this.isReplay);
      } else {
        this.mode = "fail";
        this.postElapsed = 0;
        this._captureFailPositions();
        if (this.cb.onFail) this.cb.onFail();
      }
      return;
    }

    // 転がり音（spec 6-6・K9）
    if (this.audio && this.result.tubeSpeed) {
      const speed = this.result.tubeSpeed[curTick] || 0;
      this.audio.updateRolling(speed, this.slowActive);
    }
  }

  _captureFailPositions() {
    const r = this.result;
    const end = r.endTick;
    const snapA = [r.track.A[end * 2], r.track.A[end * 2 + 1]];
    this.failSnapshotPos.A = snapA;
    if (r.track.B) {
      this.failSnapshotPos.B = [r.track.B[end * 2], r.track.B[end * 2 + 1]];
    } else {
      this.failSnapshotPos.B = null;
    }
  }

  // 現在の描画用スナップショットを組み立てる
  getSnapshot() {
    const level = this.level;
    const gadgetStates = new Map();
    const stringLights = new Map();

    if (!level) {
      return {
        startGateOpen: 0,
        gadgetStates,
        stringLights,
        balls: [],
        goalT: -1,
        netBounce: null,
        failTextAlpha: 0,
        returnArcs: [],
      };
    }

    const startTubeA = level.tubes.find((t) => t.start === "A");
    const startTubeB = level.tubes.find((t) => t.start === "B") || null;
    const startPosA = startTubeA.pts[0];
    const startPosB = startTubeB ? startTubeB.pts[0] : null;

    // 静止（idle）または未開始
    if (this.mode === "idle" || !this.result) {
      for (const g of level.gadgets) {
        gadgetStates.set(g.id, evalGadgetState(g, -1, 0));
      }
      const balls = [
        { kind: "A", x: startPosA[0], y: startPosA[1], rollRad: 0.35, dirX: 0, dirY: 0, mood: "normal", hidden: false },
      ];
      if (startPosB) {
        balls.push({
          kind: "B",
          x: startPosB[0],
          y: startPosB[1],
          rollRad: 0.35,
          dirX: 0,
          dirY: 0,
          mood: "normal",
          hidden: false,
        });
      }
      return {
        startGateOpen: 0,
        gadgetStates,
        stringLights,
        balls,
        goalT: -1,
        netBounce: null,
        failTextAlpha: 0,
        returnArcs: [],
      };
    }

    // K1: ため（windup）
    if (this.mode === "windup") {
      for (const g of level.gadgets) {
        gadgetStates.set(g.id, evalGadgetState(g, -1, 0));
      }
      let shakeX = 0;
      let startGateOpen = 0;
      if (this.windupElapsed < START_SHAKE_DURATION) {
        const u = this.windupElapsed / START_SHAKE_DURATION;
        shakeX = 3 * Math.sin(u * 4 * Math.PI * 2);
      } else {
        startGateOpen = clamp(
          (this.windupElapsed - START_SHAKE_DURATION) / START_GATE_DURATION,
          0,
          1
        );
      }
      const balls = [
        {
          kind: "A",
          x: startPosA[0] + shakeX,
          y: startPosA[1],
          rollRad: 0.35,
          dirX: 0,
          dirY: 0,
          mood: "normal",
          hidden: false,
        },
      ];
      if (startPosB) {
        balls.push({
          kind: "B",
          x: startPosB[0],
          y: startPosB[1],
          rollRad: 0.35,
          dirX: 0,
          dirY: 0,
          mood: "normal",
          hidden: false,
        });
      }
      return {
        startGateOpen,
        gadgetStates,
        stringLights,
        balls,
        goalT: -1,
        netBounce: null,
        failTextAlpha: 0,
        returnArcs: [],
      };
    }

    // running / goal / clear / fail 共通の時間軸
    // ゴール後の無音区間（0.26〜0.66）は K10 に従い、雲以外のしかけも進めない！
    const extraSim =
      this.mode === "goal" || this.mode === "clear"
        ? Math.min(this.postElapsed, GOAL_SETTLE_TIME)
        : 0;
    const animTime = this.simTime + extraSim;

    // 失敗後の復元割合（1.00〜1.40 秒で 0 -> 1）
    const resetFactor =
      this.mode === "fail" ? clamp((this.postElapsed - 1.0) / 0.4, 0, 1) : 0;

    // スタートの戸（失敗復元時は閉じる）
    const startGateOpen = 1 - resetFactor;

    // しかけの状態
    for (const g of level.gadgets) {
      const stSec = this.gadgetStartSec.get(g.id);
      if (stSec !== undefined && animTime >= stSec) {
        const elapsed = animTime - stSec;
        gadgetStates.set(g.id, evalGadgetState(g, elapsed, resetFactor));
      } else {
        gadgetStates.set(g.id, evalGadgetState(g, -1, 0));
      }
    }

    // ひもの光（失敗したら消す）
    if (this.mode !== "fail") {
      for (const g of level.gadgets) {
        if (g.trigger && g.trigger.on === "after" && g.trigger.string && g.trigger.delay > 0) {
          const prev = level.gadgets.find((h) => h.id === g.trigger.id);
          const prevStart = prev ? this.gadgetStartSec.get(prev.id) : undefined;
          if (prevStart !== undefined) {
            const lightStart = prevStart + gadgetEndOffsetTicks(prev) * PHYS.DT;
            const u = (animTime - lightStart) / g.trigger.delay;
            if (u >= 0 && u <= 1) {
              stringLights.set(g.id, u);
            }
          }
        }
      }
    }

    // 玉の位置計算
    const balls = [];
    const returnArcs = [];
    const makeBallPose = (kind, track, rollAngles, startPos) => {
      if (!track) return null;
      const base = sampleTrack(track, rollAngles, this.simTime, this.result.endTick);
      let x = base.x;
      let y = base.y;
      let rollRad = base.rollRad + 0.35;
      let dirX = base.dirX;
      let dirY = base.dirY;
      let mood = "normal";
      let hidden = false;

      // シーソーの皿に乗っている玉の演出（0〜0.20 で皿中心へ、以後傾きに追従）
      const catchInfo = this.catchEvents.get(kind);
      if (catchInfo && animTime >= catchInfo.sec) {
        const ss = level.gadgets.find((g) => g.id === catchInfo.gadgetId);
        if (ss) {
          const ct = animTime - catchInfo.sec;
          const u = clamp(ct / 0.2, 0, 1);
          const cx = base.x + (ss.cup[0] - base.x) * u;
          const cy = base.y + (ss.cup[1] - base.y) * u;
          const tilt = gadgetStates.get(ss.id)?.tilt ?? 0;
          const [rx, ry] = rotatePoint([cx, cy], [ss.x, ss.y], -tilt);
          x = rx;
          y = ry;
          dirX = 0;
          dirY = 0;
        }
      }

      // ゴール演出（K8: 0〜0.10 中心へ、0.10〜0.26 はずみ 8px -> 3px、0.26 以降完全静止）
      if ((this.mode === "goal" || this.mode === "clear") && kind === level.goalBall) {
        const t = this.postElapsed;
        if (t < 0.1) {
          const u = t / 0.1;
          x = base.x + (level.goal.x - base.x) * u;
          y = base.y + (level.goal.y - base.y) * u;
        } else {
          x = level.goal.x;
          y = level.goal.y - goalBallOffset(t);
        }
        dirX = 0;
        dirY = 0;
      }

      // 失敗演出（spec 6-5）
      if (this.mode === "fail") {
        const t = this.postElapsed;
        const isFailedBall = kind === this.failBallId;
        const reason = this.result.reason;
        const hasMoved = kind === "A" || this.simTime >= this.releaseBSec;

        if (t < 1.4) {
          dirX = 0;
          dirY = 0;
          if (isFailedBall) {
            if (reason === "net") {
              // ネットの上で 2回小さくはずむ（0〜0.20: 10px, 0.20〜0.40: 4px）
              let bounceY = 0;
              if (t < 0.2) {
                const u = t / 0.2;
                bounceY = 10 * 4 * u * (1 - u);
              } else if (t < 0.4) {
                const u = (t - 0.2) / 0.2;
                bounceY = 4 * 4 * u * (1 - u);
              }
              y -= bounceY;
            } else if (reason === "out") {
              hidden = true;
            } else if (reason === "stall") {
              if (t < 0.3) {
                mood = "sad";
              }
            }
          }
        } else if (hasMoved) {
          // 1.40〜2.20: 点線の弧（高さ 120px の放物線）でスタートへ戻る
          const rawFrom =
            catchInfo && animTime >= catchInfo.sec
              ? [x, y]
              : this.failSnapshotPos[kind] || [x, y];
          const from = [clamp(rawFrom[0], 24, 1256), clamp(rawFrom[1], 24, 536)];
          const to = [startPos[0], startPos[1]];
          if (dist(from[0], from[1], to[0], to[1]) > 2) {
            if (t < 2.2) {
              returnArcs.push({ from, to });
            }
            const u = easeInOut(clamp((t - 1.4) / 0.8, 0, 1));
            x = from[0] + (to[0] - from[0]) * u;
            y = from[1] + (to[1] - from[1]) * u - 120 * 4 * u * (1 - u);
            dirX = to[0] - from[0];
            dirY = to[1] - from[1];
            if (t >= 2.2) {
              x = to[0];
              y = to[1];
              dirX = 0;
              dirY = 0;
            }
            hidden = false;
          }
        }
      }

      return { kind, x, y, rollRad, dirX, dirY, mood, hidden };
    };

    balls.push(makeBallPose("A", this.result.track.A, this.rollA, startPosA));
    if (this.result.track.B && startPosB) {
      balls.push(makeBallPose("B", this.result.track.B, this.rollB, startPosB));
    }

    // ネットのたわみ（fail && reason === "net" の 0〜0.40 秒）
    let netBounce = null;
    if (this.mode === "fail" && this.result.reason === "net" && this.postElapsed <= 0.4) {
      const fp = this.failSnapshotPos[this.failBallId] || this.failSnapshotPos.A;
      netBounce = { x: fp[0], t: this.postElapsed };
    }

    // 「おしい！」の不透明度（0.40〜0.60 で出、0.60〜1.80 表示、1.80〜2.10 で消える）
    let failTextAlpha = 0;
    if (this.mode === "fail") {
      const t = this.postElapsed;
      if (t >= 0.4 && t < 0.6) {
        failTextAlpha = (t - 0.4) / 0.2;
      } else if (t >= 0.6 && t < 1.8) {
        failTextAlpha = 1;
      } else if (t >= 1.8 && t < 2.1) {
        failTextAlpha = 1 - (t - 1.8) / 0.3;
      }
    }

    const goalT = this.mode === "goal" || this.mode === "clear" ? this.postElapsed : -1;

    return {
      startGateOpen,
      gadgetStates,
      stringLights,
      balls,
      goalT,
      netBounce,
      failTextAlpha,
      returnArcs,
    };
  }
}
