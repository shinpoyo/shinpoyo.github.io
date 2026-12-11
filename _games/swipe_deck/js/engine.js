// 4人パーティ（ヒーロー応援枠＋3人デートメンバー）シンプル対戦エンジン（DOM 依存なし）
//
// ルール：
//   ・味方3人 vs 相手3人。各サイドにリーダー（ヒーロー / ライバル）が応援枠としてつく
//   ・ヒーローと同じ趣味タグの味方は「💖 相性マッチ」で魅力+2・ハート+3（現代美術館なら2倍）
//   ・自分のターン：行動できるメンバー1人を選んで、相手1人（または全体）にアピール＆スキル発動
//   ・行動したメンバーは次ターンだけ「ひとやすみ（休憩）」※残り1人なら連続行動OK
//   ・試合中1回だけ、自分のターンにリーダーの「★ 必殺アピール」を追加行動として発動できる
//   ・相手3人のハートを全員0にしたら勝ち！

import { RULES, SPOTS, SPOT_MAP } from './rules.js';
import { effectiveStats } from './deck.js';
import { clone } from './util.js';

const SLOTS = [0, 1, 2];

function emit(st, e) {
  st.ev.push(e);
}

function flush(st) {
  const out = st.ev;
  st.ev = [];
  return out;
}

export function aliveUnits(st, pi) {
  return st.players[pi].units.filter((u) => u.alive);
}

export function snapUnit(u) {
  return {
    uid: u.uid,
    k: u.k,
    id: u.id,
    sup: !!u.sup,
    owner: u.owner,
    slot: u.slot,
    name: u.name,
    tag: u.tag,
    atk: u.atk,
    baseAtk: u.baseAtk,
    hp: u.hp,
    maxHp: u.maxHp,
    skill: { ...u.skill },
    guard: !!u.guard,
    debuff: u.debuff,
    rest: !!u.rest,
    alive: !!u.alive,
    heroMatch: !!u.heroMatch,
    spotMatch: !!u.spotMatch,
    dealt: u.dealt,
  };
}

/**
 * 対戦を作る
 * @param {object} o
 * @param {Array<Array<{id,sup,k}>>} o.parties [自分3人, 相手3人]
 * @param {Array<object>} o.heroes [自分のヒーロー, 相手リーダー]
 * @param {string} [o.spotId] デート場所ID（省略時ランダム）
 * @param {number} [o.first] 先攻（0 か 1）
 * @param {Function} [o.rnd]
 */
export function createBattle({ parties, heroes, spotId = null, first = 0, rnd = Math.random }) {
  const chosenSpot = spotId && SPOT_MAP[spotId] ? spotId : SPOTS[Math.floor(rnd() * SPOTS.length)].id;
  let uid = 1;

  const players = [0, 1].map((pi) => {
    const hero = heroes[pi];
    const units = parties[pi].slice(0, RULES.partySize).map((c, slot) => {
      const eff = effectiveStats(c.id, c.sup, { heroTag: hero?.tag || null, spotId: chosenSpot });
      return {
        uid: uid++,
        k: c.k || `u-${pi}-${slot}`,
        id: eff.id,
        sup: !!c.sup,
        owner: pi,
        slot,
        name: eff.name,
        tag: eff.tag,
        cardAtk: eff.baseAtk,
        baseAtk: eff.atk,
        atk: eff.atk,
        maxHp: eff.hp,
        hp: eff.hp,
        skill: { ...eff.skill },
        guard: !!eff.guard,
        debuff: 0,
        rest: false,
        alive: true,
        heroMatch: !!eff.heroMatch,
        spotMatch: !!eff.spotMatch,
        dealt: 0,
        filler: !!c.filler,
      };
    });
    return {
      hero: clone(hero),
      spUsed: false,
      units,
    };
  });

  return {
    spotId: chosenSpot,
    turn: 1,
    round: 1,
    active: first,
    first,
    winner: null,
    players,
    ev: [],
    stats: [0, 1].map(() => ({ dealt: 0, healed: 0, actions: 0, spUsed: false })),
  };
}

/** このメンバーがいま行動できるか */
export function canAct(st, pi, slot) {
  if (st.winner !== null || st.active !== pi) return false;
  const u = st.players[pi].units[slot];
  if (!u || !u.alive) return false;
  if (u.rest && aliveUnits(st, pi).length > 1) return false;
  return true;
}

/** 行動できる味方スロット一覧 */
export function actableSlots(st, pi) {
  return SLOTS.filter((slot) => canAct(st, pi, slot));
}

/** 指定メンバーがねらえる相手スロット一覧（ガード持ちがいれば優先、貫通・全体は無視） */
export function legalTargets(st, pi, slot) {
  if (!canAct(st, pi, slot)) return [];
  const u = st.players[pi].units[slot];
  const enemies = aliveUnits(st, 1 - pi);
  if (!enemies.length) return [];
  if (u.skill.op === 'sweep' || u.skill.op === 'snipe') {
    return enemies.map((e) => e.slot);
  }
  const guarded = enemies.filter((e) => e.guard);
  return (guarded.length ? guarded : enemies).map((e) => e.slot);
}

/** 相性コンボが発動中か（ヒーローか他の生存味方に同じ趣味タグがいる） */
export function hasComboBuddy(st, pi, u) {
  if (st.players[pi].hero?.tag === u.tag) return true;
  return st.players[pi].units.some((o) => o !== u && o.alive && o.tag === u.tag);
}

/** 実効ダメージ計算（UIプレビュー＆実行共通） */
export function previewDamage(st, pi, u) {
  const deb = u.debuff || 0;
  if (u.skill.op === 'sweep') {
    const bonus = u.atk - u.cardAtk;
    return Math.max(1, (u.skill.n || 3) + bonus - deb);
  }
  let dmg = u.atk;
  if (u.skill.op === 'combo' && hasComboBuddy(st, pi, u)) dmg += u.skill.n || 0;
  if (u.skill.op === 'snipe') dmg += u.skill.n || 0;
  return Math.max(1, dmg - deb);
}

function dealDamage(st, attacker, target, rawDmg, { ignoreGuard = false } = {}) {
  if (!target || !target.alive) return 0;
  let dmg = Math.max(1, rawDmg);
  let guarded = false;
  if (target.guard && !ignoreGuard) {
    dmg = Math.max(1, Math.ceil(dmg / 2));
    target.guard = false;
    guarded = true;
    emit(st, { t: 'guardBreak', p: target.owner, slot: target.slot });
  }
  target.hp = Math.max(0, target.hp - dmg);
  if (attacker) {
    attacker.dealt += dmg;
    st.stats[attacker.owner].dealt += dmg;
  } else {
    st.stats[1 - target.owner].dealt += dmg;
  }
  emit(st, { t: 'damage', p: target.owner, slot: target.slot, n: dmg, hp: target.hp, maxHp: target.maxHp, guarded });
  if (target.hp <= 0) {
    target.alive = false;
    target.guard = false;
    target.rest = false;
    target.debuff = 0;
    emit(st, { t: 'ko', p: target.owner, slot: target.slot, name: target.name });
  }
  return dmg;
}

function healUnit(st, pi, u, n) {
  if (!u || !u.alive || n <= 0) return 0;
  const before = u.hp;
  u.hp = Math.min(u.maxHp, u.hp + n);
  const diff = u.hp - before;
  if (diff > 0) {
    st.stats[pi].healed += diff;
    emit(st, { t: 'heal', p: u.owner, slot: u.slot, n: diff, hp: u.hp, maxHp: u.maxHp });
  }
  return diff;
}

function buffAtk(st, u, n) {
  if (!u || !u.alive || n <= 0) return;
  u.atk += n;
  emit(st, { t: 'buff', p: u.owner, slot: u.slot, n, atk: u.atk });
}

function checkWin(st) {
  if (st.winner !== null) return true;
  const a0 = aliveUnits(st, 0).length;
  const a1 = aliveUnits(st, 1).length;
  if (a1 === 0 && a0 === 0) {
    st.winner = 'draw';
    emit(st, { t: 'end', winner: 'draw' });
    return true;
  }
  if (a1 === 0) {
    st.winner = 0;
    emit(st, { t: 'end', winner: 0 });
    return true;
  }
  if (a0 === 0) {
    st.winner = 1;
    emit(st, { t: 'end', winner: 1 });
    return true;
  }
  return false;
}

function applyEndOfRoundSpot(st) {
  const spot = SPOT_MAP[st.spotId];
  if (!spot) return;
  const r = spot.rule;
  if (r.op === 'endHealAll') {
    emit(st, { t: 'spotTick', label: `${spot.name}：全員HP +${r.heal}` });
    for (const pi of [0, 1]) {
      for (const u of aliveUnits(st, pi)) healUnit(st, pi, u, r.heal);
    }
  } else if (r.op === 'tagAtkHeal') {
    const any = [0, 1].some((pi) => aliveUnits(st, pi).some((u) => u.tag === r.tag && u.hp < u.maxHp));
    if (any) {
      emit(st, { t: 'spotTick', label: `${spot.name}：カフェHP +${r.heal}` });
      for (const pi of [0, 1]) {
        for (const u of aliveUnits(st, pi)) {
          if (u.tag === r.tag) healUnit(st, pi, u, r.heal);
        }
      }
    }
  } else if (r.op === 'endGrowAll') {
    emit(st, { t: 'spotTick', label: `${spot.name}：全員魅力 +${r.atk}` });
    for (const pi of [0, 1]) {
      for (const u of aliveUnits(st, pi)) buffAtk(st, u, r.atk);
    }
  }
}

/** メンバー 1 人の行動を実行する */
export function actUnit(st, pi, slot, targetSlot) {
  if (!canAct(st, pi, slot)) return [];
  const legal = legalTargets(st, pi, slot);
  if (!legal.includes(targetSlot)) return [];

  const u = st.players[pi].units[slot];
  const dmg = previewDamage(st, pi, u);
  const aoe = u.skill.op === 'sweep';
  const ignoreGuard = u.skill.op === 'snipe';

  st.stats[pi].actions++;
  emit(st, { t: 'act', p: pi, slot, target: targetSlot, aoe, skill: u.skill.op, name: u.name });

  u.debuff = 0;

  // アピール（ダメージ）
  if (aoe) {
    for (const e of aliveUnits(st, 1 - pi)) {
      dealDamage(st, u, e, dmg, { ignoreGuard: false });
    }
  } else {
    const tgt = st.players[1 - pi].units[targetSlot];
    dealDamage(st, u, tgt, dmg, { ignoreGuard });
    if (u.skill.op === 'heavy' && tgt.alive) {
      tgt.debuff += u.skill.n || 2;
      emit(st, { t: 'debuff', p: tgt.owner, slot: tgt.slot, n: u.skill.n || 2, debuff: tgt.debuff });
    }
  }

  // 固有スキル効果
  if (u.skill.op === 'heal') {
    for (const a of aliveUnits(st, pi)) healUnit(st, pi, a, u.skill.n || 3);
  } else if (u.skill.op === 'boost') {
    for (const a of aliveUnits(st, pi)) buffAtk(st, a, u.skill.n || 1);
  } else if (u.skill.op === 'guard') {
    u.guard = true;
    emit(st, { t: 'guard', p: pi, slot });
  } else if (u.skill.op === 'drain') {
    healUnit(st, pi, u, u.skill.n || 3);
  }

  // 1ターン休憩ローテーション（前の休憩を解除し、行動した人だけ1ターン休憩）
  for (const a of st.players[pi].units) a.rest = false;
  if (aliveUnits(st, pi).length > 1) u.rest = true;

  if (checkWin(st)) return flush(st);

  // ターン交代・ラウンド終了時のデート場所効果
  const finishedRound = st.active !== st.first;
  st.turn++;
  st.active = 1 - pi;
  if (finishedRound) {
    applyEndOfRoundSpot(st);
    st.round++;
  }

  if (st.turn > RULES.turnLimit) {
    const a0 = aliveUnits(st, 0);
    const a1 = aliveUnits(st, 1);
    const hp0 = a0.reduce((acc, x) => acc + x.hp, 0);
    const hp1 = a1.reduce((acc, x) => acc + x.hp, 0);
    st.winner = a0.length !== a1.length
      ? (a0.length > a1.length ? 0 : 1)
      : (hp0 !== hp1 ? (hp0 > hp1 ? 0 : 1) : 'draw');
    emit(st, { t: 'end', winner: st.winner, byLimit: true });
    return flush(st);
  }

  emit(st, { t: 'turn', p: st.active, turn: st.turn, round: st.round });
  return flush(st);
}

/** 試合中 1 回だけの「ヒーロー（リーダー）必殺アピール」を発動（通常行動とは別枠！） */
export function useHeroSp(st, pi) {
  if (st.winner !== null || st.active !== pi) return [];
  const pl = st.players[pi];
  if (pl.spUsed || !pl.hero?.sp) return [];

  pl.spUsed = true;
  st.stats[pi].spUsed = true;
  const sp = pl.hero.sp;
  emit(st, { t: 'heroSp', p: pi, hero: pl.hero.name, name: sp.name, desc: sp.desc, color: pl.hero.color });

  const allies = aliveUnits(st, pi);
  const enemies = aliveUnits(st, 1 - pi);

  switch (sp.op) {
    case 'healBoost':
      for (const a of allies) {
        if (sp.heal) healUnit(st, pi, a, sp.heal);
        if (sp.atk) buffAtk(st, a, sp.atk);
      }
      break;
    case 'aoeDebuff':
      for (const e of enemies) {
        if (sp.dmg) dealDamage(st, null, e, sp.dmg);
        if (e.alive && sp.debuff) {
          e.debuff += sp.debuff;
          emit(st, { t: 'debuff', p: e.owner, slot: e.slot, n: sp.debuff, debuff: e.debuff });
        }
      }
      break;
    case 'aoeRefresh':
      for (const e of enemies) {
        if (sp.dmg) dealDamage(st, null, e, sp.dmg);
      }
      for (const a of allies) {
        a.rest = false;
        if (sp.atk) buffAtk(st, a, sp.atk);
      }
      emit(st, { t: 'refresh', p: pi });
      break;
    case 'snipeGuard': {
      const top = enemies.reduce((best, e) => (!best || e.hp > best.hp ? e : best), null);
      if (top && sp.dmg) dealDamage(st, null, top, sp.dmg, { ignoreGuard: true });
      for (const a of allies) {
        a.guard = true;
        emit(st, { t: 'guard', p: pi, slot: a.slot });
      }
      break;
    }
    case 'aoeHeal':
      for (const e of enemies) {
        if (sp.dmg) dealDamage(st, null, e, sp.dmg);
      }
      for (const a of allies) {
        if (sp.heal) healUnit(st, pi, a, sp.heal);
      }
      break;
    default:
      break;
  }

  checkWin(st);
  return flush(st);
}

/** 降参 */
export function surrender(st, pi) {
  if (st.winner !== null) return [];
  st.winner = 1 - pi;
  emit(st, { t: 'end', winner: st.winner, surrendered: true });
  return flush(st);
}

export function cloneState(st) {
  return clone(st);
}

/** MVP メンバー（合計アピールダメージ最大、生存優先） */
export function findMvp(st, pi = 0) {
  let best = null;
  for (const u of st.players[pi].units) {
    if (u.filler) continue;
    const score = u.dealt + (u.alive ? 3 : 0);
    if (!best || score > best.score) {
      best = { id: u.id, sup: u.sup, dealt: u.dealt, alive: u.alive, score };
    }
  }
  return best;
}
