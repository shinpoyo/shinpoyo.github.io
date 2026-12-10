// カードの説明文をデータから作る（SUPER LIKE の強化もそのまま反映される）

import { KEYWORDS, KW_ORDER } from './rules.js';
import { CARD_MAP, cardStats } from './cards.js';

const ON = { play: '登場時', death: '倒れたとき', start: 'ターン開始時' };

function tokenLabel(id) {
  const t = CARD_MAP[id];
  return `${t.name}（${t.atk}/${t.hp}）`;
}

function buffText(a, h) {
  const parts = [];
  if (a) parts.push(`攻撃+${a}`);
  if (h) parts.push(`耐久+${h}`);
  return parts.join('・');
}

function fxText(f) {
  switch (f.op) {
    case 'dmgFront': return `正面の敵ユニットに ${f.n} ダメージ`;
    case 'dmgEnemyUnits': return `敵ユニットすべてに ${f.n} ダメージ`;
    case 'dmgHero': return `相手に ${f.n} ダメージ`;
    case 'healHero': return `自分の HP を ${f.n} 回復`;
    case 'draw': return `カードを ${f.n} 枚引く`;
    case 'buffAdj': return `となりの味方に ${buffText(f.a, f.h)}`;
    case 'buffTarget': return `味方ユニット 1 体に ${buffText(f.a, f.h)}`;
    case 'summonAdj': return `となりの空きレーンに ${tokenLabel(f.token)} を出す`;
    case 'summonEmpty': return `空いている自分のレーンすべてに ${tokenLabel(f.token)} を出す`;
    case 'returnHand': return '手札にもどる';
    case 'freezeFront': return '正面の敵ユニットを凍結させる';
    case 'destroyFront': return '正面の敵ユニットを倒す';
    case 'dmgTarget': return `敵ユニット 1 体に ${f.n} ダメージ`;
    case 'freezeTarget': return '凍結させる';
    case 'destroyTarget': return '敵ユニット 1 体を倒す';
    case 'giveKw': return `「${KEYWORDS[f.kw].name}」をあたえる`;
    default: return f.op;
  }
}

/** 呪文の効果を 1 文にまとめる */
function spellText(fx) {
  const out = [];
  for (let i = 0; i < fx.length; i++) {
    const f = fx[i];
    const next = fx[i + 1];
    if (f.op === 'dmgTarget' && next?.op === 'freezeTarget') {
      out.push(`敵ユニット 1 体に ${f.n} ダメージを与え、凍結させる`);
      i++;
    } else if (f.op === 'buffTarget' && next?.op === 'giveKw') {
      out.push(`味方ユニット 1 体に ${buffText(f.a, f.h)}、「${KEYWORDS[next.kw].name}」をあたえる`);
      i++;
    } else {
      out.push(fxText(f));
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
 * @returns {{kw:string[], lines:string[]}} kw はキーワード ID、lines は効果の文
 */
export function describe(id, sup = false) {
  const s = cardStats(id, sup);
  if (s.type === 'spell') return { kw: [], lines: spellText(s.fx) };
  const lines = s.fx.map((f) => `${ON[f.on]}：${fxText(f)}`);
  return { kw: sortKw(s.kw), lines };
}

/** 1 行の短い説明（手札の下・ログなど） */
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
  if (e.atk) parts.push(`攻撃+${e.atk}`);
  if (e.hp) parts.push(`耐久+${e.hp}`);
  if (e.cost) parts.push(`コスト${e.cost}`);
  if (e.kw) parts.push(`「${KEYWORDS[e.kw].name}」がつく`);
  if (e.n) {
    const f = (base.fx || []).find((x) => typeof x.n === 'number');
    const what = !f ? '効果'
      : f.op === 'healHero' ? '回復量'
        : f.op === 'draw' ? '引く枚数'
          : 'ダメージ';
    parts.push(`${what}+${e.n}`);
  }
  if (e.a || e.h) parts.push(`強化量 ${buffText(e.a, e.h)}`);
  return parts.join('・');
}
