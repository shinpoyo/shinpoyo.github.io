# CLAUDE.md（shinpoyo.com：サイト）

## このリポジトリ
- 個人サイト https://shinpoyo.com/ のリポジトリ。ゲームは書き出したファイル（ビルド済み）だけを置く
- ゲームの元のコード・変更の履歴・作業履歴は、各ゲームのリポジトリ（`shinpoyo/<id>`）にある。ゲームを直す作業はそちらで行う
- ゲームは https://shinpoyo.com/<id>/ で遊べる。紹介ページは https://shinpoyo.com/works/<id>/
- サイトの構成とビルドは `README.md`、設定と管理ページは `docs/site-settings.md`

## フォルダ
| 場所 | 中身 |
|---|---|
| `<id>/` | 公開用に書き出したゲーム。各ゲームのリポジトリから自動で届く。**手で直さない** |
| `_data/site.json` | 作品の一覧・並び順・新作・紹介文・お知らせ。shinji は手元の `_admin/admin.html` で直す |
| `_src/NN-名前.html` | サイトのページの本文。`python3 _tools/build.py` で各 `index.html`・`sitemap.xml`・`feed.xml` を書き出す |

`_` で始まるフォルダは公開されない。

いまのゲーム（リポジトリ）：`swipe_deck`（SWIPE DECK）、`michiwo`（ゆずれ）、`mao`（勇者に攻められる魔王城ですが、昼は普通に営業しています）、`mashimashida`（マシマシ打）。ほかのゲームも、`<id>/` に `version.json` があるものは各リポジトリから届いている。

## 公開のしかた
- ゲーム：各ゲームのリポジトリの `main` に入ると、そのリポジトリの `.github/workflows/deliver.yml` が、ここの `.github/workflows/deliver-game.yml`（`_tools/deliver_game.py`）を呼ぶ。テスト → 書き出し → このリポジトリの `<id>/` にコミット、まで自動で行い、そのコミットを GitHub Pages が公開する
  - 書き込みには鍵を使う：このリポジトリの Deploy key（書き込みあり）と、各ゲームのリポジトリの秘密の値 `SITE_DEPLOY_KEY`。新しいゲームのリポジトリにも `SITE_DEPLOY_KEY` を登録する（shinji の作業）
  - 鍵を使うのは `deliver-game.yml` の2段目（`deliver`）だけ。ゲームのコードと外部の部品（npm など）が動く1段目（`build`）には、鍵を書かない
  - 書き出し方はゲームのリポジトリ直下の `game.json`。書き方は `_tools/deliver_game.py` の先頭
  - 表示名がゲーム・作品一覧・紹介ページで食い違っていると、配達のときに警告が出る
- マシマシ打の API（api.shinpoyo.com）は、shinpoyo/mashimashida の `deploy-worker.yml` が Cloudflare に公開する
  - 遊ばれた回数を見る自分用のページ https://api.shinpoyo.com/admin/plays もそこにある（合言葉は mashimashida の秘密の値 `RANKING_ADMIN_TOKEN` と同じ）。作品名と画像は、ここのビルドが書き出す `works.json` から読む
- サイトのページは、`_src` を直したら必ず `python3 _tools/build.py` を実行し、書き出された HTML も一緒にコミットする
- `.github/workflows/build-on-settings.yml`：`_data/site.json` が変わると書き出し直す
- `.github/workflows/sort-works-by-plays.yml`：毎日、遊ばれた回数（api.shinpoyo.com）で並べ替える
- `.github/workflows/check-published.yml`：ゲームが届いたあと（と毎朝）、本番の https://shinpoyo.com/<id>/ をスマホ幅と PC 幅で開いて、反映とエラーを確かめる（`_tools/check_published.mjs`）。問題があれば失敗になり、メールが届く
- 届いたゲームには `version.json` と「新しい版があります。タップで更新」のお知らせが入る（開いたままのスマホでも新しい版に気づける）

## よくある作業
- 企画書の型：`docs/game-plan-template.md`（企画書から作るときは、空いている項目を決めてゲームのリポジトリの `docs/spec.md` に残す）
- 新しいゲームを作る・載せる：`.claude/skills/add-game/SKILL.md`
- ゲームの名前を変える：`.claude/skills/rename-game/SKILL.md`

## 作品づくりの決まり

### 書き方
- 報告・コミットメッセージ・プルリクエスト・作業履歴は、すべてやさしい日本語で書く
- 依頼者（shinji）がスマホで読むことが多い。結論を先に、短く書く

### 作業履歴（1件1ファイル）
- 作業ごとに1つファイルを作る。サイトの作業は `docs/worklog/YYYY-MM-DD-内容.md`（ゲームの作業は、ゲームのリポジトリの `docs/worklog/`）。同じ日の別作業は別ファイル
- 中身は次の見出しで書く：`## 依頼`（言われたことを本人の言葉で）／`## やったこと`／`## 確かめたこと`／`## できなかったこと・残り`
- 古い `docs/worklog.md` は過去の記録として残す。新しい記録は書き足さない（並行作業で同じファイルを直すと、マージのたびに衝突するため）

### ブランチと公開
- `main` が公開されるブランチ。作業はブランチを切って、プルリクエストで `main` に入れる
- ゲームを直して名前や遊び方が変わるときは、紹介ページ（`_data/site.json` と `_src`）も同じプルリクエストで直す
- マージは shinji が判断する。頼まれない限り自分でマージしない

### 確かめ方
- テストがあれば必ず通す（ゲームは、そのリポジトリで。ここからは `python3 _tools/deliver_game.py ../<id> --test --no-place`）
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
