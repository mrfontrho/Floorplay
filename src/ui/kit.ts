import * as A from '../art';
const memo = new Map<string, string>();
/** Inline artwork, made once per key so repainting a screen stays cheap. */
export function art(key: string, make: () => string, w?: number, h?: number, cls = ''): string {
  let s = memo.get(key);
  if (!s) { s = make(); if (memo.size > 400) memo.clear(); memo.set(key, s); }
  return s.replace(/^<svg /, `<svg aria-hidden="true"${cls ? ` class="${cls}"` : ''} `).replace(/ width="[\d.]+" height="[\d.]+"/, w ? ` width="${w}" height="${h ?? w}"` : '');
}
export const icon = (n: A.IconName, size = 24, color: string = A.C.ink) => art(`i${n}${color}`, () => A.icon(n, color), size);
export const face = (h: number, size = 26) => { const m: A.Mood = h >= 70 ? 'good' : h >= 60 ? 'ok' : 'bad'; return art('f' + m, () => A.faceIcon(m), size); };
export const coin = (size = 24) => art('coin', A.coinIcon, size);
export const star = (on = true, size = 18) => art('star' + on, () => A.starIcon(on), size);
export const usd = (n: number) => (n < -0.5 ? '−' : '') + '$' + Math.abs(Math.round(n)).toLocaleString('en-US');
export const signed = (n: number) => (n < -0.5 ? '−' : '+') + '$' + Math.abs(Math.round(n)).toLocaleString('en-US');
/** Shorter money for the top plate once it gets long. */
export const cash = (n: number) => (Math.abs(n) >= 1e6 ? (n < 0 ? '−' : '') + '$' + (Math.abs(n) / 1e6).toFixed(2) + 'M' : usd(n));
export const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);
export const plural = (n: number, one: string, many = one + 's') => `${n.toLocaleString('en-US')} ${n === 1 ? one : many}`;
export const btn = (label: string, act: string, cls = 'main', off = false) => `<button class="${cls}" data-do="${act}"${off ? ' disabled' : ''}>${label}</button>`;
export const bar = (v: number, tone: 'good' | 'ok' | 'bad', marks: number[] = []) => `<span class="bar"><i class="${tone}" style="width:${Math.max(2, Math.min(100, v))}%"></i>${marks.map((m) => `<b style="left:${m}%"></b>`).join('')}</span>`;
export const tone = (v: number) => (v >= 70 ? 'good' : v >= 60 ? 'ok' : 'bad') as 'good' | 'ok' | 'bad';
