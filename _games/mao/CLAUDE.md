# CLAUDE.md（勇者に攻められる魔王城ですが、昼は普通に営業しています）

## このゲーム
- 魔物を雇って魔王城を立て直し、夕方ごとに攻めてくる勇者を撃退する経営シミュレーション「勇者に攻められる魔王城ですが、昼は普通に営業しています」（略称「昼は営業」。旧題「今日から魔王」「魔王城、本日も営業中」）
- ゲームの id は `mao`。公開先は https://shinpoyo.com/mao/
- 設計は `docs/design.md`

## つくり
- コマンドは `_games/mao/` の中で実行する
- Vite + TypeScript。グラフィック・BGM・効果音は外部素材を使わずコードで作っている
- `npm run dev`：手元で開く
- `npm run build`：`tsc --noEmit && vite build`。`dist/index.html` の1ファイルに書き出す
- `npm test`：vitest
- `npm run typecheck`／`npm run balance`：型の確認／バランスの確認

## 公開
- 2026-12-11 に、元のリポジトリ（shinpoyo/mao）からサイトのリポジトリの `_games/mao/` に移した。元のリポジトリはもう使わない
- `main` に入ると、リポジトリ直下の `.github/workflows/build-games.yml` が書き出して `mao/` に置き、https://shinpoyo.com/mao/ に公開する。書き出し方は `game.json`
- 2026-12-11 時点で、牢屋の修正（コミット 5baf9f1）と作業履歴は、元のリポジトリの `ccr-eb9517fe-l2r2mg` ブランチにだけあり、ここには入っていない
- 手元では、リポジトリの直下で `python3 _tools/build_games.py --test mao`

共通の決まり（書き方、作業履歴、ブランチ、確かめ方、セーブデータ）はリポジトリ直下の `CLAUDE.md` にある。
