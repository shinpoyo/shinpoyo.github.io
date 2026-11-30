#!/usr/bin/env python3
"""ブログ（shinpoyo.com/blog/、別リポジトリ shinpoyo/blog）の記事一覧を取ってきて _data/blog.json に書く。

使い方：python3 _tools/fetch_blog.py [取ってくる URL かファイル]
- ブログのトップ（index.html）の `<div class="post-card">` から、日付・題名・リンク・紹介文を読む
- 公開中のページを先に見て、だめなら GitHub の main を見る。どちらも取れなければ何も書き換えない（終了コード 1）
- GitHub Actions が毎日実行し、トップの「ブログ」欄（build.py の `<!-- BLOG:3 -->`）に反映する
"""
from pathlib import Path
import html
import json
import re
import sys
import urllib.request

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "_data" / "blog.json"
BLOG = "https://shinpoyo.com/blog/"
SOURCES = [BLOG, "https://raw.githubusercontent.com/shinpoyo/blog/main/index.html"]


def read(src):
    if not src.startswith("http"):
        return Path(src).read_text(encoding="utf-8")
    req = urllib.request.Request(src, headers={"User-Agent": "shinpoyo-site-build"})
    with urllib.request.urlopen(req, timeout=20) as r:
        return r.read().decode("utf-8")


def text(s):
    return html.unescape(re.sub(r"<[^>]+>", "", s)).strip()


def parse(page):
    posts = []
    for card in re.findall(r'<div class="post-card">(.*?)</div>\s*(?=<div class="post-card">|</main>)', page, re.S):
        d = re.search(r'<div class="date">\s*(\d{4})年(\d{1,2})月(\d{1,2})日', card)
        a = re.search(r'<h2>\s*<a href="([^"]+)">(.*?)</a>', card, re.S)
        if not d or not a:
            continue
        p = re.search(r"<p>(.*?)</p>", card, re.S)
        href = a.group(1)
        url = href if href.startswith("http") else BLOG + href.lstrip("./")
        posts.append({
            "date": f"{d.group(1)}-{int(d.group(2)):02d}-{int(d.group(3)):02d}",
            "title": text(a.group(2)),
            "url": url,
            "summary": text(p.group(1)) if p else "",
        })
    return sorted(posts, key=lambda x: (x["date"], x["url"]), reverse=True)


def main():
    for src in sys.argv[1:] or SOURCES:
        try:
            posts = parse(read(src))
        except Exception as e:  # ネットワークの失敗などは次の取り先へ
            print(f"取れませんでした: {src} ({e})", file=sys.stderr)
            continue
        if posts:
            OUT.parent.mkdir(exist_ok=True)
            OUT.write_text(json.dumps({"source": BLOG, "posts": posts}, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
            print(f"wrote {OUT.relative_to(ROOT)}（{len(posts)} 件、{src}）")
            return 0
        print(f"記事が見つかりませんでした: {src}", file=sys.stderr)
    return 1


if __name__ == "__main__":
    sys.exit(main())
