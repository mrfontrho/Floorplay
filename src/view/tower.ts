/** Draws the whole scene. Reads the game state and never changes it. */
import * as A from '../art';
import { C, FLOOR, ROOM, SKY, SLOT, type Hour } from '../art';
import { UNITS, type UnitType } from '../game/data';
import * as G from '../game/engine';
import { bitmap, tick } from './bitmaps';
import { Camera } from './camera';

export type ViewMode = 'none' | 'happy' | 'access' | 'quiet' | 'care' | 'nearby' | 'rent';
export interface Placing { t: UnitType; at: G.Spot | null; spots: G.Spot[]; moving?: G.Unit; good: boolean }
export interface Scene {
  s: G.State; mode: ViewMode; selected: number | null; placing: Placing | null; shaftAt: number | null; dim: boolean;
  /** Floors just built (drop in) and units just built. */
  born: Map<string, number>;
  now: number; calm: boolean; jobs: Job[]; hint: { f: number; x: number; w: number; label: string } | null;
}
/** How far the tallest thing on the roof reaches past the usual roof line. */
export const aboveRoof = (s: G.State) => Math.max(0, ...s.marks.map((k) => A.LANDMARK_SIZE[k][1] - 80)) + (s.star >= 6 && s.marks.length ? 40 : 0);
export interface Job { kind: 'clean' | 'repair'; f: number; x: number }
interface Pop { text: string; x: number; y: number; at: number; good: boolean }
interface Walk { kind: A.Walker; look: number; x: number; f: number; dir: 1 | -1; until: number; speed: number }
interface Car { at: number; to: number; wait: number; riders: number }

const mixHex = (a: string, b: string, t: number) => { const p = (c: string, i: number) => parseInt(c.slice(i, i + 2), 16); return '#' + [1, 3, 5].map((i) => Math.round(p(a, i) + (p(b, i) - p(a, i)) * t).toString(16).padStart(2, '0')).join(''); };
const smooth = (a: number, b: number, x: number) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
/** The part of a day (0 to 1) as an hour on the clock. Daylight gets most of the minute. */
export const hourOf = (t: number) => (t < 0.64 ? 7 + (t / 0.64) * 11 : t < 0.74 ? 18 + ((t - 0.64) / 0.1) * 2 : t < 0.95 ? 20 + ((t - 0.74) / 0.21) * 9 : 5 + ((t - 0.95) / 0.05) * 2) % 24;
export const nightOf = (t: number) => smooth(0.66, 0.76, t) * (1 - smooth(0.94, 1, t));
export const duskOf = (t: number) => smooth(0.56, 0.67, t) * (1 - smooth(0.7, 0.8, t)) + smooth(0.92, 0.97, t) * (1 - smooth(0.97, 1, t));

export class TowerView {
  cam = new Camera();
  ctx: CanvasRenderingContext2D;
  dpr = 1;
  private pops: Pop[] = [];
  private people: Walk[] = [];
  private staff: Walk[] = [];
  private cars = new Map<number, Car>();
  private stars = Array.from({ length: 70 }, (_, i) => ({ x: ((i * 73 + 41) % 997) / 997, y: ((i * 191 + 7) % 991) / 991, r: 0.5 + ((i * 37) % 10) / 11 }));
  pinching = false;
  constructor(public canvas: HTMLCanvasElement) { this.ctx = canvas.getContext('2d', { alpha: false })!; }

  resize() {
    const w = this.canvas.clientWidth || innerWidth, h = this.canvas.clientHeight || innerHeight;
    this.dpr = Math.min(2.5, devicePixelRatio || 1);
    this.canvas.width = Math.round(w * this.dpr); this.canvas.height = Math.round(h * this.dpr);
    this.cam.w = w; this.cam.h = h;
  }
  pop(text: string, f: number, x: number, good = true, delay = 0) { this.pops.push({ text, x: x * SLOT, y: -(f + 0.55) * FLOOR, at: performance.now() / 1000 + delay, good }); }
  get busy() { return this.pops.length > 0 || this.cam.moving; }

  // ---------------------------------------------------------------- small helpers
  private img(key: string, svg: () => string, w: number, h: number, x: number, y: number, k = 1) {
    const b = bitmap(key, svg, w, h, this.cam.z * this.dpr * k, this.pinching);
    if (b) this.ctx.drawImage(b, x, y, w * k, h * k);
    return !!b;
  }
  private fade(key: string, make: (night: boolean) => string, w: number, h: number, x: number, y: number, night: number) {
    let ok = true;
    if (night < 0.99) ok = this.img(key + '|d', () => make(false), w, h, x, y);
    if (night > 0.01) { this.ctx.globalAlpha = night; ok = this.img(key + '|n', () => make(true), w, h, x, y) && ok; this.ctx.globalAlpha = 1; }
    return ok;
  }
  private text(s: string, x: number, y: number, size: number, color: string, o: { font?: 'd' | 't'; align?: CanvasTextAlign; stroke?: string } = {}) {
    const c = this.ctx;
    c.font = `${o.font === 't' ? 700 : 900} ${size}px ${o.font === 't' ? 'Rubik' : '"Londrina Solid"'}, system-ui, sans-serif`;
    c.textAlign = o.align ?? 'center'; c.textBaseline = 'middle';
    if (o.stroke) { c.strokeStyle = o.stroke; c.lineWidth = size * 0.28; c.lineJoin = 'round'; c.strokeText(s, x, y); }
    c.fillStyle = color; c.fillText(s, x, y);
  }
  private box(x: number, y: number, w: number, h: number, r: number, fill?: string, stroke?: string, lw = 1) {
    const c = this.ctx; c.beginPath(); c.roundRect(x, y, w, h, r);
    if (fill) { c.fillStyle = fill; c.fill(); }
    if (stroke) { c.strokeStyle = stroke; c.lineWidth = lw; c.stroke(); }
  }

  // ---------------------------------------------------------------- the frame
  draw(sc: Scene, dt: number) {
    tick();
    const { s } = sc, c = this.ctx, cam = this.cam, W = s.w * SLOT;
    cam.slots = s.w; cam.floors = s.floors; cam.above = aboveRoof(s);
    const night = nightOf(s.t), dusk = duskOf(s.t);
    c.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    this.sky(s.t, night, dusk, sc.now);
    const k = this.dpr * cam.z;
    c.setTransform(k, 0, 0, k, this.dpr * (cam.w / 2 - cam.x * cam.z), this.dpr * (cam.h / 2 - cam.y * cam.z));
    const top = Math.max(0, Math.floor(-cam.wy(cam.h) / FLOOR) - 1), bottomRow = top, topRow = Math.min(s.floors - 1, Math.ceil(-cam.wy(0) / FLOOR) + 1);
    const nearGround = cam.wy(cam.h) > -330;
    const time = sc.calm ? 0 : sc.now;
    if (nearGround) {
      this.street(night, dusk, W);
      A.pavement(c, W, night, time);
    }
    // building shadow and frame
    c.fillStyle = 'rgba(45,27,63,.16)';
    c.beginPath(); c.moveTo(W + 6, -s.floors * FLOOR + 12); c.lineTo(W + 16, -s.floors * FLOOR + 22); c.lineTo(W + 16, 0); c.lineTo(W + 6, 0); c.fill();
    if (topRow >= bottomRow) {
      c.fillStyle = C.frame; c.fillRect(-6, -(topRow + 1) * FLOOR, W + 12, (topRow - bottomRow + 1) * FLOOR);
      c.fillStyle = C.frameLight; c.fillRect(-6, -(topRow + 1) * FLOOR, 2, (topRow - bottomRow + 1) * FLOOR);
      c.fillStyle = C.frameShade; c.fillRect(W, -(topRow + 1) * FLOOR, 6, (topRow - bottomRow + 1) * FLOOR);
    }
    const flights = Math.min(3, s.floors - 1);
    if (flights > 0 && bottomRow < 5) this.img(`stairs${flights}`, () => A.outsideStairs(flights), 30, flights * FLOOR + 20, -36, -flights * FLOOR - 20);
    const near = cam.z > 0.62;
    const beat = sc.calm ? 0 : Math.floor(sc.now / A.TIME.idle);
    for (let f = bottomRow; f <= topRow; f++) this.floor(sc, f, bottomRow, night, beat, near);
    this.shafts(sc, bottomRow, topRow, night, dt);
    // slabs over everything on a floor
    for (let f = bottomRow; f <= topRow; f++) {
      const y = -f * FLOOR - 6;
      const through = s.units.filter((u) => u.f < f && G.topOf(u) >= f).sort((a, b) => a.x - b.x);
      if (through.length) { c.save(); c.beginPath(); let from = -8; for (const u of through) { c.rect(from, y - 5, u.x * SLOT - from, 16); from = (u.x + UNITS[u.t].slots) * SLOT; } c.rect(from, y - 5, W + 8 - from, 16); c.clip(); }
      this.fade('beam' + W, n => A.beam(W + 12, n), W + 12, 12, -6, y - 3, night);
      if (through.length) c.restore();
      for (const side of [0, 1]) {
        const edge = side ? W : -6;
        c.globalAlpha = night;
        c.fillStyle = '#321439';
        c.fillRect(edge, y - ROOM, 6, FLOOR);
        c.fillStyle = side ? '#FF4598' : '#4ACAFD';
        c.fillRect(edge + 2, y - ROOM, 1.6, FLOOR);
        const seed = (f + 2 * side) % 5;
        if (seed !== 1 && seed !== 3 && night < 1) {
          c.globalAlpha = 1 - night;
          this.img('rose' + seed, () => A.climbingRose(seed), 20, FLOOR, edge - 7, y - ROOM);
        }
        c.globalAlpha = 1;
      }
    }
    for (const h of s.shafts) for (let f = Math.max(bottomRow, 1); f <= Math.min(topRow, h.built); f++) { c.fillStyle = f < h.lo || f > h.hi ? C.brickLine : C.shaft; c.fillRect(h.x * SLOT + 3.4, -f * FLOOR - 6, SLOT - 6.8, 6); }
    this.landmarks(s, night, time);
    this.roof(s, night);
    this.staffing(sc, dt);
    if (nearGround) this.strollers(sc, dt, night);
    if (nearGround && s.event) this.person({ kind: 'visitor', look: G.visitorLook(s), x: 4 * SLOT, f: 0, dir: 1, until: 0, speed: 0 }, 13, sc.now, sc.calm, true);
    A.weather(c, cam.wx(0), cam.wx(cam.w), cam.wy(0), Math.min(20, cam.wy(cam.h)), -s.floors * FLOOR, W, night, time);
    this.numbers(sc, bottomRow, topRow, W);
    if (sc.mode !== 'none') this.overlay(sc, bottomRow, topRow);
    if (sc.dim) { c.fillStyle = 'rgba(29,18,51,.5)'; c.fillRect(cam.wx(0), cam.wy(0), cam.w / cam.z, cam.h / cam.z); }
    this.marks(sc, beat);
    this.floats(sc.now);
  }

  private sky(t: number, night: number, dusk: number, now: number) {
    const c = this.ctx, cam = this.cam, blend = (k: 'top' | 'low') => mixHex(mixHex(SKY.day[k], SKY.night[k], night), SKY.dusk[k], Math.min(1, dusk) * (1 - night * 0.55));
    const g = c.createLinearGradient(0, 0, 0, cam.h);
    // Higher up the sky deepens, so a tall tower feels tall.
    const high = Math.max(0, Math.min(1, -cam.y / 2200));
    g.addColorStop(0, mixHex(blend('top'), night > 0.5 ? '#0D0A2B' : '#2F8FB8', high * 0.5)); g.addColorStop(1, mixHex(blend('low'), blend('top'), high * 0.6));
    c.fillStyle = g; c.fillRect(0, 0, cam.w, cam.h);
    if (night > 0.05) { c.fillStyle = '#FFF1C9'; for (const s of this.stars) { c.globalAlpha = night * (0.35 + 0.6 * s.r); c.fillRect(s.x * cam.w, s.y * cam.h * 0.75, s.r * 1.7, s.r * 1.7); } c.globalAlpha = 1; }
    const z = this.dpr, place = (key: string, svg: () => string, w: number, h: number, x: number, y: number, k: number, a = 1) => { const b = bitmap(key, svg, w, h, z * k); if (b && a > 0.01) { c.globalAlpha = a; c.drawImage(b, x, y, w * k, h * k); c.globalAlpha = 1; } };
    const lift = -cam.y * cam.z;
    const sunX = cam.w * (0.14 + 0.72 * Math.min(1, t / 0.7)), sunY = 92 + 60 * Math.pow((t / 0.7 - 0.45) * 2, 2) + dusk * 90;
    place('sun', () => A.sunArt('day'), 60, 60, sunX - 40, sunY, 1.4, (1 - night) * (1 - dusk * 0.5)); if (dusk) place('sun2', () => A.sunArt('dusk'), 60, 60, sunX - 40, sunY, 1.4, dusk * (1 - night));
    place('moon', () => A.sunArt('night'), 60, 60, cam.w - 81, 62, 1.05, night);
    for (let i = 0; i < 5; i++) {
      const span = cam.w + 160, x = ((i * 173 + now * (3 + i)) % span) - 110, y = 100 + ((i * 131 + lift * (0.1 + i * 0.03)) % Math.max(300, cam.h * 0.8));
      const k = 0.7 + (i % 3) * 0.28; place('cloud', () => A.cloudArt('day'), 92, 50, x, y, k, 0.9 * (1 - night)); place('cloudn', () => A.cloudArt('night'), 92, 50, x, y, k, 0.5 * night);
    }
    for (const layer of [0, 1, 2] as const) {
      const p = [0.12, 0.22, 0.36][layer], k = 1.25, y = cam.sy(0) * 1 + (lift * (1 - p) - lift) * 0.55 - 260 * k + 30 + (2 - layer) * 4;
      if (y > cam.h) continue;
      const off = -(((cam.x * p * 0.6) % 480) + 480) % 480;
      for (let x = off * k; x < cam.w; x += 480 * k) for (const [h, a] of [['day', 1], ['dusk', dusk], ['night', night]] as [Hour, number][]) place(`city${layer}${h}`, () => A.skyline(h, layer), 480, 260, x, y, k, a);
    }
  }
  private street(night: number, dusk: number, W: number) {
    const cam = this.cam, l = cam.wx(0), r = cam.wx(cam.w), c = this.ctx;
    this.fade('near-l', (n) => A.neighbors(-1, { night: n }), 300, 170, -330, -169, night);
    this.fade('near-r', (n) => A.neighbors(1, { night: n }), 300, 170, W + 34, -169, night);
    for (let x = Math.floor(l / 480) * 480; x < r; x += 480) for (const [h, a] of [['day', 1], ['dusk', dusk], ['night', night]] as [Hour, number][]) if (a > 0.01) { c.globalAlpha = a; this.img('street' + h, () => A.streetArt(h), 480, 100, x, 0); c.globalAlpha = 1; }
    c.fillStyle = mixHex(mixHex(SKY.day.road, SKY.dusk.road, dusk), SKY.night.road, night); c.fillRect(l, 99, r - l, 2000);
  }

  private lit(u: G.Unit, h: number) {
    const fam = UNITS[u.t].family, k = (u.id * 37) % 10;
    if (u.t === 'data' || u.t === 'hotel') return true;
    if (u.t === 'climb' || u.t === 'jungle') return h > 6 && h < 23;
    if (u.t === 'club') return h > 17 || h < 4;
    if (u.t === 'arcade' || u.t === 'observe') return h > 10 || h < 2;
    if (u.t === 'kiosk' || u.t === 'bakery') return h > 5.5 && h < 20;
    if (fam === 'home') return h >= 17 || h < k * 0.25 || (h < 7.2 && h > 5.4 + k * 0.1);
    if (fam === 'office') return h > 7 && h < 18 + k * 0.35;
    if (fam === 'amenity') return h > 6 && h < 22;
    return u.t === 'shop' ? h > 7 && h < 21 : h > 7 && h < 23.6;
  }
  private floor(sc: Scene, f: number, first: number, night: number, beat: number, near: boolean) {
    const { s } = sc, c = this.ctx, y = -(f + 1) * FLOOR, h = hourOf(s.t), l = this.cam.wx(-20), r = this.cam.wx(this.cam.w + 20);
    const drop = this.dropOf(sc, `f${f}`); if (drop !== null) { c.save(); c.translate(0, -drop * 90); c.globalAlpha = 1 - drop * 0.6; }
    if (f === 0) {
      const beside = s.shafts.find((q) => G.inDoor(q.x));
      if (beside) { const x = (beside.x === 3 ? 4 : 3) * SLOT; this.fade('door1', (n) => A.door(1, { night: n }), SLOT, ROOM, x, y, night); }
      else this.fade('door2', (n) => A.door(2, { night: n }), SLOT * 2, ROOM, 3 * SLOT, y, night);
    }
    for (const g of G.gaps(s, f)) {
      const x = g.x * SLOT;
      if (g.w === 1) this.fade('closet', (n) => A.closetRoom({ night: n }), SLOT, ROOM, x, y, night);
      else this.fade('empty' + g.w, (n) => A.emptyRoom(g.w, { night: n }), g.w * SLOT, ROOM, x, y, night);
    }
    for (const u of s.units) {
      // A tall building is drawn once, from its lowest floor on screen. Its slabs are left out further down.
      if (f !== Math.max(u.f, first) || G.topOf(u) < f) continue;
      const x = u.x * SLOT, w = UNITS[u.t].slots * SLOT, H = A.roomHeight(u.t), y = -(G.topOf(u) + 1) * FLOOR;
      if (x > r || x + w < l) continue;
      if (sc.placing?.moving === u) { c.fillStyle = '#D8C3B4'; c.fillRect(x, y, w, H); continue; }
      const amenity = UNITS[u.t].family === 'amenity', empty = !u.ten && !amenity, lit = !empty && this.lit(u, h);
      const away = night > 0.5 && !lit && !empty;
      const frame = near && !empty && night < 0.5 && (beat + u.id) % 4 === 0 ? 1 : 0;
      const box = u.ten && u.days === 0, leak = !empty && s.repair < 45 && (u.id * 7 + s.day) % 6 === 0;
      const key = `${u.t}${u.look % 40}${u.look < 4 ? 'a' : ''}${empty ? 'e' : ''}${box ? 'b' : ''}${leak ? 'l' : ''}`;
      const born = this.dropOf(sc, `u${u.id}`);
      if (born !== null) { c.save(); c.translate(x + w / 2, y + H); const q = 1 - born; c.scale(1, 1 + Math.sin(q * Math.PI * 3) * 0.09 * born - born * 0.35); c.translate(-x - w / 2, -y - H); }
      const ok = this.fade(`${key}|${frame}${night > 0.01 ? (lit ? 'L' : 'D') : ''}`, (n) => A.room(u.t, { look: u.look, night: n, lit, frame, forRent: empty, boxes: box, leak, empty: n && away && UNITS[u.t].family !== 'home' }), w, H, x, y, night);
      if (!ok) { c.fillStyle = '#D8C3B4'; c.fillRect(x, y, w, H); }
      if (!empty && night < 1 && (u.id + f) % 3 !== 1) {
        const shift = Math.sin((sc.calm ? 0.4 : s.t) * 5) * 0.27;
        c.save();
        c.translate(x, y);
        c.beginPath(); c.rect(0, 0, w, H); c.clip();
        c.transform(1, 0, 0.55 + shift, 1, 0, 0);
        c.globalAlpha = (1 - night) * 0.19;
        c.fillStyle = '#FFF6A9';
        c.fillRect(1, 0, 10, 50);
        c.fillRect(14, 0, 6, 43);
        c.restore();
      }
      if (u.ren) { c.fillStyle = C.gold; c.fillRect(x + 1, y, w - 2, 2.2); }
      if (u.reg && u.ten) this.img('heart', () => A.heartBadge(), 12, 12, x + 4, y + 4);
      if (born !== null) c.restore();
      if (empty) this.forRent(u, x, y + (H - ROOM) / 2, w);
      c.fillStyle = mixHex('#AC5035', '#48214D', night); if (u.x > 0) c.fillRect(x - 1.3, y, 2.6, H); if (u.x + UNITS[u.t].slots < s.w) c.fillRect(x + w - 1.3, y, 2.6, H);
    }
    if (drop !== null) c.restore();
  }
  private dropOf(sc: Scene, key: string): number | null {
    const at = sc.born.get(key); if (at === undefined) return null;
    const p = (sc.now - at) / A.TIME.settle; if (p >= 1 || sc.calm) { sc.born.delete(key); return null; }
    return Math.pow(1 - p, 3);
  }
  private forRent(u: G.Unit, x: number, y: number, w: number) {
    const m = x + w / 2, c = this.ctx, small = w < 40, r = small ? 10 : 20;
    this.box(m - r - (small ? 1 : 2), y + (small ? 11 : 17), 2 * r + (small ? 2 : 4), small ? 22 : 15, 3, C.paper);
    if (small) { this.text('For', m, y + 17.5, 9.5, C.frameShade); this.text('rent', m, y + 27, 9.5, C.frameShade); } else this.text('For rent', m, y + 25, 10.5, C.frameShade);
    this.box(m - r, y + 36, 2 * r, 5, 2.5, 'rgba(45,27,63,.25)');
    const k = Math.min(1, u.fill / 100); if (k > 0.03) this.box(m - r, y + 36, Math.max(5, 2 * r * k), 5, 2.5, u.H > 20 ? C.good : C.bad);
    c.globalAlpha = 1;
  }

  private shafts(sc: Scene, lo: number, hi: number, night: number, dt: number) {
    const { s } = sc, c = this.ctx;
    for (const h of s.shafts) {
      const x = h.x * SLOT;
      for (let f = lo; f <= Math.min(hi, h.built); f++) {
        if (f === 0 && G.inDoor(h.x)) { this.img('bay', () => A.shaftCell('bay'), SLOT, FLOOR, x, -FLOOR); continue; }
        this.img(f === 0 || (f >= h.lo && f <= h.hi) ? 'bay' : 'skip', () => A.shaftCell(f === 0 || (f >= h.lo && f <= h.hi) ? 'bay' : 'skip'), SLOT, FLOOR, x, -(f + 1) * FLOOR);
      }
      let car = this.cars.get(h.id);
      if (!car) this.cars.set(h.id, (car = { at: 0, to: 0, wait: 1, riders: 0 }));
      const broken = s.broken === h.id;
      if (!broken && !sc.calm && dt) {
        const v = [0, 2.2, 3.4, 5][h.level], d = car.to - car.at;
        if (Math.abs(d) > 0.02) { const slow = Math.min(1, Math.abs(d) * 1.4 + 0.12); car.at += Math.sign(d) * Math.min(Math.abs(d), v * slow * dt); }
        else if ((car.wait -= dt) < 0) {
          car.at = car.to; car.wait = 0.7 + Math.random();
          car.to = car.to !== 0 && Math.random() < 0.55 ? 0 : h.lo + Math.floor(Math.random() * (h.hi - h.lo + 1));
          car.riders = h.load ? Math.min(3, Math.floor(Math.random() * (1.4 + 2 * Math.min(1.2, G.fullness(h))))) : 0;
        }
      }
      car.at = Math.min(car.at, h.hi); car.to = Math.min(car.to, h.hi);
      c.save(); c.beginPath(); c.rect(x, -(Math.min(h.hi, h.built) + 1) * FLOOR, SLOT, (Math.min(h.hi, h.built) + 1) * FLOOR); c.clip();
      this.fade('cab' + car.riders + (h.op ? 'o' : ''), (n) => A.cabin(car!.riders, { night: n }, h.op), SLOT, FLOOR, x, -(car.at + 1) * FLOOR, night);
      c.restore();
      if (broken) { this.box(x + 3, -(car.at + 0.62) * FLOOR, SLOT - 6, 15, 3, C.bad); this.text('Out', x + SLOT / 2, -(car.at + 0.5) * FLOOR, 10, '#fff'); }
    }
  }
  private roof(s: G.State, night: number) {
    const huts = s.shafts.filter((h) => h.built >= s.floors - 1).map((h) => h.x).sort((a, b) => a - b), W = s.w * SLOT;
    const tank = s.roof ? null : huts.includes(1) || huts.includes(2) || huts.includes(0) ? s.w - 1 : 1;
    this.fade(`roof${s.w}|${huts}|${tank}|${s.roof}`, (n) => A.roofTop(s.w, huts, tank, s.roof, { night: n }), W + 24, 74, -12, -s.floors * FLOOR - 72, night);
    if (s.floors < 30) { const jib = Math.min(W * 0.62, 190), h = 108; this.img(`crane${Math.round(jib)}`, () => A.towerCrane(Math.round(jib), h), Math.round(jib) + 50, h + 40, -46, -s.floors * FLOOR - 6 - (h + 40)); }
    if (s.star >= 6) this.text('♛', W / 2, -s.floors * FLOOR - (s.marks.length ? 40 + Math.max(...s.marks.map((k) => A.LANDMARK_SIZE[k][1])) : 92), 40, C.gold, { stroke: C.ink });
  }
  /** Landmarks stand behind the elevator huts and the garden: clock left, cat in the middle, helipad right, sign above them all. */
  private landmarks(s: G.State, night: number, time: number) {
    const c = this.ctx, W = s.w * SLOT, base = -s.floors * FLOOR - 4, has = (k: (typeof s.marks)[number]) => s.marks.includes(k);
    const put = (k: (typeof s.marks)[number], x: number, w: number = A.LANDMARK_SIZE[k][0]) => { const h = A.LANDMARK_SIZE[k][1]; this.fade(`mark${k}${w}`, (n) => A.landmark(k, { night: n }, w), w, h, x, base - h, night); return base - h; };
    if (has('neon')) {
      const w = Math.min(300, W - 20), x = (W - w) / 2, y = put('neon', x, w), size = Math.min(34, (w - 28) / Math.max(4, s.name.length * 0.46));
      if (night > 0.05) { c.globalAlpha = night * 0.5; this.text(s.name, W / 2, y + 28, size, '#FF3D9A', { stroke: '#FF3D9A' }); c.globalAlpha = 1; }
      this.text(s.name, W / 2, y + 28, size, mixHex('#FFC23C', '#FFE3F2', night));
    }
    if (has('clock')) {
      const y = put('clock', 12) + 58, h = hourOf(s.t);
      c.strokeStyle = C.ink; c.lineCap = 'round';
      for (const [turn, len, lw] of [[(h % 12) / 12, 8.5, 2.6], [h % 1, 13, 1.7]]) { const a = turn * Math.PI * 2; c.lineWidth = lw; c.beginPath(); c.moveTo(42, y); c.lineTo(42 + Math.sin(a) * len, y - Math.cos(a) * len); c.stroke(); }
      c.lineCap = 'butt';
    }
    if (has('statue')) put('statue', (72 + W - 104) / 2 - 30);
    if (has('heli')) { const y = put('heli', W - 104) + 24, r = 12 + 22 * Math.abs(Math.cos(time * 7)); c.strokeStyle = C.ink; c.lineWidth = 2.2; c.beginPath(); c.moveTo(W - 58 - r, y); c.lineTo(W - 58 + r, y); c.stroke(); }
  }
  /** Where the crane's hook hangs: the Add floor sign goes here. */
  hook(s: G.State) { const jib = Math.min(s.w * SLOT * 0.62, 190); return { x: this.cam.sx(-12 + jib), y: this.cam.sy(-s.floors * FLOOR - 6 - 106) }; }

  private numbers(sc: Scene, lo: number, hi: number, W: number) {
    const c = this.ctx, z = this.cam.z, k = Math.max(1, 0.62 / z);
    for (let f = lo; f <= hi; f++) {
      if (z < 0.5 && (f + 1) % 5 && f) continue;
      const y = -(f + 0.5) * FLOOR - 3;
      this.box(W + 7, y - 9 * k, 17 * k, 18 * k, 3 * k, C.ink); this.text(String(f + 1), W + 7 + 8.5 * k, y + 0.8, 12 * k, C.gold);
    }
    c.globalAlpha = 1;
  }

  private strollers(sc: Scene, dt: number, night: number) {
    const n = Math.min(9, 2 + Math.round(G.people(sc.s) / 14)) * (night > 0.8 ? 0.5 : 1);
    while (this.people.length < n) this.people.push({ kind: this.people.length % 5 === 4 ? 'child' : 'visitor', look: Math.floor(Math.random() * 36), x: -160 + Math.random() * (sc.s.w * SLOT + 320), f: 0, dir: Math.random() < 0.5 ? 1 : -1, until: 0, speed: 9 + Math.random() * 8 });
    if (this.people.length > n + 1) this.people.pop();
    for (const p of this.people) {
      if (!sc.calm) p.x += p.dir * p.speed * dt * 1.6;
      if (p.x > sc.s.w * SLOT + 190) { p.dir = -1; p.look = Math.floor(Math.random() * 36); } if (p.x < -190) { p.dir = 1; p.look = Math.floor(Math.random() * 36); }
      this.person(p, 19 + (p.look % 3), sc.now, sc.calm);
      if (night > 0) {
        const pink = p.look % 2 === 0;
        this.ctx.globalAlpha = night;
        this.img('umbrella' + pink, () => A.umbrella(pink), 26, 23, p.x - 13, p.kind === 'child' ? -7 : -16);
        this.ctx.globalAlpha = 1;
      }
    }
  }
  private person(p: Walk, y: number, now: number, calm: boolean, still = false) {
    const step = (still || calm ? 0 : Math.floor(now / 0.22 + p.look) % 2) as 0 | 1, c = this.ctx;
    c.save(); c.translate(p.x, y); if (p.dir < 0) c.scale(-1, 1);
    this.img(`w${p.kind}${p.look}${step}`, () => A.walker(p.kind, p.look, step), A.WALKER_W, A.WALKER_H, -15, -35);
    c.restore();
  }
  private staffing(sc: Scene, dt: number) {
    const { s } = sc, want: A.Walker[] = [];
    for (const r of ['cleaner', 'tech', 'mgr', 'guard', 'promo'] as const) for (let i = 0; i < Math.min(4, s.staff[r]); i++) want.push(r);
    if (s.staff.desk) want.push('desk');
    this.staff.length = Math.min(this.staff.length, want.length);
    // Nobody walks across the upper part of a tall building.
    const whole = Array.from({ length: s.floors }, (_, f) => f).filter((f) => !s.units.some((u) => u.f < f && G.topOf(u) >= f));
    want.forEach((kind, i) => {
      let p = this.staff[i];
      if (!p || p.kind !== kind || sc.now > p.until || !whole.includes(p.f)) {
        const f = kind === 'desk' ? 0 : whole[Math.floor(Math.random() * whole.length)];
        p = this.staff[i] = { kind, look: 0, f, x: kind === 'desk' ? 3.4 * SLOT : 10 + Math.random() * (s.w * SLOT - 20), dir: Math.random() < 0.5 ? 1 : -1, until: sc.now + 9 + Math.random() * 9, speed: kind === 'desk' ? 0 : 10 };
      }
      const walking = p.speed > 0 && Math.sin(sc.now * 0.7 + i * 2) > -0.2;
      if (walking && !sc.calm) p.x += p.dir * p.speed * dt;
      if (p.x < 10) p.dir = 1; if (p.x > s.w * SLOT - 10) p.dir = -1;
      this.ctx.globalAlpha = Math.max(0, Math.min(1, (p.until - sc.now) * 1.5));
      this.person(p, -p.f * FLOOR - 7, sc.now, sc.calm, !walking); this.ctx.globalAlpha = 1;
    });
  }

  // ---------------------------------------------------------------- things drawn on top
  score(sc: Scene, u: G.Unit): { value: number; text: string } | null {
    if (UNITS[u.t].family === 'amenity') return null;
    if (sc.mode === 'rent') { const v = u.ten ? G.rentOf(sc.s, u) : 0; return { value: u.ten ? (u.H >= 70 ? 90 : u.H >= 60 ? 60 : 20) : 0, text: '$' + Math.round(v) }; }
    if (sc.mode === 'happy') return { value: u.H, text: String(Math.round(u.H)) };
    const v = u.parts[sc.mode as keyof G.Parts]; return { value: v, text: String(Math.round(v)) };
  }
  private overlay(sc: Scene, lo: number, hi: number) {
    const c = this.ctx;
    for (const u of sc.s.units) {
      if (G.topOf(u) < lo || u.f > hi) continue;
      const x = u.x * SLOT, y = -(G.topOf(u) + 1) * FLOOR, w = UNITS[u.t].slots * SLOT, H = A.roomHeight(u.t), m = y + (H - ROOM) / 2, v = this.score(sc, u);
      if (!v) { c.fillStyle = 'rgba(45,27,63,.55)'; c.fillRect(x + 1.3, y, w - 2.6, H); continue; }
      const tone: A.Mood = v.value >= 70 ? 'good' : v.value >= 60 ? 'ok' : 'bad';
      c.globalAlpha = 0.72; c.fillStyle = { good: '#1E8A5A', ok: '#D99A14', bad: '#C8322B' }[tone]; c.fillRect(x + 1.3, y, w - 2.6, H); c.globalAlpha = 1;
      this.img('face' + tone, () => A.faceIcon(tone), 24, 24, x + w / 2 - 11, m + 6, 0.92);
      this.text(v.text, x + w / 2, m + 44, w < 40 ? 13 : 20, '#fff', { stroke: 'rgba(45,27,63,.55)' });
    }
    if (sc.mode === 'access') for (const h of sc.s.shafts) { const p = Math.round(G.fullness(h) * 100), y = -(h.hi + 0.55) * FLOOR; this.box(h.x * SLOT - 6, y - 10, SLOT + 12, 20, 5, p > 100 ? C.bad : p > 70 ? C.goldShade : C.good); this.text(p + '%', h.x * SLOT + SLOT / 2, y + 1, 13, '#fff'); }
  }
  private marks(sc: Scene, beat: number) {
    const { s } = sc, c = this.ctx, pulse = sc.calm ? 0.5 : 0.5 + 0.5 * Math.sin(sc.now * 4);
    const ring = (x: number, y: number, w: number, h: number, color: string, lw = 3) => { this.box(x - 1.5, y - 1.5, w + 3, h + 3, 4, undefined, color, lw); };
    if (sc.selected !== null && !sc.placing) {
      const u = s.units.find((q) => q.id === sc.selected);
      if (u) { const x = u.x * SLOT, y = -(G.topOf(u) + 1) * FLOOR, w = UNITS[u.t].slots * SLOT, H = A.roomHeight(u.t); if (sc.dim) this.img(`sel${u.t}${u.look}${u.ten}`, () => A.room(u.t, { look: u.look, forRent: !u.ten && UNITS[u.t].family !== 'amenity' }), w, H, x, y); ring(x, y, w, H, C.gold, 3.4); }
    }
    if (sc.hint && !sc.placing) {
      const { f, x, w, label } = sc.hint, X = x * SLOT, y = -(f + 1) * FLOOR;
      c.save(); c.setLineDash([6, 4]); this.box(X + 2, y + 2, w * SLOT - 4, ROOM - 4, 4, `rgba(255,194,60,${0.12 + pulse * 0.16})`, C.gold, 2.2); c.restore();
      c.fillStyle = C.gold; c.beginPath(); c.arc(X + (w * SLOT) / 2, y + 22, 9, 0, 7); c.fill(); this.text('+', X + (w * SLOT) / 2, y + 22.6, 17, C.ink, { font: 't' }); label.split('|').forEach((t, i) => this.text(t, X + (w * SLOT) / 2, y + 39 + i * 11, 11, C.ink));
    }
    if (sc.placing) {
      const w = UNITS[sc.placing.t].slots * SLOT, H = A.roomHeight(sc.placing.t), up = G.levels(sc.placing.t);
      for (const p of sc.placing.spots) { const x = p.x * SLOT, y = -(p.f + up) * FLOOR; if (sc.placing.at && p.f === sc.placing.at.f && p.x === sc.placing.at.x) continue; c.fillStyle = 'rgba(255,248,236,.2)'; c.fillRect(x + 2, y + 2, w - 4, H - 4); c.save(); c.setLineDash([5, 4]); this.box(x + 2, y + 2, w - 4, H - 4, 4, undefined, 'rgba(255,248,236,.75)', 1.6); c.restore(); }
      const a = sc.placing.at;
      if (a) { const x = a.x * SLOT, y = -(a.f + up) * FLOOR; const look = sc.placing.moving?.look ?? 0; this.img(`ghost${sc.placing.t}${look}`, () => A.room(sc.placing!.t, { look }), w, H, x, y); ring(x, y, w, H, sc.placing.good ? C.gold : '#FF9C8A', 3.6); }
    }
    if (sc.shaftAt !== null) {
      const x = sc.shaftAt * SLOT;
      c.fillStyle = 'rgba(255,194,60,.35)'; c.fillRect(x, -s.floors * FLOOR, SLOT, s.floors * FLOOR); ring(x, -s.floors * FLOOR, SLOT, s.floors * FLOOR - 6, C.gold, 3);
      for (let f = 0; f < s.floors; f++) this.img('bay', () => A.shaftCell('bay'), SLOT, FLOOR, x, -(f + 1) * FLOOR);
    }
    if (sc.dim || sc.mode !== 'none') return;
    const bob = sc.calm ? 0 : Math.sin(beat % 2 ? sc.now * 3 : sc.now * 3) * 1.6, size = Math.max(1, 0.8 / this.cam.z);
    // A small face on everyone unhappy, and a countdown on the few about to go.
    const soon = s.units.map((u) => ({ u, d: G.leaving(u) })).filter((q) => q.d).sort((a, b) => a.d - b.d);
    for (const [i, { u, d }] of soon.entries()) {
      if (d > 5 || i > 2) { const k = Math.max(0.62, 0.5 / this.cam.z); this.img('facebad', () => A.faceIcon('bad'), 24, 24, (u.x + UNITS[u.t].slots) * SLOT - 24 * k - 2, -(G.topOf(u) + 1) * FLOOR + 2, k); continue; }
      const x = (u.x + UNITS[u.t].slots / 2) * SLOT, y = -(u.f + 1) * FLOOR + 40 + bob;
      this.img('leave', () => A.pinIcon('up', '#FF9C8A'), 34, 44, x - 17 * size, y - 42 * size, size);
      c.fillStyle = '#FF9C8A'; c.beginPath(); c.arc(x - 0.6, y - 21 * size, 11 * size, 0, 7); c.fill(); this.text(`${d}d`, x - 0.6, y - 20.4 * size, 12.5 * size, C.ink);
    }
    for (const j of sc.jobs) {
      const x = j.x * SLOT, y = -j.f * FLOOR - 7, glow = c.createRadialGradient(x, y - 12, 2, x, y - 12, 26);
      glow.addColorStop(0, `rgba(255,194,60,${0.5 + pulse * 0.3})`); glow.addColorStop(1, 'rgba(255,194,60,0)'); c.fillStyle = glow; c.fillRect(x - 26, y - 38, 52, 40);
      this.img('job' + j.kind, () => A.job(j.kind), 34, 30, x - 17 * size, y - 30 * size + 1, size);
    }
  }
  private floats(now: number) {
    const c = this.ctx;
    this.pops = this.pops.filter((p) => now - p.at < 1.5);
    for (const p of this.pops) {
      const a = now - p.at; if (a < 0) continue;
      c.globalAlpha = Math.min(1, (1.5 - a) * 2.4); const k = Math.max(1, 0.85 / this.cam.z);
      this.text(p.text, p.x, p.y - 26 * (1 - Math.pow(1 - a / 1.5, 2)), 17 * k, p.good ? '#FFE9A8' : '#FFC9BE', { stroke: C.ink }); c.globalAlpha = 1;
    }
  }

  // ---------------------------------------------------------------- what is under a finger
  hit(sc: Scene, sx: number, sy: number): { f: number; x: number; unit?: G.Unit; shaft?: G.Shaft; job?: Job } | null {
    const { s } = sc, wx = this.cam.wx(sx), wy = this.cam.wy(sy), r = 24 / this.cam.z;
    for (const job of sc.jobs) if (Math.hypot(wx - job.x * SLOT, wy + job.f * FLOOR + 20) < r) return { f: job.f, x: Math.floor(job.x), job };
    const f = Math.floor(-wy / FLOOR), x = Math.floor(wx / SLOT);
    if (f < 0 || f >= s.floors || x < 0 || x >= s.w) return null;
    const unit = s.units.find((u) => G.covers(u.t, u, f, x));
    return { f, x, unit, shaft: s.shafts.find((h) => h.x === x && f <= h.built) };
  }
}
