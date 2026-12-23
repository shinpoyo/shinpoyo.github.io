#!/usr/bin/env python3
"""_src/*.html（ページ本文）に共通のヘッダー・フッターを付けて、公開用の HTML を書き出す。

使い方：python3 _tools/build.py
- _src の各ファイルは、先頭に「キー: 値」の行、`---` の行、その下に本文を書く
  - path: 出力先（例：works/mashimashida/ → works/mashimashida/index.html。トップは空）
  - title: ページ名（<title> は「ページ名 | shinpoyo」になる。トップはサイト名のみ）
  - description: 検索結果・共有カードの説明
  - nav: ヘッダーで強調するメニュー（top / works / articles / about / contact。blog は別リポジトリなのでここでは使わない）
  - image: 共有カード画像（省略時は assets/img/ogp.jpg）
  - date: 記事の公開日（YYYY-MM-DD）。date があるページは「記事」として一覧に載る
  - summary: 記事一覧に出す1〜2文の紹介
  - crumb: パンくず（構造化データ）での短い名前（省略時は title の「 — 」より前）
  - game_url / genre / lang: 作品ページ用。遊ぶ URL（例：mashimashida/）・ジャンル・対応言語（例：ja,en）
  - （一言の紹介 catch と新作の期限 new_until は _data/site.json に移した。2026-12-05）
  - updated: 作品ページ用。ゲーム本体の最終更新日（YYYY-MM-DD）
  - redirect: 移転先（例：articles/romaji/#n）。本文は使わず、移転先へ移るだけのページを書き出す（sitemap・記事一覧には載らない）
- 本文に `<!-- BLOG:3 -->` と書くと、ブログ（shinpoyo.com/blog/、別リポジトリ shinpoyo/blog）の新しい記事 3 件に置き換わる
  （一覧は `_data/blog.json`。GitHub Actions が毎日 `_tools/fetch_blog.py` で取ってくる。ブログの記事は sitemap.xml にも入れる）
- 本文に `<!-- ARTICLES -->` と書くと記事一覧（新しい順）、`<!-- ARTICLES:3 -->` で最新3件に置き換わる
- 記事ページは本文の先頭に公開日、末尾にシェアのリンクと「ほかの記事」を自動で付ける
- 作品ページ（game_url があるページ）は、見出しの下に作った人と最終更新日、本文の途中と末尾に広告枠、末尾にシェアのリンクと「ほかの作品」を自動で付ける
- 記事は feed.xml（Atom）にも書き出す
- 各ページに構造化データ（JSON-LD）を付け、sitemap.xml には git の最終コミット日を lastmod として入れる
- `data-sort="plays"` を付けた `<ul>`・`<tbody>` は、中の `<li>`・`<tr>` を遊ばれた回数の多い順に並べ替える
  （回数は `_data/plays.json`。GitHub Actions が毎日 api.shinpoyo.com から取ってくる。同じ回数・データなしは書いた順のまま）。
  `<!-- PLAYS_NOTE -->` は「直近30日に遊ばれた回数の多い順」という注記に置き換わる（データがなければ消える）
- 掲載ゲームの一覧・並び順・新作・紹介文、トップの紹介文とお知らせは `_data/site.json` にまとめてある（手元で開く管理ページ _admin/admin.html で編集できる。docs/site-settings.md）
  - `<!-- WORKS:top -->` トップのカード、`<!-- WORKS:categories -->` 作品一覧のジャンル別、`<!-- WORKS:compare -->` 比較表の行、
    `<!-- NEWS -->` お知らせ（全件、新しい順。`<!-- NEWS:5 -->` で最新5件）、`<!-- TOP_LEAD -->` トップの紹介文に置き換わる。description の `{WORK_NAMES}` は載せている作品名の並び
  - `<!-- HERO -->` トップの先頭で順番に切り替わる作品の紹介（一覧の上から HERO_MAX 作品。assets/showcase.js が切り替える）、
    `<!-- WORKS:count -->` 載せている作品の数に置き換わる
  - 並びは「新作（new_until が今日以降）→ sort が plays なら遊ばれた回数の多い順、manual なら works に書いた順」。show が false の作品は一覧・ほかの作品に出さない
- 「遊ぶ」のリンクや作品ページに埋め込んだゲームが使われると、`/assets/plays.js` が api.shinpoyo.com に1回数えて送る
- works.json に作品の一覧（id・名前・画像・URL）を書き出す。自分用の「遊ばれた回数」のページ
  （https://api.shinpoyo.com/admin/plays）が、作品名と画像を出すために読む
- `_` で始まるフォルダは GitHub Pages（Jekyll）で公開されない
"""
from pathlib import Path
from datetime import date
from urllib.parse import quote
import html
import json
import re
import subprocess

ROOT = Path(__file__).resolve().parent.parent
SITE = "https://shinpoyo.com/"
AUTHOR = {"@type": "Person", "name": "shinpoyo", "url": SITE + "about/"}

NAV = [
    ("top", "/", "トップ"),
    ("works", "/works/", "作品"),
    ("articles", "/articles/", "記事"),
    ("blog", "/blog/", "ブログ"),
    ("about", "/about/", "このサイトについて"),
    ("contact", "/contact/", "お問い合わせ"),
]

HEAD = """<!doctype html>
<html lang="ja">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title}</title>
<meta name="description" content="{description}">
<meta name="google-adsense-account" content="ca-pub-3053925393924248">
<link rel="canonical" href="{url}">
<meta property="og:type" content="{og_type}">
<meta property="og:site_name" content="shinpoyo">
<meta property="og:title" content="{title}">
<meta property="og:description" content="{description}">
<meta property="og:url" content="{url}">
<meta property="og:image" content="{image}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/favicon.ico" sizes="48x48">
<link rel="icon" href="/assets/img/icon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/assets/img/apple-touch-icon.png">
<meta name="theme-color" content="#07070a" media="(prefers-color-scheme: dark)">
<meta name="theme-color" content="#fafaf7" media="(prefers-color-scheme: light)">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Dela+Gothic+One&family=M+PLUS+1p:wght@400;700;800&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/assets/site.css">
<link rel="alternate" type="application/atom+xml" title="shinpoyo の記事" href="/feed.xml">
{jsonld}</head>
<body>
<header class="site-header"><div class="inner">
  <a class="brand" href="/">shin<span>poyo</span></a>
  <nav class="site-nav" aria-label="サイト内メニュー">
{nav}
  </nav>
</div></header>
"""

FOOT = """<footer class="site-footer"><div class="inner">
  <div class="foot-brand">
    <a class="brand" href="/">shin<span>poyo</span></a>
    <p>無料で遊べるブラウザゲーム。登録なしで、ブラウザを開けばすぐに遊べます。</p>
  </div>
  <nav aria-label="フッターメニュー">
    <a href="/works/">作品</a>
    <a href="/articles/">記事</a>
    <a href="/blog/">ブログ</a>
    <a href="/news/">お知らせ</a>
    <a href="/about/">このサイトについて</a>
    <a href="/privacy/">プライバシーポリシー</a>
    <a href="/contact/">お問い合わせ</a>
    <a href="https://github.com/shinpoyo">GitHub</a>
  </nav>
  <p class="copy">© 2026 shinpoyo. All rights reserved.</p>
</div></footer>
<script src="/ads.js"></script>
{plays_script}</body>
</html>
"""


def parse(src: Path):
    meta, body = src.read_text(encoding="utf-8").split("\n---\n", 1)
    data = {}
    for line in meta.splitlines():
        if ":" in line:
            k, v = line.split(":", 1)
            data[k.strip()] = v.strip()
    return data, body


def article_list(articles, limit=None):
    items = []
    for a in articles[:limit]:
        d = a["date"]
        items.append(
            f'  <li><time datetime="{d}">{d.replace("-", ".")}</time>'
            f'<span><a href="/{a["path"]}">{html.escape(a["title"])}</a>'
            f'<br><span class="small muted">{html.escape(a.get("summary", ""))}</span></span></li>'
        )
    return '<ul class="news">\n' + "\n".join(items) + "\n</ul>"


BLOG_FILE = ROOT / "_data" / "blog.json"


def load_blog():
    """ブログの記事（新しい順）。ファイルがなければ空"""
    try:
        return json.loads(BLOG_FILE.read_text(encoding="utf-8")).get("posts", [])
    except (OSError, ValueError):
        return []


def blog_list(posts, limit=None):
    """記事一覧と同じ形で、ブログの記事を並べる。なければ一覧ごと出さない"""
    if not posts:
        return ""
    items = []
    for p in posts[:limit]:
        d = p["date"]
        href = "/" + p["url"][len(SITE):] if p["url"].startswith(SITE) else p["url"]
        items.append(
            f'  <li><time datetime="{d}">{d.replace("-", ".")}</time>'
            f'<span><a href="{html.escape(href, quote=True)}">{html.escape(p["title"])}</a>'
            f'<br><span class="small muted">{html.escape(p.get("summary", ""))}</span></span></li>'
        )
    return '<ul class="news">\n' + "\n".join(items) + "\n</ul>"


def git_date(src: Path):
    """src の最終コミット日（YYYY-MM-DD）。未コミットの変更があれば今日"""
    def git(*args):
        try:
            return subprocess.run(["git", *args, "--", str(src)], cwd=ROOT, capture_output=True, text=True).stdout.strip()
        except OSError:
            return ""
    if git("status", "--porcelain"):
        return date.today().isoformat()
    return git("log", "-1", "--format=%cs") or date.today().isoformat()


def crumb_name(meta):
    return meta.get("crumb") or meta["title"].split(" — ")[0]


def jsonld(meta, titles):
    path = meta.get("path", "")
    url = SITE + path
    image = SITE + meta.get("image", "assets/img/ogp.jpg")
    data = []
    if not path:
        data.append({"@context": "https://schema.org", "@type": "WebSite", "name": "shinpoyo", "url": SITE,
                     "inLanguage": "ja", "description": meta["description"], "author": AUTHOR})
    else:
        items, parts = [("トップ", SITE)], path.strip("/").split("/")
        for i in range(len(parts)):
            p = "/".join(parts[: i + 1]) + "/"
            if p in titles:
                items.append((titles[p], SITE + p))
        data.append({"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [
            {"@type": "ListItem", "position": n, "name": name, "item": u} for n, (name, u) in enumerate(items, 1)]})
    if meta.get("date"):
        article = {"@context": "https://schema.org", "@type": "BlogPosting", "headline": meta["title"],
                   "description": meta["description"], "image": image, "datePublished": meta["date"],
                   "author": AUTHOR, "publisher": AUTHOR, "mainEntityOfPage": url, "inLanguage": "ja"}
        if meta["modified"] > meta["date"]:
            article["dateModified"] = meta["modified"]
        data.append(article)
    if meta.get("game_url"):
        langs = meta.get("lang", "ja").split(",")
        data.append({"@context": "https://schema.org", "@type": "VideoGame", "name": crumb_name(meta),
                     "description": meta["description"], "url": SITE + meta["game_url"], "image": image,
                     "genre": meta.get("genre", ""), "gamePlatform": "Web browser",
                     "applicationCategory": "GameApplication", "operatingSystem": "Web browser",
                     "inLanguage": langs[0] if len(langs) == 1 else langs, "isAccessibleForFree": True,
                     "offers": {"@type": "Offer", "price": "0", "priceCurrency": "JPY"}, "author": AUTHOR})
    return "".join(
        '<script type="application/ld+json">' + json.dumps(d, ensure_ascii=False).replace("</", "<\\/") + "</script>\n"
        for d in data)


def share_links(meta, label="この記事をシェア"):
    url = quote(SITE + meta["path"], safe="")
    text = quote(meta["title"], safe="")
    return (f'<p class="share small">{label}：'
            f'<a href="https://x.com/intent/post?text={text}&amp;url={url}" target="_blank" rel="noopener">X（Twitter）</a>'
            f'<a href="https://b.hatena.ne.jp/entry/s/{"shinpoyo.com/" + meta["path"]}" target="_blank" rel="noopener">はてなブックマーク</a></p>')


AD_SLOT = '<aside class="ad" data-ad hidden aria-label="広告"><p>広告</p></aside>'


def insert_before_nth_h2(body, n, html_block):
    """本文の n 番目の <h2 の直前に差し込む（なければ何もしない）"""
    idx = -1
    for _ in range(n):
        idx = body.find("<h2", idx + 1)
        if idx < 0:
            return body
    return body[:idx] + html_block + "\n\n  " + body[idx:]


def other_works(meta, works):
    items = []
    by_id = {work_id(w): w for w in works}
    for e in ordered_works(load_settings()):
        w = by_id.get(e["id"])
        if not w or w["path"] == meta["path"]:
            continue
        image = w.get("image", "assets/img/ogp.jpg")
        items.append(
            f'  <li class="work"{glow(image)}><a href="/{w["path"]}"><img src="/{image}" alt="" width="1280" height="720" loading="lazy"></a>'
            f'<div class="body"><h3><a href="/{w["path"]}">{html.escape(crumb_name(w))}</a></h3>'
            f'<p>{html.escape(w.get("catch", ""))}</p></div></li>'
        )
    return '<h2>ほかの作品</h2>\n<ul class="works works-mini">\n' + "\n".join(items) + "\n</ul>"


PLAYS_FILE = ROOT / "_data" / "plays.json"


def load_plays():
    """作品 ID → 直近の遊ばれた回数。ファイルがなければ空（並びは書いた順のまま）"""
    try:
        data = json.loads(PLAYS_FILE.read_text(encoding="utf-8"))
    except (OSError, ValueError):
        return {}, None
    return {g["game"]: int(g["plays"]) for g in data.get("games", [])}, data


def work_id(meta):
    """works/keshikasu/ → keshikasu"""
    return meta["path"].strip("/").split("/")[-1]


def plays_script(works):
    """遊ぶリンク（例：/keshikasu/）→ 作品 ID の対応表を持たせて plays.js を読み込む"""
    games = {"/" + w["game_url"]: work_id(w) for w in works}
    attr = html.escape(json.dumps(games, ensure_ascii=False, separators=(",", ":")), quote=True)
    return f'<script src="/assets/plays.js" data-games="{attr}" defer></script>\n'


def new_work_ids(works, today=None):
    """new_until:（YYYY-MM-DD）が今日以降の作品 ID。新作は回数が少なくても先頭に出す"""
    today = today or date.today().isoformat()
    return {w["id"] if "id" in w else work_id(w) for w in works if w.get("new_until", "") >= today}


# ---- 掲載ゲーム・お知らせの設定（_data/site.json） ----

SETTINGS_FILE = ROOT / "_data" / "site.json"
_settings = None
SORT_MODES = ("plays", "manual")
FORBIDDEN = ("brainfit", "smartbrain")  # 載せない作品（2026-11-26 の方針）


def load_settings():
    global _settings
    if _settings is None:
        _settings = json.loads(SETTINGS_FILE.read_text(encoding="utf-8"))
    return _settings


def check_settings(s, work_pages):
    """設定の誤りを見つけたら、どこが悪いかを書いて止める（壊れたページを公開しないため）"""
    errors = []
    if s.get("sort") not in SORT_MODES:
        errors.append(f'sort は {" / ".join(SORT_MODES)} のどれか（いまは {s.get("sort")!r}）')
    cats = [c.get("id") for c in s.get("categories", [])]
    if len(set(cats)) != len(cats):
        errors.append("categories の id が重なっています")
    seen = set()
    for i, w in enumerate(s.get("works", [])):
        label = f'works[{i}]（{w.get("id") or w.get("name") or "名前なし"}）'
        if any(f in json.dumps(w, ensure_ascii=False).lower() for f in FORBIDDEN):
            errors.append(f"{label}: この作品は載せない決まりです")
        for k in ("id", "name", "catch", "description", "image", "play_url", "category"):
            if not str(w.get(k, "")).strip():
                errors.append(f"{label}: {k} が空です")
        if w.get("id") in seen:
            errors.append(f"{label}: id が重なっています")
        seen.add(w.get("id"))
        if w.get("id") and w["id"] not in work_pages:
            errors.append(f'{label}: 紹介ページ works/{w["id"]}/ がありません（_src に作品ページを作ってから載せてください）')
        if w.get("category") and w["category"] not in cats:
            errors.append(f'{label}: category {w["category"]!r} が categories にありません')
        if w.get("new_until") and not re.fullmatch(r"\d{4}-\d{2}-\d{2}", w["new_until"]):
            errors.append(f"{label}: new_until は YYYY-MM-DD で書きます")
        if not str(w.get("play_url", "/")).startswith("/"):
            errors.append(f"{label}: play_url は / から始めます（例：/keshikasu/）")
        if w.get("image") and not (ROOT / w["image"]).is_file():
            errors.append(f'{label}: 画像 {w["image"]} がありません')
        if not isinstance(w.get("tags", []), list):
            errors.append(f"{label}: tags はリストで書きます")
    for i, n in enumerate(s.get("news", [])):
        if not re.fullmatch(r"\d{4}-\d{2}-\d{2}", n.get("date", "")):
            errors.append(f"news[{i}]: date は YYYY-MM-DD で書きます")
        if not n.get("html", "").strip():
            errors.append(f"news[{i}]: 本文が空です")
    for wid in sorted(set(work_pages) - seen):
        print(f"注意：作品ページ works/{wid}/ は _data/site.json の works にないので、一覧に出ません")
    if errors:
        raise SystemExit("_data/site.json に誤りがあります：\n- " + "\n- ".join(errors))


def apply_settings(works, pages):
    """作品ページの情報に、設定の「一言の紹介」「新作の期限」を重ねる。作品一覧の説明文の作品名を埋める"""
    s = load_settings()
    check_settings(s, {work_id(w) for w in works})
    by_id = {w["id"]: w for w in s["works"]}
    for w in works:
        e = by_id.get(work_id(w), {})
        w["catch"] = e.get("catch", "")
        w["new_until"] = e.get("new_until", "")
    names = "、".join(e["name"] for e in s["works"] if e.get("show", True))
    for _, meta, _ in pages:
        meta["description"] = meta["description"].replace("{WORK_NAMES}", names)


def ordered_works(s, today=None):
    """一覧に出す作品を、新作 → 回数の多い順（または書いた順）に。show が false のものは除く"""
    shown = [w for w in s["works"] if w.get("show", True)]
    new_ids = new_work_ids(shown, today)
    plays = load_plays()[0] if s.get("sort", "plays") == "plays" else {}
    return sorted(shown, key=lambda w: (0 if w["id"] in new_ids else 1, -plays.get(w["id"], 0)))


def esc(t):
    return html.escape(str(t), quote=True)


def tags_html(w, extra=True):
    tags = [f'<span class="tag">{esc(t)}</span>' for t in (w.get("tags", []) if extra else [])]
    if w.get("status"):
        tags.append(f'<span class="tag wip">{esc(w["status"])}</span>')
    return f'<div class="tags">{"".join(tags)}</div>' if tags else ""


def links_html(w):
    return (f'<div class="links"><a href="/works/{w["id"]}/">{esc(w.get("guide_label") or "遊び方を見る")}</a>'
            f'<a href="{esc(w["play_url"])}">{esc(w.get("play_label") or "遊ぶ")}</a></div>')


def img_html(w):
    return f'<img src="/{esc(w["image"])}" alt="{esc(w.get("alt", ""))}" width="1280" height="720" loading="lazy">'


def glow(image):
    """カードの後ろに、作品の画像をぼかした光を敷くための指定（マウスを重ねたときに光る。site.css の .work::before）"""
    return f' style="--img:url(/{esc(image)})"'


def card_top(w):
    tags = tags_html(w)
    return (
        f'    <li class="work" data-cat="{esc(w["category"])}"{glow(w["image"])}>\n'
        f'      <a href="/works/{w["id"]}/">{img_html(w)}</a>\n'
        '      <div class="body">\n'
        f'        <h3>{esc(w["name"])}</h3>\n'
        + (f"        {tags}\n" if tags else "")
        + f'        <p>{esc(w["description"])}</p>\n'
        f"        {links_html(w)}\n"
        "      </div>\n"
        "    </li>"
    )


def card_list(w):
    return (f'    <li class="work"{glow(w["image"])}><a href="/works/{w["id"]}/">{img_html(w)}</a>\n'
            f'      <div class="body"><h3>{esc(w["name"])}</h3>{tags_html(w, extra=False)}<p>{esc(w["catch"])}</p>{links_html(w)}</div></li>')


HERO_MAX = 6  # トップの先頭で、順番に切り替えて見せる作品の数


def text_width(t):
    """見た目の幅のめやす（全角 1・半角の英数字や記号 0.55）"""
    return sum(0.55 if ord(c) < 0x2E80 else 1 for c in t)


def hero_ranks(items):
    """作品 ID → 人気の順位（直近30日に遊ばれた回数の多い順。並び方が「書いた順」のときや、回数がないときは空）"""
    if load_settings().get("sort", "plays") != "plays":
        return {}
    plays = load_plays()[0]
    ranked = sorted((w for w in items if plays.get(w["id"], 0) > 0), key=lambda w: -plays[w["id"]])
    return {w["id"]: n for n, w in enumerate(ranked, 1)}


def hero_html(items, new_ids):
    """トップの先頭。一覧と同じ並び（新作 → 遊ばれた回数の多い順）の上から HERO_MAX 作品を大きく見せ、
    順番に切り替える（assets/showcase.js）。JavaScript がないときは 1 つめだけを見せ、切り替えのボタンも出さない"""
    picks = items[:HERO_MAX]
    if not picks:
        return ""
    ranks = hero_ranks(items)
    n = len(picks)
    bgs, slides, tabs = [], [], []
    for i, w in enumerate(picks, 1):
        on = i == 1
        img = f'url(/{esc(w["image"])})'
        if w["id"] in new_ids:
            kind, label = "new", "新作"
        elif w["id"] in ranks:
            kind, label = "hot", f'人気 {ranks[w["id"]]} 位'
        else:
            kind, label = "pick", "おすすめ"
        status = f'<span class="tag wip">{esc(w["status"])}</span>' if w.get("status") else ""
        meta = "".join(f"<li>{esc(v)}</li>" for v in (w.get("genre"), w.get("device")) if v)
        # 1 つめの画像はすぐ読み込む（いちばん大きく表示される画像）。ほかはあとで（切り替わるまで見えない）
        shot = img_html(w).replace(' loading="lazy"', ' fetchpriority="high"' if on else ' loading="lazy" fetchpriority="low"')
        bgs.append(("<i class=\"on\"" if on else "<i") + f' style="--img:{img}"></i>')
        slides.append(
            f'      <article class="sc-slide{" on" if on else ""}" id="sc-slide-{i}" role="tabpanel"'
            f' aria-roledescription="スライド" aria-label="{i} / {n}">\n'
            '        <div class="sc-text">\n'
            f'          <p class="sc-eyebrow"><span class="sc-kind {kind}">{label}</span>{status}</p>\n'
            # 長い名前（全角で 15 文字ぶんから）は、見出しを一回り小さくする（何行にもなって、紹介全体が高くなりすぎないように）
            f'          <h2 class="sc-title{" is-long" if text_width(w["name"]) >= 15 else ""}">{esc(w["name"])}</h2>\n'
            f'          <p class="sc-catch">{esc(w["catch"])}</p>\n'
            + (f'          <ul class="sc-meta">{meta}</ul>\n' if meta else "")
            + '          <div class="actions">'
            f'<a class="btn play" href="{esc(w["play_url"])}">{esc(w.get("play_label") or "遊ぶ")}</a>'
            f'<a class="btn ghost" href="/works/{w["id"]}/">{esc(w.get("guide_label") or "遊び方を見る")}</a></div>\n'
            '        </div>\n'
            f'        <a class="sc-shot" href="/works/{w["id"]}/" tabindex="-1" aria-hidden="true">{shot}</a>\n'
            "      </article>"
        )
        tabs.append(
            f'<button type="button" role="tab" id="sc-tab-{i}" aria-controls="sc-slide-{i}"'
            f' aria-selected="{"true" if on else "false"}" tabindex="{0 if on else -1}" style="--img:{img}">'
            f'<span class="sc-thumb" aria-hidden="true"></span><span class="sc-name">{esc(w["name"])}</span>'
            '<span class="sc-bar" aria-hidden="true"><i></i></span></button>'
        )
    nav = script = ""
    if n > 1:  # 1 作品だけなら切り替えない（つまみもスクリプトも出さない）
        nav = (
            # JavaScript が動くときは、つまみの場所をはじめから空けておく（あとから出すと、下の内容がずれるため）
            "      <script>document.documentElement.classList.add('js')</script>\n"
            '      <div class="sc-nav">\n'
            '        <button type="button" class="sc-toggle" aria-label="自動の切り替えを止める"><span aria-hidden="true"></span></button>\n'
            f'        <p class="sc-count" aria-hidden="true"><b>01</b> / {n:02d}</p>\n'
            '        <div class="sc-rail" role="tablist" aria-label="紹介する作品をえらぶ">\n'
            + "\n".join("          " + t for t in tabs) + "\n"
            "        </div>\n"
            "      </div>\n"
        )
        script = '    <script src="/assets/showcase.js" defer></script>\n'
    return (
        '<section class="showcase" data-showcase aria-roledescription="スライドショー" aria-label="注目の作品">\n'
        f'    <div class="sc-bg" aria-hidden="true">{"".join(bgs)}</div>\n'
        '    <div class="sc-inner">\n'
        + nav
        + '      <div class="sc-slides" aria-live="off">\n'
        + "\n".join(slides) + "\n"
        "      </div>\n"
        "    </div>\n"
        + script
        + "  </section>"
    )


def chips_html(s, items):
    """作品をジャンルで絞り込むボタン（assets/filter.js が動かすので、JS がないときは出さない）"""
    used = {w["category"] for w in items}
    chips = ['<button type="button" class="chip" aria-pressed="true" data-cat="">すべて</button>']
    chips += [f'<button type="button" class="chip" aria-pressed="false" data-cat="{esc(c["id"])}">{esc(c["name"])}</button>'
              for c in s.get("categories", []) if c["id"] in used]
    return ('<div class="chips" data-filter hidden role="group" aria-label="ジャンルで絞り込む">' + "".join(chips) + '</div>\n'
            '  <script src="/assets/filter.js" defer></script>')


def works_ul(items, card, new_ids):
    return '<ul class="works">\n' + "\n".join("    " + mark_new(card(w).lstrip(), new_ids) for w in items) + "\n  </ul>"


def expand_settings(body):
    """設定から作る部分（作品のカード・比較表・お知らせ・トップの紹介文）を埋める"""
    if "<!-- " not in body:
        return body
    s = load_settings()
    items = ordered_works(s)
    new_ids = new_work_ids(items)
    body = body.replace("<!-- TOP_LEAD -->", esc(s.get("top_lead", "")))
    body = body.replace("<!-- WORKS:count -->", str(len(items)))
    body = body.replace("<!-- HERO -->", hero_html(items, new_ids))
    body = body.replace("<!-- WORKS:chips -->", chips_html(s, items))
    body = body.replace("<!-- WORKS:top -->", works_ul(items, card_top, new_ids))
    sections = []
    for c in s.get("categories", []):
        in_cat = [w for w in items if w["category"] == c["id"]]
        if in_cat:
            note = f'\n  <p class="small muted">{esc(c["note"])}</p>' if c.get("note") else ""
            sections.append(f'  <h2>{esc(c["name"])}</h2>{note}\n  ' + works_ul(in_cat, card_list, new_ids))
    body = body.replace("  <!-- WORKS:categories -->", "\n\n".join(sections))
    rows = []
    for w in items:
        status = f'（{esc(w["status"])}）' if w.get("status") else ""
        rows.append(f'        <tr><td><a href="/works/{w["id"]}/">{esc(w["name"])}</a>{status}</td>'
                    f'<td>{esc(w.get("genre", ""))}</td><td>{esc(w.get("device", ""))}</td><td>{esc(w.get("save", ""))}</td></tr>')
    body = body.replace("<!-- WORKS:compare -->", "\n".join(rows))
    news = []
    for n in sorted(s.get("news", []), key=lambda n: n["date"], reverse=True):  # 同じ日付は書いた順
        d = n["date"]
        news.append(f'    <li><time datetime="{d}">{d.replace("-", ".")}</time><span>{n["html"]}</span></li>')
    body = re.sub(r"<!-- NEWS(?::(\d+))? -->",
                  lambda m: '<ul class="news">\n' + "\n".join(news[:int(m.group(1)) if m.group(1) else None]) + "\n  </ul>", body)
    return body


NEW_TAG = '<span class="tag new">新作</span>'


def mark_new(item, new_ids):
    """新作のカード（<li>）に「新作」の札を付ける。表の行（<tr>）には付けない"""
    m = re.search(r'href="/works/([a-z0-9_-]+)/"', item)
    if not item.startswith("<li") or not m or m.group(1) not in new_ids or NEW_TAG in item:
        return item
    if '<div class="tags">' in item:
        return item.replace('<div class="tags">', '<div class="tags">' + NEW_TAG, 1)
    return re.sub(r"(</h3>)", r'\1<div class="tags">' + NEW_TAG + "</div>", item, count=1)


def sort_by_plays(body, plays, new_ids=frozenset()):
    """data-sort="plays" の中の <li>/<tr> を、新作 → 最初の /works/<id>/ のリンクの回数が多い順に（安定ソート）"""
    if not plays and not new_ids:
        return body

    def key(item):
        m = re.search(r'href="/works/([a-z0-9_-]+)/"', item)
        if not m:
            return (1, 0)
        return (0 if m.group(1) in new_ids else 1, -plays.get(m.group(1), 0))

    def sort_block(m):
        inner = m.group(3)
        items = list(re.finditer(r"<(li|tr)\b.*?</\1>", inner, re.S))
        if len(items) < 2:
            if not items:
                return m.group(0)
            return m.group(1) + inner.replace(items[0].group(0), mark_new(items[0].group(0), new_ids)) + m.group(4)
        # 項目の間の空白・改行はそのまま、項目だけを入れ替える
        ordered = [mark_new(x, new_ids) for x in sorted((i.group(0) for i in items), key=key)]
        out, last = [], 0
        for i, new in zip(items, ordered):
            out.append(inner[last:i.start()] + new)
            last = i.end()
        out.append(inner[last:])
        return m.group(1) + "".join(out) + m.group(4)

    return re.sub(r'(<(ul|tbody)\b[^>]*\bdata-sort="plays"[^>]*>)(.*?)(</\2>)', sort_block, body, flags=re.S)


def plays_note(data):
    if not data or not data.get("games") or load_settings().get("sort") == "manual":
        return ""
    return '<p class="small muted">直近30日に遊ばれた回数の多い順に並べています。</p>'


def expand(body, meta, articles, works=()):
    plays, data = load_plays()
    body = expand_settings(body)
    body = sort_by_plays(body, plays, new_work_ids(works))
    note = plays_note(data)
    body = re.sub(r"\n[ \t]*<!-- PLAYS_NOTE -->", lambda m: m.group(0).replace("<!-- PLAYS_NOTE -->", note) if note else "", body)
    body = re.sub(r"<!-- BLOG(?::(\d+))? -->", lambda m: blog_list(load_blog(), int(m.group(1)) if m.group(1) else None), body)
    body = re.sub(r"<!-- ARTICLES(?::(\d+))? -->", lambda m: article_list(articles, int(m.group(1)) if m.group(1) else None), body)
    if meta.get("date"):
        d = meta["date"]
        stamp = f'<p class="muted small">公開日：<time datetime="{d}">{d.replace("-", ".")}</time>　／　書いた人：shinpoyo</p>'
        body = body.replace("<!-- DATE -->", stamp)
        others = [a for a in articles if a["path"] != meta["path"]][:3]
        more = share_links(meta) + "\n"
        if others:
            more += "<h2>ほかの記事</h2>\n" + article_list(others)
        body = body.replace("<!-- MORE -->", more)
        body = insert_before_nth_h2(body, 3, AD_SLOT)
    if meta.get("game_url"):
        body = game_first(body, meta)
        line = '<p class="muted small byline">作った人：<a href="/about/">shinpoyo</a>'
        if meta.get("updated"):
            u = meta["updated"]
            line += f'　／　ゲームの最終更新：<time datetime="{u}">{u.replace("-", ".")}</time>'
        line += "</p>"
        body = body.replace("</h1>", "</h1>\n  " + line, 1)
        if meta.get("ads") != "none":  # 子ども向けの作品などは広告を置かない
            body = insert_before_nth_h2(body, 2, AD_SLOT)
        tail = share_links(meta, "この作品をシェア") + "\n" + other_works(meta, works) + "\n"
        last_ad = body.rfind('<aside class="ad"')
        at = last_ad if last_ad >= 0 else body.rfind("</main>")
        body = body[:at] + tail + "  " + body[at:]
    return body


EMBED_RE = re.compile(
    r'\n[ \t]*<p class="small muted">下のゲームを、このページでそのまま遊べます。</p>'
    r'|(\n[ \t]*<div class="game-embed">.*?</div>\n[ \t]*<p class="game-embed-links">.*?</p>(?:\n[ \t]*<noscript>.*?</noscript>)?)',
    re.S,
)


def game_first(body, meta):
    """埋め込みのある作品ページは、ゲームをページの一番上（パンくずより上）に置き、説明はその下に続ける。
    iframe はすぐには読み込まず、作品の画像に「ここを押して遊ぶ」を重ねた表紙を出す（押したら読み込む）"""
    block = []

    def take(m):
        if m.group(1):
            block.append(m.group(1).strip("\n"))
        return ""

    body = EMBED_RE.sub(take, body)
    if not block:
        return body
    embed = block[0]
    m = re.search(r'<iframe src="([^"]+)" title="([^"]+)"', embed)
    game_url, title = m.group(1), m.group(2)
    name = html.escape(crumb_name(meta))
    image = "/" + meta.get("image", "assets/img/ogp.jpg")
    cover = (
        f'<a class="game-cover" href="{game_url}" style="--cover:url({image})" aria-label="{name}を遊ぶ">'
        f'<img src="{image}" alt="" width="1280" height="720">'
        f'<span class="play" aria-hidden="true"></span><span class="label">ここを押して遊ぶ</span></a>'
    )
    embed = embed.replace(f'<iframe src="{game_url}"', f'{cover}\n    <iframe data-src="{game_url}"', 1)
    embed = embed.replace(' loading="lazy"', "", 1).replace('<div class="game-embed">', '<div class="game-embed game-first">', 1)
    script = '\n  <script src="/assets/game-embed.js" defer></script>'
    return re.sub(r"(<main[^>]*>\n)", lambda mm: mm.group(1) + "  " + embed + script + "\n", body, count=1)


REDIRECT = """<!doctype html>
<html lang="ja">
<head>
<meta charset="utf-8">
<title>{title}</title>
<link rel="canonical" href="{canonical}">
<meta http-equiv="refresh" content="0; url={url}">
</head>
<body>
<p>このページは移動しました。<a href="{url}">{title}</a></p>
</body>
</html>
"""


def render(meta, body, titles, works=()):
    path = meta.get("path", "")
    title = meta["title"] if not path else f"{meta['title']} | shinpoyo"
    nav = "\n".join(
        f'    <a href="{href}"' + (' aria-current="page"' if key == meta.get("nav") else "") + f">{label}</a>"
        for key, href, label in NAV
    )
    head = HEAD.format(
        title=html.escape(title),
        description=html.escape(meta["description"], quote=True),
        url=SITE + path,
        image=SITE + meta.get("image", "assets/img/ogp.jpg"),
        og_type="website" if not path else "article",
        nav=nav,
        jsonld=jsonld(meta, titles),
    )
    return head + body.strip() + "\n" + FOOT.replace("{plays_script}", plays_script(works))


def main():
    lastmod = {}
    pages = [(src, *parse(src)) for src in sorted((ROOT / "_src").glob("*.html"))]
    for src, meta, _ in [p for p in pages if p[1].get("redirect")]:
        out = ROOT / meta["path"] / "index.html"
        out.parent.mkdir(parents=True, exist_ok=True)
        out.write_text(REDIRECT.format(url=SITE + meta["redirect"], canonical=SITE + meta["redirect"].split("#")[0], title=html.escape(meta["title"])), encoding="utf-8")
        print("wrote", out.relative_to(ROOT), "(redirect)")
    pages = [p for p in pages if not p[1].get("redirect")]
    for src, meta, _ in pages:
        meta["modified"] = git_date(src)
    titles = {m.get("path", ""): crumb_name(m) for _, m, _ in pages}
    articles = sorted((m for _, m, _ in pages if m.get("date")), key=lambda m: (m["date"], m["path"]), reverse=True)
    works = [m for _, m, _ in pages if m.get("game_url")]
    apply_settings(works, pages)
    for src, meta, body in pages:
        body = expand(body, meta, articles, works)
        out = ROOT / meta.get("path", "") / "index.html"
        out.parent.mkdir(parents=True, exist_ok=True)
        out.write_text(render(meta, body, titles, works), encoding="utf-8")
        lastmod[SITE + meta.get("path", "")] = max(meta["modified"], meta.get("date", ""))
        print("wrote", out.relative_to(ROOT))
    for p in load_blog():
        if p["url"].startswith(SITE):
            lastmod[p["url"]] = max(lastmod.get(p["url"], ""), p["date"])
    if load_blog():
        lastmod.setdefault(SITE + "blog/", max(p["date"] for p in load_blog()))
    sitemap = ['<?xml version="1.0" encoding="UTF-8"?>', '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">']
    for u in sorted(lastmod):
        sitemap.append(f"  <url><loc>{u}</loc><lastmod>{lastmod[u]}</lastmod></url>")
    # ゲーム本体の URL は載せない。本文がほぼ空の画面なので、検索の入口はゲームを埋め込んだ紹介ページにする（2026-11-27）
    sitemap.append("</urlset>")
    (ROOT / "sitemap.xml").write_text("\n".join(sitemap) + "\n", encoding="utf-8")
    print("wrote sitemap.xml")
    write_feed(articles)
    write_works_json()


def write_works_json():
    """作品の一覧。自分用の「遊ばれた回数」のページ（api.shinpoyo.com/admin/plays）が作品名と画像を出すために読む。
    サイトに出している情報だけを入れる（回数は入れない）"""
    works = [
        {
            "id": w["id"],
            "name": w["name"],
            "show": w.get("show", True),
            "page": f'{SITE}works/{w["id"]}/',
            "play": SITE + w["play_url"].lstrip("/"),
            "image": SITE + w["image"],
        }
        for w in load_settings()["works"]
    ]
    (ROOT / "works.json").write_text(json.dumps(works, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    print("wrote works.json")


def write_feed(articles):
    """記事の Atom フィード（新しい順に 20 件）"""
    def esc(t):
        return html.escape(t, quote=True)
    updated = max(max(a["date"], a["modified"]) for a in articles)
    entries = []
    for a in articles[:20]:
        url = SITE + a["path"]
        entries.append(
            "  <entry>\n"
            f"    <title>{esc(a['title'])}</title>\n"
            f'    <link href="{url}"/>\n'
            f"    <id>{url}</id>\n"
            f"    <published>{a['date']}T00:00:00+09:00</published>\n"
            f"    <updated>{max(a['date'], a['modified'])}T00:00:00+09:00</updated>\n"
            f"    <summary>{esc(a.get('summary', a['description']))}</summary>\n"
            "  </entry>"
        )
    feed = (
        '<?xml version="1.0" encoding="utf-8"?>\n'
        '<feed xmlns="http://www.w3.org/2005/Atom">\n'
        "  <title>shinpoyo の記事</title>\n"
        f'  <link href="{SITE}articles/"/>\n'
        f'  <link rel="self" href="{SITE}feed.xml"/>\n'
        f"  <id>{SITE}</id>\n"
        f"  <updated>{updated}T00:00:00+09:00</updated>\n"
        "  <author><name>shinpoyo</name></author>\n"
        + "\n".join(entries) + "\n</feed>\n"
    )
    (ROOT / "feed.xml").write_text(feed, encoding="utf-8")
    print("wrote feed.xml")


if __name__ == "__main__":
    main()
