/** Turns SVG pictures into bitmaps once and keeps the recently used ones. */
interface Entry { canvas: HTMLCanvasElement | null; scale: number; bytes: number; used: number }
const cache = new Map<string, Map<number, Entry>>();
const queue: (() => void)[] = [];
let running = 0, bytes = 0, clock = 0;
export let onReady: () => void = () => {};
export const setOnReady = (f: () => void) => { onReady = f; };
const LIMIT = 64 * 1024 * 1024;

const pump = () => { while (running < 6 && queue.length) { running++; queue.shift()!(); } };
function load(key: string, scale: number, svg: () => string, w: number, h: number) {
  const e: Entry = { canvas: null, scale, bytes: 0, used: clock };
  let sizes = cache.get(key);
  if (!sizes) cache.set(key, (sizes = new Map()));
  sizes.set(scale, e);
  queue.push(() => {
    const img = new Image();
    const done = () => { running--; pump(); };
    img.onload = () => {
      const c = document.createElement('canvas');
      c.width = Math.ceil(w * scale); c.height = Math.ceil(h * scale);
      c.getContext('2d')!.drawImage(img, 0, 0, c.width, c.height);
      e.canvas = c; e.bytes = c.width * c.height * 4; bytes += e.bytes;
      if (bytes > LIMIT) trim();
      done(); onReady();
    };
    img.onerror = done;
    img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg());
  });
  pump();
}
function trim() {
  const all: [string, number, Entry][] = [];
  for (const [k, m] of cache) for (const [s, e] of m) if (e.canvas) all.push([k, s, e]);
  all.sort((a, b) => a[2].used - b[2].used);
  for (const [k, s, e] of all) {
    if (bytes < LIMIT * 0.75 || clock - e.used < 90) break;
    bytes -= e.bytes; e.canvas!.width = 0; cache.get(k)!.delete(s);
    if (!cache.get(k)!.size) cache.delete(k);
  }
}
export const tick = () => { clock++; };
/** The picture at this scale, or the closest one ready so far. Null while the first one loads. */
export function bitmap(key: string, svg: () => string, w: number, h: number, scale: number, hold = false): HTMLCanvasElement | null {
  const want = Math.min(4, Math.max(0.5, Math.ceil(scale * 2 - 0.05) / 2));
  const sizes = cache.get(key), exact = sizes?.get(want);
  if (exact) { exact.used = clock; if (exact.canvas) return exact.canvas; }
  else if (!hold || !sizes) load(key, want, svg, w, h);
  let best: Entry | null = null;
  if (sizes) for (const e of sizes.values()) if (e.canvas && (!best || Math.abs(e.scale - want) < Math.abs(best.scale - want))) best = e;
  if (best) best.used = clock;
  return best?.canvas ?? null;
}
export const stats = () => ({ mb: Math.round(bytes / 1048576), pictures: cache.size, waiting: queue.length + running });
