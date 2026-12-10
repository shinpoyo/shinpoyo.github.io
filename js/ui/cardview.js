// カードの見た目（HTML の文字列を返す）
// マッチングアプリ風のフルブリード写真プロフィールカード：
// 単一ステータス「魅力（♥）」＋「趣味タグ（☕/🍸/🏃/✨/💼）」で視認性抜群

import { CARD_MAP, cardStats } from '../cards.js';
import { describe, superText, sortKw } from '../text.js';
import { KEYWORDS, TAGS } from '../rules.js';
import { photoHTML } from '../art.js';
import { ICON, KW_ICON } from './icons.js';
import { esc } from './dom.js';

function statsOf(id, sup) {
  const base = cardStats(id, false);
  const s = cardStats(id, sup);
  return {
    s,
    base,
    up: { power: s.power > base.power, cost: s.cost < base.cost },
  };
}

/** 効果の 1 行。「登場時：」「常時：」などを見出しにして、数字を強調する */
function fmtLine(line) {
  return esc(line)
    .replace(/^(登場時|常時|終了時)：/, '<em>$1</em>')
    .replace(/([+-]?\d+)/g, '<strong>$1</strong>');
}

export function kwChip(k, up = false) {
  return `<span class="kw${up ? ' up' : ''}">${KW_ICON[k]}<b>${KEYWORDS[k].name}</b></span>`;
}

export function tagPill(tagId, compact = false) {
  const t = TAGS[tagId];
  if (!t) return '';
  return `<span class="tag-pill tag-${tagId}" style="--tc:${t.color}">${t.emoji}${compact ? '' : `<b>${t.name}</b>`}</span>`;
}

/**
 * 大きいカード（マッチングアプリ風プロフィールカード）
 */
export function bigCard(id, sup = false, o = {}) {
  const c = CARD_MAP[id];
  const { s, base, up } = statsOf(id, sup);
  const d = describe(id, sup);
  const newKw = d.kw.filter((k) => !base.kw.includes(k));
  const isUnit = s.type === 'unit';
  const t = TAGS[c.tag];
  const len = d.lines.join('').length + d.kw.length * 5 + (o.quote === false ? 0 : 12);
  const dense = len > 42 ? ' dense' : '';
  const quote = o.quote !== false && c.quote ? `<p class="quote">${esc(c.quote)}</p>` : '';
  const hasHint = !!(o.superHint && c.sl);
  const hint = hasHint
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
        ${tagPill(c.tag)}
      </div>`
    : `<div class="nm ev">${tagPill('event')}<b>${esc(c.name)}</b></div>`;

  const powerBadge = isUnit
    ? `<div class="st pwr${up.power ? ' up' : ''}">${ICON.heart}<b>${s.power}</b></div>`
    : '';

  return `<div class="card big r-${c.rarity} tag-${c.tag}${sup ? ' is-sup' : ''}${!isUnit ? ' is-spell' : ''}${o.cls ? ` ${o.cls}` : ''}" style="--tc:${t?.color || '#ff3b6b'}" data-id="${id}"${sup ? ' data-sup="1"' : ''}>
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
    <div class="overlay${hasHint ? ' has-slb' : ''}">
      ${nameBlock}
      ${profileSub}
      <div class="tx${dense}">
        ${d.kw.length ? `<div class="kws">${d.kw.map((k) => kwChip(k, newKw.includes(k))).join('')}</div>` : ''}
        ${d.lines.map((l) => `<p class="fx">${fmtLine(l)}</p>`).join('')}
        ${!d.kw.length && !d.lines.length ? '<p class="plain">シンプルな魅力で勝負するタイプ</p>' : ''}
        ${quote}
      </div>
    </div>
    ${hint}
    ${powerBadge}
  </div>
</div>`;
}

/** 小さいカード（獲得一覧・デッキ・手札・図鑑） */
export function thumbCard(id, sup = false, o = {}) {
  const c = CARD_MAP[id];
  const { s, up } = statsOf(id, sup);
  const t = TAGS[c.tag];
  const kw = sortKw(s.kw);
  const n = [...c.name].length;
  const nameCls = n >= 7 ? ' xl' : n >= 6 ? ' l' : '';
  return `<div class="card thumb r-${c.rarity} tag-${c.tag}${sup ? ' is-sup' : ''}${s.type === 'spell' ? ' is-spell' : ''}${o.cls ? ` ${o.cls}` : ''}" style="--tc:${t?.color || '#ff3b6b'}" data-id="${id}"${o.attrs ? ` ${o.attrs}` : ''}>
  <div class="cf">
    <div class="art">${photoHTML(c.art)}</div>
    <div class="scrim" aria-hidden="true"></div>
    <div class="cost${up.cost ? ' up' : ''}"><b>${s.cost}</b></div>
    <div class="rar">${c.rarity}</div>
    ${sup ? `<div class="supmark">${ICON.star}</div>` : ''}
    <div class="nm${nameCls}"><b>${esc(c.name)}</b></div>
    ${s.type === 'unit'
      ? `<div class="tbadge" title="${t.name}">${t.emoji}</div>`
        + (kw.length ? `<div class="kwi">${kw.map((k) => `<i>${KW_ICON[k]}</i>`).join('')}</div>` : '')
        + `<div class="st pwr${up.power ? ' up' : ''}">${ICON.heart}<b>${s.power}</b></div>`
      : '<div class="spl">💌 イベント</div>'}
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
 * デートスポット上のメンバータイル（1 スポットに最大 3 人並ぶコンパクト実写カード）
 * @param {object} u snapUnit の形
 * @param {{staged?:boolean, planIdx?:number}} [opts]
 */
export function spotUnitTile(u, opts = {}) {
  const c = CARD_MAP[u.id];
  const t = TAGS[u.tag];
  const staged = !!opts.staged;
  const pwrCls = u.power > u.base ? ' up' : u.power < u.base ? ' down' : '';
  const guarded = u.kw?.includes('guard');
  return `<div class="sp-unit r-${c.rarity} tag-${u.tag}${u.sup ? ' is-sup' : ''}${guarded ? ' guarded' : ''}${staged ? ' staged' : ''}" style="--tc:${t?.color || '#ff3b6b'}" ${staged ? `data-staged="${opts.planIdx}"` : `data-uid="${u.uid}"`} data-id="${u.id}">
  <div class="art">${photoHTML(c.art, { eager: true })}</div>
  <div class="scrim" aria-hidden="true"></div>
  <span class="sp-tag">${t?.emoji || ''}</span>
  ${u.sup ? `<span class="sp-sup">${ICON.star}</span>` : ''}
  ${guarded ? `<span class="sp-grd" title="鉄壁ガード">${ICON.shield}</span>` : ''}
  <span class="sp-nm">${esc(u.name)}</span>
  <span class="sp-pwr${pwrCls}">${u.power}</span>
  ${staged ? '<span class="sp-cancel">予定</span>' : ''}
</div>`;
}
