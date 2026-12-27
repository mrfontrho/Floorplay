/** The second set of rooms: three for every star level. */
import { C, SKIN } from '../tokens';
import { El, G, L, O, P, R, S, clip, dk, lin, lt, pat, rad, shell } from '../kit';
import { cat, dog, kid, man } from '../people';
import { awn, bed, flamp, pend, pic, plant, rug, sofa, win } from '../furniture';
const counter = (x: number, w: number, c: string) => R(x, 42, w, 16, c, 1) + R(x - 1.5, 40, w + 3, 2.8, '#FFF8EC', 1);
const row = (n: number, f: (i: number) => string) => Array.from({ length: n }, (_, i) => f(i)).join('');
const glow = (x: number, y: number, r: number, c: string, o = 0.5) => El(x, y, r, r, rad(c, o));

// ---------------------------------------------------------------- one star
export const kiosk = (v = 0) =>
  shell(28, v % 2 ? '#F2A08A' : '#8FC7C0', '#9A5B3C', { pat: 'pin' }) +
  row(3, (i) => R(3, 17 + i * 7, 7, 5.6, [C.frame, C.gold, C.violet][(i + v) % 3], 0.6) + R(4, 18.4 + i * 7, 4, 1, '#FFF8EC')) +
  man(17, 56, { s: 4, h: 'grey', hc: '#fff', t: C.gold, b: C.ink }) +
  counter(3, 22, v % 2 ? C.teal : C.frame) +
  row(3, (i) => R(5 + i * 6.4, 45, 5, 7, ['#FFF8EC', C.gold, '#F7B7C4'][i], 0.5) + R(6 + i * 6.4, 46.4, 3, 2.2, [C.blue, C.frame, C.violet][i])) +
  R(18, 36.6, 7, 3.4, '#FFF8EC', 0.5) + R(18, 35.4, 7, 1.4, C.ink, 0.5) +
  awn(28, v % 2 ? C.violet : C.blue);

export const shared = (v = 0) => {
  const wall = v % 2 ? '#8E9BD8' : '#F0AE5E';
  const bunk = (y: number, c: string) => R(4, y, 27, 4, '#FFF8EC', 1.4) + R(12, y - 1.4, 19, 5, c, 1.6) + R(5, y - 2.6, 7, 3.6, '#FFF8EC', 1.6) + R(3, y + 4, 29, 2, '#7A4430');
  return shell(84, wall, '#8B4D3A', { pat: v % 2 ? 'star' : 'dots' }) +
    R(3, 14, 2.4, 44, '#7A4430') + R(30, 14, 2.4, 44, '#7A4430') + bunk(27, C.teal) + bunk(48, C.frame) +
    row(4, (i) => R(27, 30 + i * 5, 4, 1.2, '#C98A4B')) +
    (S.night && !S.empty ? O(8.6, 23.4, 3.2, SKIN[1]) + O(8.6, 44.4, 3.2, SKIN[4]) : '') +
    L('M36 7Q58 14 82 6', C.ink, 0.7) + row(5, (i) => P(`M${40 + i * 9} ${9 + (i % 4 ? 1 : 0)}h5l-2.500 5z`, [C.frame, C.gold, C.teal, C.pink, C.violet][i])) +
    pic(38, 18, 9, 10, 'cat') + pic(66, 17, 11, 9, 'sun') +
    rug(36, 44, lt(wall, 0.45)) + sofa(39, 38, C.violet) +
    man(48, 53, { s: 1, h: 'afro', hc: '#2D1B3F', t: C.gold, b: C.blue, pose: 'sit' }) +
    man(66, 53, { s: 0, h: 'long', hc: '#C97B2A', t: C.teal, b: C.plum, pose: 'sit', fl: 1 }) +
    man(35, 58, { s: 5, h: 'short', hc: '#2D1B3F', t: C.frame, b: C.ink, pose: 'hold', ex: R(6, -18, 4, 4.5, '#FFF8EC', 0.8) });
};

export const storage = (v = 0) =>
  shell(112, '#C9CEDB', '#6B6480', { half: '#AEB4C6', fp: 'tile' }) +
  row(4, (i) => {
    const x = 5 + i * 21, c = [C.frame, C.gold, C.teal, C.blue][(i + v) % 4], open = i === 2;
    return R(x - 1, 13, 20, 45, dk(c, 0.45), 1) +
      (open
        ? R(x + 1, 15, 16, 43, '#4A3A52') + R(x + 2, 45, 9, 13, '#C98A4B', 0.6) + R(x + 5.600, 45, 2, 13, '#E9C08C') + R(x + 3, 35, 8, 10, '#D9A066', 0.6) + R(x + 12, 49, 4.500, 9, C.pink, 0.6) + R(x + 1, 15, 16, 6, c)
        : R(x + 1, 15, 16, 43, lin(lt(c, 0.12), dk(c, 0.12))) + row(8, (j) => R(x + 1, 20 + j * 5, 16, 1, dk(c, 0.28))) + R(x + 7, 50, 4, 4.500, C.ink, 1) + O(x + 9, 52, 0.8, C.gold));
  }) +
  row(3, (i) => R(12 + i * 32, 3.500, 16, 2, '#FFFDF0')) +
  L('M94 57V30H91', C.ink, 1.6) + R(93, 55.400, 16, 1.800, C.ink, 0.8) + O(96, 58, 1.800, C.ink) + O(106, 58, 1.800, C.ink) +
  R(96, 43, 12, 12, '#C98A4B', 0.8) + R(101, 43, 2.200, 12, '#E9C08C') + R(97, 34, 9, 9, '#D9A066', 0.8) + R(100.600, 34, 1.800, 9, '#F1D3A3');

// ---------------------------------------------------------------- two stars
export const workshop = () =>
  shell(28, '#F2D9A8', '#6B6480', { fp: 'tile' }) +
  R(3, 9, 22, 21, '#C98A4B', 1) + R(3, 9, 22, 21, pat('dots', '#A8703A')) +
  L('M7 13V24', '#8FA3B0', 1.800) + P('M4.800 14a2.600 2.600 0 1 1 4.400 0l-1-2.200h-2.400z', '#C9D6DE') +
  R(12, 17, 1.800, 10, '#7A4430') + R(9.800, 13, 6.200, 4.200, C.ink, 0.8) + L('M20 12V20', '#C9D6DE', 1.300) + R(18.700, 19, 2.600, 6.500, C.frame, 1) +
  man(13, 57, { s: 1, h: 'cap', hc: C.gold, t: C.teal, b: C.ink, pose: 'hold' }) +
  R(2, 43, 24, 3, '#9A5B3C', 0.8) + R(4, 46, 2.400, 12, '#5A3140') + R(21.600, 46, 2.400, 12, '#5A3140') +
  R(6, 52, 13, 6, C.frame, 1) + R(10, 50.400, 5, 2, C.ink, 0.8) + O(22, 41, 2.200, '#8FA3B0') + O(22, 41, 0.8, C.ink) + R(3.500, 40.600, 6, 2.200, '#C9D6DE', 0.8);

export const bakery = (v = 0) => {
  const loaf = (x: number, y: number, c = '#D98E12') => El(x, y, 3.600, 2.400, c) + L(`M${x - 1.4} ${y - 1.4}l.8 2M${x + 0.8} ${y - 1.6}l.8 2`, '#FFE3B0', 0.7);
  return shell(56, v % 2 ? '#A9DDE8' : '#F7C9D4', '#9A5B3C', { half: '#FFF8EC', hp: 'tile', fp: 'check' }) +
    R(4, 17, 25, 1.600, '#7A4430') + R(4, 27, 25, 1.600, '#7A4430') +
    row(3, (i) => loaf(8.500 + i * 8, 14.700) + loaf(8.500 + i * 8, 24.700, '#B9702A')) +
    R(33, 17, 20, 25, '#8A6A6E', 2) + R(35, 24, 16, 11, '#3A2230', 1.400) + glow(43, 31, 11, '#FF8B3C', 0.9) + loaf(40, 32.500) + loaf(47, 32.500) +
    row(3, (i) => O(38 + i * 5, 20.600, 1.100, C.gold)) +
    man(23, 57, { s: 3, h: 'hat', hc: '#FFF8EC', t: '#FFF8EC', b: C.ink, pose: 'hold', ex: El(9, -17, 4, 2.200, '#D98E12') }) +
    counter(4, 48, v % 2 ? C.blue : C.leaf) + R(8, 45, 40, 9, '#FFF1D6', 1) +
    row(5, (i) => (i % 2 ? O(12 + i * 8, 50.500, 2.600, '#B9702A') + O(12 + i * 8, 50.500, 0.9, '#FFF1D6') : P(`M${9 + i * 8} 52.500h6l-1-4q-2-2-4 0z`, C.pink) + O(12 + i * 8, 46.800, 1, C.frame))) +
    G(49, 40, R(-3, -2, 6, 2, '#FFF8EC', 0.8) + P('M-3 -2h6v-3q-3-2-6 0z', '#F48FA5') + O(0, -7, 1, C.frame));
};

export const loft = (v = 0) => {
  const art = v % 2 ? [C.teal, C.gold, C.violet] : [C.frame, C.blue, C.gold];
  return shell(112, '#C97A5E', '#8A6A6E', { pat: 'brick', pc: '#B5674D' }) +
    win(8, 7, 38, 30, { fr: C.ink }) + R(20, 7, 1.200, 30, C.ink) + R(33, 7, 1.200, 30, C.ink) +
    R(76, 9, 22, 17, C.ink, 0.6) + R(77.200, 10.200, 19.600, 14.600, '#FFF8EC') + O(83, 17, 4.600, art[0]) + R(86, 13, 8, 8, art[1], 0, { opacity: 0.85 }) + L('M79 22q8-9 16-2', art[2], 1.500) +
    // The painting in progress.
    L('M60 58L67 24M80 58L71 24M69 30V56', '#7A4430', 1.800) + R(56, 20, 25, 21, '#FFF8EC', 0.6) + R(56, 20, 25, 21, 'none', 0.6, { stroke: '#D9C6B0', 'stroke-width': 0.8 }) +
    clip(R(57, 21, 23, 19, '#fff'), P('M57 40V32Q64 24 70 32T80 29V40Z', art[1]) + O(73, 26, 3.200, art[0]) + P('M57 40V36Q66 32 80 37V40Z', art[2])) + R(54, 41, 29, 1.800, '#7A4430') +
    man(47, 58, { s: 0, h: 'bun', hc: '#C97B2A', t: '#FFF8EC', b: C.blue, pose: 'hold', ex: L('M8 -16L12 -21', '#7A4430', 1.200) + O(12.300, -21.300, 1.200, art[0]) }) +
    // A sculpture on its plinth, and paint pots.
    R(90, 44, 13, 14, '#FFF8EC', 0.8) + R(98, 44, 5, 14, '#E7DAE0') + P('M92 44Q89 34 96 32Q92 26 98 25Q105 28 100 33Q106 38 101 44Z', '#C9D6DE') + O(97.500, 36, 1.800, '#8FA3B0') +
    row(4, (i) => R(10 + i * 7, 52, 5.600, 6, ['#C9D6DE', '#E7DAE0'][i % 2], 0.6) + R(10 + i * 7, 51, 5.600, 1.800, [C.frame, C.gold, C.teal, C.violet][i], 0.6)) +
    L('M27 51.500l3-9M29 51.500l1-10', '#7A4430', 1) + row(6, (i) => O(50 + i * 6.400, 59 + (i % 2), 1 + (i % 3) * 0.4, [C.frame, C.gold, C.teal][i % 3])) + cat(36, 58, '#2D1B3F');
};

// ---------------------------------------------------------------- three stars
export const daycare = () =>
  shell(84, '#BFE6E8', '#F2C98A', { half: '#FFE29A', hp: 'dots' }) +
  row(4, (i) => L(`M${10 + i * 3} 32A${20 - i * 3} ${20 - i * 3} 0 0 1 ${50 - i * 3} 32`, [C.frame, C.gold, C.leaf, C.violet][i], 2.900)) +
  O(9, 32, 4, '#FFFDF4') + O(14, 33, 3, '#FFFDF4') + O(47, 33, 3.400, '#FFFDF4') + O(52, 32, 3.400, '#FFFDF4') +
  pic(62, 11, 14, 11, 'sun', C.gold) + rug(8, 50, C.teal) +
  row(3, (i) => R(7 + i * 6.400, 52, 6, 6, [C.frame, C.gold, C.blue][i], 0.8)) + row(2, (i) => R(10.200 + i * 6.400, 46, 6, 6, [C.leaf, C.violet][i], 0.8)) + P('M12.500 46l4-5 4 5z', C.frame) +
  kid(31, 58, { s: 1, h: 'afro', hc: '#2D1B3F', t: C.gold, b: C.blue, pose: 'wave' }) +
  kid(44, 58, { s: 4, h: 'bob', hc: '#D98E12', t: C.frame, b: C.plum, pose: 'walk' }) +
  O(53, 55, 3.200, C.frame) + P('M49.900 54.500q3-2 6.200 0v1.600q-3 1.600-6.200 0z', '#FFF8EC') +
  man(65, 58, { s: 2, h: 'long', hc: '#3A2230', t: C.leaf, b: C.ink, fl: 1, pose: 'wave' }) +
  R(74, 40, 8, 18, '#FFF8EC', 1) + row(3, (i) => R(75, 42 + i * 5.400, 6, 4, [C.pink, C.aqua, C.gold][i], 0.8));

export const club = (v = 0) => {
  const a = v % 2 ? '#05C9F8' : '#FF3D9A', b = v % 2 ? '#FFC23C' : '#7A5CFF';
  return shell(112, '#2A1650', '#1D1233', { pat: 'star', pc: '#432A78' }) +
    row(4, (i) => P(`M${20 + i * 24} 0h4L${[8, 40, 66, 92][i] + 20} 52H${[8, 40, 66, 92][i]}Z`, lin([a, b][(i + S.frame) % 2], [a, b][(i + S.frame) % 2], true, 0.65, 0.05))) +
    row(9, (i) => R(3 + i * 12, 53, 11, 7, [a, b, '#43295C'][(i + S.frame) % 3], 0.8, { opacity: 0.85 })) +
    L('M56 0V9', '#C9D6DE', 0.8) + O(56, 15, 6.500, '#C9D6DE') + clip(O(56, 15, 6.500, '#fff'), row(4, (i) => R(49, 9 + i * 3.600, 14, 0.7, '#7A6A9A') + R(50 + i * 3.600, 8, 0.7, 14, '#7A6A9A')) + R(51, 11, 3, 3, '#fff') + R(58, 16, 2.600, 2.600, a)) +
    row(2, (i) => G(7 + i * 90, 58, R(-4, -24, 13, 24, C.ink, 1.400) + O(2.500, -17, 3.400, '#5B4A6B') + O(2.500, -7.500, 4.800, '#5B4A6B') + O(2.500, -7.500, 1.800, a))) +
    man(31, 56, { s: 3, h: 'cap', hc: a, t: C.gold, b: C.ink, pose: 'hold' }) + R(19, 41, 27, 17, C.ink, 1.400) + R(19, 41, 27, 2, b, 1) + O(26, 40.600, 3.400, '#5B4A6B') + O(39, 40.600, 3.400, '#5B4A6B') + L('M24 53v-4M28 53v-7M32 53v-5M36 53v-8M40 53v-3', a, 2) +
    man(60, 58, { s: 0, h: 'long', hc: '#C97B2A', t: C.frame, b: C.gold, pose: 'wave' }) +
    man(74, 58, { s: 1, h: 'afro', hc: '#2D1B3F', t: C.teal, b: '#FFF8EC', pose: 'walk', fl: 1 }) +
    man(87, 58, { s: 5, h: 'bun', hc: '#2D1B3F', t: C.pink, b: C.violet, pose: 'wave', fl: 1 });
};

export const hotel = (v = 0) => {
  const [p, q, c] = v % 2 ? ['#59A8A0', '#F2D9A8', C.gold] : ['#D8788A', '#F2D9A8', C.teal];
  const lamp = (x: number) => (S.night ? glow(x, 41, 15, '#FFCD56', 0.8) : '') + R(x - 3.500, 48, 7, 10, '#7A4430', 0.8) + P(`M${x - 3} 41h6l1.200 4.500h-8.400z`, C.gold);
  return shell(140, p, '#7A3B4A', { pat: 'dia' }) + R(94, 0, 46, 52, q) + R(94, 0, 46, 52, pat('stripe', lt(q, 0.4))) + R(94, 0, 46, 14, lin(C.ink, C.ink, true, 0.3, 0)) + R(92, 0, 3, 58, dk(p, 0.45)) +
    win(8, 11, 18, 19, { cur: c }) + pic(35, 12, 16, 11, 'sea', C.gold) + rug(30, 44, lt(p, 0.45)) +
    bed(28, 42, c, { sleep: S.night ? 2 : null }) + lamp(20) + lamp(78) +
    man(84, 58, { s: 4, h: 'bob', hc: '#A8452A', t: C.frame, b: C.ink, pose: 'wave', fl: 1 }) +
    // The front desk half: a bellhop, a luggage cart and a key rack.
    R(100, 11, 17, 14, '#7A4430', 1) + row(6, (i) => L(`M${103 + (i % 3) * 5.500} ${14 + Math.floor(i / 3) * 6}v3`, C.gold, 1.300)) +
    man(108, 56, { s: 1, h: 'cap', hc: C.frame, t: C.frame, b: C.ink }) + R(98, 42, 20, 16, '#7A4430', 1) + R(96.500, 40, 23, 2.800, '#FFF8EC', 1) + P('M112 40a3 3 0 0 1 6 0z', C.gold) + O(115, 36.600, 0.8, C.goldShade) +
    L('M122 56V28Q129 21 136 28V56', C.goldShade, 1.600) + R(121, 55, 16, 2, C.goldShade, 0.8) + O(124, 58.200, 1.500, C.ink) + O(134, 58.200, 1.500, C.ink) + R(123, 44, 12, 11, C.blue, 1.200) + R(127, 42.400, 4, 2, C.ink, 0.6) + R(124, 36, 9, 7, C.pink, 1.200);
};

// ---------------------------------------------------------------- four stars
export const hub = () =>
  shell(56, '#59A8A0', '#4A5A8C', { pat: 'pin', fp: 'tile' }) + R(6, 3.400, 44, 1.800, '#FFFDF0') +
  R(12, 9, 32, 19, C.ink, 1.400) + R(13.400, 10.400, 29.200, 16.200, '#DFF6F6') + row(4, (i) => R(17 + i * 4, 23 - i * 2.400, 2.800, 2 + i * 2.400, [C.teal, C.gold, C.frame, C.violet][i])) + O(37, 17, 4, C.gold) + P('M37 17V13A4 4 0 0 1 40.800 18Z', C.frame) +
  man(13, 53, { s: 3, h: 'bob', hc: '#2D1B3F', t: C.gold, b: C.plum, pose: 'sit' }) + man(43, 53, { s: 0, h: 'short', hc: '#A8452A', t: '#FFF8EC', b: C.ink, pose: 'sit', fl: 1 }) +
  R(9, 52, 9, 2, C.frame, 1) + R(12.600, 54, 1.800, 4, C.ink) + R(38, 52, 9, 2, C.frame, 1) + R(41.600, 54, 1.800, 4, C.ink) +
  El(28, 44.600, 14, 2.600, '#FFF8EC') + R(26.600, 45, 2.800, 12, '#8A6A6E') + R(22, 57, 12, 1.400, '#8A6A6E', 0.7) + R(24, 41, 7, 2.600, C.ink, 0.6) + R(33, 40.400, 2.600, 3.400, C.frame, 0.6);

export const spa = () =>
  shell(140, '#7FC4B8', '#C9A27A', { half: '#F2EADB', hp: 'tile' }) +
  R(8, 8, 50, 21, '#E9D9BE', 2) + P('M8 29V20Q20 12 30 20T58 17V29Z', '#8FBF9A') + O(46, 14, 3.600, C.gold) +
  row(3, (i) => L(`M${66 + i * 2.600} 58V${10 + i * 5}`, '#6FA05A', 2) + El(68 + i * 2.600, 14 + i * 6, 4.500, 1.700, '#4E8A52', { transform: `rotate(-28 ${68 + i * 2.6} ${14 + i * 6})` }) + El(64 + i * 2.600, 22 + i * 6, 4.500, 1.700, '#5F9C57', { transform: `rotate(28 ${64 + i * 2.6} ${22 + i * 6})` })) +
  // The hot tub, with two bathers up to their shoulders.
  G(0, 2, man(22, 58, { s: 5, h: 'bun', hc: '#2D1B3F', t: SKIN[5], b: C.ink, fixed: true }) + man(43, 58, { s: 0, h: 'grey', hc: '#fff', t: SKIN[0], b: C.ink, fl: 1, fixed: true })) +
  R(7, 47, 52, 13, '#9A5B3C', 2) + row(7, (i) => R(13 + i * 7, 48, 0.9, 11, '#7A4430')) + R(5, 44, 56, 4.500, '#5BC7D6', 2) + R(8, 44.600, 50, 1.200, '#DFF6F6', 0.6) + row(4, (i) => O(15 + i * 12, 45.600, 1.500, '#FFFFFF', { opacity: 0.8 })) +
  row(3, (i) => L(`M${16 + i * 17} ${27 - S.frame * 1.5}q3-3 0-6t0-6`, '#FFFFFF', 1.700, { opacity: 0.55 })) +
  // The massage table.
  R(80, 45, 40, 4, '#FFF8EC', 1.800) + R(84, 49, 2.400, 9, '#7A4430') + R(114, 49, 2.400, 9, '#7A4430') + R(80, 47, 40, 1.400, '#E7DAE0') +
  (S.empty ? '' : O(86, 40.600, 4, SKIN[3]) + P('M82 40.500Q82 35.800 86.500 36.200Q90.500 37 89.800 39.500Q86 38 82 40.500Z', '#2D1B3F') + P('M90 45Q91 39 98 39.500L118 42V45Z', '#FFF8EC') + P('M102 45L102.500 40L118 42V45Z', C.teal)) +
  man(127, 58, { s: 2, h: 'bun', hc: '#3A2230', t: '#FFF8EC', b: C.teal, pose: 'hold', fl: 1 }) +
  R(84, 23, 34, 1.600, '#7A4430') + row(4, (i) => R(87 + i * 8, 18, 5, 5, [C.pink, '#FFF8EC', C.aqua, C.gold][i], 1)) + row(3, (i) => (S.night ? glow(91 + i * 10, 11, 8, '#FFCD56', 0.8) : '') + R(89.500 + i * 10, 11, 3, 4, '#FFF8EC', 0.6) + P(`M${91 + i * 10} 7.500q1.800 2 0 3.500q-1.800-1.500 0-3.500z`, C.gold)) + R(86, 15, 28, 1, '#7A4430');

export const tv = (v = 0) => {
  const set = v % 2 ? ['#2F77A8', C.gold] : ['#7A4FA0', C.frame];
  return shell(196, '#3B3560', '#2D2648', { pat: 'pin', pc: '#4A4378' }) +
    // The lit set.
    R(34, 7, 92, 46, dk(set[0], 0.3), 2) + R(36, 9, 88, 42, lin(lt(set[0], 0.25), set[0])) + clip(R(40, 12, 80, 26, '#fff', 2), R(40, 12, 80, 26, '#8ED9E6') + P('M40 38V26h8v-6h9v9h7V17h10v12h8v-8h11v7h9V18h9v11h9v9z', '#5E9FB8') + O(108, 18, 3.400, C.gold)) +
    R(30, 54, 100, 6, set[1], 1) + R(30, 54, 100, 1.400, lt(set[1], 0.4)) +
    row(4, (i) => P(`M${40 + i * 25} 5h7L${54 + i * 25} 50H${32 + i * 25}Z`, lin('#FFF3BE', '#FFF3BE', true, 0.42, 0))) + R(26, 3, 110, 1.600, C.ink) + row(4, (i) => R(39 + i * 25, 2, 9, 5, C.ink, 1) + R(40 + i * 25, 6, 7, 1.400, '#FFF3BE')) +
    man(64, 55, { s: 1, h: 'long', hc: '#2D1B3F', t: C.gold, b: C.ink }) + man(94, 55, { s: 4, h: 'short', hc: '#D98E12', t: '#FFF8EC', b: C.ink, fl: 1 }) +
    P('M50 42H110L105 55H55Z', '#FFF8EC') + P('M50 42H110L109 45H51Z', set[1]) + R(76, 38, 6, 4, C.ink, 0.6) + O(80, 49.500, 3, set[0]) +
    // Camera and crew.
    L('M140 40L133 58M142 40V58M144 40L151 58', C.ink, 1.700) + R(134, 27, 17, 11, C.ink, 1.600) + R(127, 29, 8, 7, '#5B4A6B', 1) + O(127.500, 32.500, 2.600, '#8ED9E6') + R(138, 22, 9, 5, C.ink, 2) + O(148, 29.600, 1.200, S.frame ? '#FF3B3B' : '#8A2A2A') +
    man(159, 58, { s: 3, h: 'cap', hc: C.teal, t: C.frame, b: C.blue, pose: 'hold', fl: 1 }) +
    R(168, 12, 22, 20, C.ink, 1.400) + row(4, (i) => R(169.500 + (i % 2) * 10, 13.500 + Math.floor(i / 2) * 9, 9, 7.600, [set[0], C.gold, '#8ED9E6', C.frame][i], 0.6)) + R(166, 42, 26, 3, '#8A6A6E', 0.8) + row(5, (i) => O(170 + i * 4.500, 41, 1.200, [C.frame, C.gold, C.good][i % 3])) + R(168, 45, 2.200, 13, C.ink) + R(188, 45, 2.200, 13, C.ink) +
    // The audience waits on the left.
    row(2, (i) => R(3 + i * 13, 48, 11, 10, C.frameShade, 1.600)) + man(9, 53, { s: 5, h: 'grey', hc: '#fff', t: C.violet, b: C.ink, pose: 'sit' }) + man(22, 53, { s: 2, h: 'bob', hc: '#3A2230', t: C.pink, b: C.ink, pose: 'sit' });
};

// ---------------------------------------------------------------- five stars
export const data = () =>
  shell(112, '#24345E', '#1B2444', { fp: 'tile' }) + row(4, (i) => R(8 + i * 27, 3, 18, 1.800, '#BFF6FF')) + P('M0 8H112V11H0Z', '#4A5B88') + row(5, (i) => L(`M${12 + i * 21} 11q3 4 0 8`, [C.gold, C.frame, C.aqua][i % 3], 1.300)) +
  row(4, (i) => {
    const x = 5 + i * 20 + (i > 1 ? 24 : 0);
    return glow(x + 8, 36, 20, '#00CEFF', 0.35) + R(x, 17, 17, 41, C.ink, 1.400) + row(6, (j) => R(x + 1.800, 19.500 + j * 6.200, 13.400, 4.600, '#3A4A78', 0.6) + row(4, (k) => O(x + 4 + k * 2.600, 21.800 + j * 6.200, 0.75, ['#5CF2A0', '#5CF2A0', '#62F6FF', C.gold][(i * 3 + j * 5 + k * 7 + S.frame * 2) % 4])) + R(x + 13, 20.800 + j * 6.200, 1.200, 2, (i + j + S.frame) % 3 ? '#62F6FF' : C.frame));
  }) +
  man(56, 58, { s: 5, h: 'bun', hc: '#2D1B3F', t: '#FFF8EC', b: C.blue, pose: 'hold', ex: R(6, -19, 7, 5, C.ink, 0.6) + R(6.800, -18.300, 5.400, 3.500, '#62F6FF') });

export const aquarium = () => {
  const fish = (x: number, y: number, c: string, z = 1, flip = false) => `<g transform="translate(${x + S.frame * (flip ? -1.5 : 1.5)} ${y}) scale(${flip ? -z : z} ${z})">${P('M-5 0L-9 -3.500V3.500Z', dk(c, 0.15)) + El(0, 0, 6, 3.400, c) + P('M-1 -3Q1 0 -1 3', 'none', { stroke: '#FFF8EC', 'stroke-width': 1.2 }) + O(3.4, -0.8, 0.8, C.ink)}</g>`;
  return shell(168, '#1C3F66', '#2A2350', {}) + R(4, 5, 160, 41, C.ink, 3) + R(6, 7, 156, 37, lin('#35C3E0', '#1463A0'), 2) +
    clip(R(6, 7, 156, 37, '#fff', 2),
      row(4, (i) => P(`M${20 + i * 38} 7h12L${22 + i * 38} 44H${2 + i * 38}Z`, '#FFFFFF', { opacity: 0.1 })) + P('M6 44V39Q34 34 60 39T112 38T162 38V44Z', '#F2D9A8') +
      row(5, (i) => L(`M${14 + i * 35} 41q-4-6 0-10t0-9`, ['#2F8F6B', '#5FBF7A'][i % 2], 2.400)) + P('M44 40q-6-10 1-12q0-6 5-4q6-2 5 4q7 3 1 12z', C.pink) + P('M126 41q-2-9 3-10l1-6 3 6 4-5 0 7q6 1 3 8z', C.frame) +
      fish(28, 16, C.gold) + fish(38, 27, C.frame, 0.8) + fish(72, 34, C.gold, 0.7, true) + fish(118, 15, C.frame, 0.9, true) + fish(150, 26, C.gold, 1, true) +
      // The shark everyone came for.
      G(88 + S.frame * 2, 21, P('M-22 0Q-6 -9 14 -4Q22 -2 24 1Q14 7 -4 6Q-14 5 -22 0ZM-20 0L-29 -8L-26 0L-29 7ZM-2 -6L-6 -14L6 -6Z', '#7C93AD') + P('M-6 5Q8 7 23 1.500Q12 3 0 2Z', '#E6EEF2') + O(16, -1.200, 1, C.ink) + L('M9 -2v4M6.500 -2v4', '#5A6F88', 0.8)) +
      row(6, (i) => O(20 + i * 26, 14 + ((i * 11) % 20), 1.100, '#FFFFFF', { opacity: 0.7 })) + P('M14 7h9L12 44H3Z', '#FFFFFF', { opacity: 0.16 })) +
    glow(84, 50, 60, '#35C3E0', 0.28) +
    man(26, 59, { s: 2, h: 'bob', hc: '#3A2230', t: C.gold, b: C.ink }) + kid(39, 59, { s: 2, h: 'bun', hc: '#3A2230', t: C.frame, b: C.blue, pose: 'wave' }) +
    man(102, 59, { s: 1, h: 'short', hc: '#2D1B3F', t: C.teal, b: C.ink, fl: 1 }) + kid(114, 59, { s: 0, h: 'short', hc: '#C97B2A', t: C.gold, b: C.plum, fl: 1, pose: 'wave' }) + man(146, 59, { s: 4, h: 'grey', hc: '#fff', t: C.pink, b: C.plum, fl: 1 });
};

export const mansion = () =>
  shell(196, '#8E2F4B', '#5A3140', { half: '#6A2238', pat: 'arch', pc: '#A23C59' }) +
  row(2, (i) => win(8 + i * 30, 7, 22, 35, { fr: C.gold, cur: C.goldShade })) +
  // Grand piano.
  P('M12 45Q12 36 24 36Q31 36 33 42Q38 45 47 45V49H12Z', C.ink) + P('M16 36L38 25L43 44', C.ink) + R(36, 45, 12, 2.400, '#FFF8EC') + R(14, 49, 2.400, 9, C.ink) + R(41, 49, 2.400, 9, C.ink) +
  man(56, 54, { s: 3, h: 'bun', hc: '#2D1B3F', t: C.gold, b: C.ink, pose: 'type', fl: 1 }) + R(51, 53, 10, 2, C.gold, 1) + R(55, 55, 2, 3, C.ink) +
  // Fireplace with the family portrait.
  pic(83, 6, 22, 16, 'sun', C.gold) + R(75, 26, 38, 4, '#FFF8EC', 1) + R(78, 30, 32, 28, '#EADFD2') + R(84, 36, 20, 22, '#3A2230', 1.400) + glow(94, 50, 17, '#FF8B3C', 0.95) + P(`M88 57Q86 49 91 45Q92 49 ${94 + S.frame} 42Q96 48 98 46Q102 51 100 57Z`, C.frame) + P('M91 57Q90 52 94 49Q98 53 97 57Z', C.gold) + R(86, 56, 16, 2.400, '#7A4430', 1) + row(2, (i) => R(78 + i * 29, 21, 3, 5, C.goldShade, 0.6) + P(`M${79.5 + i * 29} 16q2 2.500 0 4.500q-2-2 0-4.500z`, C.gold)) +
  rug(112, 58, C.goldShade) + sofa(118, 44, C.teal) +
  man(130, 53, { s: 4, h: 'long', hc: '#D98E12', t: '#FFF8EC', b: C.violet, pose: 'sit' }) + man(149, 53, { s: 1, h: 'grey', hc: '#fff', t: C.blue, b: C.ink, pose: 'sit', fl: 1 }) + dog(107, 58, '#FFF8EC') +
  // Chandelier over the sofa.
  L('M140 0V6', C.goldShade, 1.200) + glow(140, 13, 30, '#FFE299', 0.5) + row(7, (i) => L(`M140 6Q${128 + i * 4} 6 ${128 + i * 4} 12`, C.goldShade, 1) + O(128 + i * 4, 13.500, 1.900, '#FFFDF0')) +
  // Columns, a statue and a tree.
  row(2, (i) => R(68 + i * 47, 0, 5, 58, '#F2EADB') + R(66.500 + i * 47, 0, 8, 3, C.gold) + R(66.500 + i * 47, 55, 8, 3, C.gold) + R(71 + i * 47, 3, 2, 52, '#D9C6B0')) +
  R(170, 46, 12, 12, '#FFF8EC', 0.8) + P('M172 46Q171 38 174 36Q172 30 176 29Q181 30 179 36Q182 38 181 46Z', '#C9D6DE') + O(176.300, 28, 3.200, '#C9D6DE') + plant(188, 58, 1.150, '#2F8F6B', C.gold) + flamp(166, C.gold) + pend(183, C.gold, 7);
