/** Rooms one and two slots wide. */
import { C, SKIN } from '../tokens';
import { El, L, O, P, R, S, clip, dk, lin, lt, rad, shell } from '../kit';
import { cat, dog, kid, man } from '../people';
const row = (n: number, f: (i: number) => string) => Array.from({ length: n }, (_, i) => f(i)).join('');
const glow = (x: number, y: number, r: number, c: string, o = 0.5) => El(x, y, r, r, rad(c, o));
const counter = (x: number, w: number, c: string) => R(x, 42, w, 16, c, 1) + R(x - 1.5, 40, w + 3, 2.8, '#FFF8EC', 1);

// ---------------------------------------------------------------- one slot
export const micro = (v = 0) => {
  const [wall, quilt] = v % 2 ? ['#F2A08A', C.blue] : ['#7FB8C9', C.frame];
  return shell(28, wall, '#9A5B3C', { pat: 'star' }) +
    // A bed under the ceiling, a chair and a lamp below.
    R(2, 21, 24, 2.6, '#7A4430') + R(2, 18, 24, 3.4, '#FFF8EC', 1.2) + R(9, 15.6, 17, 5.4, quilt, 1.8) + R(3, 15.4, 6, 3.4, '#FFF8EC', 1.5) +
    (S.night && !S.empty ? O(6.6, 13, 3.2, SKIN[2]) + P('M3.6 12.6Q4 9.4 7 9.8Q9.6 10.4 9.2 12Q6 11 3.6 12.6Z', C.ink) : '') +
    L('M23 24V57M27 24V57', '#7A4430', 1.3) + row(5, (i) => L(`M23 ${29 + i * 6}H27`, '#7A4430', 1.2)) +
    (S.night ? glow(6, 30, 12, '#FFCD56', 0.8) : '') + P('M3 31h6l1.5 4h-9z', C.gold) + L('M6 24V31', C.ink, 0.7) +
    R(3, 47, 13, 5, quilt, 2) + R(2, 42, 4, 13, dk(quilt, 0.2), 2) + R(4, 52, 1.8, 6, C.ink) + R(13, 52, 1.8, 6, C.ink) +
    man(11, 53, { s: 1, h: 'afro', hc: '#2D1B3F', t: C.gold, b: C.plum, pose: 'sit', z: 0.92, ex: P('M7 -16l6 -1.5v5l-6 1.5z', '#FFF8EC') });
};
export const solo = (v = 0) =>
  shell(28, v % 2 ? '#C9B6E4' : '#9ED0B8', '#6B6480', { pat: 'pin', fp: 'tile' }) + R(5, 3.4, 18, 1.8, '#FFFDF0') +
  R(4, 10, 20, 11, '#C98A4B', 0.8) + row(4, (i) => R(6 + (i % 3) * 6, 11.5 + (i % 2) * 4.5, 4.5, 3.5, ['#FFF8EC', C.gold, C.pink, C.aqua][i], 0.4)) +
  man(10, 54, { s: 3, h: 'bun', hc: '#2D1B3F', t: v % 2 ? C.teal : C.frame, b: C.ink, pose: 'type' }) +
  R(5, 50, 10, 2.6, C.violet, 1) + R(9, 52, 2, 6, C.ink) +
  R(13, 43, 14, 2.6, '#E9C08C', 0.6) + R(24, 45, 2, 13, '#B98A5A') + R(18, 32, 8, 7.5, C.ink, 1) + R(19, 33, 6, 5.3, '#A8F0EC') + R(21, 39, 2, 4, C.ink);
export const supply = () =>
  shell(28, '#A9C6D8', '#6B6480', { fp: 'tile' }) +
  row(2, (i) => R(2, 17 + i * 11, 24, 1.8, '#7A4430') + row(4, (j) => R(3.5 + j * 5.8, 10.5 + i * 11, 4.2, 6.5, [C.teal, C.gold, C.pink, '#FFF8EC'][(i + j) % 4], 1) + R(4.6 + j * 5.8, 8.8 + i * 11, 2, 2, C.ink))) +
  man(18, 57, { s: 4, h: 'cap', hc: C.teal, t: C.teal, b: C.ink, fl: 1 }) +
  L('M8 30L6 54', '#C98A4B', 1.6) + P('M2.5 53H9.5L11 58H1Z', '#FFF8EC') + row(3, (i) => L(`M${4 + i * 2} 54V58`, '#C9D6DE', 0.7)) +
  P('M11 49H20L18.8 58H12.2Z', C.frame) + El(15.5, 49, 4.5, 1.3, '#A8E4EE') + O(14, 47.6, 1.5, '#FFFFFF') + O(17, 47, 1.2, '#FFFFFF');
export const photo = (v = 0) => {
  const c = v % 2 ? C.violet : C.frame;
  return shell(28, '#FFD98A', '#5A3140', { pat: 'dots', fp: 'check' }) +
    R(3, 9, 22, 49, C.ink, 2) + R(4.5, 10.5, 19, 7, '#FFF3BE', 1) + row(4, (i) => O(7 + i * 4.7, 14, 1.4, [C.frame, C.gold, C.teal, C.violet][i])) +
    R(4.5, 19, 19, 38, '#8ED9E6') + (S.frame ? glow(14, 30, 15, '#FFFFFF', 0.95) : '') +
    man(11, 57, { s: 0, h: 'long', hc: '#C97B2A', t: C.gold, b: C.plum }) + man(18, 57, { s: 5, h: 'short', hc: '#2D1B3F', t: C.teal, b: C.plum, fl: 1 }) +
    // The curtain, half drawn.
    row(5, (i) => R(4.5 + i * 1.9, 19, 1.9, 38, i % 2 ? c : lt(c, 0.25))) + R(4.5, 45, 19, 12, dk(c, 0.1)) + R(15, 47, 4, 9, '#FFF8EC', 0.4) + row(3, (i) => R(15.7, 47.7 + i * 2.8, 2.6, 2.2, [C.aqua, C.pink, C.gold][i]));
};
export const jewel = (v = 0) => {
  const g = v % 2 ? ['#FF9CB4', '#F06A8A', '#FFD3DE'] : ['#8EEBF5', '#46C3DA', '#DDFBFF'];
  return shell(28, '#3C2A63', '#2D1B3F', { pat: 'dia', pc: '#4A3678' }) + P('M9 0H19L26 40H2Z', lin('#FFF3BE', '#FFF3BE', true, 0.5, 0.05)) + R(9, 1, 10, 3, C.gold, 1) +
    man(22, 56, { s: 2, h: 'grey', hc: '#fff', t: '#FFF8EC', b: C.ink, fl: 1, z: 0.95 }) +
    glow(11, 31, 13, g[0], 0.7) + P('M4 27L7.5 22.5H14.5L18 27L11 37Z', g[0]) + P('M4 27H18L11 37Z', g[1]) + P('M8 27H14L11 37Z', g[0]) + P('M7.5 22.5L8 27H4Z', g[2]) + P('M11 22.5L14 27H8Z', g[2]) + L(`M18 19v4M16 21h4`, '#FFFFFF', 0.9) +
    R(8, 37, 6, 3, C.gold, 0.6) + counter(3, 22, C.plum) + R(5, 44, 18, 6.5, '#A8E4EE', 0.8) + row(3, (i) => O(8.5 + i * 5.5, 47, 1.9, 'none', { stroke: C.gold, 'stroke-width': 1 }) + O(8.5 + i * 5.5, 44.9, 0.9, [C.frame, C.leaf, C.violet][i]));
};

// ---------------------------------------------------------------- two slots
export const pets = (v = 0) =>
  shell(56, v % 2 ? '#F7C873' : '#8CCFB0', '#C98A5A', { half: '#FFF1D6', hp: 'dots' }) +
  // Fish tank, bird, and a window basket of puppies.
  R(4, 13, 21, 14, C.ink, 1.5) + R(5.3, 14.3, 18.4, 11.4, lin('#5CD3E6', '#2A8DB5')) + O(10, 19, 1.9, C.gold) + P('M8.5 19l-2.5 -1.8v3.6z', C.gold) + O(18, 22, 1.7, C.frame) + P('M19.5 22l2.3 -1.6v3.2z', C.frame) + L('M14 25.5q-2-3 0-6', '#5FBF7A', 1.3) + R(3, 27, 23, 2, '#7A4430') +
  L('M42 0V7', C.goldShade, 1) + P('M34 24V13Q34 7 42 7T50 13V24Z', '#FFF8EC', { opacity: 0.5 }) + El(42, 17, 3, 4, C.leaf) + O(43, 12.6, 2.4, C.leaf) + P('M45 12.4l2.6 1-2.6 1z', C.gold) + O(43.8, 12.2, 0.5, C.ink) + L('M36 21H48', '#7A4430', 1) + row(5, (i) => L(`M${34 + i * 4} ${i % 4 ? 8.5 : 13}V24`, C.goldShade, 0.8)) + R(33, 24, 18, 2, C.goldShade, 1) +
  man(29, 58, { s: 1, h: 'long', hc: '#2D1B3F', t: C.frame, b: C.blue, pose: 'wave' }) +
  dog(14, 58, '#E0A45C') + dog(45, 58, '#FFF8EC') + cat(38, 58, '#5B4A6B') + O(21, 56, 1.9, C.frame);
export const clinic = (v = 0) =>
  shell(56, v % 2 ? '#BFE3F2' : '#C6EBDD', '#8FA3B0', { half: '#FFFFFF', hp: 'tile', fp: 'check' }) + R(8, 3.4, 40, 1.8, '#FFFDF0') +
  // A big smiling tooth on the wall.
  P('M7 12Q7 8 11 8.5Q14 9.8 17 8.5Q21 8 21 12Q21 16 19 19Q18 25 16 25Q15 20 14 20Q13 20 12 25Q10 25 9 19Q7 16 7 12Z', '#FFFFFF') + O(12, 13.5, 0.8, C.ink) + O(16, 13.5, 0.8, C.ink) + L('M12 16Q14 17.8 16 16', C.ink, 0.8) +
  // Lamp arm and chair.
  L('M50 6L42 14L34 17', '#8FA3B0', 1.8) + P('M29 17l8-3 2 5-8 3z', C.gold) + P('M31 21L38 19L42 42H22Z', lin('#FFF3BE', '#FFF3BE', true, 0.55, 0)) +
  P('M14 40L20 38L27 48H41V52H24Z', C.teal) + R(28, 52, 5, 5, '#8FA3B0') + R(22, 56, 17, 2, C.ink, 1) +
  (S.empty ? '' : P('M20 43L26 41L31 47.5L41 47V50H28Z', C.pink) + R(39, 46, 4.5, 2.4, C.ink, 1) + O(18.5, 38, 4.2, SKIN[0]) + P('M14.4 38.5Q13.6 33 18.5 33.5Q22 34 21.5 36Q17 35 14.4 38.5Z', '#A8452A') + O(19.8, 37.4, 0.6, C.ink) + L('M19.6 39.8q1.2 .6 2-.4', C.ink, 0.6)) +
  man(46, 58, { s: 5, h: 'bun', hc: '#2D1B3F', t: '#FFFFFF', b: C.teal, fl: 1, pose: 'hold', ex: L('M8 -16l4 2', '#8FA3B0', 1) });
export const arcade = (v = 0) => {
  const cs = v % 2 ? [C.gold, C.teal, C.frame] : [C.frame, C.violet, C.teal];
  return shell(56, '#2B1D5C', '#1D1233', { pat: 'star', pc: '#4A35A0', fp: 'check' }) + L('M4 6H52', '#FF3D9A', 1.6) + L('M4 9H52', '#05C9F8', 1.2) +
    row(3, (i) => { const x = 4 + i * 17, c = cs[i]; return glow(x + 7, 27, 13, ['#05C9F8', '#FF3D9A', '#5CF2A0'][i], 0.5) + P(`M${x} 58V16Q${x} 13 ${x + 3} 13H${x + 11}Q${x + 14} 13 ${x + 14} 16V58Z`, c) + R(x + 1.5, 15, 11, 4, lt(c, 0.55), 0.8) + R(x + 1.5, 21, 11, 10, C.ink, 0.8) + R(x + 2.5, 22, 9, 8, ['#0B4F7A', '#5A1450', '#0E5A3C'][i]) +
      [O(x + 5, 26, 1.7, C.gold) + O(x + 9, 26, 0.7, '#fff') + O(x + 11, 26, 0.7, '#fff'), P(`M${x + 7} 28.5l-2-2.2 1-1.3 1 .8 1-.8 1 1.3z`, '#fff') + R(x + 4, 23, 1.5, 1.5, '#5CF2A0') + R(x + 8.5, 23.5, 1.5, 1.5, '#5CF2A0'), R(x + 3.5, 27, 3, 1.5, '#fff') + R(x + 7.5, 24.5, 3, 1.5, '#fff') + O(x + 5, 25.2, 0.9, C.frame)][i] +
      P(`M${x - 0.5} 34H${x + 14.5}L${x + 15.5} 38H${x - 1.5}Z`, dk(c, 0.35)) + O(x + 4, 34.5, 1.3, C.gold) + L(`M${x + 4} 36V34.5`, C.ink, 0.9) + O(x + 9, 36, 0.9, '#fff') + O(x + 11.5, 36, 0.9, '#FF3D9A'); }) +
    man(17, 59, { s: 0, h: 'cap', hc: C.gold, t: C.teal, b: C.blue, fl: 1, pose: 'type' }) + man(38, 59, { s: 3, h: 'bob', hc: '#2D1B3F', t: C.pink, b: C.plum, pose: 'type' });
};
export const sushi = (v = 0) =>
  shell(56, v % 2 ? '#2F6F78' : '#A8392F', '#4A2A30', { pat: 'arch', pc: v % 2 ? '#3C818A' : '#BC4A3C', half: '#E9C08C' }) +
  // The great wave, lanterns and the chef.
  R(16, 8, 24, 15, '#FFF1D6', 0.8) + clip(R(16.8, 8.8, 22.4, 13.4, '#fff'), P('M16 23V17Q22 7 29 11Q32 13 29 15Q27 13 25 15Q27 20 40 18V23Z', '#2F77A8') + P('M29 11Q32 13 29 15Q27 13 25 15Q24 11.5 29 11Z', '#FFFFFF') + O(35, 12.5, 2.3, C.frame)) +
  row(2, (i) => (S.night ? glow(8 + i * 40, 14, 12, '#FF8B3C', 0.8) : '') + L(`M${8 + i * 40} 0V7`, C.ink, 0.8) + El(8 + i * 40, 13, 5, 6, C.frame) + R(5.5 + i * 40, 6.6, 5, 1.4, C.ink) + R(5.5 + i * 40, 18, 5, 1.4, C.ink) + L(`M${4 + i * 40} 11h8M${4 + i * 40} 15h8`, dk(C.frame, 0.2), 0.6)) +
  man(28, 55, { s: 4, h: 'cap', hc: '#FFFFFF', t: '#FFFFFF', b: C.ink, pose: 'hold', ex: R(6, -17.5, 5, 1, '#C9D6DE') }) +
  R(3, 41, 50, 17, '#7A4430', 1) + R(1.5, 38.5, 53, 3.2, '#E9C08C', 1) + row(6, (i) => R(6 + i * 8, 44, 0.8, 13, '#5A3140')) +
  row(4, (i) => { const x = 8 + ((i * 13 + S.frame * 3) % 44); return El(x, 38.4, 4, 1.2, ['#FFF8EC', C.gold, C.aqua, C.pink][i]) + (i % 2 ? O(x, 36, 2, C.ink) + O(x, 36, 1.2, '#FFF8EC') + O(x, 36, 0.6, C.frame) : R(x - 2.8, 35.4, 5.6, 2.4, '#FFF8EC', 1.1) + R(x - 3, 34, 6, 2, '#FF8B5C', 1)); });
export const observe = () =>
  shell(56, '#1B2A5E', '#3A3560', { cut: 1 }) + P('M0 0H56V46Q52 8 28 6Q4 8 0 46Z', '#4A5B88') + P('M0 46Q4 8 28 6Q52 8 56 46V52H0Z', lin('#0D1440', '#2C4A8A')) + P('M33 6.5Q47 9 53 30L44 34Q40 16 29 6Z', '#0A0F33') +
  row(14, (i) => O(8 + ((i * 29) % 42), 14 + ((i * 17) % 28), 0.5 + (i % 3) * 0.3, '#FFF3BE')) + O(46, 18, 3.6, '#FFE9A8') + O(47.6, 17, 3, '#0A0F33') + L('M10 22l5-4 6 3 4-5', '#8ED9E6', 0.5) +
  // The telescope on its mount.
  P('M24 58L29 40H33L38 58Z', C.ink) + O(31, 39, 4, C.goldShade) + `<g transform="rotate(-38 31 37)">${R(14, 32.5, 34, 9, '#FFF8EC', 1.5) + R(14, 37.5, 34, 4, '#D9C6D0', 1.5) + R(44, 31, 5, 12, C.gold, 1) + R(20, 32.5, 2.5, 9, C.gold) + R(8, 34.5, 7, 5, C.ink, 1)}</g>` +
  man(10, 58, { s: 3, h: 'bun', hc: '#2D1B3F', t: C.violet, b: C.ink }) + kid(46, 58, { s: 2, h: 'short', hc: '#3A2230', t: C.gold, b: C.blue, fl: 1, pose: 'wave' });
