# 2026-12-12 id に「_」がある作品に「新作」の札が付かないのを直す

## 依頼
「Shinpoyo.comに載せたいのでのせといて」（SWIPE DECK）の続き

## やったこと
- PR #41 のマージ後、本番の作品一覧で SWIPE DECK に「新作」の札が付かず、先頭にも来ていなかった
- 原因：`_tools/build.py` の、作品ページの URL から id を取り出す正規表現が `[a-z0-9-]` で、`_` を含む `swipe_deck` に合わなかった。`[a-z0-9_-]` に直した（2 か所）
- 作品一覧の「スマホで、さっと遊びたい」の行に SWIPE DECK を足した（`_src/10-works.html`）
- `python3 _tools/build.py` で書き出し直した

## 確かめたこと
- 書き出した `works/index.html` と `index.html` で、SWIPE DECK に「新作」が付き、一覧の先頭側に並ぶこと
- `python3 _tools/build_games.py --check`：名前の食い違いなし

## できなかったこと・残り
- 手元にブラウザがないので、見た目はマージ後に本番で確かめる
