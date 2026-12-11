#!/usr/bin/env python3
"""_games/<id>/ のゲームを書き出して、公開用の <id>/ フォルダに置く。

各ゲームの書き出し方は _games/<id>/game.json に書く。
  id      … 公開先のフォルダ名（https://shinpoyo.com/<id>/）。フォルダ名と同じにする
  install … 書き出しの前に一度だけ実行するコマンド（例：npm ci）
  test    … テストのコマンド（--test のときだけ実行）
  build   … 書き出すコマンド（例：npm run build）
  output  … build の出力フォルダ（例：dist）。中身をそのまま <id>/ に置く
  files   … build がないゲームで、<id>/ に置くファイルとフォルダ
  env     … build のときに渡す環境変数

使い方：
  python3 _tools/build_games.py                 # 全部のゲームを書き出す
  python3 _tools/build_games.py mao michiwo     # 指定したゲームだけ
  python3 _tools/build_games.py --test mao      # テストも実行する
  python3 _tools/build_games.py --list          # ゲームの id を並べる
  --skip-unknown を付けると、ない id を飛ばす（ワークフロー用）
"""
import json
import os
import shutil
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
GAMES = ROOT / "_games"


def load_games():
    games = {}
    for d in sorted(GAMES.iterdir()):
        if not d.is_dir() or d.name.startswith("_"):
            continue
        cfg_path = d / "game.json"
        if not cfg_path.exists():
            sys.exit(f"{d.relative_to(ROOT)} に game.json がありません")
        cfg = json.loads(cfg_path.read_text(encoding="utf-8"))
        if cfg.get("id") != d.name:
            sys.exit(f"{cfg_path.relative_to(ROOT)} の id がフォルダ名（{d.name}）と違います")
        if bool(cfg.get("build")) == bool(cfg.get("files")):
            sys.exit(f"{cfg_path.relative_to(ROOT)} には build と files のどちらか一方を書きます")
        games[d.name] = (d, cfg)
    return games


def run(cmd, cwd, env=None):
    print(f"  $ {cmd}", flush=True)
    subprocess.run(cmd, shell=True, cwd=cwd, check=True, env={**os.environ, **(env or {})})


def publish(game_dir, cfg):
    out = ROOT / cfg["id"]
    if out.exists():
        shutil.rmtree(out)
    if cfg.get("build"):
        src = game_dir / cfg.get("output", "dist")
        if not (src / "index.html").exists():
            sys.exit(f"{src.relative_to(ROOT)}/index.html がありません（書き出しに失敗しています）")
        shutil.copytree(src, out)
    else:
        out.mkdir()
        for name in cfg["files"]:
            p = game_dir / name
            if not p.exists():
                sys.exit(f"{p.relative_to(ROOT)} がありません（game.json の files を確かめてください）")
            if p.is_dir():
                shutil.copytree(p, out / name)
            else:
                shutil.copy2(p, out / name)


def main(argv):
    games = load_games()
    if "--list" in argv:
        print("\n".join(games))
        return
    do_test = "--test" in argv
    ids = [a for a in argv if not a.startswith("--")] or list(games)
    for gid in list(ids):
        if gid not in games:
            if "--skip-unknown" in argv:  # ワークフローで、消したゲームの id が混ざったとき
                print(f"_games/{gid} はないので飛ばします")
                ids.remove(gid)
                continue
            sys.exit(f"_games/{gid} はありません（ある id：{', '.join(games)}）")
    for gid in ids:
        game_dir, cfg = games[gid]
        print(f"== {gid}", flush=True)
        if cfg.get("install"):
            run(cfg["install"], game_dir)
        if do_test and cfg.get("test"):
            run(cfg["test"], game_dir)
        if cfg.get("build"):
            run(cfg["build"], game_dir, cfg.get("env"))
        publish(game_dir, cfg)
        print(f"  → {gid}/ に置きました", flush=True)


if __name__ == "__main__":
    main(sys.argv[1:])
