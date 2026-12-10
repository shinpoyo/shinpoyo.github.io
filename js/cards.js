// カードのデータ（マッチングアプリ風プロフィール 40 種＋イベント 10 種）
//
// id     : 内部ID（写真ファイル名 assets/cards/<id>.webp と対応）
// type   : unit（スポットに配置するプロフィール）／ spell（イベント）
// tag    : cafe / night / active / style / elite / event（相性マッチ＆スポット連動）
// cost   : 1〜5（5 ターン制アプローチPt）
// power  : 基本の魅力（unit のみ）
// kw     : キーワード能力（guard 鉄壁ガード / grow 垢抜け / charm 沼らせ）
// fx     : 効果。on = play（登場時）／ ongoing（常時）／ endTurn（ターン終了時）
//          イベントは on なし。target = spot（スポットを 1 つ選ぶ）／なし（全体）
// sl     : SUPER LIKE で獲得したときの強化（power / cost / kw / n）
// quote  : プロフィールの「ひとこと」

import { RARITIES } from './rules.js';

const P = (id, alt, pos = '50% 18%') => ({ img: `assets/cards/${id}.webp`, pos, alt });

export const CARDS = [
  // ---------------- N（スタンダード：14 ユニット＋4 イベント） ----------------
  {
    id: 'slime', name: 'ほのか', age: 22, job: '保育士', area: '世田谷区', dist: '4km', likes: 84, online: true,
    tag: 'cafe', tags: ['カフェ巡り', 'のんびり'],
    type: 'unit', rarity: 'N', cost: 1, power: 2, kw: ['guard'],
    sl: { power: 2 }, quote: 'のんびり屋さんです。カフェでまったり話したいな',
    art: P('slime', 'ほのか', '50% 16%'),
  },
  {
    id: 'goblin', name: 'リク', age: 21, job: '大学生', area: '渋谷区', dist: '1km', likes: 56, online: true,
    tag: 'active', tags: ['フットサル', 'サウナ'],
    type: 'unit', rarity: 'N', cost: 1, power: 3,
    sl: { power: 2 }, quote: 'フットワーク軽め！今日ヒマな人いませんか',
    art: P('goblin', 'リク', '50% 16%'),
  },
  {
    id: 'bat', name: 'ルナ', age: 23, job: 'バーテンダー', area: '六本木', dist: '2km', likes: 112,
    tag: 'night', tags: ['夜カフェ', 'カクテル'],
    type: 'unit', rarity: 'N', cost: 1, power: 2,
    fx: [{ on: 'play', op: 'debuffStrongest', n: 1 }],
    sl: { power: 2 }, quote: '完全夜型です。仕事終わりに軽く一杯どうですか',
    art: P('bat', 'ルナ', '50% 15%'),
  },
  {
    id: 'chick', name: 'ハル', age: 20, job: '美容専門学生', area: '原宿', dist: '3km', likes: 93, online: true,
    tag: 'style', tags: ['コスメ', '古着'],
    type: 'unit', rarity: 'N', cost: 1, power: 1, kw: ['grow'],
    sl: { power: 2 }, quote: 'アプリ始めたばかり！これから垢抜けがんばります',
    art: P('chick', 'ハル', '50% 16%'),
  },
  {
    id: 'swordsman', name: 'タクヤ', age: 25, job: 'IT営業', area: '丸の内', dist: '2km', likes: 78,
    tag: 'elite', tags: ['グルメ', 'ランニング'],
    type: 'unit', rarity: 'N', cost: 2, power: 4,
    sl: { power: 2 }, quote: '仕事も恋も全力タイプ！まずはランチからぜひ',
    art: P('swordsman', 'タクヤ', '50% 15%'),
  },
  {
    id: 'pebble', name: 'ダイチ', age: 27, job: 'エンジニア', area: '目黒区', dist: '5km', likes: 64,
    tag: 'cafe', tags: ['映画鑑賞', '珈琲'],
    type: 'unit', rarity: 'N', cost: 2, power: 3, kw: ['guard'],
    fx: [{ on: 'ongoing', op: 'soloBonus', n: 2 }],
    sl: { power: 2 }, quote: 'インドア派で落ち着いてます。週末は映画とコーヒー',
    art: P('pebble', 'ダイチ', '50% 15%'),
  },
  {
    id: 'wolf', name: 'ソラ', age: 24, job: 'イベント企画', area: '恵比寿', dist: '1km', likes: 105, online: true,
    tag: 'active', tags: ['フェス', '飲み会'],
    type: 'unit', rarity: 'N', cost: 2, power: 2,
    fx: [{ on: 'play', op: 'summonHere', token: 'pup' }],
    sl: { power: 2 }, quote: 'ワイワイ飲むのが好き！頼れる友達も連れてきます',
    art: P('wolf', 'ソラ', '50% 16%'),
  },
  {
    id: 'fairy', name: 'ミオ', age: 24, job: '看護師', area: '品川区', dist: '3km', likes: 138, online: true,
    tag: 'cafe', tags: ['お花', '温泉旅行'],
    type: 'unit', rarity: 'N', cost: 2, power: 2,
    fx: [{ on: 'play', op: 'buffSpotAllies', n: 1 }],
    sl: { n: 1 }, quote: '人の話を聞くのが好き。お疲れのあなたを癒やします',
    art: P('fairy', 'ミオ', '50% 14%'),
  },
  {
    id: 'bee', name: 'エマ', age: 22, job: 'アパレル店員', area: '表参道', dist: '1km', likes: 124,
    tag: 'style', tags: ['ファッション', '韓国カフェ'],
    type: 'unit', rarity: 'N', cost: 1, power: 2,
    fx: [{ on: 'ongoing', op: 'duoBonus', n: 2 }],
    sl: { power: 2 }, quote: '返信はやい人すき！話題のカフェ一緒に行こ',
    art: P('bee', 'エマ', '50% 14%'),
  },
  {
    id: 'crab', name: 'ケンジ', age: 30, job: 'ビストロシェフ', area: '銀座', dist: '3km', likes: 92,
    tag: 'cafe', tags: ['料理', 'ワイン'],
    type: 'unit', rarity: 'N', cost: 3, power: 5, kw: ['guard'],
    sl: { power: 2 }, quote: '休日は手料理ふるまいます。胃袋つかむ自信あり',
    art: P('crab', 'ケンジ', '50% 14%'),
  },
  {
    id: 'apprentice', name: 'ユイ', age: 23, job: '広報・PR', area: '港区', dist: '2km', likes: 118, online: true,
    tag: 'style', tags: ['カフェ', '旅行'],
    type: 'unit', rarity: 'N', cost: 2, power: 3,
    fx: [{ on: 'play', op: 'debuffStrongest', n: 2 }],
    sl: { n: 1 }, quote: '初対面でも話が尽きないってよく言われます',
    art: P('apprentice', 'ユイ', '50% 14%'),
  },
  {
    id: 'bear', name: 'コウタ', age: 29, job: '消防士', area: '横浜市', dist: '8km', likes: 109,
    tag: 'active', tags: ['筋トレ', 'キャンプ'],
    type: 'unit', rarity: 'N', cost: 3, power: 6,
    sl: { power: 2 }, quote: '食べることと運動が大好き！何でも頼ってください',
    art: P('bear', 'コウタ', '50% 16%'),
  },
  {
    id: 'boar', name: 'ショウ', age: 26, job: 'フィットネス講師', area: '代官山', dist: '2km', likes: 97,
    tag: 'active', tags: ['ワークアウト', 'ドライブ'],
    type: 'unit', rarity: 'N', cost: 2, power: 3,
    fx: [{ on: 'ongoing', op: 'rivalBonus', n: 1 }],
    sl: { power: 2 }, quote: '気になったら即デート誘います！思い立ったら行動派',
    art: P('boar', 'ショウ', '50% 14%'),
  },
  {
    id: 'mushroom', name: 'コハル', age: 25, job: 'フローリスト', area: '自由が丘', dist: '4km', likes: 121,
    tag: 'cafe', tags: ['花束', 'レコード'],
    type: 'unit', rarity: 'N', cost: 2, power: 3,
    fx: [{ on: 'play', op: 'draw', n: 1 }],
    sl: { power: 2 }, quote: 'お花と雑貨が好き。ゆっくり仲良くなれたら嬉しいな',
    art: P('mushroom', 'コハル', '50% 16%'),
  },
  {
    id: 'fireball', name: '直球アプローチ', category: 'デート',
    tag: 'event', type: 'spell', rarity: 'N', cost: 2, target: 'spot',
    fx: [{ op: 'debuffSpotEnemies', n: 2 }],
    sl: { n: 1 }, quote: '「今度ふたりで飲みに行きませんか？」ストレートが一番効く',
    art: P('fireball', '直球アプローチ', '50% 50%'),
  },
  {
    id: 'spring', name: 'ごほうびカフェ', category: 'デート',
    tag: 'event', type: 'spell', rarity: 'N', cost: 1, target: 'spot',
    fx: [{ op: 'buffSpotAllies', n: 1 }, { op: 'draw', n: 1 }],
    sl: { n: 1 }, quote: '美味しいラテとケーキで、会話もテンションも急上昇',
    art: P('spring', 'ごほうびカフェ', '50% 50%'),
  },
  {
    id: 'thunder', name: 'ひとめぼれ', category: 'アプローチ',
    tag: 'event', type: 'spell', rarity: 'N', cost: 1, target: 'spot',
    fx: [{ op: 'debuffStrongest', n: 3 }],
    sl: { n: 1 }, quote: 'プロフィールを開いた瞬間、ライバルの視線を奪う',
    art: P('thunder', 'ひとめぼれ', '50% 45%'),
  },
  {
    id: 'courage', name: '盛れ写真更新', category: 'プロフ',
    tag: 'event', type: 'spell', rarity: 'N', cost: 1, target: 'spot',
    fx: [{ op: 'buffSpotAllies', n: 2 }],
    sl: { n: 1 }, quote: '友達に撮ってもらった奇跡の一枚で、いいね急増中',
    art: P('courage', '盛れ写真更新', '50% 50%'),
  },

  // ---------------- R（人気会員：9 ユニット＋3 イベント） ----------------
  {
    id: 'spider', name: 'ミレイ', age: 25, job: 'ネイリスト', area: '渋谷区', dist: '1km', likes: 342, verified: true, online: true,
    tag: 'night', tags: ['ネイル', 'シーシャ'],
    type: 'unit', rarity: 'R', cost: 2, power: 2, kw: ['charm'],
    sl: { power: 2 }, quote: '一回ハマったら抜け出せないかも？ 甘えさせてね',
    art: P('spider', 'ミレイ', '50% 16%'),
  },
  {
    id: 'knight', name: 'ハヤト', age: 31, job: '弁護士', area: '千代田区', dist: '3km', likes: 289, verified: true,
    tag: 'elite', tags: ['美術館', 'ワイン'],
    type: 'unit', rarity: 'R', cost: 3, power: 4, kw: ['guard'],
    fx: [{ on: 'ongoing', op: 'auraSpot', n: 1 }],
    sl: { power: 2 }, quote: '誠実な出会いを求めています。エスコートはお任せください',
    art: P('knight', 'ハヤト', '50% 14%'),
  },
  {
    id: 'archer', name: 'サキ', age: 24, job: 'Webデザイナー', area: '下北沢', dist: '3km', likes: 318, verified: true, online: true,
    tag: 'style', tags: ['カメラ', 'カフェ巡り'],
    type: 'unit', rarity: 'R', cost: 3, power: 4,
    fx: [{ on: 'play', op: 'debuffStrongest', n: 2 }],
    sl: { n: 2 }, quote: 'ピンときたらすぐ連絡します。あなたのハートも狙い撃ち',
    art: P('archer', 'サキ', '50% 16%'),
  },
  {
    id: 'owl', name: 'ユウト', age: 28, job: '建築士', area: '青山', dist: '2km', likes: 264, verified: true,
    tag: 'elite', tags: ['建築巡り', '夜散歩'],
    type: 'unit', rarity: 'R', cost: 2, power: 3,
    fx: [{ on: 'play', op: 'nextEnergy', n: 1 }],
    sl: { power: 2 }, quote: '美術館と夜の散歩が好き。スマートに次をリードします',
    art: P('owl', 'ユウト', '50% 15%'),
  },
  {
    id: 'ghost', name: 'カノン', age: 23, job: 'イラストレーター', area: '吉祥寺', dist: '6km', likes: 295, verified: true,
    tag: 'style', tags: ['個展', '読書'],
    type: 'unit', rarity: 'R', cost: 3, power: 4,
    fx: [{ on: 'ongoing', op: 'soloBonus', n: 3 }],
    sl: { kw: 'guard' }, quote: '気まぐれ返信ごめんなさい。マイペースに過ごせる人がいいな',
    art: P('ghost', 'カノン', '50% 16%'),
  },
  {
    id: 'treant', name: 'マサト', age: 32, job: '獣医師', area: '鎌倉', dist: '12km', likes: 248, verified: true,
    tag: 'cafe', tags: ['犬好き', 'キャンプ'],
    type: 'unit', rarity: 'R', cost: 3, power: 4, kw: ['grow', 'guard'],
    sl: { power: 2 }, quote: '動物と海と自然が好き。ずっと安心できる関係が理想です',
    art: P('treant', 'マサト', '50% 16%'),
  },
  {
    id: 'vampire', name: 'ルイ', age: 27, job: '表参道美容師', area: '表参道', dist: '1km', likes: 386, verified: true, online: true,
    tag: 'night', tags: ['ナイトドライブ', '古着'],
    type: 'unit', rarity: 'R', cost: 3, power: 4,
    fx: [{ on: 'play', op: 'debuffSpotEnemies', n: 1 }],
    sl: { power: 2 }, quote: '雰囲気イケメンってよく言われます。夜のドライブ好き',
    art: P('vampire', 'ルイ', '50% 14%'),
  },
  {
    id: 'ninja', name: 'アオイ', age: 23, job: 'ダンサー', area: '中目黒', dist: '2km', likes: 331, verified: true,
    tag: 'active', tags: ['ダンス', '音楽フェス'],
    type: 'unit', rarity: 'R', cost: 3, power: 4,
    fx: [{ on: 'play', op: 'moveEnemy' }],
    sl: { power: 2 }, quote: 'ダンスと音楽が生きがい！場の空気を一気に変えるよ',
    art: P('ninja', 'アオイ', '50% 16%'),
  },
  {
    id: 'alchemist', name: 'カエデ', age: 26, job: 'パティシエ', area: '自由が丘', dist: '3km', likes: 312, verified: true, online: true,
    tag: 'cafe', tags: ['スイーツ', 'お菓子作り'],
    type: 'unit', rarity: 'R', cost: 3, power: 3,
    fx: [{ on: 'play', op: 'buffSpotAllies', n: 2 }],
    sl: { power: 2 }, quote: '新作スイーツ試食してくれる人募集中。甘いもの好き歓迎',
    art: P('alchemist', 'カエデ', '50% 16%'),
  },
  {
    id: 'icearrow', name: '既読スルー', category: 'メッセージ',
    tag: 'event', type: 'spell', rarity: 'R', cost: 2, target: 'spot',
    fx: [{ op: 'debuffStrongest', n: 4 }],
    sl: { n: 2 }, quote: '既読がついたのに返信こない…メンタルが一気に急降下',
    art: P('icearrow', '既読スルー', '50% 50%'),
  },
  {
    id: 'blizzard', name: '一斉ミュート', category: 'メッセージ',
    tag: 'event', type: 'spell', rarity: 'R', cost: 3,
    fx: [{ op: 'debuffAllEnemies', n: 1 }],
    sl: { cost: -1 }, quote: '通知オフで全員まとめてクールダウン。いったん冷静になろう',
    art: P('blizzard', '一斉ミュート', '50% 50%'),
  },
  {
    id: 'trumpet', name: 'グループ招待', category: 'イベント',
    tag: 'event', type: 'spell', rarity: 'R', cost: 3,
    fx: [{ op: 'summonAll', token: 'soldier' }],
    sl: { cost: -1 }, quote: '「今夜みんなで飲もうよ！」空きスポットすべてに助っ人が集合',
    art: P('trumpet', 'グループ招待', '50% 50%'),
  },

  // ---------------- SR（ハイスペ：6 ユニット＋2 イベント） ----------------
  {
    id: 'babydragon', name: 'ミナト', age: 24, job: '若手俳優', area: '港区', dist: '1km', likes: 682, verified: true, online: true,
    tag: 'style', tags: ['映画', '舞台'],
    type: 'unit', rarity: 'SR', cost: 3, power: 4,
    fx: [{ on: 'ongoing', op: 'crowdBonus', n: 2 }],
    sl: { power: 2 }, quote: 'ドラマや舞台に出てます。仲間がいるほど輝くタイプ',
    art: P('babydragon', 'ミナト', '50% 16%'),
  },
  {
    id: 'archmage', name: 'タクミ', age: 34, job: '外科医', area: '港区', dist: '2km', likes: 745, verified: true,
    tag: 'elite', tags: ['美食巡り', 'ワイン'],
    type: 'unit', rarity: 'SR', cost: 4, power: 6,
    fx: [{ on: 'play', op: 'debuffAllEnemies', n: 1 }],
    sl: { power: 2 }, quote: '普段は病院勤務です。圧倒的な余裕で場を制します',
    art: P('archmage', 'タクミ', '50% 14%'),
  },
  {
    id: 'golem', name: 'リュウジ', age: 31, job: 'プロラグビー選手', area: '渋谷区', dist: '3km', likes: 615, verified: true,
    tag: 'active', tags: ['スポーツ', '焼肉'],
    type: 'unit', rarity: 'SR', cost: 4, power: 8, kw: ['guard'],
    sl: { power: 2 }, quote: '口数は少なめですが一途です。安心感には自信あり',
    art: P('golem', 'リュウジ', '50% 16%'),
  },
  {
    id: 'priestess', name: 'サクラ', age: 26, job: '客室乗務員', area: '港区', dist: '2km', likes: 814, verified: true, online: true,
    tag: 'cafe', tags: ['海外旅行', 'アフタヌーンティー'],
    type: 'unit', rarity: 'SR', cost: 4, power: 5,
    fx: [{ on: 'ongoing', op: 'auraTag', n: 2 }],
    sl: { power: 2 }, quote: '世界を飛び回ってます。カフェ仲間全員を優雅に引き立てます',
    art: P('priestess', 'サクラ', '50% 16%'),
  },
  {
    id: 'swordmaster', name: 'キョウコ', age: 28, job: '外資コンサル', area: '六本木', dist: '1km', likes: 729, verified: true,
    tag: 'elite', tags: ['ピラティス', 'ワインバー'],
    type: 'unit', rarity: 'SR', cost: 4, power: 5,
    fx: [{ on: 'ongoing', op: 'rivalBonus', n: 2 }],
    sl: { kw: 'guard' }, quote: '仕事も恋も妥協なし。ライバルが多いほど燃えるタイプ',
    art: P('swordmaster', 'キョウコ', '50% 15%'),
  },
  {
    id: 'mermaid', name: 'リサ', age: 25, job: 'シンガー', area: '渋谷区', dist: '1km', likes: 698, verified: true, online: true,
    tag: 'night', tags: ['ライブ', 'レコード'],
    type: 'unit', rarity: 'SR', cost: 3, power: 4,
    fx: [{ on: 'play', op: 'buffOtherSpots', n: 1 }],
    sl: { cost: -1 }, quote: 'アコースティックで歌ってます。歌声が他のスポットまで届くよ',
    art: P('mermaid', 'リサ', '50% 16%'),
  },
  {
    id: 'seal', name: 'ブロック＆通報', category: 'メッセージ',
    tag: 'event', type: 'spell', rarity: 'SR', cost: 4, target: 'spot',
    fx: [{ op: 'destroyStrongest' }],
    sl: { cost: -1 }, quote: '「ごめんなさい、タイプじゃないです」静かにそっとお別れ',
    art: P('seal', 'ブロック＆通報', '50% 50%'),
  },
  {
    id: 'meteor', name: '夜景ディナー', category: 'デート',
    tag: 'event', type: 'spell', rarity: 'SR', cost: 4,
    fx: [{ op: 'buffAllAllies', n: 2 }],
    sl: { cost: -1 }, quote: '地上45階の絶景レストラン。全スポットのムードが一気に最高潮',
    art: P('meteor', '夜景ディナー', '50% 50%'),
  },

  // ---------------- SSR（殿堂入り：4 ユニット） ----------------
  {
    id: 'dragon', name: 'レイナ', age: 24, job: 'トップモデル', area: '表参道', dist: '1km', likes: '999+', verified: true, online: true,
    tag: 'style', tags: ['ファッション', 'アート'],
    type: 'unit', rarity: 'SSR', cost: 5, power: 7,
    fx: [{ on: 'ongoing', op: 'auraTag', n: 2 }, { on: 'play', op: 'debuffSpotEnemies', n: 1 }],
    sl: { cost: -1 }, quote: '雑誌やコレクションに出てます。トレンドの主役はわたし',
    art: P('dragon', 'レイナ', '50% 15%'),
  },
  {
    id: 'phoenix', name: 'ユウキ', age: 28, job: 'IT起業家・CEO', area: '六本木', dist: '1km', likes: '999+', verified: true, online: true,
    tag: 'elite', tags: ['サウナ', '海外出張'],
    type: 'unit', rarity: 'SSR', cost: 4, power: 5,
    fx: [{ on: 'play', op: 'buffOtherSpots', n: 2 }],
    sl: { power: 2 }, quote: 'スタートアップ経営してます。全スポットの仲間を引き上げます',
    art: P('phoenix', 'ユウキ', '50% 15%'),
  },
  {
    id: 'hero', name: 'ハルキ', age: 26, job: 'パイロット', area: '港区', dist: '2km', likes: '999+', verified: true, online: true,
    tag: 'elite', tags: ['ドライブ', '海'],
    type: 'unit', rarity: 'SSR', cost: 5, power: 10, kw: ['guard'],
    sl: { power: 2 }, quote: '空を飛ぶ仕事をしてます。休日はドライブで海へ行きましょう',
    art: P('hero', 'ハルキ', '50% 14%'),
  },
  {
    id: 'angel', name: 'アヤカ', age: 25, job: 'アナウンサー', area: '港区', dist: '1km', likes: '999+', verified: true, online: true,
    tag: 'cafe', tags: ['グルメ', 'カフェ'],
    type: 'unit', rarity: 'SSR', cost: 5, power: 6,
    fx: [{ on: 'play', op: 'buffAllAllies', n: 2 }],
    sl: { kw: 'guard' }, quote: '毎朝テレビで元気を届けてます。みんなの笑顔がいちばん',
    art: P('angel', 'アヤカ', '50% 15%'),
  },

  // ---------------- 勝利のごほうび（ライバル初撃破で出会い解放：5 種） ----------------
  {
    id: 'witch', name: 'ミント', age: 22, job: '人気カフェ店員', area: '原宿', dist: '1km', likes: 486, verified: true, online: true,
    tag: 'cafe', tags: ['抹茶ラテ', 'スイーツ'],
    type: 'unit', rarity: 'R', cost: 2, power: 3, reward: true,
    fx: [{ on: 'play', op: 'buffTagAll', n: 1 }],
    sl: { power: 2 }, quote: 'ウインクされたら動けなくなっちゃうよ？ 甘いもの食べにいこ',
    art: P('witch', 'ミント', '50% 16%'),
  },
  {
    id: 'lion', name: 'レオ', age: 29, job: 'ジムオーナー', area: '恵比寿', dist: '2km', likes: 712, verified: true,
    tag: 'active', tags: ['トレーニング', 'コーヒー'],
    type: 'unit', rarity: 'SR', cost: 4, power: 5, reward: true,
    fx: [{ on: 'play', op: 'summonOther', token: 'pup' }],
    sl: { power: 2 }, quote: '周りを巻き込むのが得意です。別スポットにも仲間を呼ぶぞ',
    art: P('lion', 'レオ', '50% 16%'),
  },
  {
    id: 'kraken', name: 'ナギサ', age: 26, job: 'マリンモデル', area: '湘南', dist: '10km', likes: 768, verified: true,
    tag: 'active', tags: ['サーフィン', '海カフェ'],
    type: 'unit', rarity: 'SR', cost: 4, power: 6, kw: ['charm'], reward: true,
    sl: { power: 2 }, quote: '海が大好き。波の音みたいにじわじわ虜にするよ',
    art: P('kraken', 'ナギサ', '50% 16%'),
  },
  {
    id: 'holysword', name: '本命告白', category: 'アプローチ',
    tag: 'event', type: 'spell', rarity: 'SR', cost: 3, target: 'spot', reward: true,
    fx: [{ op: 'buffSpotAllies', n: 3 }, { op: 'giveGuard' }],
    sl: { cost: -1 }, quote: '「ずっと前から好きでした」覚悟の言葉が最強の自信をくれる',
    art: P('holysword', '本命告白', '50% 50%'),
  },
  {
    id: 'demonlord', name: 'ノクス', age: 29, job: 'カリスマDJ', area: '渋谷', dist: '1km', likes: '999+', verified: true, online: true,
    tag: 'night', tags: ['クラブ', '音楽制作'],
    type: 'unit', rarity: 'SSR', cost: 5, power: 7, kw: ['charm'], reward: true,
    fx: [{ on: 'play', op: 'destroyStrongest' }],
    sl: { kw: 'guard' }, quote: '今夜のフロアで待ってるよ。退屈な恋はもう終わりにしよう',
    art: P('demonlord', 'ノクス', '50% 16%'),
  },

  // ---------------- トークン（効果で登場・補充用。出会いには出ない） ----------------
  {
    id: 'pup', name: '友達のケン', age: 24, job: '飲み仲間', area: '渋谷区', dist: '1km',
    tag: 'active', type: 'unit', rarity: 'N', cost: 1, power: 2, token: true,
    quote: '呼ばれて来ました！盛り上げ係です', art: P('pup', '友達のケン', '50% 16%'),
  },
  {
    id: 'soldier', name: '助っ人リョウ', age: 25, job: '頼れる同僚', area: '新宿区', dist: '2km',
    tag: 'elite', type: 'unit', rarity: 'N', cost: 1, power: 2, token: true,
    quote: '急な誘いでも駆けつけます！任せて', art: P('soldier', '助っ人リョウ', '50% 16%'),
  },
  {
    id: 'recruit', name: '新人タロウ', age: 23, job: '登録したて', area: '東京都', dist: '5km',
    tag: 'cafe', type: 'unit', rarity: 'N', cost: 1, power: 2, token: true, filler: true,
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
    tag: base.tag,
    rarity: base.rarity,
    target: base.target || null,
    cost: base.cost,
    power: base.power ?? 0,
    kw: [...(base.kw || [])],
    fx: (base.fx || []).map((f) => ({ ...f })),
    sup: !!sup,
  };
  if (sup && base.sl) {
    const e = base.sl;
    if (e.power) s.power += e.power;
    if (e.cost) s.cost = Math.max(0, s.cost + e.cost);
    if (e.kw && !s.kw.includes(e.kw)) s.kw.push(e.kw);
    if (e.n) {
      const f = s.fx.find((x) => typeof x.n === 'number');
      if (f) f.n += e.n;
    }
  }
  return s;
}

/** 出会いでの出やすさ（レアリティの重み） */
export function rarityWeight(card) {
  return RARITIES[card.rarity]?.weight ?? 0;
}
