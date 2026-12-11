#!/usr/bin/env python3
"""_games/<id>/ のゲームを書き出して、公開用の <id>/ フォルダに置く。

各ゲームの書き出し方は _games/<id>/game.json に書く。
  id      … 公開先のフォルダ名（https://shinpoyo.com/<id>/）。フォルダ名と同じにする
  name    … ゲームの表示名。--check で、ゲームの <title>・作品一覧・紹介ページと食い違っていないかを見る
  install … 書き出しの前に一度だけ実行するコマンド（例：npm ci）
  test    … テストのコマンド（--test のときだけ実行）
  build   … 書き出すコマンド（例：npm run build）
  output  … build の出力フォルダ（例：dist）。中身をそのまま <id>/ に置く
  files   … build がないゲームで、<id>/ に置くファイルとフォルダ
  env     … build のときに渡す環境変数

書き出した <id>/ には version.json（中身から作った版）を置き、index.html に「新しい版のお知らせ」を足す。

使い方：
  python3 _tools/build_games.py                 # 全部のゲームを書き出す
  python3 _tools/build_games.py mao michiwo     # 指定したゲームだけ
  python3 _tools/build_games.py --test mao      # テストも実行する
  python3 _tools/build_games.py --list          # ゲームの id を並べる
  python3 _tools/build_games.py --check         # 表示名の食い違いを探す（書き出しはしない）
  --skip-unknown を付けると、ない id を飛ばす（ワークフロー用）
"""
import hashlib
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


def check_names(games):
    """game.json の name が、ゲームの <title>・作品一覧（_data/site.json）・紹介ページ（_src）に入っているかを見る。"""
    import re
    site = json.loads((ROOT / "_data" / "site.json").read_text(encoding="utf-8"))
    works = {w["id"]: w for w in site.get("works", [])}
    pages = {}
    for f in (ROOT / "_src").glob("*.html"):
        m = re.search(r"^game_url:\s*/?([^/\s]+)/?\s*$", f.read_text(encoding="utf-8"), re.M)
        if m:
            pages[m.group(1)] = f
    problems = []
    for gid, (game_dir, cfg) in games.items():
        name = cfg.get("name")
        if not name:
            problems.append(f"_games/{gid}/game.json に name がありません")
            continue
        title = re.search(r"<title>([^<]*)</title>", (game_dir / "index.html").read_text(encoding="utf-8"))
        if not title or name not in title.group(1):
            problems.append(f"{gid}：ゲームの <title> に「{name}」が入っていません（{title.group(1) if title else 'title なし'}）")
        if gid in works and works[gid].get("name") != name:
            problems.append(f"{gid}：作品一覧（_data/site.json）の name が「{works[gid].get('name')}」です")
        if gid in pages:
            head = pages[gid].read_text(encoding="utf-8").split("---", 1)[0]
            t = re.search(r"^title:\s*(.*)$", head, re.M)
            if not t or name not in t.group(1):
                problems.append(f"{gid}：紹介ページ（_src/{pages[gid].name}）の title に「{name}」が入っていません")
    for p in problems:
        print("名前の食い違い：" + p)
    if problems:
        sys.exit(1)
    print(f"名前の食い違いはありません（{len(games)} 作）")


# 公開したゲームに足す「新しい版のお知らせ」。開いたままのスマホでも、新しい版が出たら気づけるようにする。
# version.json を見に行き、書き出したときの版と違えば、画面の下にボタンを出す（押すと読み直す）。遊んでいる途中で勝手に読み直さない。
UPDATE_NOTICE = """<script>/* 新しい版のお知らせ（_tools/build_games.py が足す） */(()=>{const V='%s';let shown=false;const check=()=>{if(shown||document.visibilityState!=='visible')return;fetch('version.json?t='+Date.now(),{cache:'no-store'}).then(r=>r.ok?r.json():null).then(d=>{if(!d||d.version===V||shown)return;shown=true;const b=document.createElement('button');b.type='button';b.textContent='新しい版があります。タップで更新';b.style.cssText='position:fixed;left:50%%;bottom:calc(12px + env(safe-area-inset-bottom));transform:translateX(-50%%);z-index:2147483647;padding:10px 16px;border:0;border-radius:999px;background:#ffcc33;color:#222;font:700 14px system-ui,sans-serif;box-shadow:0 2px 8px rgba(0,0,0,.3);cursor:pointer';b.onclick=()=>location.reload();document.body.appendChild(b)}).catch(()=>{})};document.addEventListener('visibilitychange',check);setInterval(check,600000);setTimeout(check,3000)})();</script>"""


def stamp_version(out, gid):
    """書き出した中身から版（中身が同じなら同じ値）を作り、version.json とお知らせを足す。"""
    h = hashlib.sha256()
    for p in sorted(out.rglob("*")):
        if p.is_file():
            h.update(str(p.relative_to(out)).encode())
            h.update(p.read_bytes())
    version = h.hexdigest()[:12]
    (out / "version.json").write_text(json.dumps({"id": gid, "version": version}) + "\n", encoding="utf-8")
    index = out / "index.html"
    html = index.read_text(encoding="utf-8")
    i = html.lower().rfind("</body>")
    if i < 0:
        sys.exit(f"{gid}/index.html に </body> がありません")
    index.write_text(html[:i] + UPDATE_NOTICE % version + "\n" + html[i:], encoding="utf-8")
    return version


def main(argv):
    games = load_games()
    if "--list" in argv:
        print("\n".join(games))
        return
    if "--check" in argv:
        check_names(games)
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
        version = stamp_version(ROOT / gid, gid)
        print(f"  → {gid}/ に置きました（版 {version}）", flush=True)


if __name__ == "__main__":
    main(sys.argv[1:])
