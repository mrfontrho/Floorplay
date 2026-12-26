/** npm run balance: plays whole games with different landlords, a few at a time, and prints how far each gets. */
import { spawn } from 'node:child_process';
import { availableParallelism } from 'node:os';
import { fileURLToPath } from 'node:url';
import { line, play } from './bot';

const D = 300;
const runs: [string, () => ReturnType<typeof play>][] = [
  ['sensible, seed 1', () => play({ days: D, seed: 1 })],
  ['sensible, seed 2', () => play({ days: D, seed: 2 })],
  ['sensible, seed 3', () => play({ days: D, seed: 3 })],
  ['sensible + half a day away income', () => play({ days: D, awayDays: 0.5 })],
  ['rents left at 100%', () => play({ days: D, rent: 1 })],
  ['rents 130%', () => play({ days: D, rent: 1.3 })],
  ['greedy: 150%, half the staff', () => play({ days: D, rent: 1.5, care: 0.5 })],
  ['no staff at all', () => play({ days: D, care: 0 })],
  ['1 elevator at most', () => play({ days: D, maxShafts: 1 })],
  ['2 elevators at most', () => play({ days: D, maxShafts: 2 })],
  ['3 elevators at most', () => play({ days: D, maxShafts: 3 })],
  ['greedy 60 days, then sensible', () => play({ days: D, from: play({ days: 60, rent: 1.5, care: 0.5 }) })],
];
const only = process.argv[2];
if (only) { const [name, run] = runs[Number(only)]; console.log(line(name, run())); }
else {
  const out: string[] = []; let next = 0;
  const work = async () => {
    while (next < runs.length) {
      const i = next++;
      await new Promise<void>((done, fail) => {
        const p = spawn(process.execPath, [...process.execArgv, fileURLToPath(import.meta.url), String(i)], { stdio: ['ignore', 'pipe', 'inherit'] });
        out[i] = ''; p.stdout.on('data', (d) => (out[i] += d)); p.on('close', (c) => (c ? fail(Error(`${runs[i][0]} failed`)) : done()));
      });
    }
  };
  await Promise.all(Array.from({ length: Math.max(1, Math.min(4, availableParallelism() - 1)) }, work));
  console.log(out.join('').trim());
}
