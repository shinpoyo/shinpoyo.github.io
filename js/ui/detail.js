// カードの詳細（プロフィール詳細シート）。見るだけで、選んだことにはならない

import { CARD_MAP, cardStats } from '../cards.js';
import { KEYWORDS, RARITIES, ROLES, STATUS } from '../rules.js';
import { describe, superText } from '../text.js';
import { bigCard, ROLE_LABEL } from './cardview.js';
import { ICON, KW_ICON } from './icons.js';
import { openSheet, esc } from './dom.js';

function kwRows(kw) {
  if (!kw.length) return '';
  return `<div class="kw-list">${kw
    .map((k) => `<div class="kw-row"><span class="k">${KW_ICON[k]}${KEYWORDS[k].name}</span><p>${esc(KEYWORDS[k].desc)}</p></div>`)
    .join('')}</div>`;
}

/**
 * @param {string} id
 * @param {boolean} sup
 * @param {object} [o]
 * @param {object} [o.unit] 場にいるユニット（いまの数字を出す）
 * @param {boolean} [o.toggle] SUPER LIKE 版を見くらべるボタン
 * @param {string} [o.note] 下に出す一言
 */
export function showCardDetail(id, sup = false, o = {}) {
  const c = CARD_MAP[id];
  let showSup = sup;
  const render = () => {
    const d = describe(id, showSup || (o.unit ? o.unit.sup : false));
    const kw = o.unit ? [...new Set([...d.kw, ...o.unit.kw])] : d.kw;
    const s = cardStats(id, showSup);
    const now = o.unit
      ? `<div class="now">いま：攻撃 ${o.unit.atk}・耐久 ${o.unit.hp}/${o.unit.maxHp}${o.unit.frozen ? `・<span title="${esc(STATUS.frozen.desc)}">凍結中</span>` : ''}${o.unit.shield ? '・バリアあり' : ''}</div>`
      : '';
    const tags = c.tags?.length
      ? `<div class="tag-row">${c.tags.map((t) => `<span class="htag">#${esc(t)}</span>`).join('')}</div>`
      : '';
    const supInfo = c.sl && !o.unit
      ? `<div class="sup-box">${ICON.star}<div>${showSup ? 'SUPER LIKE 版' : 'SUPER LIKE で獲得すると'}<br><span>${esc(superText(id))}</span></div>${o.toggle !== false && !sup ? `<button class="btn gold" type="button" data-toggle>${showSup ? 'もとにもどす' : '強化後を見る'}</button>` : ''}</div>`
      : '';
    return `<div class="detail">
      ${bigCard(id, showSup || (o.unit ? o.unit.sup : false))}
      ${tags}
      <div class="meta">
        <span class="pill rr r-${c.rarity}">${c.rarity}・${RARITIES[c.rarity].name}</span>
        <span class="pill rc role-${c.role}">${ROLE_LABEL[c.role]}：${esc(ROLES[c.role].desc)}</span>
        <span class="pill">${s.type === 'unit' ? 'プロフィール' : 'イベント'}・コスト ${s.cost}</span>
      </div>
      ${now}
      ${kwRows(kw)}
      ${supInfo}
      ${o.note ? `<p class="note">${o.note}</p>` : ''}
    </div>`;
  };
  const sh = openSheet(render(), { cls: 'detail-wrap', label: `${c.name} のプロフィール` });
  sh.el.addEventListener('click', (e) => {
    if (e.target.closest('[data-toggle]')) {
      showSup = !showSup;
      sh.body.innerHTML = render();
    }
  });
  return sh;
}
