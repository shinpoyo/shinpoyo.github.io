import test from 'node:test';
import assert from 'node:assert/strict';

import { RULES, DRAFT, BONUS_DRAFT, TAGS } from '../js/rules.js';
import { CARDS, CARD_MAP, COLLECTIBLE, draftPool } from '../js/cards.js';
import { createDraft, current, decide, undo, canSuper, remaining } from '../js/draft.js';
import { autoPick, buildDeck, deckProblems, curveOf, tagsOf, cardValue } from '../js/deck.js';
import { describe as describeCard, superText } from '../js/text.js';
import { createBattle, beginTurn, resolveTurn } from '../js/engine.js';
import { planTurn } from '../js/ai.js';
import { CPUS, cpuDeck } from '../js/cpus.js';
import { mulberry32 } from '../js/util.js';

test('出会いは同じ seed なら同じ順に出る', () => {
  const a = createDraft(DRAFT, { seed: 42 });
  const b = createDraft(DRAFT, { seed: 42 });
  for (let i = 0; i < 10; i++) {
    assert.deepEqual(current(a), current(b));
    decide(a, 'nope');
    decide(b, 'nope');
  }
});

test('LIKE の上限（12枚）・SUPER LIKE の回数（2回）・終わり', () => {
  const d = createDraft(DRAFT, { seed: 7 });
  let supers = 0;
  while (!d.done) {
    const r = decide(d, canSuper(d) ? 'super' : 'like');
    assert.ok(r);
    if (r.action === 'super') supers++;
  }
  assert.equal(supers, DRAFT.supers);
  assert.equal(d.picks.length, DRAFT.maxPicks);
  assert.equal(current(d), null);
  assert.equal(d.picks.filter((p) => p.sup).length, DRAFT.supers);
});

test('同名カードは上限（2枚）を持つと出てこない・同じカードは続かない', () => {
  for (let seed = 1; seed < 30; seed++) {
    const d = createDraft(DRAFT, { seed });
    let prev = null;
    while (!d.done) {
      const c = current(d);
      assert.notEqual(c.id, prev);
      prev = c.id;
      decide(d, 'like');
    }
    const cnt = {};
    for (const p of d.picks) cnt[p.id] = (cnt[p.id] || 0) + 1;
    for (const n of Object.values(cnt)) assert.ok(n <= RULES.maxCopies);
  }
});

test('やり直しで 1 つ前にもどり、SUPER LIKE も返ってくる', () => {
  const d = createDraft(DRAFT, { seed: 9 });
  const first = current(d);
  decide(d, 'super');
  assert.equal(d.supers, DRAFT.supers - 1);
  undo(d);
  assert.equal(d.supers, DRAFT.supers);
  assert.equal(d.picks.length, 0);
  assert.deepEqual(current(d), first);
  assert.equal(d.undos, DRAFT.undos - 1);
});

test('NOPE だけだと 16 枚で終わる', () => {
  const d = createDraft(DRAFT, { seed: 3 });
  let n = 0;
  while (!d.done) {
    decide(d, 'nope');
    n++;
  }
  assert.equal(n, DRAFT.size);
  assert.equal(remaining(d), 0);
});

test('報酬カードは解放されるまで出会いに出ない', () => {
  assert.ok(!draftPool().some((c) => c.reward));
  assert.ok(draftPool(['witch']).some((c) => c.id === 'witch'));
  assert.ok(!draftPool().some((c) => c.token));
});

test('ボーナス出会いは持っている枚数も数える', () => {
  const owned = [{ id: 'slime' }, { id: 'slime' }];
  for (let seed = 1; seed < 40; seed++) {
    const d = createDraft(BONUS_DRAFT, { seed, owned });
    while (!d.done) {
      assert.notEqual(current(d).id, 'slime');
      decide(d, 'nope');
    }
  }
});

test('おまかせ編成は 10 枚・同名 2 枚まで。足りなければ新人タロウで補充', () => {
  const d = createDraft(DRAFT, { seed: 11 });
  while (!d.done) decide(d, canSuper(d) ? 'super' : 'like');
  const keys = autoPick(d.picks);
  assert.equal(keys.length, RULES.deckSize);
  const deck = buildDeck(d.picks, keys);
  assert.equal(deck.length, RULES.deckSize);
  assert.deepEqual(deckProblems(deck), []);
  const small = buildDeck(d.picks.slice(0, 4), d.picks.slice(0, 4).map((p) => p.k));
  assert.equal(small.length, RULES.deckSize);
  assert.equal(small.filter((c) => c.filler).length, 6);
  assert.equal(curveOf(deck).reduce((a, b) => a + b, 0), RULES.deckSize);
  assert.equal(Object.values(tagsOf(deck)).reduce((a, b) => a + b, 0), RULES.deckSize);
});

test('すべてのカードに説明文・写真・タグ・SUPER強化がある', () => {
  for (const c of CARDS) {
    const d = describeCard(c.id);
    assert.ok(Array.isArray(d.lines));
    assert.ok(c.art?.img, `${c.id} art`);
    assert.ok(c.quote, `${c.id} quote`);
    assert.ok(TAGS[c.tag], `${c.id} tag`);
    assert.ok(c.cost >= 1 && c.cost <= 5, `${c.id} cost 1..5`);
    if (c.type === 'spell') assert.ok(d.lines.length > 0, `${c.id} spell text`);
    assert.ok(Number.isFinite(cardValue(c.id)));
  }
  for (const c of COLLECTIBLE) assert.ok(superText(c.id), `${c.id} super text`);
});

test('CPU のデッキは 10 枚・同名 2 枚まで・カードが存在する', () => {
  for (const cpu of CPUS) {
    const deck = cpuDeck(cpu);
    assert.equal(deck.length, RULES.deckSize, cpu.id);
    assert.deepEqual(deckProblems(deck), [], cpu.id);
    for (const c of deck) assert.ok(CARD_MAP[c.id], c.id);
    assert.ok(CARD_MAP[cpu.reward]?.reward, `${cpu.id} reward`);
  }
});

test('AI どうしの 5 ターン対戦が最後まで確実に進む（60 試合）', () => {
  let finished = 0;
  for (let seed = 1; seed <= 60; seed++) {
    const rnd = mulberry32(seed);
    const a = CPUS[seed % CPUS.length];
    const b = CPUS[(seed * 7 + 3) % CPUS.length];
    const st = createBattle({ decks: [cpuDeck(a), cpuDeck(b)], first: seed % 2, rnd });
    for (let t = 0; t < RULES.turns; t++) {
      beginTurn(st);
      const p0 = planTurn(st, 0, ['easy', 'normal', 'hard'][seed % 3], rnd);
      const p1 = planTurn(st, 1, ['easy', 'normal', 'hard'][(seed + 1) % 3], rnd);
      resolveTurn(st, [p0, p1]);
    }
    assert.notEqual(st.winner, null, `seed ${seed} は 5 ターンで決着する`);
    finished++;
  }
  assert.equal(finished, 60);
});
