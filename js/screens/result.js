// リザルト画面：勝敗・ランク・成績・MVP・ごほうび・使ったデッキ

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
  const ratio = r.hp / r.maxHp;
  if (ratio >= 0.75) return 'S';
  if (ratio >= 0.5) return 'A';
  if (ratio >= 0.25) return 'B';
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
      chBlock = `<div class="rs-ch panel"><b>${ch.stage} 連勝！</b><p>次の相手は <b>${esc(nx.name)}</b>。その前にボーナス出会い（6 枚から 2 枚）でデッキを強くしよう。</p></div>`;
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

  const mvp = r.mvp
    ? `<div class="rs-mvp panel"><div class="mv-card" data-id="${r.mvp.id}" data-sup="${r.mvp.sup ? 1 : 0}">${thumbCard(r.mvp.id, r.mvp.sup)}</div>
        <div><h3>MVP</h3><p>「${esc(CARD_MAP[r.mvp.id].name)}」が <b>${r.mvp.v}</b> ダメージ！</p></div></div>`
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
      <div class="rs-stats panel">
        <div><span>のこり HP</span><b>${r.hp}<small>/${r.maxHp}</small></b></div>
        <div><span>与えたダメージ</span><b>${r.dealt}</b></div>
        <div><span>倒したユニット</span><b>${r.kills}</b></div>
        <div><span>使ったカード</span><b>${r.played}</b></div>
      </div>
      ${mvp}
      <details class="rs-deck panel">
        <summary>使ったデッキ（${realDeck.length} 枚${fillerN ? `＋みならい兵 ${fillerN}` : ''}）</summary>
        <div class="card-grid">${realDeck.map((c) => thumbCard(c.id, c.sup, { attrs: `data-sup="${c.sup ? 1 : 0}" role="button" tabindex="0"` })).join('')}</div>
      </details>
    </div>
    <footer class="rs-foot">${buttons}</footer>`;

  // 演出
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
