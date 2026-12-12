---
name: add-game
description: 新しいゲームを作り始めるとき、または作ったゲームを shinpoyo.com に載せるとき（ゲームのリポジトリからの配達の設定、作品一覧と紹介ページ）に使う。
---

# 新しいゲームを載せる

ゲームの元のコードは、ゲームごとのリポジトリ（`shinpoyo/<id>`）に置く。このリポジトリには、作品一覧・紹介ページと、自動で届くビルド済みだけが入る。

## 先に決めること
企画書があれば、`docs/game-plan-template.md` の項目と見比べて、空いているところを確かめる。
- ゲームの id（英小文字と `_`。URL の `/<id>/` とリポジトリ名になる。あとから変えない）
- 表示名、ジャンル、対応端末（スマホ・PC）

## ゲームのリポジトリ側
1. リポジトリ `shinpoyo/<id>` を作る（shinji の作業。最初に `main` を作ってから作業ブランチを切る）
2. 直下に `game.json` を置く。書き方は `_tools/deliver_game.py` の先頭。例：
   - ビルドなし：`{"id": "<id>", "name": "<表示名>", "test": "npm test", "files": ["index.html", "style.css", "js"]}`（ファイルやフォルダを増やしたら `files` にも足す）
   - ビルドあり：`{"id": "<id>", "name": "<表示名>", "install": "npm ci", "test": "npm test", "build": "npm run build", "output": "dist"}`。Vite なら `base: './'`
3. `.github/workflows/deliver.yml` を置く。shinpoyo/swipe_deck のものをそのまま写してよい（中身は、このリポジトリの `deliver-game.yml` を呼ぶだけ）
4. `CLAUDE.md` と `docs/spec.md` を書く。共通の決まりの節は、ほかのゲームのリポジトリと同じ内容にする
5. 秘密の値 `SITE_DEPLOY_KEY` を登録してもらう（shinji の作業）：Settings → Secrets and variables → Actions → New repository secret。中身は、ほかのゲームのリポジトリに登録したものと同じ秘密鍵。登録するまでは、テストと書き出しだけして届けない
6. 手元での確かめ方：このリポジトリを横に置いて `python3 ../shinpoyo.github.io/_tools/deliver_game.py . --test --no-place`

## このリポジトリ側（作品一覧に載せる）
1. `_data/site.json` の `works` に1件足す。既存の作品（例：`michiwo`）と同じ項目をそろえる：`id` `name` `show` `category` `status` `new_until`（2週間ほど先の日付） `catch` `description` `tags` `image` `alt` `play_url`（`/<id>/`） `play_label` `guide_label` `genre` `device` `save`
2. `assets/img/<id>.jpg` に一覧用の画像を置く。Playwright でゲーム画面を撮って作ってよい
3. `_src/NN-<id>.html` に紹介ページを作る。番号は作品ページの並び（`20`〜`49`）の空きを使う。`_src/41-michiwo.html` をひな形にして、`path: works/<id>/` `game_url: <id>/` `genre:` を書く
4. 浅いクローンなら `git fetch --unshallow` してから `python3 _tools/build.py`
5. `python3 -m http.server` で `/`・`/works/`・`/works/<id>/` をスマホ（390px）と PC（1280px）で開き、表示とコンソールエラーを確かめる
6. 作業履歴 `docs/worklog/YYYY-MM-DD-内容.md` を書き、プルリクエストを作る

## 公開のあと
- ゲームのリポジトリの main に入ると、ビルド済みがこのリポジトリの `<id>/` に届く。クラウドブラウザで https://shinpoyo.com/<id>/ を開き、スマホ幅と PC 幅で起動まで確かめる（Actions の「Check published games」の結果も見る）
- 表示名の食い違いは、配達のときに警告として出る

## 注意
- まだ載せたくない試作は、一覧に足さない（`/<id>/` で遊べるが一覧には出ない）か、`site.json` で `show: false` にする
- `<id>/` は届いたビルド結果なので手で直さない
