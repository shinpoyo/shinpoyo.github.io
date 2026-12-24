# もじのみちとほしくずプッシャーを作品一覧と紹介ページから外す

## 依頼
「もじのみちと星屑プッシャーも非公開にする」
（直前の「星泳ぎ」と同じく、一覧と紹介ページ・画像を消し、ゲーム本体のフォルダはそのまま残す形で進めた）

## やったこと
- `_data/site.json` の作品一覧から `kana-michi`（もじのみち）と `medal_game`（ほしくずプッシャー）を消した
- `_src/10-works.html` の「遊び方で選ぶ」から「ほしくずプッシャー」を消した
- 紹介ページの元ファイル（`_src/44-kana-michi.html`・`_src/45-medal_game.html`）と、書き出されていた紹介ページ（`works/kana-michi/index.html`・`works/medal_game/index.html`）を消した
- 一覧と紹介ページで使っていた画像 11 枚（`assets/img/kana-michi*.jpg` の 4 枚、`assets/img/medal_game*.jpg` の 7 枚）を消した
- `_tools/build.py` でサイト全体を書き出し直した（トップの作品数は 16→14、注目の作品 6 本・カード一覧、作品一覧と比較表、各作品ページの「ほかの作品」、`sitemap.xml`、`works.json`、`plays.js` の対象から 2 作品が消えた）
- ゲーム本体の `kana-michi/`・`medal_game/` フォルダと、過去の作業履歴はそのまま残した

## 確かめたこと
- リポジトリ内を検索し、`kana-michi/`・`medal_game/` 本体、過去の作業履歴、自動更新される `_data/plays.json` 以外に 2 作品の記述が残っていないことを確認した
- 手元でローカルサーバーを動かし、Playwright（Chromium）でスマホ幅（390px）と PC 幅（1280px）の画面を確認した
  - `/`・`/works/`・`/works/juunishi/`：すべて 200、2 作品の記載なし、画像切れ・横はみ出し・コンソールエラーなし。トップの作品数は 14、注目の作品は 6 作品（十二支、解散。／SWIPE DECK／けしカス／マシマシ打／ねーちゃんとオセロ／アルケマージ・ディフェンス）
  - `/works/kana-michi/`・`/works/medal_game/`：どちらも 404
  - `/kana-michi/`・`/medal_game/`：どちらも 200、画面が表示され、エラーなし

## できなかったこと・残り
- 本番サイトでの確認はマージのあとに行う
- `_data/plays.json` に残っている直近 30 日分の記録は、毎日の自動更新で期間を過ぎると自動で消える
