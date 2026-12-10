// バランス確認用の自動対戦ツール（5ターン・3デートスポット対決）
// 使い方：node tools/simulate.mjs [試合数=50]

import { RULES, DRAFT } from '../js/rules.js';
import { CARD_MAP } from '../js/cards.js';
import { CPUS, cpuDeck } from '../js/cpus.js';
import { createDraft, current, decide, canSuper } from '../js/draft.js';
import { autoPick, buildDeck, cardValue } from '../js/deck.js';
import { createBattle, beginTurn, resolveTurn } from '../js/engine.js';
import { planTurn } from '../js/ai.js';
import { mulberry32 } from '../js/util.js';

const N = Math.max(10, Number(process.argv[2]) || 50);

/** そこそこ上手い人の出会い（価値とタグ相性を見て選ぶ） */
function simDraft(seed, unlocked = []) {
  const d = createDraft(DRAFT, { seed, unlocked });
  while (!d.done) {
    const c = current(d);
    const v = cardValue(c.id, false);
    const sv = cardValue(c.id, true);
    const left = d.size - d.index;
    const need = Math.max(0, RULES.deckSize - d.picks.length);
    const must = left <= need + 1;
    if (canSuper(d) && (sv - v >= 2.2 || (left <= d.supers + 1 && sv > 3))) {
      decide(d, 'super');
    } else if (must || v >= 2.8) {
      decide(d, 'like');
    } else {
      decide(d, 'nope');
    }
  }
  const keys = autoPick(d.picks);
  return buildDeck(d.picks, keys);
}

function playMatch(deck0, deck1, level0, level1, seed) {
  const rnd = mulberry32(seed);
  const st = createBattle({ decks: [deck0, deck1], first: seed % 2, rnd });
  for (let t = 0; t < RULES.turns; t++) {
    beginTurn(st);
    const p0 = planTurn(st, 0, level0, rnd);
    const p1 = planTurn(st, 1, level1, rnd);
    resolveTurn(st, [p0, p1]);
  }
  return st.winner;
}

console.log(`== 出会い10枚デッキ（操作: normal） vs CPU ×${N} ==`);
for (let ci = 0; ci < CPUS.length; ci++) {
  const cpu = CPUS[ci];
  const unlocked = CPUS.slice(0, ci).map((x) => x.reward);
  let wins = 0;
  let draws = 0;
  for (let i = 0; i < N; i++) {
    const deck = simDraft(1000 + ci * 100 + i, unlocked);
    const w = playMatch(deck, cpuDeck(cpu), 'normal', cpu.level, 5000 + ci * 100 + i);
    if (w === 0) wins++;
    else if (w === 'draw') draws++;
  }
  console.log(`${cpu.name.padEnd(6, '　')} (${cpu.level.padEnd(6)}) 勝率 ${((wins / N) * 100).toFixed(1).padStart(5)}%  引分 ${((draws / N) * 100).toFixed(1).padStart(4)}%`);
}
