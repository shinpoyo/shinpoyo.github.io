# 転生スライムの逆襲の紹介ページで階移動ボタンの表記を合わせる

## 依頼

`towerofmao` のスマホ画面で階移動ボタン（▼ ▲）を塔の右上へ移したのに合わせて、紹介ページの案内文も合わせる。

## やったこと

- `_src/48-towerofmao.html` の「塔左上の ▼」表記2か所を「塔の上にある ▼」へ更新した
- `python _tools/build.py` で紹介ページ `works/towerofmao/index.html` 等を書き出し直した

## 確かめたこと

- 書き出された `works/towerofmao/index.html` の差分が対象2か所のみであることを確認した

## できなかったこと・残り

- なし
