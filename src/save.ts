import { LANDMARKS, UNITS, ROLES } from './game/data';
import { newGame, refresh, type State } from './game/engine';
const KEY = 'floorplay-save-v1', BROKEN = 'floorplay-save-unreadable', PREFS = 'floorplay-prefs-v1';
export interface Prefs { sound: boolean; calm: boolean; large: boolean; installSeen: boolean }
export const prefs: Prefs = { sound: true, calm: false, large: false, installSeen: false };
export function loadPrefs() { try { Object.assign(prefs, JSON.parse(localStorage.getItem(PREFS) || '{}')); } catch { /* keep the defaults */ } }
export function savePrefs() { try { localStorage.setItem(PREFS, JSON.stringify(prefs)); } catch { /* private mode */ } }

const num = (v: unknown) => typeof v === 'number' && Number.isFinite(v);
/** Check a save from storage or a backup, and fill in anything an older version did not have. */
export function read(text: string): State {
  const raw = JSON.parse(text), base = newGame(1);
  if (!raw || typeof raw !== 'object' || raw.v !== 1) throw Error('This is not a Floorplay save.');
  for (const k of ['cash', 'day', 'star', 'w', 'floors', 't', 'clean', 'repair', 'nextId', 'loan'] as const) if (!num(raw[k])) throw Error('This save is damaged.');
  if (raw.floors < 1 || raw.floors > 30 || ![7, 9, 11, 14].includes(raw.w) || raw.star < 1 || raw.star > 6 || !Array.isArray(raw.units) || !Array.isArray(raw.shafts) || raw.shafts.length > 4) throw Error('This save is damaged.');
  // Jobs that did not exist when the tower was saved start with nobody hired.
  const s: State = { ...base, ...raw, staff: { ...base.staff, ...raw.staff }, marks: Array.isArray(raw.marks) ? [...new Set<keyof typeof LANDMARKS>(raw.marks)].filter((k) => Object.hasOwn(LANDMARKS, k)) : [] };
  for (const u of s.units) if (!UNITS[u.t] || !num(u.f) || !num(u.x) || !num(u.rent) || !num(u.id)) throw Error('This save is damaged.');
  for (const h of s.shafts) if (!num(h.x) || !num(h.lo) || !num(h.hi) || !num(h.built) || !num(h.level)) throw Error('This save is damaged.');
  for (const r of Object.keys(ROLES) as (keyof typeof ROLES)[]) if (!num(s.staff?.[r])) throw Error('This save is damaged.');
  for (const u of s.units) u.name = String(u.name);
  s.name = String(s.name).slice(0, 24); s.t = Math.min(0.999, Math.max(0, s.t));
  refresh(s);
  return s;
}
export function load(): { state: State | null; problem: boolean } {
  let text: string | null = null;
  try { text = localStorage.getItem(KEY); } catch { return { state: null, problem: false }; }
  if (!text) return { state: null, problem: false };
  try { return { state: read(text), problem: false }; }
  catch { try { localStorage.setItem(BROKEN, text); } catch { /* full */ } return { state: null, problem: true }; }
}
export function store(s: State): boolean { s.seen = Date.now(); try { localStorage.setItem(KEY, JSON.stringify(s)); return true; } catch { return false; } }
export const exportCode = (s: State) => 'FLOORPLAY1.' + btoa(unescape(encodeURIComponent(JSON.stringify(s))));
export function importCode(code: string): State {
  const m = code.trim().match(/^FLOORPLAY1\.([A-Za-z0-9+/=\s]+)$/);
  if (!m) throw Error('That does not look like a Floorplay backup.');
  let text: string;
  try { text = decodeURIComponent(escape(atob(m[1].replace(/\s/g, '')))); } catch { throw Error('Part of this backup is missing.'); }
  return read(text);
}
