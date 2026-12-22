// トップの作品カードや一覧が、スクロールして画面に入ったときに、下からふわっと出てくるようにする（site.css の .rv / .rv-in）。
// 隠すのは、読み込んだときに画面より下にあるものだけ（はじめから見えているものは、そのまま）。
// JavaScript が動かないとき・端末で「動きを減らす」にしているときは、何もしない（ずっと見えたまま）。
(() => {
  if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const below = [...document.querySelectorAll('.top .works > li, .daily > li, .cols2 > section, .top > .news')]
    .filter((el) => el.getBoundingClientRect().top > innerHeight);
  if (!below.length) return;
  const io = new IntersectionObserver((entries) => {
    let n = 0;
    for (const en of entries) {
      if (!en.isIntersecting) continue;
      io.unobserve(en.target);
      en.target.style.animationDelay = Math.min(n++ * 70, 280) + 'ms'; // 同じ行のカードは、少しずつずらして出す
      en.target.classList.replace('rv', 'rv-in');
    }
  }, { rootMargin: '0px 0px -40px 0px' });
  below.forEach((el) => { el.classList.add('rv'); io.observe(el); });
})();
