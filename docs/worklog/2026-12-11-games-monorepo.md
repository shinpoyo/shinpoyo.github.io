# 2026-12-11 ゲームをサイトのリポジトリ1つにまとめる

## 依頼
「いまどうあるかは重要ではない。どうあった方がいいかを考えてください」→ 案の比較を見て「1つにまとめる」（shinji）。ゲーム制作の流れを楽にする改善案 A（公開をサイト側にまとめる）。

## 決めたこと
- ゲームの元のコードは `_games/<id>/` に置く。`_` で始まるので公開されない
- 公開用のファイルは `<id>/` に置き、main に入るとワークフローが作り直してコミットする。サイトの GitHub Pages（main のルートをそのまま公開）は変えないので、新しいゲームでもリポジトリの設定は要らない
- 各ゲームの書き出し方は `_games/<id>/game.json` に書く（ビルドする／ファイルを並べる）
- マシマシ打の API（`worker/`）はゲームのコードを使っているので、ゲームと一緒に移した

## やったこと
- swipe_deck・michiwo・mao・mashimashida を、`git subtree` で履歴ごと `_games/` に取り込んだ（各リポジトリの CLAUDE.md を足したブランチから）
- `_tools/build_games.py`：game.json を読んで、テスト・書き出しをして `<id>/` に置く
- `.github/workflows/build-games.yml`（main で書き出してコミット）、`check-games.yml`（プルリクエストでテストと書き出し）
- マシマシ打の `deploy-worker.yml` を `deploy-mashimashida-api.yml` として移し、パスを直した。各ゲームの中の `.github` は消した
- 4作を書き出して `mao/` `michiwo/` `mashimashida/` `swipe_deck/` に置いた（`mao/` `michiwo/` は古いコピーを置き換えた）
- `CLAUDE.md` を、サイトとゲームをまとめた説明と共通の決まりに書き直した。各ゲームの `CLAUDE.md` は、そのゲームのことだけにした
- 手順書 `add-game` `rename-game` を、1つのリポジトリでやる手順に直した。README にゲームの節を足した

## 確かめたこと
- `python3 _tools/build_games.py --test` で4作とも、テストが通って書き出せた（mao 9件、mashimashida 31件、swipe_deck 11件。michiwo はテストなし）
- 書き出した各 `index.html` が読むファイルと、JS の import 先が全部そろっていること
- `python3 _tools/build.py` を実行しても、サイトのページが変わらないこと

## できなかったこと・残り
- 手元の作業環境には Playwright のブラウザがなく、マージ前の書き出しは画面で確かめられなかった。マージ後に公開ページをクラウドブラウザで開いて確かめる
- shinji にやってもらうこと：マージのあと、4つの元のリポジトリで GitHub Pages を止める（止めるまでは、元のリポジトリの公開が優先される）
- マシマシ打の API を直すときは、このリポジトリに Cloudflare の秘密の値を登録する必要がある。それまでは元の mashimashida リポジトリから公開されている API がそのまま動く
- 広告（AdSense）の値はマシマシ打のリポジトリの変数にあったかもしれない。いまのビルドでは渡していない
- mao の牢屋の修正（元のリポジトリの `ccr-eb9517fe-l2r2mg`）はまだ入っていない
