// カードのデータ
//
// type   : unit（場に出るユニット）／ spell（呪文）
// role   : atk 攻撃 ／ def 防御 ／ sup 補助 ／ spl 呪文
// kw     : キーワード能力（rules.js の KEYWORDS）
// fx     : 効果。on = play（登場時）／ death（倒れたとき）／ start（自分のターン開始時）
//          呪文は on なし。target = enemy（敵ユニット 1 体）／ ally（味方ユニット 1 体）／なし
// sl     : SUPER LIKE で獲得したときの強化。atk / hp / cost / kw / n（最初の効果の数値）/ a,h（強化量）
// quote  : 出会いのときに出る「ひとこと」
// art    : 絵の指定（art.js）

import { RARITIES } from './rules.js';

export const CARDS = [
  // ---------------- N ----------------
  {
    id: 'slime', name: 'スライム', type: 'unit', role: 'def', rarity: 'N', cost: 1, atk: 1, hp: 3,
    sl: { kw: 'regen' }, quote: 'ぷるぷる。なかよくしてね',
    art: { b: 'blob', c: '#4fd18b', e: 'happy', m: 'smile', p: ['shine', 'blush'] },
  },
  {
    id: 'goblin', name: 'ゴブリン', type: 'unit', role: 'atk', rarity: 'N', cost: 1, atk: 2, hp: 1,
    sl: { atk: 1 }, quote: '先手必勝がモットーです',
    art: { b: 'bean', c: '#8cc63f', e: 'angry', m: 'fang', p: ['ears-pointy', 'club', 'loincloth'] },
  },
  {
    id: 'bat', name: 'コウモリ', type: 'unit', role: 'atk', rarity: 'N', cost: 1, atk: 1, hp: 1, kw: ['fly', 'drain'],
    sl: { atk: 1 }, quote: '夜型です。昼は寝てます',
    art: { b: 'round', c: '#7a5cc7', e: 'sly', m: 'fang', p: ['wings-bat', 'ears-cat'], float: true, small: true },
  },
  {
    id: 'chick', name: 'ひよこ', type: 'unit', role: 'sup', rarity: 'N', cost: 1, atk: 0, hp: 2, kw: ['grow'],
    sl: { atk: 1 }, quote: '大きくなったらドラゴンになる',
    art: { b: 'round', c: '#ffd447', e: 'round', m: 'beak', p: ['tuft', 'wings-tiny', 'feet-bird'], small: true },
  },
  {
    id: 'swordsman', name: '見習い剣士', type: 'unit', role: 'atk', rarity: 'N', cost: 2, atk: 3, hp: 2,
    sl: { kw: 'pierce' }, quote: 'いつか伝説になる予定',
    art: { b: 'bean', c: '#ffd9b8', e: 'round', m: 'grin', p: ['hair-spiky', 'sword', 'tunic'] },
  },
  {
    id: 'pebble', name: 'イシコロ', type: 'unit', role: 'def', rarity: 'N', cost: 2, atk: 1, hp: 4,
    sl: { kw: 'armor' }, quote: '動かざること石のごとし',
    art: { b: 'rock', c: '#a4a8b4', e: 'sleepy', m: 'flat', p: ['moss', 'cracks'] },
  },
  {
    id: 'wolf', name: 'オオカミ', type: 'unit', role: 'atk', rarity: 'N', cost: 2, atk: 2, hp: 2,
    fx: [{ on: 'play', op: 'summonAdj', token: 'pup' }],
    sl: { atk: 1, hp: 1 }, quote: '群れで行動するタイプ',
    art: { b: 'beast', c: '#8d97ad', e: 'angry', m: 'fang', p: ['ears-wolf', 'snout', 'mane'] },
  },
  {
    id: 'fairy', name: 'ようせい', type: 'unit', role: 'sup', rarity: 'N', cost: 2, atk: 1, hp: 2, kw: ['fly'],
    fx: [{ on: 'play', op: 'healHero', n: 2 }],
    sl: { n: 3 }, quote: 'ケガしたら言ってね',
    art: { b: 'bean', c: '#ffe1ec', e: 'round', m: 'smile', p: ['wings-fairy', 'hair-bob', 'wand', 'blush'], float: true, small: true },
  },
  {
    id: 'bee', name: 'ハチ', type: 'unit', role: 'atk', rarity: 'N', cost: 2, atk: 2, hp: 1, kw: ['fly'],
    sl: { kw: 'double' }, quote: 'ぶんぶん。刺すよ',
    art: { b: 'round', c: '#ffc928', e: 'angry', m: 'o', p: ['stripes', 'wings-bee', 'antenna', 'stinger'], float: true, small: true },
  },
  {
    id: 'crab', name: 'カニ', type: 'unit', role: 'def', rarity: 'N', cost: 3, atk: 2, hp: 3, kw: ['armor'],
    sl: { atk: 2 }, quote: 'ハサミには自信がある',
    art: { b: 'crab', c: '#ff6b4a', e: 'stalk', m: 'smile', p: ['claws'] },
  },
  {
    id: 'apprentice', name: '見習い魔法使い', type: 'unit', role: 'sup', rarity: 'N', cost: 3, atk: 2, hp: 2,
    fx: [{ on: 'play', op: 'dmgFront', n: 2 }],
    sl: { n: 1 }, quote: '呪文をかまずに言える',
    art: { b: 'bean', c: '#ffd9b8', e: 'round', m: 'o', p: ['hat-wizard', 'robe', 'staff'] },
  },
  {
    id: 'bear', name: 'クマ', type: 'unit', role: 'def', rarity: 'N', cost: 3, atk: 3, hp: 4,
    sl: { atk: 1, hp: 1 }, quote: '冬眠あけで腹ぺこ',
    art: { b: 'beast', c: '#a86a3d', e: 'dot', m: 'w', p: ['ears-bear', 'snout-bear', 'belly'] },
  },
  {
    id: 'boar', name: 'イノシシ', type: 'unit', role: 'atk', rarity: 'N', cost: 3, atk: 4, hp: 2, kw: ['pierce'],
    sl: { hp: 2 }, quote: '急には止まれない',
    art: { b: 'beast', c: '#9b6a4f', e: 'angry', m: 'flat', p: ['ears-small', 'snout-pig', 'tusks', 'speed'] },
  },
  {
    id: 'mushroom', name: 'キノコ', type: 'unit', role: 'sup', rarity: 'N', cost: 3, atk: 2, hp: 3,
    fx: [{ on: 'play', op: 'draw', n: 1 }],
    sl: { hp: 2 }, quote: '食べないでね',
    art: { b: 'mushroom', c: '#ff5d5d', e: 'round', m: 'smile', p: ['spots', 'blush'] },
  },
  {
    id: 'fireball', name: '火の玉', type: 'spell', role: 'spl', rarity: 'N', cost: 2, target: 'enemy',
    fx: [{ op: 'dmgTarget', n: 3 }],
    sl: { n: 1 }, quote: '熱いのでご注意ください',
    art: { s: 'fire' },
  },
  {
    id: 'spring', name: 'いやしの泉', type: 'spell', role: 'spl', rarity: 'N', cost: 2,
    fx: [{ op: 'healHero', n: 4 }, { op: 'draw', n: 1 }],
    sl: { n: 3 }, quote: '飲むと元気がわいてくる',
    art: { s: 'spring' },
  },
  {
    id: 'thunder', name: 'いなずま', type: 'spell', role: 'spl', rarity: 'N', cost: 1,
    fx: [{ op: 'dmgHero', n: 2 }],
    sl: { n: 1 }, quote: 'おへそを隠して',
    art: { s: 'bolt' },
  },
  {
    id: 'courage', name: '勇気のうた', type: 'spell', role: 'spl', rarity: 'N', cost: 1, target: 'ally',
    fx: [{ op: 'buffTarget', a: 2, h: 1 }],
    sl: { a: 1, h: 1 }, quote: 'ラララ、勇気りんりん',
    art: { s: 'song' },
  },

  // ---------------- R ----------------
  {
    id: 'spider', name: '毒グモ', type: 'unit', role: 'atk', rarity: 'R', cost: 3, atk: 1, hp: 2, kw: ['poison'],
    sl: { hp: 2 }, quote: 'かまれたら一大事',
    art: { b: 'spider', c: '#5b3f8c', e: 'many', m: 'fang', p: ['skull-mark'] },
  },
  {
    id: 'knight', name: '騎士', type: 'unit', role: 'def', rarity: 'R', cost: 4, atk: 3, hp: 5, kw: ['barrier'],
    sl: { atk: 2 }, quote: '姫を守るのが仕事です',
    art: { b: 'bean', c: '#c9d3e6', e: 'visor', m: 'none', p: ['helmet', 'plume', 'shield', 'armor'] },
  },
  {
    id: 'archer', name: '弓使い', type: 'unit', role: 'atk', rarity: 'R', cost: 3, atk: 2, hp: 3,
    fx: [{ on: 'play', op: 'dmgHero', n: 2 }],
    sl: { atk: 1 }, quote: '百発九十九中',
    art: { b: 'bean', c: '#ffd9b8', e: 'wink', m: 'smile', p: ['hood-green', 'bow', 'quiver'] },
  },
  {
    id: 'owl', name: 'フクロウ', type: 'unit', role: 'sup', rarity: 'R', cost: 3, atk: 2, hp: 2, kw: ['fly'],
    fx: [{ on: 'play', op: 'draw', n: 1 }],
    sl: { hp: 2 }, quote: '夜ふかしは得意',
    art: { b: 'round', c: '#9a7652', e: 'owl', m: 'beak', p: ['ears-tuft', 'wings-feather', 'belly-owl', 'glasses'] },
  },
  {
    id: 'ghost', name: 'ゴースト', type: 'unit', role: 'atk', rarity: 'R', cost: 3, atk: 3, hp: 2, kw: ['fly'],
    sl: { kw: 'barrier' }, quote: 'すりぬけるのが趣味',
    art: { b: 'ghost', c: '#eef2ff', e: 'hollow', m: 'open', p: ['wisp'], float: true },
  },
  {
    id: 'treant', name: 'トレント', type: 'unit', role: 'def', rarity: 'R', cost: 4, atk: 2, hp: 5, kw: ['regen'],
    sl: { atk: 2 }, quote: '千年ここに立っている',
    art: { b: 'tree', c: '#8a5a35', e: 'sleepy', m: 'flat', p: ['leaves', 'branches'] },
  },
  {
    id: 'vampire', name: '吸血鬼', type: 'unit', role: 'atk', rarity: 'R', cost: 4, atk: 4, hp: 4, kw: ['drain'],
    sl: { kw: 'fly' }, quote: 'トマトジュースで我慢中',
    art: { b: 'bean', c: '#e8e2f0', e: 'sly', m: 'fang', p: ['hair-slick', 'cape', 'collar'] },
  },
  {
    id: 'ninja', name: '忍者', type: 'unit', role: 'atk', rarity: 'R', cost: 3, atk: 2, hp: 2, kw: ['double'],
    sl: { hp: 2 }, quote: '影のように、速く',
    art: { b: 'bean', c: '#ffd9b8', e: 'angry', m: 'none', p: ['ninja-mask', 'scarf', 'kunai'] },
  },
  {
    id: 'alchemist', name: '錬金術師', type: 'unit', role: 'sup', rarity: 'R', cost: 4, atk: 3, hp: 3,
    fx: [{ on: 'play', op: 'buffAdj', a: 1, h: 1 }],
    sl: { a: 1, h: 1 }, quote: '鉛を金に変えたい',
    art: { b: 'bean', c: '#ffd9b8', e: 'goggles', m: 'grin', p: ['hair-messy', 'coat', 'flask'] },
  },
  {
    id: 'icearrow', name: '氷の矢', type: 'spell', role: 'spl', rarity: 'R', cost: 2, target: 'enemy',
    fx: [{ op: 'dmgTarget', n: 1 }, { op: 'freezeTarget' }],
    sl: { n: 2 }, quote: 'つめたさで足どめ',
    art: { s: 'ice' },
  },
  {
    id: 'blizzard', name: 'ふぶき', type: 'spell', role: 'spl', rarity: 'R', cost: 4,
    fx: [{ op: 'dmgEnemyUnits', n: 2 }],
    sl: { cost: -1 }, quote: 'みんなまとめて冷え冷え',
    art: { s: 'blizzard' },
  },
  {
    id: 'trumpet', name: '援軍のラッパ', type: 'spell', role: 'spl', rarity: 'R', cost: 3,
    fx: [{ op: 'summonEmpty', token: 'soldier' }],
    sl: { cost: -1 }, quote: 'パッパカパーン！',
    art: { s: 'trumpet' },
  },

  // ---------------- SR ----------------
  {
    id: 'babydragon', name: 'ドラゴンの子', type: 'unit', role: 'atk', rarity: 'SR', cost: 4, atk: 4, hp: 3, kw: ['fly'],
    fx: [{ on: 'play', op: 'dmgFront', n: 1 }],
    sl: { n: 2 }, quote: '火はまだ小さいけど',
    art: { b: 'dragon', c: '#ff8a3d', e: 'round', m: 'grin', p: ['horns-small', 'wings-dragon', 'belly', 'tail'], small: true },
  },
  {
    id: 'archmage', name: '大魔導士', type: 'unit', role: 'sup', rarity: 'SR', cost: 5, atk: 3, hp: 4,
    fx: [{ on: 'play', op: 'dmgEnemyUnits', n: 2 }],
    sl: { hp: 2 }, quote: '本は千冊読みました',
    art: { b: 'bean', c: '#ffd9b8', e: 'sleepy', m: 'beard', p: ['hat-wizard-big', 'robe-star', 'staff-orb', 'beard'] },
  },
  {
    id: 'golem', name: 'ゴーレム', type: 'unit', role: 'def', rarity: 'SR', cost: 5, atk: 4, hp: 6, kw: ['armor'],
    sl: { atk: 2 }, quote: '…………（無口）',
    art: { b: 'golem', c: '#8f8a7e', e: 'glow', m: 'none', p: ['runes', 'moss'] },
  },
  {
    id: 'priestess', name: '聖女', type: 'unit', role: 'sup', rarity: 'SR', cost: 4, atk: 2, hp: 4,
    fx: [{ on: 'start', op: 'healHero', n: 2 }],
    sl: { n: 1 }, quote: '祈りはきっと届きます',
    art: { b: 'bean', c: '#ffe3cc', e: 'closed', m: 'smile', p: ['veil', 'halo', 'robe-white', 'blush'] },
  },
  {
    id: 'swordmaster', name: '剣聖', type: 'unit', role: 'atk', rarity: 'SR', cost: 5, atk: 5, hp: 4, kw: ['sweep'],
    sl: { kw: 'pierce' }, quote: 'ひと振りで三つ斬る',
    art: { b: 'bean', c: '#ffd9b8', e: 'closed-calm', m: 'flat', p: ['hair-topknot', 'katana', 'hakama'] },
  },
  {
    id: 'mermaid', name: '人魚の歌姫', type: 'unit', role: 'sup', rarity: 'SR', cost: 4, atk: 2, hp: 3,
    fx: [{ on: 'play', op: 'draw', n: 2 }],
    sl: { cost: -1 }, quote: '歌は得意です',
    art: { b: 'mermaid', c: '#ffd9c4', e: 'round', m: 'sing', p: ['hair-long-teal', 'shell-top', 'notes'] },
  },
  {
    id: 'seal', name: '封印のおふだ', type: 'spell', role: 'spl', rarity: 'SR', cost: 4, target: 'enemy',
    fx: [{ op: 'destroyTarget' }],
    sl: { cost: -1 }, quote: 'はがすと大変なことに',
    art: { s: 'seal' },
  },
  {
    id: 'meteor', name: 'メテオ', type: 'spell', role: 'spl', rarity: 'SR', cost: 6,
    fx: [{ op: 'dmgEnemyUnits', n: 4 }],
    sl: { cost: -1 }, quote: '空から大きな贈り物',
    art: { s: 'meteor' },
  },

  // ---------------- SSR ----------------
  {
    id: 'dragon', name: '炎竜', type: 'unit', role: 'atk', rarity: 'SSR', cost: 6, atk: 5, hp: 6, kw: ['fly'],
    fx: [{ on: 'play', op: 'dmgEnemyUnits', n: 2 }],
    sl: { cost: -1 }, quote: '宝はぜんぶ、わたしのもの',
    art: { b: 'dragon', c: '#e8453c', e: 'angry', m: 'fang', p: ['horns-big', 'wings-dragon', 'belly', 'tail', 'flame-breath'] },
  },
  {
    id: 'phoenix', name: 'フェニックス', type: 'unit', role: 'atk', rarity: 'SSR', cost: 5, atk: 4, hp: 3, kw: ['fly'],
    fx: [{ on: 'play', op: 'dmgEnemyUnits', n: 1 }, { on: 'death', op: 'returnHand' }],
    sl: { atk: 1 }, quote: '何度でもよみがえる',
    art: { b: 'bird', c: '#ff7a2f', e: 'sharp', m: 'beak', p: ['crest-fire', 'wings-fire', 'tail-fire'], float: true },
  },
  {
    id: 'hero', name: '勇者', type: 'unit', role: 'atk', rarity: 'SSR', cost: 5, atk: 5, hp: 5, kw: ['barrier', 'pierce'],
    sl: { atk: 1, hp: 1 }, quote: '世界を救うついでに来た',
    art: { b: 'bean', c: '#ffd9b8', e: 'round', m: 'grin', p: ['hair-hero', 'circlet', 'cape-red', 'sword-holy', 'armor-light'] },
  },
  {
    id: 'angel', name: '天使', type: 'unit', role: 'sup', rarity: 'SSR', cost: 6, atk: 4, hp: 6, kw: ['fly'],
    fx: [{ on: 'play', op: 'healHero', n: 6 }],
    sl: { kw: 'barrier' }, quote: '羽根は抜けやすいの',
    art: { b: 'bean', c: '#ffe8d6', e: 'closed', m: 'smile', p: ['wings-angel', 'halo', 'hair-gold', 'robe-white'], float: true },
  },

  // ---------------- 勝利の報酬（CPU に初めて勝つと出会いに加わる） ----------------
  {
    id: 'witch', name: 'いたずら魔女', type: 'unit', role: 'sup', rarity: 'R', cost: 2, atk: 2, hp: 2, reward: true,
    fx: [{ on: 'play', op: 'freezeFront' }],
    sl: { hp: 2 }, quote: 'カチコチにしちゃうよ',
    art: { b: 'bean', c: '#ffd9b8', e: 'wink', m: 'tongue', p: ['hat-witch', 'hair-pink', 'broom', 'robe-witch'] },
  },
  {
    id: 'lion', name: '森の王ライオン', type: 'unit', role: 'atk', rarity: 'SR', cost: 5, atk: 4, hp: 4, reward: true,
    fx: [{ on: 'play', op: 'summonEmpty', token: 'pup' }],
    sl: { atk: 1, hp: 1 }, quote: 'みんな、ついてこい',
    art: { b: 'beast', c: '#f0b23e', e: 'angry', m: 'w', p: ['mane-lion', 'ears-small', 'snout', 'crown'] },
  },
  {
    id: 'kraken', name: 'クラーケン', type: 'unit', role: 'def', rarity: 'SR', cost: 6, atk: 4, hp: 7, reward: true,
    fx: [{ on: 'start', op: 'dmgFront', n: 2 }],
    sl: { hp: 2 }, quote: '海の底から、こんにちは',
    art: { b: 'octopus', c: '#e0507a', e: 'round', m: 'o', p: ['spots-light', 'tentacles'] },
  },
  {
    id: 'holysword', name: '聖剣', type: 'spell', role: 'spl', rarity: 'SR', cost: 3, target: 'ally', reward: true,
    fx: [{ op: 'buffTarget', a: 3, h: 0 }, { op: 'giveKw', kw: 'barrier' }],
    sl: { cost: -1 }, quote: '選ばれし者だけが抜ける',
    art: { s: 'holysword' },
  },
  {
    id: 'demonlord', name: '魔王', type: 'unit', role: 'atk', rarity: 'SSR', cost: 6, atk: 5, hp: 6, kw: ['drain'], reward: true,
    fx: [{ on: 'play', op: 'destroyFront' }],
    sl: { kw: 'barrier' }, quote: 'よくぞここまで来たな',
    art: { b: 'bean', c: '#9b8fd6', e: 'glow-red', m: 'fang', p: ['horns-demon', 'cape-dark', 'crown-dark', 'aura'] },
  },

  // ---------------- トークン（効果で出るユニット。出会いには出ない） ----------------
  {
    id: 'pup', name: '子オオカミ', type: 'unit', role: 'atk', rarity: 'N', cost: 1, atk: 1, hp: 1, token: true,
    quote: 'わん！', art: { b: 'beast', c: '#aab3c5', e: 'round', m: 'w', p: ['ears-wolf', 'snout'], small: true },
  },
  {
    id: 'soldier', name: 'へいし', type: 'unit', role: 'def', rarity: 'N', cost: 1, atk: 1, hp: 2, token: true,
    quote: 'はっ！', art: { b: 'bean', c: '#ffd9b8', e: 'dot', m: 'flat', p: ['helmet-pot', 'spear'], small: true },
  },
  {
    id: 'recruit', name: 'みならい兵', type: 'unit', role: 'def', rarity: 'N', cost: 1, atk: 1, hp: 2, token: true, filler: true,
    quote: '人数あわせで呼ばれました', art: { b: 'bean', c: '#ffd9b8', e: 'sleepy', m: 'o', p: ['helmet-pot', 'stick'] },
  },
];

export const CARD_MAP = Object.fromEntries(CARDS.map((c) => [c.id, c]));

/** 出会いに出るカード（トークン・補充カード以外）。報酬カードは unlocked にあるときだけ */
export function draftPool(unlocked = []) {
  return CARDS.filter((c) => !c.token && (!c.reward || unlocked.includes(c.id)));
}

/** 図鑑にのるカード */
export const COLLECTIBLE = CARDS.filter((c) => !c.token);

/**
 * SUPER LIKE の強化を反映した、実際に使う数値を返す
 * @param {string} id
 * @param {boolean} sup SUPER LIKE で獲得したか
 */
export function cardStats(id, sup = false) {
  const base = CARD_MAP[id];
  if (!base) throw new Error(`unknown card: ${id}`);
  const s = {
    id: base.id,
    name: base.name,
    type: base.type,
    role: base.role,
    rarity: base.rarity,
    target: base.target || null,
    cost: base.cost,
    atk: base.atk ?? 0,
    hp: base.hp ?? 0,
    kw: [...(base.kw || [])],
    fx: (base.fx || []).map((f) => ({ ...f })),
    sup: !!sup,
  };
  if (sup && base.sl) {
    const e = base.sl;
    if (e.atk) s.atk += e.atk;
    if (e.hp) s.hp += e.hp;
    if (e.cost) s.cost = Math.max(0, s.cost + e.cost);
    if (e.kw && !s.kw.includes(e.kw)) s.kw.push(e.kw);
    if (e.n) {
      const f = s.fx.find((x) => typeof x.n === 'number');
      if (f) f.n += e.n;
    }
    if (e.a || e.h) {
      const f = s.fx.find((x) => typeof x.a === 'number' || typeof x.h === 'number');
      if (f) {
        f.a = (f.a || 0) + (e.a || 0);
        f.h = (f.h || 0) + (e.h || 0);
      }
    }
  }
  return s;
}

/** 出会いでの出やすさ（レアリティの重み） */
export function rarityWeight(card) {
  return RARITIES[card.rarity]?.weight ?? 0;
}
