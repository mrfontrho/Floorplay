/** The running game: state, clock, saving, and every action a button can take. */
import { DAY_SECONDS, LANDMARKS, UNITS, type UnitType } from './game/data';
import * as G from './game/engine';
import { load, loadPrefs, prefs, store } from './save';
import * as sound from './sound';
import { TowerView, type Placing, type Scene, type ViewMode } from './view/tower';
import { setOnReady } from './view/bitmaps';

export type Sheet =
  | { k: 'build'; tab: Tab; pick: string | null } | { k: 'unit'; id: number; rent: number; was: number; all: boolean; more: boolean; sure: boolean }
  | { k: 'move'; id: number } | { k: 'lift'; id: number; lo: number; hi: number; sure: boolean }
  | { k: 'staff' } | { k: 'rents'; order?: number[]; ledger?: boolean; types?: boolean } | { k: 'goals' } | { k: 'settings' } | { k: 'backup' };
export type Tab = 'home' | 'office' | 'shop' | 'amenity' | 'lift';
export type Card =
  | { k: 'welcome' } | { k: 'away'; amount: number; minutes: number; days: number; rate: number; capped: boolean } | { k: 'rescue'; amount: number }
  | { k: 'star'; star: number; bonus: number } | { k: 'event' } | { k: 'critic'; ok: boolean; amount: number; name: string }
  | { k: 'install' } | { k: 'postcard' } | { k: 'newgame' } | { k: 'problem' };
export interface Toast { text: string; act?: { label: string; run: () => void }; tone?: 'good' | 'bad'; until: number }

class App {
  s!: G.State;
  view!: TowerView;
  speed = 1;
  sheet: Sheet | null = null;
  cards: Card[] = [];
  mode: ViewMode = 'none';
  placing: Placing | null = null;
  shaftAt: number | null = null;
  toast: Toast | null = null;
  born = new Map<string, number>();
  jobs: { kind: 'clean' | 'repair'; f: number; x: number }[] = [];
  /** Set by the screens module. */
  paint: () => void = () => {};
  frameUI: () => void = () => {};
  hint: Scene['hint'] = null;
  private last = 0; private savedAt = 0; private dirty = true; private lastDraw = 0; private storageOk = true;
  readonly calmOS = matchMedia('(prefers-reduced-motion: reduce)');

  start(canvas: HTMLCanvasElement) {
    loadPrefs();
    const { state, problem } = load();
    this.s = state ?? G.newGame((Math.random() * 2 ** 31) | 0);
    this.view = new TowerView(canvas);
    this.view.resize();
    this.view.cam.slots = this.s.w; this.view.cam.floors = this.s.floors;
    this.view.cam.home(true);
    if (problem) this.cards.push({ k: 'problem' });
    if (!state) this.cards.push({ k: 'welcome' }); else this.comeBack();
    setOnReady(() => { this.dirty = true; });
    this.makeJobs();
    addEventListener('resize', () => { this.view.resize(); this.view.cam.home(true); this.redraw(); });
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) { this.save(); sound.sleep(); } else { this.last = 0; this.comeBack(); this.paint(); }
    });
    addEventListener('pagehide', () => this.save());
    requestAnimationFrame(this.loop);
  }
  now = () => performance.now() / 1000;
  get calm() { return prefs.calm || this.calmOS.matches; }
  /** Cards, Goals and Settings hold the clock. Every menu for running the building lets it run. */
  get held() { const k = this.sheet?.k; return this.cards.length > 0 || k === 'goals' || k === 'settings' || k === 'backup'; }
  get paused() { return this.speed === 0 || this.held; }
  /** True while the clock, not the player, is changing things. */
  ticking = false;
  redraw() { this.dirty = true; }
  scene(): Scene {
    const sh = this.sheet;
    return { s: this.s, mode: this.mode, selected: sh?.k === 'unit' || sh?.k === 'move' ? sh.id : null, placing: this.placing, shaftAt: this.shaftAt, dim: !!sh && sh.k !== 'goals', born: this.born, now: this.now(), calm: this.calm, jobs: this.jobs, hint: this.hint };
  }

  private loop = (ms: number) => {
    requestAnimationFrame(this.loop);
    const now = ms / 1000, dt = this.last ? Math.min(0.1, now - this.last) : 0;
    this.last = now;
    this.view.cam.step(dt, this.dragging, !!this.placing || !!this.sheet);
    if (!this.paused) { this.ticking = true; this.advance((dt * this.speed) / DAY_SECONDS); this.ticking = false; }
    // Full speed while something moves under a finger, half speed otherwise, to save battery.
    const quick = this.dragging || this.view.busy || this.born.size > 0;
    if (this.dirty || quick || now - this.lastDraw > (this.calm ? 0.25 : 0.03)) {
      this.view.draw(this.scene(), Math.min(0.1, now - this.lastDraw)); this.lastDraw = now; this.dirty = false; this.frameUI();
    }
    if (now - this.savedAt > 8) this.save(now);
  };
  dragging = false;
  save(now = this.now()) {
    this.savedAt = now;
    const ok = store(this.s);
    if (!ok && this.storageOk) this.say('This browser is not saving your tower. Private mode may be on.', 'bad');
    this.storageOk = ok;
  }

  private advance(d: number) {
    const s = this.s;
    for (let guard = 0; d > 0 && guard < 9; guard++) {
      const edge = (Math.floor(s.t * 4 + 1e-6) + 1) / 4, step = Math.min(d, edge - s.t);
      s.t += step; d -= step;
      if (s.t < edge - 1e-6) break;
      this.tell(G.quarter(s)); this.judge(); this.follow();
      if (edge >= 1) { s.t = 0; this.tell(G.endDay(s)); this.follow(); this.makeJobs(); if (this.cards.length) { this.paint(); return; } }
      this.paint();
    }
  }
  /** The day unhappy tenants were last mentioned. */
  private warned = -9; private left: G.Unit[] = [];
  private tell(news: G.News[]) {
    // One message for everybody, however many are unhappy, and not every day.
    const out = news.flatMap((n) => (n.k === 'out' ? [n.unit] : [])), warn = news.flatMap((n) => (n.k === 'warn' ? [n.unit] : []));
    if (this.warned > this.s.day) { this.warned = -9; this.left = []; }
    this.left.push(...out);
    if ((this.left.length || warn.length) && this.s.day - this.warned >= 3) {
      const gone = this.left, us = gone.length ? gone : this.s.units.filter((u) => G.leaving(u)), one = us.length === 1 ? us[0] : null; this.warned = this.s.day; this.left = [];
      if (us.length) this.say(gone.length ? (one ? `${one.name} moved out of floor ${one.f + 1}.` : `${us.length} tenants moved out.`) : one ? `${one.name} is unhappy and may leave.` : `${us.length} tenants are unhappy and may leave.`, 'bad', { label: 'See why', run: () => (one ? this.openUnit(one.id) : this.open({ k: 'goals' })) });
    }
    if (out.length) sound.play('out');
    for (const n of news) {
      const at = (u: G.Unit) => u.x + UNITS[u.t].slots / 2;
      if (n.k === 'rent') { n.floors.slice(0, 40).forEach((f, i) => this.view.pop(`+$${Math.round(f.amount).toLocaleString('en-US')}`, f.f, this.s.w - 1.2, true, i * 0.05)); sound.play('coin'); }
      if (n.k === 'in') { this.view.pop('Moved in', n.unit.f, at(n.unit)); sound.play('movein'); }
      if (n.k === 'regular') this.view.pop('Regular', n.unit.f, at(n.unit));
      if (n.k === 'broken') { const h = n.shaft; this.say('An elevator broke down for a day. Your repairs are behind.', 'bad', { label: 'Show me', run: () => this.openLift(h) }); }
      if (n.k === 'star') { this.cards.push({ k: 'star', star: n.star, bonus: n.bonus }); sound.play('star'); }
      if (n.k === 'rescue') this.cards.push({ k: 'rescue', amount: n.amount });
      if (n.k === 'critic') this.cards.push({ k: 'critic', ok: n.ok, amount: n.amount, name: n.unit?.name ?? 'the unit' });
      if (n.k === 'gift') this.say(`Your neighbor sold out. You get $${n.amount.toLocaleString('en-US')}.`, 'good');
      if (n.k === 'event') sound.play('ding'); // a visitor now waits at the door
    }
    this.save();
  }
  private comeBack() {
    const s = this.s; if (!s.seen) return;
    const minutes = (Date.now() - s.seen) / 60000, a = G.away(s, minutes);
    s.seen = Date.now();
    if (minutes < 5 || a.amount <= 0) return;
    // Paid now, so closing the app before pressing Collect loses nothing.
    s.cash += a.amount; this.save();
    if (minutes >= 20) this.cards.push({ k: 'away', ...a }); else this.say(`Your tower earned $${a.amount.toLocaleString('en-US')} while you were out.`, 'good');
  }
  /** Up to three things on the floors that the player can tidy or fix by hand. */
  makeJobs() {
    const s = this.s; this.jobs = [];
    for (const kind of ['clean', 'repair'] as const) {
      if (!G.needsHand(s, kind)) continue;
      let f = (s.day * 7 + (kind === 'clean' ? 0 : 3)) % s.floors; const x = ((s.day * 5 + (kind === 'clean' ? 1 : 4)) % (s.w - 1)) + 0.8;
      f = s.units.find((u) => G.covers(u.t, u, f, Math.floor(x)))?.f ?? f; // on the ground, not halfway up a tall building
      this.jobs.push({ kind, f, x });
    }
  }

  // ---------------------------------------------------------------- messages
  say(text: string, tone?: 'good' | 'bad', act?: Toast['act'], seconds = 5) { this.toast = { text, tone, act, until: this.now() + seconds }; this.paint(); }
  /** Run an action. On success save, show an Undo for five seconds and repaint; on failure say why. */
  act(run: () => G.Result, o: { done?: string; undo?: boolean; sfx?: Parameters<typeof sound.play>[0]; keep?: boolean } = {}): boolean {
    const before = o.undo ? JSON.stringify(this.s) : '';
    const r = run();
    if (!r.ok) { sound.play('no'); this.say(r.why, 'bad'); return false; }
    if (o.sfx) sound.play(o.sfx);
    if (o.done) this.say(o.done, 'good', o.undo ? { label: 'Undo', run: () => { const again = this.sheet?.k === 'build'; this.s = JSON.parse(before); this.closeAll(); this.makeJobs(); if (again) this.resumeBuild(); this.say('Undone.'); this.save(); } } : undefined);
    this.save(); this.redraw(); this.paint();
    return true;
  }

  // ---------------------------------------------------------------- opening and closing
  closeAll() { this.sheet = null; this.placing = null; this.shaftAt = null; this.mode = 'none'; this.view.cam.home(); this.keepFloor = null; this.redraw(); this.paint(); }
  /** Look at the roof, above an open menu. */
  toRoof() { this.keepFloor = this.s.floors - 1; this.view.cam.toFloor(this.s.floors + (this.s.marks.length ? 1 : 0), 0.24); }
  private keepFloor: number | null = null;
  close() {
    this.sheet = null; this.placing = null; this.shaftAt = null;
    const f = this.keepFloor, cam = this.view.cam; this.keepFloor = null;
    if (f !== null) { const z = cam.fitZoom(); cam.go({ z, x: cam.homeX(z), y: cam.clampY(cam.floorY(f, z, 0.5), z) }); } else cam.go({ y: cam.clampY(cam.y) });
    this.redraw(); this.paint();
  }
  open(sheet: Sheet) { sound.play('tap'); this.mode = 'none'; this.placing = null; this.shaftAt = null; this.sheet = sheet; this.redraw(); this.paint(); }
  openUnit(id: number) {
    const u = this.s.units.find((q) => q.id === id); if (!u) return;
    this.open({ k: 'unit', id, rent: u.rent, was: u.rent, all: false, more: false, sure: false });
    this.keepFloor = u.f; this.view.cam.toFloor(u.f, 0.24);
  }
  openLift(h: G.Shaft) { this.open({ k: 'lift', id: h.id, lo: h.lo, hi: h.hi, sure: false }); }
  /** Where the player last was in the Build menu: tab, chosen card, chosen space. */
  private lastBuild: { tab: Tab; pick: string | null; at: { f: number; x: number } | null } | null = null;
  noteBuild() {
    if (this.sheet?.k !== 'build') return;
    const at = this.placing?.at ?? (this.shaftAt !== null ? { f: 0, x: this.shaftAt } : null);
    this.lastBuild = { tab: this.sheet.tab, pick: this.sheet.pick, at: at && { f: at.f, x: at.x } };
  }
  /** Open Build where it was left. */
  resumeBuild() {
    const l = this.lastBuild; if (!l) { this.openBuild('home'); return; }
    const gone = (l.pick === 'widen' && this.s.w >= 14) || (l.pick === 'lift' && this.s.shafts.length >= 4);
    this.openBuild(l.tab, gone ? null : l.pick, l.at ?? undefined);
    if (l.pick === 'lift' && !gone && l.at && this.shaftColumns().includes(l.at.x)) { this.shaftAt = l.at.x; this.redraw(); this.paint(); }
  }
  /** The player tapped an empty space: offer what they last chose if it fits there, or a sensible first choice. */
  buildAt(hit: { f: number; x: number }) {
    const last = this.lastBuild?.pick, first: UnitType = this.s.star > 1 ? 'family' : hit.f === 0 ? 'shop' : 'office';
    const fits = !!last && last in UNITS && G.spots(this.s, last as UnitType).some((p) => G.covers(last as UnitType, p, hit.f, hit.x));
    const t = fits ? (last as UnitType) : first;
    this.openBuild(UNITS[t].family as Tab, t, hit);
  }
  openBuild(tab: Tab, pick: string | null = null, near?: { f: number; x: number }) {
    this.open({ k: 'build', tab, pick: null });
    if (pick) this.pick(pick, near);
  }
  /** Choose a card in the Build sheet and show it in the best space. */
  pick(what: string, near?: { f: number; x: number }) {
    if (this.sheet?.k !== 'build') return;
    this.sheet.pick = what; this.placing = null; this.shaftAt = null;
    if (what === 'lift') { const x = this.shaftColumns()[0]; this.shaftAt = x ?? null; if (x !== undefined) this.view.cam.go({ y: this.view.cam.clampY(this.view.cam.floorY(Math.min(2, this.s.floors - 1), this.view.cam.z, 0.24)) }); }
    else if (what in LANDMARKS) this.toRoof();
    else if (what in UNITS) {
      const t = what as UnitType, spots = G.spots(this.s, t).sort((a, b) => b.value - a.value);
      const at = (near && (spots.find((p) => p.f === near.f && G.covers(t, p, near.f, near.x)) ?? spots.find((p) => G.covers(t, p, near.f, near.x)))) || spots[0] || null;
      this.placing = { t, at: null, spots, good: true }; if (at) this.place(at);
    }
    this.redraw(); this.paint();
  }
  place(p: G.Spot) {
    const q = this.placing; if (!q) return;
    q.at = p; this.judge();
    this.keepFloor = p.f; this.view.cam.toFloor(p.f, 0.24); this.redraw();
  }
  /** Is the chosen space a good one? Asked again as time passes. */
  private judge() {
    const q = this.placing; if (!q?.at) return; const { f, x } = q.at;
    q.good = UNITS[q.t].family === 'amenity' ? !!UNITS[q.t].fixes || !!UNITS[q.t].cleans || G.pleases(this.s, q.t, f, q.moving).length + G.lifts(this.s, q.t, f, q.moving).length > 0 : G.ghost(this.s, q.t, f, x, q.moving).H >= 60;
  }
  /** An untouched rent draft follows the real rent, which a manager may change while the screen is open. */
  private follow() {
    const sh = this.sheet; if (sh?.k !== 'unit') return; const u = this.s.units.find((q) => q.id === sh.id);
    if (u && u.rent !== sh.was) { if (sh.rent === sh.was) sh.rent = u.rent; sh.was = u.rent; }
  }
  shaftColumns(): number[] {
    const s = this.s, cost = (x: number) => { const p = G.planShaft(s, x); return p.inWay.length * 10 + Math.abs(x - s.w / 2 + 0.5) + (G.inDoor(x) ? -4 : 0); };
    return Array.from({ length: s.w }, (_, x) => x).filter((x) => G.planShaft(s, x).ok).sort((a, b) => cost(a) - cost(b));
  }
  startMove(u: G.Unit) {
    const spots = G.spots(this.s, u.t, u).sort((a, b) => b.value - a.value);
    this.sheet = { k: 'move', id: u.id }; this.placing = { t: u.t, at: null, spots, moving: u, good: true };
    if (spots[0]) this.place(spots[0]); this.redraw(); this.paint();
  }
  confirmPlace() {
    const q = this.placing; if (!q?.at) return; const { f, x } = q.at, t = q.t, lesson = this.s.tut;
    if (q.moving) { const u = q.moving; if (this.act(() => G.move(this.s, u, f, x), { done: `Moved to ${G.floorName(t, f).toLowerCase()}.`, undo: true, sfx: 'build' })) this.close(); return; }
    if (this.act(() => G.build(this.s, t, f, x), { done: `${UNITS[t].name} built on ${G.floorName(t, f).toLowerCase()}.`, undo: true, sfx: 'build' })) { this.born.set(`u${this.s.units[this.s.units.length - 1].id}`, this.now()); if (lesson > 0 && lesson < 4) this.close(); else this.another(t, f); }
  }
  /** Ready to build the same thing again: on this floor if that is about as good, or in the best space left. Not in the first lessons: those need the tower in view. */
  private another(t: UnitType, f: number) {
    const spots = G.spots(this.s, t).sort((a, b) => b.value - a.value), here = spots.find((p) => p.f === f);
    this.pick(t, here && here.value >= spots[0].value - 10 ? here : undefined);
  }
  addFloor() {
    if (this.act(() => G.addFloor(this.s), { done: `Floor ${this.s.floors + 1} added.`, undo: true, sfx: 'floor' })) { this.born.set(`f${this.s.floors - 1}`, this.now()); this.view.cam.floors = this.s.floors; if (this.sheet?.k === 'build') { this.keepFloor = this.s.floors - 1; this.view.cam.toFloor(this.s.floors - 1, 0.24); return; } this.view.cam.go({ y: this.view.cam.clampY(this.view.cam.floorY(this.s.floors - 1, this.view.cam.z, 0.45)) }); }
  }
  widen() { if (this.act(() => G.widen(this.s), { done: `Your building is now ${this.s.w === 7 ? 9 : this.s.w === 9 ? 11 : 14} wide.`, undo: true, sfx: 'floor' })) { this.view.cam.slots = this.s.w; if (this.sheet) this.close(); this.view.cam.home(); } }
  doJob(k: 'clean' | 'repair', f: number, x: number) { G.lendHand(this.s, k); this.jobs = this.jobs.filter((j) => j.kind !== k); this.view.pop(k === 'clean' ? 'All clean' : 'Fixed', f, x); sound.play('clean'); this.s.asked.job = true; this.redraw(); this.paint(); }
  closeCardIfAny() { this.cards = this.cards.filter((c) => c.k === 'star' || c.k === 'rescue' || c.k === 'away'); }
  nextCard() { this.cards.shift(); this.redraw(); this.paint(); }
  restart() { const name = this.s.name; this.lastBuild = null; this.s = G.newGame((Math.random() * 2 ** 31) | 0, name); this.s.tut = 1; this.cards = []; this.makeJobs(); this.closeAll(); this.save(); }
  replace(s: G.State) { this.s = s; this.lastBuild = null; this.cards = []; this.makeJobs(); this.view.cam.slots = s.w; this.view.cam.floors = s.floors; this.closeAll(); this.save(); }
}
export const app = new App();

