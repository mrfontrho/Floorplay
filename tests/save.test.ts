import assert from 'node:assert/strict';
import { test } from 'node:test';
import { play } from '../scripts/bot';
import { exportCode, importCode, load, read, store } from '../src/save';

const box = new Map<string, string>();
Object.assign(globalThis, { localStorage: { getItem: (k: string) => box.get(k) ?? null, setItem: (k: string, v: string) => void box.set(k, v) } });

test('a tower saves and loads unchanged', () => {
  const s = play({ days: 60 });
  s.name = 'Café "Ünï" <b>';
  assert.ok(store(s));
  assert.deepEqual(load(), { state: JSON.parse(JSON.stringify(s)), problem: false });
});
test('a backup can be moved to another phone', () => {
  const s = play({ days: 30 });
  assert.deepEqual(importCode(`  ${exportCode(s)}\n`), JSON.parse(JSON.stringify(s)));
});
test('damaged saves are refused and kept, never thrown away', () => {
  const s = play({ days: 5 }), code = exportCode(s);
  assert.throws(() => importCode('hello'), /does not look like/);
  assert.throws(() => importCode(code.slice(0, code.length - 40)));
  for (const bad of [{ cash: 'lots' }, { floors: 99 }, { w: 8 }, { units: [{ t: 'castle' }] }, { v: 2 }]) assert.throws(() => read(JSON.stringify({ ...s, ...bad })));
  box.set('floorplay-save-v1', '{"v":1,');
  assert.deepEqual(load(), { state: null, problem: true });
  assert.equal(box.get('floorplay-save-unreadable'), '{"v":1,');
});
test('a tower saved before the newer jobs existed still opens', () => {
  const s = JSON.parse(JSON.stringify(play({ days: 40 }))); for (const r of ['op', 'promo', 'guard']) delete s.staff[r];
  const back = read(JSON.stringify(s)); assert.equal(back.units.length, s.units.length); assert.deepEqual([back.staff.op, back.staff.promo, back.staff.guard, back.staff.cleaner], [0, 0, 0, s.staff.cleaner]);
});
test('landmarks are kept, and saves without any or with unknown ones still open', () => {
  const s = JSON.parse(JSON.stringify(play({ days: 5 }))); delete s.marks; assert.deepEqual(read(JSON.stringify(s)).marks, []);
  s.marks = ['clock', 'clock', 'moon', 'neon']; assert.deepEqual(read(JSON.stringify(s)).marks, ['clock', 'neon']);
});
