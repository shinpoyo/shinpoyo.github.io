// カードのデータ（マッチングアプリ風プロフィール＆イベントカード）
//
// id     : 内部ID（既存セーブ・テスト互換のため維持）
// type   : unit（場に出るプロフィール）／ spell（イベント）
// role   : atk 攻撃 ／ def 防御 ／ sup 補助 ／ spl イベント
// kw     : キーワード能力（rules.js の KEYWORDS）
// fx     : 効果。on = play（登場時）／ death（倒れたとき）／ start（自分のターン開始時）
//          イベントは on なし。target = enemy（敵ユニット 1 体）／ ally（味方ユニット 1 体）／なし
// sl     : SUPER LIKE で獲得したときの強化。atk / hp / cost / kw / n（最初の効果の数値）/ a,h（強化量）
// quote  : プロフィールの「ひとこと」
// art    : 写真の指定（art.js）

import { RARITIES } from './rules.js';

const P = (id, alt, pos = '50% 18%') => ({ img: `assets/cards/${id}.webp`, pos, alt });

export const CARDS = [
  // ---------------- N（スタンダード） ----------------
  {
    id: 'slime', name: 'ほのか', age: 22, job: '保育士', area: '世田谷区', dist: '4km', likes: 84, online: true,
    tags: ['カフェ巡り', 'のんびり'],
    type: 'unit', role: 'def', rarity: 'N', cost: 1, atk: 1, hp: 3,
    sl: { kw: 'regen' }, quote: 'のんびり屋さんです。カフェでまったり話したいな',
    art: P('slime', 'ほのか', '50% 16%'),
  },
  {
    id: 'goblin', name: 'リク', age: 21, job: '大学生', area: '渋谷区', dist: '1km', likes: 56, online: true,
    tags: ['フットサル', 'サウナ'],
    type: 'unit', role: 'atk', rarity: 'N', cost: 1, atk: 2, hp: 1,
    sl: { atk: 1 }, quote: 'フットワーク軽め！今日ヒマな人いませんか',
    art: P('goblin', 'リク', '50% 16%'),
  },
  {
    id: 'bat', name: 'ルナ', age: 23, job: 'バーテンダー', area: '六本木', dist: '2km', likes: 112,
    tags: ['夜カフェ', 'カクテル'],
    type: 'unit', role: 'atk', rarity: 'N', cost: 1, atk: 1, hp: 1, kw: ['fly', 'drain'],
    sl: { atk: 1 }, quote: '完全夜型です。仕事終わりに軽く一杯どうですか',
    art: P('bat', 'ルナ', '50% 15%'),
  },
  {
    id: 'chick', name: 'ハル', age: 20, job: '美容専門学生', area: '原宿', dist: '3km', likes: 93, online: true,
    tags: ['コスメ', '古着'],
    type: 'unit', role: 'sup', rarity: 'N', cost: 1, atk: 0, hp: 2, kw: ['grow'],
    sl: { atk: 1 }, quote: 'アプリ始めたばかり！これから垢抜けがんばります',
    art: P('chick', 'ハル', '50% 16%'),
  },
  {
    id: 'swordsman', name: 'タクヤ', age: 25, job: 'IT営業', area: '丸の内', dist: '2km', likes: 78,
    tags: ['グルメ', 'ランニング'],
    type: 'unit', role: 'atk', rarity: 'N', cost: 2, atk: 3, hp: 2,
    sl: { kw: 'pierce' }, quote: '仕事も恋も全力タイプ！まずはランチからぜひ',
    art: P('swordsman', 'タクヤ', '50% 15%'),
  },
  {
    id: 'pebble', name: 'ダイチ', age: 27, job: 'エンジニア', area: '目黒区', dist: '5km', likes: 64,
    tags: ['映画鑑賞', '珈琲'],
    type: 'unit', role: 'def', rarity: 'N', cost: 2, atk: 1, hp: 4,
    sl: { kw: 'armor' }, quote: 'インドア派で落ち着いてます。週末は映画とコーヒー',
    art: P('pebble', 'ダイチ', '50% 15%'),
  },
  {
    id: 'wolf', name: 'ソラ', age: 24, job: 'イベント企画', area: '恵比寿', dist: '1km', likes: 105, online: true,
    tags: ['フェス', '飲み会'],
    type: 'unit', role: 'atk', rarity: 'N', cost: 2, atk: 2, hp: 2,
    fx: [{ on: 'play', op: 'summonAdj', token: 'pup' }],
    sl: { atk: 1, hp: 1 }, quote: 'ワイワイ飲むのが好き！頼れる友達も連れてきます',
    art: P('wolf', 'ソラ', '50% 16%'),
  },
  {
    id: 'fairy', name: 'ミオ', age: 24, job: '看護師', area: '品川区', dist: '3km', likes: 138, online: true,
    tags: ['お花', '温泉旅行'],
    type: 'unit', role: 'sup', rarity: 'N', cost: 2, atk: 1, hp: 2, kw: ['fly'],
    fx: [{ on: 'play', op: 'healHero', n: 2 }],
    sl: { n: 3 }, quote: '人の話を聞くのが好き。お疲れのあなたを癒やします',
    art: P('fairy', 'ミオ', '50% 14%'),
  },
  {
    id: 'bee', name: 'エマ', age: 22, job: 'アパレル店員', area: '表参道', dist: '1km', likes: 124,
    tags: ['ファッション', '韓国カフェ'],
    type: 'unit', role: 'atk', rarity: 'N', cost: 2, atk: 2, hp: 1, kw: ['fly'],
    sl: { kw: 'double' }, quote: '返信はやい人すき！話題のカフェ一緒に行こ',
    art: P('bee', 'エマ', '50% 14%'),
  },
  {
    id: 'crab', name: 'ケンジ', age: 30, job: 'ビストロシェフ', area: '銀座', dist: '3km', likes: 92,
    tags: ['料理', 'ワイン'],
    type: 'unit', role: 'def', rarity: 'N', cost: 3, atk: 2, hp: 3, kw: ['armor'],
    sl: { atk: 2 }, quote: '休日は手料理ふるまいます。胃袋つかむ自信あり',
    art: P('crab', 'ケンジ', '50% 14%'),
  },
  {
    id: 'apprentice', name: 'ユイ', age: 23, job: '広報・PR', area: '港区', dist: '2km', likes: 118, online: true,
    tags: ['カフェ', '旅行'],
    type: 'unit', role: 'sup', rarity: 'N', cost: 3, atk: 2, hp: 2,
    fx: [{ on: 'play', op: 'dmgFront', n: 2 }],
    sl: { n: 1 }, quote: '初対面でも話が尽きないってよく言われます',
    art: P('apprentice', 'ユイ', '50% 14%'),
  },
  {
    id: 'bear', name: 'コウタ', age: 29, job: '消防士', area: '横浜市', dist: '8km', likes: 109,
    tags: ['筋トレ', 'キャンプ'],
    type: 'unit', role: 'def', rarity: 'N', cost: 3, atk: 3, hp: 4,
    sl: { atk: 1, hp: 1 }, quote: '食べることと運動が大好き！何でも頼ってください',
    art: P('bear', 'コウタ', '50% 16%'),
  },
  {
    id: 'boar', name: 'ショウ', age: 26, job: 'フィットネス講師', area: '代官山', dist: '2km', likes: 97,
    tags: ['ワークアウト', 'ドライブ'],
    type: 'unit', role: 'atk', rarity: 'N', cost: 3, atk: 4, hp: 2, kw: ['pierce'],
    sl: { hp: 2 }, quote: '気になったら即デート誘います！思い立ったら行動派',
    art: P('boar', 'ショウ', '50% 14%'),
  },
  {
    id: 'mushroom', name: 'コハル', age: 25, job: 'フローリスト', area: '自由が丘', dist: '4km', likes: 121,
    tags: ['花束', 'レコード'],
    type: 'unit', role: 'sup', rarity: 'N', cost: 3, atk: 2, hp: 3,
    fx: [{ on: 'play', op: 'draw', n: 1 }],
    sl: { hp: 2 }, quote: 'お花と雑貨が好き。ゆっくり仲良くなれたら嬉しいな',
    art: P('mushroom', 'コハル', '50% 16%'),
  },
  {
    id: 'fireball', name: '直球アプローチ', category: 'デート',
    type: 'spell', role: 'spl', rarity: 'N', cost: 2, target: 'enemy',
    fx: [{ op: 'dmgTarget', n: 3 }],
    sl: { n: 1 }, quote: '「今度ふたりで飲みに行きませんか？」ストレートが一番効く',
    art: P('fireball', '直球アプローチ', '50% 50%'),
  },
  {
    id: 'spring', name: 'ごほうびカフェ', category: 'デート',
    type: 'spell', role: 'spl', rarity: 'N', cost: 2,
    fx: [{ op: 'healHero', n: 4 }, { op: 'draw', n: 1 }],
    sl: { n: 3 }, quote: '美味しいラテとケーキで、心の体力がフル回復',
    art: P('spring', 'ごほうびカフェ', '50% 50%'),
  },
  {
    id: 'thunder', name: 'ひとめぼれ', category: 'アプローチ',
    type: 'spell', role: 'spl', rarity: 'N', cost: 1,
    fx: [{ op: 'dmgHero', n: 2 }],
    sl: { n: 1 }, quote: 'プロフィールを開いた瞬間、ビビッときた',
    art: P('thunder', 'ひとめぼれ', '50% 45%'),
  },
  {
    id: 'courage', name: '盛れ写真更新', category: 'プロフ',
    type: 'spell', role: 'spl', rarity: 'N', cost: 1, target: 'ally',
    fx: [{ op: 'buffTarget', a: 2, h: 1 }],
    sl: { a: 1, h: 1 }, quote: '友達に撮ってもらった奇跡の一枚で、いいね急増中',
    art: P('courage', '盛れ写真更新', '50% 50%'),
  },

  // ---------------- R（人気会員） ----------------
  {
    id: 'spider', name: 'ミレイ', age: 25, job: 'ネイリスト', area: '渋谷区', dist: '1km', likes: 342, verified: true, online: true,
    tags: ['ネイル', 'シーシャ'],
    type: 'unit', role: 'atk', rarity: 'R', cost: 3, atk: 1, hp: 2, kw: ['poison'],
    sl: { hp: 2 }, quote: '一回ハマったら抜け出せないかも？ 甘えさせてね',
    art: P('spider', 'ミレイ', '50% 16%'),
  },
  {
    id: 'knight', name: 'ハヤト', age: 31, job: '弁護士', area: '千代田区', dist: '3km', likes: 289, verified: true,
    tags: ['美術館', 'ワイン'],
    type: 'unit', role: 'def', rarity: 'R', cost: 4, atk: 3, hp: 5, kw: ['barrier'],
    sl: { atk: 2 }, quote: '誠実な出会いを求めています。エスコートはお任せください',
    art: P('knight', 'ハヤト', '50% 14%'),
  },
  {
    id: 'archer', name: 'サキ', age: 24, job: 'Webデザイナー', area: '下北沢', dist: '3km', likes: 318, verified: true, online: true,
    tags: ['カメラ', 'カフェ巡り'],
    type: 'unit', role: 'atk', rarity: 'R', cost: 3, atk: 2, hp: 3,
    fx: [{ on: 'play', op: 'dmgHero', n: 2 }],
    sl: { atk: 1 }, quote: 'ピンときたらすぐ連絡します。あなたのハートも狙い撃ち',
    art: P('archer', 'サキ', '50% 16%'),
  },
  {
    id: 'owl', name: 'ユウト', age: 28, job: '建築士', area: '青山', dist: '2km', likes: 264, verified: true,
    tags: ['建築巡り', '夜散歩'],
    type: 'unit', role: 'sup', rarity: 'R', cost: 3, atk: 2, hp: 2, kw: ['fly'],
    fx: [{ on: 'play', op: 'draw', n: 1 }],
    sl: { hp: 2 }, quote: '美術館と夜の散歩が好き。話が合う人と出会いたい',
    art: P('owl', 'ユウト', '50% 15%'),
  },
  {
    id: 'ghost', name: 'カノン', age: 23, job: 'イラストレーター', area: '吉祥寺', dist: '6km', likes: 295, verified: true,
    tags: ['個展', '読書'],
    type: 'unit', role: 'atk', rarity: 'R', cost: 3, atk: 3, hp: 2, kw: ['fly'],
    sl: { kw: 'barrier' }, quote: '気まぐれ返信ごめんなさい。ゆるく繋がれる人がいいな',
    art: P('ghost', 'カノン', '50% 16%'),
  },
  {
    id: 'treant', name: 'マサト', age: 32, job: '獣医師', area: '鎌倉', dist: '12km', likes: 248, verified: true,
    tags: ['犬好き', 'キャンプ'],
    type: 'unit', role: 'def', rarity: 'R', cost: 4, atk: 2, hp: 5, kw: ['regen'],
    sl: { atk: 2 }, quote: '動物と海と自然が好き。ずっと安心できる関係が理想です',
    art: P('treant', 'マサト', '50% 16%'),
  },
  {
    id: 'vampire', name: 'ルイ', age: 27, job: '表参道美容師', area: '表参道', dist: '1km', likes: 386, verified: true, online: true,
    tags: ['ナイトドライブ', '古着'],
    type: 'unit', role: 'atk', rarity: 'R', cost: 4, atk: 4, hp: 4, kw: ['drain'],
    sl: { kw: 'fly' }, quote: '雰囲気イケメンってよく言われます。夜のドライブ好き',
    art: P('vampire', 'ルイ', '50% 14%'),
  },
  {
    id: 'ninja', name: 'アオイ', age: 23, job: 'ダンサー', area: '中目黒', dist: '2km', likes: 331, verified: true,
    tags: ['ダンス', '音楽フェス'],
    type: 'unit', role: 'atk', rarity: 'R', cost: 3, atk: 2, hp: 2, kw: ['double'],
    sl: { hp: 2 }, quote: 'ダンスと音楽が生きがい！楽しいこと一緒にしよ',
    art: P('ninja', 'アオイ', '50% 16%'),
  },
  {
    id: 'alchemist', name: 'カエデ', age: 26, job: 'パティシエ', area: '自由が丘', dist: '3km', likes: 312, verified: true, online: true,
    tags: ['スイーツ', 'お菓子作り'],
    type: 'unit', role: 'sup', rarity: 'R', cost: 4, atk: 3, hp: 3,
    fx: [{ on: 'play', op: 'buffAdj', a: 1, h: 1 }],
    sl: { a: 1, h: 1 }, quote: '新作スイーツ試食してくれる人募集中。甘いもの好き歓迎',
    art: P('alchemist', 'カエデ', '50% 16%'),
  },
  {
    id: 'icearrow', name: '既読スルー', category: 'メッセージ',
    type: 'spell', role: 'spl', rarity: 'R', cost: 2, target: 'enemy',
    fx: [{ op: 'dmgTarget', n: 1 }, { op: 'freezeTarget' }],
    sl: { n: 2 }, quote: '既読がついたのに返信こない…思わず動きが止まる',
    art: P('icearrow', '既読スルー', '50% 50%'),
  },
  {
    id: 'blizzard', name: '一斉ミュート', category: 'メッセージ',
    type: 'spell', role: 'spl', rarity: 'R', cost: 4,
    fx: [{ op: 'dmgEnemyUnits', n: 2 }],
    sl: { cost: -1 }, quote: '通知オフでまとめてクールダウン。いったん冷静になろう',
    art: P('blizzard', '一斉ミュート', '50% 50%'),
  },
  {
    id: 'trumpet', name: 'グループ招待', category: 'イベント',
    type: 'spell', role: 'spl', rarity: 'R', cost: 3,
    fx: [{ op: 'summonEmpty', token: 'soldier' }],
    sl: { cost: -1 }, quote: '「今夜みんなで飲もうよ！」頼れる仲間が一気に集合',
    art: P('trumpet', 'グループ招待', '50% 50%'),
  },

  // ---------------- SR（ハイスペ） ----------------
  {
    id: 'babydragon', name: 'ミナト', age: 24, job: '若手俳優', area: '港区', dist: '1km', likes: 682, verified: true, online: true,
    tags: ['映画', '舞台'],
    type: 'unit', role: 'atk', rarity: 'SR', cost: 4, atk: 4, hp: 3, kw: ['fly'],
    fx: [{ on: 'play', op: 'dmgFront', n: 1 }],
    sl: { n: 2 }, quote: 'ドラマや舞台に出てます。映画好きな人と語り合いたい',
    art: P('babydragon', 'ミナト', '50% 16%'),
  },
  {
    id: 'archmage', name: 'タクミ', age: 34, job: '外科医', area: '港区', dist: '2km', likes: 745, verified: true,
    tags: ['美食巡り', 'ワイン'],
    type: 'unit', role: 'sup', rarity: 'SR', cost: 5, atk: 3, hp: 4,
    fx: [{ on: 'play', op: 'dmgEnemyUnits', n: 2 }],
    sl: { hp: 2 }, quote: '普段は病院勤務です。休日は美味しいお店を巡っています',
    art: P('archmage', 'タクミ', '50% 14%'),
  },
  {
    id: 'golem', name: 'リュウジ', age: 31, job: 'プロラグビー選手', area: '渋谷区', dist: '3km', likes: 615, verified: true,
    tags: ['スポーツ', '焼肉'],
    type: 'unit', role: 'def', rarity: 'SR', cost: 5, atk: 4, hp: 6, kw: ['armor'],
    sl: { atk: 2 }, quote: '口数は少なめですが一途です。安心感には自信あり',
    art: P('golem', 'リュウジ', '50% 16%'),
  },
  {
    id: 'priestess', name: 'サクラ', age: 26, job: '客室乗務員', area: '港区', dist: '2km', likes: 814, verified: true, online: true,
    tags: ['海外旅行', 'アフタヌーンティー'],
    type: 'unit', role: 'sup', rarity: 'SR', cost: 4, atk: 2, hp: 4,
    fx: [{ on: 'start', op: 'healHero', n: 2 }],
    sl: { n: 1 }, quote: '世界を飛び回ってます。お休みの日はゆっくり癒やされたい',
    art: P('priestess', 'サクラ', '50% 16%'),
  },
  {
    id: 'swordmaster', name: 'キョウコ', age: 28, job: '外資コンサル', area: '六本木', dist: '1km', likes: 729, verified: true,
    tags: ['ピラティス', 'ワインバー'],
    type: 'unit', role: 'atk', rarity: 'SR', cost: 5, atk: 5, hp: 4, kw: ['sweep'],
    sl: { kw: 'pierce' }, quote: '仕事も恋も妥協なし。お互いに刺激し合える人が好き',
    art: P('swordmaster', 'キョウコ', '50% 15%'),
  },
  {
    id: 'mermaid', name: 'リサ', age: 25, job: 'シンガー', area: '渋谷区', dist: '1km', likes: 698, verified: true, online: true,
    tags: ['ライブ', 'レコード'],
    type: 'unit', role: 'sup', rarity: 'SR', cost: 4, atk: 2, hp: 3,
    fx: [{ on: 'play', op: 'draw', n: 2 }],
    sl: { cost: -1 }, quote: 'アコースティックで歌ってます。音楽の趣味が合うと嬉しいな',
    art: P('mermaid', 'リサ', '50% 16%'),
  },
  {
    id: 'seal', name: 'ブロック＆通報', category: 'メッセージ',
    type: 'spell', role: 'spl', rarity: 'SR', cost: 4, target: 'enemy',
    fx: [{ op: 'destroyTarget' }],
    sl: { cost: -1 }, quote: '「ごめんなさい、タイプじゃないです」静かにそっとお別れ',
    art: P('seal', 'ブロック＆通報', '50% 50%'),
  },
  {
    id: 'meteor', name: '夜景ディナー', category: 'デート',
    type: 'spell', role: 'spl', rarity: 'SR', cost: 6,
    fx: [{ op: 'dmgEnemyUnits', n: 4 }],
    sl: { cost: -1 }, quote: '地上45階の絶景レストラン。圧倒的なムードで心を奪う',
    art: P('meteor', '夜景ディナー', '50% 50%'),
  },

  // ---------------- SSR（殿堂入り） ----------------
  {
    id: 'dragon', name: 'レイナ', age: 24, job: 'トップモデル', area: '表参道', dist: '1km', likes: '999+', verified: true, online: true,
    tags: ['ファッション', 'アート'],
    type: 'unit', role: 'atk', rarity: 'SSR', cost: 6, atk: 5, hp: 6, kw: ['fly'],
    fx: [{ on: 'play', op: 'dmgEnemyUnits', n: 2 }],
    sl: { cost: -1 }, quote: '雑誌やコレクションに出てます。本気で向き合ってくれる人だけ',
    art: P('dragon', 'レイナ', '50% 15%'),
  },
  {
    id: 'phoenix', name: 'ユウキ', age: 28, job: 'IT起業家・CEO', area: '六本木', dist: '1km', likes: '999+', verified: true, online: true,
    tags: ['サウナ', '海外出張'],
    type: 'unit', role: 'atk', rarity: 'SSR', cost: 5, atk: 4, hp: 3, kw: ['fly'],
    fx: [{ on: 'play', op: 'dmgEnemyUnits', n: 1 }, { on: 'death', op: 'returnHand' }],
    sl: { atk: 1 }, quote: 'スタートアップ経営してます。何度断られても諦めません',
    art: P('phoenix', 'ユウキ', '50% 15%'),
  },
  {
    id: 'hero', name: 'ハルキ', age: 26, job: 'パイロット', area: '港区', dist: '2km', likes: '999+', verified: true, online: true,
    tags: ['ドライブ', '海'],
    type: 'unit', role: 'atk', rarity: 'SSR', cost: 5, atk: 5, hp: 5, kw: ['barrier', 'pierce'],
    sl: { atk: 1, hp: 1 }, quote: '空を飛ぶ仕事をしてます。休日はドライブで海へ行きましょう',
    art: P('hero', 'ハルキ', '50% 14%'),
  },
  {
    id: 'angel', name: 'アヤカ', age: 25, job: 'アナウンサー', area: '港区', dist: '1km', likes: '999+', verified: true, online: true,
    tags: ['グルメ', 'カフェ'],
    type: 'unit', role: 'sup', rarity: 'SSR', cost: 6, atk: 4, hp: 6, kw: ['fly'],
    fx: [{ on: 'play', op: 'healHero', n: 6 }],
    sl: { kw: 'barrier' }, quote: '毎朝テレビで元気を届けてます。美味しいご飯と笑顔が一番',
    art: P('angel', 'アヤカ', '50% 15%'),
  },

  // ---------------- 勝利の報酬（ライバルに初めて勝つと出会いに加わる） ----------------
  {
    id: 'witch', name: 'ミント', age: 22, job: '人気カフェ店員', area: '原宿', dist: '1km', likes: 486, verified: true, online: true,
    tags: ['抹茶ラテ', 'スイーツ'],
    type: 'unit', role: 'sup', rarity: 'R', cost: 2, atk: 2, hp: 2, reward: true,
    fx: [{ on: 'play', op: 'freezeFront' }],
    sl: { hp: 2 }, quote: 'ウインクされたら動けなくなっちゃうよ？ 甘いもの食べにいこ',
    art: P('witch', 'ミント', '50% 16%'),
  },
  {
    id: 'lion', name: 'レオ', age: 29, job: 'ジムオーナー', area: '恵比寿', dist: '2km', likes: 712, verified: true,
    tags: ['トレーニング', 'コーヒー'],
    type: 'unit', role: 'atk', rarity: 'SR', cost: 5, atk: 4, hp: 4, reward: true,
    fx: [{ on: 'play', op: 'summonEmpty', token: 'pup' }],
    sl: { atk: 1, hp: 1 }, quote: '周りを巻き込むのが得意です。一緒に最高の週末をつくろう',
    art: P('lion', 'レオ', '50% 16%'),
  },
  {
    id: 'kraken', name: 'ナギサ', age: 26, job: 'マリンモデル', area: '湘南', dist: '10km', likes: 768, verified: true,
    tags: ['サーフィン', '海カフェ'],
    type: 'unit', role: 'def', rarity: 'SR', cost: 6, atk: 4, hp: 7, reward: true,
    fx: [{ on: 'start', op: 'dmgFront', n: 2 }],
    sl: { hp: 2 }, quote: '海が大好き。波の音を聞きながらゆっくり話そ',
    art: P('kraken', 'ナギサ', '50% 16%'),
  },
  {
    id: 'holysword', name: '本命告白', category: 'アプローチ',
    type: 'spell', role: 'spl', rarity: 'SR', cost: 3, target: 'ally', reward: true,
    fx: [{ op: 'buffTarget', a: 3, h: 0 }, { op: 'giveKw', kw: 'barrier' }],
    sl: { cost: -1 }, quote: '「ずっと前から好きでした」覚悟の言葉が最強の自信をくれる',
    art: P('holysword', '本命告白', '50% 50%'),
  },
  {
    id: 'demonlord', name: 'ノクス', age: 29, job: 'カリスマDJ', area: '渋谷', dist: '1km', likes: '999+', verified: true, online: true,
    tags: ['クラブ', '音楽制作'],
    type: 'unit', role: 'atk', rarity: 'SSR', cost: 6, atk: 5, hp: 6, kw: ['drain'], reward: true,
    fx: [{ on: 'play', op: 'destroyFront' }],
    sl: { kw: 'barrier' }, quote: '今夜のフロアで待ってるよ。退屈な恋はもう終わりにしよう',
    art: P('demonlord', 'ノクス', '50% 16%'),
  },

  // ---------------- トークン（効果で出るユニット。出会いには出ない） ----------------
  {
    id: 'pup', name: '友達のケン', age: 24, job: '飲み仲間', area: '渋谷区', dist: '1km',
    type: 'unit', role: 'atk', rarity: 'N', cost: 1, atk: 1, hp: 1, token: true,
    quote: '呼ばれて来ました！盛り上げ係です', art: P('pup', '友達のケン', '50% 16%'),
  },
  {
    id: 'soldier', name: '助っ人リョウ', age: 25, job: '頼れる同僚', area: '新宿区', dist: '2km',
    type: 'unit', role: 'def', rarity: 'N', cost: 1, atk: 1, hp: 2, token: true,
    quote: '急な誘いでも駆けつけます！任せて', art: P('soldier', '助っ人リョウ', '50% 16%'),
  },
  {
    id: 'recruit', name: '新人タロウ', age: 23, job: '登録したて', area: '東京都', dist: '5km',
    type: 'unit', role: 'def', rarity: 'N', cost: 1, atk: 1, hp: 2, token: true, filler: true,
    quote: '登録したばかりで使い方がまだわかりません…よろしく！', art: P('recruit', '新人タロウ', '50% 16%'),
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
