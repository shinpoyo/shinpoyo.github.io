// ゲームの進行・入力・画面の切りかえ。駆け引きの中身は logic.js、絵は render.js、音は audio.js
import { WORLD, ACTIONS, TYPES, LINES, FAIL_TEXT, FIRST_ORDER } from './data.js';
import { Encounter, Run } from './logic.js';
import { Scene, drawPortrait } from './render.js';
import { Sound } from './audio.js';

const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];
const pick = (a) => a[Math.floor(Math.random() * a.length)];
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');

// 保存（使えない環境では何もしない）
const store = {
  get(k, d) {
    try {
      const v = localStorage.getItem('michiwo.' + k);
      return v == null ? d : JSON.parse(v);
    } catch {
      return d;
    }
  },
  set(k, v) {
    try {
      localStorage.setItem('michiwo.' + k, JSON.stringify(v));
    } catch {}
  },
};

// 行動ボタンの絵（48×48、線は currentColor）
const HEAD = (x, y) => `<circle cx="${x}" cy="${y}" r="5" fill="currentColor" stroke="none"/>`;
const DOT = (x, y, r = 3) => `<circle cx="${x}" cy="${y}" r="${r}" fill="currentColor" stroke="none"/>`;
const ICONS = {
  skip: HEAD(27, 8) + '<path d="M26 15 22 28M25 18l9-5M25 18l-10 5M22 28l8 3-2 8M22 28l-5 12M4 31h7M3 38h7"/>',
  dance: HEAD(21, 9) + '<path d="M21 16l3 13M22 19l12-10M22 19l-11 7M24 29l-7 7 3 8M24 29l7 14M40 20v9M35.5 24.5h9"/>',
  arms: HEAD(24, 9) + '<path d="M24 16v14M7 20h34M24 30l-6 13M24 30l6 13M8 14l-5 6 5 6M40 14l5 6-5 6"/>',
  sing: HEAD(15, 11) + DOT(22, 12) + '<path d="M15 18v13M15 21l7 3-1-9M15 21l-7 6M15 31l-5 12M15 31l5 12M35 26V11l9-2v15"/>' + DOT(32.5, 26) + DOT(41.5, 24),
  noise: HEAD(12, 12) + '<path d="M12 19v13M12 23l6 4M12 23l-6 5M12 32l-5 12M12 32l5 12M22 9q4 5 0 10M28 5q7 9 0 18M34 2q10 12 0 24"/>',
};
const HEART = (cls) => `<svg viewBox="0 0 24 24" class="${cls}" aria-hidden="true"><path d="M12 20.5s-7.2-4.4-9.2-8.8C1.3 8.4 3.2 4.6 6.7 4.6c2.1 0 3.5 1.1 5.3 3.1 1.8-2 3.2-3.1 5.3-3.1 3.5 0 5.4 3.8 3.9 7.1-2 4.4-9.2 8.8-9.2 8.8z"/></svg>`;

// 行動への反応の顔（性格 × 効き方）
const REACT_EXPR = {
  timid: { match: 'scared', strong: 'scared', ok: 'scared', weak: 'sweat', bad: 'scared' },
  tough: { match: 'annoyed', strong: 'annoyed', ok: 'annoyed', weak: 'annoyed', bad: 'angry' },
  music: { match: 'happy', strong: 'happy', ok: 'happy', weak: 'neutral', bad: 'neutral' },
  hurry: { match: 'surprised', strong: 'surprised', ok: 'annoyed', weak: 'annoyed', bad: 'annoyed' },
  phone: { match: 'surprised', strong: 'surprised', ok: 'surprised', weak: 'neutral', bad: 'neutral' },
  dancer: { match: 'happy', strong: 'happy', ok: 'happy', weak: 'neutral', bad: 'neutral' },
  mimic: { match: 'surprised', strong: 'surprised', ok: 'neutral', weak: 'neutral', bad: 'neutral', copied: 'smug' },
};
const POP = { match: ['効いてる！', '#ff8a2a'], strong: ['効いてる！', '#ff8a2a'], weak: ['いまいち…', '#6f7a8a'], bad: ['逆効果！', '#d8262f'], copied: ['マネされた', '#6f7a8a'] };
const BASE_EXPR = { timid: 'down', tough: 'neutral', music: 'sing', hurry: 'focus', phone: 'phone', dancer: 'happy', mimic: 'neutral' };
const FAIL_SHORT = { bump: 'ぶつかった', brush: '肩が当たった', yield: '譲ってしまった' };

// タイトルの裏で流す自動デモの作戦（[行動, この距離まで来たら]）
const DEMO = { timid: [['skip', 4.3]], tough: [], music: [['sing', 5.6]], hurry: [['arms', 5.6]], phone: [['noise', 7.5], ['dance', 4.6]], dancer: [['dance', 5.5]], mimic: [['skip', 11], ['noise', 9], ['dance', 6]] };

const stage = $('#stage');
const hud = $('#hud');
const card = $('#card');
const face = $('#face');
const toastEl = $('#toast');
const coachEl = $('#coach');
const actionsEl = $('#actions');
const scoreEl = $('#score');
const distEl = $('#cDist');
const SCREENS = ['title', 'howto', 'practice', 'pause', 'result'];

const settings = Object.assign({ sound: true, gauge: true }, store.get('settings', {}));
let best = Number(store.get('best', 0)) || 0;

const scene = new Scene($('#cv'));
const sound = new Sound();
sound.setOn(settings.sound);

const G = {
  mode: 'demo', // demo: タイトル裏 / play: 勝負中・練習中 / over: 結果
  paused: false,
  run: null,
  enc: null,
  gap: 1.2,
  z: 0,
  gauge: settings.gauge,
  safeTop: 0,
  slow: 0,
  bot: null,
  later: [],
  toastT: 0,
  cardT: 0,
  lastDemo: null,
  back: 'title',
};
const ui = { dist: '', expr: '', shown: 0, lives: -1, prog: '', coach: null, btn: [] };
let coached = false;

// ---------- 進行 ----------
function later(t, e, fn) {
  G.later.push({ t, e, fn });
}

function tick(h) {
  if (G.later.length) {
    const due = [];
    G.later = G.later.filter((l) => ((l.t -= h) > 0 ? true : (due.push(l), false)));
    for (const l of due) if (!l.e || l.e === G.enc) l.fn();
  }
  const e = G.enc;
  if (!e) {
    G.z += WORLD.playerSpeed * h;
    if (G.mode === 'over') return;
    G.gap -= h;
    if (G.gap <= 0) spawn();
    return;
  }
  if (G.mode === 'demo') botStep(e);
  e.step(h);
  G.z += e.playerV * h;
  if (e.events.length) {
    const evs = e.events.splice(0);
    for (const ev of evs) onEvent(ev, e);
  }
  if (e.done && G.enc === e) {
    G.enc = null;
    G.gap = G.mode === 'demo' ? 1.2 : 0.5;
  }
}

function spawn() {
  scene.clearNpc();
  if (G.mode === 'play') {
    if (G.run.over) return;
    G.enc = G.run.spawn();
    showCard(G.enc);
  } else {
    const all = Object.keys(TYPES);
    let t;
    do t = pick(all);
    while (t === G.lastDemo);
    G.lastDemo = t;
    G.enc = new Encounter(t);
    // たまにわざと失敗して見せる
    const plan = Math.random() < 0.25 ? (t === 'tough' ? [['dance', 7]] : []) : DEMO[t];
    G.bot = plan.map(([id, d]) => ({ id, d }));
  }
}

function botStep(e) {
  const b = G.bot;
  if (b && b.length && e.canAct() && e.d <= b[0].d) e.doAction(b.shift().id);
}

function onEvent(ev, e) {
  const L = LINES[e.type];
  const play = G.mode === 'play';
  const sfx = (n) => play && sound.play(n);
  switch (ev.type) {
    case 'act':
      sfx(ev.id);
      break;
    case 'react': {
      scene.say(pick(ev.kind === 'copied' ? L.copied : L.react[ev.id]), e.type === 'mimic' ? 'think' : 'say');
      scene.setExpr(REACT_EXPR[e.type][ev.kind] || 'surprised', 1.3);
      const p = POP[ev.kind];
      if (p) scene.popText(p[0], p[1]);
      sfx(ev.kind === 'bad' ? 'bad' : 'react');
      break;
    }
    case 'notice':
      scene.say(pick(L.notice[ev.id]));
      scene.setExpr('surprised', 1.2);
      scene.popText('気づいた！', '#2f8fe0');
      sfx('notice');
      break;
    case 'ignored':
      scene.say(pick(L.ignored), 'think', 1.4);
      scene.popText('見てない', '#6f7a8a');
      break;
    case 'unnotice':
      scene.say(pick(L.unnotice), 'think', 1.4);
      break;
    case 'copy':
      if (L.copy && e.type !== 'mimic') scene.say(pick(L.copy), 'say', 1.2);
      break;
    case 'hype':
      later(0.5, e, () => scene.say(pick(L.hype), 'say', 1.5));
      scene.popText('アガってる！', '#ff8a2a');
      break;
    case 'provoke':
      scene.setExpr('angry', 1.8);
      break;
    case 'freeze':
      later(0.4, e, () => scene.say(pick(L.freeze), 'think', 1.0));
      sfx('freeze');
      break;
    case 'think':
      scene.say(pick(L['think' + ev.level]), 'think', 1.7);
      sfx('think');
      break;
    case 'dodge':
      scene.say(pick(L.dodge), 'say', 1.4);
      sfx('dodge');
      if (play && e.d < WORLD.edgeD && !reduceMotion.matches) G.slow = 0.6;
      break;
    case 'success':
    case 'fail':
      onResult(e, ev.type === 'success');
      break;
  }
}

function onResult(e, ok) {
  const L = LINES[e.type];
  const play = G.mode === 'play';
  hideCard();
  if (ok) {
    scene.burst('player', 16);
    later(0.8, e, () => scene.say(pick(L.pass), 'think', 1.6));
    if (play) {
      const edge = e.bonuses.some((b) => b.id === 'edge');
      sound.play('success');
      if (edge) sound.play('edge');
      const rows = e.bonuses.map((b) => `<li><span>${b.id === 'base' ? '道を譲らせた' : b.id === 'match' ? `相性：${b.label}` : b.label}</span><b>+${b.pts}</b></li>`).join('');
      showToast(`<p class="head">${edge ? 'ギリギリ成功！' : '成功！'}</p><ul>${rows}</ul><p class="total">+${e.points}</p>`, 'ok', 2.3);
    }
  } else {
    scene.say(pick(L[e.failType]), 'say', 1.7);
    if (e.failType !== 'yield') {
      scene.stars();
      if (!play || reduceMotion.matches) scene.shake = 0;
      else navigator.vibrate?.(60);
    }
    if (play) {
      sound.play(e.failType === 'yield' ? 'yield' : 'bump');
      showToast(`<p class="head">${FAIL_TEXT[e.failType]}</p>${G.run.practice ? '' : '<p class="sub">プライド −1</p>'}`, 'fail', 2.1);
    }
  }
  if (play) {
    const run = G.run;
    run.record(e);
    updateHud();
    if (run.over) later(2.0, null, () => G.run === run && finishRun());
  }
}

// ---------- 画面 ----------
function showScreen(id) {
  for (const s of SCREENS) $('#' + s).hidden = s !== id;
}
function hideScreens() {
  for (const s of SCREENS) $('#' + s).hidden = true;
}

function startRun(practice = null) {
  sound.unlock();
  enterPlay(new Run({ practice }));
  sound.startBgm();
}

function enterPlay(run) {
  hideScreens();
  G.mode = 'play';
  G.paused = false;
  G.run = run;
  G.enc = null;
  G.gap = 0.9;
  G.later = [];
  G.slow = 0;
  scene.clearNpc();
  hideCard();
  hideToast();
  hud.hidden = false;
  actionsEl.hidden = false;
  $('#changeBtn').hidden = !run.practice;
  ui.shown = run.score;
  ui.lives = -1;
  scoreEl.textContent = run.score.toLocaleString();
  updateHud();
  measure();
}

function finishRun() {
  if (G.mode !== 'play') return;
  const r = G.run;
  G.mode = 'over';
  G.paused = false;
  const newBest = r.score > best;
  if (newBest) {
    best = r.score;
    store.set('best', best);
  }
  $('#rTitle').textContent = r.rank().title;
  $('#rScore').textContent = r.score.toLocaleString();
  $('#rSub').textContent = r.lives > 0 ? `${r.count}人中 ${r.wins}人に道を譲らせた` : `${r.index}人目でプライドが尽きた…`;
  $('#rBest').textContent = newBest && r.score > 0 ? 'ベスト更新！' : best > 0 ? `ベスト ${best.toLocaleString()}点` : '';
  $('#rList').innerHTML = r.history
    .map((h, i) => {
      const ok = h.result === 'success';
      const what = ok ? h.bonuses.filter((b) => b !== '成功').join('・') || '成功' : FAIL_SHORT[h.failType];
      return `<li class="${ok ? 'ok' : 'ng'}"><span class="n">${i + 1}</span><span>${TYPES[h.type].name}<span class="what">${what}</span></span><b>${ok ? '+' + h.points : '×'}</b></li>`;
    })
    .join('');
  hud.hidden = true;
  actionsEl.hidden = true;
  hideCard();
  hideToast();
  showScreen('result');
  sound.stopBgm();
  sound.play(r.lives > 0 ? 'clear' : 'over');
}

function toTitle() {
  G.mode = 'demo';
  G.paused = false;
  G.run = null;
  G.enc = null;
  G.gap = 1.0;
  G.later = [];
  G.slow = 0;
  scene.clearNpc();
  hideCard();
  hideToast();
  hud.hidden = true;
  actionsEl.hidden = true;
  sound.stopBgm();
  renderBest();
  showScreen('title');
}

function pause() {
  if (G.mode !== 'play' || G.paused) return;
  G.paused = true;
  showScreen('pause');
  sound.stopBgm();
}

function resume() {
  if (G.mode !== 'play' || !G.paused) return;
  sound.unlock();
  G.paused = false;
  hideScreens();
  sound.startBgm();
}

function openPractice(back) {
  G.back = back;
  showScreen('practice');
  for (const c of $$('#typeList canvas')) drawPortrait(c, c.dataset.type, BASE_EXPR[c.dataset.type]);
}

// ---------- HUD・カード・小窓 ----------
function updateHud() {
  const r = G.run;
  if (!r) return;
  const pr = $('#pride');
  pr.hidden = !!r.practice;
  if (!r.practice && ui.lives !== r.lives) {
    const lost = ui.lives > r.lives ? r.lives : -1;
    pr.innerHTML = Array.from({ length: r.maxLives }, (_, i) => HEART(i < r.lives ? 'on' : i === lost ? 'off lost' : 'off')).join('');
    pr.setAttribute('aria-label', `プライド のこり ${r.lives}`);
    ui.lives = r.lives;
  }
  const prog = r.practice ? `練習 ${r.wins}勝 ${r.index - r.wins}敗` : `のこり ${Math.max(0, r.count - r.index)}人`;
  if (prog !== ui.prog) {
    $('#prog').textContent = prog;
    ui.prog = prog;
  }
}

function showCard(e) {
  const T = e.T;
  $('#cName').textContent = T.name;
  $('#cTrait').textContent = T.trait;
  $('#cHint').textContent = T.hint;
  card.hidden = false;
  card.classList.remove('slim');
  G.cardT = 3.2;
  card.style.animation = 'none';
  void card.offsetWidth;
  card.style.animation = '';
  ui.dist = '';
  ui.expr = '';
  measure();
}
function setSlim(v) {
  if (card.classList.contains('slim') === v) return;
  card.classList.toggle('slim', v);
  card.setAttribute('aria-expanded', String(!v));
  ui.expr = ''; // 似顔絵の大きさが変わるので描き直す
  measure();
}
function hideCard() {
  if (card.hidden) return;
  card.hidden = true;
  measure();
}

function showToast(html, cls, life) {
  toastEl.className = cls;
  toastEl.innerHTML = html;
  toastEl.hidden = false;
  toastEl.style.animation = 'none';
  void toastEl.offsetWidth;
  toastEl.style.animation = '';
  G.toastT = life;
}
function hideToast() {
  toastEl.hidden = true;
  G.toastT = 0;
}

// 吹き出しやゲージが、上のカードや HUD の下に隠れないようにする
function measure() {
  let top = hud.hidden ? 0 : hud.offsetTop + hud.offsetHeight;
  if (!card.hidden) {
    const mid = stage.clientWidth / 2;
    const l = card.offsetLeft;
    if (l < mid + 40 && l + card.offsetWidth > mid - 40) top = Math.max(top, card.offsetTop + card.offsetHeight);
  }
  G.safeTop = top;
}

function updateFrameUi(dt) {
  const e = G.enc;
  // 行動ボタン
  const live = G.mode === 'play' && !G.paused && e && !e.result;
  for (const b of ui.btn) {
    const doing = !!(live && e.act && e.act.id === b.id);
    const dis = !(live && e.canAct());
    if (dis !== b.dis) b.el.disabled = b.dis = dis;
    if (doing !== b.doing) b.el.classList.toggle('doing', (b.doing = doing));
    const p = doing ? Math.round((e.act.t / e.act.dur) * 40) / 40 : 0;
    if (p !== b.p) b.el.style.setProperty('--p', (b.p = p));
  }
  // 相手カード
  if (e && !card.hidden) {
    const s = Math.max(0, e.d).toFixed(1);
    if (s !== ui.dist) distEl.textContent = ui.dist = s;
    const ex = scene.npcExpr(e);
    if (ex !== ui.expr) drawPortrait(face, e.type, (ui.expr = ex));
  }
  // 点数は少しずつ数え上げる
  if (G.run && ui.shown < G.run.score) {
    ui.shown = Math.min(G.run.score, ui.shown + Math.max(1, (G.run.score - ui.shown) * Math.min(1, dt * 7)));
    scoreEl.textContent = Math.round(ui.shown).toLocaleString();
  }
  // はじめての人への案内
  const c = !!(live && !coached);
  if (c !== ui.coach) coachEl.hidden = !(ui.coach = c);
}

function renderBest() {
  $('#best').textContent = best > 0 ? `ベスト ${best.toLocaleString()}点` : '';
}

function renderToggles() {
  for (const b of $$('.tgl')) {
    const k = b.dataset.set;
    const on = !!settings[k];
    b.setAttribute('aria-pressed', String(on));
    b.textContent = `${k === 'sound' ? '音' : 'ゆずり度ゲージ'}：${on ? 'オン' : 'オフ'}`;
  }
}

// ---------- 入力 ----------
function doAct(id) {
  sound.unlock();
  const e = G.enc;
  if (G.mode !== 'play' || G.paused || !e) return;
  if (e.doAction(id)) coached = true;
}

function buildUi() {
  const row = $('#actRow');
  ACTIONS.forEach((A, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'act';
    b.dataset.id = A.id;
    b.setAttribute('aria-keyshortcuts', String(i + 1));
    b.innerHTML = `<span class="key" aria-hidden="true">${i + 1}</span><svg viewBox="0 0 48 48" aria-hidden="true">${ICONS[A.id]}</svg><span>${A.name}</span>`;
    b.addEventListener('pointerdown', (ev) => {
      if (ev.button > 0) return;
      ev.preventDefault();
      doAct(A.id);
    });
    b.addEventListener('click', (ev) => ev.detail === 0 && doAct(A.id)); // キーボードで押したとき
    b.addEventListener('contextmenu', (ev) => ev.preventDefault());
    row.append(b);
    ui.btn.push({ el: b, id: A.id, dis: null, doing: null, p: -1 });
  });

  $('#actList').innerHTML = ACTIONS.map((A, i) => `<li><span class="ic"><svg viewBox="0 0 48 48" aria-hidden="true">${ICONS[A.id]}</svg></span><span><b>${i + 1}. ${A.name}</b>${A.desc}</span></li>`).join('');

  card.addEventListener('click', () => {
    G.cardT = 0;
    setSlim(!card.classList.contains('slim'));
  });

  const tl = $('#typeList');
  const order = FIRST_ORDER.concat(Object.keys(TYPES).filter((id) => !FIRST_ORDER.includes(id)));
  tl.innerHTML = order.map((id) => TYPES[id])
    .map((T) => `<li><button type="button" data-type="${T.id}"><canvas data-type="${T.id}" aria-hidden="true"></canvas><span><b>${T.name}</b><small>${T.trait}｜${T.hint}</small></span></button></li>`)
    .join('');
  tl.addEventListener('click', (ev) => {
    const b = ev.target.closest('button[data-type]');
    if (b) startRun(b.dataset.type);
  });

  $('#startBtn').addEventListener('click', () => startRun(null));
  $('#practiceBtn').addEventListener('click', () => openPractice('title'));
  $('#howBtn').addEventListener('click', () => {
    G.back = 'title';
    showScreen('howto');
  });
  for (const b of $$('[data-close]')) b.addEventListener('click', () => showScreen(G.back));
  $('#pauseBtn').addEventListener('click', pause);
  $('#resumeBtn').addEventListener('click', resume);
  $('#retryBtn').addEventListener('click', () => startRun(G.run ? G.run.practice : null));
  $('#changeBtn').addEventListener('click', () => openPractice('pause'));
  $('#quitBtn').addEventListener('click', toTitle);
  $('#againBtn').addEventListener('click', () => startRun(null));
  $('#homeBtn').addEventListener('click', toTitle);

  for (const b of $$('.tgl')) {
    b.addEventListener('click', () => {
      const k = b.dataset.set;
      settings[k] = !settings[k];
      if (k === 'sound') {
        sound.unlock();
        sound.setOn(settings.sound);
      }
      G.gauge = settings.gauge;
      store.set('settings', settings);
      renderToggles();
    });
  }
  // メニューのボタンを押した音
  document.addEventListener('click', (ev) => {
    if (ev.target.closest('.btn, .tgl, .round, .types button')) {
      sound.unlock();
      sound.play('tap');
    }
  });
  document.addEventListener('pointerdown', () => sound.unlock(), { passive: true });

  addEventListener('keydown', (ev) => {
    if (ev.repeat || ev.ctrlKey || ev.metaKey || ev.altKey) return;
    const n = '12345'.indexOf(ev.key);
    if (n >= 0 && ev.key) {
      if (G.mode === 'play' && !G.paused) {
        ev.preventDefault();
        doAct(ACTIONS[n].id);
      }
      return;
    }
    const k = ev.key.toLowerCase();
    if (k !== 'escape' && k !== 'p') return;
    if (k === 'escape' && (!$('#howto').hidden || !$('#practice').hidden)) showScreen(G.back);
    else if (G.mode === 'play' && !G.paused) pause();
    else if (G.mode === 'play' && !$('#pause').hidden) resume();
  });
  document.addEventListener('visibilitychange', () => document.hidden && pause());

  new ResizeObserver(() => {
    scene.resize();
    measure();
    scene.draw(G, 0); // 大きさが変わった直後に空白のコマが出ないように
  }).observe(stage);

  // canvas に描く文字のフォントを先に読みこむ
  if (document.fonts && document.fonts.load) {
    const big = ACTIONS.map((a) => a.sfx).join('') + 'ゴ！効いてる逆効果いまいち…気づいた見てない直進';
    const all = JSON.stringify(LINES) + '喫茶古本そば理容整体パン薬局眼鏡銭湯酒店花屋金物写真館洋品店たばこ♪♫';
    Promise.all([document.fonts.load('22px "Dela Gothic One"', big), document.fonts.load('800 15px "M PLUS Rounded 1c"', all)]).catch(() => {});
  }
}

// ---------- ループ ----------
const STEP = 1 / 120;
let acc = 0;
let last = 0;
function frame(now) {
  requestAnimationFrame(frame);
  const dt = last ? Math.min(0.1, (now - last) / 1000) : 0;
  last = now;
  let sim = G.paused ? 0 : dt;
  if (G.slow > 0 && sim > 0) {
    G.slow -= dt;
    sim *= 0.35;
  }
  acc += sim;
  let n = 0;
  while (acc >= STEP && n < 14) {
    tick(STEP);
    acc -= STEP;
    n++;
  }
  if (n >= 14) acc = 0;
  if (G.cardT > 0 && (G.cardT -= sim) <= 0) setSlim(true);
  if (G.toastT > 0) {
    G.toastT -= sim;
    if (G.toastT <= 0) hideToast();
  }
  scene.draw(G, sim);
  updateFrameUi(dt);
}

// ---------- 起動 ----------
function start(data) {
  buildUi();
  renderToggles();
  renderBest();
  toTitle();
  // 新しい版に差しかわったときは、10 人勝負の途中から一時停止で再開する
  const saved = data && data.run;
  if (saved && Array.isArray(saved.order)) {
    try {
      enterPlay(Run.from(saved));
      pause();
    } catch {
      toTitle();
    }
  }
  requestAnimationFrame(frame);
}

// 動作確認用：URL に ?debug をつけると、中身をのぞける
if (/[?&]debug\b/.test(location.search)) window.__michiwo = { G, scene, sound };

window.claude?.hot?.snapshot?.(() => ({ run: G.mode === 'play' && G.run && !G.run.practice ? G.run.toJSON() : null }));
if (window.claude?.hot?.ready) window.claude.hot.ready(start);
else start(window.claude?.hot?.data ?? {});
