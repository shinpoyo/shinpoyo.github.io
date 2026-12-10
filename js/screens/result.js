// リザルト画面：勝敗・3スポット結果・ランク・成績・MVP・ごほうび・使ったデッキ

import { SPOT_MAP, BONUS_DRAFT } from '../rules.js';
import { CPU_MAP } from '../cpus.js';
import { CARD_MAP } from '../cards.js';
import { deckName } from '../deck.js';
import { bigCard, thumbCard } from '../ui/cardview.js';
import { showCardDetail } from '../ui/detail.js';
import { ICON } from '../ui/icons.js';
import { esc, anim, burst, pressable, toast, confirmBox } from '../ui/dom.js';
import { sfx } from '../audio.js';
import { cpuFace } from './select.js';

function rankOf(r) {
  if (!r.win) return null;
  const diff = (r.totals?.[0] ?? 0) - (r.totals?.[1] ?? 0);
  if ((r.wins?.[0] ?? 0) >= 3) return 'S';
  if (diff >= 12) return 'A';
  if (diff >= 5) return 'B';
  return 'C';
}

export default function resultScreen(root, r, app) {
  const cpu = CPU_MAP[r.cpu];
  const rank = rankOf(r);
  const ch = r.challenge;
  const kind = r.win ? 'win' : r.draw ? 'draw' : 'lose';
  const realDeck = r.deck.filter((c) => !c.filler);
  const fillerN = r.deck.length - realDeck.length;

  let chBlock = '';
  if (ch) {
    if (ch.clear) {
      chBlock = `<div class="rs-ch clear panel"><b>${ICON.trophy}連勝チャレンジ クリア！</b><p>${ch.total} 人ぜんいんに勝ちました。すごい！</p></div>`;
    } else if (ch.over) {
      chBlock = `<div class="rs-ch over panel"><b>記録：${ch.stage} 連勝</b><p>連勝チャレンジはここまで。ベスト記録 ${app.s.rec.best} 連勝</p></div>`;
    } else {
      const nx = CPU_MAP[ch.next];
      chBlock = `<div class="rs-ch panel"><b>${ch.stage} 連勝！</b><p>次の相手は <b>${esc(nx.name)}</b>。その前にボーナス出会い（${BONUS_DRAFT.size} 枚から ${BONUS_DRAFT.maxPicks} 枚）でデッキを強くしよう。</p></div>`;
    }
  }

  let reward = '';
  if (r.unlockedCard) {
    const c = CARD_MAP[r.unlockedCard];
    reward = `<div class="rs-reward panel">
      <h3>${ICON.trophy}ごほうび</h3>
      <div class="rw-card">${bigCard(c.id, false, { quote: false })}</div>
      <p>「${esc(c.name)}」が出会いに出るようになった！</p>
      ${r.nextCpu ? `<div class="rw-next">${cpuFace(CPU_MAP[r.nextCpu], 'sm')}<p>次の相手 <b>${esc(CPU_MAP[r.nextCpu].name)}</b> があらわれた！</p></div>` : ''}
    </div>`;
  }

  const spotsBlock = r.spots?.length
    ? `<div class="rs-spots panel">${r.spots.map((sp) => {
      const def = SPOT_MAP[sp.id];
      const cls = sp.winner === 0 ? 'win' : sp.winner === 1 ? 'lose' : 'draw';
      const label = sp.winner === 0 ? 'WIN' : sp.winner === 1 ? 'LOSE' : 'DRAW';
      return `<div class="rs-sp ${cls}" style="--sc:${def?.color || '#ff3b6b'}">
        <span class="rs-sp-em">${def?.emoji || '📍'}</span>
        <b class="rs-sp-nm">${esc(def?.name || sp.id)}</b>
        <div class="rs-sp-sc"><strong class="me">${sp.p0}</strong><span>-</span><strong class="op">${sp.p1}</strong></div>
        <em class="rs-sp-tag">${label}</em>
      </div>`;
    }).join('')}</div>`
    : '';

  const mvp = r.mvp
    ? `<div class="rs-mvp panel"><div class="mv-card" data-id="${r.mvp.id}" data-sup="${r.mvp.sup ? 1 : 0}">${thumbCard(r.mvp.id, r.mvp.sup)}</div>
        <div><h3>MVP</h3><p>「${esc(CARD_MAP[r.mvp.id].name)}」が魅力 <b>${r.mvp.power}</b> で大活躍！</p></div></div>`
    : '';

  let buttons = '';
  if (ch && !ch.clear && !ch.over) {
    buttons = `<button class="btn primary wide xl" type="button" data-act="bonus">${ICON.heart}ボーナス出会いへ</button>`;
  } else if (ch) {
    buttons = `<button class="btn gold wide" type="button" data-act="keep">${ICON.save}このデッキを「いまのデッキ」にする</button>
      <div class="row2">
        <button class="btn" type="button" data-act="title">${ICON.back}タイトル</button>
        <button class="btn primary" type="button" data-act="again-ch">${ICON.flag}もう一度挑戦</button>
      </div>`;
  } else {
    buttons = `<button class="btn primary wide xl" type="button" data-act="${r.win ? 'select' : 'rematch'}">${r.win ? `${ICON.sword}次の相手をえらぶ` : `${ICON.sword}もう一度たたかう`}</button>
      <div class="row3">
        <button class="btn" type="button" data-act="${r.win ? 'rematch' : 'select'}">${r.win ? 'もう一度' : '相手をえらぶ'}</button>
        <button class="btn" type="button" data-act="deck">デッキ</button>
        <button class="btn" type="button" data-act="swipe">新しく作る</button>
      </div>
      <button class="btn plain wide" type="button" data-act="title">${ICON.back}タイトルへ</button>`;
  }

  root.innerHTML = `
    <div class="scroll rs">
      <div class="rs-head ${kind}">
        <p class="rs-big">${r.win ? 'WIN!' : r.draw ? 'DRAW' : 'LOSE…'}</p>
        ${rank ? `<div class="rank rk-${rank}"><span>ランク</span><b>${rank}</b></div>` : ''}
        ${r.surrendered ? '<p class="muted">こうさんしました</p>' : ''}
      </div>
      <div class="rs-cpu" style="--cc:${cpu.color}">${cpuFace(cpu)}<p class="bubble left">${esc(r.win ? cpu.lines.lose : r.draw ? 'いい勝負だったね！' : cpu.lines.win)}</p></div>
      ${chBlock}
      ${reward}
      ${spotsBlock}
      <div class="rs-stats panel">
        <div><span>制圧スポット</span><b>${r.wins?.[0] ?? 0}<small> - ${r.wins?.[1] ?? 0}</small></b></div>
        <div><span>合計魅力</span><b>${r.totals?.[0] ?? 0}<small> - ${r.totals?.[1] ?? 0}</small></b></div>
        <div><span>最大相性マッチ</span><b>+${r.chemPeak ?? 0}</b></div>
        <div><span>使ったカード</span><b>${r.played ?? 0}</b></div>
      </div>
      ${mvp}
      <details class="rs-deck panel">
        <summary>使ったデッキ（${realDeck.length} 枚${fillerN ? `＋新人タロウ ${fillerN}` : ''}）</summary>
        <div class="card-grid">${realDeck.map((c) => thumbCard(c.id, c.sup, { attrs: `data-sup="${c.sup ? 1 : 0}" role="button" tabindex="0"` })).join('')}</div>
      </details>
    </div>
    <footer class="rs-foot">${buttons}</footer>`;

  const head = root.querySelector('.rs-big');
  anim(head, [{ transform: 'scale(.3) rotate(-10deg)', opacity: 0 }, { transform: 'scale(1.1) rotate(-3deg)', opacity: 1, offset: 0.7 }, { transform: 'scale(1) rotate(-3deg)', opacity: 1 }], { duration: 520, easing: 'ease-out', raw: true });
  if (r.win) {
    const rr = root.getBoundingClientRect();
    setTimeout(() => burst(root, rr.width / 2, 90, { n: 24, spread: rr.width * 0.5, life: 1200 }), 200);
  }
  if (r.unlockedCard) {
    setTimeout(() => sfx('unlock'), 500);
    const rc = root.querySelector('.rw-card');
    if (rc) anim(rc, [{ transform: 'rotateY(90deg) scale(.6)', opacity: 0 }, { transform: 'rotateY(0) scale(1)', opacity: 1 }], { duration: 520, delay: 400, fill: 'backwards', easing: 'ease-out', raw: true });
  }

  pressable(root, '.rs-deck .card, .mv-card', {
    tap: (t) => showCardDetail(t.dataset.id, t.dataset.sup === '1'),
  });
  pressable(root, '.rw-card .card', { tap: (t) => showCardDetail(t.dataset.id, false) });

  root.addEventListener('click', async (e) => {
    const b = e.target.closest('[data-act]');
    if (!b) return;
    sfx('tap');
    switch (b.dataset.act) {
      case 'bonus': app.startBonus(); break;
      case 'select': app.go('select'); break;
      case 'rematch': app.toBattle(cpu, 'free'); break;
      case 'deck': app.go('deck', { from: 'result', mode: 'free' }); break;
      case 'swipe': app.startDraft('free'); break;
      case 'title': app.go('title'); break;
      case 'again-ch': app.startDraft('challenge'); break;
      case 'keep': {
        if (app.s.current) {
          const ok = await confirmBox('「いまのデッキ」を入れかえますか？', `「${esc(app.s.current.name)}」は消えます（保存したデッキは残ります）。`, '入れかえる');
          if (!ok) return;
        }
        const d = ch.deck;
        app.s.current = { name: deckName(d.pool, d.keys), pool: d.pool, keys: d.keys, fresh: [] };
        app.save();
        b.disabled = true;
        toast('「いまのデッキ」にしました。CPUバトルで使えます');
        break;
      }
      default: break;
    }
  });
  return {};
}
