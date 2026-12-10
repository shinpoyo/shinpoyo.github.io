// パーティ選出（マッチ候補から 3 人を選ぶ）のヘルパー

import { RULES, RARITIES, UNIT_TAGS, HERO_MAP, SPOT_MAP } from './rules.js';
import { CARD_MAP, cardStats } from './cards.js';

/** 指定したヒーロー・デート場所でのキャラクター 1 人の強さ目安 */
export function charValue(id, sup = false, { heroTag = null, spotId = null } = {}) {
  const s = cardStats(id, sup);
  let atk = s.atk;
  let hp = s.hp;
  let extra = 0;

  const spot = spotId ? SPOT_MAP[spotId] : null;
  const r = spot?.rule;
  const matchMul = r?.op === 'doubleMatch' ? 2 : 1;

  if (heroTag && s.tag === heroTag) {
    atk += RULES.heroMatchAtk * matchMul;
    hp += RULES.heroMatchHp * matchMul;
  }
  if (r) {
    if (r.op === 'tagAtk' && s.tag === r.tag) atk += r.atk;
    else if (r.op === 'tagAtkHp' && s.tag === r.tag) { atk += r.atk; hp += r.hp; }
    else if (r.op === 'tagAtkHeal' && s.tag === r.tag) { atk += r.atk; extra += r.heal * 1.4; }
    else if (r.op === 'tagAtkGuard' && s.tag === r.tag) { atk += r.atk; extra += 2.2; }
  }

  switch (s.skill?.op) {
    case 'heal': extra += (s.skill.n || 0) * 1.8; break;
    case 'boost': extra += (s.skill.n || 0) * 2.4; break;
    case 'sweep': extra += (s.skill.n || 0) * 1.6; break;
    case 'heavy': extra += (s.skill.n || 0) * 1.1; break;
    case 'guard': extra += 2.4; break;
    case 'drain': extra += (s.skill.n || 0) * 1.0; break;
    case 'snipe': extra += (s.skill.n || 0) * 1.2 + 1; break;
    case 'combo': extra += heroTag && s.tag === heroTag ? (s.skill.n || 0) * 1.8 : (s.skill.n || 0) * 0.7; break;
    default: break;
  }

  return atk * 2.4 + hp * 0.75 + extra + (sup ? 1 : 0) + RARITIES[s.rarity].rank * 0.5;
}

/** 趣味タグごとの人数 */
export function tagsOf(cards) {
  const out = Object.fromEntries(UNIT_TAGS.map((t) => [t, 0]));
  for (const c of cards) {
    const tag = CARD_MAP[c.id]?.tag;
    if (tag && tag in out) out[tag]++;
  }
  return out;
}

/** 補充メンバー（LIKE が 3 人未満のとき） */
export function fillers(n, start = 0) {
  return Array.from({ length: n }, (_, i) => ({ id: 'recruit', sup: false, k: `fill-${start + i}`, filler: true }));
}

/** マッチ候補から、ヒーローとデート場所に合うベスト 3 人（k 配列）をおまかせ選出 */
export function autoParty(pool, opts = {}) {
  const clean = pool.filter((c) => !c.filler);
  const ranked = [...clean]
    .map((c) => ({ c, v: charValue(c.id, c.sup, opts) }))
    .sort((a, b) => b.v - a.v);

  const chosen = [];
  const usedIds = new Set();
  for (const x of ranked) {
    if (chosen.length >= RULES.partySize) break;
    if (usedIds.has(x.c.id)) continue;
    usedIds.add(x.c.id);
    chosen.push(x.c.k);
  }
  return chosen;
}

/** 選んだ k 配列から 3 人パーティを構築（足りなければ新人タロウで補充） */
export function buildParty(pool, keys, size = RULES.partySize) {
  const byK = new Map(pool.map((c) => [c.k, c]));
  const party = (keys || []).map((k) => byK.get(k)).filter(Boolean).slice(0, size);
  if (party.length < size) party.push(...fillers(size - party.length));
  return party;
}

/** このデート場所・ヒーロー下での実効ステータス（選出画面プレビュー用） */
export function effectiveStats(id, sup, { heroTag = null, spotId = null } = {}) {
  const s = cardStats(id, sup);
  let atk = s.atk;
  let hp = s.hp;
  let guard = false;
  let heroMatch = false;
  let spotMatch = false;

  const spot = spotId ? SPOT_MAP[spotId] : null;
  const r = spot?.rule;
  const matchMul = r?.op === 'doubleMatch' ? 2 : 1;

  if (heroTag && s.tag === heroTag) {
    heroMatch = true;
    atk += RULES.heroMatchAtk * matchMul;
    hp += RULES.heroMatchHp * matchMul;
  }
  if (r) {
    if (r.op === 'tagAtk' && s.tag === r.tag) { atk += r.atk; spotMatch = true; }
    else if (r.op === 'tagAtkHp' && s.tag === r.tag) { atk += r.atk; hp += r.hp; spotMatch = true; }
    else if (r.op === 'tagAtkHeal' && s.tag === r.tag) { atk += r.atk; spotMatch = true; }
    else if (r.op === 'tagAtkGuard' && s.tag === r.tag) { atk += r.atk; guard = true; spotMatch = true; }
    else if (r.op === 'allAtk') { atk += r.atk; }
    else if (r.op === 'startGuardAll') { guard = true; }
  }
  return { ...s, atk, hp, baseAtk: s.atk, baseHp: s.hp, guard, heroMatch, spotMatch };
}

/** チーム名（ヒーロー名ベース） */
export function partyName(heroId) {
  const h = HERO_MAP[heroId];
  return h ? `${h.name}チーム` : 'マイチーム';
}
