# もじのみちを作品一覧に載せる

## 依頼
「いいね、githubリポジトリ作って、shinpoyo.github.io入れて、shinpoyo.comに載せる」

## やったこと
- `shinpoyo/kana-michi` から `_tools/deliver_game.py` で書き出したビルド済み一式を `kana-michi/` に置いた（`version.json`・新しい版のお知らせ込み）
- `_data/site.json` の作品一覧に `kana-michi`（もじのみち）を足した。カテゴリは子ども向け、広告なし、新作の札は 2026-12-28 まで
- 紹介ページ `_src/44-kana-michi.html`（`ads: none`）を作り、`_tools/build.py` で全ページ・`sitemap.xml`・`feed.xml` を書き出した
- 一覧用の画像 `assets/img/kana-michi.jpg` と紹介ページの画面 3 枚（選択中・走行中・ゴール）をゲームのスクリーンショットから作成した

## 確かめたこと
- `py _tools/deliver_game.py D:\idea\builds\kana-michi --test` で必須テスト 25/25 通過と名前の整合（警告 0 件）を確認した
- ローカル配信で `/`・`/works/`・`/works/kana-michi/`・`/kana-michi/` をスマホ（390px）と PC（1280px）で開き、すべて HTTP 200・コンソールエラーなし・表示崩れなしを Playwright とスクリーンショット目視で確かめた

## できなかったこと・残り
- PR のマージは shinji の判断で行う
- 今後の自動配達のため、`shinpoyo/kana-michi` の GitHub Secrets に `SITE_DEPLOY_KEY` を登録する作業（登録前でも今回の PR に `kana-michi/` が入っているため、マージ後すぐ遊べる）
- マージ後の本番（https://shinpoyo.com/kana-michi/）での表示確認（マージ後に `check-published.yml` が自動で走る）
