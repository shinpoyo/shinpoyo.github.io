// 100人行列の確かめ
//   node tools/crowd-sim.mjs [回数=20] [難易度=normal]
// いろいろな遊び方で 100 人行列を通し、何人に道を譲らせたか・点数・最大コンボを出す
import { Crowd } from '../js/crowd.js';
import { CROWD, TYPES } from '../js/data.js';
import { reach } from '../js/logic.js';

const DT = 1 / 120;
const N = Number(process.argv[2] || 20);
const LEVEL = process.argv[3] || 'normal';
const ACTS = ['skip', 'dance', 'arms', 'sing', 'noise'];

// 先頭の人の性格に合わせた行動と、やる距離（ふつうの速さのとき）
const BEST = { timid: ['skip', 4.3], music: ['sing', 5.6], hurry: ['arms', 5.6], phone: ['noise', 7.5], dancer: ['dance', 5.5], mimic: [null, 9], tough: [null, 0] };

// 行列全体を見て、近くの人たちに一番効く行動を選ぶ（上手な人）
function expert(c) {
  if (!c.canAct()) return;
  const near = c.walkers.filter((w) => !w.result && !w.committed && w.d > 0.8 && w.d <= CROWD.range);
  const lead = near.reduce((m, w) => Math.min(m, w.d), 99);
  if (lead > 3.2 + 3.2 * c.pace) return; // 先頭が近づくまで待つ
  // 強気な人が圧をためている間は、目の前の人が危ないときだけ動く
  const tough = near.find((w) => w.type === 'tough' && w.d < 11 && w.d > 3);
  if (tough && lead > 2.6) return;
  let best = null;
  for (const id of ACTS) {
    let v = 0;
    for (const w of near) {
      let m = TYPES[w.type].mult[id];
      if (w.type === 'phone' && w.distracted && id !== 'sing' && id !== 'noise') m = 0;
      if (w.type === 'mimic') m = w.lastAct === id ? 0 : m * (1 + 0.6 * [...w.usedIds].filter((x) => x !== id).length);
      const hab = 0.55 ** (w.uses[id] || 0);
      const left = Math.max(0, w.need - w.pressure);
      v += Math.min(left, 50 * m * reach(w.d) * hab) * (w.d < 6 ? 2 : 1);
      if (m < 0) v += 60 * m; // 強気な人には逆効果
    }
    if (!best || v > best.v) best = { id, v };
  }
  if (best && best.v > 10) c.doAction(best.id);
}

const bots = {
  上手な人: expert,
  なにもしない: () => {},
  おどり連打: (c) => {
    if (c.canAct() && c.walkers.some((w) => c.inRange(w) && w.d < 8)) c.doAction('dance');
  },
  ローテーション: (c, rng, st) => {
    if (c.canAct() && c.walkers.some((w) => c.inRange(w) && w.d < 8)) c.doAction(ACTS[st.i++ % ACTS.length]);
  },
  でたらめ連打: (c, rng) => {
    if (c.canAct() && rng() < 0.03) c.doAction(ACTS[Math.floor(rng() * ACTS.length)]);
  },
  // 先頭の人を読んで、その人に合った行動をする（強気な人が近いときは何もしない）
  かしこい: (c, rng, st) => {
    const f = c.front;
    if (!f || !c.canAct()) return;
    const k = c.pace;
    if (f.type === 'tough') return;
    // 強気な人がすぐ後ろにいたら、なるべくふざけない
    const toughNear = c.walkers.some((w) => !w.result && w.type === 'tough' && w.d < 9);
    let [id, d] = BEST[f.type];
    if (f.type === 'phone' && !f.distracted) [id, d] = ['dance', 4.6];
    if (f.type === 'mimic') {
      const used = f.usedIds;
      id = ['skip', 'noise', 'dance', 'sing', 'arms'].find((a) => !used.has(a) && a !== f.lastAct) || 'dance';
      d = used.size === 0 ? 11 : used.size === 1 ? 9 : 6;
    }
    if (toughNear && id !== 'noise') return;
    if (f.d <= d * (0.6 + 0.4 * k)) c.doAction(id);
  },
};

function run(bot, seed) {
  const c = new Crowd({ seed, level: LEVEL });
  const rng = (() => { let s = seed; return () => (s = (s * 16807) % 2147483647) / 2147483647; })();
  const st = { i: 0 };
  let t = 0;
  while (!(c.over && c.walkers.length === 0) && t < 400) {
    bot(c, rng, st);
    c.step(DT);
    c.events.length = 0;
    t += DT;
  }
  return { c, t };
}

console.log(`100人行列（${LEVEL}）× ${N} 回`);
for (const [name, bot] of Object.entries(bots)) {
  const ft = {};
  let wins = 0, score = 0, combo = 0, group = 0, time = 0, bump = 0, brush = 0, minW = 999, maxW = 0;
  for (let s = 1; s <= N; s++) {
    const { c, t } = run(bot, s * 7919);
    wins += c.wins;
    score += c.score;
    combo += c.maxCombo;
    group += c.maxGroup;
    time += t;
    bump += c.fails.bump || 0;
    brush += c.fails.brush || 0;
    minW = Math.min(minW, c.wins);
    maxW = Math.max(maxW, c.wins);
    for (const h of c.history) if (h.result !== 'success') ft[h.type] = (ft[h.type] || 0) + 1;
  }
  const a = (x) => (x / N).toFixed(1);
  console.log(`${name.padEnd(8)} 譲らせた ${a(wins).padStart(5)}人（${minW}〜${maxW}）  点 ${Math.round(score / N).toString().padStart(6)}  最大コンボ ${a(combo).padStart(5)}  最大まとめて ${a(group)}  ぶつかる ${a(bump)} 肩 ${a(brush)}  時間 ${a(time)}秒`);
  console.log('          失敗の内訳 ' + Object.entries(ft).sort((x, y) => y[1] - x[1]).map(([k, v]) => `${k}:${a(v)}`).join(' '));
}
console.log(`（行動が届く距離 ${CROWD.range}m・人と人の間 ${CROWD.gap.join('〜')}m）`);
