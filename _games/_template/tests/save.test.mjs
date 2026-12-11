import { test } from 'node:test';
import assert from 'node:assert/strict';
import { makeSave, PREFIX } from '../js/save.js';

function memoryStorage() {
  const m = new Map();
  return { getItem: (k) => (m.has(k) ? m.get(k) : null), setItem: (k, v) => m.set(k, String(v)), keys: () => [...m.keys()] };
}

test('セーブのキーはゲームの id で始まる', () => {
  const s = memoryStorage();
  makeSave(s).save('best', 12);
  assert.deepEqual(s.keys(), [PREFIX + 'best']);
  assert.ok(!PREFIX.startsWith('_'), 'ひな形の id のままになっていない');
});

test('保存したものを読み戻せる。なければ初期値', () => {
  const save = makeSave(memoryStorage());
  assert.equal(save.load('best', 0), 0);
  save.save('best', 34);
  assert.equal(save.load('best', 0), 34);
});

test('壊れたデータでも止まらない', () => {
  const s = memoryStorage();
  s.setItem(PREFIX + 'best', '{壊れた');
  assert.equal(makeSave(s).load('best', 0), 0);
});
