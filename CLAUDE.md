# CLAUDE.md（shinpoyo.com）

## このリポジトリ
- 個人サイト https://shinpoyo.com/ 。作品の一覧と紹介ページ、記事、お知らせ
- 各ゲームは https://shinpoyo.com/<id>/ で遊べる。ゲームのリポジトリの GitHub Pages か、このリポジトリの `<id>/` フォルダのどちらかで配信している
- 構成とビルドは `README.md`、設定と管理ページは `docs/site-settings.md`

## つくり
- 作品の一覧・並び順・新作・紹介文・お知らせは `_data/site.json`。shinji は手元の `_admin/admin.html` で直す
- ページの本文は `_src/NN-名前.html`。`python3 _tools/build.py` で各 `index.html`・`sitemap.xml`・`feed.xml` を書き出す
- `_src` を直したら必ず build.py を実行し、書き出された HTML も一緒にコミットする（Pages はビルドせずにそのまま公開）
- sitemap の日付は git の履歴から取る。浅いクローン（`--depth 1`）なら、先に `git fetch --unshallow` する
- `.github/workflows/build-on-settings.yml`：`_data/site.json` が変わると書き出し直す
- `.github/workflows/sort-works-by-plays.yml`：毎日、遊ばれた回数（api.shinpoyo.com。マシマシ打のリポジトリの `worker/`）で並べ替える
- サイトにコピーを置いているゲーム：`mao/` `michiwo/`（古い・未使用）`ippo/`（非公開の ippo リポジトリから書き出し）`tsumekomi/` `smudge/`

## よくある作業
- 新しいゲームを載せる：`.claude/skills/add-game/SKILL.md`
- ゲームの名前を変える：`.claude/skills/rename-game/SKILL.md`

## shinpoyo の作品づくりの決まり（全リポジトリ共通）

この節は shinpoyo の全リポジトリで同じ内容にしている。直すときは全部そろえる。

### 書き方
- 報告・コミットメッセージ・プルリクエスト・作業履歴は、すべてやさしい日本語で書く
- 依頼者（shinji）がスマホで読むことが多い。結論を先に、短く書く

### 作業履歴（1件1ファイル）
- 作業ごとに `docs/worklog/YYYY-MM-DD-内容.md` を1つ作る（例：`docs/worklog/2026-12-11-jail-fix.md`）。同じ日の別作業は別ファイル
- 中身は次の見出しで書く：`## 依頼`（言われたことを本人の言葉で）／`## やったこと`／`## 確かめたこと`／`## できなかったこと・残り`
- 古い `docs/worklog.md` は過去の記録として残す。新しい記録は書き足さない（並行作業で同じファイルを直すと、マージのたびに衝突するため）

### ブランチと公開
- `main` が公開されるブランチ。作業はブランチを切って、プルリクエストで `main` に入れる
- マージは shinji が判断する。頼まれない限り自分でマージしない
- 新しいリポジトリは、最初に `main` を作ってから作業ブランチを切る（クラウドの作業では最初のブランチが既定のブランチになってしまうため）

### 確かめ方
- テストがあれば必ず通す
- 画面は Playwright で、スマホ（幅 390px）と PC（幅 1280px）の両方を開いて確かめる。ブラウザのコンソールにエラーが出ていないかも見る
- 確かめられなかったことは、報告と作業履歴に「できなかったこと」として書く

### クラウドの作業環境でできないこと
- リポジトリの設定（GitHub Pages を有効にする、既定のブランチを変える など）は変えられない。必要なときは、shinji にやってもらう手順を一度だけ、画面の名前つきで書く
- shinpoyo.com には接続できない。公開後の確認はできないので、確認してほしい点を報告に書く

### セーブデータ
- 新しく作るゲームの localStorage のキーは、ゲームの id で始める（例：`swipedeck.best`）
- すでに公開しているゲームのキー名は変えない（遊んだ記録が消えるため）

### 名前・遊び方を変えたとき
- サイト側（`shinpoyo/shinpoyo.github.io`）の紹介も直す：`_data/site.json` の作品情報と、`_src/NN-<id>.html` の紹介ページ
- サイト側では `python3 _tools/build.py` で書き出し直し、書き出された HTML も一緒にコミットする。sitemap の日付は git の履歴から取るので、浅いクローン（`--depth 1`）では実行しない
