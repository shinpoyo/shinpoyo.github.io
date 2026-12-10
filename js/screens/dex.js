// カード図鑑：出会ったカード・獲得したカード・SUPER LIKE したカード

import { COLLECTIBLE } from '../cards.js';
import { CPUS } from '../cpus.js';
import { RARITIES } from '../rules.js';
import { thumbCard, unknownCard } from '../ui/cardview.js';
import { showCardDetail } from '../ui/detail.js';
import { ICON } from '../ui/icons.js';
import { toast, pressable } from '../ui/dom.js';
import { sfx } from '../audio.js';

export default function dexScreen(root, params, app) {
  const s = app.s;
  let tab = 'all';
  const list = [...COLLECTIBLE].sort((a, b) =>
    RARITIES[a.rarity].rank - RARITIES[b.rarity].rank || a.cost - b.cost || (a.type === b.type ? 0 : a.type === 'unit' ? -1 : 1));

  const seen = (id) => !!(s.dex.seen[id] || s.dex.got[id]);
  const nSeen = list.filter((c) => seen(c.id)).length;
  const nGot = list.filter((c) => s.dex.got[c.id]).length;
  const nSup = list.filter((c) => s.dex.sup[c.id]).length;

  root.innerHTML = `
    <header class="hdr">
      <button class="icon-btn" type="button" data-act="back" aria-label="タイトルへ">${ICON.back}</button>
      <h1>カード図鑑<small>出会った ${nSeen} ・ 獲得 ${nGot} ・ SUPER ${nSup} ／ ${list.length} 種</small></h1>
    </header>
    <div class="tabs" role="tablist">
      <button type="button" role="tab" data-tab="all" aria-selected="true">すべて</button>
      <button type="button" role="tab" data-tab="got" aria-selected="false">${ICON.heart}獲得</button>
      <button type="button" role="tab" data-tab="sup" aria-selected="false">${ICON.star}SUPER</button>
    </div>
    <div class="scroll"><div class="card-grid dex" data-grid></div></div>`;

  const grid = root.querySelector('[data-grid]');

  function rewardOwner(id) {
    return CPUS.find((c) => c.reward === id);
  }

  function render() {
    const items = list.filter((c) => (tab === 'all' ? true : tab === 'got' ? s.dex.got[c.id] : s.dex.sup[c.id]));
    if (!items.length) {
      grid.innerHTML = `<p class="empty-note">${tab === 'sup' ? 'SUPER LIKE したカードはまだありません。' : 'まだありません。スワイプチャレンジでカードと出会おう！'}</p>`;
      return;
    }
    grid.innerHTML = items
      .map((c) => {
        if (!seen(c.id)) {
          const locked = c.reward && !s.unlocked.includes(c.id);
          return unknownCard(c.id, { locked, attrs: `data-unknown="1"${locked ? ' data-locked="1"' : ''}` });
        }
        const marks = `<span class="dx-marks">${s.dex.got[c.id] ? `<i class="g">${ICON.heart}</i>` : ''}${s.dex.sup[c.id] ? `<i class="s">${ICON.star}</i>` : ''}</span>`;
        return thumbCard(c.id, false, { extra: marks, attrs: 'role="button" tabindex="0"' });
      })
      .join('');
  }

  pressable(grid, '.card', {
    tap: (t) => {
      const id = t.dataset.id;
      if (t.dataset.unknown) {
        sfx('error');
        if (t.dataset.locked) {
          const o = rewardOwner(id);
          toast(o ? `${o.name}に勝つと出会えるようになります` : 'まだ出会えません');
        } else {
          toast('まだ出会っていないカードです');
        }
        return;
      }
      sfx('tap');
      showCardDetail(id, false, { toggle: true });
    },
  });

  root.addEventListener('click', (e) => {
    const t = e.target.closest('[data-tab]');
    if (t) {
      tab = t.dataset.tab;
      for (const b of root.querySelectorAll('[data-tab]')) b.setAttribute('aria-selected', b === t);
      sfx('tap');
      render();
      return;
    }
    if (e.target.closest('[data-act="back"]')) {
      sfx('tap');
      app.go('title');
    }
  });

  render();
  return {};
}
