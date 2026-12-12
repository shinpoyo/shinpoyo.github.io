---
name: rename-game
description: ゲームの表示名（タイトル）を変えるときに、ゲームとサイトで直す場所をもれなく直すために使う。
---

# ゲームの名前を変える

id と URL（`/<id>/`）とフォルダ名は変えない。変えるのは表示名だけ。URL を変えると、ブックマークや検索結果、セーブデータが切れるため。
ゲームはゲームのリポジトリ（`shinpoyo/<id>`）、作品一覧と紹介ページはこのリポジトリにあるので、プルリクエストは2つになる。同じ名前になるよう、両方を続けて直す。

## 直す場所
ゲーム（ゲームのリポジトリ）
- `game.json` の `name`
- `index.html` の `<title>` と OGP（`og:title` など）、`manifest.webmanifest` の `name` `short_name`（あれば）
- 画面に出るタイトル（タイトル画面、ロゴ、共有文）
- `README.md` の見出しと、旧題の記録（「旧題 ○○」を一行残す）
- `CLAUDE.md` の「このリポジトリ」

サイト
- `_data/site.json` の作品の `name` `catch` `description` `alt`（名前が入っていれば）
- `_src/NN-<id>.html` の `title:` `crumb:` `<h1>`、本文中の名前、iframe の `title`
- 名前が出てくる記事やお知らせ

## 手順
1. ゲームのリポジトリで `grep -rn "旧名" . --exclude-dir=node_modules`、ここで `grep -rn "旧名" _src _data` をして、直す場所を全部出す
2. 直す
3. ゲームのリポジトリでテスト、ここで `python3 _tools/build.py`（浅いクローンなら先に `git fetch --unshallow`）
4. `python3 _tools/deliver_game.py ../<id> --no-place` で名前の食い違いの警告が出ないこと。もう一度 1 の grep をして、旧題の記録以外で0件になることを確かめる
5. `python3 -m http.server` でタイトル画面と紹介ページを開き、新しい名前が出ていることを確かめる
6. 両方のリポジトリで作業履歴を書いて、プルリクエストを作る。サイト側を先にマージすると、ゲームが届いたときに名前の警告が出ない
