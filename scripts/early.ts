/** npm run early: how long a new player waits between purchases, in game days and in seconds at 4x. */
import { DAY_SECONDS } from '../src/game/data';
import * as G from '../src/game/engine';
import { play } from './bot';

for (const seed of [1, 2, 3]) {
  let had = '', wait = 0, idle = 0, longest = 0;
  const at: string[] = [];
  const s = play({
    days: 90,
    seed,
    onDay: (t) => {
      const things = [t.nextId, t.floors, t.w, ...t.shafts.map((h) => h.level)].join();
      wait = things === had ? wait + 1 : 0;
      had = things;
      if (wait && t.day <= 31) idle++;
      if (t.star < 3) longest = Math.max(longest, wait);
      if ([5, 10, 20, 30, 60].includes(t.day)) at.push(`day ${t.day}: ${t.floors} floors, ${t.units.length} units, $${Math.round(G.money(t).net)} a day`);
    },
  });
  console.log(`seed ${seed}: 2 stars day ${s.starDays[2]}, 3 stars day ${s.starDays[3] ?? '-'}. Days with nothing bought in the first 30: ${idle}. Longest wait before 3 stars: ${longest} days, ${(longest * DAY_SECONDS) / 4}s at 4x`);
  console.log(`  ${at.join(' | ')}`);
}
