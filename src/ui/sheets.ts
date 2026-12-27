import * as A from '../art';
import { app, type Sheet, type Tab } from '../app';
import { GOALS, LANDMARKS, LANDMARK_FLOORS, LEVEL_COST, LEVEL_NAME, MAX_PROMOTERS, ROLES, ROOF_COST, ROOF_FLOORS, ROOF_STAR, UNITS, UNIT_TYPES, WANTS, WIDEN_STAR, NEXT_WIDTH, RENT_LEVELS, widenCost, workOf, type Landmark, type Role, type UnitType } from '../game/data';
import * as G from '../game/engine';
import { exportCode, prefs } from '../save';
import { art, bar, btn, cash, esc, face, icon, plural, signed, star, tone, usd } from './kit';
import { canInstall, installed } from '../install';

const head = (title: string, sub = '') => `<header><div><h2>${title}</h2>${sub ? `<p>${sub}</p>` : ''}</div><button class="x" data-do="close" aria-label="Close">✕</button></header>`;
const roomPic = (t: UnitType, look = 0, o: A.RoomOptions = {}, w = 100) => art(`r${t}${look}${JSON.stringify(o)}`, () => A.room(t, { look, ...o }), w, (w * A.roomHeight(t)) / (UNITS[t].slots * 28), 'pic');
/** As wide as fits a box this size, so a tall building shows all its floors. */
const fit = (t: UnitType, w: number, h: number) => Math.min(w, (h * UNITS[t].slots * 28) / A.roomHeight(t));
/** What a workshop or supply room would do. Together they do at most half of the work. */
const help = (s: G.State, k: 'fix' | 'clean', jobs: number, moving?: G.Unit) => {
  const left = moving ? jobs : Math.max(0, Math.min(jobs, G.helpLeft(s, k))), what = k === 'fix' ? 'repair' : 'cleaning', who = k === 'fix' ? 'technicians' : 'cleaners';
  return left ? `Would do ${left} ${what} jobs a day. These rooms can do half of them, ${who} do the rest.` : `Not needed yet. Your rooms already do half of the ${what} jobs, and ${who} must do the rest.`;
};
/** The work a building makes for the crew. */
const jobs = (t: UnitType) => { const w = workOf(t); return w.clean + w.fix ? `<small class="jobs">${icon('broom', 18)}${plural(w.clean, 'cleaning job')} a day${icon('wrench', 18)}${plural(w.fix, 'repair')} a day</small>` : ''; };
const tag = (t: UnitType) => (UNITS[t].floors ? `<i class="tall">${UNITS[t].floors} floors</i>` : '');

// ---------------------------------------------------------------- why a score is what it is
export function reasons(s: G.State, u: G.Unit): { key: keyof G.Parts; name: string; value: number; why: string; fix: string }[] {
  const a = G.access(s, u), n = G.noise(s, u).sort((p, q) => q.points - p.points), d = UNITS[u.t];
  let access = 'Elevator close by';
  if (u.f === 0) access = 'Ground floor';
  else if (!a.shaft) access = u.f > 3 ? (s.broken >= 0 ? 'The elevator is broken today' : 'No elevator stops here') : s.shafts.some((h) => G.reaches(h, u)) ? 'Stairs are quicker than the elevator' : 'Stairs only';
  else if (a.wait > a.walk && a.wait > 2) access = 'The elevator is full'; else if (a.walk > 8) access = 'Long walk to the elevator';
  let near = 'Has everything nearby', fix = 'none';
  if (d.family === 'shop') { const c = G.customers(s); near = `${Math.round(c.pool)} customers, your shops need ${c.need}`; fix = 'people'; }
  else if (d.easy) near = 'Wants nothing nearby';
  else { const miss = WANTS[u.t]!.filter((w) => !G.wantMet(s, u, w)); if (miss.length) { const w = miss[0]; near = `Wants ${w.label}${w.range ? ` within ${w.range} floors` : ''}`; fix = w.types ? `want:${w.types.find((t) => UNITS[t].star <= s.star) ?? w.types[0]}` : w.roof ? 'roof' : 'access'; } }
  const names = [...new Set(n.map((q) => q.label))];
  return [
    { key: 'access', name: 'Access', value: u.parts.access, why: access, fix: 'access' },
    { key: 'quiet', name: 'Quiet', value: u.parts.quiet, why: names.length ? names.slice(0, 2).join(', ') + (names.length > 2 ? ` and ${names.length - 2} more` : '') + (s.staff.guard ? '. Your guards help' : '') : d.deaf ? 'Never minds noise' : 'Nothing noisy next door', fix: 'quiet' },
    { key: 'care', name: 'Care', value: u.parts.care, why: s.clean < 70 && s.clean <= s.repair ? 'The building needs cleaning' : s.repair < 70 ? 'Repairs are waiting' : 'Well looked after', fix: 'care' },
    { key: 'nearby', name: 'Nearby', value: u.parts.nearby, why: near, fix },
  ];
}

// ---------------------------------------------------------------- build
const TABS: [Tab, string][] = [['home', 'Homes'], ['office', 'Offices'], ['shop', 'Shops'], ['amenity', 'Comfort'], ['lift', 'Tower']];
const card = (o: { id: string; pic: string; name: string; cost: string; note: string; lock?: string; on: boolean; poor?: boolean }) =>
  `<button class="card${o.on ? ' on' : ''}${o.lock ? ' locked' : ''}" data-do="pick:${o.id}" aria-pressed="${o.on}"><span class="thumb">${o.pic}${o.lock ? `<em>${o.lock}</em>` : ''}</span><strong>${o.name}</strong><span class="row"><b class="${o.poor ? 'poor' : ''}">${o.cost}</b><small>${o.note}</small></span></button>`;
const starsLock = (n: number) => `${n} ${star(true, 14)}`;

function buildSheet(sh: Extract<Sheet, { k: 'build' }>): string {
  const s = app.s;
  const tabs = `<nav class="tabs" role="tablist">${TABS.map(([t, n]) => `<button role="tab" aria-selected="${sh.tab === t}" class="${sh.tab === t ? 'on' : ''}" data-do="tab:${t}">${n}</button>`).join('')}</nav>`;
  let cards = '';
  if (sh.tab === 'lift') {
    const n = G.nextFloor(s);
    const slab = (k: string) => art('b' + k, () => (k === 'lift' ? A.cabin(1) : k === 'floor' ? A.emptyRoom(3) : A.closetRoom()), 60, 62, 'pic');
    cards = (n.locked === 'full' ? '' : card({ id: 'floor', pic: slab('floor'), name: `Floor ${s.floors + 1}`, cost: usd(n.total), note: '', lock: n.locked ? starsLock(s.star + 1) : undefined, on: sh.pick === 'floor', poor: s.cash < n.total }))
      + (s.w < 14 ? card({ id: 'widen', pic: slab('widen'), name: `${NEXT_WIDTH[s.w]} wide`, cost: usd(widenCost(s.w, s.floors)), note: '', lock: s.star < WIDEN_STAR[s.w] ? starsLock(WIDEN_STAR[s.w]) : undefined, on: sh.pick === 'widen', poor: s.cash < widenCost(s.w, s.floors) }) : '')
      + (s.shafts.length < 4 ? card({ id: 'lift', pic: slab('lift'), name: 'Elevator', cost: usd(G.shaftCost(s)), note: `${s.shafts.length} of 4`, on: sh.pick === 'lift', poor: s.cash < G.shaftCost(s) }) : '')
      + s.shafts.map((h, i) => `<button class="card" data-do="openlift:${h.id}"><span class="thumb">${slab('lift')}</span><strong>Elevator ${i + 1}</strong><span class="row"><small>${LEVEL_NAME[h.level]}, ${Math.round(G.fullness(h) * 100)}% full</small></span></button>`).join('')
      + (s.star < 5 ? '' : (Object.keys(LANDMARKS) as Landmark[]).map((k) => card({ id: k, pic: art('mark' + k, () => A.landmark(k), ...markSize(k), 'pic'), name: LANDMARKS[k].name, cost: s.marks.includes(k) ? 'Built' : cash(LANDMARKS[k].cost), note: '', lock: s.floors < LANDMARK_FLOORS ? `${LANDMARK_FLOORS} floors` : undefined, on: sh.pick === k, poor: !s.marks.includes(k) && s.cash < LANDMARKS[k].cost })).join(''));
  } else {
    // Newest first, then only the next one to look forward to.
    const all = UNIT_TYPES.filter((t) => UNITS[t].family === sh.tab).sort((a, b) => UNITS[b].star - UNITS[a].star || UNITS[a].cost - UNITS[b].cost), locked = all.filter((t) => UNITS[t].star > s.star).sort((a, b) => UNITS[a].star - UNITS[b].star || UNITS[a].cost - UNITS[b].cost);
    cards = [...all.filter((t) => UNITS[t].star <= s.star), ...locked.filter((t, i) => i === 0 || t === sh.pick)].map((t) => { const d = UNITS[t]; return card({ id: t, pic: roomPic(t, 0, {}, fit(t, Math.min(d.slots * 29, 120), 64)) + tag(t), name: d.name, cost: usd(d.cost), note: plural(d.slots, 'slot'), lock: d.star > s.star ? starsLock(d.star) : undefined, on: sh.pick === t, poor: d.star <= s.star && s.cash < d.cost }); }).join('');
    const roof = sh.tab !== 'amenity' || (s.star < ROOF_STAR && sh.pick !== 'roof') ? '' : card({ id: 'roof', pic: art('roofcard', () => A.roofTop(5, [], null, true), 126, 60, 'pic'), name: 'Roof Garden', cost: s.roof ? 'Built' : usd(ROOF_COST), note: `${ROOF_FLOORS} floors`, lock: s.star < ROOF_STAR ? starsLock(ROOF_STAR) : undefined, on: sh.pick === 'roof', poor: !s.roof && s.cash < ROOF_COST });
    cards = s.roof || s.star < ROOF_STAR ? cards + roof : roof + cards;
  }
  return `<div class="grab"></div><div class="tabrow">${tabs}<button class="x" data-do="close" aria-label="Close">✕</button></div><div class="cards" data-keep="cards${sh.tab}">${cards}</div>${sh.pick ? advice(sh.pick) : `<p class="hintline">${{ home: 'Homes bring steady rent. They dislike noise, and need the most repairs.', office: 'Offices bring the most people. They fill up elevators, and need the most cleaning.', shop: 'Shops need customers. Low floors are best.', amenity: 'These earn nothing themselves. They please tenants, raise rents or do repairs.', lift: 'Stairs only reach floor 4. Above that you need elevators.' }[sh.tab]}</p>`}`;
}
const markSize = (k: Landmark): [number, number] => { const [w, h] = A.LANDMARK_SIZE[k], z = Math.min(118 / w, 60 / h); return [w * z, h * z]; };
function advice(pick: string): string {
  const s = app.s, buy = (label: string, act: string, cost: number, off = false) => btn(s.cash < cost ? `Need ${usd(cost - s.cash)} more` : label, act, 'main', off || s.cash < cost);
  const line = (a: string, b = '') => `<div class="advice"><p><b>${a}</b></p><p>${b}</p></div>`;
  if (pick === 'floor') { const n = G.nextFloor(s); if (n.locked) return line(n.locked === 'full' ? 'Your tower is 30 floors tall, the most there is.' : `Floor ${s.floors + 1} opens at ${n.locked}.`, 'See Goals for what is left to do.'); return line(`One more floor, ${s.w} slots wide.`, n.lift ? `Includes ${usd(n.lift)} to extend your elevator.` : s.floors >= 4 && !s.shafts.length ? 'Nobody can reach floor 5 without an elevator.' : `Running costs go up ${usd(s.w)} a day.`) + buy(`Add floor for ${usd(n.total)}`, 'addfloor', n.total); }
  if (pick === 'widen') { const c = widenCost(s.w, s.floors), n = WIDEN_STAR[s.w]; return s.star < n ? line(`Opens at ${n} stars.`) : line(`Every floor gets ${NEXT_WIDTH[s.w] - s.w} more slots.`, 'The new space is on the right.') + buy(`Widen for ${usd(c)}`, 'widen', c); }
  if (pick in LANDMARKS) { const k = pick as Landmark, m = LANDMARKS[k]; return s.marks.includes(k) ? line(`Your ${m.name} is up.`, 'It is on your postcard too.') : s.floors < LANDMARK_FLOORS ? line(`Needs ${LANDMARK_FLOORS} floors.`, `You have ${s.floors}.`) : line(m.says, 'Just for show, on your roof and your postcard.') + buy(`Build for ${usd(m.cost)}`, `buymark:${k}`, m.cost); }
  if (pick === 'roof') return s.roof ? line('Your roof garden is open.', 'Penthouses love it.') : s.star < ROOF_STAR ? line(`Opens at ${ROOF_STAR} stars.`) : s.floors < ROOF_FLOORS ? line(`Needs ${ROOF_FLOORS} floors.`, `You have ${s.floors}.`) : line('Penthouses want this, and five stars needs it.', 'Costs $150 a day to run.') + buy(`Build for ${usd(ROOF_COST)}`, 'buyroof', ROOF_COST);
  if (pick === 'lift') {
    if (s.floors < 2) return line('Add a second floor first.');
    const x = app.shaftAt; if (x === null) return line('There is no space left for another elevator.');
    const p = G.planShaft(s, x), n = p.inWay.length;
    return line(n ? `${plural(n, 'unit')} in the way will move, or be sold if nothing fits.` : 'Nothing is in the way here.', `Serves floors 1 to ${s.floors}. ${usd(40)} a day to run.${s.shafts.length ? ' You can choose its floors afterwards.' : ''}`) + `<div class="place">${btn('◀', 'col:-1', 'arrow')}${btn('▶', 'col:1', 'arrow')}${buy(`Build for ${usd(G.shaftCost(s))}`, 'buylift', G.shaftCost(s))}</div>`;
  }
  const t = pick as UnitType, d = UNITS[t], q = app.placing;
  if (d.star > s.star) return line(`Opens at ${d.star} stars.`, d.blurb);
  if (!q?.at) return line(`No space ${plural(d.slots, 'slot')} wide${d.floors ? ` and ${d.floors} floors tall` : ''} is free.`, 'Add a floor, or clear something you no longer need.') + btn('See floors and width', 'tab:lift');
  const i = q.spots.indexOf(q.at), [a, b] = placeWords(s, t, q.at, q.moving);
  return line(a, b) + `<div class="place">${btn('◀', 'spot:-1', 'arrow', q.spots.length < 2)}${btn('▶', 'spot:1', 'arrow', q.spots.length < 2)}${q.moving ? buy(`Move for ${usd(G.moveCost(q.moving))}`, 'place', G.moveCost(q.moving)) : buy(`Build for ${usd(d.cost)}`, 'place', d.cost)}</div><small class="spotno">${G.floorName(t, q.at.f)}. Space ${i + 1} of ${q.spots.length}, best first</small>${jobs(t)}`;
}
function placeWords(s: G.State, t: UnitType, at: G.Spot, moving?: G.Unit): [string, string] {
  const d = UNITS[t], hurt = G.disturbs(s, t, at.f, at.x, moving), glad = G.pleases(s, t, at.f, moving);
  const noisy = hurt.length ? `Noisy for ${hurt.length === 1 ? esc(hurt[0].name) : plural(hurt.length, 'neighbor')}.` : '';
  if (d.fixes) return [help(s, 'fix', d.fixes, moving), noisy || `Costs ${usd(d.upkeep)} a day to run, less than a technician.`];
  if (d.cleans) return [help(s, 'clean', d.cleans, moving), noisy || `Costs ${usd(d.upkeep)} a day to run, less than a cleaner.`];
  if (d.boost) { const up = G.lifts(s, t, at.f, moving), more = up.reduce((n, u) => n + (u.ten ? G.rentOf(s, u) : 0), 0) * d.boost.share; return [up.length ? `Raises rent for ${plural(up.length, d.boost.family)}: about ${usd(more)} a day.` : `No ${d.boost.family}s in reach need this yet.`, noisy || `Costs ${usd(d.upkeep)} a day to run. ${d.blurb}`]; }
  if (d.family === 'amenity') return [glad.length ? `Pleases ${plural(glad.length, 'unit')} nearby.` : 'Nobody nearby is asking for this yet.', noisy || `Costs ${usd(d.upkeep)} a day to run. ${d.blurb}`];
  const g = G.ghost(s, t, at.f, at.x, moving), pay = G.market(s, g) * g.rent - d.upkeep, worst = reasonsFor(s, g);
  const happy = Math.round(g.H);
  if (g.H < 60) return [`They would be unhappy here (${happy} of 100).`, `${worst}. ${noisy}`];
  return [`About ${usd(pay)} a day.${moving ? '' : ` Pays back in ${plural(Math.ceil(d.cost / pay), 'day')}.`}`, `${happy >= 70 ? 'Good spot' : 'Fair spot'}: ${happy} happy. ${noisy || (glad.length ? `Pleases ${plural(glad.length, 'neighbor')} too.` : worst + '.')}`];
}
function reasonsFor(s: G.State, g: G.Unit) { const r = reasons(s, g).filter((q) => q.value < 85).sort((a, b) => a.value * (a.key === 'nearby' ? 1 : 0.9) - b.value * (b.key === 'nearby' ? 1 : 0.9))[0]; return r ? r.why : 'Everything it wants is here'; }

// ---------------------------------------------------------------- one unit
function unitSheet(sh: Extract<Sheet, { k: 'unit' }>): string {
  const s = app.s, u = s.units.find((q) => q.id === sh.id); if (!u) return '';
  const d = UNITS[u.t], amenity = d.family === 'amenity', empty = !u.ten && !amenity;
  const title = amenity ? d.name : empty ? `${d.name} for rent` : esc(u.name);
  const at = G.floorName(u.t, u.f), sub = [amenity || empty ? at : `${d.name}, ${at.toLowerCase()}`, amenity ? `Costs ${usd(d.upkeep)} a day` : empty ? 'Nobody lives here yet' : u.days ? `Moved in ${plural(u.days, 'day')} ago` : 'Moving in today'].join('<br>');
  const top = `<div class="grab"></div><header class="who">${roomPic(u.t, u.look, empty ? { forRent: true } : {}, fit(u.t, Math.min(86, d.slots * 32), 86))}<div><h2>${title}</h2><p>${sub}</p></div><button class="x" data-do="close" aria-label="Close">✕</button></header>`;
  if (sh.more) {
    const row = (label: string, note: string, act: string, off = false) => `<button class="wide" data-do="${act}"${off ? ' disabled' : ''}><b>${label}</b><small>${note}</small></button>`;
    return top + `<div class="list">${row('Move', `Costs ${usd(G.moveCost(u))}`, 'move')}${amenity ? '' : row('Renovate', u.ren ? 'Already renovated' : s.star < 3 ? 'Opens at 3 stars' : `${usd(G.renovateCost(u))}. Rent goes up 25%, happiness up 5`, 'renovate', u.ren || s.star < 3)}${row(sh.sure ? 'Tap again to demolish' : 'Demolish', `You get ${usd(G.refund(u))} back${u.ten ? '. The tenant leaves' : ''}`, 'demolish')}</div>${jobs(u.t)}${btn('Back', 'less', 'plain')}`;
  }
  if (amenity && d.cleans) return top + `<p class="note">Takes care of up to ${d.cleans} cleaning jobs every day. ${G.cleanJobs(s) ? `${G.cleanJobs(s)} are left for cleaners.` : 'Nothing is left for cleaners to do.'}</p>${btn('More', 'more', 'plain')}`;
  if (amenity && (d.fixes || d.boost)) { const up = d.boost ? s.units.filter((v) => UNITS[v.t].family === d.boost!.family && G.apart(v, u) <= d.range!) : []; return top + `<p class="note">${d.fixes ? `Takes care of up to ${d.fixes} repair jobs every day. ${G.repairJobs(s) ? `${G.repairJobs(s)} are left for technicians.` : 'Nothing is left for technicians to do.'}` : `${up.length ? plural(up.length, d.boost!.family) : `No ${d.boost!.family}s`} within ${d.range} floors ${up.length === 1 ? 'pays' : 'pay'} ${Math.round(d.boost!.share * 100)}% more.`}</p>${btn('More', 'more', 'plain')}`; }
  if (amenity) { const near = s.units.filter((v) => WANTS[v.t]?.some((w) => w.types?.includes(u.t) && G.apart(v, u) <= w.range!)); return top + `<p class="note">${near.length ? `${plural(near.length, 'unit')} within ${d.range} floors enjoy${near.length === 1 ? 's' : ''} this.` : `Nobody within ${d.range} floors needs this. Try moving it.`}</p><p class="note">${d.blurb}</p>${btn('More', 'more', 'plain')}`; }
  const rs = reasons(s, u), low = rs.reduce((a, b) => (b.value < a.value ? b : a));
  const cap = Math.min(u.parts.access, u.parts.quiet, u.parts.care) + 45 <= u.S + 0.5 && u.S < 99;
  const now = G.outcome(s, u), next = G.outcome(s, u, sh.rent), same = Math.abs(sh.rent - u.rent) < 0.01, locked = u.ten && s.day < u.lock;
  const count = s.units.filter((v) => v.t === u.t).length, pct = Math.round(sh.rent * 100);
  return top + `<div class="happy">${face(u.H, 34)}<div><span class="row"><b>Happiness</b><b>${Math.round(u.H)} of 100</b></span>${bar(u.H, tone(u.H), [60, 70])}<span class="ticks"><i style="left:60%">Stays at 60</i><i style="left:70%">Regular at 70</i></span></div></div>
<div class="parts">${rs.map((r) => `<button class="part${r === low && r.value < 95 ? ' low' : ''}" data-do="fix:${r.fix}"><b>${r.name}</b><span><small>${r.why}</small>${bar(r.value, tone(r.value))}</span><em>${Math.round(r.value)}</em><i>›</i></button>`).join('')}</div>
${cap ? `<p class="note small">Held back by ${{ access: 'access', quiet: 'noise', care: 'care' }[low.key as 'access'] ?? 'the lowest score'}. Fix that first.</p>` : ''}
<div class="rentrow"><b>Rent</b>${count > 1 ? `<span class="seg"><button class="${sh.all ? '' : 'on'}" data-do="scope:0">This unit</button><button class="${sh.all ? 'on' : ''}" data-do="scope:1">All ${count}</button></span>` : ''}<small>Market rent ${usd(G.market(s, u))}</small></div>
<div class="stepper">${btn('−', 'rent:-1', 'step', sh.rent <= 0.71)}<div><strong>${usd(G.rentOf(s, u, sh.rent))}</strong><span>${pct}%<br><small>of market</small></span></div>${btn('+', 'rent:1', 'step', sh.rent >= 1.49)}</div>
<div class="scale" aria-hidden="true">${Array.from({ length: 9 }, (_, i) => { const r = 0.7 + i * 0.1, o = G.happyAt(u.S, r); return `<i class="${tone(o)}${Math.abs(r - sh.rent) < 0.02 ? ' at' : ''}"></i>`; }).join('')}</div>
<div class="nownew"><div><b>Now</b><b>${usd(G.rentOf(s, u))} · ${Math.round(now.H)} happy</b><p>${now.text}</p></div><div class="new ${next.tone}"><b>New</b><b>${usd(G.rentOf(s, u, sh.rent))} · ${Math.round(next.H)} happy</b><p>${same ? 'No change' : next.text}</p></div></div>
<div class="foot">${btn('More', 'more', 'plain')}${btn(locked && !sh.all ? `Fixed for ${G.days(u.lock - s.day)}` : same && !sh.all ? 'Choose a new rent' : sh.all ? `Set all ${count} to ${pct}%` : `Set rent to ${usd(G.rentOf(s, u, sh.rent))}`, 'setrent', 'main', (same && !sh.all) || (locked && !sh.all))}</div>`;
}

// ---------------------------------------------------------------- elevators
export function liftDraft(id: number, lo: number, hi: number) {
  const t = structuredClone(app.s); t.cash = 1e9;
  const h = t.shafts.find((q) => q.id === id)!; const r = G.setRange(t, h, lo, hi);
  return { r, full: G.fullness(h), happy: G.average(t), cost: G.extendCost(app.s.shafts.find((q) => q.id === id)!, hi) };
}
export const MAP = { w: 340, h: 250, x: (i: number) => 74 + i * 66 };
function liftSheet(sh: Extract<Sheet, { k: 'lift' }>): string {
  const s = app.s, i = s.shafts.findIndex((q) => q.id === sh.id), h = s.shafts[i]; if (!h) return '';
  const d = liftDraft(sh.id, sh.lo, sh.hi), p = Math.round(d.full * 100), F = s.floors, fh = MAP.h / F, y = (f: number) => MAP.h - (f + 1) * fh;
  const changed = sh.lo !== h.lo || sh.hi !== h.hi;
  let m = '';
  for (let f = 0; f < F; f++) {
    const served = f < 4 || s.shafts.some((q) => (q === h ? f >= sh.lo && f <= sh.hi : f >= q.lo && f <= q.hi));
    m += `<rect x="34" y="${y(f) + 0.5}" width="300" height="${fh - 1}" fill="${served ? '#4A3565' : '#8E2F3E'}"/>`;
    if (f === 0 || (f + 1) % (F > 12 ? 5 : F > 6 ? 2 : 1) === 0) m += `<text x="28" y="${y(f) + fh / 2 + 4.5}" text-anchor="end" fill="#FFF8EC" font-size="13" font-weight="700">${f + 1}</text>`;
  }
  s.shafts.forEach((q, k) => {
    const me = q === h, lo = me ? sh.lo : q.lo, hi = me ? sh.hi : q.hi, x = MAP.x(k), full = me ? d.full : G.fullness(q);
    m += `<rect x="${x - 13}" y="${y(Math.max(q.built, hi))}" width="26" height="${(Math.max(q.built, hi) + 1) * fh}" fill="#8A3A33"/><rect x="${x - 13}" y="${y(hi)}" width="26" height="${(hi - lo + 1) * fh}" rx="3" fill="${me ? '#FFC23C' : '#CDBFD2'}"/><rect x="${x - 13}" y="${y(0)}" width="26" height="${fh}" fill="${me ? '#FFC23C' : '#CDBFD2'}"/>`;
    m += `<rect x="${x - 24}" y="0" width="48" height="${MAP.h}" fill="transparent" data-do="openlift:${q.id}"/>`;
    if (me) for (const [n, f] of [['hi', hi], ['lo', lo]] as const) m += `<g data-handle="${n}" style="cursor:ns-resize"><circle cx="${x}" cy="${y(f) + fh / 2}" r="24" fill="transparent"/><circle cx="${x + (n === 'hi' ? 22 : -22)}" cy="${y(f) + fh / 2}" r="13" fill="#FFF8EC" stroke="#2D1B3F" stroke-width="2"/><text x="${x + (n === 'hi' ? 22 : -22)}" y="${y(f) + fh / 2 + 4.6}" text-anchor="middle" font-size="13" font-weight="700" fill="#2D1B3F" pointer-events="none">${f + 1}</text></g>`;
    else m += `<text x="${x}" y="${y(hi) + 14}" text-anchor="middle" font-size="12" font-weight="700" fill="${full > 1 ? '#C8322B' : '#2D1B3F'}" pointer-events="none">${Math.round(full * 100)}%</text>`;
  });
  const step = (k: 'lo' | 'hi', v: number, label: string) => `<div class="stepcol"><small>${label}</small><div>${btn('−', `range:${k}:-1`, 'step')}<strong>${v + 1}</strong>${btn('+', `range:${k}:1`, 'step')}</div></div>`;
  const note = p > 100 ? (h.level < 3 ? 'People wait at rush hour. Upgrade it, or serve fewer floors.' : 'People wait at rush hour. This is the top level, so serve fewer floors or add an elevator.') : p > 70 ? 'Busy, with short waits.' : 'Plenty of room.';
  const was = Math.round(G.average(s)), will = Math.round(d.happy);
  return `<div class="grab"></div>${head(`Elevator ${i + 1}`, `${LEVEL_NAME[h.level]}. ${usd(40 * h.level)} a day`)}
<svg class="map" viewBox="0 0 ${MAP.w} ${MAP.h}" role="img" aria-label="Map of the floors each elevator serves">${m}</svg>
<div class="load"><span class="row"><b>${note}</b><b class="${p > 100 ? 'poor' : ''}">${p}% full</b></span>${bar(Math.min(100, p / 1.3), p > 100 ? 'bad' : p > 70 ? 'ok' : 'good', [77])}</div>
<div class="steps">${step('lo', sh.lo, 'Lowest floor')}${step('hi', sh.hi, 'Highest floor')}</div>
<p class="note small">It always stops at floor 1.${changed ? ` Happiness would go from ${was} to ${will}.` : ''}</p>
<div class="foot">${changed ? btn(d.cost ? `Serve floors ${sh.lo + 1} to ${sh.hi + 1} for ${usd(d.cost)}` : `Serve floors ${sh.lo + 1} to ${sh.hi + 1}`, 'setrange') : (h.level < 3 ? btn(`Upgrade to ${LEVEL_NAME[h.level + 1]} for ${usd(LEVEL_COST[h.level + 1])}`, 'uplift', 'main', s.cash < LEVEL_COST[h.level + 1]) : '') + btn(sh.sure ? 'Tap again' : 'Remove', 'droplift', 'plain')}</div>`;
}

// ---------------------------------------------------------------- staff
function staffSheet(): string {
  const s = app.s, need = G.loads(s), n = Object.values(s.staff).reduce((a, b) => a + b, 0), wages = G.money(s).wages;
  const by = { cleaner: G.cleanJobs(s), tech: G.repairJobs(s) };
  const row = (r: Role) => {
    const d = ROLES[r], have = s.staff[r], open = s.star >= d.star;
    const w = r === 'cleaner' ? 'cleaner' : r === 'tech' ? 'tech' : null;
    const load = w ? need[w] / Math.max(have, 0.001) : r === 'desk' || r === 'guard' ? G.people(s) / (d.covers * Math.max(have, 0.001)) : 0;
    const label = load > 1 ? (have ? 'Too much work' : 'Nobody hired') : load > 0.85 ? 'Flat out' : load > 0.5 ? 'Coping' : 'Relaxed', t = load > 1 ? 'bad' : load > 0.85 ? 'ok' : 'good';
    const does = r === 'cleaner' ? `${by.cleaner} of ${have * d.covers} cleaning jobs${by.cleaner ? `, mostly from ${G.mostWork(s, 'clean')}` : ''}` : r === 'tech' ? `${by.tech} of ${have * d.covers} repair jobs${by.tech ? `, mostly from ${G.mostWork(s, 'fix')}` : ''}` : r === 'op' && have ? `${have} of ${plural(s.shafts.length, 'elevator')} ${have === 1 ? 'carries' : 'carry'} 30% more` : r === 'promo' && have ? `Shops pay ${have * 5}% more, and have ${Math.round(G.customers(s).pool)} of ${G.customers(s).need} customers` : d.does;
    return `<div class="crew"><span class="face">${art('p' + r, () => A.walker(r), 54, 58)}</span><div><b>${d.name}</b><small>${does}</small>${open && (w || r === 'desk' || r === 'guard') ? `${bar(load * 100, t)}<small class="${t}">${label}</small>` : ''}<small>${usd(d.wage)} a day</small></div>${open ? `<div class="hire">${btn('−', `hire:${r}:-1`, 'step', !have)}<strong>${have}</strong>${btn('+', `hire:${r}:1`, 'step gold', (r === 'mgr' && have > 0) || (r === 'op' && have >= s.shafts.length) || (r === 'promo' && have >= MAX_PROMOTERS))}</div>` : `<span class="opens">Opens at<br>${starsLock(d.star)}</span>`}</div>`;
  };
  const short = (['cleaner', 'tech'] as const).filter((r) => s.staff[r] < need[r]);
  const msg = short.length ? (s.units.length < 9 && !n ? 'You are tidying up by hand. That works while the building is small: tap a mess or a leak when you see one.' : `Your building needs ${short.map((r) => `${Math.ceil(need[r])} ${ROLES[r].name.toLowerCase()}${Math.ceil(need[r]) > 1 ? 's' : ''}`).join(' and ')}. You can tap messes to help.`) : '';
  return `<div class="grab"></div>${head('Your crew', n ? `${plural(n, 'worker')} cost${n === 1 ? 's' : ''} ${usd(wages)} a day` : 'Nobody hired yet')}${msg ? `<p class="alert">${icon('broom', 24, A.C.bad)}<span>${msg}</span></p>` : ''}
<div class="twobars"><span>Clean ${Math.round(s.clean)}${bar(s.clean, tone(s.clean))}</span><span>Repair ${Math.round(s.repair)}${bar(s.repair, tone(s.repair))}</span></div>${(Object.keys(ROLES) as Role[]).map(row).join('')}
${s.staff.mgr ? `<button class="wide" data-do="auto"><b>Manager sets rents: ${s.autoRent ? 'On' : 'Off'}</b><small>Keeps every tenant at 71 or happier, and adjusts every 3 days</small></button>` : ''}`;
}

// ---------------------------------------------------------------- money
function rentsSheet(sh: Extract<Sheet, { k: 'rents' }>): string {
  const s = app.s, m = G.money(s), auto = s.autoRent && s.staff.mgr > 0;
  const line = (a: string, v: number) => `<span class="row"><span>${a}</span><b>${signed(v)}</b></span>`;
  // The order is fixed when the screen opens, so rows never swap under a finger as days pass.
  const all = s.units.filter((u) => u.ten), order = (sh.order ??= [...all].sort((a, b) => a.H - b.H).slice(0, 5).map((u) => u.id));
  const list = order.map((id) => all.find((u) => u.id === id)).filter((u) => !!u);
  const kinds = UNIT_TYPES.map((t) => ({ t, us: s.units.filter((u) => u.t === t) })).filter((k) => UNITS[k.t].rent && k.us.length).sort((a, b) => b.us.length - a.us.length);
  const shown = sh.types || kinds.length <= 6 ? kinds : kinds.slice(0, 5);
  const kind = ({ t, us }: (typeof kinds)[number]) => {
    const h = us.reduce((n, u) => n + u.H, 0) / us.length, avg = Math.round((us.reduce((n, u) => n + u.rent, 0) / us.length) * 100), at = (v: number) => us.every((u) => Math.abs(u.rent - v) < 0.01);
    const own = Object.values(RENT_LEVELS).some(at) ? '' : `, rent ${avg}%`;
    return `<div class="kind">${face(h, 24)}<div><b>${UNITS[t].name}</b><small>${us.length} × ${Math.round(h)} happy${own}</small></div>${auto ? `<strong>${avg}%</strong>` : `<span class="seg">${Object.entries(RENT_LEVELS).map(([n, v]) => `<button class="${at(v) ? 'on' : ''}" aria-pressed="${at(v)}" data-do="level:${t}:${v}">${n}</button>`).join('')}</span>`}</div>`;
  };
  return `<div class="grab"></div>${head('Rents')}
<button class="wide" data-do="ledger" aria-expanded="${!!sh.ledger}"><span class="row total"><b>Profit each day</b><b class="${m.net < 0 ? 'poor' : 'gain'}">${signed(m.net)}</b></span><small>${sh.ledger ? 'Hide details' : 'Show details'}</small></button>
${sh.ledger ? `<div class="ledger">${line('Rent', m.income)}${line('Wages', -m.wages)}${line('Running the units', -m.units)}${m.lifts ? line('Elevators', -m.lifts) : ''}${line('The building', -m.building)}${m.loan ? line(`Bank loan (${usd(s.loan)} left)`, -m.loan) : ''}</div>` : ''}
${list.length ? `<h3>Least happy</h3><div class="rows">${list.map((u) => `<button data-do="unit:${u.id}">${face(u.H, 24)}<span><b>${esc(u.name)}</b><small>${G.floorName(u.t, u.f)}. ${G.outcome(s, u).text}</small></span><b>${Math.round(u.H)}</b></button>`).join('')}</div>` : ''}
<h3>Rent by type</h3>${auto ? '<p class="note">Your manager sets these. You can turn that off under Staff.</p>' : ''}${shown.map(kind).join('')}${shown.length < kinds.length ? btn(`Show all ${kinds.length} types`, 'alltypes', 'plain') : ''}`;
}

// ---------------------------------------------------------------- goals and settings
export interface Step { text: string; label?: string; act?: string }
/** The biggest thing making tenants unhappy, with a button that goes to the cure. */
export function problem(s: G.State): Step | null {
  const p = G.trouble(s); if (!p) return null;
  const one = p.n === 1, who = plural(p.n, p.who), be = one ? 'is' : 'are';
  switch (p.k) {
    case 'want': return { text: `${who} ${one ? 'wants' : 'want'} ${p.label}.`, label: `Build a ${UNITS[p.t].name}`, act: `go:${UNITS[p.t].family}:${p.t}` };
    case 'roof': return { text: `${who} ${one ? 'wants' : 'want'} a roof garden.`, label: 'Build the Roof Garden', act: 'go:amenity:roof' };
    case 'rent': return { text: `${who} ${be} unhappy with the rent.`, label: 'Lower some rents', act: 'rents' };
    case 'quiet': return { text: `${who} ${be} bothered by noise.`, label: 'Show me where', act: 'view:quiet' };
    case 'care': return { text: `${who} ${be} unhappy with cleaning and repairs.`, label: 'See the crew', act: 'staff' };
    case 'customers': return { text: `${who} ${one ? 'needs' : 'need'} more customers.`, label: s.star >= 2 && s.staff.promo < MAX_PROMOTERS ? 'Hire a promoter' : 'Build more homes', act: s.star >= 2 && s.staff.promo < MAX_PROMOTERS ? 'staff' : 'go:home' };
    case 'access': return s.shafts.length ? { text: `${who} ${one ? 'has' : 'have'} trouble getting up and down.`, label: 'See the elevator', act: `openlift:${[...s.shafts].sort((a, b) => G.fullness(b) - G.fullness(a))[0].id}` } : { text: `${who} ${one ? 'needs' : 'need'} an elevator.`, label: 'Build an elevator', act: 'go:lift:lift' };
  }
}
/** The next thing to do for a star. Only ever suggests what can be done now. */
export function nextStep(s: G.State): Step {
  const g = GOALS[s.star + 1], floor: Step = { text: `Add floor ${s.floors + 1}.`, label: 'Add a floor', act: 'go:lift:floor' }, wide: Step = { text: `Widen the building to ${NEXT_WIDTH[s.w]}.`, label: 'Widen', act: 'go:lift:widen' };
  if (!g) { const k = (Object.keys(LANDMARKS) as Landmark[]).find((q) => !s.marks.includes(q)); return k && s.floors >= LANDMARK_FLOORS ? { text: `Put a ${LANDMARKS[k].name} on the roof.`, label: `See the ${LANDMARKS[k].name}`, act: `go:lift:${k}` } : { text: '' }; }
  if (s.floors >= 4 && !s.shafts.length) return { text: 'Add an elevator. Stairs only reach floor 4.', label: 'Build an elevator', act: 'go:lift:lift' };
  if (s.floors < g.floors) return { ...floor, text: `Add ${plural(g.floors - s.floors, 'floor')}.` };
  for (const t of g.types) if (!s.units.some((u) => u.t === t)) return { text: `Build a ${UNITS[t].name}.`, label: `Build a ${UNITS[t].name}`, act: `go:amenity:${t}` };
  if (g.width && s.w < g.width) return wide;
  if (g.roof && !s.roof) return { text: 'Build the Roof Garden.', label: 'Build the Roof Garden', act: 'go:amenity:roof' };
  const p = G.people(s), empty = s.units.filter((u) => !u.ten && UNITS[u.t].rent).length;
  if (p < g.people) {
    const more = `${plural(g.people - p, 'more person', 'more people')} needed.`;
    if (empty > 1) return { text: `${more} Fill your ${empty} empty units: lower rents attract people faster.`, label: 'Set rents', act: 'rents' };
    const t = UNIT_TYPES.filter((q) => UNITS[q].star <= s.star && UNITS[q].people).sort((a, b) => UNITS[b].people - UNITS[a].people).find((q) => G.spots(s, q).length);
    if (t && UNITS[t].people > 1) return { text: `${more} A ${UNITS[t].name} brings ${UNITS[t].people}.`, label: `Build a ${UNITS[t].name}`, act: `go:${UNITS[t].family}:${t}` };
    if (!G.nextFloor(s).locked) return { ...floor, text: `${more} Your tower is full, so add a floor.` };
    if (s.w < 14 && s.star >= WIDEN_STAR[s.w]) return { ...wide, text: `${more} Your tower is full, so widen it.` };
    return { text: `${more} Your tower is full. Demolish a few small units and build bigger ones there.` };
  }
  if (G.average(s) < g.happy) return { text: `Raise happiness by ${Math.ceil(g.happy - G.average(s))}. Start with the least happy.`, label: 'See the least happy', act: 'rents' };
  return { text: `Hold everything for ${G.days(3 - s.hold)}.` };
}
export const advise = (s: G.State) => (problem(s) ?? nextStep(s)).text;
export function goalBlock(s: G.State): string { return G.goalLines(s).map((l) => `<div class="goal"><span class="row"><b>${l.label}</b><span class="${l.done ? 'good' : ''}">${l.done ? '✓ ' : ''}${l.need ? `${l.now} of ${l.need}` : l.now}</span></span>${bar(l.share * 100, l.done ? 'good' : 'ok')}</div>`).join(''); }
function goalsSheet(): string {
  const s = app.s, g = GOALS[s.star + 1], bad = problem(s), step = nextStep(s), name = s.star === 5 ? 'The Skyline Crown' : `${s.star + 1} stars`;
  return `<div class="grab"></div>${head(g ? `Next: ${name}` : 'The Skyline Crown is yours', `${esc(s.name)}, day ${s.day}`)}<div class="stars">${[1, 2, 3, 4, 5].map((n) => star(n <= s.star, 30)).join('')}</div>
${bad ? `<div class="alert">${face(20, 30)}<span><b>${bad.text}</b></span></div>${btn(bad.label!, bad.act!)}` : ''}
${g ? `${goalBlock(s)}${step.act && step.act === bad?.act ? '' : `<div class="tip"><p><b>Next step:</b> ${step.text}</p>${step.act ? btn(step.label!, step.act, 'small') : ''}</div>`}<p class="note">Hold all of these for 3 days${s.hold ? ` (${s.hold} done)` : ''}.${g.bonus ? ` You get ${usd(g.bonus)} and open` : ' You earn'} ${g.unlocks}.</p>` : `<p class="note">You did it on day ${s.starDays[6]}. ${step.act ? '' : 'Keep building, or start a new tower in Settings.'}</p>${step.act ? `<div class="tip"><p><b>Landmarks: ${s.marks.length} of ${Object.keys(LANDMARKS).length}.</b> ${step.text}</p>${btn(step.label!, step.act, 'small')}</div>` : ''}`}
<div class="foot">${btn('Share my tower', 'postcard', bad ? 'plain' : 'main')}</div><div class="foot">${btn('Invite a friend', 'invite', 'plain')}${btn('Settings', 'settings', 'plain')}</div>`;
}
function settingsSheet(): string {
  const t = (k: string, label: string, on: boolean, note = '') => `<button class="wide" role="switch" aria-checked="${on}" data-do="pref:${k}"><b>${label}</b><small>${note}</small><i class="switch${on ? ' on' : ''}"></i></button>`;
  return `<div class="grab"></div>${head('Settings')}<label class="field"><b>Tower name</b><input id="towername" maxlength="24" value="${esc(app.s.name)}" autocomplete="off"></label>${t('sound', 'Sound', prefs.sound)}${t('calm', 'Less movement', prefs.calm, 'Stills people, cars and flashes')}${t('large', 'Larger text', prefs.large)}
${installed() ? '' : `<button class="wide" data-do="install"><b>Install on this phone</b><small>${canInstall() ? 'One tap' : 'Shows you how'}. Plays without internet</small></button>`}
<button class="wide" data-do="backup"><b>Backup</b><small>Copy your tower, or bring one back</small></button><button class="wide" data-do="tips"><b>Show the tips again</b></button><button class="wide" data-do="asknew"><b>Start a new tower</b><small>Replaces this one</small></button>`;
}
function backupSheet(): string {
  return `<div class="grab"></div>${head('Backup', 'Your tower is saved only on this phone')}<p class="note">Keep this text somewhere safe, such as a note or an email to yourself.</p><textarea id="code" readonly rows="3" aria-label="Your backup">${exportCode(app.s)}</textarea>${btn('Copy backup', 'copycode')}<h3>Bring a tower back</h3><textarea id="incode" rows="3" placeholder="Paste a backup here" aria-label="Paste a backup"></textarea>${btn('Replace my tower with this', 'importcode', 'plain')}`;
}
export function sheetHTML(): string {
  const sh = app.sheet; if (!sh) return '';
  switch (sh.k) {
    case 'build': return buildSheet(sh); case 'unit': return unitSheet(sh); case 'lift': return liftSheet(sh); case 'staff': return staffSheet();
    case 'rents': return rentsSheet(sh); case 'goals': return goalsSheet(); case 'settings': return settingsSheet(); case 'backup': return backupSheet();
    case 'move': { const u = app.s.units.find((q) => q.id === sh.id)!; return `<div class="grab"></div>${head(`Move ${UNITS[u.t].family === 'amenity' ? 'the ' + UNITS[u.t].name : esc(u.name)}`)}${advice(u.t)}`; }
  }
}

