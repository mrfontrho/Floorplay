import { C, SKIN } from '../tokens';
import { El, G, L, O, P, R, clip, shell } from '../kit';
import { man } from '../people';
import { awn, shelf, table } from '../furniture';
const counter = (x: number, w: number, c: string) => R(x, 42, w, 16, c, 1) + R(x - 1.5, 40, w + 3, 2.8, '#FFF8EC', 1);
const screen = (w = 192) =>
  shell(w, '#4A2A6B', '#2D1B3F', { pat: 'star', pc: '#6A4A92' }) +
  R(8, 8, 92, 40, C.ink, 2) +
  R(11, 11, 86, 34, '#FFE3B0', 1) +
  clip(
    R(11, 11, 86, 34, '#fff'),
    P('M11 45V34Q34 22 54 32T97 28V45Z', C.frame) + O(76, 22, 6, '#fff') + P('M30 45V28l6-6 6 6v17z', C.ink) + R(34, 30, 3, 3, C.gold),
  ) +
  P('M97 11L186 20V24L97 45Z', '#FFE3B0', { opacity: 0.16 }) +
  R(0, 0, 8, 52, C.frameShade) +
  [2, 5].map((x) => R(x, 0, 1, 52, C.frame)).join('') +
  [112, 128, 144, 160]
    .map(
      (x, i) =>
        R(x, 40 - i * 1.4, 11, 18 + i * 1.4, C.frameShade, 2.4) +
        O(x + 4, 36 - i * 1.4, 4.6, SKIN[i]) +
        P(
          `M${x - 1} ${36 - i * 1.4}Q${x - 1} ${30 - i * 1.4} ${x + 4} ${30 - i * 1.4}T${x + 9} ${36 - i * 1.4}L${x + 6} ${33 - i * 1.4}Z`,
          ['#2D1B3F', '#A8452A', '#2D1B3F', '#EDE6F2'][i],
        ) +
        R(x + 1, 42 - i * 1.4, 11, 16 + i * 1.4, C.frame, 2.4),
    )
    .join('') +
  R(180, 16, 10, 10, C.ink, 1);
export const shop = (v = 0) => {
  const w = 56;
  const bk = (x: number, y: number, c: string, d: string) =>
    G(
      x,
      y,
      L('M-3 -7L-5 -13M0 -7V-15M3 -7L5 -13', '#2F8F6B', 1) +
        O(-4.5, -14, 2.5, c) +
        O(0, -16.4, 2.7, d) +
        O(4.5, -14, 2.5, c) +
        O(0, -16.4, 0.9, C.ink) +
        P('M-4.4 -8H4.4L3.4 0H-3.4Z', '#8FB8C9'),
    );
  const cs = [C.frame, C.gold, '#F48FA5', '#7A4FA0', '#FFF8EC'];
  if (v % 4 == 0)
    return (
      shell(w, '#F7C9D4', '#9A5B3C', { pat: 'stripe', pc: '#FBE0E6' }) +
      R(4, 34, 25, 1.6, '#7A4430') +
      bk(10, 34, cs[0], cs[2]) +
      bk(22, 34, cs[1], cs[3]) +
      bk(8, 58, cs[3], cs[1]) +
      bk(20, 58, cs[2], cs[0]) +
      man(43, 57, { s: 3, h: 'bun', hc: '#2D1B3F', t: C.gold, b: C.ink }) +
      counter(33, 20, C.teal) +
      O(37, 38, 2.3, C.frame) +
      O(40.5, 37.4, 2.3, C.gold) +
      awn(w, '#D9537A')
    );
  if (v % 4 == 1)
    return (
      shell(w, '#9CCB9F', '#7A4430', { pat: 'pin' }) +
      shelf(4, 17, 26, 2, 1) +
      [C.frame, C.gold, '#8FBF5A']
        .map((c, i) => O(5.5 + i * 9.5, 48.5, 2.2, c) + O(9 + i * 9.5, 48.5, 2.2, c) + R(3 + i * 9.5, 49.5, 8.5, 8.5, '#C98A4B', 0.8))
        .join('') +
      man(44, 57, { s: 4, h: 'grey', hc: '#fff', t: '#FFF8EC', b: C.ink }) +
      counter(34, 20, C.frame) +
      R(44, 34, 7, 6, C.ink, 1) +
      R(45, 35, 5, 2, '#A8F0EC') +
      awn(w, '#2F8F6B')
    );
  if (v % 4 == 2)
    return (
      shell(w, '#E9B44C', '#7A4430', { pat: 'stripe', pc: '#F0C465' }) +
      shelf(4, 16, 28, 3, 2) +
      man(28, 58, { s: 0, h: 'bob', hc: '#D98E12', t: C.frame, b: C.ink, pose: 'hold', ex: R(6, -19, 5, 6, C.teal, 0.6) }) +
      man(46, 57, { s: 1, h: 'bald', t: '#FFF8EC', b: C.ink, fl: 1 }) +
      counter(39, 15, '#7A4FA0') +
      R(42, 35, 8, 5, C.teal, 0.6) +
      awn(w, '#7A4FA0')
    );
  return (
    shell(w, '#BFE3DC', '#FFF8EC', { half: '#2F77A8', hp: 'tile', fp: 'check' }) +
    R(6, 16, 17, 16, '#FFF8EC', 2) +
    R(8, 18, 13, 12, '#DFF6F6', 1) +
    R(8, 36, 4, 14, C.frame, 1.6) +
    R(8, 47, 15, 4, C.frame, 1.6) +
    R(14, 51, 3, 6, '#9AA9B5') +
    R(10, 56.6, 12, 1.6, C.ink, 0.8) +
    man(15, 50, { s: 2, h: 'short', hc: '#7A4430', t: '#FFF8EC', b: '#FFF8EC', pose: 'sit' }) +
    man(33, 58, { s: 3, h: 'bun', hc: '#2D1B3F', t: C.ink, b: C.plum, pose: 'hold', fl: 1 }) +
    G(
      47,
      24,
      R(-3.4, 0, 6.8, 24, '#FFF8EC', 1) +
        clip(
          R(-3.4, 0, 6.8, 24, '#fff', 1),
          [0, 7, 14, 21].map((y, i) => P(`M-4 ${y + 3}L4 ${y - 3}V${y}L-4 ${y + 6}Z`, i % 2 ? '#2F77A8' : C.frame)).join(''),
        ) +
        R(-4.4, -2.4, 8.8, 3, C.gold, 1) +
        R(-4.4, 23, 8.8, 3, C.gold, 1),
    ) +
    awn(w, '#2F77A8')
  );
};
export const cafe = () => {
  const w = 84;
  return (
    shell(w, '#FFE3B0', '#8B4D3A', { half: C.teal, hp: 'pin', fp: 'check' }) +
    R(43, 17, 34, 13, C.ink, 1) +
    [0, 1, 2].map((i) => R(47, 20 + i * 3.2, 11 + ((i * 3) % 5), 1, '#FFF8EC') + R(68, 20 + i * 3.2, 6, 1, C.gold)).join('') +
    man(59, 57, { s: 0, h: 'cap', hc: C.frame, t: '#FFF8EC', b: C.ink }) +
    counter(41, 40, C.frame) +
    R(45, 45, 20, 9, '#FFF1D6', 1) +
    [48.5, 54.5, 60.5].map((x, i) => O(x, 50.5, 2.2, ['#D98E12', '#F48FA5', '#7A4430'][i])).join('') +
    R(69, 30, 11, 10, '#C9D6DE', 1.4) +
    R(71, 33, 7, 2, C.ink) +
    R(73, 36, 3, 4, '#FFF8EC') +
    table(4, 15, '#FFF8EC', 13) +
    R(8, 39, 4.6, 4, C.frame, 1) +
    man(22, 52, { s: 4, h: 'grey', hc: '#fff', t: '#7A4FA0', b: C.ink, pose: 'sit', fl: 1 }) +
    R(18, 51, 9, 2, C.ink, 1) +
    R(21.6, 53, 1.6, 5, C.ink) +
    man(34, 58, { s: 1, h: 'long', hc: '#2D1B3F', t: C.gold, b: C.plum }) +
    awn(w, C.frame)
  );
};
export const rest = () => {
  const w = 112;
  let s =
    shell(w, '#C94A3B', '#5A3140', { pat: 'arch', pc: '#D8604D' }) +
    R(6, 18, 34, 16, '#FFF1D6', 1) +
    [12, 20, 28, 35].map((x) => L(`M${x} 21v9`, C.ink, 1) + L(`M${x - 2} 23.6h4M${x - 2} 27h4`, C.ink, 1)).join('') +
    [54, 76, 98]
      .map(
        (x, i) =>
          L(`M${x} 0V14`, C.ink, 0.8) +
          El(x, 21, 7, 7.6, i % 2 ? C.gold : '#FF8B5C') +
          R(x - 3, 13, 6, 1.8, C.ink) +
          R(x - 3, 27.6, 6, 1.8, C.ink) +
          O(x, 22, 20, '#FFE29A', { opacity: 0.12 }),
      )
      .join('') +
    man(18, 56, { s: 4, h: 'hat', hc: '#FFF8EC', t: '#FFF8EC', b: C.ink, pose: 'hold' }) +
    R(4, 42, 38, 16, '#7A4430', 1) +
    R(2, 40, 42, 3, '#E9C08C', 1) +
    [10, 18, 26, 34].map((x) => R(x - 0.6, 45, 1.2, 10, '#9A5B3C')).join('') +
    G(34, 40, P('M-6 -5H6Q5 0 0 0Q-5 0 -6 -5Z', '#FFF8EC') + L('M-3 -8q2-2 0-4M2 -8q2-2 0-4', '#FFF8EC', 1));
  const bowl = (x: number) => P(`M${x - 4} 40.6h8q-.6 4-4 4t-4-4z`, C.teal) + L(`M${x + 1} 40l4-5`, C.gold, 0.8);
  return (
    s +
    table(66, 26, '#E9C08C', 12) +
    bowl(73) +
    bowl(85) +
    [58, 96].map((x) => R(x - 4, 50, 9, 2.2, C.ink, 1) + R(x - 0.6, 52, 1.8, 6, C.ink)).join('') +
    man(59, 51, { s: 5, h: 'long', hc: '#2D1B3F', t: C.gold, b: '#2F77A8', pose: 'sit' }) +
    man(98, 51, { s: 0, h: 'bob', hc: '#A8452A', t: '#F7B7C4', b: C.ink, pose: 'sit', fl: 1 }) +
    awn(w, '#3B2350', C.gold)
  );
};
export const cinema = () => `<g transform="scale(.875 1)">${screen(192)}</g>`;
