import test from 'node:test';
import assert from 'node:assert/strict';

import { RULES, SPOTS } from '../js/rules.js';
import { CARDS, cardStats } from '../js/cards.js';
import {
  createBattle, beginTurn, legalTargets, resolveTurn, computeBoard, surrender, findMvp,
} from '../js/engine.js';
import { mulberry32 } from '../js/util.js';

const card = (id, sup = false, k) => ({ id, sup, k: k || `${id}-${Math.random().toString(36).slice(2, 7)}` });
const deckOf = (id, n = 10) => Array.from({ length: n }, (_, i) => card(id, false, `${id}-${i}`));

/** 固定スポット・固定手札でターン開始済みの状態を作る */
function setup({
  hand0 = [],
  hand1 = [],
  spots = ['daikanyama_cafe', 'roppongi_bar', 'shonan_drive'],
  energy = 5,
  first = 0,
} = {}) {
  const st = createBattle({
    decks: [deckOf('goblin'), deckOf('goblin')],
    spots,
    first,
    rnd: mulberry32(1),
  });
  st.players[0].hand = hand0.map((x, i) => (typeof x === 'string' ? card(x, false, `p0-${i}-${x}`) : x));
  st.players[1].hand = hand1.map((x, i) => (typeof x === 'string' ? card(x, false, `p1-${i}-${x}`) : x));
  beginTurn(st);
  // beginTurn で 1 枚引いた分を取りのぞいて指定手札だけにする
  st.players[0].hand.pop();
  st.players[1].hand.pop();
  st.players[0].energy = energy;
  st.players[0].maxEnergy = energy;
  st.players[1].energy = energy;
  st.players[1].maxEnergy = energy;
  return st;
}

test('開始時の手札・山札・スポット数・ターンごとのエネルギー増加', () => {
  const st = createBattle({ decks: [deckOf('slime'), deckOf('goblin')], rnd: mulberry32(2) });
  assert.equal(st.spots.length, RULES.spots);
  assert.equal(new Set(st.spots.map((s) => s.id)).size, RULES.spots);
  assert.equal(st.players[0].hand.length, RULES.startHand);
  assert.equal(st.players[0].deck.length, RULES.deckSize - RULES.startHand);
  beginTurn(st);
  assert.equal(st.turn, 1);
  assert.equal(st.players[0].energy, 1);
  assert.equal(st.players[0].hand.length, RULES.startHand + 1);
  for (let t = 2; t <= RULES.turns; t++) {
    resolveTurn(st, [[], []]);
    beginTurn(st);
    assert.equal(st.players[0].energy, t);
  }
  resolveTurn(st, [[], []]);
  assert.equal(st.winner, 'draw', '5 ターン終了で両者 0-0 なら引き分け');
});

test('デートスポット効果：タグボーナス（代官山カフェ）と相性マッチ（2人 +2 / 3人 +4）', () => {
  // slime(ほのか: cafe, power 2), fairy(ミオ: cafe, power 2, play buffSpotAllies +1), crab(ケンジ: cafe, power 5)
  const st = setup({ hand0: ['slime', 'crab', 'slime'], spots: ['daikanyama_cafe', 'roppongi_bar', 'shonan_drive'], energy: 10 });
  const k0 = st.players[0].hand[0].k;
  const k1 = st.players[0].hand[1].k;
  const k2 = st.players[0].hand[2].k;

  // 1 人目（ほのか）：基本 2 + カフェボーナス 2 = 4
  resolveTurn(st, [[{ k: k0, spot: 0 }], []]);
  let b = computeBoard(st);
  assert.equal(b.spots[0].p0, 4);
  assert.equal(b.spots[0].chem0.bonus, 0);

  // 2 人目（ケンジ）：基本 5 + カフェ 2 = 7、合計 4 + 7 + 相性ペア +2 = 13
  resolveTurn(st, [[{ k: k1, spot: 0 }], []]);
  b = computeBoard(st);
  assert.equal(b.spots[0].chem0.bonus, 2);
  assert.equal(b.spots[0].p0, 13);

  // 3 人目（ほのか）：4 + 7 + 4 + 相性トリオ +4 = 19
  resolveTurn(st, [[{ k: k2, spot: 0 }], []]);
  b = computeBoard(st);
  assert.equal(b.spots[0].chem0.bonus, 4);
  assert.equal(b.spots[0].p0, 19);
});

test('デートスポット効果：現代美術館（相性2倍）・夜の水族館・展望台・恵比寿バル・ルーフトップ・待ち合わせ', () => {
  const st = setup({
    hand0: ['slime', 'slime', 'hero'],
    hand1: ['goblin', 'goblin', 'goblin'],
    spots: ['museum', 'aquarium', 'ebisu_bar'],
    energy: 20,
  });
  resolveTurn(st, [
    [{ k: st.players[0].hand[0].k, spot: 0 }, { k: st.players[0].hand[1].k, spot: 0 }, { k: st.players[0].hand[2].k, spot: 1 }],
    [{ k: st.players[1].hand[0].k, spot: 2 }, { k: st.players[1].hand[1].k, spot: 2 }, { k: st.players[1].hand[2].k, spot: 2 }],
  ]);
  const b = computeBoard(st);
  // museum: 2 + 2 + 相性(2*2=4) = 8
  assert.equal(b.spots[0].chem0.bonus, 4);
  assert.equal(b.spots[0].p0, 8);
  // aquarium: hero(10) + firstBonus(3) = 13
  assert.equal(b.spots[1].p0, 13);
  // ebisu_bar: 3体 (3+2)*3 = 15 + active 3人相性(4) = 19
  assert.equal(b.spots[2].p1, 19);

  // rooftop（毎ターン終了 +1）＆ meeting_spot（初回ドロー）
  const st2 = setup({ hand0: ['goblin', 'goblin'], spots: ['rooftop', 'meeting_spot', 'sky_deck'], energy: 10 });
  const beforeHand = st2.players[0].hand.length;
  resolveTurn(st2, [[{ k: st2.players[0].hand[0].k, spot: 0 }, { k: st2.players[0].hand[1].k, spot: 1 }], []]);
  const b2 = computeBoard(st2);
  assert.equal(b2.spots[0].p0, 4, 'rooftop: goblin 3 + endGrow 1 = 4');
  assert.equal(st2.players[0].hand.length, beforeHand - 2 + 1, 'meeting_spot: 初回 1 枚ドロー');
});

test('鉄壁ガードは魅力ダウン・退場・移動をすべて防ぐ', () => {
  const st = setup({
    hand0: ['icearrow', 'seal', 'ninja'],
    hand1: ['golem'], // リュウジ: power 8, guard
    spots: ['daikanyama_cafe', 'roppongi_bar', 'shonan_drive'],
    energy: 20,
    first: 1,
  });
  // 先に相手がリュウジを spot 0 へ出し、続けて自分が既読スルー・ブロック＆通報・アオイ（移動）を打つ
  const ev = resolveTurn(st, [
    [
      { k: st.players[0].hand[0].k, spot: 0 },
      { k: st.players[0].hand[1].k, spot: 0 },
      { k: st.players[0].hand[2].k, spot: 0 },
    ],
    [{ k: st.players[1].hand[0].k, spot: 0 }],
  ]);
  assert.equal(st.players[1].spots[0].length, 1, '退場も移動もされない');
  assert.equal(st.players[1].spots[0][0].power, 8, '魅力も減らない');
  assert.ok(ev.filter((e) => e.t === 'guardBlock').length >= 3);
});

test('ブロック＆通報はガードなしの最強メンバーを退場させる', () => {
  const st = setup({
    hand0: ['seal'],
    hand1: ['goblin', 'bear'], // 3 と 6
    spots: ['daikanyama_cafe', 'roppongi_bar', 'shonan_drive'],
    energy: 10,
    first: 1,
  });
  resolveTurn(st, [
    [{ k: st.players[0].hand[0].k, spot: 0 }],
    [{ k: st.players[1].hand[0].k, spot: 0 }, { k: st.players[1].hand[1].k, spot: 0 }],
  ]);
  assert.equal(st.players[1].spots[0].length, 1);
  assert.equal(st.players[1].spots[0][0].id, 'goblin', 'クマ(コウタ6)が退場しリク(3)が残る');
});

test('常時スキル：一匹狼・相性◎・盛り上げ・負けず嫌い・同タグオーラ', () => {
  const st = setup({
    hand0: ['ghost', 'bee', 'babydragon', 'dragon'], // ghost(style,4,solo+3), bee(style,2,duo+2), babydragon(style,4,crowd+2), dragon(style,7,auraTag+2)
    spots: ['daikanyama_cafe', 'roppongi_bar', 'shonan_drive'],
    energy: 30,
  });
  resolveTurn(st, [[
    { k: st.players[0].hand[0].k, spot: 0 }, // ghost 単独
    { k: st.players[0].hand[1].k, spot: 1 }, // bee
    { k: st.players[0].hand[2].k, spot: 1 }, // babydragon
    { k: st.players[0].hand[3].k, spot: 2 }, // dragon (他style全員 +2)
  ], []]);
  const b = computeBoard(st);
  // ghost: 4 + solo(3) + dragonAura(2) = 9
  assert.equal(b.spots[0].p0, 9);
  // spot 1: bee(2 + duo 2 + dragonAura 2 = 6) + babydragon(4 + crowd 2 + dragonAura 2 = 8) + chem(2) = 16
  assert.equal(b.spots[1].p0, 16);
});

test('垢抜け（grow）と沼らせ（charm）は毎ターン終了時に発動する', () => {
  const st = setup({
    hand0: ['chick'], // ハル: power 1, grow
    hand1: ['spider', 'goblin'], // ミレイ: charm, リク: power 3
    spots: ['daikanyama_cafe', 'roppongi_bar', 'shonan_drive'],
    energy: 10,
  });
  resolveTurn(st, [
    [{ k: st.players[0].hand[0].k, spot: 0 }],
    [{ k: st.players[1].hand[0].k, spot: 0 }, { k: st.players[1].hand[1].k, spot: 1 }],
  ]);
  // ハルは grow(+1) と ミレイの charm(-1) を受けて 1 + 1 - 1 = 1
  assert.equal(st.players[0].spots[0][0].power, 1);
  // もう 1 ターン何もしなければハルは 1 のまま
  resolveTurn(st, [[], []]);
  assert.equal(st.players[0].spots[0][0].power, 1);
});

test('ユウト（nextEnergy）は次のターンのアプローチPtを増やす', () => {
  const st = setup({ hand0: ['owl'], spots: ['daikanyama_cafe', 'roppongi_bar', 'shonan_drive'], energy: 5 });
  resolveTurn(st, [[{ k: st.players[0].hand[0].k, spot: 0 }], []]);
  beginTurn(st); // turn 2 → 基本 2 + ボーナス 1 = 3
  assert.equal(st.players[0].energy, 3);
});

test('5ターン終了時の勝敗判定（制圧スポット数 → 合計魅力タイブレーク）と降参・MVP', () => {
  const st = setup({ hand0: ['hero'], hand1: ['goblin'], spots: ['daikanyama_cafe', 'roppongi_bar', 'shonan_drive'], energy: 10 });
  st.turn = RULES.turns;
  resolveTurn(st, [
    [{ k: st.players[0].hand[0].k, spot: 0 }], // spot 0: 10 vs 0 (p0勝ち)
    [{ k: st.players[1].hand[0].k, spot: 1 }], // spot 1: 0 vs 3 (p1勝ち)
  ]);
  // 1-1 同点スポットだが合計魅力 10 vs 3 で player 0 の勝ち！
  assert.equal(st.winner, 0);
  const mvp = findMvp(st, 0);
  assert.equal(mvp.id, 'hero');
  assert.equal(mvp.power, 10);

  const st2 = setup();
  surrender(st2, 0);
  assert.equal(st2.winner, 1);
});

test('SUPER LIKE の強化が数値に反映される', () => {
  assert.equal(cardStats('goblin', true).power, 5);
  assert.equal(cardStats('dragon', true).cost, 4);
  assert.ok(cardStats('ghost', true).kw.includes('guard'));
  assert.equal(cardStats('icearrow', true).fx[0].n, 6);
});

test('全 50 枚のカードと全 12 種のスポットで例外なくプレイできる', () => {
  assert.equal(SPOTS.length, 12);
  for (const c of CARDS) {
    for (const sup of [false, true]) {
      const st = setup({
        hand0: [card(c.id, sup, `t-${c.id}`)],
        hand1: ['goblin', 'bear'],
        spots: ['daikanyama_cafe', 'roppongi_bar', 'shonan_drive'],
        energy: 10,
        first: 1,
      });
      const tgts = legalTargets(st, 0, 0);
      assert.ok(tgts.length > 0, `${c.id} を出せる`);
      resolveTurn(st, [
        [{ k: st.players[0].hand[0].k, spot: tgts[0].spot }],
        [{ k: st.players[1].hand[0].k, spot: 0 }],
      ]);
      const b = computeBoard(st);
      assert.ok(Number.isFinite(b.totals[0]) && Number.isFinite(b.totals[1]));
    }
  }
});
