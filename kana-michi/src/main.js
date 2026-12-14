// アプリ起動、画面遷移、リサイズ、メインループ、状態管理（spec 2・3・4・6・8）

import { getLevel } from "./levels.js";
import { LETTERS } from "./letters.js";
import { LOGICAL_H, LOGICAL_W, viewportTransform } from "./layout.js";
import { simulate } from "./sim.js";
import { eventsHash } from "./plan.js";
import { SoundEngine } from "./audio.js";
import { initSpeech, speakLetter, stopSpeech } from "./speech.js";
import { loadSave, writeSave } from "./storage.js";
import { PlaybackController } from "./playback.js";
import {
  renderEndingScene,
  renderFlyingOverlay,
  renderPlayScene,
  renderSelectScene,
  renderTitleScene,
} from "./render.js";
import { GameUI } from "./ui.js";

class KanaMichiApp {
  constructor() {
    this.save = loadSave();
    this.audio = new SoundEngine(this.save.sound);
    initSpeech();

    this.stageEl = document.getElementById("stage");
    this.canvas = document.getElementById("game-canvas");
    this.ctx = this.canvas.getContext("2d");
    this.flyCanvas = document.getElementById("fly-canvas");
    this.flyCtx = this.flyCanvas.getContext("2d");

    this.reducedMotionQuery =
      typeof window.matchMedia === "function"
        ? window.matchMedia("(prefers-reduced-motion: reduce)")
        : null;
    this.reducedMotion = Boolean(this.reducedMotionQuery?.matches);
    if (this.reducedMotionQuery && this.reducedMotionQuery.addEventListener) {
      this.reducedMotionQuery.addEventListener("change", (e) => {
        this.reducedMotion = e.matches;
      });
    }

    // 画面・プレイ状態
    this.screen = "title"; // title | select | play | ending
    this.playPhase = "select"; // titleCard | select | run | goal | clear | fail | replay
    this.level = null;
    this.letters = [];
    this.selectedSlot = 0;
    this.failCount = 0;

    // 演出タイマー類
    this.clockSec = 0;
    this.titleCardElapsed = 0;
    this.endingElapsed = 0;
    this.flying = null; // { ch, slotIndex, from, to, elapsed }
    this.slotShake = null; // { indices, elapsed, duration }
    this.bubbleRemaining = 0;

    // デバッグ用保持
    this.lastResult = null;
    this.lastHash = "";
    this.debugView = null;

    this.playback = new PlaybackController(this.audio, {
      onGoal: () => this._handleGoal(),
      onClearReady: () => this._handleClearReady(),
      onFail: () => this._handleFailStart(),
      onFailDone: () => this._handleFailDone(),
    });

    this.ui = new GameUI({
      onStart: () => this._onStart(),
      onBack: () => this._onBack(),
      onToggleSound: () => this._onToggleSound(),
      onSelectLevel: (id) => this.openLevel(id),
      onTapSlot: (idx) => this._onTapSlot(idx),
      onTapTile: (ch) => this._onTapTile(ch),
      onRoll: () => this._onRoll(),
      onReplay: () => this._onReplay(),
      onNext: () => this._onNext(),
      onRestart: () => this._onRestart(),
    });

    this.ui.updateSoundButton(this.save.sound);
    this.ui.updateClearedBadges(this.save.cleared);
    this._goTitle();

    this._setupResize();
    this._setupVisibility();
    this._maybeLoadDebug();

    this.lastFrameTime = performance.now();
    requestAnimationFrame((now) => this._loop(now));
  }

  _setupResize() {
    const apply = () => {
      const vp = viewportTransform(window.innerWidth, window.innerHeight);
      this.stageEl.style.transform = `translate(${vp.x}px, ${vp.y}px) scale(${vp.s})`;
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      const bw = Math.round(LOGICAL_W * dpr);
      const bh = Math.round(LOGICAL_H * dpr);
      if (this.canvas.width !== bw || this.canvas.height !== bh) {
        this.canvas.width = bw;
        this.canvas.height = bh;
        this.flyCanvas.width = bw;
        this.flyCanvas.height = bh;
      }
      this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      this.flyCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    apply();
    window.addEventListener("resize", apply);
  }

  _setupVisibility() {
    document.addEventListener("visibilitychange", () => {
      this.audio.setBackgrounded(document.hidden);
      if (document.hidden) {
        stopSpeech();
      } else {
        this.lastFrameTime = performance.now();
      }
    });
  }

  async _maybeLoadDebug() {
    const params = new URLSearchParams(window.location.search);
    if (params.get("debug") !== "1") return;
    try {
      const mod = await import("./debug.js");
      this.debugView = mod.initDebug(this);
    } catch {
      // 無視
    }
  }

  // ---- 画面遷移 ----

  _goTitle() {
    this.playback.stop();
    stopSpeech();
    this.flying = null;
    this.slotShake = null;
    this.bubbleRemaining = 0;
    this.screen = "title";
    this.ui.setScreen("title");
  }

  _goSelect() {
    this.playback.stop();
    stopSpeech();
    this.flying = null;
    this.slotShake = null;
    this.bubbleRemaining = 0;
    this.failCount = 0;
    this.level = null;
    this.screen = "select";
    this.ui.updateClearedBadges(this.save.cleared);
    this.ui.setScreen("select");
  }

  _goEnding() {
    this.playback.stop();
    stopSpeech();
    this.flying = null;
    this.slotShake = null;
    this.bubbleRemaining = 0;
    this.screen = "ending";
    this.endingElapsed = 0;
    this.ui.setScreen("ending");
  }

  openLevel(id, { skipTitleCard = false } = {}) {
    const lv = getLevel(id);
    if (!lv) return;
    this.playback.reset(lv);
    stopSpeech();
    this.level = lv;
    this.letters = lv.slots.map(() => null);
    this.selectedSlot = 0;
    this.failCount = 0;
    this.flying = null;
    this.slotShake = null;
    this.bubbleRemaining = 0;
    this.lastResult = null;
    this.lastHash = "";

    this.screen = "play";
    this.ui.setScreen("play");
    this.ui.setupLevel(lv);
    this._syncSelectionUI();

    if (skipTitleCard) {
      this.playPhase = "select";
      this.ui.applyPlayPhase("select");
    } else {
      this.playPhase = "titleCard";
      this.titleCardElapsed = 0;
      this.ui.setTitleCardFading(false);
      this.ui.applyPlayPhase("titleCard");
    }
  }

  // ---- ボタン操作 ----

  _onStart() {
    this.audio.ensureContext();
    this._goSelect();
  }

  _onBack() {
    this.audio.ensureContext();
    if (this.screen === "select") {
      this._goTitle();
    } else if (this.screen === "play") {
      this._goSelect();
    }
  }

  _onToggleSound() {
    this.audio.ensureContext();
    this.save.sound = !this.save.sound;
    this.audio.setEnabled(this.save.sound);
    if (!this.save.sound) {
      stopSpeech();
    }
    this.ui.updateSoundButton(this.save.sound);
    writeSave(this.save);
  }

  _onRestart() {
    this.audio.ensureContext();
    this._goSelect();
  }

  _finishFlyingImmediately() {
    if (!this.flying) return;
    const f = this.flying;
    this.flying = null;
    this.letters[f.slotIndex] = f.ch;
    this._advanceSelectedSlot();
    this._syncSelectionUI();
  }

  _advanceSelectedSlot() {
    const emptyIdx = this.letters.findIndex((c) => !c);
    this.selectedSlot = emptyIdx;
  }

  _getPulseHintChar() {
    if (!this.level || this.playPhase !== "select" || this.failCount < 4) {
      return null;
    }
    if (this.selectedSlot >= 0 && this.selectedSlot < this.level.answer.length) {
      return this.level.answer[this.selectedSlot];
    }
    // 全部埋まっているがまだ正解していない場合、答えと異なる最初のわくの正解を脈打たせる
    for (let i = 0; i < this.level.answer.length; i++) {
      if (this.letters[i] !== this.level.answer[i]) {
        return this.level.answer[i];
      }
    }
    return null;
  }

  _syncSelectionUI() {
    if (!this.level) return;
    const allFilled = this.letters.every((c) => Boolean(c));
    this.ui.updateRollReady(allFilled, this.reducedMotion);
    this.ui.updateHintPulse(this._getPulseHintChar());
  }

  _onTapSlot(idx) {
    this.audio.ensureContext();
    if (this.screen !== "play" || this.playPhase !== "select") return;
    this._finishFlyingImmediately();
    this.selectedSlot = idx;
    this._syncSelectionUI();
  }

  _onTapTile(ch) {
    this.audio.ensureContext();
    if (this.screen !== "play" || this.playPhase !== "select" || !this.level) return;
    this._finishFlyingImmediately();

    let target = this.selectedSlot;
    if (target < 0) {
      // 1わく面は埋まっていてもそのまま入れ替えられる（AC-B3）
      if (this.level.slots.length === 1) {
        target = 0;
      } else {
        return;
      }
    }

    this.ui.animateTileTap(ch);
    this.audio.playPo();
    speakLetter(ch, this.save.sound);

    const { from, to } = this.ui.getFlyEndpoints(this.level, ch, target);
    this.flying = {
      ch,
      slotIndex: target,
      from,
      to,
      elapsed: 0,
    };
  }

  _onRoll() {
    this.audio.ensureContext();
    if (this.screen !== "play" || this.playPhase !== "select" || !this.level) return;
    this._finishFlyingImmediately();

    const emptyIndices = [];
    this.letters.forEach((c, i) => {
      if (!c) emptyIndices.push(i);
    });
    if (emptyIndices.length > 0) {
      // 空わくが 2回ぷるっと震え（±6px, 0.3秒）、吹き出し 1.5 秒（spec 4-1 の 5）
      this.slotShake = { indices: emptyIndices, elapsed: 0, duration: 0.3 };
      this.bubbleRemaining = 1.5;
      return;
    }

    this.bubbleRemaining = 0;
    this.slotShake = null;
    this.selectedSlot = -1;
    this.ui.updateHintPulse(null);

    const result = simulate(this.level, this.letters.slice());
    this.lastResult = result;
    this.lastHash = eventsHash(result.events);

    this.playPhase = "run";
    this.ui.applyPlayPhase("run");
    this.playback.start(this.level, result, {
      isReplay: false,
      reducedMotion: this.reducedMotion,
    });
  }

  _onReplay() {
    this.audio.ensureContext();
    if (this.screen !== "play" || this.playPhase !== "clear" || !this.lastResult) return;
    this.playPhase = "replay";
    this.ui.applyPlayPhase("replay");
    this.playback.replay(this.reducedMotion);
  }

  _onNext() {
    this.audio.ensureContext();
    if (this.screen !== "play" || this.playPhase !== "clear" || !this.level) return;
    if (this.level.id < 6) {
      this.openLevel(this.level.id + 1);
    } else {
      this._goEnding();
    }
  }

  // ---- 再生イベントコールバック ----

  _handleGoal() {
    this.playPhase = "goal";
    this.ui.applyPlayPhase("goal");
    if (this.level && !this.save.cleared.includes(this.level.id)) {
      this.save.cleared = [...this.save.cleared, this.level.id].sort((a, b) => a - b);
      writeSave(this.save);
      this.ui.updateClearedBadges(this.save.cleared);
    }
  }

  _handleClearReady() {
    this.playPhase = "clear";
    this.ui.applyPlayPhase("clear");
  }

  _handleFailStart() {
    this.playPhase = "fail";
    this.ui.applyPlayPhase("fail");
  }

  _handleFailDone() {
    this.failCount += 1;
    this.playPhase = "select";
    this.ui.applyPlayPhase("select");
    this._advanceSelectedSlot();
    this._syncSelectionUI();
  }

  // ---- デバッグ用 API（?debug=1 のみ） ----

  debugOpenLevel(n) {
    this.openLevel(Number(n), { skipTitleCard: true });
  }

  debugPutLetters(arr) {
    if (!this.level || !Array.isArray(arr)) return;
    this._finishFlyingImmediately();
    this.letters = this.level.slots.map((_, i) => {
      const ch = arr[i];
      return ch && LETTERS[ch] ? ch : null;
    });
    this._advanceSelectedSlot();
    this._syncSelectionUI();
  }

  debugRoll() {
    this._onRoll();
    return this.getDebugState();
  }

  getDebugState() {
    return {
      levelId: this.level ? this.level.id : null,
      letters: this.letters.slice(),
      result: this.lastResult ? this.lastResult.result : null,
      endTick: this.lastResult ? this.lastResult.endTick : null,
      hash: this.lastHash,
      timeSec: this.playback.getPlaybackSeconds(),
    };
  }

  // ---- メインフレームループ ----

  _loop(now) {
    const rawDt = (now - this.lastFrameTime) / 1000;
    this.lastFrameTime = now;
    const dt = Math.min(Math.max(0, rawDt), 0.05);
    this.clockSec += dt;

    this._update(dt);
    this._render();

    if (this.debugView) {
      this.debugView.update(this.getDebugState());
    }

    requestAnimationFrame((t) => this._loop(t));
  }

  _update(dt) {
    if (this.screen === "ending") {
      this.endingElapsed += dt;
      return;
    }
    if (this.screen !== "play") return;

    // 題カード（1.2 秒表示 + 0.3 秒フェードアウト）
    if (this.playPhase === "titleCard") {
      this.titleCardElapsed += dt;
      if (this.titleCardElapsed >= 1.2) {
        this.ui.setTitleCardFading(true);
      }
      if (this.titleCardElapsed >= 1.5) {
        this.playPhase = "select";
        this.ui.applyPlayPhase("select");
        this._syncSelectionUI();
      }
      return;
    }

    // 飛んでいく字（0.25 秒）
    if (this.flying) {
      this.flying.elapsed += dt;
      if (this.flying.elapsed >= 0.25) {
        const f = this.flying;
        this.flying = null;
        this.letters[f.slotIndex] = f.ch;
        this.audio.playSupo();
        this._advanceSelectedSlot();
        this._syncSelectionUI();
      }
    }

    // 空わくの揺れ（0.30 秒、±6px を 2往復）
    if (this.slotShake) {
      this.slotShake.elapsed += dt;
      if (this.slotShake.elapsed >= this.slotShake.duration) {
        this.slotShake = null;
      }
    }

    // 吹き出し（1.50 秒）
    if (this.bubbleRemaining > 0) {
      this.bubbleRemaining = Math.max(0, this.bubbleRemaining - dt);
    }

    // 走行・ゴール・失敗の再生更新
    this.playback.update(dt, this.reducedMotion);
  }

  _render() {
    if (this.screen === "title") {
      renderTitleScene(this.ctx, this.clockSec, this.reducedMotion);
      renderFlyingOverlay(this.flyCtx, null);
      return;
    }
    if (this.screen === "select") {
      renderSelectScene(this.ctx, this.clockSec, this.reducedMotion);
      renderFlyingOverlay(this.flyCtx, null);
      return;
    }
    if (this.screen === "ending") {
      renderEndingScene(this.ctx, this.clockSec, this.endingElapsed, this.reducedMotion);
      renderFlyingOverlay(this.flyCtx, null);
      return;
    }

    // あそぶ画面
    const showCourse = this.playPhase !== "titleCard";
    const isRunning = this.playPhase !== "select" && this.playPhase !== "titleCard";
    const showHint =
      this.level !== null &&
      (this.level.hint === "always" || this.failCount >= 2);

    let shakeInfo = null;
    if (this.slotShake) {
      const u = this.slotShake.elapsed / this.slotShake.duration;
      shakeInfo = {
        indices: this.slotShake.indices,
        offsetX: 6 * Math.sin(u * 2 * Math.PI * 2),
      };
    }

    const bubbleAlpha =
      this.bubbleRemaining <= 0
        ? 0
        : this.bubbleRemaining < 0.2
          ? this.bubbleRemaining / 0.2
          : 1;

    renderPlayScene(this.ctx, {
      level: this.level,
      letters: this.letters,
      selectedSlot: this.selectedSlot,
      showCourse,
      showHint,
      isRunning,
      clockSec: this.clockSec,
      reducedMotion: this.reducedMotion,
      slotShake: shakeInfo,
      bubbleAlpha,
      playSnapshot: this.playback.getSnapshot(),
    });

    renderFlyingOverlay(this.flyCtx, this.flying);
  }
}

new KanaMichiApp();
