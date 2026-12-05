// shinpoyo.com の管理ページ。_data/site.json を GitHub API で読み書きする。
// サーバーはなく、トークンは本人のブラウザから api.github.com にだけ送る。
// 項目の意味は docs/site-settings.md、ページへの反映は _tools/build.py（main への push で Actions が走る）。
"use strict";

const REPO = "shinpoyo/shinpoyo.github.io";
const BRANCH = "main";
const FILE = "_data/site.json";
const API = `https://api.github.com/repos/${REPO}`;
const TOKEN_KEY = "shinpoyo-admin-token";
const FORBIDDEN = ["brainfit", "smartbrain"]; // 載せない作品（build.py と同じ）
const STATUSES = ["", "ベータ版", "体験版", "プロトタイプ版"];

let data = null;      // 編集中の設定
let original = "";    // 読み込んだときの JSON（変更の有無を見る）
let sha = null;       // GitHub 上のファイルの版（上書き事故を防ぐ）
let pages = [];       // works/ にある紹介ページの ID
const open = new Set(); // 開いている作品カード

const $ = (s, el = document) => el.querySelector(s);
const today = () => new Date(Date.now() + 9 * 3600e3).toISOString().slice(0, 10); // 日本時間の今日

function el(tag, attrs = {}, ...kids) {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (k === "on") for (const [ev, fn] of Object.entries(v)) e.addEventListener(ev, fn);
    else if (k === "class") e.className = v;
    else if (v === true) e.setAttribute(k, "");
    else if (v !== false && v != null) e.setAttribute(k, v);
  }
  for (const kid of kids.flat()) if (kid != null) e.append(kid);
  return e;
}

function status(text, kind = "") {
  const s = $("#status");
  s.textContent = text;
  s.className = "status " + kind;
}

// ---- トークン ----
function token() { return $("#token").value.trim(); }
function loadToken() {
  const t = localStorage.getItem(TOKEN_KEY) || sessionStorage.getItem(TOKEN_KEY) || "";
  $("#token").value = t;
  $("#remember").checked = !!localStorage.getItem(TOKEN_KEY);
}
function keepToken() {
  const t = token();
  localStorage.removeItem(TOKEN_KEY);
  sessionStorage.removeItem(TOKEN_KEY);
  if (t) ($("#remember").checked ? localStorage : sessionStorage).setItem(TOKEN_KEY, t);
}

// ---- GitHub API ----
async function gh(path, opts = {}) {
  const headers = { Accept: "application/vnd.github+json", "X-GitHub-Api-Version": "2022-11-28" };
  if (token()) headers.Authorization = "Bearer " + token();
  if (opts.body) headers["Content-Type"] = "application/json";
  const res = await fetch(API + path, { ...opts, headers, cache: "no-store" });
  const body = await res.json().catch(() => ({}));
  if (!res.ok) {
    const err = new Error(body.message || res.statusText);
    err.status = res.status;
    throw err;
  }
  return body;
}

const b64decode = (b64) => new TextDecoder().decode(Uint8Array.from(atob(b64.replace(/\s/g, "")), (c) => c.charCodeAt(0)));
function b64encode(text) {
  const bytes = new TextEncoder().encode(text);
  let bin = "";
  for (let i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  return btoa(bin);
}
const toJSON = (d) => JSON.stringify(d, null, 2) + "\n";

async function load() {
  status("読み込んでいます…");
  try {
    const [file, dir] = await Promise.all([
      gh(`/contents/${FILE}?ref=${BRANCH}`),
      gh(`/contents/works?ref=${BRANCH}`),
    ]);
    sha = file.sha;
    original = b64decode(file.content);
    data = JSON.parse(original);
    original = toJSON(data);
    pages = dir.filter((f) => f.type === "dir").map((f) => f.name).sort();
    render();
    status(`読み込みました（${token() ? "GitHub につながっています" : "保存するには GitHub につないでください"}）`, "ok");
  } catch (e) {
    status(e.status === 401 ? "トークンが正しくないか、期限が切れています" :
      e.status === 403 ? "GitHub の読み込み回数の上限です。しばらく待つか、トークンを入れてください" :
      "読み込めませんでした：" + e.message, "bad");
    if (e.status === 401 || e.status === 403) $("#connect").open = true;
  }
}

async function save() {
  const errors = validate();
  if (errors.length) {
    status(`直すところが ${errors.length} 件あります（赤い枠）`, "bad");
    render();
    return;
  }
  if (!token()) {
    $("#connect").open = true;
    status("保存するには GitHub のトークンを入れてください", "bad");
    $("#token").focus();
    return;
  }
  if (!confirm("いまの内容でサイトに反映します。よろしいですか？")) return;
  $("#saveBtn").disabled = true;
  status("保存しています…");
  try {
    const text = toJSON(data);
    const res = await gh(`/contents/${FILE}`, {
      method: "PUT",
      body: JSON.stringify({ message: "サイトの設定を変える（管理ページから）", content: b64encode(text), sha, branch: BRANCH }),
    });
    sha = res.content.sha;
    original = text;
    keepToken();
    status("保存しました。1〜3 分でサイトに出ます（GitHub の Actions で作り直し中）", "ok");
    showDone(res.commit.html_url);
  } catch (e) {
    status(e.status === 409 ? "ほかで先に変更されています。「変更を取り消す」で読み込み直してから、もう一度直してください" :
      e.status === 401 ? "トークンが正しくないか、期限が切れています" :
      e.status === 403 || e.status === 404 ? "このトークンでは書き込めません（Contents の Read and write と、リポジトリの選択を確かめてください）" :
      "保存できませんでした：" + e.message, "bad");
  } finally {
    $("#saveBtn").disabled = false;
    updateDirty();
  }
}

function showDone(commitUrl) {
  const s = $("#status");
  s.append(" ", el("a", { href: `https://github.com/${REPO}/actions`, target: "_blank", rel: "noopener" }, "進み具合"),
    " ・ ", el("a", { href: commitUrl, target: "_blank", rel: "noopener" }, "変更の記録"));
}

// ---- 検査（build.py の check_settings と同じ考え。画像の有無はビルドで見る） ----
function workErrors(w, i) {
  const errs = [];
  const need = { id: "ID", name: "名前", catch: "一言の紹介", description: "トップの紹介文", image: "画像", play_url: "遊ぶ URL", category: "ジャンル" };
  for (const [k, label] of Object.entries(need)) if (!String(w[k] ?? "").trim()) errs.push(`${label}が空です`);
  if (data.works.findIndex((x) => x.id === w.id) !== i) errs.push("ID がほかの作品と重なっています");
  if (w.id && pages.length && !pages.includes(w.id)) errs.push(`紹介ページ /works/${w.id}/ がありません`);
  if (w.category && !data.categories.some((c) => c.id === w.category)) errs.push("ジャンルがありません");
  if (w.play_url && !w.play_url.startsWith("/")) errs.push("遊ぶ URL は / から始めます（例：/keshikasu/）");
  if (w.new_until && !/^\d{4}-\d{2}-\d{2}$/.test(w.new_until)) errs.push("新作の期限は日付で入れます");
  if (FORBIDDEN.some((f) => JSON.stringify(w).toLowerCase().includes(f))) errs.push("この作品は載せない決まりです");
  return errs;
}
function validate() {
  const errs = [];
  data.works.forEach((w, i) => workErrors(w, i).forEach((e) => errs.push(`${w.name || w.id}: ${e}`)));
  data.news.forEach((n, i) => {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(n.date || "")) errs.push(`お知らせ ${i + 1}: 日付`);
    if (!(n.html || "").trim()) errs.push(`お知らせ ${i + 1}: 本文が空です`);
  });
  const ids = data.categories.map((c) => c.id);
  if (new Set(ids).size !== ids.length || ids.some((id) => !id)) errs.push("ジャンルの ID が空か重なっています");
  if (!["plays", "manual"].includes(data.sort)) errs.push("並び方");
  return errs;
}

function updateDirty() {
  const changed = data && toJSON(data) !== original;
  $("#dirty").textContent = changed ? "● まだ反映していない変更があります" : "変更はありません";
  $("#saveBtn").disabled = !changed;
  $("#resetBtn").disabled = !changed;
}
function changed() { updateDirty(); }

// ---- 画面 ----
function move(list, i, d) {
  const j = i + d;
  if (j < 0 || j >= list.length) return;
  [list[i], list[j]] = [list[j], list[i]];
  render();
}

function field(label, value, onInput, opts = {}) {
  const { type = "text", rows, hint, wide, options, list } = opts;
  let input;
  if (options) {
    input = el("select", { on: { change: (e) => onInput(e.target.value) } },
      options.map(([v, t]) => el("option", { value: v, selected: v === value }, t)));
  } else if (rows) {
    input = el("textarea", { rows, on: { input: (e) => onInput(e.target.value) } });
    input.value = value ?? "";
  } else {
    input = el("input", { type, list, on: { input: (e) => onInput(e.target.value) } });
    input.value = value ?? "";
  }
  return el("label", { class: "col" + (wide ? " wide" : "") }, label, input, hint ? el("span", { class: "hint" }, hint) : null);
}

function renderWorks() {
  const ol = $("#works");
  ol.replaceChildren();
  const t = today();
  data.works.forEach((w, i) => {
    // 入力中に描き直すと文字の入力が途切れるので、見出しの行だけをその場で直す
    const set = (k) => (v) => { w[k] = v; changed(); refreshSummary(); };
    const num = el("span", { class: "hint" }, String(i + 1));
    const img = el("img", { src: w.image ? "/" + w.image : "", alt: "" });
    const name = el("span", { class: "name" });
    const badge = el("span", { class: "badge new" });
    const err = el("p", { class: "err" });
    function refreshSummary() {
      const e = workErrors(w, i);
      const n = w.new_until && w.new_until >= t;
      name.textContent = w.name || "（名前なし）";
      img.src = w.image ? "/" + w.image : "";
      badge.hidden = !n;
      badge.textContent = n ? `新作 〜${w.new_until.slice(5).replace("-", "/")}` : "";
      err.hidden = !e.length;
      err.textContent = e.join(" ／ ");
      d.classList.toggle("invalid", e.length > 0);
    }
    const d = el("details", { class: "item" + (w.show === false ? " hidden-work" : "") + "", open: open.has(w.id) },
      el("summary", {}, num, img, name, badge,
        w.show === false ? el("span", { class: "badge off" }, "非表示") : null,
        el("span", { class: "ctrl" },
          el("button", { type: "button", class: "mini", title: "上へ", "aria-label": `${w.name}を上へ`, on: { click: (e) => { e.preventDefault(); move(data.works, i, -1); } } }, "↑"),
          el("button", { type: "button", class: "mini", title: "下へ", "aria-label": `${w.name}を下へ`, on: { click: (e) => { e.preventDefault(); move(data.works, i, 1); } } }, "↓"))),
      el("div", { class: "fields" },
        el("label", { class: "check wide" },
          el("input", { type: "checkbox", checked: w.show !== false, on: { change: (e) => { w.show = e.target.checked; changed(); renderWorks(); } } }),
          "一覧に出す（外しても紹介ページとゲームは残ります）"),
        field("名前", w.name, set("name")),
        field("状態の札", w.status, set("status"), { options: STATUSES.map((s) => [s, s || "（なし）"]) }),
        field("ジャンル", w.category, set("category"), { options: data.categories.map((c) => [c.id, c.name]) }),
        field("新作の期限", w.new_until, set("new_until"), { type: "date", hint: "この日まで一覧の先頭に「新作」の札つきで出ます。空なら新作扱いしません" }),
        field("一言の紹介", w.catch, set("catch"), { wide: true, hint: "作品一覧のカードと、紹介ページの「ほかの作品」に出ます" }),
        field("トップの紹介文", w.description, set("description"), { rows: 3, wide: true }),
        field("トップの札（, 区切り）", (w.tags || []).join(", "), (v) => { w.tags = v.split(/[,、]/).map((s) => s.trim()).filter(Boolean); changed(); }, { wide: true, hint: "例：放置クリッカー, スマホ・PC, 9言語" }),
        field("画像", w.image, set("image"), { hint: "例：assets/img/keshikasu.jpg（1280×720）" }),
        field("画像の説明（alt）", w.alt, set("alt")),
        field("遊ぶ URL", w.play_url, set("play_url"), { hint: "例：/keshikasu/" }),
        field("「遊ぶ」の文字", w.play_label, set("play_label")),
        field("「遊び方を見る」の文字", w.guide_label, set("guide_label")),
        field("比較表：ジャンル", w.genre, set("genre")),
        field("比較表：おすすめの端末", w.device, set("device")),
        field("比較表：記録の保存", w.save, set("save")),
        el("p", { class: "wide small" },
          el("a", { href: `/works/${w.id}/`, target: "_blank", rel: "noopener" }, "紹介ページを開く"), "　",
          el("button", { type: "button", class: "mini danger", on: { click: () => {
            if (!confirm(`「${w.name}」を設定から消しますか？（紹介ページとゲームは残ります。一覧に出さないだけなら「一覧に出す」を外してください）`)) return;
            data.works.splice(i, 1); render();
          } } }, "設定から消す")),
        err));
    refreshSummary();
    d.addEventListener("toggle", () => (d.open ? open.add(w.id) : open.delete(w.id)));
    ol.append(d);
  });
  const sel = $("#addWork");
  const listed = new Set(data.works.map((w) => w.id));
  const rest = pages.filter((p) => !listed.has(p));
  sel.replaceChildren(...(rest.length ? rest.map((p) => el("option", { value: p }, p)) : [el("option", { value: "" }, "（ありません）")]));
  $("#addWorkBtn").disabled = !rest.length;
}

function renderSite() {
  for (const r of document.querySelectorAll('input[name="sort"]')) r.checked = r.value === data.sort;
  $("#topLead").value = data.top_lead || "";
}

function renderNews() {
  const ol = $("#news");
  ol.replaceChildren();
  data.news.forEach((n, i) => {
    const date = el("input", { type: "date", on: { input: (e) => { n.date = e.target.value; changed(); } } });
    date.value = n.date;
    const text = el("textarea", { rows: 2, "aria-label": "お知らせの本文", on: { input: (e) => { n.html = e.target.value; changed(); } } });
    text.value = n.html;
    ol.append(el("li", {}, date, text, el("span", { class: "ctrl" },
      el("button", { type: "button", class: "mini", "aria-label": "上へ", on: { click: () => { move(data.news, i, -1); } } }, "↑"),
      el("button", { type: "button", class: "mini", "aria-label": "下へ", on: { click: () => { move(data.news, i, 1); } } }, "↓"),
      el("button", { type: "button", class: "mini danger", on: { click: () => { if (confirm("このお知らせを消しますか？")) { data.news.splice(i, 1); render(); } } } }, "消す"))));
  });
}

function renderCats() {
  const ol = $("#cats");
  ol.replaceChildren();
  data.categories.forEach((c, i) => {
    const used = data.works.filter((w) => w.category === c.id).length;
    const inp = (k, label) => {
      const x = el("input", { "aria-label": label, placeholder: label, on: { input: (e) => {
        const old = c[k]; c[k] = e.target.value.trim();
        if (k === "id") data.works.forEach((w) => { if (w.category === old) w.category = c[k]; });
        changed();
      } } });
      x.value = c[k] || "";
      return x;
    };
    ol.append(el("li", {}, inp("id", "ID（英字）"), inp("name", "見出し"), inp("note", "説明"),
      el("span", { class: "ctrl" },
        el("button", { type: "button", class: "mini", "aria-label": "上へ", on: { click: () => move(data.categories, i, -1) } }, "↑"),
        el("button", { type: "button", class: "mini", "aria-label": "下へ", on: { click: () => move(data.categories, i, 1) } }, "↓"),
        el("button", { type: "button", class: "mini danger", disabled: used > 0, title: used ? `${used} 作品が使っています` : "", on: { click: () => { data.categories.splice(i, 1); render(); } } }, "消す"))));
  });
}

function render() {
  renderWorks();
  renderSite();
  renderNews();
  renderCats();
  updateDirty();
}

// ---- 操作 ----
function bind() {
  for (const b of document.querySelectorAll(".tabs button")) {
    b.addEventListener("click", () => {
      for (const x of document.querySelectorAll(".tabs button")) x.setAttribute("aria-selected", x === b);
      for (const s of document.querySelectorAll(".tab")) s.hidden = s.id !== "tab-" + b.dataset.tab;
    });
  }
  for (const r of document.querySelectorAll('input[name="sort"]')) r.addEventListener("change", () => { data.sort = r.value; changed(); });
  $("#topLead").addEventListener("input", (e) => { data.top_lead = e.target.value; changed(); });
  $("#addNews").addEventListener("click", () => { data.news.unshift({ date: today(), html: "" }); render(); $("#news textarea").focus(); });
  $("#addCat").addEventListener("click", () => { data.categories.push({ id: "", name: "", note: "" }); render(); });
  $("#addWorkBtn").addEventListener("click", () => {
    const id = $("#addWork").value;
    if (!id) return;
    data.works.push({ id, name: id, show: true, category: data.categories[0]?.id || "", status: "ベータ版", new_until: "", catch: "", description: "",
      tags: [], image: `assets/img/${id}.jpg`, alt: "", play_url: `/${id}/`, play_label: "遊ぶ", guide_label: "遊び方を見る", genre: "", device: "スマホ・PC", save: "端末のブラウザ内" });
    open.add(id);
    render();
  });
  $("#connectBtn").addEventListener("click", () => { keepToken(); load(); });
  $("#forgetBtn").addEventListener("click", () => { localStorage.removeItem(TOKEN_KEY); sessionStorage.removeItem(TOKEN_KEY); $("#token").value = ""; $("#remember").checked = false; status("覚えたトークンを消しました"); });
  $("#remember").addEventListener("change", keepToken);
  $("#saveBtn").addEventListener("click", save);
  $("#resetBtn").addEventListener("click", () => { if (confirm("反映していない変更を捨てて、GitHub から読み込み直しますか？")) load(); });
  $("#downloadBtn").addEventListener("click", () => {
    const a = el("a", { href: URL.createObjectURL(new Blob([toJSON(data)], { type: "application/json" })), download: "site.json" });
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  });
  $("#importBtn").addEventListener("click", () => $("#importFile").click());
  $("#importFile").addEventListener("change", async (e) => {
    const f = e.target.files[0];
    if (!f) return;
    try {
      const d = JSON.parse(await f.text());
      if (!Array.isArray(d.works) || !Array.isArray(d.news) || !Array.isArray(d.categories)) throw new Error("works・news・categories がありません");
      data = d;
      render();
      status("JSON を読み込みました（まだ反映していません）");
    } catch (err) {
      status("読み込めませんでした：" + err.message, "bad");
    }
    e.target.value = "";
  });
  window.addEventListener("beforeunload", (e) => { if (data && toJSON(data) !== original) e.preventDefault(); });
}

bind();
loadToken();
load();
