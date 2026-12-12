# 2026-12-12 SWIPE DECK を作品一覧に載せる

## 依頼
「Swipedeckって公開されている？」「Shinpoyo.comに載せたいのでのせといて」

## やったこと
- ゲーム本体は https://shinpoyo.com/swipe_deck/ ですでに遊べていた。作品一覧と紹介ページがなかったので足した
- `_data/site.json` の `works` の先頭に SWIPE DECK を追加（ストラテジー、プロトタイプ版、NEW は 12/26 まで）
- 紹介ページ `_src/42-swipe_deck.html` を作った（遊び方・操作・モード・スキル・コツ・画面・よくある質問）。中身はゲームの「あそびかた」と `js/rules.js` の数字に合わせた
- 一覧用の画像 `assets/img/swipe_deck.jpg` と、紹介ページの画面 3 枚（タイトル・リーダーえらび・出会い）を、公開中のゲームをクラウドブラウザで撮って作った
- `python3 _tools/build.py` で書き出し直した（全ページの遊んだ回数の集計に `/swipe_deck/` が加わる）

## 確かめたこと
- `python3 _tools/build_games.py --test swipe_deck`：テスト 11 件すべて成功。書き出し結果は変わらない
- `python3 _tools/build_games.py --check`：名前の食い違いなし
- `works/index.html` に `/works/swipe_deck/` が出ること、`works/swipe_deck/index.html` ができていること

## できなかったこと・残り
- 手元に Playwright のブラウザがなく（ダウンロードできない）、一覧と紹介ページの表示はまだ画面で見ていない。マージ後に https://shinpoyo.com/works/ と https://shinpoyo.com/works/swipe_deck/ をスマホ幅・PC 幅で確かめる
- 元のリポジトリ shinpoyo/swipe_deck の README には GitHub Pages で公開する手順が残っているが、今はサイトのリポジトリから公開している。元のリポジトリは触っていない
