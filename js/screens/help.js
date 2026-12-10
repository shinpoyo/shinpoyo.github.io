// あそびかた

import { RULES, DRAFT, BONUS_DRAFT, KEYWORDS, KW_ORDER } from '../rules.js';
import { CPUS } from '../cpus.js';
import { ICON, KW_ICON } from '../ui/icons.js';
import { sfx } from '../audio.js';

export default function helpScreen(root, params, app) {
  root.innerHTML = `
    <header class="hdr">
      <button class="icon-btn" type="button" data-act="back" aria-label="もどる">${ICON.back}</button>
      <h1>あそびかた</h1>
    </header>
    <div class="scroll help">
      <section class="panel hs flow">
        <h2>ゲームの流れ</h2>
        <ol class="steps">
          <li><i class="c-like">${ICON.heart}</i><b>出会う</b><span>スワイプでカードをえらぶ</span></li>
          <li><i class="c-blue">${ICON.deck}</i><b>組む</b><span>${RULES.deckSize} 枚のデッキに</span></li>
          <li><i class="c-orange">${ICON.sword}</i><b>戦う</b><span>CPU と対戦</span></li>
          <li><i class="c-gold">${ICON.trophy}</i><b>ごほうび</b><span>新しいカードと相手</span></li>
        </ol>
      </section>

      <section class="panel hs">
        <h2>${ICON.heart} 出会い（スワイプ）</h2>
        <div class="swipe-guide">
          <div class="sg nope"><b>${ICON.x}NOPE</b><span>← 左</span><small>見送る</small></div>
          <div class="sg super"><b>${ICON.star}SUPER LIKE</b><span>↑ 上</span><small>強化して獲得</small></div>
          <div class="sg like"><b>${ICON.heart}LIKE</b><span>右 →</span><small>獲得する</small></div>
        </div>
        <ul>
          <li>カードは 1 枚ずつ、ランダムにあらわれます。出会いは <b>${DRAFT.size} 枚</b>、獲得は <b>${DRAFT.maxPicks} 枚</b>まで。</li>
          <li><b>SUPER LIKE</b> は ${DRAFT.supers} 回だけ。カードごとに決まった強化（攻撃+1、コスト-1、能力がつく など）がついた状態で手に入ります。何が強くなるかはカードの下に出ています。</li>
          <li>カードを<b>タップ</b>すると詳しい説明。タップしただけでは選んだことになりません。</li>
          <li>スワイプが苦手なら、下の <b>NOPE・SUPER・LIKE</b> ボタンでも選べます。${ICON.undo} で ${DRAFT.undos} 回までもどせます。</li>
          <li>同じカードは ${RULES.maxCopies} 枚まで。めずらしいカード（R・SR・SSR）ほど出にくくなっています。</li>
        </ul>
      </section>

      <section class="panel hs">
        <h2>${ICON.deck} デッキ</h2>
        <ul>
          <li>獲得したカードから <b>${RULES.deckSize} 枚</b>をえらびます。はじめは「おまかせ」でえらばれています。</li>
          <li>足りないときは「新人タロウ（1 コスト 1/2）」が入ります。</li>
          <li>コストの軽いカードが少ないと、序盤に何もできません。グラフでかたよりを見ましょう。</li>
          <li>デッキは ${ICON.save} から 3 つまで保存できます。</li>
        </ul>
      </section>

      <section class="panel hs">
        <h2>${ICON.sword} 対戦</h2>
        <ul>
          <li>相手の <b>HP を 0</b> にすれば勝ち。あなたの HP は ${RULES.heroHp}。</li>
          <li><b>エネルギー</b>は毎ターン 1 ずつ増えます（最大 ${RULES.energyCap}）。カード左上の <span class="gem">3</span> がコスト。</li>
          <li>場には<b>左・中・右の 3 レーン</b>。手札をタップ → 出したいレーンをタップでメンバーを出します。いるレーンに出すと入れかわります。</li>
          <li><b>ターン終了</b>で、自分のメンバーが<b>左から順に攻撃</b>。正面に敵がいればそれを、いなければ相手の HP を攻撃します。<b>反撃はありません</b>。</li>
          <li>メンバーは<b>出したターンからすぐ</b>攻撃します。イベントカードは使うとすぐ効果が出て、場には残りません。</li>
          <li>最初の手札は先攻 ${RULES.startHand[0]} 枚・後攻 ${RULES.startHand[1]} 枚。手札は ${RULES.handMax} 枚まで。山札がなくなると、引くたびにダメージ。</li>
          <li>おたがいで ${RULES.turnLimit} ターンたっても決着しないときは、HP の多いほうの勝ちです。</li>
        </ul>
      </section>

      <section class="panel hs">
        <h2>能力（キーワード）</h2>
        <div class="kw-list">${KW_ORDER.map((k) => `<div class="kw-row"><span class="k">${KW_ICON[k]}${KEYWORDS[k].name}</span><p>${KEYWORDS[k].desc}</p></div>`).join('')}
          <div class="kw-row"><span class="k">${ICON.snow}凍結</span><p>次の攻撃をしない（そのあと元にもどる）。</p></div>
        </div>
        <p class="muted small">「登場時」は出したとき、「倒れたとき」は倒されたとき、「ターン開始時」は自分のターンのはじめに効果が出ます。</p>
      </section>

      <section class="panel hs">
        <h2>${ICON.flag} モード</h2>
        <dl class="modes">
          <dt>スワイプチャレンジ</dt><dd>${DRAFT.size} 枚の出会いから、新しいデッキを作ります。作ったデッキは「いまのデッキ」になります。</dd>
          <dt>CPUバトル</dt><dd>いまのデッキで ${CPUS.length} 人の CPU と対戦。はじめて勝つと<b>ごほうびカード</b>が出会いに出るようになり、次の相手があらわれます。</dd>
          <dt>連勝チャレンジ</dt><dd>新しいデッキで ${CPUS.length} 人に続けて挑みます。勝つたびに<b>ボーナス出会い</b>（${BONUS_DRAFT.size} 枚から ${BONUS_DRAFT.maxPicks} 枚・SUPER LIKE ${BONUS_DRAFT.supers} 回）。負けたらおしまい。</dd>
        </dl>
      </section>

      <section class="panel hs">
        <h2>キーボード（パソコン）</h2>
        <p class="muted">出会いで <b>→</b> LIKE、<b>←</b> NOPE、<b>↑</b> SUPER LIKE、<b>Z</b> もどす、<b>Enter</b> 詳細。</p>
      </section>
    </div>`;

  root.addEventListener('click', (e) => {
    if (e.target.closest('[data-act="back"]')) {
      sfx('tap');
      app.go('title');
    }
  });
  return {};
}
