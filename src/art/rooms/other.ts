import { C } from '../tokens';
import { El, G, L, O, P, R, S, rad, lin, shell } from '../kit';
import { man } from '../people';
import { cone } from '../furniture';
export const door2 = (v = 0) => {
  const w = 56;
  return (
    shell(w, '#F6D7A0', '#FFF8EC', { pat: 'arch', pc: '#FAE6C2', fp: 'check' }) +
    cone(28, 12, 54, 40, 0.3) +
    R(14, 13, 38, 45, C.ink, 3) +
    R(16.4, 15.4, 33.2, 42.6, S.night ? '#3C3A7E' : '#BDEBEE', 2) +
    R(32, 15, 2, 43, C.ink) +
    R(28.6, 36, 1.6, 8, C.gold, 0.8) +
    R(35.8, 36, 1.6, 8, C.gold, 0.8) +
    L('M19 32l7-12M37 34l8-13', '#fff', 1.6, { opacity: 0.7 }) +
    [-14, -7, 0, 7, 14].map((d) => O(33 + d, 8.5, 1.8, C.gold)).join('') +
    man(8, 58, { s: 2, h: 'cap', hc: C.frame, t: C.frame, b: C.ink, pose: 'wave' })
  );
};
export const door1 = () => {
  const w = 28;
  return (
    shell(w, '#F6D7A0', '#FFF8EC', { pat: 'arch', pc: '#FAE6C2', fp: 'check' }) +
    R(3, 13, 22, 45, C.ink, 3) +
    R(5.4, 15.4, 17.2, 42.6, S.night ? '#3C3A7E' : '#BDEBEE', 2) +
    R(19, 36, 1.6, 8, C.gold, 0.8) +
    L('M8 34l8-13', '#fff', 1.6, { opacity: 0.7 }) +
    [7, 14, 21].map((x) => O(x, 8.5, 1.8, C.gold)).join('')
  );
};
export const closet = () =>
  shell(28, '#99756E', '#72474C') +
  R(3, 5, 22, 47, '#694758', 1) +
  R(4, 6, 20, 44, '#815D61') +
  // Recessed shelves with canvas bins and folded linens.
  [17, 30].map(y => R(3, y, 22, 4, '#543548') + R(3, y, 22, 2, '#C89470')).join('') +
  [5, 15].map(x => R(x, 9, 8, 8, '#CAA784', 1) + R(x + 2, 11, 4, 1.6, '#76545A', 0.8)).join('') +
  [0, 1, 2].map(i => R(5, 27.5 - i * 2.5, 12 - i, 2.5, i === 1 ? '#95AEAA' : '#ECD3AB', 1)).join('') +
  R(19, 22, 4, 8, '#A4C4BA', 1) +
  R(5, 42, 11, 15, '#BC8362', 1) +
  R(9, 42, 3, 15, '#DEB88A') +
  L('M22 34L20 54', '#F2CCA1', 1.5) +
  P('M17 51H23L25 58H15Z', '#D99B57') +
  R(17, 50, 6, 2, C.ink);
export const empty = (w = 96) =>
  R(0, 0, w, 62, '#D8C3B4') +
  Array.from({ length: Math.round(w / 16) + 1 }, (_, i) => R(i * 16 - 1.2, 0, 2.4, 54, '#B99A86')).join('') +
  R(0, 0, w, 3, '#B99A86') +
  R(0, 26, w, 2, '#B99A86') +
  R(0, 54, w, 8, '#A88672') +
  R(0, 0, w, 3.4, C.ink, 0, { opacity: 0.2 }) +
  (w < 56
    ? ''
    : R(6, 50, 14, 4, '#E9C08C') +
      R(8, 46, 14, 4, '#D9A066') +
      R(6, 54, 14, 4, '#D9A066') +
      G(w - 10, 58, P('M-4 -9H4L3 0H-3Z', C.gold) + L('M-4 -9Q0 -16 4 -9', C.ink, 0.9)));
export const boxes = (x: number, n = 2) =>
  G(
    x,
    58,
    R(-9, -9, 14, 9, '#D9A066', 0.8) +
      R(-3.5, -9, 2.6, 9, '#F1D3A3') +
      (n > 1 ? R(-7, -17, 11, 8, '#E9C08C', 0.8) + R(-3, -17, 2.2, 8, '#FFF1D6') : '') +
      (n > 2 ? R(6, -7, 9, 7, '#C98A4B', 0.8) : ''),
  );
export const leak = (x: number) =>
  L(`M0 7H${x + 16}`, '#9AA9B5', 3) +
  R(x - 2.5, 4.6, 5, 5.4, '#6C7D8A', 1) +
  P(`M${x - 2} 10q-1 6-4 11q3 1 5-2q1 5 3 3q3 1 3-4q-3-4-3-8z`, '#5BC7D6') +
  [-5, 4, 9].map((d, i) => P(`M${x + d} ${28 + i * 5}q-2.4 4 0 4.6q2.4-.6 0-4.6z`, '#3FA9C4')).join('') +
  El(x, 58.6, 20, 2.2, '#5BC7D6') +
  El(x - 5, 58.2, 8, 0.9, '#DFF6F6');
export const night = (w: number, on: boolean, lx?: number) =>
  on
    ? R(0, 0, w, 62, '#2A1650', 0, { opacity: 0.09 }) + El(lx || w / 2, 28, w * 0.55, 34, rad('#FFB348', 0.34))
    : R(0, 0, w, 62, lin('#130D39', '#002855', true, 0.84, 0.66)) +
      El(w * 0.55, 31, w * 0.45, 34, rad('#008CFF', 0.26));
