# 2026-12-23 遊ばれた回数の自分用ページのために、作品の一覧（works.json）を書き出す

## 依頼
「どのくらい遊ばれているか僕だけがいつでもみれるようにしたい」（shinji）

## やったこと
- ページ本体は、shinpoyo/mashimashida の worker に作った（**https://api.shinpoyo.com/admin/plays**。管理用の合言葉が要る）。こちらでは、ページが作品名と画像を出すための `works.json` を足した
- `_tools/build.py`：書き出すたびに `works.json`（id・名前・一覧に出すか・紹介ページ・遊ぶ URL・画像）も書き出す。回数は入れない（サイトに出している情報だけ）
- `build-on-settings.yml`・`sort-works-by-plays.yml`：`works.json` が変わったら、ページと一緒にコミットする（管理ページで作品名や画像を変えたときも、そのまま反映される）
- 管理ページ（`_admin/admin.html`）の「作品の並び方」の下に、自分用のページへのリンクを足した
- README と CLAUDE.md に、自分用のページと `works.json` のことを書いた

## 確かめたこと
- `python3 _tools/build.py`：`works.json`（16 作品）ができた。ほかのページの HTML は変わらない
- 手元で動かした自分用のページで、`works.json` から作品名と画像が出ることを、スマホ 390px と PC 1280px で確かめた（くわしくは mashimashida の作業履歴 `docs/worklog/2026-12-23-plays-dashboard.md`）

## できなかったこと・残り
- 本番の https://shinpoyo.com/works.json は、マージのあとに確かめる
- 管理ページ（`_admin/admin.html`）は説明を 1 行足しただけで、画面は開いていない
