// 公開されたゲームを、本番の https://shinpoyo.com/<id>/ で確かめる（.github/workflows/check-published.yml から動かす）。
// 1. version.json が、リポジトリの <id>/version.json と同じになるまで待つ（公開が反映されたか）
// 2. スマホ（390px）と PC（1280px）でページを開き、エラーが出ていないか、画面が真っ白でないかを見る
// 結果は GITHUB_STEP_SUMMARY に表で書く。問題があれば終了コード 1（GitHub から失敗のメールが届く）。
//
// 使い方：node _tools/check_published.mjs [id ...]   （id を省くと全部）
// 環境変数：BASE_URL（既定 https://shinpoyo.com）、WAIT_MINUTES（既定 15）、PLAYWRIGHT_MODULE（playwright の場所）
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const BASE = (process.env.BASE_URL || 'https://shinpoyo.com').replace(/\/$/, '');
const WAIT_MS = Number(process.env.WAIT_MINUTES || 15) * 60_000;

// 公開しているゲーム＝直下で version.json を持つフォルダ（_games にあるものも、ゲームのリポジトリから届いたものも）
const all = fs.readdirSync(ROOT, { withFileTypes: true })
  .filter((d) => d.isDirectory() && !d.name.startsWith('_') && !d.name.startsWith('.')
    && fs.existsSync(path.join(ROOT, d.name, 'version.json')))
  .map((d) => d.name);
const ids = process.argv.slice(2).length ? process.argv.slice(2) : all;

const expected = Object.fromEntries(ids.map((id) => {
  const p = path.join(ROOT, id, 'version.json');
  return [id, fs.existsSync(p) ? JSON.parse(fs.readFileSync(p, 'utf8')).version : null];
}));

async function liveVersion(id) {
  try {
    const r = await fetch(`${BASE}/${id}/version.json?t=${Date.now()}`, { cache: 'no-store' });
    return r.ok ? (await r.json()).version : `HTTP ${r.status}`;
  } catch (e) {
    return `つながらない（${e.message}）`;
  }
}

// 1. 公開の反映を待つ
const live = {};
const until = Date.now() + WAIT_MS;
for (;;) {
  for (const id of ids) live[id] = await liveVersion(id);
  const waiting = ids.filter((id) => expected[id] && live[id] !== expected[id]);
  if (!waiting.length || Date.now() > until) break;
  console.log(`まだ反映されていない：${waiting.join(', ')}（30秒後にもう一度）`);
  await new Promise((r) => setTimeout(r, 30_000));
}

// 2. 画面を開いて確かめる
const { chromium } = await import(process.env.PLAYWRIGHT_MODULE || 'playwright');
const browser = await chromium.launch();
const IGNORE = /googlesyndication|google-analytics|googletagmanager|fonts\.g(oogleapis|static)/;
const rows = [];
let bad = false;
for (const id of ids) {
  const verOk = !expected[id] || live[id] === expected[id];
  for (const width of [390, 1280]) {
    const mobile = width < 500;
    const ctx = await browser.newContext({ viewport: { width, height: mobile ? 844 : 800 }, isMobile: mobile, hasTouch: mobile });
    const page = await ctx.newPage();
    const errors = [];
    page.on('pageerror', (e) => errors.push(String(e).slice(0, 150)));
    page.on('console', (m) => { if (m.type() === 'error' && !IGNORE.test(m.text())) errors.push(m.text().slice(0, 150)); });
    page.on('requestfailed', (r) => { if (!IGNORE.test(r.url())) errors.push(`読み込めない：${r.url()}`); });
    let status = '';
    let blank = false;
    try {
      const res = await page.goto(`${BASE}/${id}/`, { waitUntil: 'load', timeout: 30_000 });
      status = String(res?.status() ?? '');
      await page.waitForTimeout(2500);
      blank = await page.evaluate(() => (document.body?.innerText || '').trim().length === 0 && !document.querySelector('canvas,svg,img'));
    } catch (e) {
      errors.push(String(e).slice(0, 150));
    }
    const ok = verOk && status === '200' && !blank && errors.length === 0;
    if (!ok) bad = true;
    rows.push(`| ${id} | ${width}px | ${verOk ? '反映済み' : `まだ（公開 ${live[id]} / 期待 ${expected[id]}）`} | ${status} | ${blank ? '真っ白' : 'ある'} | ${errors.length ? errors.join('<br>') : 'なし'} | ${ok ? '✅' : '❌'} |`);
    await ctx.close();
  }
}
await browser.close();

const table = ['| ゲーム | 幅 | 公開の反映 | 応答 | 画面 | エラー | 結果 |', '|---|---|---|---|---|---|---|', ...rows].join('\n');
console.log(table);
if (process.env.GITHUB_STEP_SUMMARY) fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, `## 公開後の確認\n\n${table}\n`);
process.exit(bad ? 1 : 0);
