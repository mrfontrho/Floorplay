import { C } from '../tokens';
import { El, Fl, G, L, O, P, R, S, dk, lt, pat, rad, shell } from '../kit';
import { cat, dog, kid, man } from '../people';
import { bed, chair, cone, fridge, flamp, pend, pic, plant, rug, shelf, sofa, table, win } from '../furniture';
const nst = (x: number) => (S.night ? El(x + 3, 44, 17, 18, rad('#FFCD56', 0.95)) : '') + R(x, 48, 7, 10, '#7A4430', 0.8) + P(`M${x + 0.5} 42h6l1.2 4h-8.4z`, C.gold) + R(x + 3, 46, 1, 2, C.ink);
const music = () =>
  pend(24, C.gold, 8) +
  R(8, 40, 34, 4, C.ink, 1) +
  R(8, 30, 34, 11, '#3A2230', 2) +
  R(10, 40, 30, 2.2, '#FFF8EC') +
  [13, 17, 23, 27, 31].map((x) => R(x, 40, 1.4, 1.3, C.ink)).join('') +
  R(10, 44, 2.4, 14, C.ink) +
  R(38, 44, 2.4, 14, C.ink) +
  man(50, 53, { s: 5, h: 'afro', hc: '#2D1B3F', t: C.frame, b: C.gold, pose: 'type', fl: 1 }) +
  R(46, 52, 10, 2, C.frame, 1) +
  R(50, 54, 2, 4, C.ink) +
  L('M20 26q2-5 5-5M31 24q1-5 4-6', C.gold, 1) +
  O(20, 26.6, 1.5, C.gold) +
  O(31, 24.6, 1.5, C.gold) +
  R(66, 14, 22, 14, '#FFF8EC', 1) +
  O(72, 21, 4.6, C.ink) +
  O(72, 21, 1.5, C.frame) +
  O(82, 21, 4.6, C.ink) +
  O(82, 21, 1.5, C.teal) +
  shelf(64, 32, 26, 1, 5) +
  G(
    76,
    58,
    El(0, -6, 6, 6, C.frame) +
      El(0, -13, 4.4, 4.4, C.frame) +
      O(0, -8, 1.8, C.ink) +
      R(-0.9, -27, 1.8, 14, '#7A4430') +
      R(-1.6, -29, 3.2, 3.4, C.ink, 0.6),
  ) +
  cat(89, 58, '#FFF8EC');
export const studio = (v = 0) => {
  const w = 56,
    a = ['#7DB7C9', '#C79BD6', '#F3B6C0', '#F0AE5E', '#F2A08A', '#B9CE86'][v % 6],
    p = ['star', 'pin', 'dia', 'arch', 'dots', 'leaf'][v % 6];
  let s = shell(w, a, '#9A5B3C', { pat: p });
  if (v % 3 == 0)
    return (
      s +
      win(33, 12, 16, 18, { cur: v ? C.teal : C.frame }) +
      pic(9, 14, 14, 11, v ? 'cat' : 'sea') +
      rug(6, 44, lt(a, 0.45)) +
      bed(4, 34, [C.gold, '#7A4FA0'][v % 2], { sleep: S.night ? v % 4 : null }) +
      (S.night ? nst(42) : man(46, 58, { s: v ? 5 : 0, h: 'bob', hc: v ? '#2D1B3F' : '#C8502B', t: v ? C.gold : C.frame, b: C.plum, pose: 'wave' }))
    );
  if (v % 3 == 1)
    return (
      s +
      pic(9, 12, 12, 14, 'abs') +
      shelf(26, 14, 22, 1, v) +
      rug(4, 40, lt(a, 0.45)) +
      sofa(5, 34, C.teal) +
      man(17, 53, { s: v == 1 ? 1 : 4, h: v == 1 ? 'afro' : 'grey', hc: v == 1 ? '#2D1B3F' : '#fff', t: C.gold, b: '#2F77A8', pose: 'sit' }) +
      cat(31, 48.6, v == 1 ? '#3A2230' : '#E0A45C') +
      flamp(47, C.frame)
    );
  return (
    s +
    win(8, 12, 16, 18, { cur: C.teal }) +
    pic(31, 13, 10, 10, 'cat') +
    rug(4, 34, lt(a, 0.4)) +
    table(26, 24, '#9A5B3C', 13) +
    R(33, 33, 12, 9, C.ink, 1) +
    R(34, 34, 10, 6.6, '#A8F0EC') +
    chair(14, C.gold) +
    man(21, 50, { s: v == 2 ? 3 : 2, h: v == 2 ? 'bun' : 'short', hc: '#2D1B3F', t: C.frame, b: C.plum, pose: 'type' }) +
    plant(7, 58, 0.7)
  );
};
export const family = (v = 0) => {
  const w = 84,
    q = [
      ['#F6C667', '#EE8E86', C.teal],
      ['#8FC7C0', '#F2A08A', C.frame],
      ['#F3B6C0', '#8E9BD8', '#7A4FA0'],
      ['#F2D9A8', '#8FBF9A', '#2F77A8'],
      ['#BFD9E8', '#C79BD6', C.gold],
    ][v % 5];
  let s =
    shell(w, q[1], '#8B4D3A', { pat: 'dots' }) +
    R(0, 0, 38, 52, q[0]) +
    R(0, 0, 38, 52, pat('tile', lt(q[0], 0.45))) +
    R(0, 52, 38, 10, '#FFF8EC') +
    R(0, 52, 38, 10, pat('check', C.frame)) +
    R(0, 0, w, 3.4, C.ink, 0, { opacity: 0.2 }) +
    R(37, 0, 2.6, 52, dk(q[1], 0.35));
  s +=
    fridge(3) +
    R(17, 40, 19, 18, q[2], 1) +
    R(17, 38.4, 19.5, 2.4, '#FFF8EC') +
    R(17, 56, 19, 2, dk(q[2], 0.4)) +
    R(26, 41.5, 0.8, 14, dk(q[2], 0.3)) +
    L('M17 16H36', C.ink, 1) +
    [
      [21, C.frame],
      [31, C.gold],
    ]
      .map(([x, c]: any) => R(x - 0.4, 16, 0.9, 4, C.ink) + O(x, 23, 3.3, c))
      .join('') +
    R(18, 33.5, 8, 5, C.ink, 1) +
    L('M20 31q1.4-2 0-4M23.5 31q1.4-2 0-4', '#FFF8EC', 0.9);
  s +=
    pend(61, C.gold, 9) +
    rug(44, 34, lt(q[1], 0.4)) +
    (v > 2
      ? win(68, 12, 12, 15, { cur: v > 3 ? C.frame : '#FFF8EC' }) + pic(42, 13, 9, 9, 'abs')
      : pic(42, 13, 9, 9, 'cat') + pic(70, 12, 10, 12, 'sun')) +
    table(50, 22, '#9A5B3C', 12) +
    El(61, 43.6, 4.6, 1.3, '#FFF8EC') +
    P('M57.5 43Q61 37 64.5 43Z', C.frame) +
    chair(43, C.gold) +
    Fl(80, chair(0, C.gold)) +
    (v == 3
      ? dog(47, 58) + man(75.5, 50, { s: 4, h: 'long', hc: '#D98E12', t: C.frame, b: C.plum, pose: 'sit', fl: 1 })
      : kid(48.5, 49, {
          s: [2, 1, 4, 0, 3][v % 5],
          h: ['bob', 'afro', 'short', 'bob', 'bun'][v % 5],
          hc: v == 2 ? '#D98E12' : '#2D1B3F',
          t: [C.teal, C.gold, C.frame, C.teal, '#FFF8EC'][v % 5],
          b: C.plum,
          pose: 'sit',
        }) +
        man(75.5, 50, {
          s: [0, 1, 2, 4, 3][v % 5],
          h: ['cap', 'afro', 'bun', 'long', 'short'][v % 5],
          hc: ['#E9543A', '#2D1B3F', '#3A2230', '#D98E12', '#2D1B3F'][v % 5],
          t: ['#2F77A8', C.gold, '#7A4FA0', C.frame, C.teal][v % 5],
          b: C.plum,
          pose: 'sit',
          fl: 1,
        }));
  return (
    s +
    man(35, 58, {
      s: [2, 1, 4, 0, 3][v % 5],
      h: ['bun', 'long', 'short', 'cap', 'grey'][v % 5],
      hc: ['#2D1B3F', '#2D1B3F', '#D98E12', '#7A4FA0', '#FFF8EC'][v % 5],
      t: ['#FFF8EC', '#F48FA5', C.gold, '#FFF8EC', C.frame][v % 5],
      b: [C.frame, C.plum, C.teal, '#2F77A8', C.ink][v % 5],
      pose: 'hold',
      fl: 1,
      z: 0.96,
    })
  );
};
export const corner = (v = 0) => {
  const w = 112;
  if (v % 2)
    return (
      shell(w, '#5E4B9A', '#8B4D3A', { pat: 'dia', pc: '#7461B4' }) +
      music() +
      flamp(103, C.frame)
    );
  return (
    shell(w, '#F2A08A', '#A85B3E', { pat: 'dots' }) +
    win(9, 12, 20, 20, { cur: C.teal }) +
    win(83, 12, 20, 20, { cur: C.teal }) +
    pic(40, 13, 14, 12, 'sea') +
    pic(57, 15, 9, 9, 'abs', C.gold) +
    rug(22, 62, '#8FC7C0') +
    sofa(32, 42, C.teal) +
    man(45, 53, { s: 1, h: 'afro', hc: '#2D1B3F', t: C.gold, b: '#2F77A8', pose: 'sit' }) +
    man(60, 53, { s: 0, h: 'long', hc: '#D98E12', t: '#7A4FA0', b: C.ink, pose: 'sit', fl: 1 }) +
    flamp(80) +
    dog(93, 58) +
    plant(10, 58, 0.9) +
    plant(106, 58, 0.75)
  );
};
export const pent = () => {
  const w = 168;
  return (
    shell(w, '#2F6E8C', '#5A3140', { pat: 'arch', pc: '#3C7D9B' }) +
    win(6, 8, 34, 34, { fr: C.gold }) +
    win(46, 8, 34, 34, { fr: C.gold }) +
    rug(14, 66, '#E9B44C') +
    sofa(24, 46, C.frame) +
    man(38, 53, { s: 3, h: 'long', hc: '#2D1B3F', t: C.gold, b: C.ink, pose: 'sit' }) +
    man(56, 53, { s: 4, h: 'short', hc: '#D98E12', t: '#FFF8EC', b: C.plum, pose: 'sit', fl: 1 }) +
    L('M100 0V6', C.ink, 1) +
    cone(100, 12, 46, 38) +
    [-12, -6, 0, 6, 12].map((d) => O(100 + d, 13, 2.3, '#FFFDF0') + L(`M100 6Q${100 + d} 5 ${100 + d} 11`, C.goldShade, 1)).join('') +
    P('M86 40Q86 30 98 30Q104 30 106 36Q110 39 118 39V44H86Z', C.ink) +
    P('M90 30L112 20L117 38', C.ink) +
    R(108, 40, 12, 2.4, '#FFF8EC') +
    R(88, 44, 2.4, 14, C.ink) +
    R(112, 44, 2.4, 14, C.ink) +
    man(128, 54, { s: 1, h: 'bun', hc: '#2D1B3F', t: C.frame, b: C.ink, pose: 'type', fl: 1 }) +
    R(123, 53, 10, 2, C.gold, 1) +
    R(127, 55, 2, 3, C.ink) +
    pic(136, 10, 24, 18, 'sun', C.gold) +
    shelf(138, 30, 22, 1, 2) +
    R(138, 41, 24, 17, '#7A4430', 1) +
    plant(8, 58, 1) +
    cat(80, 58, '#FFF8EC')
  );
};
