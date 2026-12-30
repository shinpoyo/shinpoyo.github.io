#!/usr/bin/env python3
"""ゲームのリポジトリで書き出したゲームを、このサイトの <id>/ に置く。

各ゲームのリポジトリの main に入ると、.github/workflows/deliver-game.yml がこれを動かす。
ゲームのリポジトリの直下にある game.json の書き方：
  id      … 公開先のフォルダ名（https://shinpoyo.com/<id>/）。あとから変えない
  name    … ゲームの表示名。ゲームの <title>・作品一覧・紹介ページと食い違っていたら警告を出す
  install … 書き出しの前に一度だけ実行するコマンド（例：npm ci）
  test    … テストのコマンド（--test のときだけ実行）
  build   … 書き出すコマンド（例：npm run build）
  output  … build の出力フォルダ（例：dist）。中身をそのまま <id>/ に置く
  files   … build がないゲームで、<id>/ に置くファイルとフォルダ
  env     … build のときに渡す環境変数
置いた <id>/ には version.json（中身から作った版）を置き、index.html に「新しい版のお知らせ」を足す。

使い方：
  python3 _tools/deliver_game.py <ゲームのリポジトリのフォルダ> [--test] [--no-place | --out <フォルダ>]
  python3 _tools/deliver_game.py <ゲームのリポジトリのフォルダ> --built <フォルダ>
  --test      … テストも実行する
  --no-place  … 書き出して確かめるだけで、<id>/ には置かない（プルリクエストの確認用）
  --out       … <id>/ の代わりに、新しいフォルダに書き出す（deliver-game.yml の1段目。サイトに書き込む鍵を持たない）
  --built     … --out で書き出したものを <id>/ に置くだけ。ゲームのコードは動かさない（2段目。鍵を持っている）
"""
import argparse
import json
import os
import shutil
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
import hashlib  # noqa: E402
import re  # noqa: E402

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



def check_name(game_dir, cfg):
    """game.json の name が、ゲームの <title>・作品一覧（_data/site.json）・紹介ページ（_src）と食い違っていないかを見る（警告だけ）。"""
    gid, name = cfg["id"], cfg.get("name")
    problems = []
    if not name:
        problems.append("game.json に name がありません")
    else:
        index = game_dir / "index.html"
        title = re.search(r"<title>([^<]*)</title>", index.read_text(encoding="utf-8")) if index.exists() else None
        if index.exists() and (not title or name not in title.group(1)):
            problems.append(f"ゲームの <title> に「{name}」が入っていません")
        works = {w["id"]: w for w in json.loads((ROOT / "_data" / "site.json").read_text(encoding="utf-8")).get("works", [])}
        if gid in works and works[gid].get("name") != name:
            problems.append(f"作品一覧（_data/site.json）の name が「{works[gid].get('name')}」です")
        for f in (ROOT / "_src").glob("*.html"):
            text = f.read_text(encoding="utf-8")
            if re.search(rf"^game_url:\s*/?{re.escape(gid)}/?\s*$", text, re.M):
                t = re.search(r"^title:\s*(.*)$", text.split("---", 1)[0], re.M)
                if not t or name not in t.group(1):
                    problems.append(f"紹介ページ（_src/{f.name}）の title に「{name}」が入っていません")
    for p in problems:
        print(f"::warning::名前の食い違い（{gid}）：{p}", flush=True)


def run(cmd, cwd, env=None):
    print(f"  $ {cmd}", flush=True)
    subprocess.run(cmd, shell=True, cwd=cwd, check=True, env={**os.environ, **(env or {})})


def read_config(game_dir):
    """game.json を読む。id が公開先のフォルダ名に使えなければ止まる。"""
    cfg_path = game_dir / "game.json"
    if not cfg_path.exists():
        sys.exit(f"{cfg_path} がありません")
    cfg = json.loads(cfg_path.read_text(encoding="utf-8"))
    gid = cfg.get("id", "")
    if not gid or gid.startswith(("_", ".")) or "/" in gid or gid in {"assets", "works", "news", "about", "articles", "contact", "privacy", "docs"}:
        sys.exit(f"game.json の id（{gid!r}）は公開先のフォルダ名に使えません")
    return cfg


def place_built(built, gid):
    """書き出し済みのものを <id>/ に置く。外部の部品が作ったものなので、ただのファイルとしてだけ扱う。"""
    for name in ("index.html", "version.json"):
        if not (built / name).is_file():
            sys.exit(f"{built} に {name} がありません（書き出しに失敗しています）")
    for p in built.rglob("*"):
        if p.is_symlink() or p.name == ".git":
            sys.exit(f"{str(p.relative_to(built))!r} は置けません（リンクや .git は届けません）")
    out = ROOT / gid
    if out.exists():
        shutil.rmtree(out)
    shutil.copytree(built, out)
    print(f"  → {gid}/ に置きました", flush=True)


def main(argv):
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter, allow_abbrev=False)
    parser.add_argument("game")
    parser.add_argument("--test", action="store_true")
    where = parser.add_mutually_exclusive_group()
    where.add_argument("--no-place", action="store_true")
    where.add_argument("--out")
    where.add_argument("--built")
    args = parser.parse_args(argv)
    game_dir = Path(args.game).resolve()
    cfg = read_config(game_dir)
    gid = cfg["id"]
    if args.built:
        place_built(Path(args.built).resolve(), gid)
        return
    out = Path(args.out).resolve() if args.out else ROOT / gid
    if args.out and out.exists():
        sys.exit(f"{out} はもうあります（新しいフォルダを指定してください）")
    if bool(cfg.get("build")) == bool(cfg.get("files")):
        sys.exit("game.json には build と files のどちらか一方を書きます")

    print(f"== {gid}", flush=True)
    check_name(game_dir, cfg)
    if cfg.get("install"):
        run(cfg["install"], game_dir)
    if args.test and cfg.get("test"):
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
    if args.no_place:
        print("  → 書き出しまで確かめました（置いていません）", flush=True)
        return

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
    print(f"  → {args.out or gid}/ に置きました（版 {version}）", flush=True)


if __name__ == "__main__":
    main(sys.argv[1:])
