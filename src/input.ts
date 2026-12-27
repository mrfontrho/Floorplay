/** Touch, mouse and keyboard on the tower. */
import { app } from './app';
import { UNITS } from './game/data';
import * as sound from './sound';
export function listen(el: HTMLCanvasElement) {
  const pts = new Map<number, { x: number; y: number }>();
  let moved = 0, sx = 0, sy = 0, lastT = 0, lastTap = 0, gap = 0;
  const cam = () => app.view.cam;
  el.addEventListener('pointerdown', (e) => {
    sound.wake(); try { el.setPointerCapture(e.pointerId); } catch { /* synthetic event */ }
    pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pts.size === 1) { moved = 0; sx = e.clientX; sy = e.clientY; app.dragging = true; cam().stop(); lastT = e.timeStamp; }
    if (pts.size === 2) { const [a, b] = [...pts.values()]; gap = Math.hypot(a.x - b.x, a.y - b.y); moved = 99; app.view.pinching = true; }
  });
  el.addEventListener('pointermove', (e) => {
    const p = pts.get(e.pointerId); if (!p) return;
    const dx = e.clientX - p.x, dy = e.clientY - p.y;
    if (pts.size === 1) {
      moved = Math.max(moved, Math.hypot(e.clientX - sx, e.clientY - sy));
      if (moved > 7) { cam().drag(dx, dy); const dt = Math.max(0.004, (e.timeStamp - lastT) / 1000), k = 0.35; cam().vx = cam().vx * (1 - k) + (dx / dt) * k; cam().vy = cam().vy * (1 - k) + (dy / dt) * k; }
    }
    p.x = e.clientX; p.y = e.clientY; lastT = e.timeStamp;
    if (pts.size === 2) { const [a, b] = [...pts.values()], g = Math.hypot(a.x - b.x, a.y - b.y); if (gap > 0 && g > 0) cam().zoomAt((a.x + b.x) / 2, (a.y + b.y) / 2, g / gap); cam().drag(dx / 2, dy / 2); gap = g; }
    app.redraw();
  });
  const up = (e: PointerEvent) => {
    if (!pts.delete(e.pointerId)) return;
    if (pts.size < 2 && app.view.pinching) { app.view.pinching = false; app.redraw(); }
    if (pts.size) { cam().vx = cam().vy = 0; return; }
    app.dragging = false;
    if (e.timeStamp - lastT > 80) cam().vx = cam().vy = 0;
    if (e.type === 'pointercancel' || moved > 7) return;
    cam().vx = cam().vy = 0;
    const twice = e.timeStamp - lastTap < 300; lastTap = e.timeStamp;
    tap(e.clientX, e.clientY, twice);
  };
  el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
  el.addEventListener('wheel', (e) => { e.preventDefault(); if (e.ctrlKey) cam().zoomAt(e.clientX, e.clientY, Math.exp(-e.deltaY * 0.01)); else { cam().stop(); cam().drag(-e.deltaX, -e.deltaY); } app.redraw(); }, { passive: false });
  addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { if (app.sheet) app.close(); else if (app.mode !== 'none') { app.mode = 'none'; app.paint(); } }
    if ((e.target as HTMLElement).matches?.('input,textarea,button')) return;
    if (e.key === ' ') { app.speed = app.speed ? 0 : 1; e.preventDefault(); app.paint(); }
    if (e.key === 'ArrowUp') cam().go({ y: cam().clampY(cam().y - 136) }); if (e.key === 'ArrowDown') cam().go({ y: cam().clampY(cam().y + 136) });
  });
}
function tap(x: number, y: number, twice: boolean) {
  const cam = app.view.cam, hit = app.view.hit(app.scene(), x, y);
  if (app.placing) {
    if (!hit) return;
    const w = UNITS[app.placing.t].slots, spots = app.placing.spots.filter((p) => p.f === hit.f && hit.x >= p.x && hit.x < p.x + w);
    if (!spots.length) { sound.play('no'); return; }
    // The spot whose middle is nearest the finger.
    spots.sort((a, b) => Math.abs(a.x + w / 2 - hit.x - 0.5) - Math.abs(b.x + w / 2 - hit.x - 0.5)); sound.play('tap'); app.place(spots[0]); app.paint(); return;
  }
  if (app.shaftAt !== null) { if (hit && app.shaftColumns().includes(hit.x)) { app.shaftAt = hit.x; sound.play('tap'); app.redraw(); app.paint(); } return; }
  if (app.sheet) { app.close(); return; }
  if (!hit) return;
  if (hit.job) { app.doJob(hit.job.kind, hit.job.f, hit.job.x); return; }
  if (cam.z < 0.62 || twice) { const z = cam.z < 0.62 ? cam.fitZoom() : Math.min(2, cam.z * 1.5); cam.go({ z, x: cam.z < 0.62 ? cam.homeX(z) : cam.wx(x), y: cam.clampY(cam.floorY(hit.f, z, 0.5), z) }); if (!twice) return; }
  if (hit.unit) app.openUnit(hit.unit.id);
  else if (hit.shaft && !(hit.f === 0 && hit.x !== hit.shaft.x)) app.openLift(hit.shaft);
  else if (!(hit.f === 0 && (hit.x === 3 || hit.x === 4))) { const h = app.hint; if (h && h.f === hit.f && hit.x >= h.x && hit.x < h.x + h.w) app.openBuild('shop', 'shop', hit); else { app.openBuild(app.s.star > 1 ? 'home' : hit.f === 0 ? 'shop' : 'office', null); app.sheet && app.pick(app.s.star > 1 ? 'family' : hit.f === 0 ? 'shop' : 'office', hit); } }
}
