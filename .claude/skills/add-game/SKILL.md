---
name: add-game
description: 新しいゲームを作り始めるとき、または作ったゲームを shinpoyo.com に載せるとき（_games への追加、書き出しの設定、作品一覧と紹介ページ）に使う。
---

# 新しいゲームを載せる

ゲームもサイトもこのリポジトリにある。リポジトリの設定を変える必要はない。

## 先に決めること
企画書があれば、`docs/game-plan-template.md` の項目と見比べて、空いているところを確かめる。
- ゲームの id（英小文字と `_`。URL の `/<id>/` とフォルダ名になる。あとから変えない）
- 表示名、ジャンル、対応端末（スマホ・PC）

## 手順
1. ひな形から作る：`python3 _tools/new_game.py <id> "<表示名>"`
   - `_games/<id>/` に、画面・セーブ（キーは `<id>.` で始まる）・テスト・`game.json`・`CLAUDE.md`・`docs/spec.md`（企画で決めたこと）ができる
   - すでにコードがあるゲームを持ってくるときは、ひな形で作ってから中身を入れ替える
2. `_games/<id>/CLAUDE.md` と `docs/spec.md` の（ ）を埋める。企画書があれば、そこから書く
3. ゲームを作る。ファイルやフォルダを増やしたら `game.json` の `files` にも足す
   - ビルドするゲームにするなら `game.json` を `{"id": "<id>", "name": "<表示名>", "install": "npm ci", "test": "npm test", "build": "npm run build", "output": "dist"}` にする。Vite なら `base: './'`（`/<id>/` の下で動くように）
4. `python3 _tools/build_games.py --test <id>` で `<id>/` に書き出す
5. 作品一覧に載せる
   - `_data/site.json` の `works` に1件足す。既存の作品（例：`michiwo`）と同じ項目をそろえる：`id` `name` `show` `category` `status` `new_until`（2週間ほど先の日付） `catch` `description` `tags` `image` `alt` `play_url`（`/<id>/`） `play_label` `guide_label` `genre` `device` `save`
   - `assets/img/<id>.jpg` に一覧用の画像を置く。Playwright でゲーム画面を撮って作ってよい
   - `_src/NN-<id>.html` に紹介ページを作る。番号は作品ページの並び（`20`〜`49`）の空きを使う。`_src/41-michiwo.html` をひな形にして、`path: works/<id>/` `game_url: <id>/` `genre:` を書く
6. 浅いクローンなら `git fetch --unshallow` してから `python3 _tools/build.py`
7. `python3 _tools/build_games.py --check` で、表示名がゲーム・作品一覧・紹介ページでそろっているかを見る。`python3 -m http.server` で、`/<id>/`・`/`・`/works/`・`/works/<id>/` をスマホ（390px）と PC（1280px）で開き、表示とコンソールエラーを確かめる
8. 作業履歴 `_games/<id>/docs/worklog/YYYY-MM-DD-内容.md` を書き、プルリクエストを作る。main に入れば、そのまま公開される
9. マージされたら、クラウドブラウザで https://shinpoyo.com/<id>/ を開き、スマホ幅と PC 幅で起動まで確かめる（Actions の「Check published games」の結果も見る）

## 注意
- まだ載せたくない試作は、5 を飛ばす（`/<id>/` で遊べるが一覧には出ない）か、`site.json` で `show: false` にする
- `<id>/` は書き出し結果なので手で直さない
