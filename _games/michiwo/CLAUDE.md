# CLAUDE.md（ゆずれ ～歩道の覇王に俺はなる～）

## このゲーム
- 向かいから歩いてくる人に道を譲らせる、シュールな駆け引きゲーム「ゆずれ ～歩道の覇王に俺はなる～」（企画時の名前は「絶対に道を譲るな！」）
- ゲームの id は `michiwo`。公開先は https://shinpoyo.com/michiwo/
- 設計は `docs/design.md`、試作の記録は `docs/prototype.md`

## つくり
- コマンドは `_games/michiwo/` の中で実行する
- ビルドなしの静的サイト（`index.html` `style.css` `js/`）
- `tools/crowd-sim.mjs`：100人行列などの動きを確かめるシミュレーション
- セーブのキーは `michiwo.` で始まる

## 公開
- 2026-12-11 に、元のリポジトリ（shinpoyo/michiwo）からサイトのリポジトリの `_games/michiwo/` に移した。元のリポジトリはもう使わない
- `main` に入ると、リポジトリ直下の `.github/workflows/build-games.yml` が書き出して `michiwo/` に置き、https://shinpoyo.com/michiwo/ に公開する。書き出し方は `game.json`
- ビルドはなく、`game.json` の `files` に書いたファイルとフォルダをそのまま置く。ファイルやフォルダを増やしたら `files` にも足す
- 手元では、リポジトリの直下で `python3 _tools/build_games.py --test michiwo`

共通の決まり（書き方、作業履歴、ブランチ、確かめ方、セーブデータ）はリポジトリ直下の `CLAUDE.md` にある。
