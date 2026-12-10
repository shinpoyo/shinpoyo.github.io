// CPU バトル：ライバルえらび（マッチングアプリのメッセージ・プロフィール一覧風）

import { RULES } from '../rules.js';
import { CPUS } from '../cpus.js';
import { CARD_MAP } from '../cards.js';
import { buildDeck } from '../deck.js';
import { photoHTML } from '../art.js';
import { thumbCard } from '../ui/cardview.js';
import { ICON } from '../ui/icons.js';
import { esc, openSheet } from '../ui/dom.js';
import { sfx } from '../audio.js';
import { curveHTML, tagsHTML } from './deck.js';

const LEVEL = { easy: 'やさしい', normal: 'ふつう', hard: 'つよい' };

export function starsHTML(n, max = 5) {
  return `<span class="stars" aria-label="むずかしさ ${n}">${Array.from({ length: max }, (_, i) => `<i class="${i < n ? 'on' : ''}">${ICON.star}</i>`).join('')}</span>`;
}

export function cpuFace(cpu, cls = '') {
  return `<div class="cpu-face ${cls}" style="--cc:${cpu.color}">${photoHTML(cpu.art, { eager: true })}</div>`;
}

export default function selectScreen(root, params, app) {
  const s = app.s;
  const ctx = app.deckCtx('free');
  if (!ctx) {
    app.go('title');
    return {};
  }

  const item = (c, i) => {
    const open = app.isUnlocked(c);
    const won = s.beaten.includes(c.id);
    const rw = CARD_MAP[c.reward];
    return `<button class="cpu-card${open ? '' : ' locked'}${won ? ' won' : ''}" type="button" data-cpu="${c.id}" style="--cc:${c.color}"${open ? '' : ' aria-disabled="true"'}>
      ${cpuFace(c)}
      <div class="cpu-body">
        <div class="cpu-name"><b>${esc(c.name)}</b>${c.age ? `<span class="cpu-age">${c.age}</span>` : ''}<small>${esc(c.title)}</small></div>
        <div class="cpu-sub">${starsHTML(c.stars)}${c.area ? `<span class="cpu-area">${ICON.pin}${esc(c.area)}</span>` : ''}</div>
        <p>${open ? esc(c.desc) : `${esc(CPUS[i - 1].name)}に勝つと挑戦できます`}</p>
        ${open && rw ? `<p class="cpu-rw">${ICON.trophy}<span>${won ? 'ごほうび獲得ずみ' : `勝つと「${esc(rw.name)}」が出会いに出る`}</span></p>` : ''}
      </div>
      ${won ? `<span class="won-mark">${ICON.check}勝利</span>` : ''}
      ${open ? '' : `<span class="lock">${ICON.lock}</span>`}
    </button>`;
  };

  root.innerHTML = `
    <header class="hdr">
      <button class="icon-btn" type="button" data-act="back" aria-label="タイトルへ">${ICON.back}</button>
      <h1>CPUバトル<small>「${esc(ctx.name)}」で戦う</small></h1>
      <button class="icon-btn" type="button" data-act="deck" aria-label="デッキを見る">${ICON.deck}</button>
    </header>
    <div class="scroll"><div class="cpu-list">${CPUS.map(item).join('')}</div></div>`;

  function openVs(cpu) {
    const deck = buildDeck(ctx.pool, ctx.keys);
    const real = deck.filter((c) => !c.filler);
    const won = s.beaten.includes(cpu.id);
    const rw = CARD_MAP[cpu.reward];
    const inner = `<div class="vs">
      <div class="vs-head" style="--cc:${cpu.color}">
        ${cpuFace(cpu, 'xl')}
        <div>
          <p class="vs-title">${esc(cpu.title)}${cpu.area ? ` ・ ${esc(cpu.area)}` : ''}</p>
          <h2>${esc(cpu.name)}${cpu.age ? ` <small>${cpu.age}</small>` : ''}</h2>
          ${starsHTML(cpu.stars)}
          <p class="vs-meta">${RULES.turns} ターン・${RULES.spots} スポット対決 ・ 強さ「${LEVEL[cpu.level]}」</p>
        </div>
      </div>
      <p class="bubble">${esc(cpu.lines.start)}</p>
      <p class="vs-desc">${esc(cpu.desc)}</p>
      ${rw ? `<div class="vs-reward">${thumbCard(rw.id)}<p>${won ? 'ごほうびはもう獲得しています。' : `<b>はじめて勝つと</b>「${esc(rw.name)}」が出会いに出るようになり、次の相手があらわれます。`}</p></div>` : ''}
      <div class="vs-deck"><p><b>あなたのデッキ</b> ${real.length} 枚${real.length < RULES.deckSize ? `＋新人タロウ ${RULES.deckSize - real.length} 枚` : ''}</p>${curveHTML(deck)}${tagsHTML(deck)}</div>
      <button class="btn primary wide xl" type="button" data-go>${ICON.sword}デート対決へ！</button>
    </div>`;
    const sh = openSheet(inner, { cls: 'vs-wrap', label: `${cpu.name}と対戦` });
    sh.el.querySelector('[data-go]').addEventListener('click', async () => {
      sfx('tap');
      await sh.close();
      app.toBattle(cpu, 'free');
    });
  }

  root.addEventListener('click', (e) => {
    const b = e.target.closest('[data-act]');
    if (b) {
      sfx('tap');
      if (b.dataset.act === 'back') app.go('title');
      if (b.dataset.act === 'deck') app.go('deck', { from: 'select', mode: 'free' });
      return;
    }
    const c = e.target.closest('[data-cpu]');
    if (!c) return;
    const cpu = CPUS.find((x) => x.id === c.dataset.cpu);
    if (!app.isUnlocked(cpu)) {
      sfx('error');
      return;
    }
    sfx('tap');
    openVs(cpu);
  });
  return {};
}
