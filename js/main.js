// SWIPE DECK — 画面の切りかえと、ゲームの流れ（出会い → デッキ → 対戦 → リザルト）

import { DRAFT, BONUS_DRAFT } from './rules.js';
import { CPUS } from './cpus.js';
import { createDraft } from './draft.js';
import { autoPick, buildDeck, deckName } from './deck.js';
import { randomSeed } from './util.js';
import * as store from './store.js';
import * as audio from './audio.js';
import { motion, toast, openSheet, confirmBox, esc } from './ui/dom.js';
import { ICON } from './ui/icons.js';

import titleScreen from './screens/title.js';
import draftScreen from './screens/draft.js';
import deckScreen from './screens/deck.js';
import selectScreen from './screens/select.js';
import battleScreen from './screens/battle.js';
import resultScreen from './screens/result.js';
import dexScreen from './screens/dex.js';
import helpScreen from './screens/help.js';

const SCREENS = {
  title: titleScreen,
  draft: draftScreen,
  deck: deckScreen,
  select: selectScreen,
  battle: battleScreen,
  result: resultScreen,
  dex: dexScreen,
  help: helpScreen,
};

const reduceQuery = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;

export const app = {
  s: store.load(),
  cur: null,

  save() {
    store.save(this.s);
  },

  applySettings() {
    const st = this.s.settings;
    audio.setSound(st.sound);
    motion.scale = st.fast ? 0.55 : 1;
    motion.reduce = !!st.reduce || !!reduceQuery?.matches;
    document.documentElement.classList.toggle('reduce', motion.reduce);
  },

  /** 画面を切りかえる */
  go(name, params = {}) {
    const root = document.getElementById('app');
    if (this.cur?.unmount) {
      try {
        this.cur.unmount();
      } catch (e) {
        console.error(e);
      }
    }
    root.textContent = '';
    const sec = document.createElement('section');
    sec.className = `screen scr-${name}`;
    root.append(sec);
    this.cur = SCREENS[name](sec, params, this) || {};
    this.cur.name = name;
    window.scrollTo(0, 0);
  },

  // ------------------------------------------------------------ 進み具合

  isUnlocked(cpu) {
    const i = CPUS.indexOf(cpu);
    return i <= 0 || this.s.beaten.includes(CPUS[i - 1].id);
  },

  /**
   * いまの「デッキの持ち主」（ふつうのデッキか、連勝チャレンジのデッキか）
   * @param {'free'|'challenge'|undefined} prefer 指定がなければ、連勝チャレンジ中ならそちら
   */
  deckCtx(prefer) {
    const r = this.s.run;
    if (prefer !== 'free' && r?.mode === 'challenge' && (r.phase === 'deck' || r.phase === 'battle')) {
      return { mode: 'challenge', name: '連勝チャレンジ', pool: r.pool, keys: r.keys, fresh: r.fresh || [], stage: r.stage, holder: r };
    }
    const c = this.s.current;
    if (!c) return null;
    return { mode: 'free', name: c.name, pool: c.pool, keys: c.keys, fresh: c.fresh || [], holder: c };
  },

  // ------------------------------------------------------------ 出会い

  async startDraft(mode = 'free') {
    if (this.s.run) {
      const ok = await confirmBox('はじめからにしますか？', `${esc(this.runLabel())}は消えます。`, 'はじめから', 'やめる', true);
      if (!ok) return;
    }
    const d = createDraft(DRAFT, { seed: randomSeed(), unlocked: this.s.unlocked });
    this.s.run = mode === 'challenge'
      ? { mode: 'challenge', phase: 'draft', stage: 0, draft: d, pool: [], keys: [], fresh: [], seenUpTo: 0 }
      : { mode: 'free', phase: 'draft', draft: d, seenUpTo: 0 };
    this.save();
    this.go('draft', { run: this.s.run });
  },

  runLabel() {
    const r = this.s.run;
    if (!r) return '';
    const at = r.draft ? `${Math.min(r.draft.index + 1, r.draft.size)}/${r.draft.size}` : '';
    if (r.mode === 'challenge') {
      if (r.phase === 'draft') return `連勝チャレンジ：出会い ${at}`;
      if (r.phase === 'bonus') return `連勝チャレンジ：ボーナス出会い ${at}`;
      return `連勝チャレンジ：${r.stage} 連勝中`;
    }
    return `スワイプチャレンジ：出会い ${at}`;
  },

  resume() {
    const r = this.s.run;
    if (!r) return this.go('title');
    if (r.phase === 'draft' || r.phase === 'bonus') return this.go('draft', { run: r });
    if (r.phase === 'battle') {
      // 対戦のとちゅうでやめたときは負けあつかい
      const best = Math.max(this.s.rec.best, r.stage);
      this.s.rec.best = best;
      this.s.rec.losses++;
      this.s.rec.battles++;
      this.s.run = null;
      this.save();
      toast(`対戦のとちゅうでやめたので、連勝チャレンジは ${r.stage} 連勝で終わりました`, 3200);
      return this.go('title');
    }
    if (r.phase === 'won') return this.startBonus();
    return this.go('deck', { mode: 'challenge' });
  },

  /** 出会いが終わった（draft 画面から呼ばれる） */
  draftDone() {
    const r = this.s.run;
    const d = r.draft;
    const picks = d.picks.map((p) => ({ id: p.id, sup: p.sup, k: p.k }));
    if (r.mode === 'challenge' && r.phase === 'bonus') {
      r.pool.push(...picks);
      r.fresh = picks.map((p) => p.k);
      r.phase = 'deck';
      r.draft = null;
      this.save();
      this.go('deck', { from: 'bonus', picks, mode: 'challenge' });
      return;
    }
    this.s.rec.drafts++;
    const keys = autoPick(picks);
    if (r.mode === 'challenge') {
      r.pool = picks;
      r.keys = keys;
      r.fresh = [];
      r.phase = 'deck';
      r.draft = null;
    } else {
      this.s.current = { name: deckName(picks, keys), pool: picks, keys, fresh: [] };
      this.s.run = null;
    }
    this.save();
    this.go('deck', { from: 'draft', picks, mode: r.mode });
  },

  quitRun() {
    this.s.run = null;
    this.save();
  },

  // ------------------------------------------------------------ 対戦

  /** いまのデッキで cpu と対戦する */
  toBattle(cpu, mode) {
    const ctx = this.deckCtx(mode);
    if (!ctx) return this.go('title');
    const deck = buildDeck(ctx.pool, ctx.keys);
    if (ctx.mode === 'challenge') {
      ctx.holder.phase = 'battle';
      this.save();
    }
    this.go('battle', { cpu, deck, mode: ctx.mode, stage: ctx.stage });
  },

  /** 対戦が終わった（battle 画面から呼ばれる） */
  battleDone({ cpu, mode, winner, st, deck, surrendered }) {
    const s = this.s;
    const win = winner === 0;
    const draw = winner === 'draw';
    s.rec.battles++;
    if (win) s.rec.wins++;
    else if (draw) s.rec.draws++;
    else s.rec.losses++;
    let firstWin = false;
    let unlockedCard = null;
    let nextCpu = null;
    if (win && !s.beaten.includes(cpu.id)) {
      firstWin = true;
      s.beaten.push(cpu.id);
      if (cpu.reward && !s.unlocked.includes(cpu.reward)) {
        s.unlocked.push(cpu.reward);
        unlockedCard = cpu.reward;
      }
      const i = CPUS.indexOf(cpu);
      if (CPUS[i + 1]) nextCpu = CPUS[i + 1].id;
    }
    let challenge = null;
    if (mode === 'challenge' && s.run?.mode === 'challenge') {
      const r = s.run;
      if (win) {
        r.stage++;
        s.rec.best = Math.max(s.rec.best, r.stage);
        if (r.stage >= CPUS.length) {
          s.rec.clears++;
          challenge = { stage: r.stage, total: CPUS.length, clear: true, deck: { pool: r.pool, keys: r.keys } };
          s.run = null;
        } else {
          r.phase = 'won';
          challenge = { stage: r.stage, total: CPUS.length, next: CPUS[r.stage].id };
        }
      } else {
        s.rec.best = Math.max(s.rec.best, r.stage);
        challenge = { stage: r.stage, total: CPUS.length, over: true, deck: { pool: r.pool, keys: r.keys } };
        s.run = null;
      }
    }
    this.save();
    const me = st.players[0];
    const stats = st.stats[0];
    let mvp = null;
    let best = 0;
    for (const [k, v] of Object.entries(stats.byCard)) {
      if (v > best) {
        const c = deck.find((x) => x.k === k);
        if (c) {
          best = v;
          mvp = { id: c.id, sup: c.sup, v };
        }
      }
    }
    this.go('result', {
      cpu: cpu.id, mode, win, draw, surrendered: !!surrendered,
      hp: Math.max(0, me.hp), maxHp: me.maxHp, turns: me.turns,
      dealt: stats.dealt, kills: stats.kills, played: stats.played, healed: stats.healed,
      mvp, deck, firstWin, unlockedCard, nextCpu, challenge,
    });
  },

  /** 連勝チャレンジ：勝ったあとのボーナス出会い */
  startBonus() {
    const r = this.s.run;
    if (!r || r.mode !== 'challenge') return this.go('title');
    r.phase = 'bonus';
    r.draft = createDraft(BONUS_DRAFT, { seed: randomSeed(), unlocked: this.s.unlocked, owned: r.pool });
    r.seenUpTo = 0;
    this.save();
    this.go('draft', { run: r });
  },

  // ------------------------------------------------------------ 設定

  openSettings() {
    const st = this.s.settings;
    const row = (key, label, on, desc = '') => `<button type="button" class="set-row" data-set="${key}" role="switch" aria-checked="${on}">
      <span><b>${label}</b>${desc ? `<small>${desc}</small>` : ''}</span><i class="sw${on ? ' on' : ''}"></i></button>`;
    const render = () => `<h2>${ICON.gear} 設定</h2>
      <div class="set-list">
        ${row('sound', '効果音', st.sound)}
        ${row('fast', '対戦をはやく', st.fast, 'CPU の動きやアニメーションが速くなります')}
        ${row('reduce', '動きを減らす', st.reduce, 'ゆれ・回転などの演出をひかえめにします')}
      </div>
      <h3>データ</h3>
      <p class="muted">進み具合・デッキ・図鑑はこのブラウザに保存されます。</p>
      <button type="button" class="btn danger wide" data-reset>${ICON.trash} データをすべて消す</button>
      <p class="muted small">SWIPE DECK プロトタイプ版</p>`;
    const sh = openSheet(render(), { cls: 'settings-wrap', label: '設定' });
    sh.el.addEventListener('click', async (e) => {
      const b = e.target.closest('[data-set]');
      if (b) {
        const k = b.dataset.set;
        st[k] = !st[k];
        this.applySettings();
        this.save();
        sh.body.innerHTML = render();
        audio.sfx('tap');
        return;
      }
      if (e.target.closest('[data-reset]')) {
        const ok = await confirmBox('データを消しますか？', 'デッキ・図鑑・勝った記録がすべて消えます。もとにはもどせません。', '消す', 'やめる', true);
        if (!ok) return;
        this.s = store.clear();
        this.save();
        this.applySettings();
        sh.close();
        toast('データを消しました');
        this.go('title');
      }
    });
    return sh;
  },
};

// ---------------------------------------------------------------- 起動

function boot() {
  app.applySettings();
  reduceQuery?.addEventListener?.('change', () => app.applySettings());
  const wake = () => audio.unlock();
  window.addEventListener('pointerdown', wake, { passive: true });
  window.addEventListener('keydown', wake);
  document.addEventListener('contextmenu', (e) => {
    if (e.target.closest('.card, .unit, .slot, .swipe')) e.preventDefault();
  });
  app.go('title');
  // 動作確認（自動テスト）用
  window.__swipedeck = app;
}

boot();
