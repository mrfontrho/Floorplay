import { C, SKIN } from '../tokens';
import { G, L, O, P, R, S, shell } from '../kit';
import { cat, man } from '../people';
import { plant, rug, win } from '../furniture';
const machines = (w = 48) =>
  shell(w, '#A9DDE8', '#FFF8EC', { half: '#FFF8EC', hp: 'tile', fp: 'check' }) +
  [4, 19]
    .map(
      (x, i) =>
        R(x, 40, 14, 18, '#FFFFFF', 1.4) +
        R(x, 40, 14, 4, '#C9D6DE', 1) +
        O(x + 11, 42, 1, C.frame) +
        O(x + 7, 50.6, 4.8, '#9AA9B5') +
        O(x + 7, 50.6, 3.6, '#5BC7D6') +
        P(`M${x + 3.6} 51q3.4-3 7 0q-1 3-3.6 3t-3.4-3z`, i ? C.gold : C.frame),
    )
    .join('') +
  L('M2 14Q24 19 46 13', C.ink, 0.8) +
  P('M8 15.6h9l2 4-2.6.6v8h-8v-8l-2.6-.6z', C.frame) +
  R(24, 16.4, 4, 8, C.gold, 1) +
  R(29, 16.2, 4, 8, C.gold, 1) +
  man(41, 58, { s: 5, h: 'bun', hc: '#2D1B3F', t: '#7A4FA0', b: C.ink, pose: 'hold', fl: 1 }) +
  R(27, 36, 9, 4, C.teal, 1);
export const laundry = () =>
  shell(56, '#A9DDE8', '#FFF8EC', { half: '#FFF8EC', hp: 'tile', fp: 'check' }) +
  machines(48).replace(/^[\s\S]*?(?=<rect x="4" y="40" width="14")/, '') +
  R(47, 18, 6, 1.6, C.teal) +
  R(48, 13, 4, 5, C.frame, 0.6);
export const lounge = () => {
  const w = 84;
  return (
    shell(w, '#CFE8C2', '#C98A4B', { half: '#FFF8EC', hp: 'tile' }) +
    win(7, 10, 26, 20, { fr: '#2F8F6B' }) +
    R(42, 9, 36, 1.6, '#7A4430') +
    [46, 54, 62, 70, 76]
      .map(
        (x, i) =>
          L(`M${x} 10q${i % 2 ? 3 : -3} 6 0 ${9 + (i % 3) * 4}`, '#24765A', 1.2) +
          O(x - 1.5, 15, 2, '#2F8F6B') +
          O(x + 1.5, 19 + (i % 2) * 3, 2, '#2F8F6B') +
          (i % 2 ? O(x, 19 + (i % 3) * 4, 1.8, '#F48FA5') : ''),
      )
      .join('') +
    rug(22, 42, C.gold) +
    R(24, 46, 38, 3, '#9A5B3C', 1) +
    R(24, 38, 38, 3, '#9A5B3C', 1) +
    R(27, 38, 2, 20, '#7A4430') +
    R(57, 38, 2, 20, '#7A4430') +
    man(36, 54, { s: 5, h: 'scarf', hc: C.frame, t: C.frame, b: C.ink, pose: 'sit' }) +
    man(51, 54, { s: 0, h: 'grey', hc: '#fff', t: '#2F77A8', b: C.ink, pose: 'sit', fl: 1 }) +
    plant(10, 58, 1.25) +
    plant(74, 58, 1.2, '#2F8F6B', C.frame) +
    cat(65, 58, '#E0A45C')
  );
};
export const gym = () => {
  const w = 112;
  return (
    shell(w, '#9ADBC0', '#3B4A78', { half: '#FFF8EC', hp: 'tile' }) +
    R(6, 9, 56, 21, '#DFF6F6', 1) +
    L('M14 26L28 13M20 26L32 15M44 26L56 13', '#fff', 2) +
    [4, 34]
      .map((x, i) =>
        G(
          x,
          0,
          R(0, 54, 26, 3.4, C.ink, 1.4) +
            L('M24 54L20 34H15', C.ink, 1.8) +
            R(18, 31, 6, 4, C.frame, 1) +
            man(
              11,
              54,
              i ? { s: 0, h: 'bun', hc: '#D98E12', t: C.frame, b: C.ink, pose: 'walk' } : { s: 1, h: 'short', t: C.gold, b: '#2F77A8', pose: 'walk' },
            ),
        ),
      )
      .join('') +
    R(76, 7, 28, 12, C.ink, 2) +
    R(80, 11.6, 20, 1.8, C.gold) + [80, 97].map((x) => R(x, 8.5, 3.4, 8, C.gold, 1)).join('') +
    (S.empty
      ? R(76, 54, 28, 1.8, C.ink) + R(75, 49, 3, 10, C.frame, 1) + R(102, 49, 3, 10, C.frame, 1)
      : G(
          89,
          58,
          man(0, 0, { s: 3, h: 'short', t: '#FFF8EC', b: C.frame }).replace(/<path d="M0 -17\.6[^>]*><circle[^>]*>/, '') +
            L('M-3 -18L-7 -30M3 -18L7 -30', SKIN[3], 2.6) +
            R(-14, -32, 28, 1.8, C.ink) +
            R(-15, -37, 3, 12, C.frame, 1) +
            R(12, -37, 3, 12, C.frame, 1),
        ))
  );
};
