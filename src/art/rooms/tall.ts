/**
 * Buildings two or three floors tall. One picture covers every floor and the slabs between them:
 * 130 units high for two floors, 198 for three. The floor line is 4 units above the bottom.
 * Coordinates of the lowest floor: wrap ordinary 62-unit furniture in base(height, ...).
 */
import { C } from '../tokens';
import { El, G, L, O, P, R, S, clip, dk, lin, lt, pat, rad, shell } from '../kit';
import { cat, kid, man } from '../people';
import { bed, desk, ochair, pic, plant, rug, sofa, win } from '../furniture';
const row = (n: number, f: (i: number) => string) => Array.from({ length: n }, (_, i) => f(i)).join('');
const glow = (x: number, y: number, r: number, c: string, o = 0.5) => El(x, y, r, r, rad(c, o));
const base = (h: number, c: string) => G(0, h - 62, c);
/** One open room: a wall the whole way up, one floor at the bottom. */
const hall = (w: number, h: number, wall: string, floor: string, o: { pat?: string; pc?: string; fp?: string; low?: string } = {}) =>
  R(0, 0, w, h, wall) + (o.pat ? R(0, 0, w, h - 10, pat(o.pat, o.pc || lt(wall, 0.25))) : '') + (o.low ? R(0, h - 30, w, 20, o.low) + R(0, h - 31, w, 1.6, lt(o.low, 0.5)) : '') +
  P(`M0 0H12L6 ${h - 10}H0Z`, C.ink, { opacity: 0.08 }) + R(0, 0, w, 20, lin(C.ink, C.ink, true, 0.34, 0)) + R(0, h - 40, w, 30, lin(C.ink, C.ink, true, 0, 0.13)) +
  R(0, h - 10, w, 10, floor) + (o.fp ? R(0, h - 10, w, 10, pat(o.fp, dk(floor, 0.22))) : R(0, h - 6.6, w, 0.7, dk(floor, 0.2)) + R(0, h - 3, w, 0.7, dk(floor, 0.2))) + R(0, h - 10, w, 5, lin(C.ink, C.ink, true, 0.36, 0)) + R(0, h - 2, w, 2, C.ink, 0, { opacity: 0.17 });

export const town = (v = 0) => {
  const [up, down, c] = v % 2 ? ['#B9A3DC', '#F2C27A', C.teal] : ['#7FB8C9', '#F0A08A', C.frame];
  return shell(56, up, '#9A5B3C', { pat: 'star' }) +
    win(5, 9, 15, 19, { cur: c }) + pic(27, 10, 11, 9, 'sun') + bed(4, 31, c, { sleep: S.night ? 1 : null }) +
    G(0, 68, shell(56, down, '#8B4D3A', { pat: 'dots', half: lt(down, 0.35) })) +
    R(0, 62, 34, 7, '#7A4430') + R(0, 62, 34, 1.6, '#C98A4B') + R(33, 52, 23, 20, down) + R(33, 52, 23, 10, up) +
    // One staircase joins the two floors.
    row(8, (i) => R(48 - i * 2.2, 66 + i * 7.6, 10, 2.6, '#C98A4B', 0.5) + R(48 - i * 2.2, 68.6 + i * 7.6, 10, 5, '#7A4430')) +
    L('M48 52L33 108', '#FFF8EC', 1.5) + row(6, (i) => L(`M${47 - i * 2.6} ${56 + i * 9.6}v11`, '#FFF8EC', 1)) + L('M34 62V52H48', '#FFF8EC', 1.5) + L('M39 62V52M44 62V52', '#FFF8EC', 0.9) +
    kid(42, 62, { s: 2, h: 'bob', hc: '#3A2230', t: C.gold, b: C.blue, pose: 'wave', fl: 1 }) +
    G(0, 68, pic(5, 11, 15, 11, 'sea', C.gold) + rug(3, 28, lt(c, 0.5)) + sofa(4, 26, c === C.teal ? C.violet : C.teal) + man(12, 53, { s: 0, h: 'bob', hc: '#A8452A', t: C.gold, b: C.plum, pose: 'sit' }) + man(25, 53, { s: 1, h: 'short', hc: '#2D1B3F', t: '#FFF8EC', b: C.blue, pose: 'sit', fl: 1 }) + cat(46, 58, '#3A2230'));
};

export const market = (v = 0) => {
  const H = 130, cs = v % 2 ? [C.violet, C.gold] : [C.frame, C.leaf];
  const stall = (x: number, w: number, c: string, goods: string) => R(x + 1, 28, 1.8, 30, '#7A4430') + R(x + w - 3, 28, 1.8, 30, '#7A4430') + goods + R(x, 45, w, 13, '#C98A4B', 0.8) + row(4, (i) => R(x + 1, 47 + i * 2.8, w - 2, 0.7, '#9A5B3C')) +
    row(5, (i) => P(`M${x - 2 + (i * (w + 4)) / 5} 20H${x - 2 + ((i + 1) * (w + 4)) / 5}V28a${(w + 4) / 10} 3.5 0 0 1 -${(w + 4) / 5} 0Z`, i % 2 ? '#FFF8EC' : c));
  return hall(84, H, '#F2D9A8', '#B98A6A', { pat: 'brick', pc: '#E7C88E', fp: 'check', low: '#C96F4E' }) +
    // The arched window and iron roof of an old market.
    P('M14 58V34A28 28 0 0 1 70 34V58Z', C.ink) + clip(P('M16.5 55.5V34A25.5 25.5 0 0 1 67.5 34V55.5Z', '#fff'), R(14, 5, 56, 54, S.night ? '#35327A' : '#A8E4EE') + (S.night ? row(7, (i) => R(20 + i * 7, 40 + (i % 3) * 5, 5, 20, '#221C55')) : O(54, 22, 5, C.gold) + El(30, 28, 9, 3.5, '#FFFFFF') + row(7, (i) => R(18 + i * 7.5, 42 + (i % 3) * 5, 6, 20, '#7CC4C9')))) +
    row(3, (i) => R(28 + i * 13.2, i === 1 ? 7 : 12, 1.6, i === 1 ? 50 : 45, C.ink)) + R(15, 33, 54, 1.6, C.ink) + L('M42 34L24 14M42 34L60 14', C.ink, 1.4) +
    L('M0 66Q21 74 42 66T84 66', C.ink, 0.8) + row(9, (i) => P(`M${5 + i * 9} ${67 + (i % 4 ? 3 : 0)}h5l-2.5 6z`, [C.frame, C.gold, C.teal, C.pink, C.violet][i % 5])) +
    row(3, (i) => (S.night ? glow(14 + i * 28, 82, 14, '#FFCD56', 0.7) : '') + L(`M${14 + i * 28} 68V77`, C.ink, 0.8) + P(`M${9 + i * 28} 82a5 5 0 0 1 10 0z`, C.gold)) +
    base(H, man(21, 55, { s: 4, h: 'cap', hc: cs[0], t: '#FFF8EC', b: C.ink }) + man(65, 55, { s: 1, h: 'scarf', hc: C.gold, t: C.teal, b: C.ink, fl: 1 }) +
      stall(7, 28, cs[0], row(5, (i) => O(10.5 + i * 5.3, 43, 2.6, C.frame) + O(13 + i * 4.6, 39.8, 2.3, i % 2 ? C.gold : '#7DBB4F'))) +
      stall(51, 28, cs[1], row(4, (i) => L(`M${55 + i * 6.5} 45V39`, '#3F8A4B', 1.3) + O(55 + i * 6.5, 38, 2.9, [C.pink, C.gold, C.violet, '#FFF8EC'][i]) + O(55 + i * 6.5, 38, 1, C.goldShade))) +
      man(43, 59, { s: 2, h: 'long', hc: '#3A2230', t: C.violet, b: C.plum, pose: 'hold', ex: P('M5 -15h7l-1 6h-5z', '#C98A4B') + O(8, -16, 1.5, '#7DBB4F') }));
};

export const atelier = (v = 0) => {
  const H = 130, c = v % 2 ? C.violet : C.teal;
  return hall(112, H, v % 2 ? '#F5D9C4' : '#DCEBE6', '#B98A6A', { low: v % 2 ? '#E9B79A' : '#A9CFC6' }) +
    // A window two floors high.
    R(60, 8, 46, 80, C.ink, 1) + clip(R(62, 10, 42, 76, '#fff'), R(62, 10, 42, 76, S.night ? '#35327A' : lin('#8FDCEB', '#DDF6F2')) + (S.night ? row(6, (i) => R(62 + i * 7.5, 50 + (i % 3) * 8, 6.5, 40, '#221C55') + R(64 + i * 7.5, 56 + (i % 3) * 8, 2, 2, C.gold)) : El(78, 26, 10, 4, '#FFFFFF') + El(96, 40, 9, 3.5, '#FFFFFF') + row(6, (i) => R(62 + i * 7.5, 58 + (i % 3) * 8, 6.5, 40, '#86CBD1')))) +
    row(2, (i) => R(75 + i * 14, 9, 1.6, 78, C.ink)) + row(3, (i) => R(61, 27 + i * 20, 44, 1.6, C.ink)) +
    // The gallery, its rail and the stairs down.
    pic(6, 11, 13, 11, 'sun') + R(24, 9, 26, 15, '#FFFFFF', 1) + row(6, (i) => R(26 + (i % 3) * 7.8, 10.8 + Math.floor(i / 3) * 6, 6, 4.6, [C.gold, C.pink, C.aqua, C.frame, '#7ED8A4', C.gold][i], 0.4)) +
    desk(27, 25, '#E9C08C') + ochair(19, c) + man(20, 54, { s: 3, h: 'bun', hc: '#2D1B3F', t: C.frame, b: C.ink, pose: 'type' }) +
    R(0, 58, 56, 8, '#7A4430') + R(0, 58, 56, 2, '#C98A4B') + L('M4 48H55', C.ink, 1.3) + row(6, (i) => L(`M${5 + i * 10} 48V58`, C.ink, 0.9)) +
    row(7, (i) => R(54 + i * 4.6, 62 + i * 9, 8, 2.2, '#C98A4B', 0.5)) + L('M56 48L86 108', C.ink, 1.4) + L('M55 64L84 126', '#7A4430', 2.2) +
    // A mobile hanging in the open half.
    L('M83 0V20M72 20H94M72 20V28M94 20V34', C.ink, 0.8) + O(72, 31, 4, C.frame) + P('M89 34h10l-5 9z', C.gold) + R(80, 22, 7, 7, C.violet, 1) + L('M83 20V22', C.ink, 0.8) +
    base(H, G(0, 0, desk(14, 27, '#FFF8EC', '#FFE29A') + ochair(6, C.frame) + man(8, 54, { s: 1, h: 'afro', hc: '#2D1B3F', t: C.gold, b: C.plum, pose: 'type' })) +
      man(50, 58, { s: 0, h: 'short', hc: '#A8452A', t: c, b: C.ink, pose: 'wave' }) + man(94, 58, { s: 5, h: 'long', hc: '#2D1B3F', t: C.pink, b: C.ink, fl: 1, pose: 'hold', ex: R(5, -20, 9, 7, '#FFFFFF', 0.6) + L('M7 -18h5M7 -16h3', C.frame, 0.8) }) + plant(106, 58, 1.05));
};

export const climb = (v = 0) => {
  const H = 198, a = v % 2 ? '#7E8FD0' : '#5FA8A0', b = v % 2 ? '#6676BC' : '#4A8F88';
  const up = (x: number, y: number, o: object, flip = false) => G(x, y, L('M0 -18L0 -60', '#FFF8EC', 0.9) + man(0, 0, { ...o, pose: 'wave', fl: flip, ex: R(-4.2, -10, 8.4, 1.8, C.ink) }));
  return hall(56, H, '#F2E3C8', '#C8506A', { pat: 'pin' }) +
    // The wall leans out in big flat faces.
    P('M8 188V120L4 92L14 60V24L20 0H56V188Z', a) + P('M8 120L30 108L56 126V188H8Z', b) + P('M14 60L34 72L30 108L8 120L4 92Z', lt(a, 0.16)) + P('M20 0H40L34 34L14 60V24Z', dk(a, 0.1)) + P('M34 72L56 58V126L30 108Z', dk(a, 0.06)) +
    row(38, (i) => { const y = 10 + i * 4.6, x = 17 + ((i * 23) % 35); return El(x, y, 2 + (i % 3) * 0.7, 1.7, [C.frame, C.gold, C.pink, '#FFF8EC', C.violet][(i * 3) % 5]); }) +
    L('M27 0V152M44 0V84', '#FFF8EC', 0.9) + R(12, 1, 44, 3, C.ink) +
    up(44, 72, { s: 0, h: 'bun', hc: '#C97B2A', t: C.gold, b: C.plum }, true) + up(27, 142, { s: 1, h: 'short', hc: '#2D1B3F', t: C.frame, b: C.blue }) +
    R(6, 184, 46, 8, C.gold, 2) + R(6, 188, 46, 4, C.goldShade, 2) + man(43, 186, { s: 5, h: 'cap', hc: C.violet, t: C.teal, b: C.ink, fl: 1, pose: 'hold' });
};

// ---------------------------------------------------------------- four and five stars
export const jungle = () => {
  const H = 130, leaf = (x: number, y: number, r: number, c: string) => O(x, y, r, c) + O(x - r * 0.3, y - r * 0.3, r * 0.55, lt(c, 0.14));
  return hall(84, H, '#BFE9DC', '#8A6A4A', { pat: 'leaf', pc: '#A6DCCB' }) +
    // Glass roof, a waterfall, and one great tree.
    row(5, (i) => L(`M${i * 21} 0V12`, '#FFFFFF', 1.3, { opacity: 0.8 })) + L('M0 12H84', '#FFFFFF', 1.3, { opacity: 0.8 }) +
    P('M56 40H84V122H62Q58 90 60 70Z', '#8A7F8E') + P('M60 40H84V52H64Z', '#A79CAA') + R(66, 44, 12, 74, lin('#DFF9FF', '#5BC7D6')) + row(3, (i) => L(`M${69 + i * 3} ${50 + i * 9 + S.frame * 5}v16M${69 + i * 3} ${84 + i * 6 + S.frame * 5}v14`, '#FFFFFF', 1.1)) + El(70, 119, 16, 4, '#5BC7D6') + El(70, 118, 11, 2, '#DFF9FF') +
    P('M23 122Q29 96 25 70Q24 56 14 46L18 43Q27 50 30 58Q32 46 40 38L43 41Q36 54 36 72Q36 98 43 122Z', '#7A4A34') + L('M30 118Q33 92 30 70', '#5F3728', 1.3) +
    leaf(12, 38, 14, '#2F8F6B') + leaf(44, 32, 15, '#2F8F6B') + leaf(28, 24, 17, '#3FA574') + leaf(20, 46, 9, '#24765A') + leaf(38, 48, 9, '#3FA574') + row(5, (i) => O(10 + i * 9, 26 + ((i * 7) % 18), 1.7, [C.frame, C.gold, C.pink][i % 3])) +
    row(3, (i) => L(`M${8 + i * 20} ${46 + (i % 2) * 6}q3 10-1 ${18 + i * 5}`, '#24765A', 1.3)) +
    // A toucan.
    G(48, 58, L('M-8 6H10', '#7A4A34', 1.8) + El(0, 0, 3.6, 5.4, C.ink) + O(1.6, -5, 3, C.ink) + O(2, -3.6, 1.9, '#FFF8EC') + P('M4 -7Q12 -7 12 -2Q8 -4 4 -3.5Z', C.gold) + O(2.2, -5.6, 0.6, '#fff') + L('M-2 5L-4 10', C.ink, 1.5)) +
    base(H, P('M-2 58Q4 44 12 58ZM74 58Q80 46 86 58Z', '#24765A') + P('M44 58Q48 48 54 58Z', '#3FA574') + R(5, 48, 20, 2.4, '#C98A4B', 0.8) + R(8, 50, 2, 8, C.ink) + R(20, 50, 2, 8, C.ink) + man(14, 53, { s: 4, h: 'grey', hc: '#fff', t: C.violet, b: C.plum, pose: 'sit' }) + man(51, 59, { s: 1, h: 'long', hc: '#2D1B3F', t: C.gold, b: C.blue, fl: 1 }) + kid(40, 59, { s: 1, h: 'bun', hc: '#2D1B3F', t: C.frame, b: C.plum, pose: 'wave' }));
};

export const rocket = () => {
  const H = 198;
  return hall(112, H, '#1E2352', '#3A3568', { fp: 'tile', low: '#2F2F6B' }) +
    row(26, (i) => O(6 + ((i * 41) % 102), 8 + ((i * 53) % 140), 0.5 + (i % 3) * 0.4, '#FFF3BE')) + P('M42 0H70L90 188H22Z', lin('#8ED9E6', '#8ED9E6', true, 0.28, 0.04)) +
    // Planets on wires.
    L('M17 0V34M95 0V52', '#8A86B8', 0.7) + O(17, 44, 11, '#E9A35C') + clip(O(17, 44, 11, '#fff'), R(4, 40, 26, 3, '#C97B3A') + R(4, 47, 26, 2.5, '#F6C98E') + O(20, 51, 2.5, '#C9503A')) +
    O(95, 60, 7.5, C.violet) + El(95, 60, 13.5, 3, 'none', { stroke: C.gold, 'stroke-width': 1.8, transform: 'rotate(-18 95 60)' }) + P('M87.5 59A7.5 7.5 0 0 1 102.5 58Z', lt(C.violet, 0.2)) + O(21, 98, 5, '#C9D6DE') + O(19.5, 96.5, 1.2, '#8FA3B0') + O(23, 100, 1, '#8FA3B0') + L('M21 56V93', '#8A86B8', 0.6) +
    // The rocket.
    P('M43 148L27 176V184L45 172Z', C.frameShade) + P('M69 148L85 176V184L67 172Z', dk(C.frameShade, 0.25)) + R(49, 172, 14, 8, C.ink, 1) + P('M47 184L50 178H62L65 184Z', '#5B4A6B') +
    P('M56 14Q74 42 74 92V150Q74 166 68 174H44Q38 166 38 150V92Q38 42 56 14Z', '#FFF8EC') + P('M56 14Q74 42 74 92V150Q74 166 68 174H58Q66 120 56 14Z', '#DCCFD9') + P('M56 14Q66 29 70.8 52H41.2Q46 29 56 14Z', C.frame) + P('M56 14Q66 29 70.8 52H60Q60 32 56 14Z', C.frameShade) + R(38, 112, 36, 6, C.frame) + R(38, 121, 36, 2, C.gold) + O(56, 78, 9.5, C.goldShade) + O(56, 78, 7.3, '#2F77A8') + P('M50 76Q53 71 58 71.5L51.5 82Q49.5 79.5 50 76Z', '#8ED9E6') + O(56, 101, 4.5, C.goldShade) + O(56, 101, 3, '#2F77A8') + P('M53.5 140H58.5L61 186H51Z', C.frame) +
    // Gantry.
    R(88, 84, 3, 104, '#8A7F8E') + R(102, 84, 3, 104, '#8A7F8E') + row(7, (i) => L(`M89.5 ${88 + i * 14}L103.5 ${102 + i * 14}M103.5 ${88 + i * 14}L89.5 ${102 + i * 14}`, '#6A6080', 1)) + R(74, 128, 31, 3, C.gold) + L('M75 119H88', '#FFF8EC', 1) + row(3, (i) => L(`M${76 + i * 5.5} 119V128`, '#FFF8EC', 0.7)) + man(81, 128, { s: 3, h: 'bob', hc: '#2D1B3F', t: C.teal, b: C.ink, fl: 1, z: 0.9 }) +
    R(24, 184, 64, 4, C.gold, 1) + glow(56, 186, 40, '#FFC23C', 0.25) +
    base(H, G(13, 57, R(-5, -21, 10, 13, '#F4F1F7', 3) + O(0, -24.5, 6, '#F4F1F7') + El(1, -24.5, 4.2, 3.8, C.goldShade) + El(2, -25.5, 1.8, 1.3, '#FFE9A8') + R(-4.5, -9, 3.8, 9, '#DCD5E2', 1) + R(0.8, -9, 3.8, 9, '#DCD5E2', 1) + R(-3, -17, 6, 3, C.blue, 0.6) + R(-7.5, -19, 3, 9, '#F4F1F7', 1.5) + R(4.5, -19, 3, 9, '#F4F1F7', 1.5)) + R(5, 57, 16, 3, C.ink, 0.6) +
      man(33, 60, { s: 0, h: 'bun', hc: '#C97B2A', t: C.gold, b: C.plum }) + kid(43, 60, { s: 0, h: 'short', hc: '#C97B2A', t: C.teal, b: C.plum, pose: 'wave' }) + man(97, 60, { s: 5, h: 'short', hc: '#2D1B3F', t: C.pink, b: C.blue, fl: 1 }) + kid(76, 60, { s: 5, h: 'afro', hc: '#2D1B3F', t: C.gold, b: C.ink, fl: 1, pose: 'wave' }));
};
