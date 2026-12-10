// バランスを見るための自動対戦
//   node tools/simulate.mjs [試合数]
// 1) 「ふつうに選ぶ人」が出会いでデッキを作り、AI（normal）が操作して各 CPU と戦う
// 2) 先攻・後攻の勝率、試合の長さ、カードごとの採用時勝率を出す

import { RULES, DRAFT } from '../js/rules.js';
import { CARD_MAP, cardStats } from '../js/cards.js';
import { createDraft, current, decide, canSuper, remaining } from '../js/draft.js';
import { autoPick, buildDeck, cardValue } from '../js/deck.js';
import { createBattle, beginTurn, endTurn } from '../js/engine.js';
import { playTurn } from '../js/ai.js';
import { CPUS, cpuDeck } from '../js/cpus.js';
import { mulberry32 } from '../js/util.js';

const N = Number(process.argv[2] || 200);
const PLAYER_LEVEL = process.argv[3] || 'normal';

/** 出会いを自動で進める（価値が高いものを取り、足りなくなりそうなら妥協する） */
export function botDraft(seed, unlocked = []) {
  const d = createDraft(DRAFT, { seed, unlocked });
  while (!d.done) {
    const c = current(d);
    const v = cardValue(c.id);
    const gain = cardValue(c.id, true) - v;
    const need = RULES.deckSize + 2 - d.picks.length;
    const left = remaining(d);
    const th = need >= left ? -99 : 0.6 - (need / left) * 1.2;
    let a = 'nope';
    if (v >= th) a = 'like';
    if (a === 'like' && canSuper(d) && (gain >= 1.6 || left <= d.supers * 2) && v + gain > 2) a = 'super';
    decide(d, a);
  }
  return buildDeck(d.picks, autoPick(d.picks));
}

function battle(deck0, deck1, lv0, lv1, seed, hp1 = RULES.heroHp, first) {
  const rnd = mulberry32(seed);
  const f = first ?? (rnd() < 0.5 ? 0 : 1);
  const st = createBattle({ decks: [deck0, deck1], first: f, hp: [RULES.heroHp, hp1], rnd });
  beginTurn(st);
  let guard = 0;
  while (st.winner === null && guard++ < 300) {
    playTurn(st, st.active, st.active === 0 ? lv0 : lv1, rnd);
    if (st.winner !== null) break;
    endTurn(st);
  }
  return { winner: st.winner, turns: st.turn, first: f, hp: st.players.map((p) => p.hp) };
}

const pct = (a, b) => (b ? `${((a / b) * 100).toFixed(1)}%` : '-');

// 1) 出会いデッキ vs 各 CPU
console.log(`\n== 出会いデッキ（操作: ${PLAYER_LEVEL}） vs CPU ×${N} ==`);
const cardStatsAcc = {};
for (const cpu of CPUS) {
  let win = 0;
  let turns = 0;
  let firstWin = 0;
  let firstN = 0;
  for (let i = 0; i < N; i++) {
    const seed = 1000 + i * 31 + cpu.stars;
    const deck = botDraft(seed);
    const r = battle(deck, cpuDeck(cpu), PLAYER_LEVEL, cpu.level, seed + 7, cpu.hp);
    if (r.winner === 0) win++;
    turns += r.turns;
    if (r.first === 0) {
      firstN++;
      if (r.winner === 0) firstWin++;
    }
    const ids = new Set(deck.map((c) => c.id + (c.sup ? '*' : '')));
    for (const id of ids) {
      const s = (cardStatsAcc[id] ||= { n: 0, w: 0 });
      s.n++;
      if (r.winner === 0) s.w++;
    }
  }
  console.log(
    `${cpu.name.padEnd(4, '　')} (${cpu.level.padEnd(6)}) 勝率 ${pct(win, N).padStart(6)}  平均ターン ${(turns / N).toFixed(1)}  先攻時の勝率 ${pct(firstWin, firstN)}`,
  );
}

if (process.env.ONLY === '1') process.exit(0);

// 2) CPU どうし（先攻・後攻の差）
console.log(`\n== CPU デッキの同キャラ戦（両方 normal）：先攻の勝率 ==`);
for (const cpu of CPUS) {
  let fw = 0;
  let turns = 0;
  for (let i = 0; i < N; i++) {
    const r = battle(cpuDeck(cpu), cpuDeck(cpu), 'normal', 'normal', 5000 + i, RULES.heroHp, i % 2);
    if (r.winner === r.first) fw++;
    turns += r.turns;
  }
  console.log(`${cpu.name.padEnd(4, '　')} 先攻勝率 ${pct(fw, N).padStart(6)}  平均ターン ${(turns / N).toFixed(1)}`);
}

// 3) 総当たり（normal どうし）
console.log(`\n== CPU デッキ総当たり（行が勝った率、両方 normal） ==`);
console.log('        ' + CPUS.map((c) => c.name.padEnd(5, '　')).join(''));
for (const a of CPUS) {
  const row = [];
  for (const b of CPUS) {
    let w = 0;
    const n = Math.max(20, Math.floor(N / 4));
    for (let i = 0; i < n; i++) {
      const r = battle(cpuDeck(a), cpuDeck(b), 'normal', 'normal', 9000 + i, RULES.heroHp);
      if (r.winner === 0) w++;
    }
    row.push(pct(w, n).padStart(7));
  }
  console.log(a.name.padEnd(5, '　') + row.join(''));
}

// 4) カードごと（出会いデッキに入っていたときの勝率）
console.log(`\n== カードの採用時勝率（全 CPU 合計。採用 30 回以上） ==`);
const rows = Object.entries(cardStatsAcc)
  .filter(([, s]) => s.n >= 30)
  .map(([id, s]) => ({ id, n: s.n, r: s.w / s.n }))
  .sort((a, b) => b.r - a.r);
for (const r of rows) {
  const base = r.id.replace('*', '');
  const c = CARD_MAP[base];
  console.log(`${(c.name + (r.id.endsWith('*') ? '★' : '')).padEnd(9, '　')} ${c.rarity.padEnd(3)} c${cardStats(base, r.id.endsWith('*')).cost}  ${pct(r.r * r.n, r.n).padStart(6)}  (${r.n})  value ${cardValue(base, r.id.endsWith('*')).toFixed(1)}`);
}
