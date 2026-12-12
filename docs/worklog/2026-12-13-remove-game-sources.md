# サイトからゲームの元のコードを外す

## 依頼
「変更内容とか、全部1ヵ所なのはgithub.ioのリポジトリの責任が重すぎる」「新しく始める」（2026-12-12）。ゲームのリポジトリからの配達が動くのを確かめてから外す約束。

## やったこと
- `_games/`（4作の元のコードと新作のひな形）を消した。元のコードと履歴は各ゲームのリポジトリにある
- `build-games.yml`・`check-games.yml`・`_tools/build_games.py`・`_tools/new_game.py` を消した
- 版の作り方と「新しい版のお知らせ」は `_tools/deliver_game.py` に移した（中身は同じなので、版の値も変わらない）
- 表示名の食い違いの確認は、配達のときの警告として `deliver_game.py` に移した
- `deploy-mashimashida-api.yml` を消した。API の公開は shinpoyo/mashimashida の `deploy-worker.yml` が受け持つ
- `check-published.yml` は「Build games のあと」をやめ、届いたとき（`<id>/version.json` が変わったとき）と毎朝に
- `CLAUDE.md`・`README.md`・`docs/game-plan-template.md`・スキル（add-game・rename-game）を新しい形に直した

## 確かめたこと
- 鍵での書き込み：12/12 14:46(UTC) に shinpoyo/swipe_deck から swipe_deck/ が自動で届き、本番の確認（Check published games）も成功していた
- このブランチの `deliver_game.py` で michiwo・swipe_deck を各リポジトリの main から書き出し、いま公開中と同じ版になった。名前の警告も出なかった
- ワークフローの YAML が読めること、`check_published.mjs` の文法

## できなかったこと・残り
- マシマシ打の API：Cloudflare の秘密の値がこのリポジトリにしか登録されていなければ、shinpoyo/mashimashida にも登録が要る（shinji の作業）
- 魔王城：12/12 08:11(UTC) に mao#4（画面デザイン）が main に入ったが、鍵の登録前だったのでサイトに届いていない。mao の Actions で「Deliver to site」を手で実行すると届く
- 新作のひな形はなくなった（git の履歴には残る）。必要なら、ひな形用のリポジトリを作る
