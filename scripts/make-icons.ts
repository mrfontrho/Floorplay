/** npm run icons: renders the app icon and the picture shown when the link is shared. Uses the Playwright browser if one is installed. */
import { createRequire } from 'node:module';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
const { chromium } = createRequire(import.meta.url)('playwright');
const svg = readFileSync('docs/plan/mockups/icon.svg', 'utf8');
const b = await chromium.launch();
for (const n of [180, 192, 512]) {
  const p = await b.newPage({ viewport: { width: n, height: n } });
  await p.setContent(`<style>*{margin:0}svg{display:block;width:${n}px;height:${n}px}</style>${svg}`);
  await p.screenshot({ path: resolve('public', `icon-${n}.png`) }); await p.close();
}
const p = await b.newPage({ viewport: { width: 1200, height: 630 } });
await p.setContent(`<style>*{margin:0}body{background:linear-gradient(#5ec3d6,#d9f3e6);height:630px;display:flex;align-items:center;gap:70px;padding-left:90px;box-sizing:border-box;font:700 38px system-ui;color:#2d1b3f}svg{width:440px;height:440px;border-radius:90px;flex:none}h1{font-size:110px;line-height:1}</style>${svg}<div><h1>Floorplay</h1><p>Build and run your own tower, from one floor to thirty.</p></div>`);
await p.screenshot({ path: resolve('public', 'share.png') });
await b.close();
