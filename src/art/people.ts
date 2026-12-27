/** People and animals. (0,0) is between the feet; an adult is about 30 units tall. */
import { C, SKIN } from './tokens';
import { El, G, L, O, P, R, S, dk, f1, lin, lt, type Opt } from './kit';
export function hair(k: string, c: string): string {
  return (
    ({
      short: P('M-4.9 -24.2Q-5.6 -30.6 0 -30.6Q5.6 -30.6 4.9 -24.6Q3.6 -27 .5 -27Q-3 -27 -4.9 -24.2Z', c),
      bun: O(-1, -31.2, 2.4, c) + P('M-5 -23.5Q-5.8 -30.4 0 -30.4Q5.8 -30.4 4.8 -24.8Q2 -27.6 -2 -26.8Q-4 -26.4 -5 -23.5Z', c),
      bob: P('M-5.9 -20.6Q-6.8 -31 0 -31Q6.6 -31 5.8 -20.6Q4.2 -20.4 4 -22L4 -26Q0 -26 -3 -27Q-3.6 -24 -3.8 -20.6Q-5 -20 -5.9 -20.6Z', c),
      afro: O(0, -27.4, 6.2, c) + O(-4, -25, 3, c) + O(4, -25.4, 2.8, c),
      long: P('M-6 -15Q-7 -31 0 -31Q6 -31 5 -24.6Q2 -27.6 -2 -27Q-3 -22 -2.6 -15Q-4.4 -14 -6 -15Z', c),
      bald: '',
      grey: P('M-4.9 -23Q-6.4 -26 -4.6 -27.6L-3.6 -25ZM4.9 -23Q6.4 -26 4.6 -27.6L3.8 -25Z', c),
      cap: P('M-5 -25.6Q-5 -31 0 -31Q5 -31 5 -25.8L8.6 -25.2Q8.6 -24.2 5 -24.4L-5 -24.6Z', c),
      hat: P('M-5.2 -26Q-5.2 -31.4 0 -31.4Q5.2 -31.4 5.2 -26ZM-6.6 -26.2H7V-24.8H-6.6Z', c),
      scarf: P('M-5.6 -17Q-7 -31.4 0 -31.4Q7 -31.4 5.6 -17Q0 -14.6 -5.6 -17Z', c),
    } as Record<string, string>)[k] || ''
  );
}
/** Looks other tenants can have, so two families in the same kind of home are not the same people. */
const LOOKS: [number, string, string][] = [
  [0, 'bob', '#A8452A'], [1, 'afro', '#2D1B3F'], [2, 'short', '#3A2230'], [3, 'bun', '#2D1B3F'], [4, 'long', '#C97B2A'], [5, 'short', '#2D1B3F'], [0, 'grey', '#CFC6D6'], [1, 'scarf', '#1F8A8C'], [2, 'bald', '#3A2230'],
];
const SHIRTS = [C.frame, C.gold, C.teal, C.pink, C.violet, C.blue, C.leaf];
/** One person. Options: s skin 0-5, h hair, hc hair color, t top, b trousers, pose, fl faces left, z size, ex extra drawing, mood. */
export function man(x: number, y: number, o: Opt = {}) {
  if (S.empty) return '';
  const nth = S.count++;
  if (S.people && !o.fixed) {
    const [s, h, hc] = LOOKS[(S.people * 5 + nth * 4) % LOOKS.length];
    const uniform = o.h === 'cap' || o.h === 'hat';
    o = { ...o, s, ...(uniform ? {} : { h, hc, t: SHIRTS[(S.people * 3 + nth * 2) % SHIRTS.length] }) };
  }
  // The second idle picture: every other person takes a breath and leans a touch.
  const breath = S.frame && nth % 2 === 0 ? 1.035 : 1;
  const { s = 0, h = 'short', hc = '#3A2230', t = '#E9543A', b = '#43295C', pose = 'stand', fl, z = 1, ex = '', mood = '' } = o;
  const sk = SKIN[s];
  const sit = pose === 'sit';
  let g = El(0, 0, 6, 1.5, C.ink, { opacity: 0.25 });
  const sh = '#2B2036';
  if (sit) {
    g += P('M-1 -9H7Q8.6 -9 8.6 -7.4V0H5.4V-5.6H-2Z', b) + R(5, -1.4, 5.4, 1.8, sh, 0.9);
  } else if (pose === 'walk') {
    g += L('M-1 -9L-4.2 -1', b, 3) + L('M1.4 -9L4.4 -1', dk(b, 0.25), 3) + R(-6, -1.6, 4.6, 1.8, sh, 0.9) + R(3, -1.6, 4.8, 1.8, sh, 0.9);
  } else g += R(-3.4, -9, 2.9, 8.4, b) + R(0.5, -9, 2.9, 8.4, dk(b, 0.25)) + R(-3.8, -1.5, 4, 1.8, sh, 0.8) + R(0.5, -1.5, 4.2, 1.8, sh, 0.8);
  g +=
    P('M-3.4 -20.2Q0 -21.8 3.4 -20.2Q5 -14 5.2 -7.6Q0 -6.4 -5.2 -7.6Q-5 -14 -3.4 -20.2Z', lin(lt(t, 0.28), dk(t, 0.13), false)) +
    P('M1.2 -20.9Q2.6 -20.8 3.4 -20.2Q5 -14 5.2 -7.6Q3.6 -7 1.6 -6.9Q2.6 -13 1.2 -20.9Z', dk(t, 0.22));
  g += El(0, -19.5, 3.2, 1.6, dk(t, 0.4)) +
    O(0, -24.8, 5, h === 'scarf' ? C.ink : lin(lt(sk, 0.12), dk(sk, 0.13))) +
    O(-4.2, -23.6, 1.25, sk);
  if (h === 'scarf') g += hair(h, hc) + El(0.8, -24.4, 3.6, 3.9, sk);
  else if (h === 'afro') g = hair(h, hc) + g + P('M-4.6 -25.5Q-3 -30 1 -29.6Q4.6 -29 4.7 -25.8Q2 -28 -1 -27.4Q-3.4 -27 -4.6 -25.5Z', hc);
  else g += hair(h, hc);
  g +=
    O(0.2, -24.2, 0.82, C.ink) +
    O(3.3, -24.2, 0.82, C.ink) +
    (mood === 'sad' ? L('M1.4 -21.6Q2.4 -22.4 3.4 -21.6', C.ink, 0.7) : L('M1.4 -22.3Q2.4 -21.3 3.4 -22.3', C.ink, 0.7)) +
    O(-1.1, -22.5, 1.1, '#E9543A', { opacity: 0.35 });
  const arm = (d: string) => L(d, dk(t, 0.1), 2.5);
  const hand = (a: any, b: any) => O(a, b, 1.35, sk);
  if (pose === 'wave') g += arm('M3 -18L7 -23') + hand(7.6, -24.2) + arm('M-3 -18L-5 -11') + hand(-5.2, -10);
  else if (pose === 'type' || pose === 'sit') g += arm('M1 -17.5L5 -13.4L8 -14') + hand(8.8, -14.3);
  else if (pose === 'hold') g += arm('M1 -17.5L4 -13.4L7.4 -15.4') + hand(8.2, -15.8);
  else if (pose === 'walk') g += arm('M0 -17.5L3.6 -11.6') + hand(4.2, -10.6);
  else g += arm('M0 -17.6L.8 -11.4') + hand(0.9, -10.2);
  return `<g transform="translate(${f1(x)} ${f1(y)}) scale(${fl ? -z : z} ${+(z * breath).toFixed(3)})">${g}${ex}</g>`;
}
export const kid = (x: number, y: number, o?: Opt) => man(x, y, { z: 0.72, ...o });
export const cat = (x: number, y: number, c = '#3A2230') =>
  S.empty
    ? ''
    : G(
        x,
        y,
        El(0, -3, 4.4, 3, c) +
          O(4, -6.4, 2.5, c) +
          P('M2.2 -7.8L2.6 -10.4L4.2 -8.8ZM4.4 -8.8L6 -10.4L6.2 -7.6Z', c) +
          L('M-4 -2.4Q-8 -3 -7 -8', c, 1.5) +
          O(4.9, -6.6, 0.5, C.gold),
      );
export const dog = (x: number, y: number, c = '#E0A45C') =>
  S.empty
    ? ''
    : G(
        x,
        y,
        R(-5, -7, 10, 5, c, 2.4) +
          R(-4.6, -3.4, 1.9, 3.6, c) +
          R(2.6, -3.4, 1.9, 3.6, dk(c)) +
          R(3.4, -11, 6, 5, c, 2) +
          R(3.2, -10.6, 2, 4.6, dk(c, 0.35), 1) +
          O(8.9, -9, 0.8, C.ink) +
          L('M-5 -6.4L-7.6 -9.6', c, 1.6),
      );
