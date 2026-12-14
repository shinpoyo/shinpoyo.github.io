// Web Audio 合成効果音（spec 6-2・6-4・6-5・6-6）
// 外部音声ファイルなし。乱数は 32bit LCG (seed = 12345)。

const MASTER_VOLUME = 0.8;

// 決まった乱数（32bit LCG, seed = 12345）
function createLcg(seed = 12345) {
  let s = seed >>> 0;
  return () => {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
    return (s / 0x100000000) * 2 - 1;
  };
}

export class SoundEngine {
  constructor(initialEnabled = true) {
    this.enabled = Boolean(initialEnabled);
    this.ctx = null;
    this.master = null;
    this.noiseBuffer = null;
    this.rollNoiseBuffer = null;
    this.rollSource = null;
    this.rollFilter = null;
    this.rollGain = null;
    this.rollFadingOut = false;
    this.activeNodes = new Set();
    this.maxPolyphony = 24;
  }

  ensureContext() {
    if (typeof window === "undefined") return null;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;

    if (!this.ctx) {
      this.ctx = new AudioCtx();
      this.master = this.ctx.createGain();
      this.master.gain.value = this.enabled ? MASTER_VOLUME : 0;
      this.master.connect(this.ctx.destination);
      this._buildNoiseBuffers();
    }
    if (this.ctx.state === "suspended") {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  _buildNoiseBuffers() {
    const sr = this.ctx.sampleRate;
    const rng1 = createLcg(12345);
    const rollLen = Math.floor(sr * 2);
    const rollBuf = this.ctx.createBuffer(1, rollLen, sr);
    const rollData = rollBuf.getChannelData(0);
    for (let i = 0; i < rollLen; i++) {
      rollData[i] = rng1();
    }
    this.rollNoiseBuffer = rollBuf;

    const rng2 = createLcg(12345);
    const sfxLen = Math.floor(sr * 0.5);
    const sfxBuf = this.ctx.createBuffer(1, sfxLen, sr);
    const sfxData = sfxBuf.getChannelData(0);
    for (let i = 0; i < sfxLen; i++) {
      sfxData[i] = rng2();
    }
    this.noiseBuffer = sfxBuf;
  }

  setEnabled(flag) {
    this.enabled = Boolean(flag);
    if (!this.enabled) {
      this.stopRolling(true);
    }
    if (this.master && this.ctx) {
      const now = this.ctx.currentTime;
      const target = this.enabled ? MASTER_VOLUME : 0;
      this.master.gain.cancelScheduledValues(now);
      this.master.gain.setValueAtTime(target, now);
      this.master.gain.value = target;
    }
  }

  setBackgrounded(hidden) {
    if (!this.ctx) return;
    if (hidden) {
      this.stopRolling(true);
      if (this.ctx.state === "running") {
        this.ctx.suspend().catch(() => {});
      }
    } else if (this.enabled && this.ctx.state === "suspended") {
      this.ctx.resume().catch(() => {});
    }
  }

  _trackNode(node, extraNodes = []) {
    if (this.activeNodes.size >= this.maxPolyphony) {
      const oldest = this.activeNodes.values().next().value;
      if (oldest) {
        this.activeNodes.delete(oldest);
        try {
          oldest.stop();
        } catch {
          // 無視
        }
      }
    }
    this.activeNodes.add(node);
    node.onended = () => {
      this.activeNodes.delete(node);
      try {
        node.disconnect();
      } catch {
        // 無視
      }
      for (const n of extraNodes) {
        try {
          n.disconnect();
        } catch {
          // 無視
        }
      }
    };
  }

  stopAll() {
    this.stopRolling(true);
    for (const node of Array.from(this.activeNodes)) {
      try {
        node.stop();
      } catch {
        // すでに停止済み
      }
      this.activeNodes.delete(node);
    }
  }

  // 転がり音の連続更新（spec 6-6・K9）
  updateRolling(speed, slowActive = false) {
    if (!this.ctx || !this.master || !this.rollNoiseBuffer) return;
    if (!this.enabled) {
      this.stopRolling(true);
      return;
    }
    const now = this.ctx.currentTime;
    if (speed <= 0.5) {
      this.stopRolling(false);
      return;
    }

    this.rollFadingOut = false;
    if (!this.rollSource) {
      const src = this.ctx.createBufferSource();
      src.buffer = this.rollNoiseBuffer;
      src.loop = true;

      const filter = this.ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.Q.value = 0.8;

      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(0.0001, now);

      src.connect(filter);
      filter.connect(gain);
      gain.connect(this.master);
      src.start(now);

      this.rollSource = src;
      this.rollFilter = filter;
      this.rollGain = gain;
    }

    const baseFreq = 300 + speed * 0.8;
    const freq = slowActive ? baseFreq * 0.85 : baseFreq;
    const vol = 0.03 + 0.09 * Math.min(1, speed / 760);

    this.rollSource.playbackRate.setTargetAtTime(slowActive ? 0.85 : 1.0, now, 0.015);
    this.rollFilter.frequency.setTargetAtTime(freq, now, 0.015);
    this.rollGain.gain.cancelScheduledValues(now);
    this.rollGain.gain.setTargetAtTime(vol, now, 0.015);
  }

  stopRolling(immediate = false) {
    if (!this.rollGain || !this.ctx) return;
    const now = this.ctx.currentTime;
    if (immediate) {
      this.rollFadingOut = false;
      this.rollGain.gain.cancelScheduledValues(now);
      this.rollGain.gain.setValueAtTime(0, now);
      if (this.rollSource) {
        try {
          this.rollSource.stop();
        } catch {
          // 無視
        }
        try {
          this.rollSource.disconnect();
          this.rollFilter.disconnect();
          this.rollGain.disconnect();
        } catch {
          // 無視
        }
        this.rollSource = null;
        this.rollFilter = null;
        this.rollGain = null;
      }
    } else if (!this.rollFadingOut) {
      // 空中では 0.05 秒で 0 へ（1回だけスケジュールして毎フレーム再始動しない）
      this.rollFadingOut = true;
      this.rollGain.gain.cancelScheduledValues(now);
      this.rollGain.gain.setValueAtTime(this.rollGain.gain.value, now);
      this.rollGain.gain.linearRampToValueAtTime(0, now + 0.05);
    }
  }

  _playTone({
    type = "sine",
    freqStart,
    freqEnd = freqStart,
    freqDur = 0.1,
    duration = 0.1,
    volume = 0.15,
    attack = 0.005,
    expDecay = true,
    delay = 0,
  }) {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const t0 = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freqStart, t0);
    if (freqEnd !== freqStart) {
      osc.frequency.linearRampToValueAtTime(freqEnd, t0 + freqDur);
    }

    gain.gain.setValueAtTime(0.0001, t0);
    gain.gain.linearRampToValueAtTime(volume, t0 + attack);
    if (expDecay) {
      gain.gain.exponentialRampToValueAtTime(0.0001, t0 + duration);
    } else {
      gain.gain.linearRampToValueAtTime(0.0001, t0 + duration);
    }

    osc.connect(gain);
    gain.connect(this.master);
    this._trackNode(osc, [gain]);
    osc.start(t0);
    osc.stop(t0 + duration + 0.02);
  }

  _playNoiseBurst({ duration, bandFreq, q = 2, volume = 0.15, delay = 0 }) {
    const ctx = this.ensureContext();
    if (!ctx || !this.noiseBuffer) return;
    const t0 = ctx.currentTime + delay;
    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuffer;

    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(bandFreq, t0);
    filter.Q.setValueAtTime(q, t0);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, t0);
    gain.gain.linearRampToValueAtTime(volume, t0 + 0.003);
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + duration);

    src.connect(filter);
    filter.connect(gain);
    gain.connect(this.master);
    this._trackNode(src, [filter, gain]);
    src.start(t0);
    src.stop(t0 + duration + 0.01);
  }

  // ---- spec 6-6 個別効果音 ----

  // ぽ: 字タイルを押した（sine 880Hz, 0.06秒, 0.15, 指数減衰）
  playPo() {
    this._playTone({ type: "sine", freqStart: 880, duration: 0.06, volume: 0.15 });
  }

  // すぽっ: 字がわくに入った（sine 400->800Hz 0.10秒, 0.15）
  playSupo() {
    this._playTone({
      type: "sine",
      freqStart: 400,
      freqEnd: 800,
      freqDur: 0.1,
      duration: 0.12,
      volume: 0.15,
    });
  }

  // かちゃ: スタート・ゲートの開き（ノイズ 0.02秒×2回, 0.04秒あけて, BP 3000Hz Q2, 0.2）
  playKacha() {
    this._playNoiseBurst({ duration: 0.02, bandFreq: 3000, q: 2, volume: 0.2, delay: 0 });
    this._playNoiseBurst({ duration: 0.02, bandFreq: 3000, q: 2, volume: 0.2, delay: 0.06 });
  }

  // ぽわん: letterIn（sine 523->659Hz 0.12秒, 0.18, 0.25秒で減衰）
  playPowan() {
    this._playTone({
      type: "sine",
      freqStart: 523,
      freqEnd: 659,
      freqDur: 0.12,
      duration: 0.25,
      volume: 0.18,
    });
  }

  // こと: capture（triangle 330Hz 0.05秒, 0.12）※ゴール2回目バウンド時は volumeScale=0.5
  playKoto(volumeScale = 1) {
    this._playTone({
      type: "triangle",
      freqStart: 330,
      duration: 0.05,
      volume: 0.12 * volumeScale,
    });
  }

  // しゅっ: 「し」から上向き飛び出し（ノイズ 0.15s BP 1200Hz + sine 400->900Hz 0.20s, 0.15）
  playShu() {
    this._playNoiseBurst({ duration: 0.15, bandFreq: 1200, q: 1.4, volume: 0.15 });
    this._playTone({
      type: "sine",
      freqStart: 400,
      freqEnd: 900,
      freqDur: 0.2,
      duration: 0.2,
      volume: 0.15,
    });
  }

  // つながり音（spec 6-2: sine 基音 0.16 + 2倍音 0.05, 立ち上がり 0.005s, 指数減衰 0.35s）
  playChain(freq) {
    this._playTone({
      type: "sine",
      freqStart: freq,
      duration: 0.35,
      volume: 0.16,
      attack: 0.005,
    });
    this._playTone({
      type: "sine",
      freqStart: freq * 2,
      duration: 0.35,
      volume: 0.05,
      attack: 0.005,
    });
  }

  // ふぃーん: かざぐるま（sine 600->1200Hz 0.6秒, 0.06）
  playFiiin() {
    this._playTone({
      type: "sine",
      freqStart: 600,
      freqEnd: 1200,
      freqDur: 0.6,
      duration: 0.6,
      volume: 0.06,
    });
  }

  // すず: sine 3つ重ね f, 2.76f, 5.40f, 音量 0.25, 0.12, 0.06, 1.2秒指数減衰
  playBell(freq) {
    this._playTone({ type: "sine", freqStart: freq, duration: 1.2, volume: 0.25, attack: 0.003 });
    this._playTone({
      type: "sine",
      freqStart: freq * 2.76,
      duration: 1.2,
      volume: 0.12,
      attack: 0.003,
    });
    this._playTone({
      type: "sine",
      freqStart: freq * 5.4,
      duration: 1.2,
      volume: 0.06,
      attack: 0.003,
    });
  }

  // かっ: ドミノ1枚（ノイズ 0.025秒, BP 2500 + 200*i, 0.15）
  playKa(freq = 2500) {
    this._playNoiseBurst({ duration: 0.025, bandFreq: freq, q: 2.5, volume: 0.15 });
  }

  // ぎっ・とん: シーソー（0.20s: square 180Hz 0.06s / 0.50s: triangle 220Hz 0.08s, 0.12）
  playSeesawCreak() {
    this._playTone({ type: "square", freqStart: 180, duration: 0.06, volume: 0.12 });
  }

  playSeesawThud() {
    this._playTone({ type: "triangle", freqStart: 220, duration: 0.08, volume: 0.12 });
  }

  // ことん: goalIn（triangle 660Hz 0.06s -> 440Hz 0.08s, 0.2）
  playKoton() {
    this._playTone({ type: "triangle", freqStart: 660, duration: 0.06, volume: 0.2, delay: 0 });
    this._playTone({ type: "triangle", freqStart: 440, duration: 0.08, volume: 0.2, delay: 0.06 });
  }

  // 開花の和音（spec 6-4・6-6: 0.66から 0.08秒ずつ C5 E5 G5 C6、1.30まで伸ばし 0.30秒で消す）
  playBloomChord() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const notes = [523.25, 659.25, 783.99, 1046.5];
    const now = ctx.currentTime;
    const releaseStart = 1.3 - 0.66; // 0.64s after chord trigger
    const releaseEnd = releaseStart + 0.3;

    notes.forEach((freq, i) => {
      const start = now + i * 0.08;
      const layers = [
        { type: "sine", vol: 0.1 },
        { type: "triangle", vol: 0.04 },
      ];
      for (const l of layers) {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = l.type;
        osc.frequency.setValueAtTime(freq, start);
        gain.gain.setValueAtTime(0.0001, start);
        gain.gain.linearRampToValueAtTime(l.vol, start + 0.015);
        gain.gain.setValueAtTime(l.vol, now + releaseStart);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + releaseEnd);
        osc.connect(gain);
        gain.connect(this.master);
        this._trackNode(osc, [gain]);
        osc.start(start);
        osc.stop(now + releaseEnd + 0.02);
      }
    });
  }

  // ぽよん: 失敗（sine 300->200Hz 0.30秒, 0.15）
  playPoyon() {
    this._playTone({
      type: "sine",
      freqStart: 300,
      freqEnd: 200,
      freqDur: 0.3,
      duration: 0.3,
      volume: 0.15,
    });
  }

  // ひゅるん: 玉が戻る（sine 400->800Hz 0.8秒, 0.06）
  playHyurun() {
    this._playTone({
      type: "sine",
      freqStart: 400,
      freqEnd: 800,
      freqDur: 0.8,
      duration: 0.8,
      volume: 0.06,
    });
  }

  // soundPlan の 1 エントリを再生する（K7: playback.js から呼ぶ）
  playPlanItem(item) {
    switch (item.kind) {
      case "powan":
        this.playPowan();
        break;
      case "koto":
        this.playKoto(1);
        break;
      case "shu":
        this.playShu();
        break;
      case "chain":
        this.playChain(item.freq);
        break;
      case "fiiin":
        this.playFiiin();
        break;
      case "bell":
        this.playBell(item.freq);
        break;
      case "ka":
        this.playKa(item.freq);
        break;
      case "seesawCreak":
        this.playSeesawCreak();
        break;
      case "seesawThud":
        this.playSeesawThud();
        break;
      case "kacha":
        this.playKacha();
        break;
      case "koton":
        this.playKoton();
        break;
      case "poyon":
        this.playPoyon();
        break;
      default:
        break;
    }
  }
}
