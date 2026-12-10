import test from 'node:test';
import assert from 'node:assert/strict';

import { RULES } from '../js/rules.js';
import { CARDS, cardStats } from '../js/cards.js';
import {
  createBattle, beginTurn, playCard, endTurn, attackPhase, passTurn, targetsFor, surrender,
} from '../js/engine.js';
import { mulberry32 } from '../js/util.js';

const card = (id, sup = false, k) => ({ id, sup, k: k || `${id}-${Math.random().toString(36).slice(2, 7)}` });
const deckOf = (id, n = 20) => Array.from({ length: n }, (_, i) => card(id, false, `${id}-${i}`));

/** 決まった手札・盤面で始める（先攻＝0、0 のターン中、エネルギー 7） */
function setup({ hand0 = [], hand1 = [], lanes0 = [], lanes1 = [], energy = 7 } = {}) {
  const st = createBattle({ decks: [deckOf('slime'), deckOf('slime')], first: 0, rnd: mulberry32(1) });
  st.players[0].hand = hand0.map((id) => (typeof id === 'string' ? card(id) : id));
  st.players[1].hand = hand1.map((id) => (typeof id === 'string' ? card(id) : id));
  beginTurn(st);
  st.players[0].energy = energy;
  st.players[0].maxEnergy = energy;
  // 盤面を直接置く（0 のユニットは 0 のターン中に出したことにする）
  const put = (pi, list) => list.forEach((id, lane) => {
    if (!id) return;
    const saveActive = st.active;
    st.active = pi;
    const p = st.players[pi];
    const c = typeof id === 'string' ? card(id) : id;
    p.hand.push(c);
    p.energy = 99;
    playCard(st, pi, p.hand.length - 1, { kind: 'lane', lane });
    st.active = saveActive;
  });
  put(0, lanes0);
  put(1, lanes1);
  st.players[0].energy = energy;
  st.players[1].energy = 0;
  st.ev = [];
  return st;
}

const play = (st, idx, target) => playCard(st, st.active, idx, target);
const lane = (l) => ({ kind: 'lane', lane: l });

test('開始時の手札と山札', () => {
  const st = createBattle({ decks: [deckOf('slime'), deckOf('goblin')], first: 1, rnd: mulberry32(2) });
  assert.equal(st.players[1].hand.length, RULES.startHand[0]);
  assert.equal(st.players[0].hand.length, RULES.startHand[1]);
  assert.equal(st.players[1].deck.length, 20 - RULES.startHand[0]);
  const ev = beginTurn(st);
  assert.equal(st.players[1].energy, 1);
  assert.equal(st.players[1].hand.length, RULES.startHand[0], '先攻の 1 ターン目は引かない');
  assert.ok(ev.some((e) => e.t === 'turn'));
  endTurn(st);
  assert.equal(st.active, 0);
  assert.equal(st.players[0].energy, 1);
  assert.equal(st.players[0].hand.length, RULES.startHand[1] + 1, '後攻の 1 ターン目は引く');
});

test('エネルギーは毎ターン +1 で上限で止まる', () => {
  const st = createBattle({ decks: [deckOf('slime'), deckOf('slime')], rnd: mulberry32(3) });
  beginTurn(st);
  for (let i = 0; i < 20; i++) endTurn(st);
  assert.equal(st.players[0].maxEnergy, RULES.energyCap);
});

test('ユニットは出したターンに攻撃し、空きレーンなら相手に当たる', () => {
  const st = setup({ hand0: ['goblin'] });
  play(st, 0, lane(1));
  endTurn(st);
  assert.equal(st.players[1].hp, 20 - 2);
});

test('正面に敵がいればユニットに当たり、反撃はない', () => {
  const st = setup({ hand0: ['bear'], lanes1: ['pebble'] });
  play(st, 0, lane(0));
  attackPhase(st);
  const pebble = st.players[1].lanes[0];
  assert.equal(pebble.hp, 1);
  assert.equal(st.players[1].hp, 20);
  assert.equal(st.players[0].lanes[0].hp, 4);
});

test('飛行は正面の敵を無視する', () => {
  const st = setup({ hand0: ['ghost'], lanes1: ['pebble'] });
  play(st, 0, lane(0));
  attackPhase(st);
  assert.equal(st.players[1].hp, 17);
  assert.equal(st.players[1].lanes[0].hp, 4);
});

test('貫通はあまったダメージを相手に与える', () => {
  const st = setup({ hand0: ['boar'], lanes1: ['goblin'] });
  play(st, 0, lane(0));
  attackPhase(st);
  assert.equal(st.players[1].lanes[0], null);
  assert.equal(st.players[1].hp, 20 - 3);
});

test('バリアは最初のダメージを 0 にする', () => {
  const st = setup({ hand0: ['bear'], lanes1: ['knight'] });
  play(st, 0, lane(0));
  attackPhase(st);
  const k = st.players[1].lanes[0];
  assert.equal(k.hp, 5);
  assert.equal(k.shield, false);
});

test('装甲はダメージを 1 減らす', () => {
  const st = setup({ hand0: ['bear'], lanes1: ['crab'] });
  play(st, 0, lane(0));
  attackPhase(st);
  assert.equal(st.players[1].lanes[0].hp, 1);
});

test('吸収は与えたダメージ分回復（倒した分を超えない）', () => {
  const st = setup({ hand0: ['vampire'], lanes1: ['goblin'] });
  st.players[0].hp = 10;
  play(st, 0, lane(0));
  attackPhase(st);
  assert.equal(st.players[0].hp, 11);
});

test('毒はダメージを与えた敵を倒す', () => {
  const st = setup({ hand0: ['spider'], lanes1: ['golem'] });
  play(st, 0, lane(2));
  attackPhase(st);
  assert.equal(st.players[1].lanes[2], null);
});

test('毒も装甲で 0 になれば倒せない', () => {
  const st = setup({ hand0: ['spider'], lanes1: ['crab'] });
  play(st, 0, lane(0));
  attackPhase(st);
  assert.ok(st.players[1].lanes[0]);
});

test('連撃は 2 回攻撃し、倒したら 2 回目は相手に当たる', () => {
  const st = setup({ hand0: ['ninja'], lanes1: ['goblin'] });
  play(st, 0, lane(0));
  attackPhase(st);
  assert.equal(st.players[1].lanes[0], null);
  assert.equal(st.players[1].hp, 18);
});

test('なぎ払いはとなりの敵にも当たる', () => {
  const st = setup({ hand0: ['swordmaster'], lanes1: ['slime', 'slime', 'slime'] });
  play(st, 0, lane(1));
  attackPhase(st);
  assert.deepEqual(st.players[1].lanes, [null, null, null]);
});

test('成長・再生はターンのはじめに効く', () => {
  const st = setup({ lanes0: ['chick', 'treant'] });
  st.players[0].lanes[1].hp = 1;
  endTurn(st); // 相手のターンへ
  endTurn(st); // 自分のターンへ
  const chick = st.players[0].lanes[0];
  assert.equal(chick.atk, 1);
  assert.equal(chick.hp, 3);
  assert.equal(st.players[0].lanes[1].hp, 5);
});

test('火の玉は敵ユニットにダメージ。対象がいないと使えない', () => {
  const st = setup({ hand0: ['fireball'], lanes1: [null, 'bear'] });
  assert.deepEqual(targetsFor(st, 0, 0), [{ kind: 'enemy', lane: 1 }]);
  play(st, 0, { kind: 'enemy', lane: 1 });
  assert.equal(st.players[1].lanes[1].hp, 1);
  const st2 = setup({ hand0: ['fireball'] });
  assert.deepEqual(targetsFor(st2, 0, 0), []);
});

test('氷の矢で凍結した敵は次の攻撃をしない', () => {
  const st = setup({ hand0: ['icearrow'], lanes1: ['bear'] });
  play(st, 0, { kind: 'enemy', lane: 0 });
  const bear = st.players[1].lanes[0];
  assert.equal(bear.frozen, true);
  endTurn(st);
  endTurn(st); // 相手の攻撃（凍結で休み）→ 自分のターン
  assert.equal(st.players[0].hp, 20);
  assert.equal(bear.frozen, false);
});

test('封印のおふだはバリアがあっても倒す', () => {
  const st = setup({ hand0: ['seal'], lanes1: ['knight'] });
  play(st, 0, { kind: 'enemy', lane: 0 });
  assert.equal(st.players[1].lanes[0], null);
});

test('いやしの泉は回復して 1 枚引く。上限をこえない', () => {
  const st = setup({ hand0: ['spring'] });
  st.players[0].hp = 18;
  const before = st.players[0].hand.length;
  play(st, 0, { kind: 'none' });
  assert.equal(st.players[0].hp, 20);
  assert.equal(st.players[0].hand.length, before);
});

test('援軍のラッパは空きレーンすべてにへいしを出す', () => {
  const st = setup({ hand0: ['trumpet'], lanes0: [null, 'slime'] });
  play(st, 0, { kind: 'none' });
  assert.equal(st.players[0].lanes[0].id, 'soldier');
  assert.equal(st.players[0].lanes[1].id, 'slime');
  assert.equal(st.players[0].lanes[2].id, 'soldier');
});

test('登場時の効果：オオカミ・見習い魔法使い・錬金術師・弓使い', () => {
  const st = setup({ hand0: ['wolf', 'apprentice', 'alchemist', 'archer'], lanes1: ['bear'], energy: 99 });
  play(st, 0, lane(1)); // wolf → 子オオカミは左
  assert.equal(st.players[0].lanes[0].id, 'pup');
  play(st, 0, lane(0)); // apprentice を左に（子オオカミと入れ替え）→ 正面のクマに 2
  assert.equal(st.players[1].lanes[0].hp, 2);
  play(st, 0, lane(2)); // alchemist → となりのオオカミ +1/+1
  assert.equal(st.players[0].lanes[1].atk, 3);
  play(st, 0, lane(2)); // archer で錬金術師と入れ替え → 相手に 2
  assert.equal(st.players[1].hp, 18);
});

test('フェニックスは倒れると手札にもどる', () => {
  const st = setup({ hand0: ['fireball'], hand1: [], lanes1: ['phoenix'] });
  const before = st.players[1].hand.length;
  play(st, 0, { kind: 'enemy', lane: 0 });
  assert.equal(st.players[1].lanes[0], null);
  assert.equal(st.players[1].hand.length, before + 1);
  assert.equal(st.players[1].hand.at(-1).id, 'phoenix');
});

test('自分のユニットがいるレーンに出すと入れ替わる', () => {
  const st = setup({ hand0: ['bear'], lanes0: ['goblin'] });
  play(st, 0, lane(0));
  assert.equal(st.players[0].lanes[0].id, 'bear');
  assert.ok(st.players[0].grave.some((c) => c.id === 'goblin'));
});

test('山札が尽きると疲労ダメージ', () => {
  const st = setup();
  st.players[1].deck = [];
  endTurn(st);
  assert.equal(st.players[1].hp, 19);
  endTurn(st);
  endTurn(st);
  assert.equal(st.players[1].hp, 17);
});

test('手札があふれたカードは捨て札', () => {
  const st = setup();
  const p1 = st.players[1];
  while (p1.hand.length < RULES.handMax) p1.hand.push(card('slime'));
  const ev = endTurn(st);
  assert.ok(ev.some((e) => e.t === 'burn'));
  assert.equal(p1.hand.length, RULES.handMax);
});

test('HP が 0 で決着。決着後は何もしない', () => {
  const st = setup({ hand0: ['thunder'] });
  st.players[1].hp = 2;
  const ev = play(st, 0, { kind: 'none' });
  assert.equal(st.winner, 0);
  assert.ok(ev.some((e) => e.t === 'end'));
  assert.deepEqual(endTurn(st), []);
});

test('降参', () => {
  const st = setup();
  surrender(st, 0);
  assert.equal(st.winner, 1);
});

test('ターン上限では HP の多いほうが勝つ', () => {
  const st = setup();
  st.turn = RULES.turnLimit;
  st.players[0].hp = 5;
  st.players[1].hp = 3;
  attackPhase(st);
  passTurn(st);
  assert.equal(st.winner, 0);
});

test('SUPER LIKE の強化が数値に入る', () => {
  assert.equal(cardStats('goblin', true).atk, 3);
  assert.ok(cardStats('slime', true).kw.includes('regen'));
  assert.equal(cardStats('blizzard', true).cost, 3);
  assert.equal(cardStats('fireball', true).fx[0].n, 4);
  assert.deepEqual([cardStats('courage', true).fx[0].a, cardStats('courage', true).fx[0].h], [3, 2]);
  assert.equal(cardStats('spring', true).fx[0].n, 7);
});

test('すべてのカードの効果が動く（1 枚ずつ出してみる）', () => {
  for (const c of CARDS) {
    const st = setup({ hand0: [c.id], lanes0: [null, 'slime'], lanes1: ['bear', 'knight'], energy: 99 });
    for (const sup of [false, true]) {
      st.players[0].hand = [card(c.id, sup)];
      st.players[0].energy = 99;
      const ts = targetsFor(st, 0, 0);
      assert.ok(ts.length > 0, `${c.id} を出せる`);
      play(st, 0, ts[0]);
    }
  }
});
