/** Drawing primitives. Each returns a piece of SVG text. See ART-GUIDE.md for how pictures are put together. */
import { C } from './tokens';
export type Opt = Record<string, any>;
/** What the picture being drawn needs to know. Set by picture(); room code only reads it. */
export const S = { night: false, empty: false, frame: 0, people: 0, count: 0, id: 0, defs: [] as string[] };
let patC: Record<string, string> = {};
export interface Setting {
  night?: boolean;
  empty?: boolean;
  frame?: number;
  people?: number;
}
/** Run a drawing function and wrap the result as a complete SVG. */
export function picture(w: number, h: number, draw: () => string, o: Setting = {}, box = `0 0 ${w} ${h}`): string {
  Object.assign(S, { night: !!o.night, empty: !!o.empty, frame: o.frame ?? 0, people: o.people ?? 0, count: 0, defs: [] });
  patC = {};
  const body = draw();
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${box}" width="${w}" height="${h}">${S.defs.length ? `<defs>${S.defs.join('')}</defs>` : ''}${body}</svg>`;
}
export const f1 = (n: any) => (typeof n === 'number' ? +n.toFixed(1) : n);
export const at = (o?: Opt) =>
  o
    ? Object.entries(o)
        .map(([k, v]) => ` ${k}="${f1(v)}"`)
        .join('')
    : '';
export const R = (x: number, y: number, w: number, h: number, f: string, r = 0, o?: Opt) =>
  `<rect x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h)}"${r ? ` rx="${r}"` : ''} fill="${f}"${at(o)}/>`;
export const O = (x: number, y: number, r: number, f: string, o?: Opt) => `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" fill="${f}"${at(o)}/>`;
export const El = (x: number, y: number, rx: number, ry: number, f: string, o?: Opt) =>
  `<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="${f1(rx)}" ry="${f1(ry)}" fill="${f}"${at(o)}/>`;
export const P = (d: string, f = 'none', o?: Opt) => `<path d="${d}" fill="${f}"${at(o)}/>`;
export const L = (d: string, s: string, w = 1, o?: Opt) =>
  `<path d="${d}" fill="none" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${at(o)}/>`;
export const G = (x: number, y: number, c: string, s = 1, o?: Opt) =>
  `<g transform="translate(${f1(x)} ${f1(y)})${s !== 1 ? ` scale(${s})` : ''}"${at(o)}>${c}</g>`;
export const Fl = (w: number, c: string) => `<g transform="translate(${w} 0) scale(-1 1)">${c}</g>`;
export const esc = (s: unknown) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
export const T = (x: number, y: number, s: string, z: number, f = C.ink, o: Opt = {}) =>
  `<text x="${f1(x)}" y="${f1(y)}" font-size="${z}" fill="${f}" text-anchor="${o.a || 'start'}" font-weight="${o.w || (o.d ? 900 : 500)}" font-family="${o.d ? "'FP Display','Arial Narrow',Impact,sans-serif" : "'FP Text',Rubik,system-ui,Arial,sans-serif"}"${o.ls ? ` letter-spacing="${o.ls}"` : ''}>${esc(s)}</text>`;
export const mix = (a: any, b: any, t: number) => {
  const h = (s: string) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16));
  const A = h(a),
    B = h(b);
  return (
    '#' +
    A.map((v, i) =>
      Math.round(v + (B[i] - v) * t)
        .toString(16)
        .padStart(2, '0'),
    ).join('')
  );
};
export const dk = (c: string, t = 0.18) => mix(c, '#2D1B3F', t),
  lt = (c: string, t = 0.25) => mix(c, '#FFF8EC', t);
export const nid = (n: string) => `fp${n}${++S.id}`;
export const lin = (a: any, b: any, v = true, oa = 1, ob = 1) => {
  const i = nid('g');
  S.defs.push(
    `<linearGradient id="${i}" x1="0" y1="0" x2="${v ? 0 : 1}" y2="${v ? 1 : 0}"><stop offset="0" stop-color="${a}" stop-opacity="${oa}"/><stop offset="1" stop-color="${b}" stop-opacity="${ob}"/></linearGradient>`,
  );
  return `url(#${i})`;
};
export const rad = (a: any, oa = 1, b = a, ob = 0) => {
  const i = nid('r');
  S.defs.push(
    `<radialGradient id="${i}"><stop offset="0" stop-color="${a}" stop-opacity="${oa}"/><stop offset="1" stop-color="${b}" stop-opacity="${ob}"/></radialGradient>`,
  );
  return `url(#${i})`;
};
export const clip = (shape: string, c: string) => {
  const i = nid('c');
  S.defs.push(`<clipPath id="${i}">${shape}</clipPath>`);
  return `<g clip-path="url(#${i})">${c}</g>`;
};
export const pat = (kind: string, c: string) => {
  const key = kind + c;
  if (patC[key]) return patC[key];
  const i = nid('p');
  const m: [number, number, string] = ({
    dots: [8, 8, O(2, 2, 1.1, c) + O(6, 6, 1.1, c)],
    stripe: [8, 8, R(0, 0, 3.4, 8, c)],
    pin: [6, 6, R(2.5, 0, 1, 6, c)],
    check: [8, 8, R(0, 0, 4, 4, c) + R(4, 4, 4, 4, c)],
    tile: [8, 8, R(0, 0, 8, 0.9, c) + R(0, 0, 0.9, 8, c)],
    leaf: [12, 12, P('M3 7Q3 2 7 1Q8 6 3 7Z', c) + P('M9 12Q8 9 11 7Q13 10 9 12Z', c)],
    arch: [10, 8, L('M0 8A5 6 0 0 1 10 8', c, 1.1) + L('M2.5 8A2.5 3 0 0 1 7.5 8', c, 1)],
    dia: [10, 10, P('M5 1L8 5L5 9L2 5Z', c)],
    brick: [14, 8, R(0, 0, 14, 0.8, c) + R(3, 0, 0.8, 4, c) + R(0, 4, 14, 0.8, c) + R(10, 4, 0.8, 4, c)],
    hz: [12, 12, P('M0 12L12 0H6L0 6ZM12 12V6L6 12Z', c)],
    star: [14, 12, O(3, 3, 0.9, c) + P('M10 6l.8 1.7 1.7.8-1.7.8-.8 1.7-.8-1.7-1.7-.8 1.7-.8z', c)],
  } as Record<string, [number, number, string]>)[kind];
  S.defs.push(`<pattern id="${i}" width="${m[0]}" height="${m[1]}" patternUnits="userSpaceOnUse">${m[2]}</pattern>`);
  return (patC[key] = `url(#${i})`);
};

// Shared cutaway lighting sits behind the room furnishings.
export function shell(w: number, wall: string, floor: string, o: Opt = {}) {
  return (
    R(0, 0, w, 62, wall) +
    (o.pat ? R(0, 0, w, 52, pat(o.pat, o.pc || lt(wall, 0.3))) : '') +
    (o.half ? R(0, 34, w, 18, o.half) + R(0, 33, w, 1.6, lt(o.half, 0.5)) + (o.hp ? R(0, 35, w, 17, pat(o.hp, lt(o.half, 0.35))) : '') : '') +
    (o.cut ? '' : P(`M0 0H10L5 52H0Z`, C.ink, { opacity: 0.08 })) +
    R(0, 0, w, 16, lin(C.ink, C.ink, true, 0.34, 0)) +
    R(0, 0, w, 2, C.ink, 0, { opacity: 0.16 }) +
    R(0, 24, w, 28, lin(C.ink, C.ink, true, 0, 0.13)) +
    R(0, 52, w, 10, floor) +
    (o.fp ? R(0, 52, w, 10, pat(o.fp, dk(floor, 0.22))) : R(0, 55.4, w, 0.7, dk(floor, 0.2)) + R(0, 59, w, 0.7, dk(floor, 0.2))) +
    R(0, 52, w, 5, lin(C.ink, C.ink, true, 0.36, 0)) +
    R(0, 60, w, 2, C.ink, 0, { opacity: 0.17 }) +
    R(0, 50.6, w, 1.6, lt(wall, 0.55))
  );
}
