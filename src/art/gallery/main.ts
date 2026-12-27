import * as A from '../index';
import { UNITS, UNIT_TYPES } from '../../game/data';
const out = document.getElementById('out')!;
function group(title: string, items: [string, string][], scale = 2) {
  const h = document.createElement('h2'); h.textContent = title;
  const row = document.createElement('div'); row.className = 'row';
  for (const [name, svg] of items) {
    const f = document.createElement('figure');
    f.innerHTML = svg.replace(/width="([\d.]+)" height="([\d.]+)"/, (_, w, q) => `width="${w * scale}" height="${q * scale}"`);
    const c = document.createElement('figcaption'); c.textContent = name; f.append(c); row.append(f);
  }
  out.append(h, row);
}
for (const t of UNIT_TYPES) {
  const v = Array.from({ length: A.ROOMS[t].versions }, (_, i): [string, string] => [`version ${i}`, A.room(t, { look: i })]);
  group(UNITS[t].name, [...v, ['other tenants', A.room(t, { look: 12 })], ['idle picture 2', A.room(t, { frame: 1 })], ['night, lit', A.room(t, { night: true, lit: true })], ['night, dark', A.room(t, { night: true })], ['for rent', A.room(t, { forRent: true })], ['moving in', A.room(t, { boxes: true })], ['leak', A.room(t, { leak: true })]]);
}
group('Building', [['door', A.door(2)], ['door beside elevator', A.door(1)], ['closet', A.closetRoom()], ['empty 3 slots', A.emptyRoom(3)], ['shaft', A.shaftCell('bay')], ['passing floor', A.shaftCell('skip')], ['cabin', A.cabin(0)], ['cabin, 2 riders', A.cabin(2)], ['stairs', A.outsideStairs(3)]]);
group('Roof', [['7 wide', A.roofTop(7, [], 1, false)], ['9 wide, one elevator', A.roofTop(9, [4], 1, false)], ['14 wide, four elevators and garden', A.roofTop(14, [4, 5, 6, 7], null, true)], ['night', A.roofTop(14, [4, 5, 6, 7], null, true, { night: true })], ['crane', A.towerCrane(140, 110)]]);
group('People', [...(['cleaner', 'tech', 'desk', 'mgr', 'op', 'promo', 'guard'] as const).map((k): [string, string] => [k, A.walker(k)]), ...Array.from({ length: 8 }, (_, i): [string, string] => [`visitor ${i}`, A.walker('visitor', i, (i % 2) as 0 | 1)]), ['mess', A.job('clean')], ['repair', A.job('repair')]]);
group('Landmarks', (['neon', 'clock', 'heli', 'statue'] as const).flatMap((k): [string, string][] => [[k, A.landmark(k)], [`${k} night`, A.landmark(k, { night: true })]]));
group('Portraits', Array.from({ length: 9 }, (_, i): [string, string] => [String(i), A.portrait(i * 5)]));
group('Icons', [...(['build', 'rent', 'staff', 'view', 'goal', 'wrench', 'up', 'lift', 'broom', 'check'] as const).map((k): [string, string] => [k, A.icon(k)]), ['coin', A.coinIcon()], ['star', A.starIcon()], ['star off', A.starIcon(false)], ['good', A.faceIcon('good')], ['ok', A.faceIcon('ok')], ['bad', A.faceIcon('bad')], ['pin', A.pinIcon('coin')], ['pin wrench', A.pinIcon('wrench', '#FF9C8A')]]);
for (const h of ['day', 'dusk', 'night'] as const) group(`Street, ${h}`, [['far', A.skyline(h, 0)], ['middle', A.skyline(h, 1)], ['near', A.skyline(h, 2)], ['street', A.streetArt(h)], ['cloud', A.cloudArt(h)], ['sun', A.sunArt(h)], ['left side', A.neighbors(-1, { night: h === 'night' })], ['right side', A.neighbors(1, { night: h === 'night' })]], 1);
