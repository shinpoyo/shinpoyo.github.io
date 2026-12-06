// トップの作品カードをジャンルで絞り込む（_tools/build.py の chips_html）。JS がないときはボタンを出さず、全部見せる
document.querySelectorAll('[data-filter]').forEach((bar) => {
  const list = bar.parentElement.querySelector('ul.works');
  if (!list) return;
  bar.hidden = false;
  bar.addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-cat]');
    if (!btn) return;
    const cat = btn.dataset.cat;
    bar.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
    list.querySelectorAll('li.work').forEach((li) => { li.hidden = !!cat && li.dataset.cat !== cat; });
  });
});
