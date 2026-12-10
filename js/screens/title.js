// タイトル画面（マッチングアプリ風ホーム）

import { DRAFT, RULES } from '../rules.js';
import { CARDS, COLLECTIBLE } from '../cards.js';
import { CPUS } from '../cpus.js';
import { thumbCard } from '../ui/cardview.js';
import { ICON } from '../ui/icons.js';
import { esc, toast } from '../ui/dom.js';
import { sfx } from '../audio.js';

function pick(list) {
  return list[Math.floor(Math.random() * list.length)];
}

export default function titleScreen(root, params, app) {
  const s = app.s;
  const pool = CARDS.filter((c) => !c.token && (!c.reward || s.unlocked.includes(c.id)));
  const center = pick(pool.filter((c) => c.rarity === 'SSR'));
  const left = pick(pool.filter((c) => c.rarity === 'SR' && c.type === 'unit'));
  const right = pick(pool.filter((c) => (c.rarity === 'R' || c.rarity === 'N') && c.type === 'unit' && c.id !== left.id));
  const got = COLLECTIBLE.filter((c) => s.dex.got[c.id]).length;
  const beaten = CPUS.filter((c) => s.beaten.includes(c.id)).length;
  const hasDeck = !!s.current;

  root.innerHTML = `
    <div class="ttl-top">
      <div class="ttl-rec">
        <span class="pill">${ICON.trophy}ライバル ${beaten}/${CPUS.length}</span>
        <span class="pill">${ICON.flag}連勝 ${s.rec.best}</span>
        <span class="pill">${ICON.book}図鑑 ${got}/${COLLECTIBLE.length}</span>
      </div>
      <button class="icon-btn" type="button" data-act="settings" aria-label="設定">${ICON.gear}</button>
    </div>
    <div class="ttl-hero">
      <div class="fan" aria-hidden="true">
        ${thumbCard(left.id, false, { cls: 'f1' })}
        ${thumbCard(right.id, false, { cls: 'f3' })}
        ${thumbCard(center.id, true, { cls: 'f2' })}
      </div>
      <div class="brand">
        <span class="brand-ico" aria-hidden="true">${ICON.heart}</span>
        <h1 class="logo"><span class="l1">SWIPE</span><span class="l2">DECK</span></h1>
      </div>
      <p class="tag">スワイプで出会って、3つのデートスポットを制覇。</p>
    </div>
    <nav class="ttl-menu">
      ${s.run ? `<button class="btn green big" type="button" data-act="resume">${ICON.play}<span>つづきから<small>${esc(app.runLabel())}</small></span></button>` : ''}
      <button class="btn primary big" type="button" data-act="swipe">${ICON.heart}<span>スワイプチャレンジ<small>${DRAFT.size} 人の出会いから、${RULES.deckSize} 枚デッキを作る</small></span></button>
      <button class="btn blue big${hasDeck ? '' : ' soft'}" type="button" data-act="cpu">${ICON.sword}<span>CPUバトル<small>${hasDeck ? `「${esc(s.current.name)}」で ${RULES.turns} ターン対決` : 'まずはスワイプでデッキを作ろう'}</small></span></button>
      <button class="btn gold big" type="button" data-act="streak">${ICON.flag}<span>連勝チャレンジ<small>${RULES.deckSize} 枚デッキで 5 人抜きをめざす</small></span></button>
    </nav>
    <div class="ttl-sub">
      <button type="button" class="sub-btn" data-act="deck">${ICON.deck}<span>デッキ</span></button>
      <button type="button" class="sub-btn" data-act="dex">${ICON.book}<span>図鑑</span></button>
      <button type="button" class="sub-btn" data-act="help">${ICON.question}<span>あそびかた</span></button>
    </div>`;

  root.addEventListener('click', (e) => {
    const b = e.target.closest('[data-act]');
    if (!b) return;
    sfx('tap');
    switch (b.dataset.act) {
      case 'settings': app.openSettings(); break;
      case 'resume': app.resume(); break;
      case 'swipe': app.startDraft('free'); break;
      case 'streak': app.startDraft('challenge'); break;
      case 'cpu':
        if (!hasDeck) {
          toast('まずはスワイプチャレンジで、デッキを作ろう');
          return;
        }
        app.go('select');
        break;
      case 'deck':
        if (!hasDeck) {
          toast('まだデッキがありません。スワイプチャレンジで作ろう');
          return;
        }
        app.go('deck', { from: 'title', mode: 'free' });
        break;
      case 'dex': app.go('dex'); break;
      case 'help': app.go('help'); break;
      default: break;
    }
  });
}
