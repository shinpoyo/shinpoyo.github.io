// 難易度・速さの確かめ
//   node tools/levels.mjs [速さの倍率=1] [ゆずり度の倍率=1] [後半の手ごわさ 0〜1=0] [回数=200]
// 相手ごとに「正解の作戦」の距離を 0.7〜2.4 倍まで変えて試し、いちばん良い成功率を出す。
// うまい人なら勝てるか（正解の最高成功率）と、何も考えないと勝てないか（でたらめ連打）を見る
import { Encounter, makeRng } from '../js/logic.js';

const DT = 1 / 120;
const PACE = Number(process.argv[2] || 1);
const NEED = Number(process.argv[3] || 1);
const DIFF = Number(process.argv[4] || 0);
const N = Number(process.argv[5] || 200);
const ACTS = ['skip', 'dance', 'arms', 'sing', 'noise'];

// 正解の作戦のひな形（[行動, この距離まで来たら]）
export const TEMPLATES = {
  timid: [[['skip', 4.3]], [['skip', 5.5], ['skip', 3.6]], [['noise', 6], ['skip', 4]]],
  tough: [[]],
  music: [[['sing', 5.6]], [['sing', 7], ['sing', 4.2]], [['noise', 8], ['sing', 5]]],
  hurry: [[['arms', 5.6]], [['noise', 9], ['arms', 5.6]], [['noise', 9], ['noise', 6], ['arms', 4.5]]],
  phone: [[['noise', 7.5], ['dance', 4.6]], [['noise', 8], ['noise', 5]]],
  dancer: [[['dance', 5.5]], [['skip', 7], ['dance', 4.5]], [['dance', 6], ['dance', 3.5]]],
  mimic: [[['skip', 11], ['noise', 9], ['dance', 6]], [['noise', 11], ['skip', 9], ['dance', 6]], [['skip', 12], ['noise', 10], ['sing', 8], ['dance', 5.5]]],
};

export function play(type, plan, seed, opt) {
  const rng = makeRng(seed);
  const e = new Encounter(type, { rng, ...opt });
  let i = 0;
  while (!e.result && e.t < 30) {
    if (typeof plan === 'function') plan(e, rng);
    else if (i < plan.length && e.canAct() && e.d <= plan[i][1]) e.doAction(plan[i++][0]);
    e.step(DT);
    e.events.length = 0;
  }
  return e;
}

export function rate(type, plan, opt, n = N) {
  let win = 0;
  let pts = 0;
  for (let s = 1; s <= n; s++) {
    const e = play(type, plan, s * 7919, opt);
    if (e.result === 'success') {
      win++;
      pts += e.points;
    }
  }
  return { win: win / n, pts: pts / n };
}

// 距離を何倍かにした作戦のうち、いちばん成功するもの
export function bestScaled(type, opt, n = N) {
  let best = null;
  const ok = new Set();
  TEMPLATES[type].forEach((tpl, k) => {
    for (let f = 0.7; f <= (tpl.length ? 3.01 : 0.71); f += 0.1) {
      const plan = tpl.map(([a, d]) => [a, d * f]);
      const r = rate(type, plan, opt, n);
      if (!best || r.win > best.win + 1e-9 || (Math.abs(r.win - best.win) < 1e-9 && r.pts > best.pts)) best = { f: tpl.length ? f : 1, k, ...r };
      if (r.win >= 0.9) ok.add(tpl.length ? Math.round(f * 10) : 'x');
    }
  });
  best.slack = ok.size; // 9 割以上勝てる距離の段数（多いほどタイミングがゆるい）
  return best;
}

const masher = (e, rng) => {
  if (e.canAct() && e.d < 15 && rng() < 0.03) e.doAction(ACTS[Math.floor(rng() * ACTS.length)]);
};

if (import.meta.url === `file://${process.argv[1]}`) {
  const opt = { pace: PACE, needMul: NEED, diff: DIFF };
  console.log(`速さ ×${PACE}  ゆずり度 ×${NEED}  後半 ${DIFF}`);
  for (const type of Object.keys(TEMPLATES)) {
    const b = bestScaled(type, opt);
    const m = rate(type, masher, opt);
    const pct = (x) => `${Math.round(x * 100)}%`.padStart(4);
    console.log(`${type.padEnd(7)} 正解の最高 ${pct(b.win)}（作戦${b.k + 1}・距離 ×${b.f.toFixed(1)}・平均 ${Math.round(b.pts)}点・ゆとり ${b.slack}）  でたらめ連打 ${pct(m.win)}`);
  }
}
