/** Faces, pins and button icons, as pieces of SVG. */
import { C } from './tokens';
import { G, L, O, P, R, T } from './kit';
export type Mood = 'good' | 'ok' | 'bad';
export const coin = (x: number, y: number, r = 9) =>
  O(x, y + r * 0.12, r, C.goldShade) +
  O(x, y, r, C.gold) +
  O(x, y, r * 0.72, 'none', { stroke: C.goldShade, 'stroke-width': r * 0.12 }) +
  T(x, y + r * 0.48, '$', r * 1.4, '#7A4A05', { a: 'middle', d: 1 });
export const face = (x: number, y: number, r: number, m: Mood) => {
  const c = { good: '#7ED8A4', ok: '#FFD766', bad: '#FF9C8A' }[m];
  const s = {
    good: O(x, y, r, c),
    ok: R(x - r * 0.92, y - r * 0.92, r * 1.84, r * 1.84, c, r * 0.45),
    bad: P(`M${x} ${y - r * 1.15}L${x + r * 1.2} ${y + r * 0.9}H${x - r * 1.2}Z`, c, {
      stroke: c,
      'stroke-width': r * 0.35,
      'stroke-linejoin': 'round',
    }),
  }[m];
  const dy = m === 'bad' ? r * 0.22 : 0;
  return (
    s +
    O(x - r * 0.34, y - r * 0.14 + dy, r * 0.13, C.ink) +
    O(x + r * 0.34, y - r * 0.14 + dy, r * 0.13, C.ink) +
    L(
      {
        good: `M${x - r * 0.42} ${y + r * 0.24}Q${x} ${y + r * 0.72} ${x + r * 0.42} ${y + r * 0.24}`,
        ok: `M${x - r * 0.36} ${y + r * 0.38}H${x + r * 0.36}`,
        bad: `M${x - r * 0.36} ${y + r * 0.7}Q${x} ${y + r * 0.28} ${x + r * 0.36} ${y + r * 0.7}`,
      }[m],
      C.ink,
      r * 0.16,
    )
  );
};
export const star = (x: number, y: number, r: number, f = C.gold) => {
  let d = '';
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / 5,
      q = i % 2 ? r * 0.5 : r;
    d += (i ? 'L' : 'M') + (x + q * Math.cos(a)).toFixed(1) + ' ' + (y + q * Math.sin(a)).toFixed(1);
  }
  return P(d + 'Z', f, { stroke: f, 'stroke-width': r * 0.2, 'stroke-linejoin': 'round' });
};
export const I = {
  build: (x: number, y: number, c: string = C.ink, z = 1) =>
    G(
      x,
      y,
      L('M-9 11V-10M-9 -10H11M-9 -5L-4 -10M7 -10V-4', c, 2.6) +
        R(2.5, -4, 9, 8, c, 1.5) +
        L('M-13 11H-5', c, 2.6) +
        R(-3, 8, 15, 3.4, c, 1) +
        R(0, -0.0, 0, 0, c),
      z,
    ),
  rent: (x: number, y: number, c: string = C.ink, z = 1) =>
    G(
      x,
      y,
      P('M-9 -11H6L10 -7V11H-9Z', c) +
        L('M-5 -5H3M-5 0H1M-5 5H1', C.paper, 1.8) +
        O(7, 6, 6.5, C.gold) +
        T(7, 9.7, '$', 10, C.ink, { a: 'middle', d: 1 }),
      z,
    ),
  staff: (x: number, y: number, c: string = C.ink, z = 1) =>
    G(x, y, P('M-10 -2Q-10 -11 0 -11T10 -2Z', c) + R(-13, -3, 26, 3.4, c, 1.5) + R(-2, -13, 4, 8, c, 1) + P('M-7 2H7V5Q7 12 0 12T-7 5Z', c), z),
  view: (x: number, y: number, c: string = C.ink, z = 1) => G(x, y, P('M0 -11L12 -5L0 1L-12 -5Z', c) + L('M-11 0L0 5.500L11 0M-11 5L0 10.500L11 5', c, 2.4), z),
  goal: (x: number, y: number, c: string = C.ink, z = 1) => star(x, y + 0.5, 11 * z, c),
  wrench: (x: number, y: number, c: string = C.ink, z = 1) =>
    G(
      x,
      y,
      L('M-6 7L3 -2', c, 4) +
        P('M1 -9A6.500 6.500 0 0 0 1 0A6.500 6.500 0 0 0 10 0L5.500 -1L3.800 -2.800L4 -6.500Z', c, { transform: 'rotate(8 4 -4)' }),
      z,
    ),
  up: (x: number, y: number, c: string = C.ink, z = 1) => G(x, y, P('M0 -7L7 4H-7Z', c, { stroke: c, 'stroke-width': 2, 'stroke-linejoin': 'round' }), z),
  lift: (x: number, y: number, c: string = C.ink, z = 1) => G(x, y, R(-8, -10, 16, 20, c, 2) + P('M-4 -1L0 -6L4 -1ZM-4 2L0 7L4 2Z', C.gold), z),
  broom: (x: number, y: number, c: string = C.ink, z = 1) => G(x, y, L('M7 -11L0 1', c, 2.4) + P('M-3 -1L4 3L1 11H-10Q-5 6 -3 -1Z', c), z),
  check: (x: number, y: number, c: string = C.good, z = 1) => L(`M${x - 5 * z} ${y}L${x - 1 * z} ${y + 4 * z}L${x + 6 * z} ${y - 5 * z}`, c, 2.6 * z),
};
export const pin = (x: number, y: number, ic: string, f = C.gold) =>
  G(
    x,
    y,
    P('M-15 -20a15 15 0 1 1 30 0q0 8-10 13l-5 7-5-7q-10-5-10-13z', C.ink, { opacity: 0.25, transform: 'translate(1 2)' }) +
      P('M-15 -20a15 15 0 1 1 30 0q0 8-10 13l-5 7-5-7q-10-5-10-13z', f) +
      ic,
  );
