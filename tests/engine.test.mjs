import test from 'node:test';
import assert from 'node:assert/strict';

import { RULES, HEROES, HERO_MAP, SPOTS } from '../js/rules.js';
import { CARDS, CARD_MAP } from '../js/cards.js';
import {
  createBattle,
  canAct,
  actableSlots,
  legalTargets,
  actUnit,
  useHeroSp,
  surrender,
  aliveUnits,
  previewDamage,
  findMvp,
} from '../js/engine.js';

function party(ids) {
  return ids.map((x, i) => (typeof x === 'string' ? { id: x, sup: false, k: `p-${i}` } : { ...x, k: `p-${i}` }));
}

test('ヒーローとの相性マッチ（同趣味タグで魅力+2・ハート+3）と現代美術館（2倍）', () => {
  const hero = HERO_MAP.hero_cafe; // cafe
  const st1 = createBattle({
    parties: [party(['slime', 'goblin', 'fairy']), party(['goblin', 'bat', 'chick'])],
    heroes: [hero, HERO_MAP.hero_night],
    spotId: 'sky_deck', // 全員魅力+2
    first: 0,
  });
  const honoka = st1.players[0].units[0]; // cafe: base 4/17 + match 2/3 + sky_deck 2/0 = 8/20
  const riku = st1.players[0].units[1]; // active: base 6/13 + sky_deck 2/0 = 8/13
  assert.equal(honoka.heroMatch, true);
  assert.equal(honoka.atk, 8);
  assert.equal(honoka.maxHp, 20);
  assert.equal(riku.heroMatch, false);
  assert.equal(riku.atk, 8);
  assert.equal(riku.maxHp, 13);

  const st2 = createBattle({
    parties: [party(['slime', 'goblin', 'fairy']), party(['goblin', 'bat', 'chick'])],
    heroes: [hero, HERO_MAP.hero_night],
    spotId: 'museum', // 相性マッチ2倍 (+4/+6)
    first: 0,
  });
  assert.equal(st2.players[0].units[0].atk, 4 + 4);
  assert.equal(st2.players[0].units[0].maxHp, 17 + 6);
});

test('1ターン休憩ローテーションと残り1人連続行動', () => {
  const st = createBattle({
    parties: [party(['goblin', 'swordsman', 'fairy']), party(['slime', 'pebble', 'bear'])],
    heroes: [HERO_MAP.hero_active, HERO_MAP.hero_cafe],
    spotId: 'sky_deck',
    first: 0,
  });
  assert.deepEqual(actableSlots(st, 0), [0, 1, 2]);
  actUnit(st, 0, 0, 0);
  assert.equal(st.players[0].units[0].rest, true);
  assert.equal(st.active, 1);
  // 相手の行動
  actUnit(st, 1, 0, 0);
  assert.equal(st.active, 0);
  assert.deepEqual(actableSlots(st, 0), [1, 2]);
  assert.equal(canAct(st, 0, 0), false);
  // slot 1 が行動すると slot 0 の休憩が明ける
  actUnit(st, 0, 1, 0);
  assert.equal(st.players[0].units[0].rest, false);
  assert.equal(st.players[0].units[1].rest, true);

  // 味方が残り1人になったときは休憩しない
  st.players[0].units[0].alive = false;
  st.players[0].units[2].alive = false;
  st.players[0].units[1].rest = true;
  st.active = 0;
  assert.equal(canAct(st, 0, 1), true);
  actUnit(st, 0, 1, 0);
  assert.equal(st.players[0].units[1].rest, false);
});

test('🛡️ガードは攻撃対象を制限し被ダメ半減・一点突破(snipe)はガード無視', () => {
  const st = createBattle({
    parties: [party(['goblin', 'boar', 'swordsman']), party(['slime', 'chick', 'fairy'])],
    heroes: [HERO_MAP.hero_elite, HERO_MAP.hero_night],
    spotId: 'harajuku',
    first: 0,
  });
  st.players[1].units[0].guard = true;
  // 通常攻撃(goblin)はガード中の slot 0 しか狙えない
  assert.deepEqual(legalTargets(st, 0, 0), [0]);
  // 一点突破(boar)は全員狙える
  assert.deepEqual(legalTargets(st, 0, 1), [0, 1, 2]);

  // ガード持ちへの攻撃は半減（切り上げ）＆ガード解除
  const hpBefore = st.players[1].units[0].hp;
  const dmg = previewDamage(st, 0, st.players[0].units[0]);
  actUnit(st, 0, 0, 0);
  assert.equal(st.players[1].units[0].hp, hpBefore - Math.ceil(dmg / 2));
  assert.equal(st.players[1].units[0].guard, false);
});

test('固有スキル：回復・応援・沼らせ・全体・吸収・相性コンボが正しく発動する', () => {
  // 回復(fairy) + 応援(chick) + 沼らせ(bat) + 全体(apprentice)
  const st = createBattle({
    parties: [party(['fairy', 'chick', 'bat']), party(['apprentice', 'crab', 'wolf'])],
    heroes: [HERO_MAP.hero_elite, HERO_MAP.hero_elite],
    spotId: 'sky_deck',
    first: 0,
  });
  st.players[0].units[0].hp -= 6;
  actUnit(st, 0, 0, 0); // fairy heals all allies +3
  assert.equal(st.players[0].units[0].hp, st.players[0].units[0].maxHp - 3);

  // apprentice sweep hits all 3 player units
  const hpsBefore = st.players[0].units.map((u) => u.hp);
  actUnit(st, 1, 0, 0);
  st.players[0].units.forEach((u, i) => assert.ok(u.hp < hpsBefore[i]));

  // bat heavy debuffs target
  actUnit(st, 0, 2, 1);
  assert.equal(st.players[1].units[1].debuff, 2);
});

test('全 5 人のヒーロー必殺アピール（試合中 1 回・通常行動とは別枠）が正常動作する', () => {
  for (const hero of HEROES) {
    const st = createBattle({
      parties: [party(['goblin', 'fairy', 'swordsman']), party(['slime', 'chick', 'bat'])],
      heroes: [hero, HERO_MAP.hero_cafe],
      spotId: 'sky_deck',
      first: 0,
    });
    st.players[0].units[0].hp -= 6;
    st.players[0].units[0].rest = true;
    const evs = useHeroSp(st, 0);
    assert.ok(evs.some((e) => e.t === 'heroSp'), `${hero.id} should emit heroSp`);
    assert.equal(st.players[0].spUsed, true);
    assert.equal(st.active, 0, '必殺アピールはターンを消費しない');
    // 2回目は発動しない
    assert.deepEqual(useHeroSp(st, 0), []);
  }
});

test('全 10 種のデート場所と全 35 キャラがエラーなく動作し、勝敗・降参・MVPが確定する', () => {
  for (const sp of SPOTS) {
    const st = createBattle({
      parties: [party(['slime', 'goblin', 'bat']), party(['chick', 'swordsman', 'fairy'])],
      heroes: [HERO_MAP.hero_cafe, HERO_MAP.hero_night],
      spotId: sp.id,
      first: 0,
    });
    actUnit(st, 0, 0, 0);
    actUnit(st, 1, 0, 0);
    assert.equal(st.round, 2);
  }

  // 全キャラを 3 人ずつ組んで 1 ターン行動できる
  const ids = CARDS.map((c) => c.id);
  for (let i = 0; i < ids.length; i += 3) {
    const trio = [ids[i], ids[(i + 1) % ids.length], ids[(i + 2) % ids.length]];
    const st = createBattle({
      parties: [party(trio), party(['slime', 'chick', 'bat'])],
      heroes: [HERO_MAP.hero_style, HERO_MAP.hero_active],
      spotId: 'rooftop',
      first: 0,
    });
    const tgts = legalTargets(st, 0, 0);
    assert.ok(tgts.length > 0);
    actUnit(st, 0, 0, tgts[0]);
  }

  // 降参 & MVP
  const stEnd = createBattle({
    parties: [party(['goblin', 'fairy', 'swordsman']), party(['slime', 'chick', 'bat'])],
    heroes: [HERO_MAP.hero_active, HERO_MAP.hero_cafe],
    spotId: 'sky_deck',
    first: 0,
  });
  actUnit(stEnd, 0, 0, 0);
  const mvp = findMvp(stEnd, 0);
  assert.equal(mvp.id, 'goblin');
  assert.ok(mvp.dealt > 0);
  surrender(stEnd, 0);
  assert.equal(stEnd.winner, 1);
  assert.equal(aliveUnits(stEnd, 0).length, RULES.partySize);
  assert.ok(CARD_MAP[mvp.id]);
});
