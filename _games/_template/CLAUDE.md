# CLAUDE.md（__NAME__）

## このゲーム
- （どんなゲームか、1〜2文で）
- ゲームの id は `__ID__`。公開先は https://shinpoyo.com/__ID__/
- 企画書：（Notion などの企画書の名前。決めたことは `docs/spec.md`）

## つくり
- コマンドは `_games/__ID__/` の中で実行する
- ビルドなしの静的サイト（`index.html` `style.css` `js/`）
- `npm test`：`node --test tests/*.test.mjs`
- セーブは `js/save.js` を通す（キーは `__ID__.` で始まる）

## 公開
- `main` に入ると、リポジトリ直下の `.github/workflows/build-games.yml` が書き出して `__ID__/` に置き、https://shinpoyo.com/__ID__/ に公開する
- ビルドはなく、`game.json` の `files` に書いたファイルとフォルダをそのまま置く。ファイルやフォルダを増やしたら `files` にも足す
- 手元では、リポジトリの直下で `python3 _tools/build_games.py --test __ID__`

共通の決まり（書き方、作業履歴、ブランチ、確かめ方、セーブデータ）はリポジトリ直下の `CLAUDE.md` にある。
