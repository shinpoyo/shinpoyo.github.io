// デート対決：ライバル選択（選んだら「今日のデート場所＆3人選出画面」へ進む）

import { CPUS } from '../cpus.js';
import { CARD_MAP } from '../cards.js';
import { TAGS, HERO_MAP } from '../rules.js';
import { photoHTML } from '../art.js';
import { ICON } from '../ui/icons.js';
import { esc } from '../ui/dom.js';
import { sfx } from '../audio.js';

export function starsHTML(n, max = 5) {
  return `<span class="stars" aria-label="むずかしさ ${n}">${Array.from({ length: max }, (_, i) => `<i class="${i < n ? 'on' : ''}">${ICON.star}</i>`).join('')}</span>`;
}

export function cpuFace(cpu, cls = '') {
  return `<div class="cpu-face ${cls}" style="--cc:${cpu.color}">${photoHTML(cpu.art, { eager: true })}</div>`;
}

export default function selectScreen(root, params, app) {
  const s = app.s;
  const ctx = app.partyCtx('free');
  if (!ctx) {
    app.go('title');
    return {};
  }
  const hero = HERO_MAP[ctx.heroId];

  const item = (c, i) => {
    const open = app.isUnlocked(c);
    const won = s.beaten.includes(c.id);
    const rw = CARD_MAP[c.reward];
    const t = TAGS[c.tag];
    return `<button class="cpu-card${open ? '' : ' locked'}${won ? ' won' : ''}" type="button" data-cpu="${c.id}" style="--cc:${c.color}"${open ? '' : ' aria-disabled="true"'}>
      ${cpuFace(c)}
      <div class="cpu-body">
        <div class="cpu-name"><b>${esc(c.name)}</b>${c.age ? `<span class="cpu-age">${c.age}</span>` : ''}<small>${esc(c.title)}</small></div>
        <div class="cpu-sub">${starsHTML(c.stars)}${t ? `<span class="cpu-area">${t.emoji}${t.name}</span>` : ''}${c.area ? `<span class="cpu-area">${ICON.pin}${esc(c.area)}</span>` : ''}</div>
        <p>${open ? esc(c.desc) : `${esc(CPUS[i - 1].name)}に勝つと挑戦できます`}</p>
        ${open && rw ? `<p class="cpu-rw">${ICON.trophy}<span>${won ? 'ごほうび解放ずみ' : `初勝利で「${esc(rw.name)}」が出会いに出る`}</span></p>` : ''}
      </div>
      ${won ? `<span class="won-mark">${ICON.check}勝利</span>` : ''}
      ${open ? '' : `<span class="lock">${ICON.lock}</span>`}
    </button>`;
  };

  root.innerHTML = `
    <header class="hdr">
      <button class="icon-btn" type="button" data-act="back" aria-label="タイトルへ">${ICON.back}</button>
      <h1>ライバルをえらぶ<small>${esc(hero?.name || '')}チーム（候補 ${ctx.pool.length} 人）から 3 人選出</small></h1>
      <button class="icon-btn" type="button" data-act="deck" aria-label="マッチ候補を見る">${ICON.deck}</button>
    </header>
    <div class="scroll"><div class="cpu-list">${CPUS.map(item).join('')}</div></div>`;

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
    app.toPartyPick(cpu, 'free');
  });
  return {};
}
