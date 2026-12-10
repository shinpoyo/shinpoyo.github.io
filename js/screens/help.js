// あそびかた（10枚デッキ × 5ターン × 3デートスポット対決）

import { RULES, DRAFT, BONUS_DRAFT, KEYWORDS, KW_ORDER, UNIT_TAGS, TAGS } from '../rules.js';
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
          <li><i class="c-like">${ICON.heart}</i><b>出会う</b><span>${DRAFT.size} 人をスワイプ</span></li>
          <li><i class="c-blue">${ICON.deck}</i><b>組む</b><span>${RULES.deckSize} 枚のデッキに</span></li>
          <li><i class="c-orange">${ICON.sword}</i><b>対決</b><span>3 スポット 5 ターン</span></li>
          <li><i class="c-gold">${ICON.trophy}</i><b>ごほうび</b><span>新しい相手＆カード</span></li>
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
          <li>出会いは <b>${DRAFT.size} 人</b>、獲得は <b>${DRAFT.maxPicks} 人</b>まで（同名カードは ${RULES.maxCopies} 枚まで）。</li>
          <li><b>SUPER LIKE</b> は ${DRAFT.supers} 回だけ。魅力アップ・コストダウン・特殊能力つきで手に入ります。</li>
          <li>カードを<b>タップ</b>すると詳しいプロフィールを確認できます（選んだことにはなりません）。</li>
          <li>スワイプが苦手なら下のボタンでも操作OK。${ICON.undo} で ${DRAFT.undos} 回までもどせます。</li>
        </ul>
      </section>

      <section class="panel hs">
        <h2>${ICON.deck} ${RULES.deckSize} 枚デッキ＆趣味タグ</h2>
        <div class="tags help-tags">${UNIT_TAGS.map((t) => `<span class="tchip hot" style="--tc:${TAGS[t].color}">${TAGS[t].emoji}<span>${TAGS[t].name}</span></span>`).join('')}</div>
        <ul>
          <li>獲得したカードから <b>${RULES.deckSize} 枚</b>をえらびます（最初は「おまかせ」で自動編成）。</li>
          <li>足りない分は「新人タロウ（コスト 1・魅力 2）」が自動で入ります。</li>
          <li><b>同じ趣味タグを 3〜4 枚そろえる</b>と、対戦で「相性マッチ」が発動しやすくなり強力です！</li>
          <li>お気に入りデッキは ${ICON.save} から 3 つまで保存できます。</li>
        </ul>
      </section>

      <section class="panel hs">
        <h2>${ICON.sword} 3 デートスポット対決（全 ${RULES.turns} ターン）</h2>
        <ul>
          <li>場にはランダムな <b>3 つのデートスポット</b>が出現。それぞれのスポットで合計<b>魅力</b>を競います。</li>
          <li><b>全 ${RULES.turns} ターン終了時</b>に、より多くのスポットを制圧した方の勝ち！（制圧数が同じなら 3 スポットの合計魅力で決着）</li>
          <li><b>アプローチPt（コスト）</b>は 1 ターン目 1 → 2 → 3 → 4 → 5 と毎ターン増加。1 スポットに片側 <b>${RULES.slotsPerSpot} 人まで</b>配置できます。</li>
          <li>手札からカードを出したいスポットに<b>予約</b>し、<b>「アピール！」</b>を押すとおたがい<b>同時公開</b>で解決されます（予約したメンバーはタップで取り消しOK）。</li>
          <li><b>💖 相性マッチ</b>：同じスポットに<b>同じ趣味タグが 2 人そろうと魅力 +${RULES.pairBonus[2]}、3 人で +${RULES.pairBonus[3]}</b> のボーナス！</li>
          <li>各デートスポットには「カフェは魅力 +2」「3 人そろうと全員 +2」などの固有ルールがあります。スポット名をタップすると詳細を確認できます。</li>
        </ul>
      </section>

      <section class="panel hs">
        <h2>能力（キーワード）</h2>
        <div class="kw-list">${KW_ORDER.map((k) => `<div class="kw-row"><span class="k">${KW_ICON[k]}${KEYWORDS[k].name}</span><p>${KEYWORDS[k].desc}</p></div>`).join('')}</div>
        <p class="muted small">「登場時」は公開した瞬間、「常時」は場にいるあいだずっと、「終了時」は毎ターンの終わりに発動します。</p>
      </section>

      <section class="panel hs">
        <h2>${ICON.flag} モード</h2>
        <dl class="modes">
          <dt>スワイプチャレンジ</dt><dd>${DRAFT.size} 人の出会いから新しい ${RULES.deckSize} 枚デッキを作ります。</dd>
          <dt>CPUバトル</dt><dd>いまのデッキで ${CPUS.length} 人のライバルと対決。初勝利で<b>ごほうびカード</b>が解放され、次のライバルに挑戦できます。</dd>
          <dt>連勝チャレンジ</dt><dd>新しいデッキで ${CPUS.length} 人抜きに挑戦！勝つたびに<b>ボーナス出会い</b>（${BONUS_DRAFT.size} 人から ${BONUS_DRAFT.maxPicks} 人・SUPER LIKE ${BONUS_DRAFT.supers} 回）で強化できます。</dd>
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
