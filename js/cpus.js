// CPU の対戦相手。デッキは [カードID, 枚数, そのうち SUPER LIKE 版の枚数]
// level は ai.js の強さ。勝つと reward のカードが出会いに加わり、次の相手があらわれる

export const CPUS = [
  {
    id: 'mint',
    name: 'ミント',
    title: '見習い魔女',
    level: 'easy',
    stars: 1,
    hp: 18,
    desc: 'はじめての相手。ノーマルカードだけの素直なデッキ。',
    lines: {
      start: 'よろしくね！ 手加減してね？',
      win: 'やったー、勝っちゃった！',
      lose: 'うう、もっと練習しなきゃ…',
    },
    deck: [
      ['slime', 3], ['goblin', 2], ['bat', 2], ['chick', 2], ['pebble', 2],
      ['fairy', 2], ['mushroom', 2], ['fireball', 2], ['spring', 1], ['courage', 2],
    ],
    reward: 'witch',
    art: { b: 'bean', c: '#ffd9b8', e: 'round', m: 'grin', p: ['hat-witch-mint', 'hair-mint', 'robe-witch', 'blush'] },
    color: '#3cc7a0',
  },
  {
    id: 'aqua',
    name: 'アクア',
    title: '海の歌姫',
    level: 'hard',
    stars: 2,
    hp: 20,
    desc: '凍結と除去でねばる守りのデッキ。強いユニットで押しきろう。',
    lines: {
      start: 'あなたの歌、聞かせてね。',
      win: 'ふふ、波に飲まれちゃったわね。',
      lose: 'すてきな演奏だったわ。',
    },
    deck: [
      ['slime', 2], ['pebble', 2], ['fairy', 1], ['crab', 3], ['apprentice', 2], ['icearrow', 2],
      ['fireball', 2], ['owl', 1], ['mermaid', 2], ['blizzard', 2], ['kraken', 1],
    ],
    reward: 'kraken',
    art: { b: 'mermaid', c: '#ffd9c4', e: 'wink', m: 'smile', p: ['hair-long-blue', 'tiara', 'shell-top'] },
    color: '#2f8fe0',
  },
  {
    id: 'garm',
    name: 'ガルム',
    title: '森の狩人',
    level: 'hard',
    stars: 3,
    hp: 20,
    desc: 'けものを連れた速攻デッキ。早めにレーンをふさごう。',
    lines: {
      start: '狩りの時間だ。',
      win: '群れの勝ちだな。',
      lose: '…いい腕だ。',
    },
    deck: [
      ['goblin', 2], ['wolf', 3], ['bee', 2], ['boar', 3], ['bear', 2],
      ['spider', 2], ['swordsman', 2], ['courage', 2], ['archer', 2],
    ],
    reward: 'lion',
    art: { b: 'bean', c: '#e8b48a', e: 'angry', m: 'grin', p: ['hood-wolf', 'fur-vest', 'scar'] },
    color: '#b8743a',
  },
  {
    id: 'sieg',
    name: 'ジーク',
    title: '騎士団長',
    level: 'hard',
    stars: 4,
    hp: 22,
    desc: 'かたい騎士と強化で守りをかためる。毒や封印でくずそう。',
    lines: {
      start: '騎士の誇りにかけて、参る！',
      win: '鍛え直してまいれ。',
      lose: '見事…！ 我が剣を託そう。',
    },
    deck: [
      ['pebble', 2], ['swordsman', 2, 1], ['knight', 3, 1], ['bear', 2, 1], ['priestess', 2],
      ['alchemist', 2], ['courage', 2], ['trumpet', 2], ['golem', 1], ['archer', 1], ['hero', 1],
    ],
    reward: 'holysword',
    art: { b: 'bean', c: '#f1c9a5', e: 'angry', m: 'mustache', p: ['helmet-gold', 'plume-red', 'armor-gold'] },
    color: '#d9a21b',
  },
  {
    id: 'nox',
    name: 'ノクス',
    title: '魔王',
    level: 'hard',
    stars: 5,
    hp: 22,
    desc: '飛行と吸収でせめる最強のデッキ。SUPER LIKE 版のカードも使う。',
    lines: {
      start: 'よくぞ来た。遊んでやろう。',
      win: 'フハハ、出直してくるがよい。',
      lose: 'まさか…この我が…！',
    },
    deck: [
      ['bat', 2, 1], ['ghost', 2, 1], ['vampire', 3, 1], ['spider', 2], ['ninja', 2],
      ['fireball', 2, 1], ['seal', 2], ['babydragon', 2], ['phoenix', 1], ['dragon', 1], ['demonlord', 1],
    ],
    reward: 'demonlord',
    art: { b: 'bean', c: '#9b8fd6', e: 'glow-red', m: 'fang', p: ['horns-demon', 'cape-dark', 'crown-dark'] },
    color: '#7b3fd1',
  },
];

export const CPU_MAP = Object.fromEntries(CPUS.map((c) => [c.id, c]));

/** デッキの定義をカードの並びにする */
export function cpuDeck(cpu) {
  const out = [];
  let k = 0;
  for (const [id, n, s = 0] of cpu.deck) {
    for (let i = 0; i < n; i++) out.push({ id, sup: i < s, k: `cpu-${cpu.id}-${k++}` });
  }
  return out;
}
