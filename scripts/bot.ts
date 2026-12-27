/** A simulated landlord that plays through the same functions the buttons call. */
import * as G from '../src/game/engine';
import { DOOR, GOALS, LEVEL_COST, MAX_FLOORS, MAX_WIDTH, ROLES, ROOF_COST, UNITS, UNIT_TYPES, widenCost, floorCost, workOf, type UnitType } from '../src/game/data';

export interface BotOptions { days: number; seed?: number; rent?: number; maxShafts?: number; care?: number; columns?: number[]; awayDays?: number; ban?: UnitType[]; from?: G.State; oldStaff?: boolean; onDay?: (s: G.State) => void }
const CLEAN = ROLES.cleaner.wage / ROLES.cleaner.covers, FIX = ROLES.tech.wage / ROLES.tech.covers;
const HORIZON = [0, 18, 28, 45, 70, 120, 120];

const plannedShafts = (s: G.State, max: number) => {
  const F = s.floors - 1;
  let n = F < 4 ? 0 : F <= 8 ? 1 : F <= 14 ? 2 : F <= 21 ? 3 : 4;
  if (s.w < 9) n = Math.min(n, 1);
  if (s.w < 11) n = Math.min(n, 2);
  return Math.min(n, max);
};
const SPLIT: number[][] = [[], [], [0.58], [0.4, 0.72], [0.32, 0.58, 0.8]];
function zone(s: G.State) {
  const F = s.floors - 1, n = s.shafts.length, cut = [1, ...SPLIT[n].map((q) => Math.max(2, Math.round(F * q))), F];
  s.shafts.forEach((h, i) => G.setRange(s, h, cut[i], Math.min(cut[i + 1], F)));
}
const worth = (s: G.State, us: G.Unit[], from = G.boosters(s)) => us.reduce((n, u) => {
  const d = UNITS[u.t];
  if (d.family === 'amenity') return n - d.upkeep;
  const S = G.baseScore(s, u);
  return n + (S > 45 ? G.market(s, u, from) * G.clamp(1 + (S - 72) / 100, 0.7, 1.5) : 0) - d.upkeep;
}, 0);

function bestUnit(s: G.State, budget: number, keepFree: number[], ban: UnitType[]) {
  let best: { g: number; t: UnitType; f: number; x: number } | null = null;
  for (const t of UNIT_TYPES) {
    const d = UNITS[t];
    if (d.star > s.star || d.cost > budget || ban.includes(t)) continue;
    const list = G.spots(s, t).filter((p) => (p.f <= 3 || s.shafts.some((h) => G.serves(h, p.f))) && !keepFree.some((c) => c >= p.x && c < p.x + d.slots)).sort((a, b) => b.value - a.value).slice(0, 3);
    for (const p of list) {
      const near = s.units.filter((u) => G.apart(u, { t, f: p.f }) <= (d.family === 'home' || d.family === 'office' ? 1 : 6) || (d.need && UNITS[u.t].need));
      const g = G.ghost(s, t, p.f, p.x);
      if (d.family !== 'amenity' && g.S < 62) continue;
      const before = worth(s, near);
      s.units.push(g);
      let gain = worth(s, [...near, g]) - before;
      s.units.pop();
      // Every building needs its share of a cleaner and a technician.
      const w = workOf(t); gain -= CLEAN * (w.clean - Math.min(G.helpLeft(s, 'clean'), d.cleans ?? 0)) + FIX * (w.fix - Math.min(G.helpLeft(s, 'fix'), d.fixes ?? 0));
      const goal = GOALS[s.star + 1];
      if (goal && s.floors >= MAX_FLOORS[s.star] && G.people(s) < goal.people) gain += 40 * d.people;
      const v = (gain - d.cost / HORIZON[s.star]) / (d.slots * G.levels(t));
      if (v > 0 && (!best || v > best.g)) best = { g: v, t, f: p.f, x: p.x };
    }
  }
  return best;
}

function swapForPeople(s: G.State, budget: number): boolean {
  let best: { v: number; t: UnitType; f: number; x: number; out: G.Unit[] } | null = null;
  for (const t of ['bigoffice', 'office', 'family'] as UnitType[]) {
    const d = UNITS[t];
    if (d.star > s.star || d.cost > budget) continue;
    for (let f = 1; f < s.floors; f++) for (const first of s.units.filter((u) => u.f === f)) {
      const x = first.x, out = s.units.filter((u) => G.onFloor(u, f) && u.x < x + d.slots && u.x + UNITS[u.t].slots > x);
      if (x + d.slots > s.w || out.some((u) => u.x + UNITS[u.t].slots > x + d.slots || u.t === t || UNITS[u.t].floors || u.x < x || UNITS[u.t].family === 'amenity') || s.shafts.some((h) => h.x >= x && h.x < x + d.slots)) continue;
      const v = d.people - out.reduce((n, u) => n + UNITS[u.t].people, 0);
      if (v <= 0 || (best && v <= best.v)) continue;
      const keep = s.units; s.units = keep.filter((u) => !out.includes(u));
      const S = G.ghost(s, t, f, x).S; s.units = keep;
      if (S >= 74) best = { v, t, f, x, out };
    }
  }
  if (!best) return false;
  for (const u of best.out) G.demolish(s, u);
  return G.build(s, best.t, best.f, best.x).ok;
}

function turn(s: G.State, o: BotOptions) {
  const cols = o.columns ?? [4, 5, 6, 7], max = o.maxShafts ?? 4;
  const need = G.loads(s), care = o.care ?? 1;
  s.staff.cleaner = Math.max(0, Math.ceil(need.cleaner * care - 0.5 - 1e-9));
  s.staff.tech = Math.max(0, Math.ceil(need.tech * care - 0.5 - 1e-9));
  if (s.star >= 3) { s.staff.desk = Math.ceil(G.people(s) / 120); s.staff.mgr = 1; }
  if (s.star >= 2 && !o.oldStaff) {
    s.staff.op = s.shafts.filter((h) => h.level >= 3 && G.fullness(h) > (h.op ? 0.6 : 0.8)).length;
    // A promoter is worth it once shops bring in enough; guards once the tower is large.
    const shops = s.units.reduce((n, u) => n + (u.ten && UNITS[u.t].family === 'shop' ? G.rentOf(s, u) : 0), 0);
    s.staff.promo = G.clamp(Math.floor((shops * 0.05) / 60), 0, 3);
    if (s.star >= 4) s.staff.guard = G.money(s).income * 0.03 > 120 ? Math.ceil(G.people(s) / 100) : 0;
  }
  if (care >= 1) for (const k of ['clean', 'repair'] as const) if (G.needsHand(s, k)) G.lendHand(s, k);
  if (s.event) G.answerEvent(s, true);
  for (const k of ['laundry', 'lounge', 'gym'] as const) { const a = s.units.filter((u) => u.t === k); if (a.length > 1 + s.floors / 5) G.demolish(s, a[a.length - 1]); }
  if (s.day % 3 === 0 && s.day > 5) { const u = s.units.filter((q) => UNITS[q.t].family !== 'amenity').sort((a, b) => a.S - b.S)[0]; if (u && u.S < 58 && s.cash > 2000 && s.units.length > 4) G.demolish(s, u); }
  for (let i = 0; i < 6; i++) {
    const m = G.money(s), reserve = 1.5 * (m.units + m.lifts + m.building + m.wages), spend = s.cash - reserve;
    const want = plannedShafts(s, max), keep = cols.slice(0, Math.min(max, s.shafts.length + (s.floors >= 4 ? 1 : 0)));
    if (s.shafts.length < want && s.cash > G.shaftCost(s) + 300) { if (G.addShaft(s, cols[s.shafts.length]).ok) { zone(s); continue; } }
    const top = s.shafts[s.shafts.length - 1];
    if (top && top.hi < s.floors - 1 && s.cash > 1000) zone(s);
    const tight = s.shafts.find((h) => G.fullness(h) > 0.75 && h.level < 3 && s.cash > LEVEL_COST[h.level + 1]);
    if (tight) { G.upgradeShaft(s, tight); continue; }
    if (s.floors >= 5 && !s.shafts.length) break;
    const used = s.units.reduce((n, u) => n + UNITS[u.t].slots * G.levels(u.t), 0) / (s.w * s.floors - 2 - s.shafts.reduce((n, h) => n + h.built + 1, 0));
    if (s.w < MAX_WIDTH[s.star] && used > 0.65 && spend > widenCost(s.w, s.floors)) { G.widen(s); continue; }
    if (!s.roof && s.star >= 4 && s.floors >= 20 && s.cash > ROOF_COST) { G.addRoof(s); continue; }
    let b: { t: UnitType; f: number; x: number } | null = null;
    for (const [k, star] of [['laundry', 1], ['lounge', 2], ['gym', 3]] as const) {
      if (s.star < star || s.floors < 3 || UNITS[k].cost > spend) continue;
      const lacking = Array.from({ length: s.floors - 1 }, (_, q) => q + 1).filter((f) => !s.units.some((u) => u.t === k && Math.abs(u.f - f) <= UNITS[k].range!));
      if (lacking.length < 3 && s.units.some((u) => u.t === k)) continue;
      const aim = lacking[lacking.length >> 1] ?? 1;
      const p = G.spots(s, k).filter((q) => q.f > 0 && Math.abs(q.f - aim) <= 2 && !keep.some((c) => c >= q.x && c < q.x + UNITS[k].slots) && (q.f <= 3 || s.shafts.some((h) => G.serves(h, q.f)))).sort((a, c) => Math.abs(a.f - aim) - Math.abs(c.f - aim) || c.value - a.value)[0];
      if (p) { b = { t: k, f: p.f, x: p.x }; break; }
      if (!s.units.some((u) => u.t === k)) { // a goal needs one: swap out the cheapest thing that is wide enough
        const v = s.units.filter((u) => u.f > 0 && UNITS[u.t].slots >= UNITS[k].slots && UNITS[u.t].family !== 'amenity').sort((a, c) => UNITS[a.t].cost - UNITS[c.t].cost)[0];
        if (v) { G.demolish(s, v); b = { t: k, f: v.f, x: v.x }; break; }
        // Nothing is wide enough alone: clear two neighbors that are.
        const pair = s.units.filter((u) => u.f > 0 && UNITS[u.t].family !== 'amenity').map((u) => [u, s.units.find((w) => w.f === u.f && w.x === u.x + UNITS[u.t].slots && UNITS[w.t].family !== 'amenity')] as const)
          .filter(([u, w]) => w && UNITS[u.t].slots + UNITS[w.t].slots >= UNITS[k].slots).sort((p, q) => UNITS[p[0].t].cost + UNITS[p[1]!.t].cost - UNITS[q[0].t].cost - UNITS[q[1]!.t].cost)[0];
        if (pair) { const { f, x } = pair[0]; G.demolish(s, pair[0]); G.demolish(s, pair[1]!); b = { t: k, f, x }; break; }
      }
    }
    b ??= bestUnit(s, spend, keep, o.ban ?? []);
    if (b && !(used > 0.85 && s.floors < MAX_FLOORS[s.star])) {
      if (!G.build(s, b.t, b.f, b.x).ok) break;
      if (o.rent) s.units[s.units.length - 1].rent = o.rent;
    } else if (s.floors < MAX_FLOORS[s.star] && spend > floorCost(s.floors + 1, s.w)) { if (!G.addFloor(s).ok) break; }
    else {
      const goal = GOALS[s.star + 1];
      // At the height limit and short of people: trade something small for something that houses more.
      if (goal && s.floors >= MAX_FLOORS[s.star] && G.people(s) < goal.people && s.day % 2 === 0 && i === 0 && swapForPeople(s, spend)) continue;
      const r = s.star >= 3 ? s.units.filter((u) => u.ten && !u.ren && UNITS[u.t].rent && G.renovateCost(u) < spend).sort((a, c) => UNITS[c.t].rent / UNITS[c.t].cost - UNITS[a.t].rent / UNITS[a.t].cost)[0] : undefined;
      if (r) G.renovate(s, r); else break;
    }
  }
  if (o.rent) { for (const u of s.units) u.rent = o.rent; }
  else if (s.day % 3 === 0) {
    const g = GOALS[s.star + 1], short = g && G.average(s) < g.happy && G.people(s) >= g.people ? 6 : 0;
    const aim = G.clamp((g ? g.happy : 68) + 3 + short, 60, 80);
    for (const u of s.units) if (UNITS[u.t].family !== 'amenity') u.rent = Math.round(G.clamp(u.S >= aim ? 1 + (u.S - aim) / 100 : 1 + (u.S - aim) / 50, 0.7, 1.5) * 10) / 10;
  }
  G.refresh(s);
}

export function play(o: BotOptions): G.State {
  const s = o.from ?? G.newGame(o.seed ?? 1);
  for (let d = 0; d < o.days; d++) {
    turn(s, o);
    for (let q = 0; q < 4; q++) G.quarter(s);
    if (o.awayDays) s.cash += Math.max(0, G.money(s).net) * o.awayDays * 0.5;
    G.endDay(s);
    check(s);
    o.onDay?.(s);
  }
  return s;
}
/** Things that must be true of every tower, always. */
export function check(s: G.State) {
  const seen = new Set<string>();
  const put = (f: number, x: number, what: string) => { const k = `${f}:${x}`; if (seen.has(k)) throw Error(`day ${s.day}: ${what} overlaps at ${k}`); if (x < 0 || x >= s.w || f < 0 || f >= s.floors) throw Error(`day ${s.day}: ${what} outside at ${k}`); seen.add(k); };
  for (const x of DOOR) put(0, x, 'door');
  for (const h of s.shafts) for (let f = 0; f <= h.built; f++) if (G.shaftOn(h, f)) put(f, h.x, 'shaft');
  for (const u of s.units) for (let f = u.f; f <= G.topOf(u); f++) for (let i = 0; i < UNITS[u.t].slots; i++) put(f, u.x + i, u.t);
  if (!Number.isFinite(s.cash)) throw Error('cash is not a number');
  if (s.shafts.length > 4 || s.floors > 30 || s.w > 14) throw Error('too big');
}
export const line = (name: string, s: G.State) => `${name.padEnd(34)} stars ${s.starDays.slice(2).map((d, i) => `${i + 2}:${d}`).join(' ').padEnd(32)} ${s.floors}x${s.w} people ${G.people(s)} happy ${G.average(s).toFixed(0)} cash ${Math.round(s.cash)} net ${Math.round(G.money(s).net)} left ${s.moveouts} rescues ${s.rescues} lifts ${s.shafts.length}`;
