// 駆け引きの数値を確かめるシミュレーション
//   node tools/simulate.mjs [回数=400] [相手の id] [難しさ 0〜1]
// 決まった作戦（どの距離で何をするか）を相手ごとに何百回も試し、成功率と得点を出す
import { Encounter, makeRng } from '../js/logic.js';

const DT = 1 / 120;
const N = Number(process.argv[2] || 400);
const DIFF = Number(process.argv[4] || 0);

// plan は [[行動, この距離まで来たら], ...] か、毎ステップ呼ばれる関数
export function play(type, plan, seed, diff = 0) {
  const rng = makeRng(seed);
  const e = new Encounter(type, { rng, diff });
  let i = 0;
  while (!e.result && e.t < 30) {
    if (typeof plan === 'function') plan(e, rng);
    else if (i < plan.length && e.canAct() && e.d <= plan[i][1]) e.doAction(plan[i++][0]);
    e.step(DT);
    e.events.length = 0;
  }
  return e;
}

const P = (s) => s.split(' ').filter(Boolean).map((x) => { const [a, d] = x.split('@'); return [a, Number(d)]; });
const ACTS = ['skip', 'dance', 'arms', 'sing', 'noise'];
const common = { 'なにもしない': [] };
for (const a of ACTS) for (const d of [9, 6, 4]) common[`${a}@${d}`] = P(`${a}@${d}`);
for (const a of ACTS) common[`${a}連打`] = P(`${a}@15 ${a}@15 ${a}@15 ${a}@15 ${a}@15 ${a}@15`);
common['いろいろ'] = P('dance@12 sing@8 noise@5');
// 何も考えずに押しまくる人（性格を読む意味があるかの目安）
common['でたらめ連打'] = (e, rng) => {
  if (e.canAct() && e.d < 15 && rng() < 0.03) e.doAction(ACTS[Math.floor(rng() * ACTS.length)]);
};
common['いろいろ(近め)'] = P('noise@9 dance@7 skip@3');

const special = {
  timid: { 'skip@4.5': P('skip@4.5'), 'skip@3.5': P('skip@3.5'), 'skip@5.5 skip@3.6': P('skip@5.5 skip@3.6'), 'noise@3': P('noise@3'), 'noise@2': P('noise@2') },
  tough: { 'noise@8': P('noise@8'), 'skip@16': P('skip@16'), 'noise@3': P('noise@3'), 'dance@15': P('dance@15') },
  music: { 'sing@5': P('sing@5'), 'sing@4.5': P('sing@4.5'), 'dance@10 noise@5': P('dance@10 noise@5') },
  hurry: { 'arms@5.5': P('arms@5.5'), 'arms@4.5': P('arms@4.5'), 'arms@7': P('arms@7'), 'noise@9 arms@5.6': P('noise@9 arms@5.6'), 'noise@9 noise@6 dance@4': P('noise@9 noise@6 dance@4') },
  dancer: { 'dance@5.5': P('dance@5.5'), 'dance@9': P('dance@9'), 'skip@7 dance@4.5': P('skip@7 dance@4.5') },
  mimic: { 'skip@11 noise@9 dance@6': P('skip@11 noise@9 dance@6'), 'skip@12 skip@10 skip@8': P('skip@12 skip@10 skip@8') },
  phone: { 'noise@7 dance@4.5': P('noise@7 dance@4.5'), 'noise@5 dance@3': P('noise@5 dance@3'), 'sing@8 skip@5': P('sing@8 skip@5'), 'noise@8 noise@5': P('noise@8 noise@5') },
};

const only = process.argv[3];
for (const type of ['timid', 'tough', 'music', 'hurry', 'phone', 'dancer', 'mimic']) {
  if (only && only !== type) continue;
  console.log(`\n== ${type}`);
  const plans = { ...common, ...special[type] };
  for (const [name, plan] of Object.entries(plans)) {
    let win = 0, pts = 0, dd = 0, ddn = 0;
    const bon = {}, fails = {};
    for (let s = 1; s <= N; s++) {
      const e = play(type, plan, s * 9973, DIFF);
      if (e.result === 'success') {
        win++;
        pts += e.points;
        for (const b of e.bonuses) bon[b.id] = (bon[b.id] || 0) + 1;
      } else fails[e.failType] = (fails[e.failType] || 0) + 1;
      if (e.dodgeD != null) { dd += e.dodgeD; ddn++; }
    }
    const pct = (x) => `${Math.round((100 * x) / N)}%`;
    const b = ['edge', 'just', 'big', 'match'].map((k) => `${k}:${pct(bon[k] || 0)}`).join(' ');
    const f = Object.entries(fails).map(([k, v]) => `${k}:${pct(v)}`).join(' ');
    console.log(`${name.padEnd(26)} 成功 ${pct(win).padStart(4)}  平均 ${String(Math.round(pts / N)).padStart(4)}点  避け始め ${ddn ? (dd / ddn).toFixed(1) : '-'}m  ${b}  ${f}`);
  }
}
