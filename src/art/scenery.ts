/** The street and the skyline. The sky itself is a gradient from the SKY tokens. */
import { C, SKY, type Hour } from './tokens';
import { El, O, P, R, rad, lin } from './kit';
import { bike, house, lampP, tree } from './exterior';
const pick = (seed: number) => { let r = seed; return () => (r = (r * 73 + 41) % 997) / 997; };
/** A strip of far-off city, 480 x 260. Repeats side by side. layer 0 is the farthest. */
export function city(hour: Hour, layer: 0 | 1 | 2): string {
  const t = SKY[hour], r = pick(17 + layer * 90), c = t.city[layer];
  let s = '', x = 0;
  while (x < 480) {
    const w = Math.min(480 - x, 26 + r() * 34), h = (layer === 0 ? 150 : layer === 1 ? 100 : 60) + r() * 90;
    s += R(x, 260 - h, w + 0.5, h, c);
    const top = r();
    if (top < 0.25) s += P(`M${x} ${260 - h}l${w / 2} -14l${w / 2} 14z`, c); else if (top < 0.45) s += R(x + w / 2 - 1, 260 - h - 18, 2, 18, c);
    if (layer) for (let yy = 260 - h + 10; yy < 250; yy += 13) for (let xx = x + 5; xx < x + w - 6; xx += 9) if (r() < (hour === 'day' ? 0.5 : 0.35)) s += R(xx, yy, 3, 5, hour === 'night' && xx % 3 < 1 ? '#57DFFF' : t.window, 0, { opacity: hour === 'day' ? 0.75 : 0.85 });
    if (hour === 'night' && layer && top > 0.45)
      s += R(x, 260 - h, w, 1.6, top > 0.7 ? '#FD379D' : '#31E4FF');
    x += w;
  }
  return s;
}
export const cloud = (hour: Hour) => { const c = SKY[hour].cloud; return O(26, 26, 14, c) + O(46, 20, 18, c) + O(66, 26, 13, c) + R(14, 26, 64, 14, c, 7); };
export const sun = (hour: Hour) => (hour === 'night' ? O(30, 30, 30, rad('#20F9FF', 0.94)) + P('M34 11A20 20 0 1 0 48 40A17 17 0 0 1 34 11Z', '#9FFFFF') : O(30, 30, 28, '#FFF1C9', { opacity: 0.35 }) + O(30, 30, 20, hour === 'day' ? '#FFE07A' : '#FFC27A'));
/** 480 wide, 100 tall; the pavement starts at y = 0. */
export function street(hour: Hour): string {
  const t = SKY[hour];
  let s = R(0, 0, 480, 24, t.pavement) + R(0, 0, 480, 2.4, t.pavementEdge);
  for (let i = 0; i < 12; i++) s += R(i * 40 + 8, 2.4, 1, 20, t.crack);
  s += R(0, 22, 480, 78, t.road) + R(0, 22, 480, 2, C.ink, 0, { opacity: 0.35 });
  for (let i = 0; i < 8; i++) s += R(i * 60 + 10, 40, 26, 2.4, C.gold, 1);
  if (hour === 'day') {
    const r = pick(28);
    for (let i = 0; i < 16; i++) {
      const x = r() * 480, y = r() * 72;
      for (let j = 0; j < 7; j++)
        s += El(x + r() * 44, y + r() * 23, 5 + r() * 12, 2 + r() * 6, C.ink, { opacity: 0.1 });
      s += El(x, y, 2.8, 1.3, '#FF7692');
    }
  }
  s += R(0, 22, 480, 14, lin('#131029', '#131029', true, 0.35, 0));
  return s;
}
/** Houses and trees beside the tower. 300 x 160, ground line at y = 160, tower on the left (side 1) or right (side -1). */
export function block(side: 1 | -1): string {
  return side > 0
    ? house(96, 160, 84, 96, '#F6D7A0', 26) + house(190, 160, 70, 122, '#F2A08A', 0) + tree(66, 160, 1) + tree(278, 160, 0.9, '#3D9C74') + lampP(36, 160) + El(66, 160, 16, 2, C.ink, { opacity: 0.15 })
    : house(120, 160, 76, 110, '#BFE0D2', 24) + house(40, 160, 70, 84, '#F7C9D4', 0) + tree(222, 160, 0.95) + tree(18, 160, 0.9, '#3D9C74') + lampP(256, 160) + bike(222, 160);
}
