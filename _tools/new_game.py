#!/usr/bin/env python3
"""新しいゲームを、ひな形（_games/_template）から作る。

使い方：
  python3 _tools/new_game.py <id> "<表示名>"
    例：python3 _tools/new_game.py neko_tower "ねこタワー"
  --dry-run を付けると、一時フォルダに作ってテストだけして消す（ひな形の確認用）

id は英小文字・数字・_ で、英小文字から始める。https://shinpoyo.com/<id>/ になり、あとから変えない。
"""
import re
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
TEMPLATE = ROOT / "_games" / "_template"
TEXT_SUFFIXES = {".html", ".css", ".js", ".mjs", ".json", ".md", ".txt", ".svg", ".webmanifest"}
# サイトですでに使っている場所（ゲームの id にできない）
RESERVED = {"about", "articles", "assets", "contact", "news", "privacy", "works", "admin"}


def fill(dest, gid, name):
    for p in dest.rglob("*"):
        if p.is_file() and p.suffix in TEXT_SUFFIXES:
            s = p.read_text(encoding="utf-8")
            if "__ID__" in s or "__NAME__" in s:
                p.write_text(s.replace("__ID__", gid).replace("__NAME__", name), encoding="utf-8")


def main(argv):
    args = [a for a in argv if not a.startswith("--")]
    dry = "--dry-run" in argv
    if len(args) != 2:
        sys.exit(__doc__)
    gid, name = args
    if not re.fullmatch(r"[a-z][a-z0-9_]*", gid):
        sys.exit(f"id「{gid}」は使えません。英小文字・数字・_ で、英小文字から始めます")
    if gid in RESERVED or (ROOT / gid).exists() or (ROOT / "_games" / gid).exists():
        sys.exit(f"id「{gid}」はもう使われています")
    if not name.strip() or any(c in name for c in '"<>'):
        sys.exit("表示名を書いてください（\" < > は使えません）")

    if dry:
        with tempfile.TemporaryDirectory() as tmp:
            dest = Path(tmp) / gid
            shutil.copytree(TEMPLATE, dest)
            fill(dest, gid, name)
            left = [str(p.relative_to(dest)) for p in dest.rglob("*") if p.is_file() and p.suffix in TEXT_SUFFIXES
                    and ("__ID__" in p.read_text(encoding="utf-8") or "__NAME__" in p.read_text(encoding="utf-8"))]
            if left:
                sys.exit(f"置き換え残りがあります：{left}")
            subprocess.run("npm test --silent", shell=True, cwd=dest, check=True)
        print("ひな形から作ってテストが通りました（--dry-run なので何も残していません）")
        return

    dest = ROOT / "_games" / gid
    shutil.copytree(TEMPLATE, dest)
    fill(dest, gid, name)
    print(f"_games/{gid}/ を作りました。次は：")
    print(f"  1. _games/{gid}/CLAUDE.md と docs/spec.md の（ ）を埋める")
    print(f"  2. js/main.js からゲームを作る")
    print(f"  3. python3 _tools/build_games.py --test {gid}   # {gid}/ に書き出す")
    print(f"  4. 作品一覧と紹介ページは .claude/skills/add-game/SKILL.md の手順で")


if __name__ == "__main__":
    main(sys.argv[1:])
