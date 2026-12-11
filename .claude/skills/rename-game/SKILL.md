---
name: rename-game
description: ゲームの表示名（タイトル）を変えるときに、サイトとゲームのリポジトリで直す場所をもれなく直すために使う。
---

# ゲームの名前を変える

id と URL（`/<id>/`）は変えない。変えるのは表示名だけ。URL を変えると、ブックマークや検索結果、セーブデータが切れるため。

## 直す場所
サイト（このリポジトリ）
- `_data/site.json` の作品の `name` `catch` `description` `alt`（名前が入っていれば）
- `_src/NN-<id>.html` の `title:` `crumb:` `<h1>`、本文中の名前、iframe の `title`
- 名前が出てくる記事やお知らせ：`grep -rn "旧名" _src _data` で探す
- `python3 _tools/build.py` で書き出し直す（浅いクローンなら先に `git fetch --unshallow`）

ゲームのリポジトリ
- `index.html` の `<title>` と OGP（`og:title` など）、`manifest.webmanifest` の `name` `short_name`（あれば）
- 画面に出るタイトル（タイトル画面、ロゴ、共有文）
- `README.md` の見出しと、旧題の記録（「旧題 ○○」を一行残す）
- `CLAUDE.md` の「このリポジトリ」

## 確かめること
- `grep -rn "旧名"` が、旧題の記録以外で0件になる
- Playwright でタイトル画面と紹介ページを開き、新しい名前が出ている
- 作業履歴は両方のリポジトリに書き、プルリクエストも両方で作る。説明にもう一方のリンクを入れる
