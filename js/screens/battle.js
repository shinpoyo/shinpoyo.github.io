// 対戦画面
// engine が返すイベントを 1 つずつ見て、画面の「見た目の状態（vm）」を動かしながらアニメーションする。
// イベントの束が終わったら、vm を本当の状態から作りなおしてずれをなくす。

import { RULES, KEYWORDS } from '../rules.js';
import { CARD_MAP, cardStats } from '../cards.js';
import { cpuDeck } from '../cpus.js';
import { createBattle, beginTurn, targetsFor, playCard, attackPhase, passTurn, surrender, snap } from '../engine.js';
import { chooseAction } from '../ai.js';
import { shortText } from '../text.js';
import { bigCard, handCard, unitTile, patchUnit } from '../ui/cardview.js';
import { showCardDetail } from '../ui/detail.js';
import { ICON } from '../ui/icons.js';
import { el, esc, anim, wait, dur, openSheet, confirmBox, burst, centerOf, motion } from '../ui/dom.js';
import { sfx } from '../audio.js';
import { cpuFace } from './select.js';

const LANES = [0, 1, 2];

function vmFrom(st) {
  return {
    turn: st.turn,
    active: st.active,
    players: st.players.map((p, i) => ({
      hp: p.hp,
      maxHp: p.maxHp,
      energy: p.energy,
      maxEnergy: p.maxEnergy,
      deckN: p.deck.length,
      handN: p.hand.length,
      hand: i === 0 ? p.hand.map((c) => ({ ...c })) : [],
      lanes: p.lanes.map((u) => (u ? snap(u) : null)),
    })),
  };
}

export default function battleScreen(root, { cpu, deck, mode, stage }, app) {
  const first = Math.random() < 0.5 ? 0 : 1;
  const st = createBattle({ decks: [deck, cpuDeck(cpu)], first, hp: [RULES.heroHp, cpu.hp] });
  let vm = vmFrom(st);
  let phase = 'intro'; // intro | me | cpu | over
  let busy = true;
  let sel = null; // 選んでいる手札の k
  let alive = true;
  let surrendered = false;

  root.innerHTML = `
  <div class="bt">
    <header class="bt-bar op">
      <div class="hero op" data-hero="1">${cpuFace(cpu, 'sm')}<div class="hp"><i>${ICON.heart}</i><b data-hp="1"></b></div></div>
      <div class="bt-pi">
        <div class="pn"><b>${esc(cpu.name)}</b>${mode === 'challenge' ? `<small>${stage + 1}/5戦目</small>` : ''}</div>
        <div class="gems" data-gems="1"></div>
      </div>
      <div class="bt-cnt">
        <span class="cnt" title="手札">${ICON.hand}<b data-handn="1"></b></span>
        <span class="cnt" title="山札">${ICON.deck}<b data-deckn="1"></b></span>
      </div>
      <button class="icon-btn sm" type="button" data-act="menu" aria-label="メニュー">${ICON.menu}</button>
      <p class="say" data-say hidden></p>
    </header>
    <div class="field">
      <div class="lanes op">${LANES.map((l) => `<div class="slot" data-p="1" data-l="${l}"></div>`).join('')}</div>
      <div class="bt-mid">
        <span class="turn" data-turn></span>
        <p class="log" data-log></p>
      </div>
      <div class="lanes me">${LANES.map((l) => `<div class="slot" data-p="0" data-l="${l}"></div>`).join('')}</div>
    </div>
    <div class="bt-bar me">
      <div class="hero me" data-hero="0"><div class="hp"><i>${ICON.heart}</i><b data-hp="0"></b></div></div>
      <div class="bt-pi">
        <div class="gems" data-gems="0"></div>
      </div>
      <div class="bt-cnt"><span class="cnt" title="山札">${ICON.deck}<b data-deckn="0"></b></span></div>
      <button class="btn end" type="button" data-act="end" disabled>ターン<br>終了</button>
    </div>
    <div class="bt-sel" data-sel hidden></div>
    <div class="hand" data-hand></div>
    <div class="fxl" data-fx></div>
  </div>`;

  const Q = (s) => root.querySelector(s);
  const fx = Q('[data-fx]');
  const handRow = Q('[data-hand]');
  const selBox = Q('[data-sel]');
  const P = (i) => vm.players[i];
  const who = (p) => (p === 0 ? 'あなた' : cpu.name);

  // ------------------------------------------------------------ 描画

  function renderHero(p) {
    const b = Q(`[data-hp="${p}"]`);
    b.textContent = Math.max(0, P(p).hp);
    Q(`[data-hero="${p}"]`).classList.toggle('low', P(p).hp <= 6);
  }

  function renderGems(p) {
    const pl = P(p);
    let h = '';
    for (let i = 0; i < Math.max(1, pl.maxEnergy); i++) h += `<i class="${i < pl.energy ? 'on' : ''}"></i>`;
    Q(`[data-gems="${p}"]`).innerHTML = `${h}<b>${pl.energy}/${pl.maxEnergy}</b>`;
  }

  function renderCounts(p) {
    Q(`[data-deckn="${p}"]`).textContent = P(p).deckN;
    if (p === 1) Q('[data-handn="1"]').textContent = P(1).handN;
  }

  function renderTurn() {
    const t = Q('[data-turn]');
    const left = RULES.turnLimit - vm.turn;
    t.innerHTML = `ターン ${Math.max(1, vm.turn)}${left <= 6 && vm.turn > 0 ? `<small>のこり ${left}</small>` : ''}`;
    t.classList.toggle('mine', vm.active === 0);
  }

  function slotEl(p, l) {
    return root.querySelector(`.slot[data-p="${p}"][data-l="${l}"]`);
  }

  function renderSlot(p, l, pop = false) {
    const s = slotEl(p, l);
    const u = P(p).lanes[l];
    const cur = s.querySelector('.unit');
    if (!u) {
      if (cur) cur.remove();
      s.classList.add('empty');
      return null;
    }
    s.classList.remove('empty');
    if (cur && +cur.dataset.uid === u.uid) {
      patchUnit(cur, u);
      return cur;
    }
    if (cur) cur.remove();
    const t = el(unitTile(u));
    s.append(t);
    if (pop) {
      anim(t, [
        { transform: 'translateY(-18px) scale(.5)', opacity: 0 },
        { transform: 'translateY(0) scale(1.12)', opacity: 1, offset: 0.6 },
        { transform: 'scale(1)', opacity: 1 },
      ], { duration: 320, easing: 'ease-out' });
    }
    return t;
  }

  function handIndex(k) {
    return st.players[0].hand.findIndex((c) => c.k === k);
  }

  function playableIdx(hi) {
    return phase === 'me' && !busy && targetsFor(st, 0, hi).length > 0;
  }

  function renderHand(enterK = null) {
    const hand = P(0).hand;
    handRow.innerHTML = hand
      .map((c) => {
        const hi = handIndex(c.k);
        const s = cardStats(c.id, c.sup);
        const can = hi >= 0 && playableIdx(hi);
        const cls = [can ? 'can' : 'dim', sel === c.k ? 'sel' : '', s.cost > P(0).energy ? 'poor' : ''].filter(Boolean).join(' ');
        return handCard(c, { cls });
      })
      .join('');
    layoutHand();
    if (enterK) {
      const c = handRow.querySelector(`[data-k="${CSS.escape(enterK)}"]`);
      if (c) anim(c, [{ transform: 'translateY(40px) scale(.7)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 260, easing: 'ease-out' });
    }
    updateEndBtn();
  }

  function layoutHand() {
    const cards = [...handRow.children];
    const n = cards.length;
    if (!n) return;
    const W = handRow.clientWidth;
    const cw = cards[0].offsetWidth;
    const gap = 6;
    let ov = gap;
    if (n > 1 && n * cw + (n - 1) * gap > W) ov = (W - n * cw) / (n - 1);
    handRow.style.setProperty('--ov', `${ov}px`);
  }

  function renderAll() {
    for (const p of [0, 1]) {
      renderHero(p);
      renderGems(p);
      renderCounts(p);
      for (const l of LANES) renderSlot(p, l);
    }
    renderTurn();
    renderHand();
    renderTargets();
  }

  function setLog(text) {
    const lg = Q('[data-log]');
    lg.textContent = text;
    anim(lg, [{ opacity: 0.2, transform: 'translateY(4px)' }, { opacity: 1, transform: 'none' }], { duration: 160 });
  }

  let sayTimer = 0;
  function say(text, ms = 2200) {
    const b = Q('[data-say]');
    b.textContent = text;
    b.hidden = false;
    anim(b, [{ transform: 'scale(.6)', opacity: 0 }, { transform: 'scale(1)', opacity: 1 }], { duration: 200, easing: 'cubic-bezier(.2,.9,.3,1.4)', raw: true });
    clearTimeout(sayTimer);
    sayTimer = setTimeout(() => {
      b.hidden = true;
    }, ms);
  }

  function updateEndBtn() {
    const b = Q('[data-act="end"]');
    const mine = phase === 'me' && !busy;
    b.disabled = !mine;
    const any = mine && st.players[0].hand.some((_, hi) => targetsFor(st, 0, hi).length > 0);
    b.classList.toggle('pulse', mine && !any);
  }

  // ------------------------------------------------------------ えらぶ・ねらう

  function selected() {
    if (!sel) return null;
    const hi = handIndex(sel);
    if (hi < 0) return null;
    return { hi, card: st.players[0].hand[hi] };
  }

  function renderTargets() {
    for (const s of root.querySelectorAll('.slot')) s.classList.remove('tgt', 'swap');
    const cur = selected();
    if (!cur || phase !== 'me' || busy) return [];
    const ts = targetsFor(st, 0, cur.hi);
    for (const t of ts) {
      if (t.kind === 'none') continue;
      const p = t.kind === 'enemy' ? 1 : 0;
      const s = slotEl(p, t.lane);
      s.classList.add('tgt');
      if (t.kind === 'lane' && P(0).lanes[t.lane]) s.classList.add('swap');
    }
    return ts;
  }

  function renderSel() {
    const cur = selected();
    if (!cur) {
      selBox.hidden = true;
      selBox.innerHTML = '';
      return;
    }
    const c = cur.card;
    const s = cardStats(c.id, c.sup);
    const ts = phase === 'me' && !busy ? targetsFor(st, 0, cur.hi) : [];
    let hint = '';
    let cast = false;
    if (phase !== 'me') hint = '相手のターンです';
    else if (s.cost > P(0).energy) hint = `エネルギーが足りません（あと ${s.cost - P(0).energy}）`;
    else if (s.type === 'unit') hint = '出すレーンをタップ（いるユニットとは入れかわる）';
    else if (s.target === 'enemy') hint = ts.length ? 'ねらう敵ユニットをタップ' : 'ねらえる敵ユニットがいません';
    else if (s.target === 'ally') hint = ts.length ? '強化する味方ユニットをタップ' : '味方ユニットがいません';
    else {
      hint = '「使う」で発動します';
      cast = ts.length > 0;
    }
    selBox.innerHTML = `<div class="sel-in role-${s.role}">
      <div class="sel-tx"><b>${esc(s.name)}${c.sup ? `<span class="sp">${ICON.star}</span>` : ''}</b><p>${esc(shortText(c.id, c.sup) || 'とくべつな能力はない')}</p><p class="hint">${hint}</p></div>
      <div class="sel-bt">
        <button class="btn sm" type="button" data-act="detail" aria-label="詳しく">${ICON.info}</button>
        ${cast ? `<button class="btn primary sm" type="button" data-act="cast">使う</button>` : ''}
      </div>
    </div>`;
    selBox.hidden = false;
  }

  function select(k) {
    sel = sel === k ? null : k;
    if (sel) sfx('select');
    renderHand();
    renderTargets();
    renderSel();
  }

  function clearSel() {
    sel = null;
    renderHand();
    renderTargets();
    renderSel();
  }

  // ------------------------------------------------------------ 演出

  function targetEl(ref) {
    if (!ref) return null;
    if (ref.kind === 'hero') return Q(`[data-hero="${ref.p}"]`);
    const s = slotEl(ref.p, ref.lane);
    if (!s) return null;
    return s.querySelector(`.unit[data-uid="${ref.uid}"]`) || s.querySelector('.unit') || s;
  }

  function findUnit(ref) {
    const u = P(ref.p).lanes[ref.lane];
    return u && u.uid === ref.uid ? u : null;
  }

  function popup(ref, html, cls) {
    const t = targetEl(ref);
    if (!t) return;
    const c = centerOf(t, root);
    const p = el(`<div class="pop ${cls}">${html}</div>`);
    p.style.left = `${c.x}px`;
    p.style.top = `${c.y}px`;
    fx.append(p);
    anim(p, [
      { transform: 'translate(-50%, -30%) scale(.5)', opacity: 0 },
      { transform: 'translate(-50%, -75%) scale(1.15)', opacity: 1, offset: 0.25 },
      { transform: 'translate(-50%, -90%) scale(1)', opacity: 1, offset: 0.7 },
      { transform: 'translate(-50%, -130%) scale(.95)', opacity: 0 },
    ], { duration: 950 }).then(() => p.remove());
  }

  function shake(elm, n = 6) {
    if (!elm || motion.reduce) return;
    anim(elm, [
      { transform: 'translate(0,0)' }, { transform: `translate(${-n}px, 2px)` }, { transform: `translate(${n}px, -2px)` },
      { transform: `translate(${-n / 2}px, 0)` }, { transform: 'translate(0,0)' },
    ], { duration: 280 });
  }

  function flash(elm, cls) {
    if (!elm) return;
    elm.classList.remove(cls);
    void elm.offsetWidth;
    elm.classList.add(cls);
    setTimeout(() => elm.classList.remove(cls), dur(600));
  }

  async function lunge(from, to) {
    const a = targetEl(from);
    const b = targetEl(to);
    if (!a || !b || !a.classList.contains('unit')) return;
    const ca = centerOf(a, root);
    const cb = centerOf(b, root);
    const dx = (cb.x - ca.x) * 0.62;
    const dy = (cb.y - ca.y) * 0.62;
    a.classList.add('attacking');
    await anim(a, [
      { transform: 'none' },
      { transform: `translate(${-dx * 0.08}px, ${-dy * 0.08}px) scale(1.04)`, offset: 0.35 },
      { transform: `translate(${dx}px, ${dy}px) scale(1.1)` },
    ], { duration: 260, easing: 'cubic-bezier(.5,0,.9,.6)' });
    sfx(to.kind === 'hero' ? 'hero' : 'hit');
    anim(a, [{ transform: `translate(${dx}px, ${dy}px) scale(1.1)` }, { transform: 'none' }], { duration: 230, easing: 'ease-out' })
      .then(() => a.classList.remove('attacking'));
  }

  async function banner(text, cls = '') {
    const b = el(`<div class="banner ${cls}"><span>${text}</span></div>`);
    fx.append(b);
    await anim(b, [{ transform: 'translate(-50%, -50%) scaleY(0)', opacity: 0 }, { transform: 'translate(-50%, -50%) scaleY(1)', opacity: 1 }], { duration: 160, easing: 'ease-out' });
    await wait(560);
    await anim(b, [{ opacity: 1 }, { opacity: 0 }], { duration: 160, fill: 'forwards' });
    b.remove();
  }

  async function revealCard(card, p) {
    const box = el(`<div class="reveal ${p === 1 ? 'op' : 'me'}">${bigCard(card.id, card.sup, { quote: false })}</div>`);
    fx.append(box);
    await anim(box, [{ transform: 'translate(-50%, -50%) scale(.4)', opacity: 0 }, { transform: 'translate(-50%, -50%) scale(1)', opacity: 1 }], { duration: 220, easing: 'cubic-bezier(.2,.9,.3,1.25)' });
    await wait(p === 1 ? 760 : 420);
    await anim(box, [{ opacity: 1, transform: 'translate(-50%, -50%) scale(1)' }, { opacity: 0, transform: 'translate(-50%, -50%) scale(.85)' }], { duration: 160, fill: 'forwards' });
    box.remove();
  }

  /** 手札からレーンへカードが飛んでいく */
  async function flyFromHand(rect, toEl) {
    if (!rect || !toEl) return;
    const r0 = root.getBoundingClientRect();
    const g = el('<div class="ghost"></div>');
    g.style.left = `${rect.left - r0.left}px`;
    g.style.top = `${rect.top - r0.top}px`;
    g.style.width = `${rect.width}px`;
    g.style.height = `${rect.height}px`;
    fx.append(g);
    const c = centerOf(toEl, root);
    const dx = c.x - (rect.left - r0.left + rect.width / 2);
    const dy = c.y - (rect.top - r0.top + rect.height / 2);
    await anim(g, [{ transform: 'none', opacity: 1 }, { transform: `translate(${dx}px, ${dy}px) scale(.6)`, opacity: 0.2 }], { duration: 200, easing: 'ease-in' });
    g.remove();
  }

  // ------------------------------------------------------------ イベントを見せる

  let lastHandRect = null;

  async function show(e) {
    switch (e.t) {
      case 'turn': {
        vm.turn = e.turn;
        vm.active = e.p;
        renderTurn();
        sfx('turn');
        await banner(e.p === 0 ? 'あなたのターン' : `${esc(cpu.name)}のターン`, e.p === 0 ? 'me' : 'op');
        break;
      }
      case 'energy':
        P(e.p).energy = e.energy;
        P(e.p).maxEnergy = e.max;
        renderGems(e.p);
        break;
      case 'draw':
        P(e.p).deckN = e.deck;
        P(e.p).handN = e.hand;
        renderCounts(e.p);
        if (e.p === 0) {
          P(0).hand.push({ ...e.card });
          renderHand(e.card.k);
          sfx('draw');
          await wait(200);
        } else {
          await wait(120);
        }
        break;
      case 'burn': {
        P(e.p).deckN = Math.max(0, P(e.p).deckN - 1);
        renderCounts(e.p);
        setLog(`${who(e.p)}の手札がいっぱい！「${CARD_MAP[e.card.id].name}」を捨てた`);
        await wait(500);
        break;
      }
      case 'fatigue':
        setLog(`${who(e.p)}の山札がない！ ${e.n} ダメージ`);
        await wait(380);
        break;
      case 'play': {
        P(e.p).energy = e.energy;
        renderGems(e.p);
        const name = CARD_MAP[e.card.id].name;
        const spell = CARD_MAP[e.card.id].type === 'spell';
        setLog(`${who(e.p)}：「${name}」${spell ? 'をつかった' : 'を出した'}`);
        if (e.p === 0) {
          P(0).hand = P(0).hand.filter((c) => c.k !== e.card.k);
          renderHand();
          sfx(spell ? 'spell' : 'play');
          if (spell) await revealCard(e.card, 0);
          else await flyFromHand(lastHandRect, slotEl(0, e.target.lane));
        } else {
          P(1).handN = Math.max(0, P(1).handN - 1);
          renderCounts(1);
          sfx(spell ? 'spell' : 'play');
          let aim = null;
          if (e.target && e.target.kind !== 'none' && e.target.kind !== 'lane') {
            aim = slotEl(e.target.kind === 'enemy' ? 0 : 1, e.target.lane);
          } else if (e.target?.kind === 'lane') {
            aim = slotEl(1, e.target.lane);
          }
          aim?.classList.add('aim');
          await revealCard(e.card, 1);
          aim?.classList.remove('aim');
        }
        break;
      }
      case 'leave': {
        const t = targetEl(e.to);
        if (t && t.classList.contains('unit')) {
          await anim(t, [{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'translateY(16px) scale(.8)' }], { duration: 200, fill: 'forwards' });
        }
        P(e.to.p).lanes[e.to.lane] = null;
        renderSlot(e.to.p, e.to.lane);
        break;
      }
      case 'summon':
        P(e.p).lanes[e.lane] = { ...e.unit };
        renderSlot(e.p, e.lane, true);
        if (e.token) sfx('play');
        await wait(e.token ? 220 : 300);
        break;
      case 'trigger': {
        const t = targetEl(e.to);
        flash(t, 'glow');
        popup(e.to, e.on === 'play' ? '登場時' : e.on === 'start' ? 'ターン開始' : '効果', 'tag');
        await wait(260);
        break;
      }
      case 'attackPhase':
        await wait(140);
        break;
      case 'attack':
        await lunge(e.from, e.to);
        break;
      case 'damage': {
        if (e.to.kind === 'hero') {
          P(e.to.p).hp = e.hp;
          renderHero(e.to.p);
          const h = Q(`[data-hero="${e.to.p}"]`);
          shake(h, 7);
          flash(h, 'hurt');
          popup(e.to, `-${e.n}`, 'dmg big');
        } else {
          const u = findUnit(e.to);
          if (u) {
            u.hp = e.hp;
            const t = renderSlot(e.to.p, e.to.lane);
            shake(t);
            flash(t, 'hurt');
          }
          popup(e.to, `-${e.n}`, 'dmg');
        }
        await wait(170);
        break;
      }
      case 'heal': {
        if (e.to.kind === 'hero') {
          P(e.to.p).hp = e.hp;
          renderHero(e.to.p);
        } else {
          const u = findUnit(e.to);
          if (u) {
            u.hp = e.hp;
            renderSlot(e.to.p, e.to.lane);
          }
        }
        sfx('heal');
        popup(e.to, `+${e.n}`, 'heal');
        await wait(220);
        break;
      }
      case 'shield': {
        const u = findUnit(e.to);
        if (u) {
          u.shield = false;
          renderSlot(e.to.p, e.to.lane);
        }
        sfx('block');
        popup(e.to, 'バリア', 'tag blue');
        await wait(240);
        break;
      }
      case 'block':
        sfx('block');
        popup(e.to, '0', 'tag');
        await wait(200);
        break;
      case 'poison': {
        const u = findUnit(e.to);
        if (u) u.hp = 0;
        popup(e.to, '毒', 'tag purple');
        await wait(220);
        break;
      }
      case 'buff': {
        const u = findUnit(e.to);
        if (u) {
          u.atk = e.atk;
          u.hp = e.hp;
          u.maxHp = e.maxHp;
          const t = renderSlot(e.to.p, e.to.lane);
          flash(t, 'glow');
        }
        sfx('buff');
        const parts = [];
        if (e.a) parts.push(`攻+${e.a}`);
        if (e.h) parts.push(`耐+${e.h}`);
        popup(e.to, parts.join(' '), 'buff');
        await wait(240);
        break;
      }
      case 'freeze': {
        const u = findUnit(e.to);
        if (u) {
          u.frozen = true;
          renderSlot(e.to.p, e.to.lane);
        }
        sfx('freeze');
        popup(e.to, '凍結', 'tag blue');
        await wait(260);
        break;
      }
      case 'thaw': {
        const u = findUnit(e.to);
        if (u) {
          u.frozen = false;
          renderSlot(e.to.p, e.to.lane);
        }
        popup(e.to, '動けない…', 'tag blue');
        await wait(300);
        break;
      }
      case 'destroy': {
        const u = findUnit(e.to);
        if (u) u.hp = 0;
        popup(e.to, '撃破', 'tag purple');
        flash(targetEl(e.to), 'hurt');
        await wait(260);
        break;
      }
      case 'death': {
        const t = targetEl(e.to);
        sfx('death');
        if (t && t.classList.contains('unit')) {
          await anim(t, [
            { transform: 'scale(1) rotate(0)', opacity: 1, filter: 'brightness(1)' },
            { transform: 'scale(1.08) rotate(-4deg)', opacity: 1, filter: 'brightness(2.2)', offset: 0.3 },
            { transform: 'scale(.3) rotate(12deg)', opacity: 0, filter: 'brightness(1)' },
          ], { duration: 380, easing: 'ease-in', fill: 'forwards' });
        }
        const u = findUnit(e.to);
        if (u) P(e.to.p).lanes[e.to.lane] = null;
        renderSlot(e.to.p, e.to.lane);
        break;
      }
      case 'return':
        if (e.p === 0) {
          P(0).hand.push({ ...e.card });
          renderHand(e.card.k);
        } else {
          P(1).handN = e.hand;
          renderCounts(1);
        }
        setLog(`「${CARD_MAP[e.card.id].name}」が手札にもどった`);
        await wait(300);
        break;
      case 'kw': {
        const u = findUnit(e.to);
        if (u) {
          if (!u.kw.includes(e.kw)) u.kw.push(e.kw);
          if (e.kw === 'barrier') u.shield = true;
          renderSlot(e.to.p, e.to.lane);
        }
        popup(e.to, KEYWORDS[e.kw].name, 'tag gold');
        await wait(240);
        break;
      }
      case 'end':
        if (e.byLimit) {
          setLog(`${RULES.turnLimit} ターンが終わった！ HP の多いほうの勝ち`);
          await banner('ターン切れ！', 'op');
        }
        break;
      default:
        break;
    }
  }

  /** エンジンを動かし、出てきたイベントを順に見せる */
  async function run(fn) {
    const evs = fn();
    for (const e of evs) {
      if (!alive) return;
      await show(e);
    }
    if (!alive) return;
    vm = vmFrom(st);
    renderAll();
  }

  // ------------------------------------------------------------ 流れ

  async function myTurn() {
    phase = 'me';
    busy = false;
    renderAll();
    renderSel();
  }

  async function cpuTurn() {
    phase = 'cpu';
    busy = true;
    renderAll();
    renderSel();
    await wait(420);
    for (let g = 0; g < 20 && alive; g++) {
      const a = chooseAction(st, 1, cpu.level);
      if (!a) break;
      await run(() => playCard(st, 1, a.hi, a.t));
      if (st.winner !== null) return finish();
      await wait(320);
    }
    if (!alive) return;
    await run(() => attackPhase(st));
    if (st.winner !== null) return finish();
    await run(() => passTurn(st));
    if (st.winner !== null) return finish();
    myTurn();
  }

  async function endMyTurn() {
    if (phase !== 'me' || busy) return;
    busy = true;
    sel = null;
    renderSel();
    renderHand();
    renderTargets();
    await run(() => attackPhase(st));
    if (st.winner !== null) return finish();
    await run(() => passTurn(st));
    if (st.winner !== null) return finish();
    await cpuTurn();
  }

  async function doPlay(hi, target) {
    if (phase !== 'me' || busy) return;
    busy = true;
    const k = st.players[0].hand[hi]?.k;
    const ce = k ? handRow.querySelector(`[data-k="${CSS.escape(k)}"]`) : null;
    lastHandRect = ce ? ce.getBoundingClientRect() : null;
    sel = null;
    renderSel();
    renderTargets();
    await run(() => playCard(st, 0, hi, target));
    lastHandRect = null;
    if (st.winner !== null) return finish();
    busy = false;
    renderAll();
  }

  async function finish() {
    if (phase === 'over') return;
    phase = 'over';
    busy = true;
    sel = null;
    renderSel();
    const w = st.winner;
    if (!alive) return;
    await wait(300);
    if (w === 0) {
      sfx('win');
      say(cpu.lines.lose, 2600);
    } else if (w === 1) {
      sfx('lose');
      say(cpu.lines.win, 2600);
    } else {
      sfx('lose');
    }
    const box = el(`<div class="end-banner ${w === 0 ? 'win' : w === 1 ? 'lose' : 'draw'}"><b>${w === 0 ? 'WIN!' : w === 1 ? 'LOSE…' : 'DRAW'}</b></div>`);
    fx.append(box);
    await anim(box, [{ transform: 'translate(-50%, -50%) scale(.3) rotate(-8deg)', opacity: 0 }, { transform: 'translate(-50%, -50%) scale(1) rotate(-4deg)', opacity: 1 }], { duration: 380, easing: 'cubic-bezier(.2,.9,.3,1.4)', raw: true });
    if (w === 0) {
      const r = root.getBoundingClientRect();
      burst(fx, r.width / 2, r.height / 2, { n: 26, spread: r.width * 0.55, life: 1100 });
    }
    await new Promise((r) => setTimeout(r, 1700));
    if (!alive) return;
    app.battleDone({ cpu, mode, winner: w, st, deck, surrendered });
  }

  // ------------------------------------------------------------ 操作

  root.addEventListener('click', async (e) => {
    const a = e.target.closest('[data-act]');
    if (a) {
      const act = a.dataset.act;
      if (act === 'end') {
        sfx('tap');
        endMyTurn();
      } else if (act === 'menu') {
        sfx('tap');
        openMenu();
      } else if (act === 'detail') {
        const cur = selected();
        if (cur) showCardDetail(cur.card.id, cur.card.sup);
      } else if (act === 'cast') {
        const cur = selected();
        if (cur) doPlay(cur.hi, { kind: 'none' });
      }
      return;
    }
    const hc = e.target.closest('.card.hand');
    if (hc) {
      if (lpFired) {
        lpFired = false;
        return;
      }
      if (phase === 'over') return;
      select(hc.dataset.k);
      return;
    }
    const slot = e.target.closest('.slot');
    if (slot) {
      const p = +slot.dataset.p;
      const l = +slot.dataset.l;
      const cur = selected();
      if (cur && phase === 'me' && !busy) {
        const ts = targetsFor(st, 0, cur.hi);
        const t = ts.find((x) => x.lane === l && ((x.kind === 'enemy' && p === 1) || ((x.kind === 'ally' || x.kind === 'lane') && p === 0)));
        if (t) {
          doPlay(cur.hi, t);
          return;
        }
      }
      const u = P(p).lanes[l];
      if (u) {
        sfx('tap');
        showCardDetail(u.id, u.sup, { unit: u });
      } else if (cur) {
        sfx('error');
      }
      return;
    }
    const hero = e.target.closest('[data-hero="1"]');
    if (hero && phase !== 'over') say(cpu.lines.start, 1600);
  });

  // 手札を長押しで詳細（そのあとの click では選ばない）
  let lpTimer = 0;
  let lpFired = false;
  handRow.addEventListener('pointerdown', (e) => {
    const hc = e.target.closest('.card.hand');
    if (!hc) return;
    clearTimeout(lpTimer);
    lpFired = false;
    lpTimer = setTimeout(() => {
      const c = P(0).hand.find((x) => x.k === hc.dataset.k);
      if (c) {
        lpFired = true;
        showCardDetail(c.id, c.sup);
      }
    }, 520);
  });
  for (const ev of ['pointerup', 'pointercancel', 'pointerleave']) handRow.addEventListener(ev, () => clearTimeout(lpTimer));

  function openMenu() {
    const s = app.s.settings;
    const render = () => `<h2>メニュー</h2>
      <div class="menu-list">
        <button class="btn wide" type="button" data-m="fast">${ICON.fast}対戦のはやさ：${s.fast ? 'はやい' : 'ふつう'}</button>
        <button class="btn wide" type="button" data-m="sound">${s.sound ? ICON.soundOn : ICON.soundOff}効果音：${s.sound ? 'あり' : 'なし'}</button>
        <button class="btn wide" type="button" data-m="rules">${ICON.question}対戦のルール</button>
        <button class="btn danger wide" type="button" data-m="give"${phase === 'over' ? ' disabled' : ''}>${ICON.flag}こうさんする</button>
      </div>`;
    const sh = openSheet(render(), { label: 'メニュー' });
    sh.el.addEventListener('click', async (e) => {
      const b = e.target.closest('[data-m]');
      if (!b) return;
      const m = b.dataset.m;
      if (m === 'fast' || m === 'sound') {
        s[m] = !s[m];
        app.applySettings();
        app.save();
        sh.body.innerHTML = render();
      } else if (m === 'rules') {
        showRules();
      } else if (m === 'give') {
        const ok = await confirmBox('こうさんしますか？', mode === 'challenge' ? '負けになり、連勝チャレンジは終わります。' : 'この対戦は負けになります。', 'こうさん', 'やめる', true);
        if (!ok) return;
        await sh.close();
        if (phase === 'over') return;
        surrendered = true;
        busy = true;
        alive && (await run(() => surrender(st, 0)));
        finish();
      }
    });
  }

  function showRules() {
    openSheet(`<h2>対戦のルール</h2>
      <div class="howto">
        <p>相手の <b>HP を 0</b> にしたら勝ち。HP はおたがい ${RULES.heroHp}（CPU は相手によってちがいます）。</p>
        <p>毎ターン<b>エネルギー</b>が 1 ずつ増えます（最大 ${RULES.energyCap}）。カードの左上の数字がコストです。</p>
        <p>手札をタップしてえらび、<b>出したいレーン</b>（またはイベントの対象）をタップして使います。</p>
        <p><b>ターン終了</b>を押すと、自分のユニットが<b>左から順に攻撃</b>します。正面に敵ユニットがいればそれを、いなければ相手を直接攻撃。反撃はありません。</p>
        <p>出したターンからすぐ攻撃できます。いるレーンに出すと入れかわります。</p>
        <p>${RULES.turnLimit} ターン（おたがいの合計）で決着しないときは、HP の多いほうの勝ちです。</p>
      </div>
      <button class="btn primary wide" type="button" data-x>わかった</button>`, { label: '対戦のルール' });
  }

  const onResize = () => layoutHand();
  window.addEventListener('resize', onResize);

  // ------------------------------------------------------------ はじめ

  (async () => {
    renderAll();
    // 手札を配る
    [...handRow.children].forEach((c, i) => {
      anim(c, [{ transform: 'translateY(60px) scale(.6)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 300, delay: 80 * i, easing: 'ease-out', fill: 'backwards' });
    });
    say(cpu.lines.start, 2400);
    if (!app.s.tips.battle) {
      app.s.tips.battle = true;
      app.save();
      showRules();
    }
    await wait(700);
    if (!alive) return;
    setLog(first === 0 ? 'あなたが先攻です' : `${cpu.name}が先攻です（あなたは手札が 1 枚多い）`);
    await banner(first === 0 ? '先攻：あなた' : `先攻：${esc(cpu.name)}`, first === 0 ? 'me' : 'op');
    await run(() => beginTurn(st));
    if (!alive) return;
    if (st.active === 0) myTurn();
    else cpuTurn();
  })();

  return {
    unmount() {
      alive = false;
      clearTimeout(sayTimer);
      window.removeEventListener('resize', onResize);
    },
  };
}
