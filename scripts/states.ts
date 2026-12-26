/** tsx scripts/states.ts <folder>: saves example towers from the simulated player, for screenshots and testing. */
import { writeFileSync } from 'node:fs';
import type { State } from '../src/game/engine';
import { play } from './bot';

const dir = process.argv[2];
const want: Record<string, number> = { early: 14, mid: 50, big: 110, huge: 215 };
let last = 0;
let s: State | undefined;
for (const [name, day] of Object.entries(want)) {
  s = play({ days: day - last, from: s, seed: 1 });
  last = day;
  Object.assign(s, { name: 'Rho Tower', tut: 7, event: null });
  writeFileSync(`${dir}/${name}.json`, JSON.stringify(s));
  console.log(name, `${s.floors} floors, ${s.w} wide, ${s.star} stars, ${s.units.length} units`);
}
