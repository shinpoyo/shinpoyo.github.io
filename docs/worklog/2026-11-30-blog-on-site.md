# 2026-11-30 ブログをサイトに載せる

## 依頼
「ブログも載せたいよね？shinpoyo.com/blog もあるよ」（shinji）。
ブログ「しんぽよの開発メモ」は別リポジトリ shinpoyo/blog（GitHub Pages で shinpoyo.com/blog/ に出る）で、サイト本体からはどこにもリンクがなかった。

## やったこと
- **ヘッダーとフッターに「ブログ」**（`/blog/`）を足した。全ページに出る（`_tools/build.py` の `NAV` と `FOOT`）
- **トップに「ブログ」欄**：「新しい記事」の下に、ブログの新しい記事 3 件と「ブログをすべて見る」。本文の `<!-- BLOG:3 -->` を build.py が置き換える
- **記事一覧（/articles/）** にブログへの一文
- **サイトマップ**に `shinpoyo.com/blog/` と各ブログ記事を入れた（ブログのリポジトリには sitemap がないため）
- **ブログの記事一覧は自動で取ってくる**：`_tools/fetch_blog.py` がブログのトップの `post-card` から日付・題名・紹介文を読み、`_data/blog.json` に書く。公開中のページが取れなければ GitHub の main を見る
  - 毎日の自動並べ替え（`.github/workflows/sort-works-by-plays.yml`）で一緒に実行する。ブログに記事を足せば、翌日（日本時間 3:40）にトップとサイトマップへ載る。すぐ載せたいときは Actions の「Sort works by plays」を手で実行する
  - 回数とブログのどちらか一方が取れれば書き出す。コミットの文言を「作品一覧の並びとブログの記事を更新する（自動）」に変えた
- ブログの記事の書き方（`<div class="post-card">` に日付・`<h2><a>` 題名・`<p>` 紹介）を変えると読めなくなる。そのときは fetch_blog.py の `parse` を合わせる

## 確かめたこと
- `python3 _tools/fetch_blog.py` で 1 件（2026-11-26 の記事）を取れた（この環境からは shinpoyo.com に出られないので GitHub の main から）
- `python3 _tools/build.py` で書き出し。トップのブログ欄・ヘッダー・フッター・sitemap に入っている
- Playwright（幅 390px / 1280px）でトップが横にはみ出さないこと。ヘッダーのメニューは 390px で 2 行（前から 2 行）
- BrainFit（SmartBrain）はブログ記事にも出てこないことを確認
