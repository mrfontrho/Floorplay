import assert from 'node:assert/strict';
import { test } from 'node:test';
import * as G from '../src/game/engine';
import { check, play } from '../scripts/bot';
import { UNITS, UNIT_TYPES, WANTS, floorCost, widenCost, workOf, type UnitType } from '../src/game/data';

const near = (a: number, b: number, d = 0.6) => assert.ok(Math.abs(a - b) <= d, `${a} should be about ${b}`);
/** The mid-game tower from the plan: 7 floors, 9 wide, 2 stars. */
function mid() {
  const s = G.newGame(1);
  Object.assign(s, { star: 2, w: 9, floors: 7, clean: 96, repair: 76, units: [], cash: 6840 });
  const D: [number, [Parameters<typeof G.makeUnit>[1], number, number][]][] = [
    [1, [['cafe', 1, 1.2], ['shop', 6, 1.2], ['laundry', 8, 1]]], [2, [['office', 1, 1.2], ['shop', 5, 1.2]]],
    [3, [['office', 1, 1.2], ['studio', 5, 1.1], ['family', 7, 1.1]]], [4, [['family', 1, 1.1], ['laundry', 5, 1], ['family', 7, 1.1]]],
    [5, [['family', 1, 1.1], ['studio', 5, 1.1], ['lounge', 7, 1]]], [6, [['family', 1, 1.1], ['studio', 5, 1.1], ['family', 7, 1.1]]],
    [7, [['family', 1, 1.1], ['studio', 5, 1.1], ['studio', 7, 1.1]]]];
  for (const [f, l] of D) for (const [t, x, r] of l) { const u = G.makeUnit(s, t, f - 1, x - 1); u.rent = r; u.ten = true; s.units.push(u); }
  s.units.at(-1)!.ten = false;
  s.shafts.push({ id: 99, x: 3, lo: 1, hi: 6, built: 6, level: 1, load: 0 });
  s.staff.cleaner = 1; s.staff.tech = 1;
  G.refresh(s); check(s);
  return s;
}

test('day one: $4,000, +$61 a day, Lena at 61, then 79 with a shop', () => {
  const s = G.newGame();
  assert.equal(s.cash, 4000); assert.equal(s.floors, 1); assert.equal(s.w, 7);
  near(G.money(s).net, 61); near(s.units[0].H, 61, 1);
  assert.ok(G.build(s, 'shop', 0, 0).ok); near(s.units[0].H, 79, 1);
});
test('floor and widening prices', () => {
  assert.equal(floorCost(2, 7), 300); assert.equal(floorCost(8, 9), 1400); assert.equal(floorCost(16, 11), 8420); assert.equal(floorCost(30, 14), 193100);
  assert.equal(widenCost(7, 8), 2880); assert.equal(widenCost(9, 12), 11000); assert.equal(widenCost(11, 15), 42500);
});
test('the Okafor rent example: 82 happy at market, leaves at 130%', () => {
  const s = mid(), u = s.units.find((q) => q.t === 'family' && q.f === 3 && q.x === 0)!;
  near(G.market(s, u), 161, 1); near(u.S, 82, 2);
  assert.match(G.outcome(s, u, 1.3).text, /Leaves in about 1\d days/);
  assert.equal(G.outcome(s, u, 1.2).tone, 'ok'); assert.equal(G.outcome(s, u, 1.1).tone, 'good');
});
test('nothing overlaps and the front door stays open', () => {
  const s = G.newGame();
  assert.equal(G.build(s, 'shop', 0, 2).ok, false); assert.equal(G.build(s, 'studio', 0, 5).ok, false);
  s.cash = 1e6; G.addFloor(s);
  assert.ok(G.addShaft(s, 3).ok); assert.equal(G.addShaft(s, 4).ok, false);
});
test('four elevators at most, and units in the way are moved', () => {
  const s = G.newGame(); s.cash = 1e6; s.star = 5; s.w = 14;
  for (let i = 0; i < 5; i++) G.addFloor(s);
  G.build(s, 'studio', 2, 5); const id = s.units.at(-1)!.id;
  for (const x of [4, 5, 6, 7]) assert.ok(G.addShaft(s, x).ok);
  assert.equal(G.addShaft(s, 9).ok, false); assert.ok(s.units.some((u) => u.id === id)); check(s);
});
test('elevator capacity table', () => {
  const h = (lo: number, hi: number, level: number) => Math.round(G.capacity({ id: 0, x: 0, lo: lo - 1, hi: hi - 1, built: 0, level, load: 0 }));
  assert.equal(h(2, 7, 1), 20); assert.equal(h(23, 30, 3), 29); assert.equal(h(2, 30, 3), 18);
});
test('height and width stay behind their stars', () => {
  const s = G.newGame(); s.cash = 1e9;
  for (let i = 0; i < 10; i++) G.addFloor(s);
  assert.equal(s.floors, 5); assert.equal(G.widen(s).ok, false);
  s.star = 6; for (let i = 0; i < 40; i++) G.addFloor(s); for (let i = 0; i < 9; i++) G.widen(s);
  assert.equal(s.floors, 30); assert.equal(s.w, 14);
});
test('debt leads to a rescue, never a dead end', () => {
  const s = G.newGame(); s.cash = -3000; s.staff.tech = 2;
  const news = Array.from({ length: 6 }, () => G.endDay(s)).flat();
  assert.ok(news.some((n) => n.k === 'rescue')); assert.ok(s.cash > 0); assert.ok(s.loan > 0 && s.loan <= 5000);
});
test('time away pays half profit, is capped at 8 hours, and never costs money', () => {
  const s = mid(), net = G.money(s).net;
  near(G.away(s, 240).amount, net * 4, 1); assert.equal(G.away(s, 6000).minutes, 480);
  s.staff.mgr = 1; assert.equal(G.away(s, 6000).minutes, 720);
  s.staff.cleaner = 90; assert.equal(G.away(s, 600).amount, 0); assert.equal(G.away(s, -50).amount, 0);
});
test('a rent stays fixed for three days', () => {
  const s = G.newGame(), u = s.units[0];
  assert.ok(G.setRent(s, u, 1.1, false).ok); assert.equal(G.setRent(s, u, 1.2, false).ok, false);
  for (let i = 0; i < 3; i++) G.endDay(s); assert.ok(G.setRent(s, u, 1.2, false).ok);
});
test('a save survives a round trip and plays on identically', () => {
  const a = play({ days: 40 }), b = JSON.parse(JSON.stringify(a)) as G.State;
  for (let i = 0; i < 12; i++) { G.quarter(a); G.quarter(b); G.endDay(a); G.endDay(b); }
  assert.deepEqual(a, b);
});
test('every event can be answered both ways', () => {
  for (const kind of ['fair', 'party', 'cold', 'lift', 'critic', 'favor'] as const) for (const yes of [true, false]) {
    const s = mid(); s.day = 20; s.event = { kind, day: 20, unit: s.units[4].id, near: [s.units[5].id], cost: 50, prize: 300 };
    assert.ok(G.answerEvent(s, yes)); assert.equal(s.event, null);
    for (let i = 0; i < 4; i++) G.endDay(s); check(s);
  }
});
test('a sensible landlord earns a second star within two weeks of game days', () => {
  const s = play({ days: 20 }); assert.ok(s.star >= 2); assert.ok(s.starDays[2] <= 14);
});
test('a new player is never stuck waiting: something is affordable at least every other day for 30 days', () => {
  for (const seed of [1, 2, 3]) {
    let had = '', wait = 0;
    play({ days: 30, seed, onDay: (s) => { const now = [s.nextId, s.floors, s.w, ...s.shafts.map((h) => h.level)].join(); wait = now === had ? wait + 1 : 0; had = now; assert.ok(wait <= 2, `day ${s.day}: nothing bought for ${wait} days`); } });
  }
});
test('every star level opens at least three new kinds of building, of different widths', () => {
  for (const star of [1, 2, 3, 4, 5]) {
    const ts = UNIT_TYPES.filter((t) => UNITS[t].star === star);
    assert.ok(ts.length >= 3, `${star} stars`); assert.ok(new Set(ts.map((t) => UNITS[t].slots)).size >= 3, `${star} stars widths`);
  }
  for (const t of UNIT_TYPES) { const d = UNITS[t]; assert.ok(d.family === 'shop' ? d.need : d.family === 'amenity' ? d.range || d.fixes || d.cleans : d.easy || WANTS[t]?.length === 2, t); }
});
/** An empty tower, five stars, with these units all let. */
function tower(list: [UnitType, number, number][]) {
  const s = G.newGame(1); Object.assign(s, { star: 5, w: 14, floors: 12, units: [], cash: 1e6 });
  for (const [t, f, x] of list) { const u = G.makeUnit(s, t, f, x); u.ten = true; s.units.push(u); }
  G.refresh(s); check(s); return s;
}
test('daycares and meeting hubs raise rents in reach, once, for their own family only', () => {
  const s = tower([['studio', 1, 0], ['office', 1, 4], ['studio', 9, 0]]), [near1, desk, far] = s.units, rent = () => [near1, desk, far].map((u) => G.market(s, u)), a = rent();
  assert.equal(G.lifts(s, 'daycare', 2).length, 1);
  G.build(s, 'daycare', 2, 0); const b = rent(); near(b[0] / a[0], 1.15, 0.001); assert.equal(b[1], a[1]); assert.equal(b[2], a[2]);
  G.build(s, 'daycare', 3, 0); near(rent()[0] / a[0], 1.15, 0.001); assert.equal(G.lifts(s, 'daycare', 2).length, 0);
  G.build(s, 'hub', 2, 6); near(rent()[1] / a[1], 1.15, 0.001);
});
test('homes make more repairs, offices more cleaning, and every building makes some work', () => {
  for (const t of UNIT_TYPES) { const w = workOf(t), d = UNITS[t]; assert.ok(Number.isInteger(w.clean) && Number.isInteger(w.fix) && (w.clean + w.fix > 0 || d.fixes || d.cleans), t); }
  for (const [a, b] of [['studio', 'clinic'], ['family', 'office'], ['pent', 'bigoffice']] as const) { assert.ok(workOf(a).fix > workOf(b).fix); assert.ok(workOf(a).clean < workOf(b).clean); }
  const homes = tower(Array.from({ length: 10 }, (_, i): [UnitType, number, number] => ['family', i + 1, 0])), desks = tower(Array.from({ length: 10 }, (_, i): [UnitType, number, number] => ['office', i + 1, 0]));
  assert.ok(G.loads(homes).tech > G.loads(desks).tech); assert.ok(G.loads(homes).cleaner < G.loads(desks).cleaner);
  assert.equal(G.mostWork(homes, 'fix'), 'homes'); assert.equal(G.mostWork(desks, 'clean'), 'offices');
});
test('workshops and supply rooms do up to half of the work, and the crew does the rest', () => {
  const s = tower(Array.from({ length: 10 }, (_, i): [UnitType, number, number] => ['studio', i, 0]));
  assert.equal(G.repairJobs(s), 20); G.build(s, 'data', 1, 6); assert.equal(G.repairJobs(s), 37); assert.equal(G.cleanJobs(s), 11);
  G.build(s, 'workshop', 1, 4); G.build(s, 'supply', 1, 5); assert.equal(G.repairJobs(s), 19); assert.equal(G.cleanJobs(s), 6); assert.equal(G.helpLeft(s, 'fix'), 0);
  s.staff.tech = s.staff.cleaner = 1; s.repair = s.clean = 80; G.endDay(s); assert.ok(s.repair > 80 && s.clean > 80);
});
test('a tall building fills every floor it stands on, and nothing else can', () => {
  const s = tower([['town', 2, 0]]), [t] = s.units;
  assert.equal(G.isFree(s, 2, 0, 1), false); assert.equal(G.isFree(s, 3, 1, 1), false); assert.ok(G.isFree(s, 4, 0, 1) && G.isFree(s, 1, 0, 1));
  assert.ok(!G.build(s, 'studio', 3, 0).ok); assert.ok(!G.build(s, 'rocket', 1, 0).ok); assert.ok(!G.build(s, 'climb', 10, 8).ok, 'no room above the top floor');
  assert.ok(G.build(s, 'club', 4, 0).ok); assert.ok(G.noise(s, t).some((n) => n.label === 'Nightclub above'));
  assert.ok(G.build(s, 'pets', 3, 2).ok); assert.ok(G.noise(s, t).some((n) => n.label === 'Pet Shop next door'));
  assert.ok(G.build(s, 'laundry', 6, 0).ok); assert.equal(G.wantMet(s, t, WANTS.town![0]), true, 'counted from its top floor');
  assert.ok(G.spots(s, 'rocket').every((p) => G.isFree(s, p.f, p.x, 4, undefined, 3))); assert.ok(G.move(s, t, 7, 0).ok); assert.ok(G.isFree(s, 3, 0, 1)); check(s);
});
test('an elevator reaches a tall building from any of its floors, and moves it when in the way', () => {
  const s = tower([['atelier', 7, 5]]), [u] = s.units; assert.equal(G.access(s, u).score, 0);
  G.addShaft(s, 9); const h = s.shafts[0]; assert.ok(G.setRange(s, h, 8, 9).ok); assert.ok(G.access(s, u).score > 60);
  assert.ok(G.addShaft(s, 6).ok); check(s); assert.equal(s.units.length, 1);
});
test('operators, promoters and guards do what they say', () => {
  const s = tower([['bigoffice', 9, 0], ['bigoffice', 8, 0], ['bigoffice', 7, 0], ['cafe', 1, 0], ['studio', 1, 5], ['studio', 1, 7]]); s.staff.op = 0;
  assert.ok(!G.hire(s, 'op', 1).ok); G.addShaft(s, 12); G.addShaft(s, 11); const cap = s.shafts.map((h) => G.capacity(h));
  assert.ok(G.hire(s, 'op', 1).ok); assert.equal(s.shafts.filter((h) => h.op).length, 1); near(G.capacity(s.shafts.find((h) => h.op)!) / cap[s.shafts.findIndex((h) => h.op)], 1.3, 0.001);
  G.hire(s, 'op', 1); assert.ok(!G.hire(s, 'op', 1).ok); G.removeShaft(s, s.shafts[0]); assert.equal(s.staff.op, 1);
  const cafe = s.units[3], home = s.units[4], pool = G.customers(s).pool, rent = G.market(s, cafe), other = G.market(s, home), quiet = home.parts.quiet, happy = home.S;
  G.hire(s, 'promo', 1); near(G.customers(s).pool - pool, 40); near(G.market(s, cafe) / rent, 1.05, 0.001); assert.equal(G.market(s, home), other);
  for (let i = 0; i < 5; i++) G.hire(s, 'promo', 1); assert.equal(s.staff.promo, 3);
  G.build(s, 'pets', 2, 5); assert.ok(home.parts.quiet < 100); const loud = 100 - home.parts.quiet; G.hire(s, 'guard', 1); near(100 - home.parts.quiet, loud / 2); assert.ok(quiet && happy);
});
test('storage and lofts ignore noise, a spa counts as a gym, and an aquarium brings customers', () => {
  const s = tower([['club', 2, 0], ['storage', 2, 4], ['loft', 3, 0], ['studio', 1, 0], ['pent', 5, 0]]), [, box, loft, studio, pent] = s.units;
  assert.equal(box.parts.quiet, 100); assert.equal(box.parts.nearby, 100); assert.equal(loft.parts.quiet, 100); assert.ok(studio.parts.quiet <= 20);
  const before = pent.parts.nearby, pool = G.customers(s).pool;
  G.build(s, 'spa', 6, 0); assert.equal(pent.parts.nearby, before + 50);
  G.build(s, 'aquarium', 7, 0); s.units.at(-1)!.ten = true; assert.ok(G.customers(s).pool >= pool + 100);
});
test('trouble names what most unhappy tenants are missing, and only what can be built', () => {
  const s = tower([...Array.from({ length: 6 }, (_, i): [UnitType, number, number] => ['studio', i % 4 + 1, i < 4 ? 0 : 5]), ['shop', 1, 2]]);
  for (const u of s.units) u.S = u.H = 90; assert.equal(G.trouble(s), null);
  for (const u of s.units) if (u.t === 'studio') { u.S = u.H = 40; u.parts = { access: 90, quiet: 90, care: 90, nearby: 0 }; }
  const t = G.trouble(s)!; assert.deepEqual([t.k, t.n, t.who], ['want', 6, 'home']); assert.ok(t.k === 'want' && UNITS[t.t].star <= s.star && WANTS.studio!.some((w) => w.types?.includes(t.t)));
  for (const u of s.units) if (u.t === 'studio') { u.S = 75; u.H = 50; } assert.equal(G.trouble(s)!.k, 'rent');
});
test('a visitor waits at the door for an answer, and leaves only if their tenant does', () => {
  const s = mid(); s.day = 30; const home = s.units.find((u) => u.ten)!; s.event = { kind: 'critic', day: 30, unit: home.id, prize: 100 };
  for (let i = 0; i < 6; i++) { home.H = home.S = 90; G.endDay(s); } assert.equal(s.event?.kind, 'critic');
  G.answerEvent(s, true); assert.equal(s.event, null); assert.ok(s.nextEvent >= s.day + 3);
  s.event = { kind: 'critic', day: s.day, unit: home.id, prize: 100 }; s.nextEvent = 999; G.demolish(s, home); G.endDay(s); assert.equal(s.event, null);
});
test('landmarks need thirty floors and the money, and can be bought once', () => {
  const s = mid(); s.cash = 1e6; assert.ok(!G.addLandmark(s, 'clock').ok); s.floors = 30;
  assert.ok(G.addLandmark(s, 'clock').ok); assert.equal(s.cash, 600000); assert.ok(!G.addLandmark(s, 'clock').ok); assert.ok(!G.addLandmark(s, 'statue').ok); assert.deepEqual(s.marks, ['clock']);
});
