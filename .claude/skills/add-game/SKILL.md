---
name: add-game
description: 新しいゲームを shinpoyo.com に載せるとき（作品一覧への追加、紹介ページの作成）に使う。
---

# 新しいゲームをサイトに載せる

ゲーム本体は別リポジトリにある前提。ここではサイト側の作業だけをする。

## 先に確かめること
- ゲームの id（URL の `/<id>/` になる。リポジトリ名と同じにする）
- 配信のしかた：ゲームのリポジトリの GitHub Pages か、このリポジトリに `<id>/` フォルダでコピーを置くか。決まっていなければ shinji に聞く
- 表示名、ジャンル、対応端末（スマホ・PC）、セーブの場所

## 手順
1. `_data/site.json` の `works` に1件足す。既存の作品（例：`michiwo`）と同じ項目をそろえる：`id` `name` `show` `category` `status` `new_until`（2週間ほど先の日付） `catch` `description` `tags` `image` `alt` `play_url`（`/<id>/`） `play_label` `guide_label` `genre` `device` `save`
2. `assets/img/<id>.jpg` に一覧用の画像を置く。Playwright でゲーム画面を撮って作ってよい
3. `_src/NN-<id>.html` に紹介ページを作る。番号は作品ページの並び（`20`〜`49`）の空きを使う。既存の `_src/41-michiwo.html` をひな形にして、`path: works/<id>/` `game_url: <id>/` `genre:` を書く
4. このリポジトリにコピーを置く場合は `<id>/` にゲームのファイルを置く
5. 浅いクローンなら `git fetch --unshallow` してから `python3 _tools/build.py`
6. Playwright で `/`・`/works/`・`/works/<id>/` をスマホ（390px）と PC（1280px）で開き、表示とコンソールエラーを確かめる
7. 作業履歴 `docs/worklog/YYYY-MM-DD-add-<id>.md` を書き、プルリクエストを作る

## 注意
- ゲームのリポジトリで GitHub Pages を使う場合、Pages の有効化はクラウドからはできない。shinji に「Settings → Pages → Source」の手順を伝える
- 同じ id のフォルダがこのリポジトリにもあると、ゲームのリポジトリ側の Pages が優先される。両方に置かない
