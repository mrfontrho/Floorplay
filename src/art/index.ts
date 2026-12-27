/**
 * Everything the game is allowed to ask the artwork for.
 * Redraw anything behind these functions; keep their names, sizes and arguments and the game will pick it up.
 */
import type { Landmark, UnitType } from '../game/data';
import { UNITS } from '../game/data';
import { C, ROOM, SLOT, FLOOR, type Hour } from './tokens';
import { G, O, P, R, picture, type Setting } from './kit';
import { kid, man } from './people';
import { corner, family, pent, studio } from './rooms/homes';
import { bigoffice, office, standbyScreens } from './rooms/offices';
import { cafe, cinema, rest, shop } from './rooms/shops';
import { gym, laundry, lounge } from './rooms/comfort';
import { aquarium, bakery, club, data, daycare, hotel, hub, kiosk, loft, mansion, shared, spa, storage, tv, workshop } from './rooms/more';
import { arcade, clinic, jewel, micro, observe, pets, photo, solo, supply, sushi } from './rooms/small';
import { atelier, climb, jungle, market, rocket, town } from './rooms/tall';
import { boxes, closet, door1, door2, empty, leak, night } from './rooms/other';
import { clock, helipad, neon, statue } from './landmarks';
import { crane, garden, roof, stairs } from './exterior';
import { car, cell } from './shaft';
import { block, city, cloud, street, sun } from './scenery';
import { cleaner, desk, fault, guard, manager, mess, operator, promoter, tech } from './workers';
import { I, coin, face, pin, star, type Mood } from './icons';

export { C, SKY, SLOT, FLOOR, ROOM, TIME, type Hour } from './tokens';
export type { Mood } from './icons';

/** Rooms by type. The number is which decoration to use; each entry says how many it has. */
export const ROOMS: Record<UnitType, { draw: (version: number) => string; versions: number }> = {
  studio: { draw: studio, versions: 4 }, family: { draw: family, versions: 4 }, corner: { draw: corner, versions: 2 }, pent: { draw: pent, versions: 1 },
  office: { draw: office, versions: 3 }, bigoffice: { draw: bigoffice, versions: 3 },
  shop: { draw: shop, versions: 4 }, cafe: { draw: cafe, versions: 1 }, rest: { draw: rest, versions: 1 }, cinema: { draw: cinema, versions: 1 },
  laundry: { draw: laundry, versions: 1 }, lounge: { draw: lounge, versions: 1 }, gym: { draw: gym, versions: 1 },
  kiosk: { draw: kiosk, versions: 2 }, shared: { draw: shared, versions: 2 }, storage: { draw: storage, versions: 2 },
  workshop: { draw: workshop, versions: 1 }, bakery: { draw: bakery, versions: 2 }, loft: { draw: loft, versions: 2 },
  daycare: { draw: daycare, versions: 1 }, club: { draw: club, versions: 2 }, hotel: { draw: hotel, versions: 2 },
  hub: { draw: hub, versions: 1 }, spa: { draw: spa, versions: 1 }, tv: { draw: tv, versions: 2 },
  data: { draw: data, versions: 1 }, aquarium: { draw: aquarium, versions: 1 }, mansion: { draw: mansion, versions: 1 },
  micro: { draw: micro, versions: 2 }, solo: { draw: solo, versions: 2 }, supply: { draw: supply, versions: 1 }, photo: { draw: photo, versions: 2 }, jewel: { draw: jewel, versions: 2 },
  pets: { draw: pets, versions: 2 }, clinic: { draw: clinic, versions: 2 }, arcade: { draw: arcade, versions: 2 }, sushi: { draw: sushi, versions: 2 }, observe: { draw: observe, versions: 1 },
  town: { draw: town, versions: 2 }, market: { draw: market, versions: 2 }, atelier: { draw: atelier, versions: 2 }, climb: { draw: climb, versions: 2 }, jungle: { draw: jungle, versions: 1 }, rocket: { draw: rocket, versions: 1 },
};
export interface RoomOptions extends Setting {
  look?: number;
  /** At night: are the lights on? */
  lit?: boolean;
  forRent?: boolean; boxes?: boolean; leak?: boolean;
}
/** How high a building's picture is: 62 for one floor, 130 for two, 198 for three. */
export const roomHeight = (t: UnitType) => ROOM + ((UNITS[t].floors ?? 1) - 1) * FLOOR;
export function room(t: UnitType, o: RoomOptions = {}): string {
  const w = UNITS[t].slots * SLOT, h = roomHeight(t), tall = h > ROOM, r = ROOMS[t], look = o.look ?? 0;
  // Decorations made for one floor: put on the lowest one, or stretched over all of them.
  const low = (c: string) => (tall ? G(0, h - ROOM, c) : c), over = (c: string) => (tall ? `<g transform="scale(1 ${(h / ROOM).toFixed(4)})">${c}</g>` : c);
  const bare = () => (tall ? R(0, 0, w, h, '#B99A86') : '') + Array.from({ length: UNITS[t].floors ?? 1 }, (_, i) => (tall ? G(0, i * FLOOR, empty(w)) : empty(w))).join('');
  return picture(w, h, () => {
    let s = o.forRent ? (UNITS[t].family === 'shop' ? r.draw(look % r.versions) + R(0, 0, w, h, '#D8C3B4', 0, { opacity: 0.55 }) : bare()) : r.draw(look % r.versions);
    if (o.boxes) s += low(boxes(w - 14, w > 60 ? 3 : 2));
    if (o.leak) s += low(leak(w * 0.4));
    if (o.night) s += over(night(w, !!o.lit));
    if (o.night && !o.lit && !o.forRent && (t === 'office' || t === 'bigoffice'))
      s += standbyScreens(t === 'office' ? 2 : 3);
    return s;
  }, { ...o, empty: o.empty || o.forRent, people: look < 4 ? 0 : 1 + (look % 40) });
}
export const door = (slots: 1 | 2, o: Setting = {}) => picture(slots * SLOT, ROOM, () => (slots === 2 ? door2() : door1()) + (o.night ? night(slots * SLOT, true) : ''), o);
export const closetRoom = (o: Setting = {}) => picture(SLOT, ROOM, () => closet() + (o.night ? night(SLOT, false) : ''), o);
export const emptyRoom = (slots: number, o: Setting = {}) => picture(slots * SLOT, ROOM, () => empty(slots * SLOT) + (o.night ? night(slots * SLOT, false) : ''), o);
export const shaftCell = (kind: 'bay' | 'skip') => picture(SLOT, FLOOR, () => cell(kind));
/** An elevator car with 0 to 3 passengers. */
export const cabin = (riders: number, o: Setting = {}, crew = false) =>
  picture(SLOT, FLOOR, () => car(Array.from({ length: riders }, (_, i) => man([14, 9, 19][i], 55.5, { s: i + 1, h: ['short', 'bun', 'afro'][i], hc: C.ink, t: [C.frame, C.teal, C.violet][i], b: C.ink, z: riders > 1 ? 0.86 : 1 })).join('') + (crew ? G(22, 55.5, operator(), 0.86) : '')), o);
/** Roof line with the elevator huts. The picture is 24 wider than the tower and 74 tall; the roof slab sits at the bottom. */
export const roofTop = (slots: number, huts: number[], tank: number | null, hasGarden: boolean, o: Setting = {}) =>
  picture(slots * SLOT + 24, 74, () => roof(12, 72, { slots, shafts: huts, tank }) + (hasGarden ? G(0, 72, garden(12 + 24, 12 + slots * SLOT - 24, huts.length ? 12 + (Math.max(...huts) + 3.4) * SLOT : undefined)) : ''), o);
/** Roof landmarks, [wide, tall]. The neon sign is as wide as the tower allows. */
export const LANDMARK_SIZE = { neon: [220, 215], clock: [60, 150], heli: [100, 110], statue: [60, 140] } as const;
export const landmark = (k: Landmark, o: Setting = {}, w: number = LANDMARK_SIZE[k][0]) => picture(w, LANDMARK_SIZE[k][1], { neon: () => neon(w), clock, heli: helipad, statue }[k], o);
/** Outside stairs for floors 1 to 4, `flights` floors tall, 30 wide, drawn so x = 30 touches the wall. */
export const outsideStairs = (flights: number) => picture(30, flights * FLOOR + 20, () => G(30, 0, stairs(flights * FLOOR + 20, flights)));
export const towerCrane = (jib: number, height: number) => { const h = Math.round(height / 18) * 18; return picture(jib + 50, h + 40, () => crane(34, h + 40, jib, h)); };
export const skyline = (hour: Hour, layer: 0 | 1 | 2) => picture(480, 260, () => city(hour, layer));
export const cloudArt = (hour: Hour) => picture(92, 50, () => cloud(hour));
export const sunArt = (hour: Hour) => picture(60, 60, () => sun(hour));
export const streetArt = (hour: Hour) => picture(480, 100, () => street(hour));
export const neighbors = (side: 1 | -1, o: Setting = {}) => picture(300, 170, () => G(0, 10, block(side)), o);

export type Walker = 'cleaner' | 'tech' | 'desk' | 'mgr' | 'op' | 'promo' | 'guard' | 'visitor' | 'child';
export const WALKER_W = 34, WALKER_H = 36;
/** A person seen on the street or at work, feet at the bottom middle. */
export const walker = (kind: Walker, look = 0, step: 0 | 1 = 0) =>
  picture(WALKER_W, WALKER_H, () => G(15, 35, kind === 'cleaner' ? cleaner() : kind === 'tech' ? tech() : kind === 'desk' ? desk() : kind === 'mgr' ? manager() : kind === 'op' ? operator() : kind === 'promo' ? promoter() : kind === 'guard' ? guard() : (kind === 'child' ? kid : man)(0, 0, { pose: step ? 'walk' : 'stand' })), { people: look + 1 });
export const job = (kind: 'clean' | 'repair') => picture(34, 30, () => G(17, 29, kind === 'clean' ? mess() : fault()));

export type IconName = keyof typeof I;
export const icon = (name: IconName, color: string = C.ink) => picture(28, 28, () => I[name](14, 14, color), {}, '-1 -1 30 30');
export const coinIcon = () => picture(20, 20, () => coin(10, 10, 9));
export const starIcon = (on = true) => picture(20, 20, () => star(10, 10.5, 7.6, on ? C.gold : '#CDBFD2'));
/** Shown in the corner of a Regular's room. */
export const heartBadge = () => picture(12, 12, () => O(6, 6, 6, C.ink) + P('M6 9.6C1.6 6.600 2.400 3 4.400 3Q5.600 3 6 4.200Q6.400 3 7.600 3C9.600 3 10.400 6.600 6 9.600Z', C.gold));
export const faceIcon = (m: Mood) => picture(24, 24, () => face(12, 12, 9.4, m));
export const pinIcon = (name: IconName | 'coin', fill: string = C.gold) => picture(34, 44, () => pin(16, 41, name === 'coin' ? coin(0, -20, 9) : I[name](0, -20, C.ink, 0.72), fill));
/** Bo, the doorkeeper who gives the tips. */
export const doorkeeper = () => picture(40, 40, () => R(0, 0, 40, 40, '#FFE3A8', 20) + G(20, 54, man(0, 0, { z: 1.5, s: 2, h: 'cap', hc: C.frame, t: C.frame })));
/** The people drawn into the four studio versions, so their portraits match. */
const FIRST = [{ s: 0, h: 'bob', hc: '#C8502B', t: C.frame }, { s: 1, h: 'afro', hc: '#2D1B3F', t: C.gold }, { s: 3, h: 'bun', hc: '#2D1B3F', t: C.frame }, { s: 5, h: 'bob', hc: '#2D1B3F', t: C.gold }];
/** A close-up of a tenant for lists and cards. */
export const portrait = (look: number, home = true) =>
  picture(40, 40, () => R(0, 0, 40, 40, home ? '#FBE0E6' : '#D5EEF0', 20) + G(20, 52, man(0, 0, { z: 1.5, ...FIRST[look % 4] })), { people: look < 4 ? 0 : 1 + (look % 40) });
export { beam, climbingRose, pavement, umbrella, weather } from './atmosphere';
