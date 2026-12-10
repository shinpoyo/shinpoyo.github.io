// CPU の対戦相手（人気アプリライバル 5 人・各 10 枚デッキ）
// デッキは [カードID, 枚数, そのうち SUPER LIKE 版の枚数]

const A = (id, alt, pos = '50% 18%') => ({ img: `assets/cpus/${id}.webp`, pos, alt });

export const CPUS = [
  {
    id: 'mint',
    name: 'ミント',
    age: 22,
    title: '人気カフェ店員',
    area: '原宿・1km',
    level: 'easy',
    stars: 1,
    desc: 'はじめての相手。スタンダードなプロフィール中心の素直なデッキ。',
    lines: {
      start: 'マッチありがとう！ どのスポットで勝負しよっか？',
      win: 'やったー！ わたしのデートプランの勝ちだねっ',
      lose: 'うぅ…カフェだけじゃ勝てないかぁ…',
    },
    deck: [
      ['slime', 1], ['chick', 2], ['bat', 1], ['fairy', 1], ['mushroom', 1],
      ['pebble', 1], ['apprentice', 1], ['spring', 1], ['thunder', 1],
    ],
    reward: 'witch',
    art: A('mint', 'ミント', '50% 18%'),
    color: '#10b981',
  },
  {
    id: 'aqua',
    name: 'ナギサ',
    age: 25,
    title: 'マリンモデル',
    area: '湘南・10km',
    level: 'normal',
    stars: 2,
    desc: '既読スルーや沼らせで相手の魅力を削るクールな妨害デッキ。',
    lines: {
      start: '波みたいに穏やかにいこう？ まずは挨拶からね',
      win: 'ふふ、ちょっとクールダウンが必要みたいね',
      lose: 'すごいアプローチ力…ちょっと意識しちゃったかも',
    },
    deck: [
      ['bat', 1], ['spider', 1], ['apprentice', 1], ['icearrow', 2],
      ['archer', 1], ['blizzard', 1], ['kraken', 1], ['boar', 1], ['thunder', 1],
    ],
    reward: 'kraken',
    art: A('aqua', 'ナギサ', '50% 18%'),
    color: '#0ea5e9',
  },
  {
    id: 'garm',
    name: 'レオ',
    age: 28,
    title: 'パーソナルトレーナー',
    area: '恵比寿・2km',
    level: 'normal',
    stars: 3,
    desc: '🏃アクティブ＆仲間呼びで一気にスポットを埋める速攻デッキ。',
    lines: {
      start: '直球アプローチで勝負だ！ ついてこれるかな？',
      win: 'フットワークの差が出たな。また鍛えてこいよ',
      lose: '完敗だ…！ いいセンスしてるな',
    },
    deck: [
      ['goblin', 1], ['wolf', 1], ['boar', 1], ['mushroom', 1],
      ['ninja', 1], ['swordsman', 1], ['pebble', 1], ['fireball', 1], ['courage', 1], ['spring', 1],
    ],
    reward: 'lion',
    art: A('garm', 'レオ', '50% 18%'),
    color: '#f97316',
  },
  {
    id: 'sieg',
    name: 'ケイジ',
    age: 31,
    title: '外資エグゼクティブ',
    area: '港区・2km',
    level: 'hard',
    stars: 4,
    desc: '💼ハイスペ＆鉄壁ガードで盤石の布陣。相性マッチと全体強化が強い。',
    lines: {
      start: '紳士的に勝負しよう。本気のエスコートを見せてやる',
      win: 'まだまだ経験値が足りないようだな',
      lose: '見事だ…！ この本命アプローチ、君に託そう',
    },
    deck: [
      ['swordsman', 1], ['owl', 2], ['knight', 2], ['trumpet', 1],
      ['swordmaster', 1], ['archmage', 1], ['spring', 1], ['hero', 1],
    ],
    reward: 'holysword',
    art: A('sieg', 'ケイジ', '50% 18%'),
    color: '#eab308',
  },
  {
    id: 'nox',
    name: 'ノクス',
    age: 29,
    title: 'カリスマDJ',
    area: '渋谷・1km',
    level: 'hard',
    stars: 5,
    desc: '✨トレンド＆🍸ナイトの最強モテデッキ。SUPER LIKE 版と切り札が脅威。',
    lines: {
      start: 'いいね数 999+ の世界へようこそ。楽しませてくれよ？',
      win: '残念、今夜の主役は俺みたいだな',
      lose: 'まさか…俺がここまで心を動かされるとはな',
    },
    deck: [
      ['bee', 1, 1], ['chick', 1], ['spider', 1, 1], ['babydragon', 2],
      ['vampire', 1], ['archer', 1], ['meteor', 1], ['dragon', 1, 1], ['demonlord', 1],
    ],
    reward: 'demonlord',
    art: A('nox', 'ノクス', '50% 18%'),
    color: '#ec4899',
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
