// 獲得カード一覧＋デッキ編集。タップで入れる／外す、長押しか ⓘ で詳細

import { RULES, TAGS, ALL_TAGS } from '../rules.js';
import { CARD_MAP, cardStats } from '../cards.js';
import { CPUS } from '../cpus.js';
import { curveOf, tagsOf, avgCost, autoPick, buildDeck, deckName } from '../deck.js';
import { SLOTS } from '../store.js';
import { thumbCard } from '../ui/cardview.js';
import { showCardDetail } from '../ui/detail.js';
import { ICON } from '../ui/icons.js';
import { esc, toast, openSheet, confirmBox, pressable, anim } from '../ui/dom.js';
import { sfx } from '../audio.js';
import { clone } from '../util.js';

const TAG_ORDER = Object.fromEntries(ALL_TAGS.map((t, i) => [t, i]));

function sortPool(pool) {
  return [...pool].sort((a, b) => {
    const A = cardStats(a.id, a.sup);
    const B = cardStats(b.id, b.sup);
    return A.cost - B.cost || (TAG_ORDER[A.tag] ?? 9) - (TAG_ORDER[B.tag] ?? 9) || a.id.localeCompare(b.id) || (b.sup ? 1 : 0) - (a.sup ? 1 : 0);
  });
}

function fmtDate(t) {
  if (!t) return '';
  const d = new Date(t);
  return `${d.getMonth() + 1}/${d.getDate()} ${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
}

export function curveHTML(cards) {
  const c = curveOf(cards);
  const max = Math.max(3, ...c);
  return `<div class="curve" aria-label="コストごとの枚数">${c
    .map((n, i) => `<div class="cv"><b>${n || ''}</b><i style="height:${Math.round((n / max) * 30)}px"></i><span>${i === 4 ? '5+' : i + 1}</span></div>`)
    .join('')}</div>`;
}

export function tagsHTML(cards) {
  const t = tagsOf(cards);
  return `<div class="tags">${ALL_TAGS
    .map((k) => `<span class="tchip${t[k] >= 2 && k !== 'event' ? ' hot' : ''}" style="--tc:${TAGS[k].color}" title="${TAGS[k].name}">${TAGS[k].emoji}<b>${t[k]}</b></span>`)
    .join('')}</div>`;
}

export default function deckScreen(root, { from, mode }, app) {
  const ctx = app.deckCtx(mode);
  if (!ctx) {
    app.go('title');
    return {};
  }
  const challenge = ctx.mode === 'challenge';
  const fresh = new Set(ctx.fresh || []);
  let sel = new Set(ctx.keys.filter((k) => ctx.pool.some((c) => c.k === k)));

  function commitKeys() {
    ctx.holder.keys = ctx.pool.filter((c) => sel.has(c.k)).map((c) => c.k);
    if (!challenge) ctx.holder.name = deckName(ctx.pool, ctx.holder.keys);
    app.save();
  }

  const nextCpu = challenge ? CPUS[ctx.stage] : null;

  root.innerHTML = `
    <header class="hdr">
      <button class="icon-btn" type="button" data-act="back" aria-label="タイトルへ">${ICON.back}</button>
      <h1>デッキ<small data-v="name"></small></h1>
      ${challenge ? '' : `<button class="icon-btn" type="button" data-act="saved" aria-label="保存したデッキ">${ICON.save}</button>`}
    </header>
    ${challenge ? `<div class="dk-stage">連勝チャレンジ <b>${ctx.stage + 1}</b>/${CPUS.length} 戦目 ・ 次の相手：<b>${esc(nextCpu.name)}</b></div>` : ''}
    <div class="dk-sum panel">
      <div class="dk-count"><span>デッキ</span><b data-v="count"></b><small>/${RULES.deckSize}</small></div>
      <div class="dk-graph" data-v="graph"></div>
    </div>
    <div class="dk-tools">
      <p>獲得したカード <b>${ctx.pool.length}</b> 枚。<span class="muted">タップで入れる／外す。長押しで詳細。</span></p>
    </div>
    <div class="scroll"><div class="card-grid pick" data-v="grid"></div></div>
    <p class="dk-warn" data-v="warn"></p>
    <footer class="dk-foot">
      <button class="btn" type="button" data-act="auto">${ICON.swap}おまかせ</button>
      <button class="btn primary" type="button" data-act="go">${challenge ? `${ICON.sword}対戦へ` : `${ICON.sword}相手をえらぶ`}</button>
    </footer>`;

  const V = (k) => root.querySelector(`[data-v="${k}"]`);
  const grid = V('grid');

  function deckCards() {
    return ctx.pool.filter((c) => sel.has(c.k));
  }

  function renderGrid() {
    grid.innerHTML = sortPool(ctx.pool)
      .map((c) => {
        const on = sel.has(c.k);
        return `<div class="pick-cell${on ? ' on' : ''}" data-k="${esc(c.k)}" role="checkbox" aria-checked="${on}" tabindex="0">
          ${thumbCard(c.id, c.sup)}
          <span class="chk">${ICON.check}</span>
          ${fresh.has(c.k) ? '<span class="new">NEW</span>' : ''}
          <button class="ib" type="button" data-info aria-label="${esc(CARD_MAP[c.id].name)}の詳細">${ICON.info}</button>
        </div>`;
      })
      .join('');
  }

  function renderSum() {
    const cards = deckCards();
    const n = cards.length;
    V('count').textContent = n;
    V('count').classList.toggle('short', n < RULES.deckSize);
    V('graph').innerHTML = curveHTML(cards) + tagsHTML(cards) + `<div class="avg">平均コスト <b>${n ? avgCost(cards).toFixed(1) : '-'}</b></div>`;
    V('name').textContent = challenge ? 'チャレンジ用' : ctx.holder.name || '';
    const warn = V('warn');
    if (n < RULES.deckSize) {
      const lack = RULES.deckSize - n;
      const spare = ctx.pool.length - n;
      warn.innerHTML = spare > 0
        ? `あと ${lack} 枚えらべます（えらばないと「新人タロウ」が入ります）`
        : `足りない ${lack} 枚は「新人タロウ」が入ります`;
      warn.hidden = false;
    } else {
      warn.hidden = true;
    }
  }

  function toggle(cell) {
    const k = cell.dataset.k;
    if (sel.has(k)) {
      sel.delete(k);
      sfx('tap');
    } else {
      if (sel.size >= RULES.deckSize) {
        sfx('error');
        toast(`デッキは ${RULES.deckSize} 枚まで。先に外すカードをタップしてね`);
        anim(V('count').parentElement, [{ transform: 'translateX(0)' }, { transform: 'translateX(-6px)' }, { transform: 'translateX(6px)' }, { transform: 'translateX(0)' }], { duration: 240 });
        return;
      }
      sel.add(k);
      sfx('select');
    }
    const on = sel.has(k);
    cell.classList.toggle('on', on);
    cell.setAttribute('aria-checked', on);
    commitKeys();
    renderSum();
  }

  pressable(grid, '.pick-cell', {
    tap: (cell, e) => {
      if (e.target.closest('[data-info]')) {
        const c = ctx.pool.find((x) => x.k === cell.dataset.k);
        if (c) showCardDetail(c.id, c.sup);
        return;
      }
      toggle(cell);
    },
    long: (cell) => {
      const c = ctx.pool.find((x) => x.k === cell.dataset.k);
      if (c) showCardDetail(c.id, c.sup);
    },
  });

  function openSaved() {
    const s = app.s;
    const render = () => `<h2>${ICON.save} 保存したデッキ</h2>
      <p class="muted">いまのデッキを ${SLOTS} つまで保存して、あとでよびだせます。</p>
      <div class="slot-list">${s.saved
        .map((sv, i) => {
          if (!sv) {
            return `<div class="slot-row empty"><div class="si"><b>空き ${i + 1}</b></div>
              <button class="btn gold" type="button" data-save="${i}">ここに保存</button></div>`;
          }
          const cards = buildDeck(sv.pool, sv.keys).filter((c) => !c.filler);
          const top3 = [...cards].sort((a, b) => cardStats(b.id, b.sup).cost - cardStats(a.id, a.sup).cost).slice(0, 3);
          return `<div class="slot-row"><div class="si"><b>${esc(sv.name)}</b><small>${cards.length} 枚 ・ ${fmtDate(sv.at)}</small>
              <div class="mini">${top3.map((c) => thumbCard(c.id, c.sup)).join('')}</div></div>
            <div class="sb">
              <button class="btn blue" type="button" data-load="${i}">よびだす</button>
              <button class="btn" type="button" data-save="${i}">上書き</button>
              <button class="btn plain del" type="button" data-del="${i}" aria-label="消す">${ICON.trash}</button>
            </div></div>`;
        })
        .join('')}</div>`;
    const sh = openSheet(render(), { cls: 'saved-wrap', label: '保存したデッキ' });
    sh.el.addEventListener('click', async (e) => {
      const sv = e.target.closest('[data-save]');
      const ld = e.target.closest('[data-load]');
      const dl = e.target.closest('[data-del]');
      if (sv) {
        const i = +sv.dataset.save;
        if (s.saved[i] && !(await confirmBox('上書きしますか？', `「${esc(s.saved[i].name)}」は消えます。`))) return;
        s.saved[i] = { name: ctx.holder.name || 'デッキ', pool: clone(ctx.pool), keys: [...ctx.holder.keys], at: Date.now() };
        app.save();
        sfx('unlock');
        toast('保存しました');
        sh.body.innerHTML = render();
      } else if (ld) {
        const i = +ld.dataset.load;
        if (!(await confirmBox('よびだしますか？', 'いまのデッキは、このデッキに入れかわります。保存していないなら先に保存してね。', 'よびだす'))) return;
        const d = clone(s.saved[i]);
        s.current = { name: d.name, pool: d.pool, keys: d.keys, fresh: [] };
        app.save();
        await sh.close();
        toast(`「${d.name}」をよびだしました`);
        app.go('deck', { from: 'saved', mode: 'free' });
      } else if (dl) {
        const i = +dl.dataset.del;
        if (!(await confirmBox('消しますか？', `保存した「${esc(s.saved[i].name)}」を消します。`, '消す', 'やめる', true))) return;
        s.saved[i] = null;
        app.save();
        sh.body.innerHTML = render();
      }
    });
  }

  root.addEventListener('click', async (e) => {
    const b = e.target.closest('[data-act]');
    if (!b) return;
    const a = b.dataset.act;
    if (a === 'back') {
      sfx('tap');
      app.go('title');
    } else if (a === 'saved') {
      sfx('tap');
      openSaved();
    } else if (a === 'auto') {
      sel = new Set(autoPick(ctx.pool));
      commitKeys();
      renderGrid();
      renderSum();
      sfx('buff');
      toast('おまかせでデッキを組みました');
    } else if (a === 'go') {
      sfx('tap');
      if (fresh.size) ctx.holder.fresh = [];
      commitKeys();
      if (challenge) {
        app.toBattle(nextCpu, 'challenge');
      } else {
        app.go('select');
      }
    }
  });

  renderGrid();
  renderSum();
  if (from === 'draft' && !app.s.tips.deck) {
    app.s.tips.deck = true;
    app.save();
    openSheet(`<h2>${RULES.deckSize} 枚デッキを組もう</h2>
      <div class="howto">
        <p>獲得したカードから <b>${RULES.deckSize} 枚</b>でコンパクトデッキを作ります。いまは<b>おまかせ</b>でえらんであります。</p>
        <p>カードを<b>タップ</b>すると入れる／外すができます。<b>長押し</b>か ${ICON.info} で詳しい説明。</p>
        <p>同じ<b>趣味タグ（☕/🍸/🏃/✨/💼）</b>を 3〜4 枚そろえると、対戦で「相性マッチ（+2／+4）」が発動しやすくなります！</p>
      </div>
      <button class="btn primary wide" type="button" data-x>わかった</button>`, { label: 'デッキを組もう' });
  }
  return {};
}
