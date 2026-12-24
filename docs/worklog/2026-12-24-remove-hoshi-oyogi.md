# 星泳ぎを作品一覧と紹介ページから外す

## 依頼
「星泳ぎ載せなくていいや」
（どこまで外すか確認したところ、「一覧と紹介ページだけ消す（/hoshi-oyogi/ のゲーム本体はそのまま残す）」と返事をもらった）

## やったこと
- `_data/site.json` の作品一覧から `hoshi-oyogi`（星泳ぎ）を消した
- 紹介ページの元ファイル `_src/43-hoshi-oyogi.html` と、書き出されていた `works/hoshi-oyogi/index.html` を消した
- 一覧と紹介ページで使っていた画像 4 枚（`assets/img/hoshi-oyogi.jpg`・`hoshi-oyogi-title.jpg`・`hoshi-oyogi-play.jpg`・`hoshi-oyogi-result.jpg`）を消した
- `_tools/build.py` でサイト全体を書き出し直した（トップの注目の作品・カード一覧・作品数 16→15、作品一覧と比較表、各作品ページの「ほかの作品」、`sitemap.xml`、`works.json`、各ページの `plays.js` の対象から星泳ぎが消えた）
- ゲーム本体の `hoshi-oyogi/` フォルダと、過去の作業履歴 `docs/worklog/2026-12-14-hoshi-oyogi.md` はそのまま残した

## 確かめたこと
- リポジトリ内を検索し、`hoshi-oyogi/` 本体・過去の作業履歴・自動更新される `_data/plays.json` 以外に「星泳ぎ」「hoshi-oyogi」が残っていないことを確認した
- 手元でローカルサーバーを動かし、Playwright（Chromium）でスマホ幅（390px）と PC 幅（1280px）の画面を確認した
  - `/`・`/works/`・`/works/medal_game/`：すべて 200、星泳ぎの記載なし、画像切れ・横はみ出し・コンソールエラーなし。トップの作品数は 15、注目の作品は 6 作品（6 つ目に「ねーちゃんとオセロ」が入った）
  - `/works/hoshi-oyogi/`：404（紹介ページが消えている）
  - `/hoshi-oyogi/`：200、タイトル画面が表示され、エラーなし（ゲーム本体はそのまま残っている）

## できなかったこと・残り
- 本番サイトでの確認はマージのあとに行う
- `_data/plays.json` に残っている直近 30 日分の記録（1 回）は、毎日の自動更新で期間を過ぎると自動で消える
