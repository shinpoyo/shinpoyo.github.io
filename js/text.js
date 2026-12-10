// カードの説明文をデータから作る（SUPER LIKE の強化もそのまま反映される）

import { KEYWORDS, KW_ORDER, TAGS } from './rules.js';
import { CARD_MAP, cardStats } from './cards.js';

const ON = { play: '登場時', ongoing: '常時', endTurn: '終了時' };

function tokenLabel(id) {
  const t = CARD_MAP[id];
  return `${t.name}（魅力${t.power}）`;
}

function fxText(f, card) {
  const tagName = TAGS[card.tag]?.name || '';
  switch (f.op) {
    case 'buffSpotAllies': return `このスポットの味方全員の魅力 +${f.n}`;
    case 'buffOtherSpots': return `他スポットの味方全員の魅力 +${f.n}`;
    case 'buffAllAllies': return `全スポットの味方全員の魅力 +${f.n}`;
    case 'buffTagAll': return `場の「${tagName}」味方全員の魅力 +${f.n}`;
    case 'debuffSpotEnemies': return `このスポットの相手全員の魅力 -${f.n}`;
    case 'debuffAllEnemies': return `全スポットの相手全員の魅力 -${f.n}`;
    case 'debuffStrongest': return `このスポットの最強の相手 1 人の魅力 -${f.n}`;
    case 'destroyStrongest': return 'このスポットの最強の相手 1 人を退場させる';
    case 'moveEnemy': return 'このスポットの相手 1 人を別スポットへ移動';
    case 'summonHere': return `このスポットに ${tokenLabel(f.token)} を呼ぶ`;
    case 'summonOther': return `他の空きスポット 1 つに ${tokenLabel(f.token)} を呼ぶ`;
    case 'summonAll': return `空きのある全スポットに ${tokenLabel(f.token)} を呼ぶ`;
    case 'draw': return `カードを ${f.n} 枚引く`;
    case 'nextEnergy': return `次のターンのアプローチPt +${f.n}`;
    case 'giveGuard': return '「鉄壁ガード」をあたえる';
    // 常時
    case 'soloBonus': return `このスポットに自分 1 人だけなら魅力 +${f.n}`;
    case 'duoBonus': return `同スポットに「${tagName}」味方がいれば魅力 +${f.n}`;
    case 'crowdBonus': return `同スポットの他の味方 1 人につき魅力 +${f.n}`;
    case 'rivalBonus': return `同スポットの相手 1 人につき魅力 +${f.n}`;
    case 'auraSpot': return `このスポットの他の味方全員の魅力 +${f.n}`;
    case 'auraTag': return `場の他の「${tagName}」味方全員の魅力 +${f.n}`;
    default: return f.op;
  }
}

/** イベントの効果をまとめる */
function spellText(fx, card) {
  const out = [];
  for (let i = 0; i < fx.length; i++) {
    const f = fx[i];
    const next = fx[i + 1];
    if (f.op === 'buffSpotAllies' && next?.op === 'giveGuard') {
      out.push(`選んだスポットの味方全員に魅力 +${f.n}＆「鉄壁ガード」`);
      i++;
    } else if (f.op === 'buffSpotAllies' && next?.op === 'draw') {
      out.push(`選んだスポットの味方全員に魅力 +${f.n}、カードを ${next.n} 枚引く`);
      i++;
    } else {
      out.push(fxText(f, card));
    }
  }
  return out;
}

/** キーワードを決まった順に並べる */
export function sortKw(kw) {
  return [...kw].sort((a, b) => KW_ORDER.indexOf(a) - KW_ORDER.indexOf(b));
}

/**
 * カードの説明を行ごとに返す
 * @returns {{kw:string[], lines:string[]}}
 */
export function describe(id, sup = false) {
  const s = cardStats(id, sup);
  if (s.type === 'spell') return { kw: [], lines: spellText(s.fx, s) };
  const lines = s.fx.map((f) => `${ON[f.on]}：${fxText(f, s)}`);
  return { kw: sortKw(s.kw), lines };
}

/** 1 行の短い説明（手札選択・ログなど） */
export function shortText(id, sup = false) {
  const d = describe(id, sup);
  const kw = d.kw.map((k) => KEYWORDS[k].name).join('・');
  return [kw, ...d.lines].filter(Boolean).join('／');
}

/** SUPER LIKE で何が強くなるか */
export function superText(id) {
  const base = CARD_MAP[id];
  const e = base?.sl;
  if (!e) return '';
  const parts = [];
  if (e.power) parts.push(`魅力+${e.power}`);
  if (e.cost) parts.push(`コスト${e.cost}`);
  if (e.kw) parts.push(`「${KEYWORDS[e.kw].name}」がつく`);
  if (e.n) {
    const f = (base.fx || []).find((x) => typeof x.n === 'number');
    const what = !f ? '効果'
      : f.op.startsWith('debuff') ? 'ダウン量'
        : f.op === 'draw' ? '引く枚数'
          : 'アップ量';
    parts.push(`${what}+${e.n}`);
  }
  return parts.join('・');
}
