import { FLOOR, SLOT } from '../art';
/** World units are art units: x = 0 at the tower's left wall, y = 0 at the ground, up is negative. */
export class Camera {
  x = 0; y = 0; z = 1; w = 390; h = 700; vx = 0; vy = 0;
  top = 110; bottom = 110;
  private goal: { x: number; y: number; z: number } | null = null;
  slots = 7; floors = 1;
  /** Extra height above the roof, for landmarks. */
  above = 0;
  fitZoom(slots = this.slots) { const side = 82 - (slots - 7) * 1.6; return Math.min(1.42, Math.max(0.5, (Math.min(this.w, 560) - 22 - side) / (slots * SLOT))); }
  sx(wx: number) { return (wx - this.x) * this.z + this.w / 2; }
  sy(wy: number) { return (wy - this.y) * this.z + this.h / 2; }
  wx(sx: number) { return (sx - this.w / 2) / this.z + this.x; }
  wy(sy: number) { return (sy - this.h / 2) / this.z + this.y; }
  /** Center of the tower, nudged so the signs on the right have room. */
  homeX(z = this.fitZoom()) { return (this.slots * SLOT) / 2 + 26 / z; }
  /** Camera y that puts the ground just above the bottom bar. */
  groundY(z = this.z) { return 58 - (this.h / 2 - this.bottom) / z; }
  roofY(z = this.z) { return -this.floors * FLOOR - 118 - this.above + (this.h / 2 - this.top) / z; }
  floorY(f: number, z = this.z, at = 0.42) { return -(f + 0.5) * FLOOR + (this.h / 2 - this.h * at) / z; }
  clampY(y: number, z = this.z) { const g = this.groundY(z), r = Math.min(g, this.roofY(z)); return Math.max(r, Math.min(g, y)); }
  go(to: Partial<{ x: number; y: number; z: number }>, now = false) {
    const z = to.z ?? this.goal?.z ?? this.z;
    this.vx = this.vy = 0;
    this.goal = { x: to.x ?? this.x, y: to.y ?? this.y, z };
    if (now) { Object.assign(this, { x: this.goal.x, y: this.goal.y, z }); this.goal = null; }
  }
  home(now = false) { const z = this.fitZoom(); this.go({ z, x: this.homeX(z), y: this.clampY(this.groundY(z), z) }, now); }
  toFloor(f: number, at = 0.42) { const z = this.fitZoom(); this.go({ z, x: this.homeX(z), y: this.floorY(f, z, at) }); }
  stop() { this.goal = null; this.vx = this.vy = 0; }
  drag(dx: number, dy: number) { this.goal = null; this.x -= dx / this.z; this.y -= dy / this.z; }
  zoomAt(sx: number, sy: number, k: number) {
    this.goal = null;
    const x = this.wx(sx), y = this.wy(sy);
    this.z = Math.max(this.fitZoom() * 0.55, Math.min(3, this.z * k));
    this.x = x - (sx - this.w / 2) / this.z; this.y = y - (sy - this.h / 2) / this.z;
  }
  get moving() { return !!this.goal || Math.abs(this.vx) + Math.abs(this.vy) > 4; }
  step(dt: number, held: boolean, free: boolean) {
    if (this.goal) {
      const k = 1 - Math.exp(-dt * 9), g = this.goal;
      this.x += (g.x - this.x) * k; this.y += (g.y - this.y) * k; this.z += (g.z - this.z) * k;
      if (Math.abs(g.x - this.x) + Math.abs(g.y - this.y) < 0.4 && Math.abs(g.z - this.z) < 0.002) { Object.assign(this, g); this.goal = null; }
      return;
    }
    if (held) return;
    this.x -= (this.vx * dt) / this.z; this.y -= (this.vy * dt) / this.z;
    const f = Math.exp(-dt * 4.2); this.vx *= f; this.vy *= f;
    if (free) return;
    const back = 1 - Math.exp(-dt * 12), W = this.slots * SLOT, half = this.w / 2 / this.z, fit = this.fitZoom();
    if (this.z < fit * 0.98) this.z += (fit - this.z) * back * 0.6;
    const cy = this.clampY(this.y); if (cy !== this.y) { this.y += (cy - this.y) * back; this.vy = 0; }
    const lo = Math.min(this.homeX(this.z), half - 30 / this.z), hi = Math.max(this.homeX(this.z), W - half + 60 / this.z);
    const cx = Math.max(lo, Math.min(hi, this.x)); if (cx !== this.x) { this.x += (cx - this.x) * back; this.vx = 0; }
  }
}
