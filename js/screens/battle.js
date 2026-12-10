// 3 デートスポット対決画面（5 ターン同時公開バトル）
// プレイヤーはアプローチPt の範囲で何枚でもデートスポットへ予約でき、
// 「アピール！」を押すとライバルと同時公開で解決される。

import { RULES, SPOT_MAP, TAGS, KEYWORDS } from '../rules.js';
import { CARD_MAP, cardStats } from '../cards.js';
import { cpuDeck } from '../cpus.js';
import {
  createBattle,
  beginTurn,
  legalTargets,
  resolveTurn,
  surrender,
  computeBoard,
  snapUnit,
  cloneState,
} from '../engine.js';
import { planTurn } from '../ai.js';
import { shortText } from '../text.js';
import { bigCard, handCard, spotUnitTile } from '../ui/cardview.js';
import { showCardDetail } from '../ui/detail.js';
import { ICON } from '../ui/icons.js';
import { el, esc, anim, wait, dur, openSheet, confirmBox, burst, centerOf, motion, toast } from '../ui/dom.js';
import { sfx } from '../audio.js';
import { cpuFace } from './select.js';

const SPOTS = [0, 1, 2];

function vmFrom(st) {
  const board = computeBoard(st);
  return {
    turn: st.turn,
    board,
    players: st.players.map((p, i) => ({
      energy: p.energy,
      maxEnergy: p.maxEnergy,
      deckN: p.deck.length,
      handN: p.hand.length,
      hand: i === 0 ? p.hand.map((c) => ({ ...c })) : [],
      spots: p.spots.map((list) => list.map((u) => snapUnit(u))),
    })),
  };
}

export default function battleScreen(root, { cpu, deck, mode, stage }, app) {
  const first = Math.random() < 0.5 ? 0 : 1;
  const st = createBattle({ decks: [deck, cpuDeck(cpu)], first });
  let vm = vmFrom(st);
  let phase = 'intro'; // intro | plan | resolve | over
  let busy = true;
  let sel = null; // 選択中の手札カード k
  let plans = []; // [{ k, card, spot, cost }] このターンの予約プレイ
  let alive = true;
  let surrendered = false;

  root.innerHTML = `
  <div class="bt">
    <header class="bt-bar op">
      <div class="bt-op-who" data-rival>${cpuFace(cpu, 'sm')}<div class="pn"><b>${esc(cpu.name)}</b>${mode === 'challenge' ? `<small>${stage + 1}/5戦目</small>` : ''}</div></div>
      <div class="bt-score" data-score>
        <span class="bt-turn-pill" data-turn>T 1/${RULES.turns}</span>
        <div class="bt-tally" data-tally></div>
      </div>
      <div class="bt-cnt">
        <span class="cnt" title="相手の手札">${ICON.hand}<b data-handn="1"></b></span>
        <span class="cnt" title="相手の山札">${ICON.deck}<b data-deckn="1"></b></span>
      </div>
      <button class="icon-btn sm" type="button" data-act="menu" aria-label="メニュー">${ICON.menu}</button>
      <p class="say" data-say hidden></p>
    </header>

    <div class="spots-arena" data-arena>
      ${SPOTS.map((si) => {
        const def = SPOT_MAP[st.spots[si].id];
        return `<div class="spot-col" data-spot="${si}" style="--sc:${def.color}">
          <div class="sp-side op">
            <div class="sp-units op" data-units="1-${si}"></div>
          </div>
          <div class="sp-mid" data-spot-info="${si}">
            <div class="sp-score-row op">
              <span class="sp-score op" data-sc="1-${si}">0</span>
              <span class="sp-chem op" data-chem="1-${si}" hidden></span>
            </div>
            <div class="sp-card">
              <div class="sp-title"><span class="sp-em">${def.emoji}</span><b>${esc(def.name)}</b></div>
              <p class="sp-desc">${esc(def.desc)}</p>
            </div>
            <div class="sp-score-row me">
              <span class="sp-score me" data-sc="0-${si}">0</span>
              <span class="sp-chem me" data-chem="0-${si}" hidden></span>
            </div>
          </div>
          <div class="sp-side me">
            <div class="sp-units me" data-units="0-${si}"></div>
            <div class="sp-ev-row" data-evs="${si}"></div>
          </div>
        </div>`;
      }).join('')}
    </div>

    <div class="bt-mid">
      <div class="bt-staged" data-staged-global></div>
      <p class="log" data-log></p>
    </div>

    <div class="bt-bar me">
      <div class="bt-pi">
        <span class="bt-en-lbl">アプローチPt</span>
        <div class="gems" data-gems="0"></div>
      </div>
      <div class="bt-cnt"><span class="cnt" title="山札">${ICON.deck}<b data-deckn="0"></b></span></div>
      <button class="btn undo-plan" type="button" data-act="clear-plan" hidden aria-label="予約をすべて取り消す">${ICON.undo}</button>
      <button class="btn end" type="button" data-act="end" disabled>アピール！</button>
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

  // ------------------------------------------------------------ 予約計算・プレビュー

  function stagedKeys() {
    return new Set(plans.map((x) => x.k));
  }

  function spentEnergy() {
    return plans.reduce((acc, x) => acc + x.cost, 0);
  }

  function energyLeft() {
    return Math.max(0, P(0).energy - spentEnergy());
  }

  function stagedUnitCounts() {
    const out = [0, 0, 0];
    for (const x of plans) {
      if (x.spot !== null && cardStats(x.card.id, x.card.sup).type === 'unit') out[x.spot]++;
    }
    return out;
  }

  function handIndex(k) {
    return st.players[0].hand.findIndex((c) => c.k === k);
  }

  /** 予約中ユニットを仮配置したときの盤面プレビューを計算（相性マッチ・スポット補正も即反映） */
  function previewState() {
    if (phase !== 'plan' || !plans.length) {
      return { board: vm.board, stagedUnits: [[], [], []] };
    }
    const sim = cloneState(st);
    const stagedMeta = [];
    plans.forEach((x, idx) => {
      const s = cardStats(x.card.id, x.card.sup);
      if (s.type !== 'unit' || x.spot === null) return;
      const u = {
        uid: -(idx + 1),
        k: x.k,
        id: s.id,
        sup: !!x.card.sup,
        owner: 0,
        spot: x.spot,
        name: s.name,
        tag: s.tag,
        cost: s.cost,
        base: s.power,
        perm: 0,
        power: s.power,
        kw: [...s.kw],
        fx: s.fx.map((f) => ({ ...f })),
        token: false,
      };
      sim.players[0].spots[x.spot].push(u);
      stagedMeta.push({ planIdx: idx, u });
    });
    const board = computeBoard(sim);
    const stagedUnits = [[], [], []];
    for (const m of stagedMeta) {
      stagedUnits[m.u.spot].push({ planIdx: m.planIdx, unit: snapUnit(m.u) });
    }
    // 既存味方のオーラ・常時補正後の魅力もプレビュー反映
    const liveMyUnits = sim.players[0].spots.map((list) => list.filter((u) => u.uid > 0).map((u) => snapUnit(u)));
    return { board, stagedUnits, liveMyUnits };
  }

  // ------------------------------------------------------------ 描画

  function renderTopScore(board) {
    const t = Q('[data-turn]');
    const turnNum = Math.max(1, vm.turn);
    const isFinal = vm.turn >= RULES.turns;
    t.textContent = isFinal ? `最終 ${turnNum}/${RULES.turns}` : `T ${turnNum}/${RULES.turns}`;
    t.classList.toggle('final', isFinal);
    const w0 = board.wins[0];
    const w1 = board.wins[1];
    Q('[data-tally]').innerHTML = `<span class="me${w0 > w1 ? ' lead' : ''}">あなた<b>${w0}</b></span><i>-</i><span class="op${w1 > w0 ? ' lead' : ''}"><b>${w1}</b>${esc(cpu.name)}</span>`;
  }

  function renderGems() {
    const pl = P(0);
    const rem = phase === 'plan' ? energyLeft() : pl.energy;
    const total = Math.max(1, pl.maxEnergy);
    let h = '';
    for (let i = 0; i < total; i++) {
      const cls = i < rem ? 'on' : i < pl.energy ? 'used' : '';
      h += `<i class="${cls}"></i>`;
    }
    Q('[data-gems="0"]').innerHTML = `${h}<b>${rem}<small>/${pl.maxEnergy}</small></b>`;
  }

  function renderCounts() {
    Q('[data-deckn="0"]').textContent = P(0).deckN;
    Q('[data-deckn="1"]').textContent = P(1).deckN;
    Q('[data-handn="1"]').textContent = P(1).handN;
  }

  function fmtChem(chem) {
    if (!chem || chem.bonus <= 0) return '';
    const em = chem.tags.map((x) => TAGS[x.tag]?.emoji || '').join('');
    return `💖${em}+${chem.bonus}`;
  }

  function renderSpot(si, pv = null, popUid = null) {
    const preview = pv || previewState();
    const bSpot = preview.board.spots[si];
    const col = root.querySelector(`.spot-col[data-spot="${si}"]`);
    col.classList.toggle('win-me', bSpot.winner === 0);
    col.classList.toggle('win-op', bSpot.winner === 1);

    // スコア & 相性マッチバッジ
    const sc0 = Q(`[data-sc="0-${si}"]`);
    const sc1 = Q(`[data-sc="1-${si}"]`);
    const hasStaged = phase === 'plan' && plans.some((x) => x.spot === si);
    sc0.textContent = bSpot.p0;
    sc1.textContent = bSpot.p1;
    sc0.classList.toggle('lead', bSpot.winner === 0);
    sc1.classList.toggle('lead', bSpot.winner === 1);
    sc0.classList.toggle('proj', hasStaged);

    const ch0 = Q(`[data-chem="0-${si}"]`);
    const ch1 = Q(`[data-chem="1-${si}"]`);
    const t0 = fmtChem(bSpot.chem0);
    const t1 = fmtChem(bSpot.chem1);
    ch0.textContent = t0;
    ch0.hidden = !t0;
    ch1.textContent = t1;
    ch1.hidden = !t1;

    // 相手ユニット
    const opWrap = Q(`[data-units="1-${si}"]`);
    const opUnits = P(1).spots[si];
    opWrap.innerHTML = opUnits.map((u) => spotUnitTile(u)).join('')
      + Array.from({ length: Math.max(0, RULES.slotsPerSpot - opUnits.length) }, () => '<div class="sp-empty" aria-hidden="true"></div>').join('');

    // 自分ユニット（確定＋予約）
    const meWrap = Q(`[data-units="0-${si}"]`);
    const baseMe = preview.liveMyUnits ? preview.liveMyUnits[si] : P(0).spots[si];
    const stagedMe = preview.stagedUnits ? preview.stagedUnits[si] : [];
    const filled = baseMe.length + stagedMe.length;
    meWrap.innerHTML = baseMe.map((u) => spotUnitTile(u)).join('')
      + stagedMe.map((s) => spotUnitTile(s.unit, { staged: true, planIdx: s.planIdx })).join('')
      + Array.from({ length: Math.max(0, RULES.slotsPerSpot - filled) }, () => '<div class="sp-empty" aria-hidden="true"></div>').join('');

    // スポット対象イベントの予約チップ
    const evWrap = Q(`[data-evs="${si}"]`);
    const spotEvs = phase === 'plan'
      ? plans.map((x, idx) => ({ x, idx })).filter(({ x }) => x.spot === si && cardStats(x.card.id, x.card.sup).type === 'spell')
      : [];
    evWrap.innerHTML = spotEvs
      .map(({ x, idx }) => `<button class="sp-ev-staged" type="button" data-unstage="${idx}">💌 ${esc(CARD_MAP[x.card.id].name)}<span>×</span></button>`)
      .join('');

    if (popUid !== null) {
      const tile = col.querySelector(`.sp-unit[data-uid="${popUid}"]`);
      if (tile) {
        anim(tile, [
          { transform: 'translateY(-14px) scale(.55)', opacity: 0 },
          { transform: 'translateY(0) scale(1.1)', opacity: 1, offset: 0.65 },
          { transform: 'scale(1)', opacity: 1 },
        ], { duration: 280, easing: 'ease-out' });
      }
    }
  }

  function renderGlobalStaged() {
    const wrap = Q('[data-staged-global]');
    const items = phase === 'plan'
      ? plans.map((x, idx) => ({ x, idx })).filter(({ x }) => x.spot === null)
      : [];
    wrap.innerHTML = items
      .map(({ x, idx }) => `<button class="sp-ev-staged global" type="button" data-unstage="${idx}">💌 ${esc(CARD_MAP[x.card.id].name)}<span>×</span></button>`)
      .join('');
    wrap.hidden = !items.length;
  }

  function playableCard(card) {
    if (phase !== 'plan' || busy) return false;
    const hi = handIndex(card.k);
    if (hi < 0) return false;
    return legalTargets(st, 0, hi, stagedUnitCounts(), energyLeft()).length > 0;
  }

  function renderHand(enterK = null) {
    const staged = stagedKeys();
    const visible = P(0).hand.filter((c) => !staged.has(c.k));
    const remE = phase === 'plan' ? energyLeft() : P(0).energy;
    handRow.innerHTML = visible
      .map((c) => {
        const s = cardStats(c.id, c.sup);
        const can = playableCard(c);
        const cls = [can ? 'can' : 'dim', sel === c.k ? 'sel' : '', s.cost > remE ? 'poor' : ''].filter(Boolean).join(' ');
        return handCard(c, { cls });
      })
      .join('');
    layoutHand();
    if (enterK) {
      const c = handRow.querySelector(`[data-k="${CSS.escape(enterK)}"]`);
      if (c) anim(c, [{ transform: 'translateY(36px) scale(.7)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 240, easing: 'ease-out' });
    }
    updateActionBtns();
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

  function updateActionBtns() {
    const b = Q('[data-act="end"]');
    const clr = Q('[data-act="clear-plan"]');
    const canAct = phase === 'plan' && !busy;
    b.disabled = !canAct;
    const isFinal = vm.turn >= RULES.turns;
    b.textContent = isFinal ? '最終アピール！' : 'アピール！';
    b.classList.toggle('final', isFinal);
    clr.hidden = !canAct || !plans.length;
    const staged = stagedKeys();
    const anyLeft = canAct && P(0).hand.some((c) => !staged.has(c.k) && playableCard(c));
    b.classList.toggle('pulse', canAct && !anyLeft);
  }

  function renderTargets() {
    for (const col of root.querySelectorAll('.spot-col')) col.classList.remove('tgt');
    const cur = selected();
    if (!cur || phase !== 'plan' || busy) return [];
    const ts = legalTargets(st, 0, cur.hi, stagedUnitCounts(), energyLeft());
    for (const t of ts) {
      if (t.kind === 'spot') {
        root.querySelector(`.spot-col[data-spot="${t.spot}"]`)?.classList.add('tgt');
      }
    }
    return ts;
  }

  function selected() {
    if (!sel) return null;
    if (stagedKeys().has(sel)) return null;
    const hi = handIndex(sel);
    if (hi < 0) return null;
    return { hi, card: st.players[0].hand[hi] };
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
    const t = TAGS[c.tag];
    const remE = energyLeft();
    const ts = phase === 'plan' && !busy ? legalTargets(st, 0, cur.hi, stagedUnitCounts(), remE) : [];
    let hint = '';
    let globalOk = false;
    if (phase !== 'plan') hint = '公開中…';
    else if (s.cost > remE) hint = `アプローチPtが足りません（あと ${s.cost - remE}）`;
    else if (s.type === 'unit') hint = ts.length ? '出すデートスポットをタップ（予約されます）' : 'すべてのスポットが満員です';
    else if (s.target === 'spot') hint = '効果を使うデートスポットをタップ';
    else {
      hint = '「予約する」で発動予定にセット';
      globalOk = ts.length > 0;
    }
    selBox.innerHTML = `<div class="sel-in" style="--tc:${t?.color || '#ff3b6b'}">
      <div class="sel-tx">
        <b><span class="sel-em">${t?.emoji || ''}</span>${esc(s.name)}${c.sup ? `<span class="sp">${ICON.star}</span>` : ''}</b>
        <p>${esc(shortText(c.id, c.sup) || 'シンプルな魅力で勝負するタイプ')}</p>
        <p class="hint">${hint}</p>
      </div>
      <div class="sel-bt">
        <button class="btn sm" type="button" data-act="detail" aria-label="詳しく">${ICON.info}</button>
        ${globalOk ? `<button class="btn primary sm" type="button" data-act="stage-global">予約する</button>` : ''}
      </div>
    </div>`;
    selBox.hidden = false;
  }

  function renderAll() {
    const pv = previewState();
    renderTopScore(pv.board);
    renderGems();
    renderCounts();
    for (const si of SPOTS) renderSpot(si, pv);
    renderGlobalStaged();
    renderHand();
    renderTargets();
    renderSel();
  }

  function setLog(text) {
    const lg = Q('[data-log]');
    lg.textContent = text;
    anim(lg, [{ opacity: 0.2, transform: 'translateY(3px)' }, { opacity: 1, transform: 'none' }], { duration: 150 });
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

  // ------------------------------------------------------------ 演出ヘルパー

  function unitEl(uid) {
    return root.querySelector(`.sp-unit[data-uid="${uid}"]`);
  }

  function spotEl(si) {
    return root.querySelector(`.spot-col[data-spot="${si}"]`);
  }

  function popupOn(elm, html, cls) {
    if (!elm) return;
    const c = centerOf(elm, root);
    const p = el(`<div class="pop ${cls}">${html}</div>`);
    p.style.left = `${c.x}px`;
    p.style.top = `${c.y}px`;
    fx.append(p);
    anim(p, [
      { transform: 'translate(-50%, -25%) scale(.5)', opacity: 0 },
      { transform: 'translate(-50%, -70%) scale(1.12)', opacity: 1, offset: 0.28 },
      { transform: 'translate(-50%, -88%) scale(1)', opacity: 1, offset: 0.72 },
      { transform: 'translate(-50%, -125%) scale(.95)', opacity: 0 },
    ], { duration: 860 }).then(() => p.remove());
  }

  function shake(elm, n = 5) {
    if (!elm || motion.reduce) return;
    anim(elm, [
      { transform: 'translate(0,0)' },
      { transform: `translate(${-n}px, 1px)` },
      { transform: `translate(${n}px, -1px)` },
      { transform: `translate(${-n / 2}px, 0)` },
      { transform: 'translate(0,0)' },
    ], { duration: 250 });
  }

  function flash(elm, cls) {
    if (!elm) return;
    elm.classList.remove(cls);
    void elm.offsetWidth;
    elm.classList.add(cls);
    setTimeout(() => elm.classList.remove(cls), dur(520));
  }

  async function banner(text, cls = '') {
    const b = el(`<div class="banner ${cls}"><span>${text}</span></div>`);
    fx.append(b);
    await anim(b, [{ transform: 'translate(-50%, -50%) scaleY(0)', opacity: 0 }, { transform: 'translate(-50%, -50%) scaleY(1)', opacity: 1 }], { duration: 150, easing: 'ease-out' });
    await wait(440);
    await anim(b, [{ opacity: 1 }, { opacity: 0 }], { duration: 150, fill: 'forwards' });
    b.remove();
  }

  async function revealCard(card, p) {
    const box = el(`<div class="reveal ${p === 1 ? 'op' : 'me'}">${bigCard(card.id, card.sup, { quote: false })}</div>`);
    fx.append(box);
    await anim(box, [{ transform: 'translate(-50%, -50%) scale(.45)', opacity: 0 }, { transform: 'translate(-50%, -50%) scale(1)', opacity: 1 }], { duration: 190, easing: 'cubic-bezier(.2,.9,.3,1.25)' });
    await wait(p === 1 ? 520 : 340);
    await anim(box, [{ opacity: 1, transform: 'translate(-50%, -50%) scale(1)' }, { opacity: 0, transform: 'translate(-50%, -50%) scale(.86)' }], { duration: 140, fill: 'forwards' });
    box.remove();
  }

  // ------------------------------------------------------------ イベント再生

  function findVmUnit(p, spot, uid) {
    return P(p).spots[spot]?.find((u) => u.uid === uid) || null;
  }

  async function show(e) {
    switch (e.t) {
      case 'turn': {
        vm.turn = e.turn;
        renderTopScore(vm.board);
        sfx('turn');
        const label = e.turn >= RULES.turns ? `最終ターン ${e.turn}/${RULES.turns}` : `ターン ${e.turn}/${RULES.turns}`;
        setLog(e.turn >= RULES.turns ? '最終ターン！勝負を決めよう' : `ターン ${e.turn}：カードを出したいスポットに予約しよう`);
        await banner(label, e.turn >= RULES.turns ? 'final' : 'me');
        break;
      }
      case 'energy':
        P(e.p).energy = e.energy;
        P(e.p).maxEnergy = e.max;
        if (e.p === 0) renderGems();
        break;
      case 'draw':
        P(e.p).deckN = e.deck;
        P(e.p).handN = e.hand;
        renderCounts();
        if (e.p === 0) {
          P(0).hand.push({ ...e.card });
          renderHand(e.card.k);
          sfx('draw');
          await wait(160);
        }
        break;
      case 'play': {
        P(e.p).energy = e.energy;
        if (e.p === 0) {
          P(0).hand = P(0).hand.filter((c) => c.k !== e.card.k);
          renderGems();
          renderHand();
        } else {
          P(1).handN = Math.max(0, P(1).handN - 1);
          renderCounts();
        }
        const m = CARD_MAP[e.card.id];
        const spName = e.spot !== null ? SPOT_MAP[st.spots[e.spot].id].name : '全スポット';
        setLog(`${who(e.p)}：「${m.name}」→ ${spName}`);
        sfx(m.type === 'spell' ? 'spell' : 'play');
        const col = e.spot !== null ? spotEl(e.spot) : null;
        col?.classList.add('aim');
        if (e.p === 1 || m.type === 'spell') {
          await revealCard(e.card, e.p);
        } else {
          await wait(140);
        }
        col?.classList.remove('aim');
        break;
      }
      case 'summon': {
        P(e.p).spots[e.spot].push({ ...e.unit });
        renderSpot(e.spot, { board: vm.board }, e.unit.uid);
        if (e.token) sfx('play');
        await wait(e.token ? 180 : 220);
        break;
      }
      case 'spotTrigger': {
        const col = spotEl(e.spot);
        const card = col?.querySelector('.sp-card');
        flash(card, 'glow');
        popupOn(card, esc(e.label), 'tag gold');
        sfx('buff');
        await wait(240);
        break;
      }
      case 'buff': {
        const u = findVmUnit(e.p, e.spot, e.uid);
        if (u) {
          u.power = e.power;
          renderSpot(e.spot, { board: vm.board });
        }
        const elm = unitEl(e.uid);
        flash(elm, 'glow');
        popupOn(elm || spotEl(e.spot), `+${e.n}`, 'buff');
        sfx('buff');
        await wait(170);
        break;
      }
      case 'debuff': {
        const u = findVmUnit(e.p, e.spot, e.uid);
        if (u) {
          u.power = e.power;
          renderSpot(e.spot, { board: vm.board });
        }
        const elm = unitEl(e.uid);
        shake(elm);
        flash(elm, 'hurt');
        popupOn(elm || spotEl(e.spot), `-${e.n}`, 'dmg');
        sfx('hit');
        await wait(170);
        break;
      }
      case 'guardBlock': {
        const elm = unitEl(e.uid);
        popupOn(elm || spotEl(e.spot), '鉄壁ガード', 'tag blue');
        sfx('block');
        await wait(210);
        break;
      }
      case 'destroy': {
        const elm = unitEl(e.uid);
        sfx('death');
        popupOn(elm || spotEl(e.spot), '退場！', 'tag purple');
        if (elm) {
          await anim(elm, [
            { transform: 'scale(1)', opacity: 1 },
            { transform: 'scale(.35) rotate(10deg)', opacity: 0 },
          ], { duration: 280, easing: 'ease-in', fill: 'forwards' });
        }
        P(e.p).spots[e.spot] = P(e.p).spots[e.spot].filter((u) => u.uid !== e.uid);
        renderSpot(e.spot, { board: vm.board });
        await wait(120);
        break;
      }
      case 'move': {
        P(e.p).spots[e.from] = P(e.p).spots[e.from].filter((u) => u.uid !== e.uid);
        P(e.p).spots[e.to].push({ ...e.unit });
        renderSpot(e.from, { board: vm.board });
        renderSpot(e.to, { board: vm.board }, e.uid);
        sfx('swipe');
        popupOn(unitEl(e.uid) || spotEl(e.to), '移動！', 'tag gold');
        await wait(220);
        break;
      }
      case 'nextEnergy': {
        const anchor = e.p === 0 ? Q('.bt-bar.me') : Q('.bt-bar.op');
        popupOn(anchor, `次T Pt+${e.n}`, 'tag blue');
        sfx('buff');
        await wait(190);
        break;
      }
      case 'kw': {
        const u = findVmUnit(e.p, e.spot, e.uid);
        if (u && !u.kw.includes(e.kw)) {
          u.kw.push(e.kw);
          renderSpot(e.spot, { board: vm.board });
        }
        popupOn(unitEl(e.uid) || spotEl(e.spot), KEYWORDS[e.kw].name, 'tag gold');
        sfx('buff');
        await wait(190);
        break;
      }
      case 'scores': {
        const prev = vm.board;
        vm.board = e.board;
        renderTopScore(vm.board);
        for (const si of SPOTS) {
          const oldChem = prev?.spots?.[si]?.chem0?.bonus || 0;
          const newChem = e.board.spots[si].chem0.bonus;
          renderSpot(si, { board: vm.board });
          if (newChem > oldChem) {
            const scEl = Q(`[data-sc="0-${si}"]`);
            sfx('like');
            popupOn(scEl, `💖 相性 +${newChem}`, 'tag pink');
            const c = centerOf(scEl, root);
            burst(fx, c.x, c.y, { n: 10, cls: 'spark pink', spread: 54, life: 680 });
          }
        }
        break;
      }
      case 'end':
        break;
      default:
        break;
    }
  }

  async function runEvents(fn) {
    const evs = fn();
    for (const e of evs) {
      if (!alive) return;
      await show(e);
    }
    if (!alive) return;
    vm = vmFrom(st);
    renderAll();
  }

  // ------------------------------------------------------------ 予約操作・ターン進行

  function selectCard(k) {
    sel = sel === k ? null : k;
    if (sel) sfx('select');
    renderHand();
    renderTargets();
    renderSel();
  }

  function stagePlay(card, spot) {
    const s = cardStats(card.id, card.sup);
    plans.push({ k: card.k, card, spot, cost: s.cost });
    sel = null;
    sfx(s.type === 'spell' ? 'spell' : 'play');
    const spName = spot !== null ? SPOT_MAP[st.spots[spot].id].name : '全体';
    setLog(`予約：「${s.name}」→ ${spName}（タップで取消）`);
    renderAll();
  }

  function unstage(idx) {
    if (phase !== 'plan' || busy) return;
    if (idx < 0 || idx >= plans.length) return;
    const removed = plans.splice(idx, 1)[0];
    sfx('undo');
    setLog(`「${CARD_MAP[removed.card.id].name}」を手札にもどしました`);
    renderAll();
  }

  function clearPlans() {
    if (phase !== 'plan' || busy || !plans.length) return;
    plans = [];
    sel = null;
    sfx('undo');
    setLog('予約をすべて取り消しました');
    renderAll();
  }

  async function commitTurn() {
    if (phase !== 'plan' || busy) return;
    busy = true;
    phase = 'resolve';
    sel = null;
    const myPlans = plans.map((x) => ({ k: x.k, spot: x.spot }));
    const cpuPlans = planTurn(st, 1, cpu.level);
    plans = [];
    renderAll();
    sfx('tap');
    await banner(vm.turn >= RULES.turns ? '最終ターン オープン！' : 'オープン！', 'op');
    if (!alive) return;
    await runEvents(() => resolveTurn(st, [myPlans, cpuPlans]));
    if (!alive) return;
    if (st.winner !== null) {
      await finish();
      return;
    }
    await wait(240);
    if (!alive) return;
    await runEvents(() => beginTurn(st));
    if (!alive) return;
    phase = 'plan';
    busy = false;
    renderAll();
  }

  async function finish() {
    if (phase === 'over') return;
    phase = 'over';
    busy = true;
    sel = null;
    plans = [];
    renderAll();
    const w = st.winner;
    if (!alive) return;
    await wait(320);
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
    await anim(box, [
      { transform: 'translate(-50%, -50%) scale(.3) rotate(-8deg)', opacity: 0 },
      { transform: 'translate(-50%, -50%) scale(1) rotate(-4deg)', opacity: 1 },
    ], { duration: 380, easing: 'cubic-bezier(.2,.9,.3,1.4)', raw: true });
    if (w === 0) {
      const r = root.getBoundingClientRect();
      burst(fx, r.width / 2, r.height / 2, { n: 26, spread: r.width * 0.55, life: 1100 });
    }
    await new Promise((r) => setTimeout(r, 1500));
    if (!alive) return;
    app.battleDone({ cpu, mode, winner: w, st, deck, surrendered });
  }

  // ------------------------------------------------------------ スポット詳細・メニュー

  function showSpotSheet(si) {
    const def = SPOT_MAP[st.spots[si].id];
    const pv = previewState();
    const b = pv.board.spots[si];
    const c0 = fmtChem(b.chem0) || 'なし';
    const c1 = fmtChem(b.chem1) || 'なし';
    openSheet(`<div class="spot-detail" style="--sc:${def.color}">
      <div class="sd-head"><span class="sd-em">${def.emoji}</span><div><h2>${esc(def.name)}</h2><p>${esc(def.desc)}</p></div></div>
      <div class="sd-scores">
        <div class="me"><span>あなた</span><b>${b.p0}</b><small>相性：${c0}</small></div>
        <div class="op"><span>${esc(cpu.name)}</span><b>${b.p1}</b><small>相性：${c1}</small></div>
      </div>
      <p class="muted small">同じ趣味タグを 2 人そろえると +${RULES.pairBonus[2]}、3 人で +${RULES.pairBonus[3]}（1 スポット最大 ${RULES.slotsPerSpot} 人）</p>
      <button class="btn primary wide" type="button" data-x>とじる</button>
    </div>`, { label: def.name });
  }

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
        plans = [];
        if (alive) await runEvents(() => surrender(st, 0));
        finish();
      }
    });
  }

  function showRules() {
    return openSheet(`<h2>3 デートスポット対決のルール</h2>
      <div class="howto">
        <p><b>全 ${RULES.turns} ターン</b>終了時に、<b>3 つのデートスポット</b>のうち多くを制圧した方の勝ち！（同数なら合計魅力で決着）</p>
        <p>毎ターン<b>アプローチPt</b>が 1 → 2 → 3 → 4 → 5 と増えます。手札を選んで出したいスポットをタップすると<b>予約</b>されます（予約したメンバーはタップで取り消しOK）。</p>
        <p><b>「アピール！」</b>を押すと、相手と<b>同時公開</b>で結果が決まります。</p>
        <p><b>💖 相性マッチ</b>：同じスポットに<b>同じ趣味タグ（☕/🍸/🏃/✨/💼）が 2 人で魅力 +${RULES.pairBonus[2]}、3 人で +${RULES.pairBonus[3]}</b>！</p>
        <p>スポット名をタップすると、その場所のルールとスコア内訳が見られます。</p>
      </div>
      <button class="btn primary wide" type="button" data-x>わかった</button>`, { label: '対戦のルール' });
  }

  // ------------------------------------------------------------ 入力イベント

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

  root.addEventListener('click', (e) => {
    // 予約イベントチップの取消
    const un = e.target.closest('[data-unstage]');
    if (un) {
      unstage(+un.dataset.unstage);
      return;
    }
    // 予約メンバーの取消
    const stg = e.target.closest('.sp-unit[data-staged]');
    if (stg) {
      unstage(+stg.dataset.staged);
      return;
    }

    const a = e.target.closest('[data-act]');
    if (a) {
      const act = a.dataset.act;
      if (act === 'end') {
        commitTurn();
      } else if (act === 'clear-plan') {
        clearPlans();
      } else if (act === 'menu') {
        sfx('tap');
        openMenu();
      } else if (act === 'detail') {
        const cur = selected();
        if (cur) showCardDetail(cur.card.id, cur.card.sup);
      } else if (act === 'stage-global') {
        const cur = selected();
        if (cur && phase === 'plan' && !busy) {
          const ts = legalTargets(st, 0, cur.hi, stagedUnitCounts(), energyLeft());
          if (ts.some((x) => x.kind === 'global')) stagePlay(cur.card, null);
        }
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
      selectCard(hc.dataset.k);
      return;
    }

    // スポットタップ（カード選択中なら配置・発動予約、未選択なら詳細表示）
    const col = e.target.closest('.spot-col');
    if (col) {
      const si = +col.dataset.spot;
      const cur = selected();
      if (cur && phase === 'plan' && !busy) {
        const ts = legalTargets(st, 0, cur.hi, stagedUnitCounts(), energyLeft());
        const hit = ts.find((x) => x.kind === 'spot' && x.spot === si);
        if (hit) {
          stagePlay(cur.card, si);
          return;
        }
        const s = cardStats(cur.card.id, cur.card.sup);
        sfx('error');
        if (s.cost > energyLeft()) toast('アプローチPtが足りません');
        else if (s.type === 'spell' && s.target !== 'spot') toast('「予約する」ボタンから発動をセットしてね');
        else toast('このスポットは満員（3人まで）です');
        return;
      }

      const uEl = e.target.closest('.sp-unit[data-uid]');
      if (uEl) {
        const uid = +uEl.dataset.uid;
        const found = [...P(0).spots[si], ...P(1).spots[si]].find((u) => u.uid === uid);
        if (found) {
          sfx('tap');
          showCardDetail(found.id, found.sup, { unit: found });
          return;
        }
      }

      if (e.target.closest('[data-spot-info]')) {
        sfx('tap');
        showSpotSheet(si);
      }
      return;
    }

    if (e.target.closest('[data-rival]') && phase !== 'over') {
      say(cpu.lines.start, 1800);
    }
  });

  const onResize = () => layoutHand();
  window.addEventListener('resize', onResize);

  // ------------------------------------------------------------ 開始演出

  (async () => {
    renderAll();
    [...handRow.children].forEach((c, i) => {
      anim(c, [{ transform: 'translateY(50px) scale(.65)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 280, delay: 70 * i, easing: 'ease-out', fill: 'backwards' });
    });
    say(cpu.lines.start, 2400);
    if (!app.s.tips.battle) {
      app.s.tips.battle = true;
      app.save();
      const sh = showRules();
      await sh.closed;
    } else {
      await wait(460);
    }
    if (!alive) return;
    await runEvents(() => beginTurn(st));
    if (!alive) return;
    phase = 'plan';
    busy = false;
    renderAll();
  })();

  return {
    unmount() {
      alive = false;
      clearTimeout(sayTimer);
      window.removeEventListener('resize', onResize);
    },
  };
}
