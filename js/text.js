// キャラクターのスキル・SUPER LIKE の説明文をデータから生成する

import { RULES, SKILLS } from './rules.js';
import { CARD_MAP, cardStats } from './cards.js';

/** スキルの 1 行説明 */
export function skillLine(skill) {
  if (!skill) return '相手 1 人に直球アピール';
  const n = skill.n || 0;
  switch (skill.op) {
    case 'strike': return '相手 1 人に直球アピール';
    case 'heavy': return `アピール＋相手の次の魅力 -${n}`;
    case 'sweep': return `相手全員に ${n} ダメージの全体アピール`;
    case 'heal': return `アピール＋味方全員のハート +${n}`;
    case 'boost': return `アピール＋味方全員の魅力 +${n}`;
    case 'guard': return 'アピール＋自分に🛡️ガード（被ダメ半減＆かばう）';
    case 'combo': return `同じ趣味の味方かヒーローがいれば魅力 +${n}`;
    case 'drain': return `アピール＋自分のハート +${n}`;
    case 'snipe': return `相手の🛡️ガードを無視して +${n} アピール`;
    default: return '相手 1 人にアピール';
  }
}

export function describe(id, sup = false) {
  const s = cardStats(id, sup);
  const meta = SKILLS[s.skill?.op] || SKILLS.strike;
  return {
    badge: meta.badge,
    name: meta.name,
    line: skillLine(s.skill),
  };
}

export function shortText(id, sup = false) {
  return describe(id, sup).line;
}

export function superText(id) {
  const c = CARD_MAP[id];
  const atk = c?.sl?.atk ?? RULES.superAtk;
  const hp = c?.sl?.hp ?? RULES.superHp;
  return `魅力 +${atk}・ハート +${hp}`;
}
