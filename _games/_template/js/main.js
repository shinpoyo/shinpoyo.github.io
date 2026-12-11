import { makeSave } from './save.js';

const save = makeSave();
const best = save.load('best', 0);

document.getElementById('best').textContent = best ? `ベスト：${best}` : '';
document.getElementById('start').addEventListener('click', () => {
  // ここからゲームを作る
});
