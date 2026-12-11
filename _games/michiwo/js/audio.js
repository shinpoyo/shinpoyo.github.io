// 効果音と BGM。音声ファイルは使わず、Web Audio でその場で合成する
const N = (n) => 440 * 2 ** ((n - 69) / 12); // MIDI ノート番号 → Hz

export class Sound {
  constructor() {
    this.ctx = null;
    this.on = true;
    this.bgmTimer = null;
    this.bgmWanted = false;
  }

  // ブラウザの決まりで、最初のタップの中で呼ぶ
  unlock() {
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      try {
        this.ctx = new AC();
      } catch {
        this.ctx = null;
        return;
      }
      const c = this.ctx;
      this.master = c.createGain();
      this.master.gain.value = this.on ? 0.9 : 0;
      this.master.connect(c.destination);
      this.sfx = c.createGain();
      this.sfx.gain.value = 0.7;
      this.sfx.connect(this.master);
      this.music = c.createGain();
      this.music.gain.value = 0.2;
      this.music.connect(this.master);
      const len = c.sampleRate;
      this.noiseBuf = c.createBuffer(1, len, c.sampleRate);
      const d = this.noiseBuf.getChannelData(0);
      for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    }
    if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
    if (this.bgmWanted) this.startBgm();
  }

  setOn(v) {
    this.on = v;
    if (this.master) this.master.gain.setTargetAtTime(v ? 0.9 : 0, this.ctx.currentTime, 0.03);
  }

  tone(f0, f1, dur, { type = 'sine', vol = 0.3, at = 0, attack = 0.005, out, vib = 0, vibRate = 6 } = {}) {
    const c = this.ctx;
    const t = c.currentTime + Math.max(0, at);
    const o = c.createOscillator();
    const g = c.createGain();
    o.type = type;
    o.frequency.setValueAtTime(f0, t);
    if (f1 !== f0) o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + dur);
    if (vib) {
      const l = c.createOscillator();
      const lg = c.createGain();
      l.frequency.value = vibRate;
      lg.gain.value = vib;
      l.connect(lg);
      lg.connect(o.frequency);
      l.start(t);
      l.stop(t + dur + 0.05);
    }
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g);
    g.connect(out || this.sfx);
    o.start(t);
    o.stop(t + dur + 0.05);
  }

  noise(dur, { vol = 0.2, at = 0, type = 'bandpass', f = 1500, f1, q = 1, out } = {}) {
    const c = this.ctx;
    const t = c.currentTime + Math.max(0, at);
    const s = c.createBufferSource();
    s.buffer = this.noiseBuf;
    const fl = c.createBiquadFilter();
    fl.type = type;
    fl.frequency.setValueAtTime(f, t);
    if (f1) fl.frequency.exponentialRampToValueAtTime(f1, t + dur);
    fl.Q.value = q;
    const g = c.createGain();
    g.gain.setValueAtTime(vol, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    s.connect(fl);
    fl.connect(g);
    g.connect(out || this.sfx);
    s.start(t, Math.random() * 0.5);
    s.stop(t + dur + 0.05);
  }

  play(name) {
    if (!this.ctx || !this.on || this.ctx.state !== 'running') return;
    switch (name) {
      case 'skip':
        for (const at of [0, 0.45]) this.tone(330, 700, 0.16, { vol: 0.35, at });
        break;
      case 'dance':
        for (let i = 0; i < 4; i++) {
          const at = i * 0.47;
          this.tone(150, 45, 0.16, { vol: 0.55, at });
          this.noise(0.05, { vol: 0.15, at: at + 0.235, type: 'highpass', f: 7000 });
        }
        [43, 43, 46, 48, 43, 50, 48, 46].forEach((n, i) => this.tone(N(n), N(n), 0.2, { type: 'square', vol: 0.09, at: i * 0.235 }));
        break;
      case 'arms':
        for (const n of [60, 64, 67, 72]) this.tone(N(n), N(n), 0.55, { type: 'sawtooth', vol: 0.08, attack: 0.01 });
        this.noise(0.8, { vol: 0.22, type: 'highpass', f: 5000 });
        break;
      case 'sing':
        for (const [n, at, d] of [[76, 0, 0.36], [79, 0.38, 0.36], [81, 0.76, 0.22], [79, 1.0, 0.6]]) this.tone(N(n), N(n), d, { type: 'triangle', vol: 0.28, at, attack: 0.04, vib: 6, vibRate: 5.5 });
        break;
      case 'noise':
        this.tone(560, 170, 0.95, { vol: 0.3, vib: 70, vibRate: 9 });
        this.tone(600, 190, 0.95, { type: 'triangle', vol: 0.12, vib: 50, vibRate: 7 });
        break;
      case 'react':
        this.tone(900, 1300, 0.07, { vol: 0.18 });
        break;
      case 'bad':
        this.tone(140, 95, 0.22, { type: 'square', vol: 0.09 });
        break;
      case 'notice':
        this.tone(700, 1100, 0.06, { vol: 0.2 });
        this.tone(1000, 1500, 0.07, { vol: 0.2, at: 0.08 });
        break;
      case 'freeze':
        this.tone(1800, 1700, 0.25, { type: 'triangle', vol: 0.16 });
        this.tone(2400, 2300, 0.3, { vol: 0.1, at: 0.05 });
        break;
      case 'think':
        this.noise(0.7, { vol: 0.25, type: 'lowpass', f: 160, q: 3 });
        break;
      case 'dodge':
        this.noise(0.25, { vol: 0.22, f: 500, f1: 2600, q: 2 });
        break;
      case 'success':
        [72, 76, 79, 84].forEach((n, i) => this.tone(N(n), N(n), 0.18, { type: 'square', vol: 0.09, at: i * 0.07 }));
        break;
      case 'edge':
        [88, 91, 96].forEach((n, i) => this.tone(N(n), N(n), 0.12, { type: 'triangle', vol: 0.12, at: 0.3 + i * 0.05 }));
        break;
      case 'bump':
        this.tone(160, 50, 0.3, { vol: 0.6 });
        this.noise(0.2, { vol: 0.3, type: 'lowpass', f: 900 });
        this.tone(320, 160, 0.35, { vol: 0.2, at: 0.08, vib: 30, vibRate: 14 });
        break;
      case 'yield':
        for (const [n, at, d] of [[55, 0, 0.28], [54, 0.3, 0.28], [53, 0.6, 0.28], [52, 0.9, 0.75]]) this.tone(N(n), N(n) * (d > 0.5 ? 0.97 : 1), d, { type: 'sawtooth', vol: 0.07, at, attack: 0.03, vib: d > 0.5 ? 4 : 0 });
        break;
      case 'tap':
        this.tone(600, 800, 0.04, { vol: 0.12 });
        break;
      case 'clear':
        [72, 76, 79, 84, 79, 84].forEach((n, i) => this.tone(N(n), N(n), 0.22, { type: 'square', vol: 0.08, at: i * 0.11 }));
        break;
      case 'over':
        [67, 63, 60, 55].forEach((n, i) => this.tone(N(n), N(n), 0.3, { type: 'triangle', vol: 0.18, at: i * 0.18 }));
        break;
    }
  }

  // 歩くテンポの軽い伴奏（C - Am - F - G のくり返し）
  startBgm() {
    this.bgmWanted = true;
    if (!this.ctx || this.bgmTimer) return;
    const c = this.ctx;
    const half = 60 / 112 / 2;
    const chords = [[48, 52, 55], [45, 48, 52], [41, 45, 48], [43, 47, 50]];
    let next = c.currentTime + 0.1;
    let step = 0;
    const tick = () => {
      if (next < c.currentTime - 0.1) next = c.currentTime + 0.05;
      while (next < c.currentTime + 0.25) {
        const at = next - c.currentTime;
        if (this.on && c.state === 'running') {
          const ch = chords[Math.floor(step / 8) % 4];
          const s = step % 8;
          if (s % 2 === 0) {
            const n = ch[0] - 12 + (s === 4 ? 7 : 0);
            this.tone(N(n), N(n), half * 1.6, { type: 'triangle', vol: 0.5, at, out: this.music });
          } else {
            for (const n of ch) this.tone(N(n + 12), N(n + 12), half * 0.5, { type: 'square', vol: 0.05, at, out: this.music });
          }
          this.noise(0.03, { vol: s % 2 ? 0.05 : 0.025, at, type: 'highpass', f: 8000, out: this.music });
        }
        next += half;
        step++;
      }
    };
    this.bgmTimer = setInterval(tick, 50);
    tick();
  }

  stopBgm() {
    this.bgmWanted = false;
    clearInterval(this.bgmTimer);
    this.bgmTimer = null;
  }
}
