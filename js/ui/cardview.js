// カードの見た目（HTML の文字列を返す）
// マッチングアプリ風のフルブリード写真プロフィールカード：
// 大きいカード（出会い・詳細）／小さいカード（一覧・手札）／場のユニット／カードの裏

import { CARD_MAP, cardStats } from '../cards.js';
import { describe, superText, sortKw } from '../text.js';
import { KEYWORDS } from '../rules.js';
import { photoHTML } from '../art.js';
import { ICON, KW_ICON } from './icons.js';
import { esc } from './dom.js';

export const ROLE_LABEL = { atk: '攻撃', def: '防御', sup: '補助', spl: 'イベント' };

function statsOf(id, sup) {
  const base = cardStats(id, false);
  const s = cardStats(id, sup);
  return {
    s,
    base,
    up: { atk: s.atk > base.atk, hp: s.hp > base.hp, cost: s.cost < base.cost },
  };
}

/** 効果の 1 行。「登場時：」などを見出しにして、数字を強調する */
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
 * 大きいカード（マッチングアプリ風プロフィールカード）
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
  const isUnit = s.type === 'unit';
  const len = d.lines.join('').length + d.kw.length * 5 + (o.quote === false ? 0 : 12);
  const dense = len > 42 ? ' dense' : '';
  const quote = o.quote !== false && c.quote ? `<p class="quote">${esc(c.quote)}</p>` : '';
  const hint = o.superHint && c.sl
    ? `<div class="slb">${ICON.star}<span><small>SUPER LIKE 特典</small>${esc(superText(id))}</span></div>`
    : '';
  const profileSub = isUnit && c.job
    ? `<div class="sub">${ICON.briefcase}<span>${esc(c.job)}</span><span class="dot">·</span>${ICON.pin}<span>${esc(c.area)}${c.dist ? ` ${esc(c.dist)}` : ''}</span></div>`
    : (!isUnit ? `<div class="sub ev">${ICON.sparkle}<span>${esc(c.category || 'イベント')}カード</span></div>` : '');
  const statusPill = sup
    ? `<div class="supmark">${ICON.star}<span>SUPER</span></div>`
    : (isUnit && c.online ? '<div class="online"><i></i>オンライン</div>' : '');
  const likesPill = isUnit && c.likes
    ? `<span class="likes-badge">${ICON.heart}<b>${esc(c.likes)}</b></span>`
    : '';
  const nameBlock = isUnit
    ? `<div class="nm">
        <b>${esc(c.name)}</b>${c.age ? `<span class="age">${c.age}</span>` : ''}${c.verified ? `<span class="ver" title="本人確認済み">${ICON.verified}</span>` : ''}
        <i class="rtag">${ROLE_LABEL[c.role]}</i>
      </div>`
    : `<div class="nm ev"><i class="rtag">${esc(c.category || 'イベント')}</i><b>${esc(c.name)}</b></div>`;

  return `<div class="card big r-${c.rarity} role-${c.role}${sup ? ' is-sup' : ''}${!isUnit ? ' is-spell' : ''}${o.cls ? ` ${o.cls}` : ''}" data-id="${id}"${sup ? ' data-sup="1"' : ''}>
  <div class="cf">
    <div class="art">${photoHTML(c.art, { eager: true })}</div>
    <div class="scrim" aria-hidden="true"></div>
    <div class="pbar" aria-hidden="true"><i class="on"></i><i></i><i></i></div>
    <div class="cost${up.cost ? ' up' : ''}"><b>${s.cost}</b></div>
    ${statusPill}
    <div class="top-r">
      ${likesPill}
      <div class="rar">${c.rarity}</div>
    </div>
    <div class="overlay${o.superHint && c.sl ? ' has-slb' : ''}">
      ${nameBlock}
      ${profileSub}
      <div class="tx${dense}">
        ${d.kw.length ? `<div class="kws">${d.kw.map((k) => kwChip(k, newKw.includes(k))).join('')}</div>` : ''}
        ${d.lines.map((l) => `<p class="fx">${fmtLine(l)}</p>`).join('')}
        ${!d.kw.length && !d.lines.length ? '<p class="plain">とくべつな能力はない</p>' : ''}
        ${quote}
      </div>
      ${hint}
    </div>
    ${isUnit ? statBadges(s, up) : ''}
  </div>
</div>`;
}

/** 小さいカード（獲得一覧・デッキ・手札・図鑑） */
export function thumbCard(id, sup = false, o = {}) {
  const c = CARD_MAP[id];
  const { s, up } = statsOf(id, sup);
  const kw = sortKw(s.kw);
  const n = [...c.name].length;
  const nameCls = n >= 7 ? ' xl' : n >= 6 ? ' l' : '';
  return `<div class="card thumb r-${c.rarity} role-${c.role}${sup ? ' is-sup' : ''}${s.type === 'spell' ? ' is-spell' : ''}${o.cls ? ` ${o.cls}` : ''}" data-id="${id}"${o.attrs ? ` ${o.attrs}` : ''}>
  <div class="cf">
    <div class="art">${photoHTML(c.art)}</div>
    <div class="scrim" aria-hidden="true"></div>
    <div class="cost${up.cost ? ' up' : ''}"><b>${s.cost}</b></div>
    <div class="rar">${c.rarity}</div>
    ${sup ? `<div class="supmark">${ICON.star}</div>` : ''}
    <div class="nm${nameCls}"><b>${esc(c.name)}</b></div>
    ${kw.length ? `<div class="kwi">${kw.map((k) => `<i>${KW_ICON[k]}</i>`).join('')}</div>` : ''}
    ${s.type === 'unit' ? statBadges(s, up) : '<div class="spl">イベント</div>'}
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

/** カードの裏（マッチングアプリ風ブランドカードバック） */
export function cardBack(cls = '') {
  return `<div class="card back${cls ? ` ${cls}` : ''}"><div class="cf"><div class="cb">
    <span class="cb-heart">${ICON.heart}</span>
    <b>SWIPE<br>DECK</b>
    <small>FIND YOUR MATCH</small>
  </div></div></div>`;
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
  <div class="art">${photoHTML(c.art, { eager: true })}</div>
  <div class="scrim" aria-hidden="true"></div>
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
