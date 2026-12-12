#!/usr/bin/env python3
"""ゲームのリポジトリで書き出したゲームを、このサイトの <id>/ に置く。

各ゲームのリポジトリの main に入ると、.github/workflows/deliver-game.yml がこれを動かす。
ゲームのリポジトリの直下にある game.json の書き方は _tools/build_games.py と同じ
（id・name・install・test・build・output・files・env）。

使い方：
  python3 _tools/deliver_game.py <ゲームのリポジトリのフォルダ> [--test] [--no-place]
  --test      … テストも実行する
  --no-place  … 書き出して確かめるだけで、<id>/ には置かない（プルリクエストの確認用）
"""
import json
import os
import shutil
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "_tools"))
from build_games import stamp_version  # noqa: E402  版の作り方と「新しい版のお知らせ」はサイトの書き出しと同じにする


def run(cmd, cwd, env=None):
    print(f"  $ {cmd}", flush=True)
    subprocess.run(cmd, shell=True, cwd=cwd, check=True, env={**os.environ, **(env or {})})


def main(argv):
    args = [a for a in argv if not a.startswith("--")]
    if len(args) != 1:
        sys.exit(__doc__)
    game_dir = Path(args[0]).resolve()
    cfg_path = game_dir / "game.json"
    if not cfg_path.exists():
        sys.exit(f"{cfg_path} がありません")
    cfg = json.loads(cfg_path.read_text(encoding="utf-8"))
    gid = cfg.get("id", "")
    if not gid or gid.startswith(("_", ".")) or "/" in gid or gid in {"assets", "works", "news", "about", "articles", "contact", "privacy", "docs"}:
        sys.exit(f"game.json の id（{gid!r}）は公開先のフォルダ名に使えません")
    if bool(cfg.get("build")) == bool(cfg.get("files")):
        sys.exit("game.json には build と files のどちらか一方を書きます")

    print(f"== {gid}", flush=True)
    if cfg.get("install"):
        run(cfg["install"], game_dir)
    if "--test" in argv and cfg.get("test"):
        run(cfg["test"], game_dir)
    if cfg.get("build"):
        run(cfg["build"], game_dir, cfg.get("env"))
        src = game_dir / cfg.get("output", "dist")
        if not (src / "index.html").exists():
            sys.exit(f"{cfg.get('output', 'dist')}/index.html がありません（書き出しに失敗しています）")
    else:
        for name in cfg["files"]:
            if not (game_dir / name).exists():
                sys.exit(f"{name} がありません（game.json の files を確かめてください）")
    if "--no-place" in argv:
        print("  → 書き出しまで確かめました（置いていません）", flush=True)
        return

    out = ROOT / gid
    if out.exists():
        shutil.rmtree(out)
    if cfg.get("build"):
        shutil.copytree(game_dir / cfg.get("output", "dist"), out)
    else:
        out.mkdir()
        for name in cfg["files"]:
            p = game_dir / name
            if p.is_dir():
                shutil.copytree(p, out / name)
            else:
                shutil.copy2(p, out / name)
    version = stamp_version(out, gid)
    print(f"  → {gid}/ に置きました（版 {version}）", flush=True)


if __name__ == "__main__":
    main(sys.argv[1:])
