/** Staff and small jobs shown in the tower. Feet at (0,0). */
import { C } from './tokens';
import { El, L, O, P, R } from './kit';
import { man } from './people';
export const cleaner = () => man(0, 0, { fixed: 1, s: 1, h: 'cap', hc: C.teal, t: C.teal, b: C.ink, pose: 'hold', ex: L('M8 -16L13 -2', C.wood, 1.6) + P('M10 -3h7l1.500 3.500h-10z', C.gold) });
export const tech = () => man(0, 0, { fixed: 1, s: 3, h: 'hat', hc: C.gold, t: C.blue, b: C.ink, pose: 'hold', ex: R(6, -7, 10, 6, C.frame, 1) + L('M8.500 -7q2.500 -3 5 0', C.ink, 1) });
export const desk = () => man(0, 0, { fixed: 1, s: 4, h: 'bun', hc: '#C97B2A', t: C.frame, b: C.ink, pose: 'wave', ex: R(-3, -16, 4, 1.4, C.gold) });
export const manager = () => man(0, 0, { fixed: 1, s: 2, h: 'short', hc: '#2D1B3F', t: C.violet, b: C.ink, pose: 'hold', ex: R(5, -19, 7, 9, C.paper, 1) + L('M6.500 -16.500h4M6.500 -14h4', C.ink, 0.7) });
export const operator = () => man(0, 0, { fixed: 1, s: 5, h: 'hat', hc: C.violet, t: C.violet, b: C.ink, pose: 'hold', ex: L('M-2 -18V-10M2 -18V-10', C.gold, 1) + O(8.6, -17, 1.7, C.gold) });
export const promoter = () => man(0, 0, { fixed: 1, s: 0, h: 'long', hc: '#A8452A', t: C.pink, b: C.teal, pose: 'hold', ex: P('M6 -20.5L13.500 -25V-14.500L6 -18Z', C.gold) + R(4.500, -20.5, 2, 2.600, C.ink, 0.6) + L('M8 -18.500v3', C.ink, 1.200) });
export const guard = () => man(0, 0, { fixed: 1, s: 1, h: 'cap', hc: C.ink, t: '#3A5BA0', b: C.ink, pose: 'hold', ex: P('M-3 -17.500l2.200 -.8 2.200 .8q0 3-2.200 4.200q-2.200-1.200-2.200-4.200z', C.gold) + R(6.500, -17, 6, 2.200, C.ink, 0.8) + P('M12.500 -17.500L16 -19.500V-11.500L12.500 -14.500Z', '#FFE9A8') });
export const mess = () => El(0, -0.5, 13, 2.4, '#8B6B4A', { opacity: 0.6 }) + O(-5, -4, 3.6, '#C98A4B') + P('M1 -1l3 -8 5 1 1 7z', '#F48FA5') + O(-9, -2, 1.8, C.gold) + L('M-13 -10q2 -3 0 -6M0 -13q2 -3 0 -6M12 -11q2 -3 0 -6', '#7D8B3A', 1.2);
export const fault = () => P('M-9 0q2 -5 9 -5t9 5z', '#5BC7D6') + L('M-2 -20v-6h8', '#9AA9B5', 3) + P('M-2 -18q-4 5 0 6.500q4 -1.500 0 -6.500z', '#3FA9C4') + P('M7 -14l3 -5M-9 -13l-4 -3M9 -8l5 -1', 'none', { stroke: C.gold, 'stroke-width': 1.8, 'stroke-linecap': 'round' });
