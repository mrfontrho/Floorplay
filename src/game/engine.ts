/**
 * Floorplay's rules. Pure state in, state out: no drawing, no sound, no clock, no DOM.
 * Floors are zero-based in here (floor 0 is the ground floor); the screen adds one.
 */
import {
  LANDMARKS, LANDMARK_FLOORS, type Landmark,
  DOOR, GOALS, HOLD_DAYS, LEVEL_COST, MAX_FLOORS, MAX_SHAFTS, MAX_WIDTH, NEXT_WIDTH, REGULAR, REGULAR_DAYS,
  GUARD_MOOD, GUARD_QUIET, MAX_PROMOTERS, OPERATOR_BOOST, PROMOTER_RENT, RENT_LOCK, RENT_MAX, RENT_MIN, ROLES, ROOF_COST, ROOF_FLOORS, ROOF_STAR, ROOF_UPKEEP, SHAFT_BASE, SHAFT_FLOOR,
  SHAFT_UPKEEP, STAIR_ACCESS, START_CASH, START_WIDTH, STAY, UNITS, WANTS, WIDEN_STAR, RENOVATE_STAR,
  SHAFT_JOBS, floorCost, widenCost, workOf, type Role, type UnitType, type Want,
} from './data';
import { tenantName } from './names';

export interface Parts { access: number; quiet: number; care: number; nearby: number }
export interface Unit {
  id: number; t: UnitType; f: number; x: number;
  /** Share of market rent, 0.7 to 1.5. */
  rent: number; ten: boolean; pat: number; fill: number; days: number; happy: number; reg: boolean; ren: boolean;
  look: number; name: string; lock: number;
  /** Happiness before and after the rent effect. */
  S: number; H: number; parts: Parts;
}
export interface Shaft { id: number; x: number; lo: number; hi: number; built: number; level: number; load: number; /** An operator works here. */ op?: boolean }
export interface Effect { kind: 'mood' | 'homes' | 'customers' | 'upkeep' | 'gift' | 'critic'; until: number; amount: number; ids?: number[] }
export interface GameEvent { kind: EventKind; day: number; unit?: number; near?: number[]; cost?: number; prize?: number }
export type EventKind = 'fair' | 'party' | 'cold' | 'lift' | 'critic' | 'favor';
export interface State {
  v: 1; name: string; rng: number; day: number; t: number; cash: number; star: number; w: number; floors: number;
  units: Unit[]; shafts: Shaft[]; staff: Record<Role, number>; clean: number; repair: number;
  /** Days of hands-on help the player has left in the bank. */
  help: { clean: number; repair: number };
  roof: boolean; marks: Landmark[]; hold: number; neg: number; loan: number; rescues: number; moveouts: number; nextId: number;
  event: GameEvent | null; nextEvent: number; effects: Effect[]; broken: number; autoRent: boolean;
  tut: number; earned: number; best: number; seen: number; starDays: number[]; asked: Record<string, boolean>;
}
export type News =
  | { k: 'rent'; amount: number; floors: { f: number; amount: number }[] }
  | { k: 'in' | 'out' | 'regular' | 'warn'; unit: Unit }
  | { k: 'star'; star: number; bonus: number }
  | { k: 'rescue'; amount: number }
  | { k: 'broken'; shaft: Shaft }
  | { k: 'event' }
  | { k: 'critic'; ok: boolean; amount: number; unit?: Unit }
  | { k: 'gift'; amount: number };

export function rand(s: State): number {
  s.rng = (s.rng + 0x6d2b79f5) | 0;
  let t = Math.imul(s.rng ^ (s.rng >>> 15), 1 | s.rng);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}

const blank = (): Parts => ({ access: 100, quiet: 100, care: 100, nearby: 50 });
export function makeUnit(s: State, t: UnitType, f: number, x: number): Unit {
  const look = Math.floor(rand(s) * 997);
  return { id: s.nextId++, t, f, x, rent: 1, ten: false, pat: 100, fill: 0, days: 0, happy: 0, reg: false, ren: false, look, name: tenantName(t, look), lock: 0, S: 70, H: 70, parts: blank() };
}

export function newGame(seed = 1, name = 'Floorplay Tower'): State {
  const s: State = {
    v: 1, name, rng: seed | 0, day: 1, t: 0.1, cash: START_CASH, star: 1, w: START_WIDTH, floors: 1, units: [], shafts: [],
    staff: { cleaner: 0, tech: 0, op: 0, promo: 0, desk: 0, mgr: 0, guard: 0 }, clean: 100, repair: 100, help: { clean: 4, repair: 4 },
    roof: false, marks: [], hold: 0, neg: 0, loan: 0, rescues: 0, moveouts: 0, nextId: 1, event: null, nextEvent: 11, effects: [], broken: -1,
    autoRent: false, tut: 0, earned: 0, best: 0, seen: 0, starDays: [0, 0], asked: {},
  };
  const lena = makeUnit(s, 'studio', 0, 5);
  Object.assign(lena, { ten: true, look: 1, name: 'Lena Ortiz', days: 30 });
  s.units.push(lena);
  refresh(s);
  return s;
}

// ---------------------------------------------------------------- geometry
export const def = (u: Unit) => UNITS[u.t];
/** Floors a building takes up. It stands on u.f and reaches topOf(u). */
export const levels = (t: UnitType) => UNITS[t].floors ?? 1;
type Placed = Pick<Unit, 't' | 'f'>;
export const topOf = (u: Placed) => u.f + levels(u.t) - 1;
export const onFloor = (u: Placed, f: number) => f >= u.f && f <= topOf(u);
export const floorName = (t: UnitType, f: number) => (levels(t) > 1 ? `Floors ${f + 1} to ${f + levels(t)}` : `Floor ${f + 1}`);
/** Floors between two buildings, counted from their nearest floors. */
export const apart = (a: Placed, b: Placed) => Math.max(0, b.f - topOf(a), a.f - topOf(b));
/** Would a building of this type, placed here, cover this space? */
export const covers = (t: UnitType, p: { f: number; x: number }, f: number, x: number) => onFloor({ t, f: p.f }, f) && x >= p.x && x < p.x + UNITS[t].slots;
export const overlap = (a: number, aw: number, b: number, bw: number) => a < b + bw && b < a + aw;
export const inDoor = (x: number) => DOOR.includes(x);
export const shaftOn = (h: Shaft, f: number) => f <= h.built && !(f === 0 && inDoor(h.x));
export function isFree(s: State, f: number, x: number, w: number, ignore?: Unit, tall = 1): boolean {
  if (tall > 1) { for (let i = 0; i < tall; i++) if (!isFree(s, f + i, x, w, ignore)) return false; return true; }
  if (x < 0 || x + w > s.w || f < 0 || f >= s.floors) return false;
  if (f === 0 && DOOR.some((d) => d >= x && d < x + w)) return false;
  if (s.shafts.some((h) => h.x >= x && h.x < x + w && shaftOn(h, f))) return false;
  return !s.units.some((u) => u !== ignore && onFloor(u, f) && overlap(u.x, def(u).slots, x, w));
}
export function gaps(s: State, f: number): { x: number; w: number }[] {
  const out: { x: number; w: number }[] = [];
  for (let x = 0; x < s.w; x++) {
    if (!isFree(s, f, x, 1)) continue;
    const last = out[out.length - 1];
    if (last && last.x + last.w === x) last.w++;
    else out.push({ x, w: 1 });
  }
  return out;
}
const sideBySide = (a: Unit, b: Unit) => apart(a, b) === 0 && (a.x + def(a).slots === b.x || b.x + def(b).slots === a.x);
const stacked = (a: Unit, b: Unit) => apart(a, b) === 1 && overlap(a.x, def(a).slots, b.x, def(b).slots);
/** Does this elevator stop at any floor of the building? */
export const reaches = (h: Shaft, u: Placed) => topOf(u) >= h.lo && u.f <= h.hi;
export const serves = (h: Shaft, f: number) => f === 0 || (f >= h.lo && f <= h.hi);

// ---------------------------------------------------------------- happiness
export const capacity = (h: Shaft) => ((h.op ? OPERATOR_BOOST : 1) * h.level * 1000) / (20 + 2 * h.hi + 3 * (h.hi - h.lo + 1));
export const fullness = (h: Shaft) => h.load / capacity(h);
const waitPenalty = (l: number) => (l <= 0.7 ? 0 : l <= 1 ? (l - 0.7) * 100 : 30 + (l - 1) * 100);
export interface Access { score: number; shaft: Shaft | null; walk: number; wait: number }
export function access(s: State, u: Unit): Access {
  let best: Access = { score: STAIR_ACCESS[u.f] ?? 0, shaft: null, walk: 0, wait: 0 };
  const w = def(u).slots;
  for (const h of s.shafts) {
    if (!reaches(h, u) || s.broken === h.id) continue;
    const walk = 8 * Math.max(0, Math.max(0, u.x > h.x ? u.x - h.x : h.x - (u.x + w - 1)) - 2);
    const wait = waitPenalty(fullness(h));
    if (100 - walk - wait > best.score) best = { score: 100 - walk - wait, shaft: h, walk, wait };
  }
  return best;
}
/** Operators go to the fullest elevators. */
function assignTrips(s: State) {
  for (const h of s.shafts) h.op = false;
  if (s.staff.op > 0) {
    if (s.staff.op < s.shafts.length) loadTrips(s);
    [...s.shafts].sort((a, b) => fullness(b) - fullness(a) || a.id - b.id).slice(0, s.staff.op).forEach((h) => { h.op = true; });
  }
  loadTrips(s);
}
function loadTrips(s: State) {
  for (const h of s.shafts) h.load = 0;
  for (const u of s.units.filter((q) => q.ten && q.f > 0).sort((a, b) => b.f - a.f || a.id - b.id)) {
    const a = access(s, u);
    if (a.shaft) a.shaft.load += def(u).trips;
  }
}
export const people = (s: State) => s.units.reduce((n, u) => n + (u.ten ? def(u).people : 0), 0);
/** While everyone's happiness is worked out nothing moves, so customers are counted once. */
let counting = false, counted: { s: State; c: { pool: number; need: number } } | undefined;
export function customers(s: State, extra?: Unit): { pool: number; need: number } {
  const memo = extra ? undefined : counted; if (memo && memo.s === s) return memo.c;
  let pool = 15 * Math.min(5, s.star) + ROLES.promo.covers * s.staff.promo, need = 0, local = 0;
  for (const u of extra ? [...s.units, extra] : s.units) {
    const d = def(u);
    if (d.need) need += d.need;
    if (u.ten && d.family !== 'shop') local += d.people;
    if (d.draw && (u.ten || u === extra)) pool += d.draw;
  }
  pool += 0.6 * local;
  for (const e of s.effects) if (e.kind === 'customers') pool *= e.amount;
  if (counting && !extra) counted = { s, c: { pool, need } };
  return { pool, need };
}
export function wantMet(s: State, u: Unit, w: Want): boolean {
  if (w.roof) return s.roof;
  if (w.access) return access(s, u).score >= w.access;
  return s.units.some((v) => v !== u && w.types!.includes(v.t) && apart(v, u) <= w.range!);
}
function nearby(s: State, u: Unit, extra?: Unit): number {
  const d = def(u);
  if (d.family === 'shop') {
    const c = customers(s, extra);
    return 100 * Math.min(1, c.pool / Math.max(1, c.need)) * (u.f <= 1 ? 1 : 0.85);
  }
  return d.easy ? 100 : WANTS[u.t]!.filter((w) => wantMet(s, u, w)).length * 50;
}
export interface NoiseSource { label: string; unit?: Unit; points: number }
export function noise(s: State, u: Unit): NoiseSource[] {
  const fam = def(u).family;
  if (fam === 'shop' || fam === 'amenity' || def(u).deaf) return [];
  const out: NoiseSource[] = [];
  for (const v of s.units) {
    if (v === u || !def(v).noise || (fam === 'office' && def(v).family === 'office')) continue;
    if (apart(u, v) > 1) continue;
    if (sideBySide(u, v) || stacked(u, v))
      out.push({ label: `${def(v).name} ${v.f > topOf(u) ? 'above' : topOf(v) < u.f ? 'below' : 'next door'}`, unit: v, points: def(v).noise });
  }
  if (u.f === 0) out.push({ label: 'Street outside', points: 1 });
  if (fam === 'home')
    for (const h of s.shafts)
      if (reaches(h, u) && (h.x === u.x - 1 || h.x === u.x + def(u).slots)) out.push({ label: 'Elevator next door', points: 1 });
  return out;
}
/** The share of the building the guards can look after, 0 to 1. */
export const guarded = (s: State) => (s.staff.guard ? Math.min(1, (s.staff.guard * ROLES.guard.covers) / Math.max(1, people(s))) : 0);
export const rentEffect = (rent: number) => (rent > 1 ? -(rent - 1) * 100 : (1 - rent) * 50);
/** Happiness before the rent effect. Also fills in u.parts. */
export function baseScore(s: State, u: Unit, extra?: Unit): number {
  const n = noise(s, u).reduce((a, b) => a + b.points, 0) * (def(u).family === 'home' ? 20 : 10) * (1 - GUARD_QUIET * guarded(s));
  const p: Parts = (u.parts = { access: Math.max(0, access(s, u).score), quiet: Math.max(0, 100 - n), care: (s.clean + s.repair) / 2, nearby: nearby(s, u, extra) });
  let S = 0.25 * p.access + 0.2 * p.quiet + 0.2 * p.care + 0.35 * p.nearby;
  for (const v of s.units) if (v.reg && v !== u && sideBySide(u, v)) S += 3;
  if (u.ren) S += 5;
  S += GUARD_MOOD * guarded(s);
  S = Math.min(100, S, Math.min(p.access, p.quiet, p.care) + 45);
  for (const e of s.effects) {
    if (e.kind === 'mood' && e.ids!.includes(u.id)) S += e.amount;
    if (e.kind === 'homes' && def(u).family === 'home') S += e.amount;
  }
  return Math.max(0, S);
}
export const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
export const happyAt = (S: number, rent: number) => clamp(S + rentEffect(rent), 0, 100);
/** Recalculate elevators and everyone's happiness. Call after any change. */
export function refresh(s: State) {
  assignTrips(s);
  counting = true;
  for (const u of s.units) {
    if (def(u).family === 'amenity') continue;
    u.S = baseScore(s, u);
    u.H = happyAt(u.S, u.rent);
  }
  counting = false; counted = undefined;
}
export function average(s: State): number {
  let a = 0, n = 0;
  for (const u of s.units) if (u.ten) { a += u.H * def(u).people; n += def(u).people; }
  return n ? a / n : 0;
}

// ---------------------------------------------------------------- money
/** The best rent boost an amenity nearby gives, as a share. */
export function boostFor(s: State, u: Unit, from = s.units): number {
  let best = 0; const fam = def(u).family;
  for (const v of from) { const b = UNITS[v.t].boost; if (b && b.family === fam && b.share > best && apart(v, u) <= UNITS[v.t].range!) best = b.share; }
  return best;
}
/** The few units that raise rents. Pass them on when working out many rents at once. */
export const boosters = (s: State) => s.units.filter((v) => UNITS[v.t].boost);
export const market = (s: State, u: Unit, from = s.units) =>
  (1 + boostFor(s, u, from)) * def(u).rent * (1 + 0.08 * (Math.min(s.star, 5) - 1)) * (1 + (def(u).sky ?? (def(u).family === 'shop' ? 0 : 0.01)) * u.f) * (def(u).family === 'shop' ? 1 + PROMOTER_RENT * s.staff.promo : 1);
export const rentOf = (s: State, u: Unit, rent = u.rent, from = s.units) => market(s, u, from) * rent * (u.reg ? 1.1 : 1) * (u.ren ? 1.25 : 1);
/** Work in the whole tower, before workshops and supply rooms help. */
const allWork = (s: State, k: 'clean' | 'fix') => s.units.reduce((n, u) => n + workOf(u.t)[k], 0) + (k === 'fix' ? SHAFT_JOBS * s.shafts.reduce((n, h) => n + h.level, 0) : 0);
/** How much of it those rooms do. They never do more than half: people do the rest. */
export function helped(s: State, k: 'clean' | 'fix') {
  const able = s.units.reduce((n, u) => n + ((k === 'fix' ? def(u).fixes : def(u).cleans) ?? 0), 0);
  return Math.min(able, Math.floor(allWork(s, k) / 2));
}
/** What one more such room would add. */
export const helpLeft = (s: State, k: 'clean' | 'fix') => Math.floor(allWork(s, k) / 2) - helped(s, k);
/** Jobs left for technicians and cleaners. */
export const repairJobs = (s: State) => allWork(s, 'fix') - helped(s, 'fix');
export const cleanJobs = (s: State) => allWork(s, 'clean') - helped(s, 'clean');
/** Which part of the building makes the most work for a cleaner or a technician. */
export function mostWork(s: State, k: 'clean' | 'fix'): string {
  const by: Record<string, number> = { homes: 0, offices: 0, shops: 0, 'comfort rooms': 0, elevators: k === 'fix' ? SHAFT_JOBS * s.shafts.reduce((n, h) => n + h.level, 0) : 0 };
  for (const u of s.units) by[{ home: 'homes', office: 'offices', shop: 'shops', amenity: 'comfort rooms' }[def(u).family]] += workOf(u.t)[k];
  return Object.entries(by).sort((a, b) => b[1] - a[1])[0][0];
}
export const loads = (s: State) => ({
  cleaner: cleanJobs(s) / ROLES.cleaner.covers,
  tech: repairJobs(s) / ROLES.tech.covers,
});
export function money(s: State) {
  const from = boosters(s), income = s.units.reduce((n, u) => n + (u.ten ? rentOf(s, u, u.rent, from) : 0), 0);
  const units = s.units.reduce((n, u) => n + def(u).upkeep, 0);
  const lifts = SHAFT_UPKEEP * s.shafts.reduce((n, h) => n + h.level, 0);
  let building = s.floors * s.w + (s.roof ? ROOF_UPKEEP : 0);
  for (const e of s.effects) if (e.kind === 'upkeep') building += (units + lifts + building) * e.amount;
  const wages = (Object.keys(ROLES) as Role[]).reduce((n, r) => n + ROLES[r].wage * s.staff[r], 0);
  const loan = s.loan > 0 ? Math.min(s.loan, 0.15 * income) : 0;
  return { income, units, lifts, building, wages, loan, net: income - units - lifts - building - wages - loan };
}

// ---------------------------------------------------------------- outcome in words
export function outcome(s: State, u: Unit, rent = u.rent): { tone: 'good' | 'ok' | 'bad'; text: string; H: number; days?: number } {
  const H = happyAt(u.S, rent);
  if (!u.ten) {
    if (H <= 20) return { tone: 'bad', text: 'Nobody will apply', H };
    const d = Math.max(1, Math.ceil((100 - u.fill) / ((H - 20) * fillSpeed(s))));
    return { tone: H >= STAY ? 'good' : 'ok', text: H < STAY ? `Someone in ${days(d)}, but they won't stay` : `Someone in about ${days(d)}`, H, days: d };
  }
  if (H >= REGULAR) return { tone: 'good', text: u.reg ? 'Stays a Regular' : `Regular in ${days(Math.max(1, REGULAR_DAYS - u.happy))}`, H };
  if (H >= STAY) return { tone: 'ok', text: u.reg ? 'Stays, but stops being a Regular' : "Stays, but won't become a Regular", H };
  const d = Math.max(1, Math.ceil(u.pat / (STAY - H)));
  return { tone: 'bad', text: `Leaves in about ${days(d)}`, H, days: d };
}
export const days = (n: number) => `${n} day${n === 1 ? '' : 's'}`;
export const leaving = (u: Unit) => (u.ten && u.H < STAY ? Math.max(1, Math.ceil(u.pat / (STAY - u.H))) : 0);

// ---------------------------------------------------------------- the day
export const deskOn = (s: State) => s.staff.desk > 0 && s.staff.desk * ROLES.desk.covers >= people(s);
const fillSpeed = (s: State) => (deskOn(s) ? 1.5 : 1);

/** Interest in empty units builds through the day; call four times a day. */
export function quarter(s: State): News[] {
  const news: News[] = [];
  refresh(s);
  for (const u of s.units) {
    if (u.ten || def(u).family === 'amenity') continue;
    u.fill += (Math.max(0, u.H - 20) * fillSpeed(s)) / 4;
    if (u.fill >= 100) {
      Object.assign(u, { ten: true, pat: 100, days: 0, happy: 0, fill: 0 });
      news.push({ k: 'in', unit: u });
    }
  }
  if (news.length) refresh(s);
  return news;
}

/** Settle one day: care, moods, rent, wages, stars, events. */
export function endDay(s: State): News[] {
  const news: News[] = [];
  s.day++;
  s.effects = s.effects.filter((e) => {
    if (s.day < e.until) return true;
    if (e.kind === 'gift') { s.cash += e.amount; news.push({ k: 'gift', amount: e.amount }); }
    if (e.kind === 'critic') {
      const u = s.units.find((q) => q.id === e.ids![0]);
      const ok = !!u && u.ten && u.H >= 75;
      if (ok) s.cash += e.amount;
      news.push({ k: 'critic', ok, amount: e.amount, unit: u });
    }
    return false;
  });
  s.broken = -1;
  const need = loads(s);
  for (const [key, role] of [['clean', 'cleaner'], ['repair', 'tech']] as const) {
    const cover = need[role] < 0.01 ? 1 : Math.min(1, (s.staff[role] + (s.help[key] > 0 ? 0.5 : 0)) / need[role]);
    s[key] = cover >= 1 ? Math.min(100, s[key] + 15) : Math.max(0, s[key] - 12 * (1 - cover));
    s.help[key] = Math.max(0, s.help[key] - 1);
  }
  if (s.shafts.length && s.repair < 40 && rand(s) < 0.3) breakLift(s, news);
  refresh(s);
  for (const u of s.units) {
    if (def(u).family === 'amenity' || !u.ten) continue;
    u.days++;
    if (u.H < STAY) {
      const before = u.pat;
      u.pat -= STAY - u.H;
      u.happy = 0;
      if (before === 100) news.push({ k: 'warn', unit: u });
    } else {
      u.pat = Math.min(100, u.pat + 5);
      u.happy = u.H >= REGULAR ? u.happy + 1 : 0;
    }
    const reg = u.happy >= REGULAR_DAYS;
    if (reg && !u.reg) news.push({ k: 'regular', unit: u });
    u.reg = reg;
    if (u.pat <= 0) {
      news.push({ k: 'out', unit: { ...u } });
      s.cash -= 2 * market(s, u);
      s.moveouts++;
      const look = Math.floor(rand(s) * 997);
      Object.assign(u, { ten: false, pat: 100, fill: 0, days: 0, happy: 0, reg: false, look: def(u).family === 'shop' ? u.look : look, name: tenantName(u.t, look) });
    }
  }
  if (s.autoRent && s.staff.mgr && s.day % 3 === 0)
    for (const u of s.units) if (def(u).family !== 'amenity') { u.rent = bestRent(u); u.H = happyAt(u.S, u.rent); }

  const m = money(s);
  s.cash += m.net;
  s.loan = Math.max(0, s.loan - m.loan);
  if (s.loan < 0.5) s.loan = 0;
  s.earned += m.income;
  s.best = Math.max(s.best, m.net);
  const per = new Map<number, number>();
  for (const u of s.units) if (u.ten) per.set(u.f, (per.get(u.f) ?? 0) + rentOf(s, u));
  news.unshift({ k: 'rent', amount: m.net, floors: [...per].map(([f, amount]) => ({ f, amount })) });

  s.neg = s.cash < 0 ? s.neg + 1 : 0;
  if (s.neg >= 5) {
    const amount = 1000 - s.cash;
    s.loan = Math.min(5000, s.loan + amount);
    s.cash = 1000; s.neg = 0; s.rescues++;
    news.push({ k: 'rescue', amount });
  }
  checkStar(s, news);
  events(s, news);
  refresh(s);
  return news;
}
export const bestRent = (u: Unit) => {
  for (let r = 15; r >= 7; r--) if (happyAt(u.S, r / 10) >= REGULAR + 1) return r / 10;
  return RENT_MIN;
};
function breakLift(s: State, news: News[]) {
  const h = s.shafts[Math.floor(rand(s) * s.shafts.length)];
  s.broken = h.id;
  news.push({ k: 'broken', shaft: h });
}

export interface GoalLine { label: string; now: string; need: string; done: boolean; share: number }
export function goalLines(s: State): GoalLine[] {
  const g = GOALS[s.star + 1];
  if (!g) return [];
  const p = people(s), h = Math.floor(average(s));
  const line = (label: string, now: number, need: number): GoalLine => ({ label, now: String(now), need: String(need), done: now >= need, share: Math.min(1, now / need) });
  const out = [line('People', p, g.people), line('Happiness', h, g.happy), line('Floors', s.floors, g.floors)];
  if (g.width) out.push(line('Width', s.w, g.width));
  for (const t of g.types) { const ok = s.units.some((u) => u.t === t); out.push({ label: UNITS[t].name, now: ok ? 'Built' : 'Not yet', need: '', done: ok, share: ok ? 1 : 0 }); }
  if (g.roof) out.push({ label: 'Roof Garden', now: s.roof ? 'Built' : 'Not yet', need: '', done: s.roof, share: s.roof ? 1 : 0 });
  return out;
}
function checkStar(s: State, news: News[]) {
  const g = GOALS[s.star + 1];
  if (!g) return;
  s.hold = goalLines(s).every((l) => l.done) ? s.hold + 1 : 0;
  if (s.hold < HOLD_DAYS) return;
  s.star++; s.hold = 0; s.cash += g.bonus; s.starDays[s.star] = s.day;
  news.push({ k: 'star', star: s.star, bonus: g.bonus });
}

// ---------------------------------------------------------------- events
function events(s: State, news: News[]) {
  // A visitor waits at the door until the player answers, unless the tenant they came about has gone.
  if (s.event?.unit !== undefined && !s.units.some((u) => u.id === s.event!.unit && u.ten)) s.event = null;
  if (s.event || s.day < s.nextEvent || s.day < 11) return;
  s.nextEvent = s.day + 5 + Math.floor(rand(s) * 3);
  const tens = s.units.filter((u) => u.ten);
  const homes = tens.filter((u) => def(u).family === 'home');
  const pick = <T,>(a: T[]) => a[Math.floor(rand(s) * a.length)];
  const kinds: EventKind[] = ['cold'];
  if (tens.some((u) => def(u).family === 'shop')) kinds.push('fair');
  if (homes.length > 2) kinds.push('party');
  if (s.shafts.length) kinds.push('lift');
  if (tens.length > 3) kinds.push('critic');
  if (tens.some((u) => u.reg)) kinds.push('favor');
  const kind = pick(kinds);
  const e: GameEvent = { kind, day: s.day };
  const round = (n: number) => Math.max(20, Math.round(n / 10) * 10);
  const income = money(s).income;
  if (kind === 'fair') e.cost = 5 * people(s);
  if (kind === 'party') { const u = pick(homes); e.unit = u.id; e.near = s.units.filter((v) => v.ten && (sideBySide(u, v) || stacked(u, v))).map((v) => v.id); }
  if (kind === 'lift') e.cost = 60 * s.shafts.reduce((n, h) => n + h.level, 0);
  if (kind === 'critic') { e.unit = pick(tens).id; e.prize = round(income * 1.5); }
  if (kind === 'favor') { e.unit = pick(tens.filter((u) => u.reg)).id; e.cost = round(income * 0.1); e.prize = round(income * 0.35); }
  s.event = e;
  news.push({ k: 'event' });
}
/** Which face the visitor at the door has, on the street and on the card. */
export function visitorLook(s: State): number {
  const e = s.event, u = e && s.units.find((q) => q.id === e.unit);
  return e?.kind === 'critic' ? 4 : u ? u.look % 40 : e?.kind === 'fair' ? 5 : e?.kind === 'cold' ? 7 : 6;
}
/** yes = the first choice on the card. */
export function answerEvent(s: State, yes: boolean): boolean {
  const e = s.event;
  if (!e) return false;
  if (yes && e.cost && s.cash < e.cost) return false;
  s.event = null; s.nextEvent = Math.max(s.nextEvent, s.day + 3);
  if (yes && e.cost) s.cash -= e.cost;
  const add = (kind: Effect['kind'], length: number, amount: number, ids?: number[]) => s.effects.push({ kind, until: s.day + length, amount, ids });
  if (e.kind === 'fair' && yes) add('customers', 3, 1.5);
  if (e.kind === 'party') { if (yes) add('mood', 2, -10, [e.unit!]); else add('mood', 2, -10, e.near); }
  if (e.kind === 'cold') { if (yes) add('upkeep', 3, 0.25); else add('homes', 3, -5); }
  if (e.kind === 'lift' && !yes && rand(s) < 0.4 && s.shafts.length) s.broken = s.shafts[Math.floor(rand(s) * s.shafts.length)].id;
  if (e.kind === 'critic') add('critic', 3, e.prize!, [e.unit!]);
  if (e.kind === 'favor' && yes) add('gift', 2, e.prize!);
  refresh(s);
  return true;
}

// ---------------------------------------------------------------- what the player can do
export type Result = { ok: true } | { ok: false; why: string };
const no = (why: string): Result => ({ ok: false, why });
const yes: Result = { ok: true };
const pay = (s: State, cost: number): Result => (s.cash < 0 ? no('You are in debt. Get back above $0 first.') : s.cash < cost ? no(`You need $${Math.ceil(cost - s.cash).toLocaleString('en-US')} more.`) : yes);

export function build(s: State, t: UnitType, f: number, x: number): Result {
  const d = UNITS[t];
  if (d.star > s.star) return no(`Opens at ${d.star} stars.`);
  if (!isFree(s, f, x, d.slots, undefined, levels(t))) return no("It doesn't fit there.");
  const p = pay(s, d.cost);
  if (!p.ok) return p;
  s.cash -= d.cost;
  const u = makeUnit(s, t, f, x);
  if (s.units.length < 5) u.fill = 60; // the first few open to a waiting list, so a new player sees someone move in
  s.units.push(u);
  refresh(s);
  return yes;
}
export const moveCost = (u: Unit) => Math.round(def(u).cost * 0.1);
export function move(s: State, u: Unit, f: number, x: number): Result {
  if (!isFree(s, f, x, def(u).slots, u, levels(u.t))) return no("It doesn't fit there.");
  if (f === u.f && x === u.x) return no('It is already there.');
  if (s.cash < moveCost(u)) return no(`Moving costs $${moveCost(u)}.`);
  s.cash -= moveCost(u); u.f = f; u.x = x;
  refresh(s);
  return yes;
}
export const refund = (u: Unit) => Math.round(def(u).cost * 0.5);
export function demolish(s: State, u: Unit): Result {
  s.units = s.units.filter((v) => v !== u);
  s.cash += refund(u);
  refresh(s);
  return yes;
}
export const renovateCost = (u: Unit) => def(u).cost * 2;
export function renovate(s: State, u: Unit): Result {
  if (s.star < RENOVATE_STAR) return no(`Opens at ${RENOVATE_STAR} stars.`);
  if (u.ren || def(u).family === 'amenity') return no('Already renovated.');
  const p = pay(s, renovateCost(u));
  if (!p.ok) return p;
  s.cash -= renovateCost(u); u.ren = true;
  refresh(s);
  return yes;
}
export function setRent(s: State, u: Unit, rent: number, all: boolean): Result {
  rent = clamp(Math.round(rent * 10) / 10, RENT_MIN, RENT_MAX);
  const list = all ? s.units.filter((v) => v.t === u.t) : [u];
  const open = list.filter((v) => !v.ten || s.day >= v.lock);
  if (!open.length) return no(`This rent is fixed for ${days(u.lock - s.day)}.`);
  for (const v of open) if (v.rent !== rent) { v.rent = rent; v.lock = s.day + RENT_LOCK; }
  refresh(s);
  return yes;
}
/** The elevator that will grow with the building when a floor is added. */
export const topShaft = (s: State) => s.shafts.find((h) => h.hi === s.floors - 1 && h.built === s.floors - 1);
export function nextFloor(s: State) {
  const cost = floorCost(s.floors + 1, s.w), lift = topShaft(s) ? SHAFT_FLOOR : 0;
  const why = s.floors >= 30 ? 'full' : s.floors >= MAX_FLOORS[s.star] ? `${s.star + 1} stars` : '';
  return { cost, lift, total: cost + lift, locked: why };
}
export function addFloor(s: State): Result {
  const n = nextFloor(s);
  if (n.locked === 'full') return no('Your tower is as tall as it gets.');
  if (n.locked) return no(`Higher floors open at ${n.locked}.`);
  const p = pay(s, n.total);
  if (!p.ok) return p;
  const h = topShaft(s);
  s.cash -= n.total; s.floors++;
  if (h) { h.hi++; h.built++; }
  refresh(s);
  return yes;
}
export function widen(s: State): Result {
  if (s.w >= 14) return no('Your building is as wide as it gets.');
  if (s.w >= MAX_WIDTH[s.star]) return no(`Opens at ${WIDEN_STAR[s.w]} stars.`);
  const c = widenCost(s.w, s.floors), p = pay(s, c);
  if (!p.ok) return p;
  s.cash -= c; s.w = NEXT_WIDTH[s.w];
  refresh(s);
  return yes;
}
export const shaftCost = (s: State) => SHAFT_BASE + SHAFT_FLOOR * (s.floors - 1);
export interface ShaftPlan { ok: boolean; why: string; inWay: Unit[] }
export function planShaft(s: State, x: number): ShaftPlan {
  if (x < 0 || x >= s.w || s.shafts.some((h) => h.x === x)) return { ok: false, why: 'There is an elevator there.', inWay: [] };
  if (inDoor(x) && s.shafts.some((h) => inDoor(h.x))) return { ok: false, why: 'The front door needs this space.', inWay: [] };
  return { ok: true, why: '', inWay: s.units.filter((u) => overlap(u.x, def(u).slots, x, 1)) };
}
export function addShaft(s: State, x: number): Result {
  const plan = planShaft(s, x);
  if (s.shafts.length >= MAX_SHAFTS) return no('Four elevators is the most a tower can have.');
  if (s.floors < 2) return no('Add a second floor first.');
  if (!plan.ok) return no(plan.why);
  const p = pay(s, shaftCost(s));
  if (!p.ok) return p;
  s.cash -= shaftCost(s);
  s.units = s.units.filter((u) => !plan.inWay.includes(u));
  s.shafts.push({ id: s.nextId++, x, lo: 1, hi: s.floors - 1, built: s.floors - 1, level: 1, load: 0 });
  // Units in the way move to the nearest space that fits. If there is none, the owner is paid half back.
  for (const u of plan.inWay) {
    let best: [number, number, number] | null = null;
    for (let f = 0; f < s.floors; f++) for (let q = 0; q < s.w; q++)
      if (isFree(s, f, q, def(u).slots, undefined, levels(u.t))) { const d = Math.abs(f - u.f) * 3 + Math.abs(q - u.x); if (!best || d < best[0]) best = [d, f, q]; }
    if (best) { u.f = best[1]; u.x = best[2]; s.units.push(u); } else s.cash += refund(u);
  }
  refresh(s);
  return yes;
}
export const extendCost = (h: Shaft, hi: number) => SHAFT_FLOOR * Math.max(0, hi - h.built);
export function setRange(s: State, h: Shaft, lo: number, hi: number): Result {
  lo = clamp(lo, 1, s.floors - 1); hi = clamp(hi, lo, s.floors - 1);
  const c = extendCost(h, hi);
  if (c) {
    const p = pay(s, c);
    if (!p.ok) return p;
    if (s.units.some((u) => topOf(u) > h.built && u.f <= hi && overlap(u.x, def(u).slots, h.x, 1))) return no('A unit is in the way higher up. Move it first.');
    s.cash -= c; h.built = hi;
  }
  h.lo = lo; h.hi = hi;
  refresh(s);
  return yes;
}
export function upgradeShaft(s: State, h: Shaft): Result {
  if (h.level >= 3) return no('This is the top level.');
  const p = pay(s, LEVEL_COST[h.level + 1]);
  if (!p.ok) return p;
  h.level++; s.cash -= LEVEL_COST[h.level];
  refresh(s);
  return yes;
}
export function removeShaft(s: State, h: Shaft): Result {
  s.shafts = s.shafts.filter((q) => q !== h); s.staff.op = Math.min(s.staff.op, s.shafts.length);
  s.cash += (SHAFT_BASE + SHAFT_FLOOR * h.built) / 2;
  refresh(s);
  return yes;
}
export function addRoof(s: State): Result {
  if (s.roof) return no('You already have one.');
  if (s.star < ROOF_STAR) return no(`Opens at ${ROOF_STAR} stars.`);
  if (s.floors < ROOF_FLOORS) return no(`Needs ${ROOF_FLOORS} floors.`);
  const p = pay(s, ROOF_COST);
  if (!p.ok) return p;
  s.cash -= ROOF_COST; s.roof = true;
  refresh(s);
  return yes;
}
export function addLandmark(s: State, k: Landmark): Result {
  if (s.marks.includes(k)) return no('You already have one.');
  if (s.floors < LANDMARK_FLOORS) return no(`Needs ${LANDMARK_FLOORS} floors.`);
  const p = pay(s, LANDMARKS[k].cost);
  if (!p.ok) return p;
  s.cash -= LANDMARKS[k].cost; s.marks.push(k);
  return yes;
}
export function hire(s: State, r: Role, n: 1 | -1): Result {
  if (ROLES[r].star > s.star) return no(`Opens at ${ROLES[r].star} stars.`);
  if (n > 0 && s.cash < 0) return no('You are in debt. Get back above $0 first.');
  if (r === 'mgr' && n > 0 && s.staff.mgr) return no('One manager is enough.');
  if (r === 'op' && n > 0 && s.staff.op >= s.shafts.length) return no(s.shafts.length ? 'Every elevator has an operator already.' : 'Build an elevator first.');
  if (r === 'promo' && n > 0 && s.staff.promo >= MAX_PROMOTERS) return no(`${MAX_PROMOTERS} promoters are enough.`);
  s.staff[r] = Math.max(0, s.staff[r] + n);
  if (!s.staff.mgr) s.autoRent = false;
  refresh(s);
  return yes;
}
/** Tapping a mess or a repair: three days of half a worker's effort. */
export function lendHand(s: State, k: 'clean' | 'repair') {
  s.help[k] = Math.min(6, s.help[k] + 3);
  s[k] = Math.min(100, s[k] + 4);
  refresh(s);
}
export const needsHand = (s: State, k: 'clean' | 'repair') => s.help[k] <= 1 && s.staff[k === 'clean' ? 'cleaner' : 'tech'] < loads(s)[k === 'clean' ? 'cleaner' : 'tech'];

/** Income while the app was closed. Nothing else happens. */
export function away(s: State, minutes: number) {
  const mgr = s.staff.mgr > 0, cap = (mgr ? 12 : 8) * 60, rate = mgr ? 0.75 : 0.5;
  const used = clamp(minutes, 0, cap), d = used / 30;
  const amount = Math.max(0, Math.round(Math.max(0, money(s).net) * d * rate));
  return { minutes: used, days: d, rate, amount, capped: minutes > cap };
}

// ---------------------------------------------------------------- what is wrong
export type Trouble = { n: number; who: string } & ({ k: 'rent' | 'access' | 'quiet' | 'care' | 'customers' | 'roof' } | { k: 'want'; label: string; t: UnitType });
/** What makes the most tenants want to leave, if it is more than one odd case. Only things the player can do something about now. */
export function trouble(s: State): Trouble | null {
  const found = new Map<string, { t: Trouble; fams: Set<string> }>(), tens = s.units.filter((u) => u.ten && def(u).family !== 'amenity');
  const cause = (u: Unit): Omit<Trouble, 'n' | 'who'> & { label?: string; t?: UnitType } => {
    if (u.S >= STAY) return { k: 'rent' };
    for (const [part] of Object.entries(u.parts).sort((a, b) => a[1] - b[1])) {
      if (part !== 'nearby') return { k: part as 'access' };
      if (def(u).family === 'shop') return { k: 'customers' };
      for (const w of WANTS[u.t] ?? []) {
        if (wantMet(s, u, w)) continue;
        const t = w.types?.filter((q) => UNITS[q].star <= s.star).sort((a, b) => UNITS[a].cost - UNITS[b].cost)[0];
        if (t) return { k: 'want', label: w.label, t };
        if (w.access) return { k: 'access' };
        if (w.roof && s.star >= ROOF_STAR && s.floors >= ROOF_FLOORS) return { k: 'roof' };
      }
    }
    return { k: 'care' };
  };
  for (const u of tens) {
    if (u.H >= STAY) continue;
    const c = cause(u), key = c.k + (c.label ?? ''), at = found.get(key) ?? { t: { ...c, n: 0, who: '' } as Trouble, fams: new Set<string>() };
    at.t.n++; at.fams.add(def(u).family); found.set(key, at);
  }
  const top = [...found.values()].sort((a, b) => b.t.n - a.t.n)[0];
  if (!top || (top.t.n < 2 && tens.length > 9)) return null;
  top.t.who = top.fams.size === 1 ? [...top.fams][0] : 'tenant';
  return top.t;
}

// ---------------------------------------------------------------- placement advice
export interface Spot { f: number; x: number; value: number }
export function spots(s: State, t: UnitType, moving?: Unit): Spot[] {
  const w = UNITS[t].slots, tall = levels(t), out: Spot[] = [];
  for (let f = 0; f < s.floors; f++) for (const g of gapsIgnoring(s, f, moving)) for (let x = g.x; x + w <= g.x + g.w; x++) {
    if ((moving && moving.f === f && moving.x === x) || (tall > 1 && !isFree(s, f, x, w, moving, tall))) continue;
    out.push({ f, x, value: spotValue(s, t, f, x, moving) - (g.w - w === 1 ? 6 : x !== g.x && x + w !== g.x + g.w ? 12 : 0) });
  }
  return out;
}
function gapsIgnoring(s: State, f: number, u?: Unit) {
  if (!u) return gaps(s, f);
  const keep = s.units; s.units = keep.filter((v) => v !== u);
  const g = gaps(s, f); s.units = keep;
  return g;
}
export function ghost(s: State, t: UnitType, f: number, x: number, moving?: Unit): Unit {
  const u: Unit = moving ? { ...moving, f, x, reg: false } : { id: -1, t, f, x, rent: 1, ten: false, pat: 100, fill: 0, days: 0, happy: 0, reg: false, ren: false, look: 0, name: '', lock: 0, S: 0, H: 0, parts: blank() };
  const keep = s.units;
  s.units = keep.filter((v) => v !== moving);
  u.S = UNITS[t].family === 'amenity' ? 0 : baseScore(s, u, UNITS[t].need ? u : undefined);
  s.units = keep;
  u.H = happyAt(u.S, u.rent);
  return u;
}
/** Homes and offices a new unit would disturb. */
export function disturbs(s: State, t: UnitType, f: number, x: number, moving?: Unit): Unit[] {
  const g = { t, f, x } as Unit, d = UNITS[t];
  if (!d.noise) return [];
  return s.units.filter((v) => v !== moving && !def(v).deaf && (def(v).family === 'home' || (def(v).family === 'office' && d.family !== 'office')) && (sideBySide(g, v) || stacked(g, v)));
}
export function pleases(s: State, t: UnitType, f: number, moving?: Unit): Unit[] {
  const ts = s.units;
  return ts.filter((v) => v !== moving && WANTS[v.t]?.some((w) => w.types?.includes(t) && apart(v, { t, f }) <= w.range! && !ts.some((q) => q !== v && q !== moving && w.types!.includes(q.t) && apart(q, v) <= w.range!)));
}
/** Units whose rent this would raise, not counting any that already have as good a boost. */
export function lifts(s: State, t: UnitType, f: number, moving?: Unit): Unit[] {
  const d = UNITS[t]; if (!d.boost) return [];
  const keep = s.units; s.units = keep.filter((v) => v !== moving);
  const out = s.units.filter((v) => def(v).family === d.boost!.family && apart(v, { t, f }) <= d.range! && boostFor(s, v) < d.boost!.share);
  s.units = keep;
  return out;
}
function spotValue(s: State, t: UnitType, f: number, x: number, moving?: Unit): number {
  const hurt = disturbs(s, t, f, x, moving).length * 6 * UNITS[t].noise;
  const please = pleases(s, t, f, moving).length;
  if (UNITS[t].family === 'amenity') return please * 20 + lifts(s, t, f, moving).reduce((n, v) => n + def(v).rent, 0) * 0.1 - hurt + (access(s, { t, f, x } as Unit).score > 0 ? 5 : 0) - (f === 0 ? 8 : 0);
  return ghost(s, t, f, x, moving).S + please * 8 - hurt;
}
