// トップの先頭の「注目の作品」を、順番に切り替える（_tools/build.py の hero_html）。
// - 下のつまみ（スマホでは上の線）が伸びきったら次の作品へ。つまみを押す・左右のキー・スワイプでも切り替わる
// - マウスを重ねている間、画面から外れている間、タブが裏にある間は止まる
// - 「止める」ボタンで止めたまま、にできる。キーボードで中を操作したときと、
//   端末で「視差効果を減らす（動きを減らす）」にしている人には、はじめから止めておく
// - JavaScript が動かないときは、1 つめの作品だけを見せる（ボタンは出さない。site.css の html:not(.js)）
(() => {
  const root = document.querySelector('[data-showcase]');
  if (!root) return;
  const slides = [...root.querySelectorAll('.sc-slide')];
  const bgs = [...root.querySelectorAll('.sc-bg > i')];
  const tabs = [...root.querySelectorAll('[role="tab"]')];
  const nav = root.querySelector('.sc-nav');
  const box = root.querySelector('.sc-slides');
  const toggle = root.querySelector('.sc-toggle');
  const count = root.querySelector('.sc-count b');
  if (slides.length < 2 || !nav || !toggle || tabs.length !== slides.length) return;

  let cur = Math.max(0, slides.findIndex((s) => s.classList.contains('on')));
  const paused = new Set(); // 止めている理由（user・hover・touch・view・hidden）

  function update() {
    root.classList.toggle('is-paused', paused.size > 0);
    const stopped = paused.has('user');
    root.classList.toggle('is-stopped', stopped);
    toggle.setAttribute('aria-label', stopped ? '自動の切り替えを再開する' : '自動の切り替えを止める');
    box.setAttribute('aria-live', stopped ? 'polite' : 'off'); // 止めているときだけ、切り替えを読み上げる
  }
  const pause = (why) => { paused.add(why); update(); };
  const resume = (why) => { paused.delete(why); update(); };

  /** 線を最初から伸ばし直す */
  function restart() {
    const bar = tabs[cur].querySelector('.sc-bar i');
    bar.style.animation = 'none';
    void bar.offsetWidth;
    bar.style.animation = '';
  }

  function show(i) {
    i = (i + slides.length) % slides.length;
    if (i === cur) { restart(); return; }
    root.classList.add('is-moved'); // 2 枚目からは、文字を下からふわっと出す（はじめの 1 枚はそのまま）
    [slides[cur], bgs[cur]].forEach((el) => el && el.classList.remove('on'));
    tabs[cur].setAttribute('aria-selected', 'false');
    tabs[cur].tabIndex = -1;
    cur = i;
    [slides[cur], bgs[cur]].forEach((el) => el && el.classList.add('on'));
    tabs[cur].setAttribute('aria-selected', 'true');
    tabs[cur].tabIndex = 0;
    if (count) count.textContent = String(cur + 1).padStart(2, '0');
    restart();
  }

  // 線が伸びきったら次へ（止めている間は、CSS で線も止まる）
  tabs.forEach((tab, i) => {
    tab.querySelector('.sc-bar i').addEventListener('animationend', () => { if (i === cur) show(cur + 1); });
    tab.addEventListener('click', () => show(i));
  });

  // 左右のキーでつまみを移る（Home・End で端へ）
  nav.addEventListener('keydown', (e) => {
    const i = tabs.indexOf(e.target);
    if (i < 0) return;
    const to = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 }[e.key];
    if (to === undefined) return;
    e.preventDefault();
    show(to);
    tabs[cur].focus();
  });

  toggle.addEventListener('click', () => (paused.has('user') ? resume('user') : pause('user')));

  // キーボードで中に入ったら止める（読んでいる途中で変わらないように）。再開は「再開」ボタンで
  root.addEventListener('focusin', (e) => {
    let byKeyboard = false;
    try { byKeyboard = e.target.matches(':focus-visible'); } catch (err) { /* 古いブラウザ：止めない */ }
    if (byKeyboard && e.target !== toggle) pause('user');
  });

  // マウスを作品の上か、つまみの上に重ねている間は止める
  [box, nav].forEach((el) => {
    el.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') pause('hover'); });
    el.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse') resume('hover'); });
  });

  // スマホ：指でさわっている間は止める。左右にはらうと前後の作品へ
  let start = null;
  box.addEventListener('pointerdown', (e) => {
    if (e.pointerType === 'mouse') return;
    start = { x: e.clientX, y: e.clientY };
    pause('touch');
  });
  box.addEventListener('pointerup', (e) => {
    if (!start) return;
    const dx = e.clientX - start.x;
    const dy = e.clientY - start.y;
    start = null;
    resume('touch');
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.3) show(cur + (dx < 0 ? 1 : -1));
  });
  box.addEventListener('pointercancel', () => { start = null; resume('touch'); });

  // 画面から外れている間・タブが裏にある間は止める
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([en]) => (en.intersectionRatio < 0.35 ? pause('view') : resume('view')), { threshold: [0, 0.35, 1] }).observe(root);
  }
  document.addEventListener('visibilitychange', () => (document.hidden ? pause('hidden') : resume('hidden')));

  if (matchMedia('(prefers-reduced-motion: reduce)').matches) paused.add('user');
  update();
  root.classList.add('is-ready');
})();
