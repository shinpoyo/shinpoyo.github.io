# 転生スライムの逆襲を公開する

## 依頼

「Shinpoyo.comにも公開するよね？公開する手順がスキル化されているはずだよね」

そのあと、add-game 標準方式で公開・自動配達設定・Pages切替まで一気に進める方針を確認した。

## やったこと

- ゲーム本体 `towerofmao/` を置いた
  - `shinpoyo/towerofmao` から `_tools/deliver_game.py` で書き出したもの（`index.html` と `version.json`＋更新通知バナー）。手では直していない
- `_data/site.json` の作品一覧に `towerofmao`（転生スライムの逆襲）を足した
  - ジャンル：放置・育成（`idle`）
  - 「新作」の札：2027-01-12 まで
- 紹介ページ `_src/48-towerofmao.html` を作った
  - 中身：埋め込みプレイ枠・遊び方・操作方法・魔法と色違いスライム・宝箱と秘宝・転生と魔晶石・デイリー/実績/図鑑・画面 4 枚・進め方のコツ・よくある質問
  - 未発見の総数ネタバレを避けるルールに合わせ、数字と説明をゲームのコードにそろえた
- 作品一覧 `_src/10-works.html` の「遊び方で選ぶ」で、「放っておいても進むのがいい」「毎日ちょっとずつ遊びたい」に足した
- ゲーム画面から一覧用サムネイル `assets/img/towerofmao.jpg`（1280×720）と紹介ページの画面 4 枚（430×900）を作った
- `_tools/build.py` で全ページ・`works.json`・`sitemap.xml`・`feed.xml` を書き出した
- 自動配達用の鍵（`towerofmao-delivery` Deploy key と `shinpoyo/towerofmao` の `SITE_DEPLOY_KEY`）を登録し、`shinpoyo/towerofmao` 側の旧プロジェクト Pages を無効化して `shinpoyo.github.io/towerofmao/` からの配信に切り替えた

## 確かめたこと

- `deliver_game.py --test` でテスト 84 件と書き出しが通り、表示名の食い違い警告もなかった
- `_tools/build.py` がエラーなしで終わった
- 手元の HTTP サーバーで `/`・`/works/`・`/works/towerofmao/`・`/towerofmao/` をスマホ（390px）と PC（1280px）で開き（Chromium の明暗両配色＋WebKit）、すべて HTTP 200・コンソールエラーなし・読めない画像なし・横はみ出しなし・埋め込み iframe からスライム召喚まで動くことを確認した
- 公開後に本番の `https://shinpoyo.com/`・`/works/`・`/works/towerofmao/`・`/towerofmao/`・`/towerofmao/version.json` を 3 ブラウザで確認した

## できなかったこと・残り

- 実機のスマホでの手ざわりと音は確かめていない
- 自動配達を止めたいときは、Settings → Deploy keys で「towerofmao-delivery」を消す
