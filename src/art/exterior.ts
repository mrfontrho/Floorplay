/** Everything outside the rooms. */
import { C, SLOT, FLOOR } from './tokens';
import { G, L, O, P, R, S, dk, lt, rad } from './kit';
import { man } from './people';
export const tree = (x: number, y: number, z = 1, c = '#2F8F6B') =>
  G(
    x,
    y,
    R(-1.8, -18, 3.6, 18, '#7A4430') +
      O(0, -32, 14, c) +
      O(-9, -24, 9.5, c) +
      O(9, -25, 10, c) +
      P('M-6 -19Q8 -16 13 -38Q22 -30 18 -20Q10 -12 -6 -19Z', dk(c, 0.22)) +
      O(-5, -38, 4, lt(c, 0.22)),
    z,
  );
export const lampP = (x: number, y: number) =>
  (S.night ? O(x, y - 44, 26, rad('#FFD36B', 0.55)) : '') +
  R(x - 1.2, y - 42, 2.4, 42, C.ink) +
  R(x - 3, y - 2, 6, 2, C.ink) +
  O(x, y - 45, 5, S.night ? '#FFF1B8' : '#FFF8EC') +
  R(x - 4, y - 41.4, 8, 1.8, C.ink);
export const bike = (x: number, y: number) =>
  G(
    x,
    y,
    O(-9, -6, 5.4, 'none', { stroke: C.ink, 'stroke-width': 1.5 }) +
      O(9, -6, 5.4, 'none', { stroke: C.ink, 'stroke-width': 1.5 }) +
      L('M-9 -6L-4 -14H5L9 -6M-4 -14L1 -6L5 -14M5 -14L4 -18H7', C.frame, 1.6) +
      R(-7.4, -16.4, 6, 2, C.ink, 1) +
      R(-15, -20, 10, 8, C.gold, 1),
  );
export const stairs = (ground: any, n = 3) => {
  let s = '';
  for (let i = 0; i < n; i++) {
    const y = ground - 6 - i * FLOOR;
    s +=
      [0.25, 0.5, 0.75].map((t) => L(`M${-2 - 13 * t} ${y - 34 * t}v-9M${-15 + 13 * t} ${y - 34 - 34 * t}v-9`, '#5C4676', 0.9)).join('') +
      L(`M-2 ${y}L-15 ${y - 34}L-2 ${y - FLOOR}`, C.ink, 2.6) +
      L(`M-2 ${y - 9}L-15 ${y - 43}L-2 ${y - FLOOR - 9}`, '#5C4676', 1.1) +
      R(-18, y - 35, 9, 2.4, C.ink) +
      R(-9, y - FLOOR - 1, 9, 2.4, C.ink);
  }
  return G(-7, 0, s);
};
export const roof = (x0: number, y: number, o: { slots?: number; shafts?: number[]; tank?: number | null } = {}) => {
  const TW = (o.slots || 12) * SLOT;
  let s =
    R(x0 - 12, y - 6, TW + 24, 8, C.frame, 1.5) + R(x0 - 12, y - 6, TW + 24, 1.6, C.frameLight, 0.8) + R(x0 - 12, y, TW + 24, 2.4, C.frameShade, 1);
  (o.shafts || []).forEach((c) => {
    s += G(
      x0 + c * SLOT,
      y - 6,
      R(-5, -28, 38, 28, '#FBE3BE') +
        R(20, -28, 13, 28, '#E8BE93') +
        R(-8, -32, 44, 5, C.frame, 1) +
        R(3, -19, 13, 19, C.teal, 1) +
        R(13, -10, 1.4, 3, C.gold) +
        R(22, -21, 8, 7, S.night ? C.gold : '#8ED9E6', 1),
    );
  });
  if (o.tank != null)
    s += G(
      x0 + o.tank * SLOT,
      y - 6,
      L('M-13 0L-10 -22M13 0L10 -22M-12 -8L11 -16M12 -8L-11 -16', C.ink, 1.8) +
        R(-15, -46, 30, 25, '#C97B4A', 2) +
        R(4, -46, 11, 25, '#A85B3E', 2) +
        [-9, -3, 3, 9].map((a) => R(a, -46, 0.8, 25, '#8B4D3A')).join('') +
        R(-15, -40, 30, 1.5, C.ink) +
        R(-15, -28, 30, 1.5, C.ink) +
        P('M-18 -46L0 -58L18 -46Z', C.teal) +
        P('M0 -58L18 -46H4Z', dk(C.teal, 0.25)),
    );
  return s;
};
export const crane = (x: number, y: number, jib: any, h: number) => {
  let s = '';
  const n = Math.round(h / 18);
  for (let i = 0; i < n; i++) s += L(`M-5 ${-i * 18}L5 ${-i * 18 - 18}M5 ${-i * 18}L-5 ${-i * 18 - 18}`, C.goldShade, 1.6);
  const t = -n * 18;
  s +=
    L(`M-5 0V${t}M5 0V${t}`, C.gold, 2.6) +
    L(`M-24 ${t}H${jib + 8}`, C.gold, 3) +
    L(`M-5 ${t - 12}H6L${jib} ${t - 2}M0 ${t - 12}L-22 ${t - 1}`, C.gold, 1.8);
  for (let a = 12; a < jib - 14; a += 20) s += L(`M${a} ${t}L${a + 10} ${t - 10 + (a / jib) * 7}L${a + 20} ${t}`, C.goldShade, 1.2);
  return G(x, y, s + R(-28, t, 12, 13, C.ink, 1.5) + R(-8, t, 16, 14, C.frame, 2) + R(0, t + 3, 7, 7, '#BDEBEE', 1));
};
export const house = (x: number, g: any, w: number, h: number, c: string, rf: any) => {
  let s = R(x, g - h, w, h, c) + R(x + w * 0.72, g - h, w * 0.28, h, dk(c, 0.12));
  s += rf
    ? P(`M${x - 4} ${g - h}L${x + w / 2} ${g - h - rf}L${x + w + 4} ${g - h}Z`, '#8E5A7A') +
      P(`M${x + w / 2} ${g - h - rf}L${x + w + 4} ${g - h}H${x + w * 0.72}Z`, '#77486A')
    : R(x - 3, g - h - 5, w + 6, 6, '#8E5A7A');
  for (let yy = g - h + 12; yy < g - 40; yy += 28)
    for (let xx = x + 9; xx < x + w - 14; xx += 20)
      s += R(xx - 1.5, yy - 1.5, 13, 17, '#FFF8EC', 1) + R(xx, yy, 10, 14, '#8ED9E6') + R(xx, yy + 8, 10, 6, '#BDEBEE');
  return s + R(x + w * 0.3, g - 28, 15, 28, C.teal, 2) + O(x + w * 0.3 + 12, g - 14, 1.2, C.gold);
};
/** Roof garden from x1 to x2, with the people on the deck standing around x = deck. */
export function garden(x1: number, x2: number, deck = (x1 + x2) / 2) {
  let s = G(
    x1,
    -6,
    R(-14, -9, 30, 9, '#FFF8EC', 1.5) +
      R(-14, -4, 30, 4, '#D8C3B4') +
      tree(1, -7, 0.68) +
      O(-9, -11, 4, '#24765A') +
      O(11, -11, 4.5, '#2F8F6B') +
      O(12, -13, 1.5, '#F48FA5'),
  );
  const m = (x1 + x2) / 2;
  s +=
    G(
      deck - 6,
      -6,
      L('M-11 0L6 -9M-8 -9L8 0M-10 -5L-16 -17', C.ink, 1.6) +
        L('M-15 -16L-8 -6L7 -6', C.teal, 3) +
        man(-3, -2, { s: 0, h: 'hat', hc: C.gold, t: C.frame, b: '#FFF8EC', pose: 'sit', z: 0.9 }),
    ) + man(deck + 16, -6, { s: 3, h: 'bun', hc: '#2D1B3F', t: C.gold, b: C.teal, pose: 'hold' });
  s +=
    L(`M${x1 - 6} -36Q${m} -18 ${x2} -40`, C.ink, 0.9) +
    [0.15, 0.3, 0.45, 0.6, 0.75, 0.9]
      .map((t, i) => {
        const x = x1 - 6 + (x2 - x1 + 6) * t,
          y = (1 - t) ** 2 * -36 + 2 * t * (1 - t) * -18 + t * t * -40;
        return (S.night ? O(x, y + 3, 9, rad('#FFD36B', 0.7)) : '') + O(x, y + 2.6, 2.4, i % 2 ? C.gold : '#FFFDF0');
      })
      .join('');
  return s;
}
