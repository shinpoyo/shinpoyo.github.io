// カードの見た目（HTML の文字列を返す）
// 大きいカード（出会い・詳細）／小さいカード（一覧・手札）／場のユニット／カードの裏

import { CARD_MAP, cardStats } from '../cards.js';
import { describe, superText, sortKw } from '../text.js';
import { KEYWORDS } from '../rules.js';
import { spriteSVG } from '../art.js';
import { ICON, KW_ICON } from './icons.js';
import { esc } from './dom.js';

export const ROLE_LABEL = { atk: '攻撃', def: '防御', sup: '補助', spl: '呪文' };

function statsOf(id, sup) {
  const base = cardStats(id, false);
  const s = cardStats(id, sup);
  return {
    s,
    base,
    up: { atk: s.atk > base.atk, hp: s.hp > base.hp, cost: s.cost < base.cost },
  };
}

/** 効果の 1 行。「登場時：」などを見出しにして、数字を太くする */
function fmtLine(line) {
  return esc(line)
    .replace(/^(登場時|倒れたとき|ターン開始時)：/, '<em>$1</em>')
    .replace(/(\d+)/g, '<strong>$1</strong>');
}

export function kwChip(k, up = false) {
  return `<span class="kw${up ? ' up' : ''}">${KW_ICON[k]}<b>${KEYWORDS[k].name}</b></span>`;
}

const statBadges = (s, up) =>
  `<div class="st atk${up.atk ? ' up' : ''}">${ICON.sword}<b>${s.atk}</b></div>` +
  `<div class="st hp${up.hp ? ' up' : ''}">${ICON.heart}<b>${s.hp}</b></div>`;

/**
 * 大きいカード
 * @param {string} id
 * @param {boolean} sup SUPER LIKE 版
 * @param {object} [o]
 * @param {boolean} [o.superHint] SUPER LIKE で何が強くなるかを下に出す
 * @param {boolean} [o.quote] ひとことを出す（既定 true）
 * @param {string} [o.cls]
 */
export function bigCard(id, sup = false, o = {}) {
  const c = CARD_MAP[id];
  const { s, base, up } = statsOf(id, sup);
  const d = describe(id, sup);
  const newKw = d.kw.filter((k) => !base.kw.includes(k));
  const len = d.lines.join('').length + d.kw.length * 5 + (o.quote === false ? 0 : 8);
  const dense = len > 40 ? ' dense' : '';
  const quote = o.quote !== false && c.quote ? `<p class="quote">「${esc(c.quote)}」</p>` : '';
  const hint = o.superHint && c.sl
    ? `<div class="slb">${ICON.star}<span><small>SUPER LIKE なら</small>${esc(superText(id))}</span></div>`
    : '';
  return `<div class="card big r-${c.rarity} role-${c.role}${sup ? ' is-sup' : ''}${o.cls ? ` ${o.cls}` : ''}" data-id="${id}"${sup ? ' data-sup="1"' : ''}>
  <div class="cf">
    <div class="art">${spriteSVG(c.art)}</div>
    <div class="cost${up.cost ? ' up' : ''}"><b>${s.cost}</b></div>
    <div class="rar">${c.rarity}</div>
    ${sup ? `<div class="supmark">${ICON.star}</div>` : ''}
    <div class="nm"><i>${ROLE_LABEL[c.role]}</i><b>${esc(c.name)}</b></div>
    <div class="tx${dense}">
      ${d.kw.length ? `<div class="kws">${d.kw.map((k) => kwChip(k, newKw.includes(k))).join('')}</div>` : ''}
      ${d.lines.map((l) => `<p>${fmtLine(l)}</p>`).join('')}
      ${!d.kw.length && !d.lines.length ? '<p class="plain">とくべつな能力はない</p>' : ''}
      ${quote}
    </div>
    ${hint}
    ${s.type === 'unit' ? statBadges(s, up) : ''}
  </div>
</div>`;
}

/** 小さいカード（獲得一覧・デッキ・図鑑） */
export function thumbCard(id, sup = false, o = {}) {
  const c = CARD_MAP[id];
  const { s, up } = statsOf(id, sup);
  const kw = sortKw(s.kw);
  const n = [...c.name].length;
  const nameCls = n >= 7 ? ' xl' : n >= 6 ? ' l' : '';
  return `<div class="card thumb r-${c.rarity} role-${c.role}${sup ? ' is-sup' : ''}${o.cls ? ` ${o.cls}` : ''}" data-id="${id}"${o.attrs ? ` ${o.attrs}` : ''}>
  <div class="cf">
    <div class="art">${spriteSVG(c.art)}</div>
    <div class="cost${up.cost ? ' up' : ''}"><b>${s.cost}</b></div>
    <div class="rar">${c.rarity}</div>
    ${sup ? `<div class="supmark">${ICON.star}</div>` : ''}
    <div class="nm${nameCls}"><b>${esc(c.name)}</b></div>
    ${kw.length ? `<div class="kwi">${kw.map((k) => `<i>${KW_ICON[k]}</i>`).join('')}</div>` : ''}
    ${s.type === 'unit' ? statBadges(s, up) : '<div class="spl">呪文</div>'}
    ${o.extra || ''}
  </div>
</div>`;
}

/** 図鑑でまだ出会っていないカード */
export function unknownCard(id, o = {}) {
  const c = CARD_MAP[id];
  return `<div class="card thumb unknown r-${c.rarity}" data-id="${id}"${o.attrs ? ` ${o.attrs}` : ''}>
  <div class="cf">
    <div class="art"><span class="q">${o.locked ? ICON.lock : '?'}</span></div>
    <div class="nm"><b>？？？</b></div>
  </div>
</div>`;
}

/** カードの裏 */
export function cardBack(cls = '') {
  return `<div class="card back${cls ? ` ${cls}` : ''}"><div class="cf"><div class="cb">
    <span class="cb-ico l">${ICON.heart}</span><span class="cb-ico s">${ICON.star}</span><span class="cb-ico n">${ICON.x}</span>
    <b>SWIPE<br>DECK</b></div></div></div>`;
}

/** 手札のカード */
export function handCard(card, o = {}) {
  const extra = o.cls || '';
  return thumbCard(card.id, card.sup, {
    cls: `hand${extra ? ` ${extra}` : ''}`,
    attrs: `data-k="${esc(card.k)}" role="button" tabindex="0" aria-label="${esc(CARD_MAP[card.id].name)}"`,
  });
}

/**
 * 場のユニット
 * @param {object} u engine の snap() の形
 */
export function unitTile(u) {
  const c = CARD_MAP[u.id];
  const base = cardStats(u.id, u.sup);
  const kw = sortKw(u.kw);
  const atkCls = u.atk > base.atk ? ' up' : u.atk < base.atk ? ' down' : '';
  const hpCls = u.hp < u.maxHp ? ' hurt' : u.maxHp > base.hp ? ' up' : '';
  const n = [...u.name].length;
  return `<div class="unit r-${c.rarity} role-${c.role}${u.sup ? ' is-sup' : ''}${u.frozen ? ' frozen' : ''}${u.shield ? ' shielded' : ''}" data-uid="${u.uid}">
  <div class="art">${spriteSVG(c.art)}</div>
  <div class="nm${n >= 6 ? ' l' : ''}">${esc(u.name)}</div>
  <div class="kwi">${kw.map((k) => `<i data-kw="${k}">${KW_ICON[k]}</i>`).join('')}</div>
  ${u.sup ? `<div class="supmark">${ICON.star}</div>` : ''}
  <div class="st atk${atkCls}">${ICON.sword}<b>${u.atk}</b></div>
  <div class="st hp${hpCls}">${ICON.heart}<b>${u.hp}</b></div>
  <div class="ice">${ICON.snow}</div>
</div>`;
}

/** 場のユニットの数字・状態だけを書きかえる（アニメーション中の要素をこわさない） */
export function patchUnit(elm, u) {
  const base = cardStats(u.id, u.sup);
  const atk = elm.querySelector('.st.atk');
  const hp = elm.querySelector('.st.hp');
  atk.querySelector('b').textContent = u.atk;
  hp.querySelector('b').textContent = u.hp;
  atk.classList.toggle('up', u.atk > base.atk);
  atk.classList.toggle('down', u.atk < base.atk);
  hp.classList.toggle('hurt', u.hp < u.maxHp);
  hp.classList.toggle('up', u.hp >= u.maxHp && u.maxHp > base.hp);
  elm.classList.toggle('frozen', !!u.frozen);
  elm.classList.toggle('shielded', !!u.shield);
  const kwEl = elm.querySelector('.kwi');
  const kw = sortKw(u.kw);
  if (kwEl.children.length !== kw.length) {
    kwEl.innerHTML = kw.map((k) => `<i data-kw="${k}">${KW_ICON[k]}</i>`).join('');
  }
}
