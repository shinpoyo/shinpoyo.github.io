// 行動・性格・セリフ・得点の定義（画面に依存しない。tools/simulate.mjs からも読む）

// 長さはメートル、時間は秒
export const WORLD = {
  playerSpeed: 1.35, // 自分の歩く速さ
  spawnD: 17,        // 相手が現れる距離
  contactD: 0.45,    // 体が触れ合う距離
  yieldD: 1.2,       // ここまで来ても相手が動く気配がないと、思わず譲ってしまう
  bodyR: 0.27,       // 自分の肩幅の半分
  armsR: 0.95,       // 両手を広げているときの半分
  walkHalf: 1.6,     // 相手が横に動ける最大
  justD: 3.6,        // これより近くで避け始めたら「直前」
  edgeD: 2.2,        // これより近くで避け始めたら「ギリギリ」
  bigX: 1.25,        // これ以上横に動いたら「大きく避けた」
  doneD: -8,         // 相手がここまで後ろへ行ったら、次の人へ
};

export const SCORE = { base: 100, just: 60, edge: 150, big: 50, match: 80 };

// power: 効き目の基本値 / dur: 動作の長さ / win: 効き目が出る区間（dur に対する割合）
// startle: 不意打ち（臆病な人が近くで受けると固まる） / wide: 体の幅が広がる
export const ACTIONS = [
  { id: 'skip',  name: 'スキップ', kind: 'look',  power: 34, dur: 0.9, win: [0.15, 0.6], sfx: 'ルンルン♪', desc: 'ちょっと変な人アピール。すぐ終わる' },
  { id: 'dance', name: 'おどる',   kind: 'look',  power: 62, dur: 1.9, win: [0.15, 0.75], startle: true, sfx: 'フゥー！', desc: 'とにかく目立つ。そのぶん時間がかかる' },
  { id: 'arms',  name: '両手',     kind: 'look',  power: 40, dur: 1.6, win: [0.1, 0.5], wide: true, sfx: 'ババーン！', desc: '両手を広げて幅をとる。相手は大回りしないと通れない' },
  { id: 'sing',  name: 'うたう',   kind: 'sound', power: 48, dur: 1.7, win: [0.15, 0.7], sfx: 'ラ〜ラ〜♪', desc: '歌声で気を引く。見ていない相手にも届く' },
  { id: 'noise', name: '謎の音',   kind: 'sound', power: 52, dur: 1.0, win: [0.1, 0.45], startle: true, sfx: 'ポワワワ〜', desc: '正体不明の音でおどろかせる' },
];

// mult: 行動ごとの効き方（マイナスは逆効果） / react: 決めてから動き出すまで
// match: 相性ボーナスの条件（行動 id、'silent' は何もしない、'combo' は音で気づかせてから見た目で驚かす）
export const TYPES = {
  timid: {
    id: 'timid', trait: '臆病', name: 'うつむいて歩く学生',
    hint: '下を向いていて、こちらに気づいていない。気は弱そう。',
    speed: 1.0, r: 0.25, react: 0.25, dodgeSpeed: 3.2, dodgeMag: 1.05,
    mult: { skip: 2.6, dance: 2.2, arms: 2.0, sing: 1.4, noise: 2.6 },
    unaware: true,
    freeze: { maxD: 4.6, dur: 0.85 },
    match: 'skip', matchLabel: 'やさしく驚かせた',
    look: { skin: '#f7d7bd', hair: '#2a2321', hairStyle: 'bowl', outfit: 'gakuran', top: '#2c3550', bottom: '#262c40', shoe: '#3a2a22', glasses: true, backpack: '#3e7d5a', hunch: true },
  },
  tough: {
    id: 'tough', trait: '強気', name: 'コワモテのお兄さん',
    hint: 'ふざけた態度は通じなさそう。',
    speed: 1.15, r: 0.33, react: 0.3, dodgeSpeed: 2.2, dodgeMag: 0.85,
    mult: { skip: -0.6, dance: -0.8, arms: -1.0, sing: -0.5, noise: 0.4 },
    silent: { rate: 50, near: 4.5, far: 11, block: 2.0 },
    provoke: 1.35,
    match: 'silent', matchLabel: '無言の圧',
    look: { skin: '#e9b98f', hair: '#1c1a1e', hairStyle: 'pompadour', outfit: 'aloha', top: '#e8463c', bottom: '#24262e', shoe: '#f1f1f1', shades: true, build: 1.28 },
  },
  music: {
    id: 'music', trait: '音楽好き', name: '鼻歌まじりの若者',
    hint: '鼻歌を歌っている。音楽が好きそう。',
    speed: 1.05, r: 0.27, react: 0.35, dodgeSpeed: 2.4, dodgeMag: 1.15,
    mult: { skip: 0.6, dance: 1.0, arms: 0.25, sing: 2.4, noise: 1.1 },
    match: 'sing', matchLabel: 'ハモった',
    look: { skin: '#f3cfae', hair: '#8a5a33', hairStyle: 'beanie', outfit: 'hoodie', hat: '#2f9e8f', top: '#7b5cd6', bottom: '#2a2d3a', shoe: '#e9e2d0', headphones: true },
  },
  hurry: {
    id: 'hurry', trait: '急いでいる', name: '急ぐサラリーマン',
    hint: '時計ばかり見ている。最短ルートで抜けたいらしい。',
    speed: 2.0, r: 0.27, react: 0.12, dodgeSpeed: 3.4, dodgeMag: 0.8, wideMag: 1.35,
    mult: { skip: 0.35, dance: 0.3, arms: 2.6, sing: 0.25, noise: 0.7 },
    match: 'arms', matchLabel: '最短ルートをふさいだ',
    look: { skin: '#f1caa6', hair: '#26211f', hairStyle: 'side', outfit: 'suit', top: '#2f4170', bottom: '#2f4170', shoe: '#1d1a18', tie: '#d8323a', briefcase: '#7a4a2a' },
  },
  phone: {
    id: 'phone', trait: 'マイペース', name: '歩きスマホの人',
    hint: '画面に夢中で、前を見ていない。',
    speed: 0.8, r: 0.27, react: 0.3, dodgeSpeed: 2.6, dodgeMag: 1.0,
    mult: { skip: 1.4, dance: 2.0, arms: 1.5, sing: 0.9, noise: 1.3 },
    unaware: true,
    phone: { attention: 3.5, sound: { sing: 0.5, noise: 1.0 } },
    match: 'combo', matchLabel: '気づかせてから驚かせた',
    look: { skin: '#f4d4b8', hair: '#5b3c2c', hairStyle: 'bob', outfit: 'hoodie', top: '#9fb0c2', bottom: '#3b4252', shoe: '#e9e2d0', phone: true },
  },
  dancer: {
    id: 'dancer', trait: 'ダンス好き', name: 'ノリノリのダンサー',
    hint: '体が勝手にリズムをとっている。踊りには目がない。',
    speed: 1.1, r: 0.27, react: 0.2, dodgeSpeed: 3.0, dodgeMag: 1.3,
    mult: { skip: 1.1, dance: 2.1, arms: 0.35, sing: 0.8, noise: 0.5 },
    copies: ['dance'], // 踊るとすぐ踊り返してくる
    hype: { d: 7, speed: 1.3, need: 1.6 }, // 遠くで踊ると、盛り上がって早足になり、もっと見たがる
    match: 'dance', matchLabel: 'ダンスバトル',
    look: { skin: '#e2a77e', hair: '#2a1d18', hairStyle: 'afro', outfit: 'jersey', top: '#f0b323', bottom: '#2b2f3d', shoe: '#ffffff' },
  },
  mimic: {
    id: 'mimic', trait: '不思議な人', name: 'パントマイムの人',
    hint: 'こちらの動きをじっと見ている。マネが得意らしい。',
    speed: 0.95, r: 0.26, react: 0.25, dodgeSpeed: 2.6, dodgeMag: 1.05,
    mult: { skip: 0.55, dance: 0.55, arms: 0.55, sing: 0.55, noise: 0.55 },
    copies: 'all', // 何でもマネしてくる
    mimic: { variety: 0.6 }, // 同じ行動を続けるとマネされて効かない。ちがう行動を重ねるほど効く
    match: 'variety', matchLabel: 'マネしきれない',
    look: { skin: '#f7f4ef', hair: '#1c1b22', hairStyle: 'beret', hat: '#1c1b22', outfit: 'stripe', top: '#ffffff', stripe: '#1c1b22', bottom: '#1c1b22', shoe: '#1c1b22', mime: true },
  },
};

// ステージの最初の 5 人（あとはランダム）
// 練習モードの一覧の並び
export const FIRST_ORDER = ['timid', 'music', 'hurry', 'phone', 'tough'];
// 10 人勝負の 1 人目には出さない相手（ふつうの攻め方が通じない）
export const FIRST_AVOID = ['tough', 'mimic'];

export const PLAYER_LOOK = { skin: '#f1c8a3', hair: '#2a211d', hairStyle: 'short', outfit: 'hoodie', top: '#ff7a1a', bottom: '#2b3350', shoe: '#f4f1ea', backText: '直進' };

// 相手のセリフ。react は行動ごと、ほかは出来事ごと
export const LINES = {
  timid: {
    react: {
      skip: ['あっ…どうぞ…', 'ス、スキップ…？'],
      dance: ['えっ、な、なに…', 'お、おどってる…'],
      arms: ['ひっ…', 'な、なんですか…'],
      sing: ['う、うた…？', '……？'],
      noise: ['ひぃっ！', 'な、なんの音…！？'],
    },
    freeze: ['ひっ………', '（かたまった）'],
    dodge: ['ど、どうぞ…！', 'すみません…！', 'ごめんなさい…！'],
    pass: ['（こわかった…）', '（今日はついてない…）'],
    bump: ['いたっ…！', 'ご、ごめんなさい！'],
    brush: ['す、すみません！'],
    yield: ['あっ…ありがとうございます…'],
  },
  tough: {
    react: {
      skip: ['なめてんのか？', 'ふざけてんのか？'],
      dance: ['なんだその踊りは', 'ふざけてんじゃねえぞ'],
      arms: ['あ？ 上等だ', 'やんのか？'],
      sing: ['うるせえ', 'へたくそ'],
      noise: ['…なんだ今の', '…気味わりいな'],
    },
    think1: ['……', '（どかねえ気か？）'],
    think2: ['（こいつ…マジでどかねえ…）', '（…目がマジだ）'],
    dodge: ['チッ…', '…今日のところは勘弁してやる'],
    pass: ['（なんなんだあいつ…）', '（…根性あるじゃねえか）'],
    bump: ['ってえな！'],
    brush: ['いてえな', 'どこ見てんだ'],
    yield: ['フン', 'わかりゃいいんだよ'],
  },
  music: {
    react: {
      skip: ['？', 'リズム感いいね'],
      dance: ['お、ノってるね〜', 'いいダンス〜'],
      arms: ['（聞こえてない）', '？'],
      sing: ['♪〜 いい声！', 'ハモらせて〜♪', 'その曲知ってる！'],
      noise: ['お、いいビート', '新しいジャンル？'],
    },
    dodge: ['♪〜（くるっ）', 'イェ〜イ♪'],
    pass: ['♪〜♪〜', '（いい日だな〜）'],
    bump: ['おっと、ごめ〜ん'],
    brush: ['おっと、ごめ〜ん'],
    yield: ['あ、どうも〜♪', 'サンキュ〜♪'],
  },
  hurry: {
    react: {
      skip: ['チッ', '急いでるんだ'],
      dance: ['踊ってる場合か！', '今それどころじゃない！'],
      arms: ['うわっ、回り込む！', 'じゃ、じゃあこっちだ！'],
      sing: ['（無視）', 'うるさい！'],
      noise: ['なんだよ…！', 'え、何の音！？'],
    },
    dodge: ['失礼！', 'すいません急いでます！'],
    pass: ['（遅刻する…！）', '（あと3分…！）'],
    bump: ['うわあっ！'],
    brush: ['痛っ！ 急いでるのに！'],
    yield: ['どうも！', 'すいません急いでて！'],
  },
  phone: {
    react: {
      skip: ['え、スキップ…'],
      dance: ['え、こわ…', 'なにあの人…'],
      arms: ['な、なに…？'],
      sing: ['…歌ってる'],
      noise: ['また鳴った！'],
    },
    ignored: ['（スマホに夢中）', '（ポチポチ…）', '（見てない）'],
    notice: { sing: ['ん？', 'なんか聞こえる…'], noise: ['うわっ！？ なに！？', 'え、なんの音！？'], look: ['ん？ なんか動いた', '（目の端になにか…）'] },
    unnotice: ['（気のせいか）', '（またスマホ…）'],
    dodge: ['あ、すいません', 'うわ、ごめんなさい'],
    pass: ['（今の何だったんだ…）', '（ポチポチ…）'],
    bump: ['いてっ！ スマホが…', 'うわっ、すいません！'],
    brush: ['あ、すいません…'],
    yield: ['（ポチポチ…）'],
  },
};

LINES.dancer = {
  react: {
    skip: ['お、いいステップ', 'リズムあるじゃん'],
    dance: ['キタキタ〜！', 'ダンスバトルだ！', 'やるじゃん！'],
    arms: ['…それ振り付け？', '？'],
    sing: ['歌もいいけど…', 'ノれる曲だね'],
    noise: ['なにそのビート…', '？？'],
  },
  hype: ['うおお、アガってきた！', 'もっと来いよ！'],
  copy: ['（踊り返す）', 'こうだ！'],
  dodge: ['ターン！', 'くるっと♪'],
  pass: ['（いいバトルだった…）', '♪〜'],
  bump: ['イテッ！'],
  brush: ['おっとと！'],
  yield: ['サンキュー！', 'イェイ♪'],
};
LINES.mimic = {
  react: {
    skip: ['（スキップ…）', '（じっ…）'],
    dance: ['（おどる…）', '（なるほど…）'],
    arms: ['（両手…）', '（ふむ…）'],
    sing: ['（くちパク…）', '（……♪）'],
    noise: ['（音のマネ…）', '（ポ、ポワ…）'],
  },
  copied: ['（同じ動きでマネされた）', '（完ぺきにマネされた）'],
  copy: ['（マネしている）'],
  dodge: ['（お手上げのポーズ）', '（見えないカベにぶつかった）'],
  pass: ['（……）', '（礼）'],
  bump: ['（見えないカベのフリ）'],
  brush: ['（よろめくマネ）'],
  yield: ['（どうぞのポーズ）'],
};

export const FAIL_TEXT = {
  bump: 'ドンッ！ ぶつかってしまった…',
  brush: '肩がぶつかってしまった…',
  yield: '思わず道を譲ってしまった…',
};

// 難易度：pace は歩く速さの倍率、need はゆずり度の満タンの倍率
export const LEVELS = {
  easy: { id: 'easy', label: 'かんたん', pace: 0.85, need: 0.9, desc: 'ゆっくり来る' },
  normal: { id: 'normal', label: 'ふつう', pace: 1, need: 1, desc: 'ふつうの速さ' },
  hard: { id: 'hard', label: 'むずかしい', pace: 1.35, need: 1.1, desc: '速く来る。手ごわい' },
};
export const LEVEL_ORDER = ['easy', 'normal', 'hard'];

// 遊び方
export const MODES = {
  ten: { id: 'ten', label: '10人勝負', desc: '10人に道を譲らせる。プライドは3つ' },
  endless: { id: 'endless', label: 'エンドレス', desc: '1人ごとにどんどん速くなる。プライドが尽きるまで' },
  crowd: { id: 'crowd', label: '100人行列', desc: '100人がずらっと並んで来る。まとめて避けさせろ' },
};
export const MODE_ORDER = ['ten', 'endless', 'crowd'];

// エンドレス：1 人ごとに速くなる（上限あり）。ゆずり度も少しずつ増える
export const ENDLESS = { paceStep: 0.05, paceMax: 3.0, needStep: 0.01, needMax: 1.2 };

// 100人行列：range より近い人に行動が届く。gap は前後の人の間（m）
export const CROWD = {
  count: 100,
  range: 12,
  gap: [1.7, 2.5],
  // 判定をゆるく（何人もまとめて相手にするので、1 人勝負よりやさしく）
  need: 0.7, // ゆずり度の満タンを少なく
  clear: 0.7, // 通り抜けられる幅：これだけ横にずれていれば成功（肩がかすってもセーフ）
  react: 0.6, // 避けると決めてから動き出すまでの時間を短く
  dodge: 1.3, // 横へ動く速さを速く
  look: 0.6, // 歩きスマホの人：画面を見ていても、見た目の行動が目の端に入る（効き目の倍率）
  habitD: 8, // これより近くで見せた行動だけ「慣れ」に数える
  toughNear: 3.5, // 強気な人：これより遠いと、ほかの人に向けた行動だと思って気にしない
  toughBlock: 0.6, // 強気な人：ふざけたあと、無言の圧が戻るまでの時間（1 人勝負は 2 秒）
  follow: 1.1, // 前の人とこれより近づくと、追いつかずに後ろで待つ
  sway: 0.3, // 並びの左右のばらつき（後ろの人も見えるように）
  group: 40, // まとめて避けさせたとき、2 人目から 1 人ごとに足す点
  combo: 10, // 連続成功 1 回ごとに足す点
  comboMax: 30,
  // 並ぶ人の割合（強気な人は少なめ）
  weights: { timid: 17, music: 15, hurry: 15, phone: 14, dancer: 15, mimic: 12, tough: 8 },
};

export const RANKS = [
  { min: 3000, title: '歩道の覇王' },
  { min: 2200, title: '道の主' },
  { min: 1500, title: 'ゆずらない人' },
  { min: 800, title: 'ちょっと頑固な人' },
  { min: 0, title: 'ふつうの通行人' },
];
export const RANK_OVER = { title: 'すぐ譲る人' };
// エンドレス：道を譲らせた人数で決まる
export const ENDLESS_RANKS = [
  { min: 50, title: '歩道の覇王' },
  { min: 30, title: '道の主' },
  { min: 20, title: 'ゆずらない人' },
  { min: 10, title: 'ちょっと頑固な人' },
  { min: 0, title: 'ふつうの通行人' },
];
// 100人行列：道を譲らせた人数で決まる
export const CROWD_RANKS = [
  { min: 100, title: '歩道のモーセ' },
  { min: 90, title: '人波を割る者' },
  { min: 75, title: '行列の覇王' },
  { min: 55, title: 'ゆずらない人' },
  { min: 30, title: 'ちょっと頑固な人' },
  { min: 0, title: 'もみくちゃの通行人' },
];
