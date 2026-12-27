import { C } from '../tokens';
import { El, G, L, O, P, R, rad, shell } from '../kit';
import { man } from '../people';
import { ochair, win } from '../furniture';
const strips = (w: number) => {
  let s = '';
  for (let x = 9; x < w - 10; x += 36)
    s += R(x, 3.4, 18, 2, '#FFFDF0') + P(`M${x} 5.4H${x + 18}L${x + 25} 40H${x - 7}Z`, '#FFFDF0', { opacity: 0.16 });
  return s;
};
const PPL = [
  { s: 1, h: 'short', t: '#FFF8EC', b: C.ink },
  { s: 0, h: 'bun', hc: '#A8452A', t: C.gold, b: C.plum },
  { s: 3, h: 'bob', hc: '#2D1B3F', t: C.frame, b: C.plum },
  { s: 4, h: 'scarf', hc: '#7A4FA0', t: '#7A4FA0', b: C.ink },
];
const deskS = (x: number, sc: any) =>
  R(x, 42, 22, 2.6, '#E9C08C', 0.8) +
  R(x + 19, 44, 2.4, 14, '#8A6A6E') +
  R(x + 7, 44.6, 11, 8, '#CFA678', 0.8) +
  R(x + 11, 48, 4, 1, C.ink) +
  R(x + 7, 29.5, 14, 10, C.ink, 1.2) +
  R(x + 8, 30.5, 12, 7.6, sc) +
  R(x + 9.6, 32.2, 6, 1, C.teal) +
  R(x + 9.6, 34.4, 8, 1, C.teal) +
  R(x + 12.6, 39.4, 2.8, 2.4, C.ink);
const deskRow = (x0: any, n: number, v: number) =>
  Array.from({ length: n }, (_, i) => {
    const x = x0 + i * 38;
    return (
      ochair(x, [C.frame, C.gold, C.teal][(i + v) % 3]) +
      man(x + 5, 51.5, { ...PPL[(i + v) % 4], pose: 'type' }) +
      deskS(x + 13, ['#A8F0EC', '#FFE29A', '#F7B7C4'][(i + v) % 3])
    );
  }).join('');
const clock = (x: number) =>
  O(x, 18, 5.4, '#FFF8EC') + O(x, 18, 5.4, 'none', { stroke: C.ink, 'stroke-width': 1 }) + L(`M${x} 14.6V18L${x + 2.6} 19.4`, C.ink, 1);
export const office = (v = 0) => {
  const w = 84,
    a = ['#6FB7C9', '#7F9BD1', '#59A8A0'][v % 3];
  return (
    shell(w, a, '#4A5A8C', { pat: 'pin', fp: 'tile' }) +
    strips(w) +
    win(7, 11, 20, 14, { blind: 4 }) +
    (v % 2
      ? clock(42) + R(56, 11, 20, 13, '#FFF8EC', 1) + L('M59 21l5-5 4 3 5-6', C.frame, 1.3)
      : R(34, 11, 22, 13, '#FFF8EC', 1) + L('M37 21l5-5 5 3 6-6', C.frame, 1.3) + R(63, 11, 8, 9, C.gold, 0.5) + R(73, 13, 7, 9, '#F7B7C4', 0.5)) +
    deskRow(4, 2, v)
  );
};
export const bigoffice = (v = 0) => {
  const w = 168,
    a = ['#7F9BD1', '#59A8A0', '#6FB7C9'][v % 3];
  return (
    shell(w, a, '#4A5A8C', { pat: 'pin', fp: 'tile' }) +
    strips(w) +
    win(8, 11, 24, 15, { blind: 4 }) +
    R(40, 11, 30, 15, '#FFF8EC', 1) +
    L('M44 23l6-5 6 3 10-7', C.frame, 1.4) +
    R(78, 11, 9, 10, C.gold, 0.5) +
    R(89, 13, 9, 10, '#F7B7C4', 0.5) +
    clock(112) +
    deskRow(4, 3, v) +
    man(136, 58, { ...PPL[(v + 3) % 4], s: 2 }) +
    R(120, 42, 30, 2.6, '#7A4430', 1) +
    R(123, 44, 2, 14, '#4A2A24') +
    R(145, 44, 2, 14, '#4A2A24') +
    R(127, 39, 9, 3, '#FFF8EC') +
    G(160, 58, R(-4, -18, 9, 18, '#FFF8EC', 1) + R(-3, -29, 7, 11, '#8ED9E6', 2) + R(-1, -12, 3, 2, C.frame))
  );
};

// The screen light sits above the room's night tint. Match deskRow spacing.
export function standbyScreens(count: number) {
  return Array.from({ length: count }, (_, i) => {
    const x = 31 + i * 38;
    return El(x, 34, 18, 16, rad('#00CEFF', 0.65)) +
      R(x - 6, 30.5, 12, 7.6, '#11A9D8', 0.6, { stroke: '#82F8FF', 'stroke-width': 0.8 }) +
      R(x - 4, 32, 5, 1, '#BFFFFF') + R(x - 4, 34, 8, 1, '#BFFFFF');
  }).join('');
}
