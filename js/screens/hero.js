// ヒーロー（推しリーダー）選択画面：最初に 1 人選んでスワイプへ進む

import { HEROES, TAGS, DRAFT } from '../rules.js';
import { photoHTML } from '../art.js';
import { tagPill } from '../ui/cardview.js';
import { ICON } from '../ui/icons.js';
import { esc } from '../ui/dom.js';
import { sfx } from '../audio.js';

export default function heroScreen(root, { mode = 'free' }, app) {
  let idx = Math.max(0, HEROES.findIndex((h) => h.id === app.s.current?.heroId));

  function render() {
    const h = HEROES[idx];
    const t = TAGS[h.tag];
    root.innerHTML = `
      <header class="hdr">
        <button class="icon-btn" type="button" data-act="back" aria-label="タイトルへ">${ICON.back}</button>
        <h1>ヒーローをえらぶ<small>${mode === 'challenge' ? '5 人抜きチャレンジ' : 'あなたのリーダー＆相性の基準になる 1 人'}</small></h1>
      </header>

      <div class="hero-tabs" role="tablist" aria-label="ヒーロー一覧">
        ${HEROES.map((x, i) => {
          const xt = TAGS[x.tag];
          return `<button class="htab${i === idx ? ' on' : ''}" type="button" role="tab" aria-selected="${i === idx}" data-i="${i}" style="--hc:${x.color}">
            <span class="htab-pic">${photoHTML(x.art, { eager: true })}</span>
            <span class="htab-em">${xt.emoji}</span>
            <b>${esc(x.name)}</b>
          </button>`;
        }).join('')}
      </div>

      <div class="hero-stage">
        <div class="hero-card" style="--hc:${h.color};--tc:${t.color}">
          <div class="hero-photo">
            ${photoHTML(h.art, { eager: true })}
            <div class="hero-scrim" aria-hidden="true"></div>
            <div class="hero-badge">LEADER</div>
            <div class="hero-info">
              <div class="hero-nm">
                <b>${esc(h.name)}</b><span class="age">${h.age}</span>${tagPill(h.tag)}
              </div>
              <div class="hero-sub">${ICON.briefcase}<span>${esc(h.job)}</span><span>·</span>${ICON.pin}<span>${esc(h.area)}</span></div>
              <p class="hero-quote">${esc(h.quote)}</p>
            </div>
          </div>
          <div class="hero-skills">
            <div class="hsk passive">
              <span class="hsk-lbl">💖 相性パッシブ</span>
              <p>${esc(h.passive)}</p>
            </div>
            <div class="hsk sp">
              <span class="hsk-lbl">${ICON.star} 必殺アピール（試合中 1 回）</span>
              <b>${esc(h.sp.name)}</b>
              <p>${esc(h.sp.desc)}</p>
            </div>
          </div>
        </div>
      </div>

      <footer class="hero-foot">
        <button class="btn primary wide xl" type="button" data-act="go">${ICON.heart}<span>${esc(h.name)}で ${DRAFT.size} 人の出会いへ！</span></button>
      </footer>`;
  }

  root.addEventListener('click', (e) => {
    const tab = e.target.closest('[data-i]');
    if (tab) {
      idx = +tab.dataset.i;
      sfx('select');
      render();
      return;
    }
    const b = e.target.closest('[data-act]');
    if (!b) return;
    sfx('tap');
    if (b.dataset.act === 'back') app.go('title');
    else if (b.dataset.act === 'go') app.startDraftWithHero(HEROES[idx].id, mode);
  });

  render();
  return {};
}
