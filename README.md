# shinpoyo.github.io

shinpoyo の個人サイト **https://shinpoyo.com/** 。各プロジェクトの GitHub Pages は `https://shinpoyo.com/<リポジトリ名>/` で配信される。

## 構成

| パス | 内容 |
|---|---|
| `/` | トップ（作品一覧・お知らせ） |
| `/works/` | 作品一覧と、作品ごとの紹介ページ（遊び方・FAQ など） |
| `/articles/` | 記事（`_src` で `date:` を付けたページが自動で一覧に載る） |
| `/about/` `/contact/` `/privacy/` | このサイトについて・お問い合わせ・プライバシーポリシー |
| `assets/` | 共通 CSS（`site.css`）と画像 |
| `admin/` | 掲載ゲーム・お知らせを直す管理ページ（リンクなし・noindex。[docs/site-settings.md](docs/site-settings.md)） |
| `ads.js` | 広告（AdSense）の設定。ID が空なら何も出さない |
| `ads.txt` `robots.txt` `sitemap.xml` `feed.xml` | 広告・検索エンジン・フィード向け（`sitemap.xml` と `feed.xml` は自動で書き出す） |

## ページの編集

掲載ゲームの一覧・並び順・新作・紹介文とお知らせは `_data/site.json` にある。ふだんは管理ページ https://shinpoyo.com/admin/ で直す（[docs/site-settings.md](docs/site-settings.md)）。

ページ本文は `_src/*.html` にあり、共通のヘッダー・フッターは `_tools/build.py` が付ける。

```bash
python3 _tools/build.py        # _src から各 index.html と sitemap.xml を書き出す
python3 _tools/make_icons.py   # アイコン（favicon.ico など）を作り直すときだけ
```

- `_src` を直したら必ず実行して、書き出された HTML も一緒にコミットする（GitHub Pages はビルドせずにそのまま公開）
- `_` で始まるフォルダは公開されない
- 構造化データ（JSON-LD）・パンくず・sitemap の lastmod・記事のシェアリンクは自動で付く。作品ページは `game_url:` `genre:` を書くと作品（VideoGame）として扱われる
- 新作は `_data/site.json`（管理ページの「新作の期限」）に `new_until: YYYY-MM-DD` を書くと、その日まで一覧の先頭に「新作」の札つきで並ぶ（遊ばれた回数の順より優先。毎日の自動並べ替えで外れる）
- 子ども向けなど広告を置かない作品ページは `ads: none`
- 作品ページに `<div class="game-embed">`（iframe）を書くと、ビルドでページの一番上に移り、「ここを押して遊ぶ」の表紙が付く（押すまでゲームは読み込まない。`assets/game-embed.js`）

## ドキュメント

- サイトの設定と管理ページ：[docs/site-settings.md](docs/site-settings.md)

- 独自ドメインの設定：[docs/custom-domain.md](docs/custom-domain.md)
- 広告（AdSense）の導入手順：[docs/adsense.md](docs/adsense.md)
- アクセス解析の導入手順：[docs/analytics.md](docs/analytics.md)
- サイトの品質チェックと改善の順番：[docs/quality-audit.md](docs/quality-audit.md)
- AdSense で収益を上げているサイトの特徴 20 と反映状況：[docs/adsense-success-features.md](docs/adsense-success-features.md)
- Search Console の確認手順：[docs/search-console.md](docs/search-console.md)
- アルケマージ・ディフェンス（ゲーム本体は別リポジトリ [alchemerge_defense](https://github.com/shinpoyo/alchemerge_defense)。紹介ページは `_src/35-alchemerge-defense.html`）
- ゲームのレビューと改善点（2026-10-27）：[docs/game-review-2026-10-27.md](docs/game-review-2026-10-27.md)
- サイトを育てる施策（2026-11-26）：[docs/growth-plan-2026-11.md](docs/growth-plan-2026-11.md)
- デザイン刷新の3案と仕上がり（2026-12-06）：[docs/design/](docs/design/)
- 作業履歴：[docs/worklog.md](docs/worklog.md)

© 2026 shinpoyo. All rights reserved.
