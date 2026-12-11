# CLAUDE.md（マシマシ打）

## このゲーム
- 山盛りラーメンの「コール」に即答するタイピングゲーム「マシマシ打」
- ゲームの id は `mashimashida`。公開先は https://shinpoyo.com/mashimashida/ 。キーボード専用（スマホでは遊べない）
- 詳しい資料は `docs/`（公開手順は `docs/publishing.md`）

## つくり
- コマンドは `_games/mashimashida/` の中で実行する
- Vite + TypeScript。パッケージは bun
- `bun run lint`：`tsc --noEmit`
- `bun run test`：`bun test tests/`
- `bun run build`：書き出し
- `worker/`：サイト全体で使う API（api.shinpoyo.com、遊ばれた回数など）。Cloudflare Workers

## 公開
- 2026-12-11 に、元のリポジトリ（shinpoyo/mashimashida）からサイトのリポジトリの `_games/mashimashida/` に移した。元のリポジトリはもう使わない
- `main` に入ると、リポジトリ直下の `.github/workflows/build-games.yml` が書き出して `mashimashida/` に置き、https://shinpoyo.com/mashimashida/ に公開する。書き出し方は `game.json`
- 全国完飲番付の API（`worker/`、api.shinpoyo.com）は、リポジトリ直下の `.github/workflows/deploy-mashimashida-api.yml` が Cloudflare に公開する。`worker/` は `src/engine/` などゲームのコードをそのまま使うので、そこを変えたら API も公開し直される。サイトの「遊ばれた回数順の並べ替え」もこの API を使う
- 広告（AdSense）は、ビルドのときに `VITE_ADSENSE_CLIENT` と `VITE_ADSENSE_SLOT` を渡したときだけ入る。いまは渡していない
- セーブのキー `jiro_sound_muted` などは公開済みなので名前を変えない
- 手元では、リポジトリの直下で `python3 _tools/build_games.py --test mashimashida`

共通の決まり（書き方、作業履歴、ブランチ、確かめ方、セーブデータ）はリポジトリ直下の `CLAUDE.md` にある。
