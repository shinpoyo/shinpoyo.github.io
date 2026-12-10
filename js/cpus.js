// CPU の対戦相手（人気アプリライバル 5 人）
// デッキは [カードID, 枚数, そのうち SUPER LIKE 版の枚数]
// level は ai.js の強さ。勝つと reward のカードが出会いに加わり、次の相手があらわれる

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
    hp: 18,
    desc: 'はじめての相手。スタンダードなプロフィール中心の素直なデッキ。',
    lines: {
      start: 'マッチありがとう！ お手柔らかにお願いしますね',
      win: 'やったー！ わたしの勝ちだねっ',
      lose: 'うぅ…プロフ写真もう一回撮りなおさなきゃ…',
    },
    deck: [
      ['slime', 3], ['goblin', 2], ['bat', 2], ['chick', 2], ['pebble', 2],
      ['fairy', 2], ['mushroom', 2], ['fireball', 2], ['spring', 1], ['courage', 2],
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
    level: 'hard',
    stars: 2,
    hp: 20,
    desc: '既読スルーと凍結でねばる守りのデッキ。強いプロフィールで押しきろう。',
    lines: {
      start: '波みたいに穏やかにいこう？ まずは挨拶からね',
      win: 'ふふ、ちょっとクールダウンが必要みたいね',
      lose: 'すごいアプローチ力…ちょっと意識しちゃったかも',
    },
    deck: [
      ['slime', 2], ['pebble', 2], ['fairy', 1], ['crab', 3], ['apprentice', 2], ['icearrow', 2],
      ['fireball', 2], ['owl', 1], ['mermaid', 2], ['blizzard', 2], ['kraken', 1],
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
    level: 'hard',
    stars: 3,
    hp: 20,
    desc: '仲間を呼んで一気に畳みかける速攻デッキ。早めにレーンを固めよう。',
    lines: {
      start: '直球アプローチで勝負だ！ ついてこれるかな？',
      win: 'フットワークの差が出たな。また鍛えてこいよ',
      lose: '完敗だ…！ いいセンスしてるな',
    },
    deck: [
      ['goblin', 2], ['wolf', 3], ['bee', 2], ['boar', 3], ['bear', 2],
      ['spider', 2], ['swordsman', 2], ['courage', 2], ['archer', 2],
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
    hp: 22,
    desc: 'かたいハイスペ陣と強化で守りをかためる。毒やブロックでくずそう。',
    lines: {
      start: '紳士的に勝負しよう。本気のエスコートを見せてやる',
      win: 'まだまだ経験値が足りないようだな',
      lose: '見事だ…！ この本命アプローチ、君に託そう',
    },
    deck: [
      ['pebble', 2], ['swordsman', 2, 1], ['knight', 3, 1], ['bear', 2, 1], ['priestess', 2],
      ['alchemist', 2], ['courage', 2], ['trumpet', 2], ['golem', 1], ['archer', 1], ['hero', 1],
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
    hp: 22,
    desc: '飛行と吸収、さらに SUPER LIKE 版も揃えた人気No.1の最強デッキ。',
    lines: {
      start: 'いいね数 999+ の世界へようこそ。楽しませてくれよ？',
      win: '残念、今夜の主役は俺みたいだな',
      lose: 'まさか…俺がここまで心を動かされるとはな',
    },
    deck: [
      ['bat', 2, 1], ['ghost', 2, 1], ['vampire', 3, 1], ['spider', 2], ['ninja', 2],
      ['fireball', 2, 1], ['seal', 2], ['babydragon', 2], ['phoenix', 1], ['dragon', 1], ['demonlord', 1],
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
