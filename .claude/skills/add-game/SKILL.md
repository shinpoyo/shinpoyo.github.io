---
name: add-game
description: 新しいゲームを作り始めるとき、または作ったゲームを shinpoyo.com に載せるとき（_games への追加、書き出しの設定、作品一覧と紹介ページ）に使う。
---

# 新しいゲームを載せる

ゲームもサイトもこのリポジトリにある。リポジトリの設定を変える必要はない。

## 先に決めること
- ゲームの id（英小文字と `_`。URL の `/<id>/` とフォルダ名になる。あとから変えない）
- 表示名、ジャンル、対応端末（スマホ・PC）

## 手順
1. `_games/<id>/` を作り、ゲームのコードを置く
2. `_games/<id>/game.json` を書く
   - ビルドのないゲーム：`{"id": "<id>", "files": ["index.html", "style.css", "js"]}`（公開するものを全部並べる）
   - ビルドするゲーム：`{"id": "<id>", "install": "npm ci", "test": "npm test", "build": "npm run build", "output": "dist"}`
   - Vite を使うなら `base: './'` にする（`/<id>/` の下で動くように）
3. `_games/<id>/CLAUDE.md` に、このゲームのこと（何のゲームか、つくり、コマンド）を書く。既存の `_games/michiwo/CLAUDE.md` を見本にする
4. `python3 _tools/build_games.py --test <id>` で `<id>/` に書き出す
5. 作品一覧に載せる
   - `_data/site.json` の `works` に1件足す。既存の作品（例：`michiwo`）と同じ項目をそろえる：`id` `name` `show` `category` `status` `new_until`（2週間ほど先の日付） `catch` `description` `tags` `image` `alt` `play_url`（`/<id>/`） `play_label` `guide_label` `genre` `device` `save`
   - `assets/img/<id>.jpg` に一覧用の画像を置く。Playwright でゲーム画面を撮って作ってよい
   - `_src/NN-<id>.html` に紹介ページを作る。番号は作品ページの並び（`20`〜`49`）の空きを使う。`_src/41-michiwo.html` をひな形にして、`path: works/<id>/` `game_url: <id>/` `genre:` を書く
6. 浅いクローンなら `git fetch --unshallow` してから `python3 _tools/build.py`
7. `python3 -m http.server` で、`/<id>/`・`/`・`/works/`・`/works/<id>/` をスマホ（390px）と PC（1280px）で開き、表示とコンソールエラーを確かめる
8. 作業履歴 `_games/<id>/docs/worklog/YYYY-MM-DD-内容.md` を書き、プルリクエストを作る。main に入れば、そのまま公開される

## 注意
- まだ載せたくない試作は、5 を飛ばす（`/<id>/` で遊べるが一覧には出ない）か、`site.json` で `show: false` にする
- `<id>/` は書き出し結果なので手で直さない
