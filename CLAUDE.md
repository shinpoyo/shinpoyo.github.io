# CLAUDE.md（shinpoyo.com：サイトと全ゲーム）

## このリポジトリ
- 個人サイト https://shinpoyo.com/ と、そこで公開するゲームの元のコードを1つにまとめたリポジトリ
- ゲームは https://shinpoyo.com/<id>/ で遊べる。紹介ページは https://shinpoyo.com/works/<id>/
- サイトの構成とビルドは `README.md`、設定と管理ページは `docs/site-settings.md`

## フォルダ
| 場所 | 中身 |
|---|---|
| `_games/<id>/` | ゲームの元のコード。ゲームごとの説明は `_games/<id>/CLAUDE.md` |
| `_games/<id>/game.json` | そのゲームの表示名と、テスト・書き出しのしかた（`_tools/build_games.py` が読む） |
| `_games/_template/` | 新作のひな形。`python3 _tools/new_game.py <id> "<表示名>"` で `_games/<id>/` を作る |
| `<id>/` | 公開用に書き出したゲーム。**手で直さない**（main に入ると自動で作り直される） |
| `_data/site.json` | 作品の一覧・並び順・新作・紹介文・お知らせ。shinji は手元の `_admin/admin.html` で直す |
| `_src/NN-名前.html` | サイトのページの本文。`python3 _tools/build.py` で各 `index.html`・`sitemap.xml`・`feed.xml` を書き出す |

`_` で始まるフォルダは公開されない。

いまのゲーム：`swipe_deck`（SWIPE DECK）、`michiwo`（ゆずれ）、`mao`（勇者に攻められる魔王城ですが、昼は普通に営業しています）、`mashimashida`（マシマシ打）。
`ippo/` `tsumekomi/` `smudge/` は、ほかの場所で作ったものを書き出して置いている（`_games` にはまだない）。

## 公開のしかた
- `main` に入ると `.github/workflows/build-games.yml` が、変わったゲームのテストをして書き出し、`<id>/` にコミットする。そのコミットを GitHub Pages がそのまま公開する。リポジトリの設定を変える必要はない
- 移行中（2026-12-12〜）：ゲームのコードは各ゲームのリポジトリに戻す。ゲームのリポジトリの main に入ると、`.github/workflows/deliver-game.yml`（`_tools/deliver_game.py`）がビルド済みだけを `<id>/` にコミットする。届くようになったゲームは `_games` から外していく
- プルリクエストでは `.github/workflows/check-games.yml` が、変わったゲームのテストと書き出し、表示名の食い違い（`python3 _tools/build_games.py --check`）を確かめる
- 手元で書き出す：`python3 _tools/build_games.py <id>`（テストもするなら `--test`）。書き出した `<id>/` もプルリクエストに入れてよい（main で同じものに作り直される）
- マシマシ打の API（api.shinpoyo.com、`_games/mashimashida/worker/`）は `.github/workflows/deploy-mashimashida-api.yml` が Cloudflare に公開する。このリポジトリに Cloudflare の秘密の値が登録されていないと、何もせずに終わる
- サイトのページは、`_src` を直したら必ず `python3 _tools/build.py` を実行し、書き出された HTML も一緒にコミットする
- `.github/workflows/build-on-settings.yml`：`_data/site.json` が変わると書き出し直す
- `.github/workflows/sort-works-by-plays.yml`：毎日、遊ばれた回数（api.shinpoyo.com）で並べ替える
- `.github/workflows/check-published.yml`：ゲームの公開のあと（と毎朝）、本番の https://shinpoyo.com/<id>/ をスマホ幅と PC 幅で開いて、反映とエラーを確かめる（`_tools/check_published.mjs`）。問題があれば失敗になり、メールが届く
- 書き出したゲームには `version.json` と「新しい版があります。タップで更新」のお知らせが入る（開いたままのスマホでも新しい版に気づける）

## よくある作業
- 企画書の型：`docs/game-plan-template.md`（企画書から作るときは、空いている項目を決めて `_games/<id>/docs/spec.md` に残す）
- 新しいゲームを作る・載せる：`.claude/skills/add-game/SKILL.md`（ひな形から作る）
- ゲームの名前を変える：`.claude/skills/rename-game/SKILL.md`

## 作品づくりの決まり

### 書き方
- 報告・コミットメッセージ・プルリクエスト・作業履歴は、すべてやさしい日本語で書く
- 依頼者（shinji）がスマホで読むことが多い。結論を先に、短く書く

### 作業履歴（1件1ファイル）
- 作業ごとに1つファイルを作る。ゲームの作業は `_games/<id>/docs/worklog/YYYY-MM-DD-内容.md`、サイトの作業は `docs/worklog/YYYY-MM-DD-内容.md`。同じ日の別作業は別ファイル
- 中身は次の見出しで書く：`## 依頼`（言われたことを本人の言葉で）／`## やったこと`／`## 確かめたこと`／`## できなかったこと・残り`
- 古い `docs/worklog.md` は過去の記録として残す。新しい記録は書き足さない（並行作業で同じファイルを直すと、マージのたびに衝突するため）

### ブランチと公開
- `main` が公開されるブランチ。作業はブランチを切って、プルリクエストで `main` に入れる
- ゲームを直して名前や遊び方が変わるときは、紹介ページ（`_data/site.json` と `_src`）も同じプルリクエストで直す
- マージは shinji が判断する。頼まれない限り自分でマージしない

### 確かめ方
- テストがあれば必ず通す（`python3 _tools/build_games.py --test <id>`）
- 画面は、スマホ（幅 390px）と PC（幅 1280px）の両方で確かめる。コンソールにエラーが出ていないかも見る
  - 手元に Playwright のブラウザがあれば、リポジトリの直下で `python3 -m http.server` を動かすと、公開と同じ `/<id>/` の形で開ける
  - なければ、マージ後に公開ページをクラウドブラウザで開いて確かめる
- 確かめられなかったことは、報告と作業履歴に「できなかったこと」として書く

### クラウドの作業環境でできないこと
- リポジトリの設定（GitHub Pages、既定のブランチ、秘密の値 など）は変えられない。必要なときは、shinji にやってもらう手順を一度だけ、画面の名前つきで書く
- シェル（curl や手元の Playwright）からは shinpoyo.com に接続できない。公開後の確認は、クラウドブラウザ（`mcp__remote-browser__` のツール）で https://shinpoyo.com/<id>/ を開き、スマホ幅と PC 幅（`browser_resize`）で表示と起動を自分で確かめる。shinji に画面の確認を頼まない

### セーブデータ
- 新しく作るゲームの localStorage のキーは、ゲームの id で始める（例：`swipedeck.best`）
- すでに公開しているゲームのキー名は変えない（遊んだ記録が消えるため）
