/** Furniture and fittings. Rooms are 62 units high and the floor line is at y = 58. */
import { C, SKIN } from './tokens';
import { El, G, L, O, P, R, S, T, dk, f1, lin, lt, rad, type Opt } from './kit';
export const cone = (x: number, y: number, w: number, h: number, o = 0.24) =>
  (S.night ? El(x, y + 4, 18, 17, rad('#FFE299', 0.56)) : '') +
  P(`M${x - 4} ${y}H${x + 4}L${x + w / 2} ${y + h}H${x - w / 2}Z`, lin('#FFF3BE', '#FFD48D', true, S.night ? 0.72 : o, 0));
export const pend = (x: number, c = C.frame, d = 10) =>
  L(`M${x} 0V${d}`, C.ink, 0.9) +
  cone(x, d + 4, 40, 52 - d - 4) +
  P(`M${x - 6.5} ${d + 5}Q${x - 6} ${d - 2} ${x} ${d - 2}Q${x + 6} ${d - 2} ${x + 6.5} ${d + 5}Z`, c) +
  El(x, d + 5, 4.4, 1.3, '#FFF3C4');
export const flamp = (x: number, c = C.gold) =>
  cone(x, 28, 30, 28, 0.3) +
  L(`M${x} 57V27`, C.ink, 1.3) +
  R(x - 4, 56, 8, 1.8, C.ink, 0.9) +
  P(`M${x - 4} 19H${x + 4}L${x + 6.5} 29H${x - 6.5}Z`, c) +
  R(x - 6.5, 28, 13, 1.4, '#FFF3C4');
export const plant = (x: number, y: number, z = 1, c = '#2F8F6B', pot = '#FFF8EC') =>
  G(
    x,
    y,
    L('M0 -8Q-1 -14 0 -20', dk(c), 1.1) +
      P('M0 -9Q-9 -10 -9 -18Q-1 -17 0 -9ZM0 -10Q8 -13 7 -21Q0 -19 0 -10ZM0 -15Q-5 -20 -1 -26Q4 -21 0 -15Z', c) +
      P('M0 -9Q-9 -10 -9 -18Q-4 -13 0 -9ZM0 -10Q8 -13 7 -21Q3 -15 0 -10Z', dk(c, 0.22)) +
      P('M-4.6 -8.6H4.6L3.6 0H-3.6Z', pot) +
      P('M1 -8.6H4.6L3.6 0H1Z', dk(pot, 0.2)),
    z,
  );
export const pic = (x: number, y: number, w: number, h: number, k: string, fr = C.ink) =>
  R(x + 1, y + 2, w, h, C.ink, 1, { opacity: 0.23 }) +
  R(x, y, w, h, fr, 0.8) +
  R(x + 1.3, y + 1.3, w - 2.6, h - 2.6, k === 'sun' ? '#FFD9A0' : k === 'sea' ? '#BFE6E8' : '#FFF8EC') +
  ({
    sun:
      O(x + w * 0.6, y + h * 0.45, Math.min(w, h) * 0.2, C.frame) +
      P(`M${x + 1.3} ${y + h - 1.3}V${y + h * 0.68}Q${x + w * 0.4} ${y + h * 0.45} ${x + w - 1.3} ${y + h * 0.75}V${y + h - 1.3}Z`, C.teal),
    sea:
      P(
        `M${x + 1.3} ${y + h - 1.3}V${y + h * 0.6}Q${x + w * 0.3} ${y + h * 0.5} ${x + w * 0.5} ${y + h * 0.6}T${x + w - 1.3} ${y + h * 0.6}V${y + h - 1.3}Z`,
        '#2F77A8',
      ) + P(`M${x + w * 0.5} ${y + h * 0.2}L${x + w * 0.72} ${y + h * 0.56}H${x + w * 0.5}Z`, C.frame),
    abs: R(x + w * 0.2, y + h * 0.22, w * 0.3, h * 0.5, C.frame) + O(x + w * 0.62, y + h * 0.55, Math.min(w, h) * 0.2, C.teal),
    cat: P(
      `M${x + w * 0.3} ${y + h - 1.3}V${y + h * 0.35}L${x + w * 0.42} ${y + h * 0.5}H${x + w * 0.58}L${x + w * 0.7} ${y + h * 0.35}V${y + h - 1.3}Z`,
      C.ink,
    ),
  }[k] || '');
export const win = (x: number, y: number, w: number, h: number, o: Opt = {}) => {
  const g = S.night ? lin('#232A63', '#5B4A94') : lin('#8ED9E6', '#E6F6EC');
  let s = R(x - 1.6, y - 1.6, w + 3.2, h + 3.2, o.fr || '#FFF8EC', 1) + R(x, y, w, h, g);
  s += S.night
    ? P(`M${x} ${y + h}V${y + h * 0.62}H${x + w * 0.3}V${y + h * 0.45}H${x + w * 0.55}V${y + h * 0.7}H${x + w}V${y + h}Z`, '#171A45') +
      R(x + w * 0.36, y + h * 0.6, 1.4, 1.4, C.gold) +
      R(x + w * 0.7, y + h * 0.82, 1.4, 1.4, C.gold)
    : P(`M${x} ${y + h}V${y + h * 0.68}H${x + w * 0.3}V${y + h * 0.5}H${x + w * 0.55}V${y + h * 0.74}H${x + w}V${y + h}Z`, '#A7D8D8');
  // Reflected sky and the shadow of the recessed frame.
  s += P(`M${x + w * 0.36} ${y}h${w * 0.18}l${-w * 0.36} ${h}H${x}Z`, '#FFFFFF', { opacity: S.night ? 0.09 : 0.32 }) +
    R(x, y, w, 2, C.ink, 0, { opacity: 0.16 }) +
    R(x - 2, y + h + 1, w + 4, 2.6, C.ink, 1, { opacity: 0.2 }) +
    R(x - 2, y + h, w + 4, 1.8, o.fr || '#FFF8EC', 0.8);
  if (o.blind) {
    for (let i = 0; i < o.blind; i++) s += R(x, y + i * 2.6, w, 1.5, '#FFF8EC');
  } else s += R(x + w / 2 - 0.7, y, 1.4, h, o.fr || '#FFF8EC') + R(x, y + h * 0.45, w, 1.2, o.fr || '#FFF8EC');
  if (o.cur) {
    const c = o.cur;
    s +=
      P(`M${x - 3} ${y - 3}H${x + w * 0.3}Q${x + w * 0.22} ${y + h * 0.6} ${x + 1} ${y + h + 4}H${x - 3}Z`, c) +
      P(`M${x + w + 3} ${y - 3}H${x + w * 0.7}Q${x + w * 0.78} ${y + h * 0.6} ${x + w - 1} ${y + h + 4}H${x + w + 3}Z`, dk(c, 0.15)) +
      R(x - 5, y - 4, w + 10, 1.8, C.ink, 0.9);
  }
  return s;
};
export const sofa = (x: number, w: number, c: string, y = 58) =>
  El(x + w / 2, y, w / 2 + 1, 1.9, C.ink, { opacity: 0.24 }) +
  R(x + 1.4, y - 19, w - 2.8, 14, lin(lt(c), dk(c)), 4) +
  R(x + w / 2, y - 19, w / 2 - 1.4, 14, dk(c, 0.1), 4) +
  R(x + 3, y - 10, w - 6, 6, lt(c, 0.25), 2) +
  R(x, y - 13, 5, 11, dk(c, 0.15), 2.4) +
  R(x + w - 5, y - 13, 5, 11, dk(c, 0.25), 2.4) +
  R(x + 2, y - 2.4, 2, 2.6, C.ink) +
  R(x + w - 4, y - 2.4, 2, 2.6, C.ink);
export const table = (x: number, w: number, c = '#9A5B3C', h = 12, y = 58) =>
  El(x + w / 2, y, w / 2 + 1, 1.9, C.ink, { opacity: 0.24 }) +
  R(x + 2, y - h, 1.8, h, dk(c, 0.35)) + R(x + w - 3.8, y - h, 1.8, h, dk(c, 0.35)) + R(x, y - h - 1.4, w, 2.6, c, 1);
export const chair = (x: number, c = C.teal, y = 58) =>
  R(x, y - 19, 2.2, 12, c, 1) + R(x, y - 9, 9, 2.4, c, 1) + R(x + 0.6, y - 7, 1.5, 7, dk(c, 0.4)) + R(x + 7, y - 7, 1.5, 7, dk(c, 0.4));
export const ochair = (x: number, c = C.frame, y = 58) =>
  R(x - 1, y - 20, 3, 11, c, 1.4) +
  R(x, y - 9.4, 9, 2.8, dk(c), 1.3) +
  R(x + 4, y - 7, 1.6, 5, C.ink) +
  R(x, y - 2.4, 9.6, 1.4, C.ink, 0.7) +
  O(x + 1, y - 0.6, 1.1, C.ink) +
  O(x + 8.6, y - 0.6, 1.1, C.ink);
export const desk = (x: number, w: number, c = '#E9C08C', sc = '#A8F0EC') =>
  R(x, 42, w, 2.6, c, 0.8) +
  R(x + w - 3, 44, 2.4, 14, dk(c, 0.3)) +
  R(x + w - 14, 44.6, 11, 8, dk(c, 0.12), 0.8) +
  R(x + w - 10, 48, 4, 1, C.ink) +
  R(x + w - 16, 29.5, 14, 10, C.ink, 1.2) +
  R(x + w - 15, 30.5, 12, 7.6, sc) +
  R(x + w - 13.4, 32.2, 6, 1, '#1F8A8C') +
  R(x + w - 13.4, 34.4, 8, 1, '#1F8A8C') +
  R(x + w - 10.4, 39.4, 2.8, 2.4, C.ink) +
  R(x + w - 12, 41.2, 6, 1, C.ink);
export const bed = (x: number, w: number, c: string, o: Opt = {}) =>
  El(x + w / 2, 58, w / 2 + 1, 1.9, C.ink, { opacity: 0.24 }) +
  R(x, 34, 3, 24, '#8B4D3A', 1) +
  R(x + w - 2.4, 44, 2.4, 14, '#8B4D3A', 1) +
  R(x + 2, 46, w - 4, 8, '#FFF8EC', 1.6) +
  (!S.empty && o.sleep != null
    ? O(x + 10, 42.6, 4.4, SKIN[o.sleep]) +
      P(`M${x + 5.6} 43Q${x + 5} 38 ${x + 10} 38Q${x + 12} 38.4 ${x + 11} 41Q${x + 8} 41 ${x + 5.6} 43Z`, '#3A2230') +
      L(`M${x + 11} 43.4h1.8`, C.ink, 0.7)
    : R(x + 4, 42, 11, 5, '#FFF8EC', 2.2) + R(x + 4, 45, 11, 2.4, '#E7DAE0', 1.2)) +
  P(`M${x + 14} ${!S.empty && o.sleep != null ? 42 : 45}Q${x + w * 0.6} ${!S.empty && o.sleep != null ? 39 : 44} ${x + w - 3} 45V54H${x + 14}Z`, c) +
  P(`M${x + 14} 50H${x + w - 3}V54H${x + 14}Z`, dk(c, 0.18));
export const shelf = (x: number, y: number, w: number, n = 1, seed = 1) => {
  let s = '';
  const cs = [C.frame, C.gold, C.teal, '#F7B7C4', '#FFF8EC', '#5E7FB8'];
  for (let j = 0; j < n; j++) {
    const yy = y + j * 11;
    s += R(x, yy + 9, w, 1.6, '#7A4430');
    let xx = x + 1.5,
      i = seed + j;
    while (xx < x + w - 4) {
      const bw = 2 + ((i * 7) % 3) * 0.7,
        bh = 5 + ((i * 5) % 4);
      s += R(xx, yy + 9 - bh, bw, bh, cs[(i * 5 + j) % 6]);
      xx += bw + (i % 4 == 0 ? 3 : 0.4);
      i++;
    }
  }
  return s;
};
export const fridge = (x: number, c = '#BFE6E8') =>
  R(x, 26, 13, 32, c, 1.8) +
  R(x + 7, 26, 6, 32, dk(c, 0.12), 1.8) +
  R(x, 37, 13, 1, dk(c, 0.35)) +
  R(x + 2, 31, 1.2, 4, C.ink) +
  R(x + 2, 40, 1.2, 5, C.ink) +
  R(x + 6, 29, 3, 3, C.frame, 0.4);
export const kitchen = (x: number, w: number, c: string) =>
  R(x, 40, w, 18, c, 1) +
  R(x, 38.4, w, 2.4, '#FFF8EC') +
  R(x + w / 2, 41.4, 0.8, 15, dk(c, 0.3)) +
  R(x + w / 2 - 4, 46, 2, 1.2, C.gold) +
  R(x + w / 2 + 3, 46, 2, 1.2, C.gold) +
  R(x, 56, w, 2, dk(c, 0.4)) +
  L(`M${x} 18H${x + w}`, C.ink, 1) +
  [0.2, 0.5, 0.8]
    .map(
      (t, i) =>
        R(x + w * t - 0.4, 18, 0.9, 4, C.ink) +
        [O(x + w * t, 24.6, 3.4, C.frame), R(x + w * t - 3, 22, 6, 4.6, C.ink, 1.2), El(x + w * t, 24.4, 2, 3.2, C.gold)][i],
    )
    .join('') +
  R(x + 3, 33, 8, 5.4, C.ink, 1) +
  L(`M${x + 11} 34h3`, C.ink, 1.4) +
  L(`M${x + 5} 30q1.4 -2 0 -4M${x + 8.4} 30q1.4 -2 0 -4`, '#FFF8EC', 0.9);
export const rug = (x: number, w: number, c: string) => El(x + w / 2, 58.6, w / 2, 2.2, c) + El(x + w / 2, 58.6, w / 2 - 4, 1.2, lt(c, 0.35));
export const tv = (x: number, y: number, w = 18) =>
  R(x, y, w, 11, C.ink, 1) +
  R(x + 1, y + 1, w - 2, 8.6, '#5BC7D6') +
  P(`M${x + 1} ${y + 9.6}L${x + w * 0.4} ${y + 4}L${x + w * 0.7} ${y + 9.6}Z`, '#FFF8EC') +
  O(x + w * 0.75, y + 4, 1.4, C.gold);
export const awn = (w: number, a: any, b = '#FFF8EC') => {
  let s = '';
  const n = Math.round(w / 12),
    q = w / n;
  for (let i = 0; i < n; i++) s += P(`M${f1(i * q)} 0H${f1((i + 1) * q)}V9A${f1(q / 2)} 4 0 0 1 ${f1(i * q)} 9Z`, i % 2 ? b : a);
  return R(0, 3, w, 13, C.ink, 0, { opacity: 0.16 }) + s + R(0, 0, w, 2.4, dk(a, 0.3));
};
export const sign = (x: number, y: number, w: number, s: string, bg = C.ink, fg = C.gold) =>
  R(x, y, w, 12, bg, 2.4) +
  R(x + 1.2, y + 1.2, w - 2.4, 9.6, 'none', 1.6, { stroke: fg, 'stroke-width': 0.7 }) +
  T(x + w / 2, y + 9.3, s, 9.4, fg, { a: 'middle', d: 1, ls: 0.4 });
