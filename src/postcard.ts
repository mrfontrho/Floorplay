/** Draws the 1080 x 1920 "my tower" picture on the phone. Nothing is uploaded. */
import qrcode from 'qrcode-generator';
import { app } from './app';
import * as G from './game/engine';
import { stats } from './view/bitmaps';
import { TowerView, aboveRoof } from './view/tower';
export const LINK = 'https://mrfontrho.github.io/Floorplay/';
export function drawQR(c: CanvasRenderingContext2D, text: string, x: number, y: number, size: number) {
  const q = qrcode(0, 'M'); q.addData(text); q.make();
  const n = q.getModuleCount(), m = size / (n + 8);
  c.fillStyle = '#FFFFFF'; c.beginPath(); c.roundRect(x, y, size, size, 16); c.fill(); c.fillStyle = '#2D1B3F';
  for (let r = 0; r < n; r++) for (let k = 0; k < n; k++) if (q.isDark(r, k)) c.fillRect(x + (k + 4) * m, y + (r + 4) * m, m + 0.4, m + 0.4);
}
export async function makePostcard(): Promise<Blob> {
  const s = structuredClone(app.s), W = 1080, H = 1920;
  s.t = 0.3; s.broken = -1;
  const cv = document.createElement('canvas'); cv.width = W; cv.height = H;
  const v = new TowerView(cv); v.dpr = 1; const cam = v.cam;
  cam.w = W; cam.h = H; cam.slots = s.w; cam.floors = s.floors;
  const tall = s.floors * 68 + 150 + aboveRoof(s), wide = s.w * 28 + 90, roomH = H - 330 - 340;
  cam.z = Math.min(4.6, roomH / tall, 900 / wide); cam.x = (s.w * 28) / 2 + 8;
  cam.y = 58 - (H / 2 - 300) / cam.z;
  await document.fonts.ready;
  const scene = { ...app.scene(), s, mode: 'none' as const, selected: null, placing: null, shaftAt: null, dim: false, jobs: [], hint: null, calm: true, born: new Map(), now: 10 };
  for (let i = 0; i < 60; i++) { v.draw(scene, 0); if (i && !stats().waiting) break; await new Promise((r) => setTimeout(r, 50)); }
  v.draw(scene, 0);
  const c = v.ctx; c.setTransform(1, 0, 0, 1, 0, 0);
  const text = (t: string, x: number, y: number, size: number, color: string, disp = true, align: CanvasTextAlign = 'left', max = 940) => { c.font = `${disp ? '900' : '700'} ${size}px ${disp ? '"Londrina Solid"' : 'Rubik'}, system-ui, sans-serif`; c.textAlign = align; c.textBaseline = 'alphabetic'; c.fillStyle = color; c.fillText(t, x, y, max); };
  c.fillStyle = '#2D1B3F'; c.beginPath(); c.roundRect(50, 50, W - 100, 210, 36); c.fill();
  text(s.name, 90, 150, 86, '#FFC23C'); text(s.star >= 6 ? '♛ Skyline Crown' : '★'.repeat(s.star) + '☆'.repeat(5 - s.star), 90, 222, 46, '#FFF8EC', false); text(`Day ${s.day}`, W - 90, 222, 46, '#FFF8EC', false, 'right');
  c.fillStyle = '#FFF8EC'; c.beginPath(); c.roundRect(50, H - 290, W - 100, 240, 36); c.fill();
  text(`${s.floors} floor${s.floors > 1 ? 's' : ''}, ${G.people(s)} people`, 90, H - 200, 64, '#2D1B3F', true, 'left', 680); text(`${Math.round(G.average(s))} out of 100 happy`, 90, H - 145, 40, '#5B4A6B', false, 'left', 680); text('Build yours in Floorplay', 90, H - 88, 40, '#17794D', false, 'left', 680);
  drawQR(c, LINK, W - 280, H - 275, 210);
  return new Promise((ok, no) => cv.toBlob((b) => (b ? ok(b) : no(Error('no picture'))), 'image/png'));
}
