// ルールの数字・趣味タグ・デートスポット・能力キーワード
// 10枚デッキ × 5ターン × 3デートスポット制圧バトル（マッチングアプリ特化システム）

export const RULES = Object.freeze({
  spots: 3, // 場のデートスポット数（左・中・右）
  slotsPerSpot: 3, // 1 スポットに置ける最大人数（片側）
  turns: 5, // 1 試合のターン数（5 ターン終了時に決着）
  energyCap: 5, // 基本アプローチPtの上限（ターン数と同じ 1〜5。効果で一時的に超えることはある）
  startHand: 3, // 最初の手札（1 ターン目開始時に 1 枚引くので 4 枚からスタート）
  handMax: 7, // 手札の上限
  deckSize: 10, // デッキ枚数（コンパクト 10 枚）
  maxCopies: 2, // 同名カードの上限（SUPER LIKE 版もふくむ）
  pairBonus: Object.freeze([0, 0, 2, 4]), // 同スポットに同趣味タグが 2 人で +2、3 人で +4（相性マッチ）
});

// 出会い（スワイプ）の数字
export const DRAFT = Object.freeze({
  size: 16, // 出会う枚数
  maxPicks: 12, // LIKE／SUPER LIKE で獲得できる上限
  supers: 2, // SUPER LIKE の回数
  undos: 2, // ひとつ前にもどせる回数
});

// 連勝チャレンジで勝ったあとの「ボーナス出会い」
export const BONUS_DRAFT = Object.freeze({
  size: 4,
  maxPicks: 2,
  supers: 1,
  undos: 1,
});

export const RARITIES = Object.freeze({
  N: { label: 'N', name: 'スタンダード', weight: 54, rank: 0 },
  R: { label: 'R', name: '人気会員', weight: 28, rank: 1 },
  SR: { label: 'SR', name: 'ハイスペ', weight: 13, rank: 2 },
  SSR: { label: 'SSR', name: '殿堂入り', weight: 5, rank: 3 },
});

// 5 つの趣味タグ（相性マッチ＆デートスポット連動の核）＋イベント
export const TAGS = Object.freeze({
  cafe: { id: 'cafe', name: 'カフェ', emoji: '☕', color: '#f59e0b', desc: 'カフェ巡り・スイーツ・癒やし系' },
  night: { id: 'night', name: 'ナイト', emoji: '🍸', color: '#8b5cf6', desc: 'バー・DJ・夜景・ミステリアス系' },
  active: { id: 'active', name: 'アクティブ', emoji: '🏃', color: '#10b981', desc: 'スポーツ・海・アウトドア系' },
  style: { id: 'style', name: 'トレンド', emoji: '✨', color: '#ec4899', desc: 'ファッション・モデル・アート系' },
  elite: { id: 'elite', name: 'ハイスペ', emoji: '💼', color: '#0ea5e9', desc: '経営・専門職・洗練スマート系' },
  event: { id: 'event', name: 'イベント', emoji: '💌', color: '#f43f5e', desc: '場に残らず、その場で効果を発動' },
});

export const UNIT_TAGS = Object.freeze(['cafe', 'night', 'active', 'style', 'elite']);
export const ALL_TAGS = Object.freeze(['cafe', 'night', 'active', 'style', 'elite', 'event']);

// 12 種類のデートスポット（毎試合ランダムに 3 つ選ばれる）
export const SPOTS = Object.freeze([
  {
    id: 'daikanyama_cafe', name: '代官山カフェ', emoji: '☕', color: '#f59e0b',
    rule: { op: 'tagBonus', tag: 'cafe', n: 2 },
    desc: 'カフェは魅力 +2',
  },
  {
    id: 'roppongi_bar', name: '六本木バー', emoji: '🍸', color: '#8b5cf6',
    rule: { op: 'tagBonus', tag: 'night', n: 2 },
    desc: 'ナイトは魅力 +2',
  },
  {
    id: 'shonan_drive', name: '湘南ドライブ', emoji: '🌊', color: '#10b981',
    rule: { op: 'tagBonus', tag: 'active', n: 2 },
    desc: 'アクティブは魅力 +2',
  },
  {
    id: 'omotesando', name: '表参道エリア', emoji: '✨', color: '#ec4899',
    rule: { op: 'tagBonus', tag: 'style', n: 2 },
    desc: 'トレンドは魅力 +2',
  },
  {
    id: 'marunouchi', name: '丸の内ラウンジ', emoji: '🥂', color: '#0ea5e9',
    rule: { op: 'tagBonus', tag: 'elite', n: 2 },
    desc: 'ハイスペは魅力 +2',
  },
  {
    id: 'sky_deck', name: '展望台ナイト', emoji: '🌃', color: '#6366f1',
    rule: { op: 'costHigh', min: 4, n: 3 },
    desc: 'コスト 4 以上は魅力 +3',
  },
  {
    id: 'harajuku', name: '原宿スイーツ街', emoji: '🎀', color: '#fb7185',
    rule: { op: 'costLow', max: 2, n: 2 },
    desc: 'コスト 2 以下は魅力 +2',
  },
  {
    id: 'aquarium', name: '夜の水族館', emoji: '🐠', color: '#06b6d4',
    rule: { op: 'firstBonus', n: 3 },
    desc: 'ここの 1 人目は魅力 +3',
  },
  {
    id: 'ebisu_bar', name: '恵比寿バル', emoji: '🍻', color: '#f97316',
    rule: { op: 'fullBonus', n: 2 },
    desc: '3 人そろうと全員魅力 +2',
  },
  {
    id: 'museum', name: '現代美術館', emoji: '🎨', color: '#a855f7',
    rule: { op: 'doublePair' },
    desc: '相性マッチの効果が 2 倍',
  },
  {
    id: 'rooftop', name: 'ルーフトップ', emoji: '🌇', color: '#ea580c',
    rule: { op: 'endGrow', n: 1 },
    desc: '毎ターン終了時 全員 +1',
  },
  {
    id: 'meeting_spot', name: '初デート広場', emoji: '💌', color: '#ff3b6b',
    rule: { op: 'firstDraw', n: 1 },
    desc: '最初に置いた側が 1 ドロー',
  },
]);

export const SPOT_MAP = Object.freeze(Object.fromEntries(SPOTS.map((s) => [s.id, s])));

// マッチングアプリ風キーワード能力
export const KEYWORDS = Object.freeze({
  guard: { name: '鉄壁ガード', desc: '相手からの魅力ダウン・退場・移動を受けない。' },
  grow: { name: '垢抜け', desc: '毎ターン終了時、自分の魅力 +1。' },
  charm: { name: '沼らせ', desc: '毎ターン終了時、同じスポットの相手 1 人の魅力 -1。' },
});

export const KW_ORDER = ['guard', 'grow', 'charm'];
