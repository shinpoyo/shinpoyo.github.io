// 出会い（カード選択）画面：右で LIKE、左で NOPE、上で SUPER LIKE。タップは詳細を見るだけ

import { RULES, TAGS, ALL_TAGS } from '../rules.js';
import { CARD_MAP } from '../cards.js';
import { current, decide, undo as undoDraft, canSuper, remaining, finish } from '../draft.js';
import { tagsOf, avgCost } from '../deck.js';
import { bigCard, cardBack, thumbCard } from '../ui/cardview.js';
import { showCardDetail } from '../ui/detail.js';
import { ICON } from '../ui/icons.js';
import { anim, wait, toast, openSheet, confirmBox, el, burst, motion, esc, pressable } from '../ui/dom.js';
import { sfx } from '../audio.js';

const STAMPS = `<div class="stamp like" aria-hidden="true">LIKE</div>
<div class="stamp nope" aria-hidden="true">NOPE</div>
<div class="stamp super" aria-hidden="true">SUPER<br>LIKE</div>`;

export default function draftScreen(root, { run }, app) {
  const d = run.draft;
  const bonus = run.phase === 'bonus';
  let busy = false;
  let alive = true;

  root.innerHTML = `
    <header class="dr-top">
      <button class="icon-btn" type="button" data-act="menu" aria-label="メニュー">${ICON.menu}</button>
      <div class="dr-meter">
        <div class="m"><span>${bonus ? 'ボーナス' : '出会い'}</span><b data-v="seen"></b></div>
        <div class="m"><span>獲得</span><b data-v="got"></b></div>
        <div class="m sup"><span>SUPER</span><b data-v="stars"></b></div>
      </div>
      <button class="icon-btn" type="button" data-act="list" aria-label="獲得したカード">${ICON.grid}<i class="badge" data-v="cnt"></i></button>
    </header>
    <div class="dr-info" data-v="info"></div>
    <div class="dr-stage">
      <div class="stack"></div>
      <div class="dr-hint" data-v="hint"></div>
    </div>
    <footer class="dr-btns">
      <button class="rb undo" type="button" data-act="undo" aria-label="ひとつもどす">${ICON.undo}<i data-v="undos"></i></button>
      <button class="rb nope" type="button" data-act="nope" aria-label="NOPE：見送る">${ICON.x}<span>NOPE</span></button>
      <button class="rb super" type="button" data-act="super" aria-label="SUPER LIKE：強化して獲得">${ICON.star}<span>SUPER</span></button>
      <button class="rb like" type="button" data-act="like" aria-label="LIKE：獲得する">${ICON.heart}<span>LIKE</span></button>
      <button class="rb info" type="button" data-act="info" aria-label="カードの詳細">${ICON.info}</button>
    </footer>`;

  const stack = root.querySelector('.stack');
  const V = (k) => root.querySelector(`[data-v="${k}"]`);

  // ------------------------------------------------------------ 表示

  function updateMeters() {
    const idx = Math.min(d.index + 1, d.size);
    V('seen').innerHTML = `${idx}<small>/${d.size}</small>`;
    V('got').innerHTML = `${d.picks.length}<small>/${d.maxPicks}</small>`;
    V('stars').innerHTML = Array.from({ length: d.supersMax }, (_, i) => `<i class="${i < d.supers ? 'on' : ''}">${ICON.star}</i>`).join('');
    V('cnt').textContent = d.picks.length || '';
    V('undos').textContent = d.undos;
    root.querySelector('[data-act="undo"]').disabled = d.undos <= 0 || !d.log.length;
    root.querySelector('[data-act="super"]').classList.toggle('empty', !canSuper(d));
    const pool = bonus ? [...(run.pool || []), ...d.picks] : d.picks;
    const tags = tagsOf(pool);
    const left = remaining(d);
    let warn = '';
    if (!bonus && d.picks.length + left < RULES.deckSize) {
      warn = `<p class="warn">このままだと ${RULES.deckSize} 枚に届きません（足りない分は「新人タロウ」が入ります）</p>`;
    }
    V('info').innerHTML = `<div class="tags">
        ${ALL_TAGS.map((t) => `<span class="tchip${tags[t] >= 2 && t !== 'event' ? ' hot' : ''}" style="--tc:${TAGS[t].color}" title="${TAGS[t].name}">${TAGS[t].emoji}<b>${tags[t]}</b></span>`).join('')}
        <span class="tchip avg">平均<b>${pool.length ? avgCost(pool).toFixed(1) : '-'}</b></span>
      </div>${warn}`;
  }

  function makeTop(entry) {
    const w = el(`<div class="swipe top" data-k="${esc(entry.k)}">${bigCard(entry.id, false, { superHint: true })}</div>`);
    w.querySelector('.card').insertAdjacentHTML('beforeend', STAMPS);
    bindSwipe(w);
    return w;
  }

  function makeUnder() {
    return el(`<div class="swipe under">${cardBack()}</div>`);
  }

  function ensureUnder() {
    if (stack.querySelector('.swipe.under')) return;
    if (remaining(d) > 1) stack.prepend(makeUnder());
  }

  function markSeen(entry) {
    if (d.index >= (run.seenUpTo || 0)) {
      app.s.dex.seen[entry.id] = (app.s.dex.seen[entry.id] || 0) + 1;
      run.seenUpTo = d.index + 1;
      app.save();
    }
  }

  /** 次のカードをめくる */
  async function reveal(first = false) {
    const entry = current(d);
    if (!entry) return;
    markSeen(entry);
    const under = stack.querySelector('.swipe.under');
    const top = makeTop(entry);
    const card = CARD_MAP[entry.id];
    if (under && !first) {
      await anim(under, [
        { transform: 'translateY(12px) scale(.95) rotateY(0deg)' },
        { transform: 'translateY(0) scale(1) rotateY(90deg)' },
      ], { duration: 170, easing: 'ease-in', fill: 'forwards' });
      under.remove();
    } else if (under) {
      under.remove();
    }
    stack.append(top);
    ensureUnder();
    sfx('flip');
    const rare = card.rarity === 'SR' || card.rarity === 'SSR';
    if (rare) {
      top.classList.add(`glow-${card.rarity}`);
    }
    await anim(top, [{ transform: 'rotateY(-90deg)' }, { transform: 'rotateY(0deg)' }], { duration: 200, easing: 'ease-out' });
    if (rare && alive) {
      sfx('rare');
      const r = top.getBoundingClientRect();
      const h = root.getBoundingClientRect();
      burst(root, r.left - h.left + r.width / 2, r.top - h.top + r.height * 0.3, {
        n: card.rarity === 'SSR' ? 18 : 10, cls: card.rarity === 'SSR' ? 'spark' : 'spark white', spread: r.width * 0.6,
      });
    }
  }

  // ------------------------------------------------------------ スワイプ

  function setDrag(w, dx, dy) {
    const width = w.offsetWidth || 300;
    w.style.transform = `translate(${dx}px, ${dy}px) rotate(${dx * 0.06}deg)`;
    const like = Math.max(0, Math.min(1, dx / (width * 0.3)));
    const nope = Math.max(0, Math.min(1, -dx / (width * 0.3)));
    const sup = -dy > Math.abs(dx) ? Math.max(0, Math.min(1, -dy / (width * 0.34))) : 0;
    const st = (c) => w.querySelector(`.stamp.${c}`);
    st('like').style.opacity = sup ? 0 : like;
    st('nope').style.opacity = sup ? 0 : nope;
    st('super').style.opacity = canSuper(d) ? sup : sup * 0.35;
    root.querySelector('.rb.like').style.transform = `scale(${1 + like * 0.18 * (sup ? 0 : 1)})`;
    root.querySelector('.rb.nope').style.transform = `scale(${1 + nope * 0.18 * (sup ? 0 : 1)})`;
    root.querySelector('.rb.super').style.transform = `scale(${1 + sup * 0.2})`;
  }

  function clearDrag(w) {
    for (const s of w.querySelectorAll('.stamp')) s.style.opacity = '';
    for (const b of root.querySelectorAll('.rb')) b.style.transform = '';
  }

  async function springBack(w) {
    const from = w.style.transform || 'none';
    w.style.transform = '';
    clearDrag(w);
    await anim(w, [{ transform: from }, { transform: 'none' }], { duration: 260, easing: 'cubic-bezier(.3,1.4,.5,1)', raw: true });
  }

  function bindSwipe(w) {
    let pid = null;
    let sx = 0;
    let sy = 0;
    let t0 = 0;
    let dx = 0;
    let dy = 0;
    let samples = [];
    w.addEventListener('pointerdown', (e) => {
      if (busy || pid !== null || (e.pointerType === 'mouse' && e.button !== 0)) return;
      pid = e.pointerId;
      try {
        w.setPointerCapture(pid);
      } catch {
        // 何もしない
      }
      sx = e.clientX;
      sy = e.clientY;
      t0 = performance.now();
      dx = 0;
      dy = 0;
      samples = [{ x: sx, y: sy, t: t0 }];
      w.classList.add('drag');
    });
    w.addEventListener('pointermove', (e) => {
      if (e.pointerId !== pid) return;
      dx = e.clientX - sx;
      dy = e.clientY - sy;
      samples.push({ x: e.clientX, y: e.clientY, t: performance.now() });
      if (samples.length > 6) samples.shift();
      setDrag(w, dx, dy);
    });
    const end = (e, cancel = false) => {
      if (e.pointerId !== pid) return;
      pid = null;
      w.classList.remove('drag');
      const dt = performance.now() - t0;
      const dist = Math.hypot(dx, dy);
      if (cancel) {
        springBack(w);
        return;
      }
      if (dist < 9 && dt < 600) {
        w.style.transform = '';
        clearDrag(w);
        openDetail();
        return;
      }
      const a = samples[0];
      const b = samples[samples.length - 1];
      const span = Math.max(16, b.t - a.t);
      const vx = (b.x - a.x) / span;
      const vy = (b.y - a.y) / span;
      const width = w.offsetWidth || 300;
      let act = null;
      if (-dy > Math.abs(dx) * 1.05 && (-dy > width * 0.34 || (vy < -0.8 && -dy > 40))) act = 'super';
      else if (dx > width * 0.3 || (vx > 0.6 && dx > 36)) act = 'like';
      else if (dx < -width * 0.3 || (vx < -0.6 && dx < -36)) act = 'nope';
      if (act === 'super' && !canSuper(d)) {
        sfx('error');
        toast('SUPER LIKE はもう使えません');
        springBack(w);
        return;
      }
      if (act) commit(act, { dx, dy });
      else springBack(w);
    };
    w.addEventListener('pointerup', (e) => end(e));
    w.addEventListener('pointercancel', (e) => end(e, true));
    w.addEventListener('lostpointercapture', (e) => {
      if (e.pointerId === pid) end(e, true);
    });
  }

  // ------------------------------------------------------------ 決める

  async function superFx(top, entry) {
    const old = top.querySelector('.card');
    const neu = el(bigCard(entry.id, true, { superHint: false }));
    neu.insertAdjacentHTML('beforeend', STAMPS);
    neu.querySelector('.stamp.super').style.opacity = 1;
    top.replaceChild(neu, old);
    const flash = el('<div class="flash"></div>');
    top.append(flash);
    const r = top.getBoundingClientRect();
    const h = root.getBoundingClientRect();
    burst(root, r.left - h.left + r.width / 2, r.top - h.top + r.height / 2, { n: 22, spread: r.width * 0.75, life: 900 });
    anim(flash, [{ opacity: 0.95 }, { opacity: 0 }], { duration: 520, fill: 'forwards', raw: true });
    const base = top.style.transform || 'none';
    await anim(top, [
      { transform: base },
      { transform: `${base === 'none' ? '' : base} scale(1.07)`, offset: 0.4 },
      { transform: base },
    ], { duration: 560, easing: 'ease-out' });
    await wait(motion.reduce ? 80 : 260);
  }

  async function commit(act, from = { dx: 0, dy: 0 }) {
    if (busy || !alive) return;
    if (d.done) return;
    if (act === 'super' && !canSuper(d)) {
      sfx('error');
      toast('SUPER LIKE はもう使えません');
      return;
    }
    const top = stack.querySelector('.swipe.top');
    const entry = current(d);
    if (!top || !entry) return;
    busy = true;
    const res = decide(d, act);
    if (!res) {
      busy = false;
      return;
    }
    if (act !== 'nope') {
      app.s.dex.got[entry.id] = 1;
      if (act === 'super') app.s.dex.sup[entry.id] = 1;
    }
    app.save();
    sfx(act);
    clearDrag(top);
    if (act === 'super') await superFx(top, entry);
    const W = window.innerWidth;
    const H = window.innerHeight;
    const tx = act === 'like' ? 1 : act === 'nope' ? -1 : 0;
    const start = top.style.transform || 'none';
    const endT = act === 'super'
      ? `translate(${from.dx * 0.3}px, ${-H * 1.05}px) rotate(${from.dx * 0.02}deg)`
      : `translate(${tx * W * 1.15}px, ${from.dy * 1.2 + 30}px) rotate(${tx * 32}deg)`;
    if (act !== 'super') {
      const st = top.querySelector(`.stamp.${act}`);
      if (st) st.style.opacity = 1;
    }
    await anim(top, [{ transform: start }, { transform: endT }], { duration: act === 'super' ? 380 : 300, easing: 'cubic-bezier(.4,.1,.8,.5)', fill: 'forwards' });
    top.remove();
    updateMeters();
    if (!alive) return;
    if (d.done) {
      await done();
      return;
    }
    await reveal();
    busy = false;
  }

  async function doUndo() {
    if (busy) return;
    if (d.undos <= 0 || !d.log.length) {
      sfx('error');
      toast(d.undos <= 0 ? 'もどせる回数がもうありません' : 'まだもどせるカードがありません');
      return;
    }
    busy = true;
    const last = undoDraft(d);
    app.save();
    sfx('undo');
    const top = stack.querySelector('.swipe.top');
    if (top) top.remove();
    ensureUnder();
    const entry = current(d);
    const w = makeTop(entry);
    stack.append(w);
    const W = window.innerWidth;
    const H = window.innerHeight;
    const from = last.a === 'like'
      ? `translate(${W * 1.1}px, 20px) rotate(30deg)`
      : last.a === 'nope'
        ? `translate(${-W * 1.1}px, 20px) rotate(-30deg)`
        : `translate(0, ${-H}px)`;
    await anim(w, [{ transform: from }, { transform: 'none' }], { duration: 340, easing: 'cubic-bezier(.2,.8,.3,1)' });
    updateMeters();
    busy = false;
  }

  function openDetail() {
    const entry = current(d);
    if (!entry) return;
    sfx('tap');
    showCardDetail(entry.id, false, { note: 'カードは「スワイプ」か「下のボタン」でえらびます。' });
  }

  async function done() {
    busy = true;
    const picks = d.picks;
    const sups = picks.filter((p) => p.sup);
    const n = picks.length;
    const inner = `<div class="dr-done">
      <h2>${bonus ? 'ボーナス出会い おしまい！' : '出会い おしまい！'}</h2>
      <p class="big-num"><b>${n}</b> 枚 獲得${sups.length ? ` <span class="sp">${ICON.star}${sups.length}</span>` : ''}</p>
      ${n ? `<div class="mini-grid">${picks.slice(-12).map((p) => thumbCard(p.id, p.sup)).join('')}</div>` : '<p>カードを 1 枚も獲得しませんでした。</p>'}
      ${!bonus && n < RULES.deckSize ? `<p class="muted">足りない ${RULES.deckSize - n} 枚は「新人タロウ」が入ります。</p>` : ''}
      <button class="btn primary wide" type="button" data-x2>${ICON.deck}${bonus ? 'デッキを見なおす' : 'デッキを組む'}</button>
    </div>`;
    sfx('unlock');
    const sh = openSheet(inner, { cls: 'done-wrap', dismissable: false, label: '出会い おしまい' });
    sh.el.querySelector('[data-x2]').addEventListener('click', () => sh.close('ok'));
    await sh.closed;
    if (alive) app.draftDone();
  }

  // ------------------------------------------------------------ メニュー・一覧

  function openList() {
    const picks = [...d.picks].reverse();
    const inner = `<h2>マッチしたカード <small>${d.picks.length}/${d.maxPicks}</small></h2>
      ${picks.length ? `<div class="card-grid">${picks.map((p) => thumbCard(p.id, p.sup, { attrs: `data-id="${p.id}" data-sup="${p.sup ? 1 : 0}" role="button" tabindex="0"` })).join('')}</div>`
        : '<p class="muted">まだありません。右にスワイプで LIKE！</p>'}`;
    const sh = openSheet(inner, { cls: 'list-wrap', label: 'マッチしたカード' });
    pressable(sh.el, '.card-grid .card', { tap: (t) => showCardDetail(t.dataset.id, t.dataset.sup === '1') });
  }

  async function openMenu() {
    const canEnd = !bonus && d.picks.length >= 1;
    const inner = `<h2>メニュー</h2>
      <div class="menu-list">
        <button class="btn wide" type="button" data-m="title">${ICON.back}タイトルにもどる<small>あとで「つづきから」再開できます</small></button>
        ${canEnd ? `<button class="btn gold wide" type="button" data-m="end">${ICON.check}ここで終えてデッキを組む<small>${d.picks.length < RULES.deckSize ? `足りない ${RULES.deckSize - d.picks.length} 枚は「新人タロウ」になります` : `いま ${d.picks.length} 枚`}</small></button>` : ''}
        <button class="btn wide" type="button" data-m="help">${ICON.question}あそびかた</button>
        <button class="btn danger wide" type="button" data-m="quit">${ICON.trash}${bonus ? 'ボーナス出会いをとばす' : 'この出会いをやめる'}</button>
      </div>`;
    const sh = openSheet(inner, { cls: 'menu-wrap', label: 'メニュー' });
    sh.el.addEventListener('click', async (e) => {
      const b = e.target.closest('[data-m]');
      if (!b) return;
      const m = b.dataset.m;
      if (m === 'title') {
        await sh.close();
        app.go('title');
      } else if (m === 'end') {
        await sh.close();
        finish(d);
        app.save();
        await done();
      } else if (m === 'help') {
        showHelpQuick();
      } else if (m === 'quit') {
        if (bonus) {
          const ok = await confirmBox('ボーナス出会いをとばしますか？', 'ここまでに獲得したカードはデッキ候補に加わります。');
          if (!ok) return;
          await sh.close();
          finish(d);
          app.save();
          app.draftDone();
          return;
        }
        const ok = await confirmBox('この出会いをやめますか？', '獲得したカードはなくなります。', 'やめる', 'つづける', true);
        if (!ok) return;
        await sh.close();
        app.quitRun();
        app.go('title');
      }
    });
  }

  function showHelpQuick() {
    openSheet(`<h2>出会いのルール</h2>
      <div class="howto">
        <p><b class="c-like">右へスワイプ＝LIKE</b>：プロフィールを獲得します。</p>
        <p><b class="c-nope">左へスワイプ＝NOPE</b>：見送って次の人へ。</p>
        <p><b class="c-super">上へスワイプ＝SUPER LIKE</b>：魅力やコストを<b>強化して</b>獲得（${d.supersMax} 回まで）。特典はカードの下に出ています。</p>
        <p>同じ<b>趣味タグ</b>（☕カフェ・🍸ナイト・🏃アクティブ・✨トレンド・💼ハイスペ）をそろえると、対戦で<b>相性マッチ（+2／+4）</b>が発動しやすくなります！</p>
        <p>出会いは ${d.size} 人、獲得は ${d.maxPicks} 人まで（同名 ${RULES.maxCopies} 枚まで）。あとで ${RULES.deckSize} 枚を選んでデッキにします。</p>
        <p>タップで詳細、まちがえたら ${ICON.undo} で ${d.undos} 回までもどせます。</p>
      </div>
      <button class="btn primary wide" type="button" data-x>わかった</button>`, { label: '出会いのルール' });
  }

  // ------------------------------------------------------------ 操作

  root.addEventListener('click', (e) => {
    const b = e.target.closest('[data-act]');
    if (!b) return;
    const a = b.dataset.act;
    if (a === 'menu') return openMenu();
    if (a === 'list') return openList();
    if (a === 'info') return openDetail();
    if (a === 'undo') return doUndo();
    if (a === 'like' || a === 'nope' || a === 'super') {
      if (busy) return;
      commit(a);
    }
  });

  const onKey = (e) => {
    if (document.querySelector('.sheet-wrap')) return;
    if (e.key === 'ArrowRight') commit('like');
    else if (e.key === 'ArrowLeft') commit('nope');
    else if (e.key === 'ArrowUp') {
      e.preventDefault();
      commit('super');
    } else if (e.key === 'Backspace' || e.key === 'z') doUndo();
    else if (e.key === 'i' || e.key === 'Enter') openDetail();
  };
  document.addEventListener('keydown', onKey);

  // ------------------------------------------------------------ はじめ

  updateMeters();
  if (d.done) {
    done();
  } else {
    ensureUnder();
    reveal(true).then(() => {
      if (!app.s.tips.draft) {
        app.s.tips.draft = true;
        app.save();
        showHelpQuick();
      }
    });
  }

  return {
    unmount() {
      alive = false;
      document.removeEventListener('keydown', onKey);
    },
  };
}
