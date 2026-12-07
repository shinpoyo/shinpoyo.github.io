# 2026-12-07 管理ページをサイトから外し、手元で開く1ファイルにする

## 依頼
「誰でもこのページ開けちゃう？」→「僕しか開けないようにしたいので止めちゃおう。URLも予想が簡単だ」（shinji）。

## 決めたこと
- GitHub Pages ではページにパスワードをかけられないので、`/admin/` を公開から外す
- 管理ページは `_admin/admin.html` の1ファイルにまとめ、shinji の PC でブラウザから直接開いて使う。`_` で始まるフォルダは公開されない
- 保存のしかた（本人のトークンで `_data/site.json` を書き換え → Actions が書き出し直す）は変えない

## やったこと
- `admin/index.html` `admin.js` `admin.css` を1つの `_admin/admin.html` に入れ、`admin/` を消した（https://shinpoyo.com/admin/ は 404 になる）
- 画像と「紹介ページを開く」は本番の https://shinpoyo.com/ を見るようにした（手元のファイルには画像がないため）
- CSP は、外部ファイルがなくなったので script・style を同じファイル内だけに、画像を shinpoyo.com だけに、通信を api.github.com だけにした
- README・`docs/site-settings.md`・build.py とワークフローの説明を書き換えた

## 確かめたこと
- Playwright で `file://` から開き、GitHub API をテスト用の応答に差し替えて：読み込み、入力、並べ替え、お知らせの追加、保存の送信内容（PC 1280px・スマホ 390px）。ページのエラーなし
- `python3 _tools/build.py` で `admin/` が書き出されないこと、sitemap に入っていないこと
