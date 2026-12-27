/** Elevator shafts and cabins. A cell is one slot wide and one floor tall. */
import { C } from './tokens';
import { L, O, P, R, S, pat, rad, lin } from './kit';
export const car = (c: string) =>
  (S.night ? O(14, 34, 34, rad('#FFD36B', 0.45)) : '') +
  R(1.5, 5, 25, 56, C.goldShade, 3) +
  R(1.5, 5, 25, 54, C.gold, 3) +
  R(4, 9, 20, 48, lin('#FFFAC8', '#F69E36'), 2) +
  P('M5 33L20 10H23L5 42Z', '#FFF9D0', { opacity: 0.58 }) +
  R(8, 7, 12, 2, '#FFFFE3', 1) +
  R(4, 41, 20, 1.3, C.goldShade) +
  R(13.2, 0, 1.6, 6, C.ink) +
  c +
  R(4, 55.4, 20, 2.6, C.goldShade);
/** One floor of shaft. "bay": elevators stop here. "skip": they pass behind brick. */
export const cell = (kind: 'bay' | 'skip') =>
  kind === 'skip'
    ? R(0, 0, 28, 68, C.brick) + R(0, 0, 28, 68, pat('brick', C.brickLine)) + R(0, 0, 2, 68, C.brickLine) + R(26, 0, 2, 68, C.brickLine)
    : R(0, 0, 28, 68, lin('#102634', '#285353', false)) +
      R(2, 0, 1, 68, '#B26A41') + R(25, 0, 1, 68, '#B26A41') +
      P('M4 58V25A10 10 0 0 1 24 25V58Z', lin('#16403F', '#0C1D29'), { stroke: '#FFB13C', 'stroke-width': 1.5 }) +
      L('M14 58V16M4 27Q14 27 14 36Q14 27 24 27M6 20L14 30L22 20M5 57L10 51L14 57L18 51L23 57', '#EFAD49', 1.1) +
      R(3, 57.6, 22, 2.4, C.gold) +
      O(14, 8, 7, rad('#FFB63C', 0.6)) + O(14, 8, 2.4, '#FFED9B');
