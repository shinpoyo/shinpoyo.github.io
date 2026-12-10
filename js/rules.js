// ルールの数字（プロトタイプの仮決定。調整はここを直す）
// 決めた理由は docs/spec.md にまとめている

export const RULES = Object.freeze({
  heroHp: 20, // プレイヤーの HP。0 になったら負け
  lanes: 3, // 場のレーン数（左・中・右）
  handMax: 8, // 手札の上限。あふれたカードは捨て札
  energyCap: 7, // エネルギーの最大（毎ターン +1、ここで止まる）
  startHand: [4, 5], // 最初の手札 [先攻, 後攻]
  deckSize: 20, // デッキ枚数
  maxCopies: 3, // 同名カードの上限（SUPER LIKE 版もふくむ）
  turnLimit: 40, // 両者あわせたターン数の上限。超えたら HP の多いほうの勝ち
});

// 出会い（カード選択）の数字
export const DRAFT = Object.freeze({
  size: 36, // 出会うカードの枚数
  maxPicks: 24, // LIKE／SUPER LIKE で獲得できる上限
  supers: 3, // SUPER LIKE の回数
  undos: 3, // ひとつ前にもどせる回数
});

// 連勝チャレンジで勝ったあとの「ボーナス出会い」
export const BONUS_DRAFT = Object.freeze({
  size: 6,
  maxPicks: 2,
  supers: 1,
  undos: 1,
});

export const RARITIES = Object.freeze({
  N: { label: 'N', name: 'スタンダード', weight: 56, rank: 0 },
  R: { label: 'R', name: '人気会員', weight: 28, rank: 1 },
  SR: { label: 'SR', name: 'ハイスペ', weight: 12, rank: 2 },
  SSR: { label: 'SSR', name: '殿堂入り', weight: 4, rank: 3 },
});

export const ROLES = Object.freeze({
  atk: { name: '攻撃', desc: '攻撃が高く、相手の HP を削る' },
  def: { name: '防御', desc: '耐久が高く、レーンを守る' },
  sup: { name: '補助', desc: '回復・ドロー・強化で助ける' },
  spl: { name: 'イベント', desc: '場に残らず、すぐに効果が出る' },
});

// キーワード能力。desc は図鑑・カード詳細・あそびかたで使う
export const KEYWORDS = Object.freeze({
  fly: { name: '飛行', desc: '正面に敵がいても、相手に直接攻撃する。' },
  pierce: { name: '貫通', desc: '正面の敵を倒したとき、あまったダメージを相手に与える。' },
  barrier: { name: 'バリア', desc: '最初に受けるダメージを 1 回だけ 0 にする。' },
  armor: { name: '装甲', desc: '受けるダメージが 1 減る。' },
  drain: { name: '吸収', desc: '与えたダメージの分、自分の HP が回復する。' },
  poison: { name: '毒', desc: 'ダメージを与えた敵ユニットを倒す。' },
  double: { name: '連撃', desc: '1 ターンに 2 回攻撃する。' },
  sweep: { name: 'なぎ払い', desc: '攻撃のとき、となりのレーンの敵ユニットにも同じダメージを与える。' },
  grow: { name: '成長', desc: '自分のターンのはじめに、攻撃 +1・耐久 +1。' },
  regen: { name: '再生', desc: '自分のターンのはじめに、耐久が満タンにもどる。' },
});

export const KW_ORDER = ['fly', 'pierce', 'double', 'sweep', 'poison', 'drain', 'barrier', 'armor', 'grow', 'regen'];

export const STATUS = Object.freeze({
  frozen: { name: '凍結', desc: '次の攻撃をしない（そのあと元にもどる）。' },
});
