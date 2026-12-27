/** Skyline landmarks: big, silly, expensive things for the roof of a finished tower. Feet at the bottom of each picture. */
import { C } from './tokens';
import { El, L, O, P, R, S, dk, lt, rad } from './kit';
const row = (n: number, f: (i: number) => string) => Array.from({ length: n }, (_, i) => f(i)).join('');
const glow = (x: number, y: number, r: number, c: string, o = 0.6) => (S.night ? O(x, y, r, rad(c, o)) : '');

/** 60 x 150. The game draws the hands at (30, 58). */
export const clock = () =>
  P('M30 2L52 32H8Z', C.teal) + P('M30 2L52 32H33Z', dk(C.teal, 0.25)) + L('M30 3V-2', C.gold, 2) + O(30, 3, 2.6, C.gold) +
  R(6, 31, 48, 5, C.frame, 1) + R(10, 36, 40, 110, '#FBE3BE') + R(37, 36, 13, 110, '#E8BE93') + R(6, 82, 48, 5, C.frame, 1) + R(6, 144, 48, 6, C.frame, 1) +
  row(2, (i) => P(`M${17 + i * 16} 136V104a5 5 0 0 1 10 0V136Z`, S.night ? C.gold : '#8ED9E6') + R(21.4 + i * 16, 99, 1.2, 37, C.ink)) +
  glow(30, 58, 34, '#FFE9A8', 0.8) + O(30, 58, 20, C.goldShade) + O(30, 58, 17.5, '#FFF8EC') + row(12, (i) => { const a = (i * Math.PI) / 6; return O(+(30 + Math.sin(a) * 14.6).toFixed(1), +(58 - Math.cos(a) * 14.6).toFixed(1), i % 3 ? 0.8 : 1.5, C.ink); });

/** 100 x 110. The game draws the spinning rotor at (46, 26). */
export const helipad = () =>
  L('M14 110L24 66M86 110L76 66M24 66L62 110M76 66L38 110', C.ink, 2.4) + R(2, 60, 96, 7, '#8FA3B0', 2) + R(2, 60, 96, 2.4, '#C9D6DE', 1) + row(5, (i) => glow(10 + i * 20, 64, 8, '#FF8B3C', 0.9) + O(10 + i * 20, 63.6, 1.9, C.gold)) +
  // A round, friendly helicopter.
  L('M30 57H66M36 57V51M58 57V51', C.ink, 2) + P('M58 34L92 29V35L60 45Z', dk(C.frame, 0.12)) + P('M88 20L96 20L93 36H87Z', C.gold) + El(46, 40, 20, 13, C.frame) + P('M27 45Q46 58 65 44Q60 53 46 53Q32 53 27 45Z', dk(C.frame, 0.2)) + P('M27 39Q30 28 44 28V42H27Z', S.night ? '#FFE9A8' : '#A8E4EE') + R(49, 32, 8, 10, S.night ? '#FFE9A8' : '#A8E4EE', 2) + R(45, 24, 3, 5, C.ink) + O(46, 25, 2.4, C.ink);

/** 60 x 140: Lena's cat, in gold. */
export const statue = () => {
  const g = C.gold, d = C.goldShade;
  return glow(30, 60, 46, '#FFD36B', 0.6) + R(6, 104, 48, 36, '#EFE3EA') + R(38, 104, 16, 36, '#CDBFD2') + R(2, 99, 56, 6, '#FFF8EC', 1) + R(2, 134, 56, 6, '#FFF8EC', 1) + O(26, 119, 6.5, d) + P('M26 114.5l1.5 3h3.2l-2.5 2.2 1 3.3-3.2-1.9-3.2 1.9 1-3.3-2.5-2.2h3.2z', lt(g, 0.5)) +
    // Raised paw, round body, curled tail.
    P('M44 98Q60 94 55 76Q53 70 50 74Q53 86 42 88Z', d) + P('M14 99Q10 70 22 58H40Q50 72 46 99Z', g) + P('M36 58H40Q50 72 46 99H37Q43 78 36 58Z', d) + P('M17 74Q6 66 8 44Q12 38 16 44L23 62Z', g) + El(11.5, 45, 4.5, 5.5, lt(g, 0.3)) +
    P('M15 46L14 20L26 30H36L47 20L46 46Q42 60 30.5 60Q19 60 15 46Z', g) + P('M38 28L47 20L46 46Q43 57 34 59.6Q42 48 38 28Z', d) + P('M17 25.5L18 34L23 30ZM44 25.5L43 34L38.5 30Z', '#FF9CB4') +
    L('M20 43q2.5-3.5 5 0M34 43q2.5-3.5 5 0M27 49q1.5 2 3 0q1.5 2 3 0', C.ink, 1.6) + P('M28 46h4l-2 2.2z', C.frame) + R(19, 58, 23, 4.5, C.frame, 2) + O(30, 64, 3.6, lt(g, 0.5)) + O(30, 65, 0.9, C.ink) + L('M20 72Q18 82 20 92', lt(g, 0.55), 2);
};

/** The frame of the neon sign, `w` wide and 215 tall. The game writes the tower's name on the board, centered 26 from the top. */
export const neon = (w: number) =>
  row(3, (i) => { const x = 16 + (i * (w - 32)) / 2; return R(x - 2, 50, 4, 165, C.ink); }) + L(`M16 60L${w / 2} 120L${w - 16} 60M16 160L${w / 2} 100L${w - 16} 160`, '#5C4676', 1.6) +
  (S.night ? R(-6, -4, w + 12, 62, '#FF3D9A', 12, { opacity: 0.22 }) : '') + R(2, 2, w - 4, 50, C.ink, 8) + R(5, 5, w - 10, 44, S.night ? '#2B1D5C' : '#43295C', 6) + row(Math.floor((w - 16) / 14), (i) => O(12 + i * 14, 2.5, 1.7, S.night ? C.gold : '#D9B36B') + O(12 + i * 14, 51.5, 1.7, S.night ? '#05C9F8' : '#8ED9E6'));
