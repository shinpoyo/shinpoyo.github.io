# CLAUDE.md（SWIPE DECK）

## このゲーム
- スワイプでカードを集めて戦う対戦カードゲーム「SWIPE DECK（仮）」。企画書は Notion「SWIPE DECK（仮）｜スワイプで集めて戦う対戦カードゲーム企画書」
- 企画書で決まっていなかったことの決め方は `docs/spec.md`
- ゲームの id は `swipe_deck`。公開先は https://shinpoyo.com/swipe_deck/

## つくり
- コマンドは `_games/swipe_deck/` の中で実行する
- ビルドなしの静的サイト（`index.html` `style.css` `js/`）。そのまま GitHub Pages で公開できる
- `npm test`：`node --test tests/*.test.mjs`
- `npm run sim`：対戦の自動シミュレーション（`tools/simulate.mjs`）。バランスを変えたら回す
- `npm run serve`：手元で開く（python の http.server）

## 公開
- 2026-12-11 に、元のリポジトリ（shinpoyo/swipe_deck）からサイトのリポジトリの `_games/swipe_deck/` に移した。元のリポジトリはもう使わない
- `main` に入ると、リポジトリ直下の `.github/workflows/build-games.yml` が書き出して `swipe_deck/` に置き、https://shinpoyo.com/swipe_deck/ に公開する。書き出し方は `game.json`
- ビルドはなく、`game.json` の `files` に書いたファイルとフォルダをそのまま置く。ファイルやフォルダを増やしたら `files` にも足す
- 手元では、リポジトリの直下で `python3 _tools/build_games.py --test swipe_deck`

共通の決まり（書き方、作業履歴、ブランチ、確かめ方、セーブデータ）はリポジトリ直下の `CLAUDE.md` にある。
