/** The opening lessons and a few one-time tips. Each is one small bubble under the top plates. */
import { app } from '../app';
import { UNITS } from '../game/data';
import * as G from '../game/engine';
export interface Tip { who: number; name: string; says: string; does: string; button?: { label: string; act: string }; skip?: boolean; key?: string }
const lena = () => app.s.units.find((u) => u.name === 'Lena Ortiz');
/** Move the opening lessons along when the player has done what was asked, in any order. */
export function track() {
  const s = app.s, built = s.units.length;
  if (s.tut === 1 && s.units.some((u) => UNITS[u.t].family === 'shop')) s.tut = 2;
  if (s.tut === 2 && s.floors >= 2) s.tut = 3;
  if (s.tut === 3 && (built >= 3 || s.day > 12)) s.tut = 4;
  if (s.tut === 4) { const l = lena(); if (!l || l.rent !== 1) { s.tut = 5; if (!app.jobs.length && s.staff.cleaner < 1) { s.help.clean = 0; app.makeJobs(); } } }
  if (s.tut === 5 && (s.asked.job || (s.staff.cleaner > 0 && !app.jobs.length))) s.tut = 6;
  app.hint = s.tut === 1 && G.isFree(s, 0, 0, 2) && !app.placing ? { f: 0, x: 0, w: 2, label: `Corner Shop|$${UNITS.shop.cost}` } : null;
}
export function tip(): Tip | null {
  const s = app.s, l = lena(), LEN = { who: 1, name: 'Lena Ortiz, Studio Condo' }, BO = { who: -1, name: 'Bo, your doorkeeper' };
  if (s.tut === 1) return { ...LEN, says: '“I’d love a shop nearby.”', does: 'Tap the empty space to build a Corner Shop.', skip: true };
  if (s.tut === 2) return { ...BO, says: 'Lena is much happier. Time to grow.', does: 'Tap Add floor on the crane.', skip: true };
  if (s.tut === 3) return { ...BO, says: 'A whole floor to fill.', does: 'Tap floor 2 to build an office or a condo.', skip: true };
  if (s.tut === 4) return l ? { ...LEN, says: `“It’s ${l.H >= 70 ? 'lovely' : 'nice'} here now.”`, does: 'Tap my room and raise the rent to 110%. See what it costs you.', skip: true } : null;
  if (s.tut === 5 && app.jobs.length) return { ...BO, says: 'We have no cleaner yet.', does: 'Tap the glowing mess to tidy it yourself.', skip: true };
  if (s.tut === 6) return { ...BO, says: 'You know the ropes.', does: 'Goals shows what earns your second star.', button: { label: 'Open Goals', act: 'tipgoals' } };
  if (s.tut < 7) return null;
  const once = (k: string, t: Tip): Tip | null => (s.asked[k] ? null : { ...t, key: k });
  if (s.floors >= 4 && !s.shafts.length) return once('lift', { ...BO, says: 'Stairs only reach floor 4.', does: 'Build an elevator before you go higher.', button: { label: 'Show me', act: 'tip:lift' } });
  if (s.event) return once('guest', { ...BO, says: 'Someone is at the door.', does: 'Tap them to hear what they want. They will wait.' });
  if (s.star >= 2) { const t = once('plates', { ...BO, says: 'The top bar is all buttons.', does: 'Tap your money for rents, and the face to see who is unhappy.' }); if (t) return t; }
  const need = G.loads(s);
  if (s.units.length >= 8 && !s.staff.cleaner && s.clean < 85) return once('crew', { ...BO, says: 'I can’t keep up with the mess.', does: 'Hire a cleaner before people complain.', button: { label: 'Show me', act: 'tip:crew' } });
  if (need.tech > 0.6 && !s.staff.tech && s.repair < 80) return once('fix', { ...BO, says: 'Things are breaking.', does: 'Hire a technician.', button: { label: 'Show me', act: 'tip:fix' } });
  if (s.shafts.some((h) => G.fullness(h) > 1)) return once('full', { ...BO, says: 'The elevator is packed.', does: 'Upgrade it, serve fewer floors, or add another.', button: { label: 'Show me', act: 'tip:full' } });
  return null;
}
