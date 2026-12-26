/** Elevator shafts and cabins. A cell is one slot wide and one floor tall. */
import { C } from './tokens';
import { L, O, P, R, S, pat, rad } from './kit';
export const car = (c: string) =>
  (S.night ? O(14, 34, 34, rad('#FFD36B', 0.45)) : '') +
  R(1.5, 5, 25, 56, C.goldShade, 3) +
  R(1.5, 5, 25, 54, C.gold, 3) +
  R(4, 9, 20, 48, '#FFF3D0', 2) +
  R(4, 41, 20, 1.3, C.goldShade) +
  R(13.2, 0, 1.6, 6, C.ink) +
  c +
  R(4, 55.4, 20, 2.6, C.goldShade);
/** One floor of shaft. "bay": elevators stop here. "skip": they pass behind brick. */
export const cell = (kind: 'bay' | 'skip') =>
  kind === 'skip'
    ? R(0, 0, 28, 68, C.brick) + R(0, 0, 28, 68, pat('brick', C.brickLine)) + R(0, 0, 2, 68, C.brickLine) + R(26, 0, 2, 68, C.brickLine)
    : R(0, 0, 28, 68, C.shaft) +
      R(2, 0, 1.3, 68, C.shaftRail) +
      R(24.7, 0, 1.3, 68, C.shaftRail) +
      L('M14 0V68', '#6E5A88', 0.9) +
      L('M4 2L24 31M24 31L4 60', '#44305F', 1.2) +
      P('M3.5 58V22Q3.5 15 14 15T24.5 22V58', 'none', { stroke: C.goldShade, 'stroke-width': 1.7 }) +
      R(3, 57.6, 22, 2.4, C.gold) +
      O(14, 9, 2.3, C.gold);
