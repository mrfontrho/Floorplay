import './style.css';
import { app } from './app';
import { listen } from './input';
import { watchInstall } from './install';
import { mount } from './ui/screens';

watchInstall();
const canvas = document.getElementById('tower') as HTMLCanvasElement;
mount(document.getElementById('app')!);
app.start(canvas);
listen(canvas);
app.paint();
void Promise.all(['900 20px "Londrina Solid"', '700 14px Rubik', '500 14px Rubik'].map((f) => document.fonts.load(f))).then(() => app.paint());
// Pinch zoom belongs to the tower, not the page.
for (const t of ['gesturestart', 'gesturechange']) document.addEventListener(t, (e) => e.preventDefault(), { passive: false });

// Offline play and updates. A new version loads the next time the game is out of sight, so it never interrupts play.
if (import.meta.env.PROD && 'serviceWorker' in navigator) {
  const had = !!navigator.serviceWorker.controller; let waiting = false;
  void navigator.serviceWorker.register('./sw.js', { updateViaCache: 'none' }).then((r) => { document.addEventListener('visibilitychange', () => { if (!document.hidden) void r.update().catch(() => {}); }); }).catch(() => {});
  navigator.serviceWorker.addEventListener('controllerchange', () => { if (had) { waiting = true; if (document.hidden) reload(); } });
  const reload = () => { app.save(); location.reload(); };
  document.addEventListener('visibilitychange', () => { if (document.hidden && waiting) reload(); });
}
if (import.meta.env.DEV) (window as unknown as { app: typeof app }).app = app;
