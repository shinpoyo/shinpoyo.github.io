// CPU の思考（3 デートスポット同時ターン用）
// 自分の手札とエネルギーから、そのターンに出すカードの組み合わせ（最大 3 枚）を探索して最善手を選ぶ。
// easy は少しゆらぎあり、normal は堅実、hard は複数枚コンボまでしっかり読む。

import { RULES, SPOT_MAP } from './rules.js';
import { cardStats } from './cards.js';
import { computeBoard, legalTargets, resolveTurn, cloneState } from './engine.js';

function evalBoard(st, pi) {
  const b = computeBoard(st);
  const myWins = b.wins[pi];
  const opWins = b.wins[1 - pi];
  const myTot = b.totals[pi];
  const opTot = b.totals[1 - pi];
  const late = st.turn >= RULES.turns ? 1.5 : st.turn >= 4 ? 1.2 : 0.85;

  let sc = (myWins - opWins) * 18 * late + (myTot - opTot) * 1.4;

  // 各スポットの接戦・過剰投資・将来の伸びを評価
  for (let si = 0; si < RULES.spots; si++) {
    const s = b.spots[si];
    const diff = pi === 0 ? s.p0 - s.p1 : s.p1 - s.p0;
    const chem = pi === 0 ? s.chem0.bonus : s.chem1.bonus;
    sc += chem * 0.6;
    if (diff > 0) sc += Math.min(diff, 6) * 0.55; // リードは価値があるが過剰リードは薄い
    else if (diff < 0) sc += Math.max(diff, -8) * 0.3;

    // 成長・沼らせ・ルーフトップの将来価値（残りターン分）
    const rem = Math.max(0, RULES.turns - st.turn);
    if (rem > 0) {
      const def = SPOT_MAP[st.spots[si].id];
      for (const u of st.players[pi].spots[si]) {
        if (u.kw.includes('grow')) sc += rem * 1.2;
        if (u.kw.includes('charm')) sc += rem * 0.9;
        if (def.rule.op === 'endGrow') sc += rem * 0.8;
      }
    }
  }

  // 次ターンエネルギー増加・手札枚数も評価
  sc += st.players[pi].nextBonus * 2.5 + st.players[pi].hand.length * 0.7;
  return sc;
}

/** 1 ターン分の合法なプレイ列の候補を作る（エネルギー内、最大 maxCards 枚） */
function buildPlans(st, pi, maxCards = 3) {
  const p = st.players[pi];
  const results = [[]]; // パスも候補
  const seen = new Set(['']);

  function dfs(usedMask, energy, stagedCounts, plan) {
    if (plan.length >= maxCards) return;
    for (let hi = 0; hi < p.hand.length; hi++) {
      if (usedMask & (1 << hi)) continue;
      const card = p.hand[hi];
      const s = cardStats(card.id, card.sup);
      if (s.cost > energy) continue;
      const tgts = legalTargets(st, pi, hi, stagedCounts, energy);
      for (const t of tgts) {
        const nextPlan = [...plan, { k: card.k, spot: t.spot }];
        // 順序の違いによる爆発を防ぐキー
        const sig = nextPlan.map((x) => `${x.k}@${x.spot}`).sort().join('|');
        if (seen.has(sig)) continue;
        seen.add(sig);
        results.push(nextPlan);
        if (results.length >= 64) return;
        const nextCounts = [...stagedCounts];
        if (s.type === 'unit' && t.spot !== null) nextCounts[t.spot]++;
        dfs(usedMask | (1 << hi), energy - s.cost, nextCounts, nextPlan);
        if (results.length >= 64) return;
      }
    }
  }

  dfs(0, p.energy, [0, 0, 0], []);
  return results;
}

/**
 * このターン CPU が出すプレイ列 [{k, spot}] を決める
 * （相手の今ターンの隠しプレイは見ない公平な思考）
 */
export function planTurn(st, pi, level = 'normal', rnd = Math.random) {
  if (st.winner !== null) return [];
  const maxCards = level === 'easy' ? 1 : 3;
  const plans = buildPlans(st, pi, maxCards);
  if (plans.length <= 1) return [];

  const scored = [];
  for (const plan of plans) {
    const sim = cloneState(st);
    const both = pi === 0 ? [plan, []] : [[], plan];
    resolveTurn(sim, both);
    let score = evalBoard(sim, pi);
    // エネルギーをまったく使わないのは基本損なのでペナルティ
    if (!plan.length && st.players[pi].energy >= 1) score -= 3;
    if (level === 'easy') score += (rnd() - 0.5) * 14;
    else if (level === 'normal') score += (rnd() - 0.5) * 2.5;
    else score += (rnd() - 0.5) * 0.4;
    scored.push({ plan, score });
  }

  scored.sort((a, b) => b.score - a.score);
  if (level === 'easy' && scored.length > 2 && rnd() < 0.45) return scored[Math.min(scored.length - 1, 1 + Math.floor(rnd() * 3))].plan;
  return scored[0].plan;
}
