/** Every rule number in the game. Tuned with scripts/balance.ts; see docs/plan/game-design.md. */
export type UnitType =
  | 'micro' | 'studio' | 'town' | 'shared' | 'family' | 'loft' | 'corner' | 'hotel' | 'pent' | 'mansion'
  | 'solo' | 'clinic' | 'atelier' | 'office' | 'storage' | 'bigoffice' | 'tv' | 'data'
  | 'shop' | 'kiosk' | 'cafe' | 'bakery' | 'rest' | 'club' | 'cinema' | 'spa' | 'aquarium'
  | 'pets' | 'market' | 'arcade' | 'photo' | 'climb' | 'jewel' | 'sushi' | 'observe' | 'rocket'
  | 'laundry' | 'lounge' | 'workshop' | 'gym' | 'daycare' | 'hub' | 'supply' | 'jungle';
export type Family = 'home' | 'office' | 'shop' | 'amenity';
export type Role = 'cleaner' | 'tech' | 'op' | 'promo' | 'desk' | 'mgr' | 'guard';

export interface UnitDef {
  name: string; slots: number; cost: number; rent: number; upkeep: number;
  people: number; trips: number; noise: number; star: number; family: Family;
  /** How many floors tall it is, if more than one. It stands on its lowest floor. */
  floors?: number;
  /** Customers a shop needs for a full score. */
  need?: number;
  /** How many floors away an amenity still counts. */
  range?: number;
  /** Extra customers it brings to every shop. */
  draw?: number;
  /** Does not hear its neighbors. */
  deaf?: boolean;
  /** Wants nothing nearby. */
  easy?: boolean;
  /** Cleaning and repair jobs it makes every day, when they differ from what is usual for its family and size (see workOf). */
  work?: [clean: number, fix: number];
  /** Repair and cleaning jobs it takes care of. */
  fixes?: number; cleans?: number;
  /** Extra rent for every floor up, as a share. */
  sky?: number;
  /** Raises the market rent of one family within its range. Two of the same kind do not add up. */
  boost?: { family: Family; share: number };
  blurb: string;
}

export const UNITS: Record<UnitType, UnitDef> = {
  micro: { name: 'Micro Loft', slots: 1, cost: 160, rent: 38, upkeep: 7, people: 1, trips: 1, noise: 0, star: 1, family: 'home', blurb: 'The smallest home there is. Wants a laundry within 3 floors and a shop or café within 5.' },
  town: { name: 'Townhouse', slots: 2, floors: 2, cost: 720, rent: 178, upkeep: 24, people: 5, trips: 2, noise: 0, star: 1, family: 'home', blurb: 'A home with its own stairs. Wants a laundry within 3 floors and a shop or café within 5.' },
  studio: { name: 'Studio Condo', slots: 2, cost: 300, rent: 80, upkeep: 12, people: 2, trips: 1, noise: 0, star: 1, family: 'home', blurb: 'Wants a laundry within 3 floors and a shop or café within 5.' },
  shared: { name: 'Shared House', slots: 3, cost: 480, rent: 118, upkeep: 20, people: 5, trips: 3, noise: 1, star: 1, family: 'home', work: [3, 4], blurb: 'Five housemates in a small space, and a bit loud. Wants a laundry within 3 floors and a shop or café within 5.' },
  family: { name: 'Family Condo', slots: 3, cost: 800, rent: 145, upkeep: 20, people: 4, trips: 2, noise: 0, star: 2, family: 'home', blurb: 'Wants a laundry within 3 floors and a garden lounge within 4.' },
  loft: { name: 'Artist Loft', slots: 4, cost: 1350, rent: 205, upkeep: 26, people: 3, trips: 1, noise: 1, star: 2, family: 'home', deaf: true, blurb: 'Never minds noise, so it can go beside a café. Wants a café or bakery within 5 floors and a garden lounge within 4.' },
  corner: { name: 'Corner Condo', slots: 4, cost: 2000, rent: 270, upkeep: 36, people: 3, trips: 2, noise: 0, star: 3, family: 'home', blurb: 'Wants a gym within 6 floors and a café or restaurant within 5.' },
  hotel: { name: 'Hotel Suites', slots: 5, cost: 3300, rent: 380, upkeep: 75, people: 6, trips: 7, noise: 0, star: 3, family: 'home', work: [6, 4], blurb: 'Guests come and go, so it fills elevators. Wants a café or restaurant within 5 floors and very easy access.' },
  pent: { name: 'Penthouse', slots: 6, cost: 9000, rent: 520, upkeep: 80, people: 4, trips: 2, noise: 0, star: 4, family: 'home', blurb: 'Wants a gym within 6 floors and a roof garden.' },
  mansion: { name: 'Sky Mansion', slots: 7, cost: 28000, rent: 800, upkeep: 145, people: 6, trips: 2, noise: 0, star: 5, family: 'home', blurb: 'The richest tenants there are. Wants a gym or spa within 6 floors and a roof garden.' },
  solo: { name: 'Solo Office', slots: 1, cost: 260, rent: 40, upkeep: 8, people: 1, trips: 1, noise: 0, star: 2, family: 'office', blurb: 'One desk and big plans. Wants a shop or café within 5 floors and very easy access.' },
  clinic: { name: 'Dentist', slots: 2, cost: 900, rent: 104, upkeep: 18, people: 3, trips: 4, noise: 0, star: 2, family: 'office', work: [3, 1], draw: 6, blurb: 'Its patients bring 6 customers for your shops. Wants a shop or café within 5 floors and very easy access.' },
  atelier: { name: 'Design Studio', slots: 4, floors: 2, cost: 5200, rent: 510, upkeep: 80, people: 18, trips: 14, noise: 1, star: 3, family: 'office', blurb: 'Houses more people than any other building. Wants a café or restaurant within 5 floors and very easy access.' },
  office: { name: 'Small Office', slots: 3, cost: 500, rent: 115, upkeep: 22, people: 5, trips: 5, noise: 1, star: 1, family: 'office', blurb: 'Wants a shop or café within 5 floors and very easy access.' },
  storage: { name: 'Storage', slots: 4, cost: 650, rent: 124, upkeep: 12, people: 0, trips: 1, noise: 0, star: 1, family: 'office', work: [1, 1], deaf: true, easy: true, blurb: 'Easy money: wants nothing and hears nothing, so it also keeps noise away from homes. Brings no people.' },
  bigoffice: { name: 'Big Office', slots: 6, cost: 3500, rent: 370, upkeep: 60, people: 14, trips: 12, noise: 1, star: 3, family: 'office', blurb: 'Wants a café or restaurant within 5 floors and very easy access.' },
  tv: { name: 'TV Studio', slots: 7, cost: 10500, rent: 625, upkeep: 110, people: 16, trips: 10, noise: 2, star: 4, family: 'office', work: [7, 6], draw: 25, blurb: 'Its audience brings 25 customers for your shops. Wants a café or restaurant within 5 floors and very easy access.' },
  data: { name: 'Data Center', slots: 4, cost: 18000, rent: 500, upkeep: 125, people: 0, trips: 0, noise: 2, star: 5, family: 'office', work: [1, 17], deaf: true, easy: true, blurb: 'High rent with no elevator trips, and it wants nothing nearby. It hums, and its machines need more repairs than anything else.' },
  shop: { name: 'Corner Shop', slots: 2, cost: 400, rent: 92, upkeep: 14, people: 1, trips: 1, noise: 1, star: 1, family: 'shop', need: 8, blurb: 'Needs 8 customers. Best on floors 1 and 2.' },
  kiosk: { name: 'Newsstand', slots: 1, cost: 220, rent: 26, upkeep: 6, people: 1, trips: 1, noise: 0, star: 1, family: 'shop', need: 8, blurb: 'Fits the smallest gap, and makes no noise. Needs 8 customers.' },
  cafe: { name: 'Café', slots: 3, cost: 1200, rent: 180, upkeep: 28, people: 2, trips: 2, noise: 2, star: 2, family: 'shop', work: [4, 2], need: 18, blurb: 'Needs 18 customers. Best on floors 1 and 2.' },
  bakery: { name: 'Bakery', slots: 2, cost: 900, rent: 118, upkeep: 20, people: 2, trips: 1, noise: 0, star: 2, family: 'shop', work: [2, 2], need: 12, blurb: 'Quiet, so homes can live above it. Needs 12 customers.' },
  rest: { name: 'Restaurant', slots: 4, cost: 2800, rent: 310, upkeep: 50, people: 4, trips: 3, noise: 3, star: 3, family: 'shop', work: [6, 3], need: 30, blurb: 'Needs 30 customers. Noisy, so keep homes away.' },
  club: { name: 'Nightclub', slots: 4, cost: 3100, rent: 355, upkeep: 65, people: 4, trips: 5, noise: 4, star: 3, family: 'shop', work: [6, 3], need: 45, blurb: 'Pays the most per slot at 3 stars, and is the loudest. Needs 45 customers.' },
  cinema: { name: 'Cinema', slots: 6, cost: 9000, rent: 620, upkeep: 90, people: 4, trips: 8, noise: 3, star: 4, family: 'shop', work: [8, 3], need: 40, draw: 60, blurb: 'Needs 40 customers and brings 60 more to the building.' },
  spa: { name: 'Spa', slots: 5, cost: 7500, rent: 480, upkeep: 90, people: 3, trips: 4, noise: 0, star: 4, family: 'shop', work: [6, 4], need: 25, range: 6, blurb: 'Earns rent and pleases homes within 6 floors, like a gym does. Needs 25 customers.' },
  aquarium: { name: 'Aquarium', slots: 6, cost: 26000, rent: 780, upkeep: 160, people: 5, trips: 9, noise: 1, star: 5, family: 'shop', work: [4, 8], need: 60, draw: 100, blurb: 'The whole city comes to see it. Needs 60 customers and brings 100 more to the building.' },
  pets: { name: 'Pet Shop', slots: 2, cost: 460, rent: 104, upkeep: 16, people: 1, trips: 1, noise: 2, star: 1, family: 'shop', work: [3, 1], need: 10, blurb: 'Pays more than a Corner Shop, but it barks. Needs 10 customers.' },
  market: { name: 'Market Hall', slots: 3, floors: 2, cost: 2600, rent: 365, upkeep: 58, people: 4, trips: 4, noise: 1, star: 2, family: 'shop', work: [8, 3], need: 34, blurb: 'Tenants count it as both a shop and a café. Needs 34 customers.' },
  photo: { name: 'Photo Booth', slots: 1, cost: 850, rent: 50, upkeep: 10, people: 0, trips: 1, noise: 0, star: 3, family: 'shop', work: [1, 2], need: 6, draw: 10, blurb: 'Small, but it brings 10 customers and needs only 6.' },
  arcade: { name: 'Arcade', slots: 2, cost: 1900, rent: 168, upkeep: 32, people: 2, trips: 3, noise: 3, star: 3, family: 'shop', work: [1, 4], need: 22, blurb: 'High rent for its size, and very loud. Needs 22 customers.' },
  climb: { name: 'Climbing Gym', slots: 2, floors: 3, cost: 5600, rent: 390, upkeep: 72, people: 3, trips: 4, noise: 1, star: 3, family: 'shop', work: [3, 5], need: 26, range: 5, blurb: 'Earns rent and pleases homes within 5 floors, like a gym does. Needs 26 customers.' },
  jewel: { name: 'Jeweler', slots: 1, cost: 2400, rent: 96, upkeep: 20, people: 1, trips: 1, noise: 0, star: 4, family: 'shop', need: 12, blurb: 'The best rent a single slot can earn. Needs 12 customers.' },
  sushi: { name: 'Sushi Bar', slots: 2, cost: 3600, rent: 185, upkeep: 36, people: 2, trips: 2, noise: 1, star: 4, family: 'shop', work: [3, 1], need: 18, blurb: 'Tenants count it as a restaurant, at half the width and far less noise. Needs 18 customers.' },
  observe: { name: 'Observatory', slots: 2, cost: 12000, rent: 230, upkeep: 50, people: 1, trips: 3, noise: 0, star: 5, family: 'shop', work: [1, 3], need: 20, draw: 30, sky: 0.03, blurb: 'Rent rises 3% with every floor, so build it high. Needs 20 customers and brings 30.' },
  rocket: { name: 'Space Museum', slots: 4, floors: 3, cost: 48000, rent: 1550, upkeep: 300, people: 8, trips: 14, noise: 1, star: 5, family: 'shop', work: [6, 10], need: 90, draw: 120, blurb: 'A real rocket, three floors tall. Needs 90 customers and brings 120.' },
  supply: { name: 'Supply Room', slots: 1, cost: 700, rent: 0, upkeep: 45, people: 0, trips: 0, noise: 0, star: 2, family: 'amenity', work: [0, 0], cleans: 30, blurb: 'Does 30 cleaning jobs for less than half a cleaner\'s wage. These rooms can do up to half of the cleaning.' },
  jungle: { name: 'Indoor Jungle', slots: 3, floors: 2, cost: 6500, rent: 0, upkeep: 90, people: 0, trips: 0, noise: 0, star: 4, family: 'amenity', work: [6, 3], range: 5, boost: { family: 'home', share: 0.2 }, blurb: 'Homes within 5 floors pay 20% more rent. Also counts as a garden lounge.' },
  laundry: { name: 'Laundry', slots: 2, cost: 350, rent: 0, upkeep: 15, people: 0, trips: 0, noise: 1, star: 1, family: 'amenity', work: [1, 3], range: 3, blurb: 'Pleases studios and families within 3 floors.' },
  lounge: { name: 'Garden Lounge', slots: 3, cost: 1000, rent: 0, upkeep: 25, people: 0, trips: 0, noise: 0, star: 2, family: 'amenity', work: [3, 1], range: 4, blurb: 'Pleases families within 4 floors.' },
  workshop: { name: 'Workshop', slots: 1, cost: 900, rent: 0, upkeep: 65, people: 0, trips: 0, noise: 1, star: 2, family: 'amenity', work: [0, 0], fixes: 40, blurb: 'Does 40 repair jobs for less than half a technician\'s wage. These rooms can do up to half of the repairs.' },
  gym: { name: 'Gym', slots: 4, cost: 3500, rent: 0, upkeep: 60, people: 0, trips: 0, noise: 1, star: 3, family: 'amenity', work: [3, 3], range: 6, blurb: 'Pleases corner condos, penthouses and mansions within 6 floors.' },
  daycare: { name: 'Daycare', slots: 3, cost: 2600, rent: 0, upkeep: 50, people: 0, trips: 0, noise: 1, star: 3, family: 'amenity', work: [4, 2], range: 3, boost: { family: 'home', share: 0.15 }, blurb: 'Homes within 3 floors pay 15% more rent.' },
  hub: { name: 'Meeting Hub', slots: 2, cost: 4000, rent: 0, upkeep: 60, people: 0, trips: 0, noise: 0, star: 4, family: 'amenity', work: [2, 1], range: 4, boost: { family: 'office', share: 0.15 }, blurb: 'Offices within 4 floors pay 15% more rent.' },
};
export const UNIT_TYPES = Object.keys(UNITS) as UnitType[];

/** Jobs per slot on each floor. Homes wear out, offices get dirty, shops do a bit of both. */
export const FAMILY_WORK: Record<Family, [clean: number, fix: number]> = { home: [0.4, 1], office: [1, 0.4], shop: [0.8, 0.6], amenity: [0.5, 0.7] };
/** Cleaning and repair jobs one building makes every day. */
export function workOf(t: UnitType): { clean: number; fix: number } {
  const d = UNITS[t], size = d.slots * (d.floors ?? 1), [clean, fix] = d.work ?? FAMILY_WORK[d.family].map((n) => Math.max(1, Math.round(n * size)));
  return { clean, fix };
}
/** Repair jobs for each level of an elevator. */
export const SHAFT_JOBS = 8;

export interface Want { label: string; types?: UnitType[]; range?: number; roof?: boolean; access?: number }
export const WANTS: Partial<Record<UnitType, [Want, Want]>> = {
  studio: [{ label: 'a laundry', types: ['laundry'], range: 3 }, { label: 'a shop or café', types: ['shop', 'cafe', 'market'], range: 5 }],
  shared: [{ label: 'a laundry', types: ['laundry'], range: 3 }, { label: 'a shop or café', types: ['shop', 'cafe', 'market'], range: 5 }],
  micro: [{ label: 'a laundry', types: ['laundry'], range: 3 }, { label: 'a shop or café', types: ['shop', 'cafe', 'market'], range: 5 }],
  town: [{ label: 'a laundry', types: ['laundry'], range: 3 }, { label: 'a shop or café', types: ['shop', 'cafe', 'market'], range: 5 }],
  solo: [{ label: 'a shop or café', types: ['shop', 'cafe', 'market'], range: 5 }, { label: 'easier access', access: 80 }],
  clinic: [{ label: 'a shop or café', types: ['shop', 'cafe', 'market'], range: 5 }, { label: 'easier access', access: 80 }],
  atelier: [{ label: 'a café or restaurant', types: ['cafe', 'rest', 'sushi', 'market'], range: 5 }, { label: 'easier access', access: 80 }],
  loft: [{ label: 'a café or bakery', types: ['cafe', 'bakery', 'market'], range: 5 }, { label: 'a garden lounge', types: ['lounge', 'jungle'], range: 4 }],
  hotel: [{ label: 'a café or restaurant', types: ['cafe', 'rest', 'sushi', 'market'], range: 5 }, { label: 'easier access', access: 80 }],
  mansion: [{ label: 'a gym or spa', types: ['gym', 'spa', 'climb'], range: 6 }, { label: 'a roof garden', roof: true }],
  tv: [{ label: 'a café or restaurant', types: ['cafe', 'rest', 'sushi', 'market'], range: 5 }, { label: 'easier access', access: 80 }],
  family: [{ label: 'a laundry', types: ['laundry'], range: 3 }, { label: 'a garden lounge', types: ['lounge', 'jungle'], range: 4 }],
  corner: [{ label: 'a gym or spa', types: ['gym', 'spa', 'climb'], range: 6 }, { label: 'a café or restaurant', types: ['cafe', 'rest', 'sushi', 'market'], range: 5 }],
  pent: [{ label: 'a gym or spa', types: ['gym', 'spa', 'climb'], range: 6 }, { label: 'a roof garden', roof: true }],
  office: [{ label: 'a shop or café', types: ['shop', 'cafe', 'market'], range: 5 }, { label: 'easier access', access: 80 }],
  bigoffice: [{ label: 'a café or restaurant', types: ['cafe', 'rest', 'sushi', 'market'], range: 5 }, { label: 'easier access', access: 80 }],
};

export const ROLES: Record<Role, { name: string; wage: number; star: number; covers: number; does: string }> = {
  cleaner: { name: 'Cleaner', wage: 100, star: 1, covers: 30, does: 'Does 30 cleaning jobs' },
  tech: { name: 'Technician', wage: 140, star: 1, covers: 40, does: 'Does 40 repair jobs' },
  op: { name: 'Elevator Operator', wage: 70, star: 2, covers: 1, does: 'One elevator carries 30% more' },
  promo: { name: 'Promoter', wage: 90, star: 2, covers: 40, does: 'Brings 40 customers. Shops pay 5% more' },
  desk: { name: 'Front Desk', wage: 120, star: 3, covers: 120, does: 'Fills empty units 50% faster' },
  mgr: { name: 'Manager', wage: 250, star: 3, covers: 0, does: 'More money while you are away' },
  guard: { name: 'Security Guard', wage: 120, star: 4, covers: 100, does: 'Noise bothers tenants half as much, and all are 3 happier' },
};

/** What operators, promoters and guards change. Noise and mood need a guard for every 100 people. */
export const OPERATOR_BOOST = 1.3, MAX_PROMOTERS = 3, PROMOTER_RENT = 0.05, GUARD_QUIET = 0.5, GUARD_MOOD = 3;

/** Zero-based slots of the front door on the ground floor. */
export const DOOR = [3, 4];
export const START_CASH = 4000;
export const START_WIDTH = 7;
export const MAX_FLOORS = [0, 5, 10, 16, 24, 30, 30];
export const MAX_WIDTH = [0, 7, 9, 11, 14, 14, 14];
export const MAX_SHAFTS = 4;
export const NEXT_WIDTH: Record<number, number> = { 7: 9, 9: 11, 11: 14 };
export const WIDEN_STAR: Record<number, number> = { 7: 2, 9: 3, 11: 4 };
const WIDEN: Record<number, [number, number]> = { 7: [800, 260], 9: [5000, 500], 11: [20000, 1500] };
/** The first floors are half price, so a new tower grows quickly. Full price at floor 16, double at floor 30. */
export const floorCost = (floor: number, width: number) => Math.round((85 * 1.17 ** (floor - 2) * width * (floor < 16 ? 0.5 + (floor - 2) / 28 : 1 + (floor - 16) / 14)) / 10) * 10;
export const widenCost = (width: number, floors: number) => WIDEN[width][0] + WIDEN[width][1] * floors;

export const SHAFT_BASE = 1000, SHAFT_FLOOR = 200, SHAFT_UPKEEP = 40;
export const LEVEL_NAME = ['', 'Standard', 'Fast', 'Express'];
export const LEVEL_COST = [0, 0, 2000, 2500];
export const ROOF_COST = 40000, ROOF_UPKEEP = 150, ROOF_FLOORS = 20, ROOF_STAR = 4;
/** Things for the roof of a finished tower. They change nothing but the view. */
export type Landmark = 'neon' | 'clock' | 'heli' | 'statue';
export const LANDMARKS: Record<Landmark, { name: string; cost: number; says: string }> = {
  neon: { name: 'Neon Sign', cost: 150000, says: 'Your tower’s name in lights.' },
  clock: { name: 'Giant Clock', cost: 400000, says: 'It tells the right time, day and night.' },
  heli: { name: 'Helipad', cost: 900000, says: 'With its own helicopter.' },
  statue: { name: 'Golden Cat', cost: 2000000, says: 'Lena’s cat, twelve meters tall.' },
};
export const LANDMARK_FLOORS = 30;
/** The simple rent choices, as a share of market rent. */
export const RENT_LEVELS = { Low: 0.8, Fair: 1, High: 1.2 };
export const RENOVATE_STAR = 3;
export const STAIR_ACCESS = [100, 95, 80, 50];

export interface Goal { people: number; happy: number; floors: number; types: UnitType[]; roof?: boolean; width?: number; bonus: number; unlocks: string }
/** What a star opens, for the Goals screen: counted, so it is always true. */
const opens = (n: number, more: string) => [`${UNIT_TYPES.filter((t) => UNITS[t].star === n).length} new buildings`, ...Object.values(ROLES).filter((r) => r.star === n).map((r) => r.name), more].join(', ');
/** GOALS[n] is what earns star n. 6 is the Skyline Crown. */
export const GOALS: Record<number, Goal> = {
  2: { people: 18, happy: 60, floors: 5, types: [], bonus: 1000, unlocks: opens(2, '9 wide and 10 floors') },
  3: { people: 50, happy: 65, floors: 9, types: ['laundry'], bonus: 3000, unlocks: opens(3, 'renovations, 11 wide and 16 floors') },
  4: { people: 95, happy: 70, floors: 15, types: ['laundry', 'lounge'], bonus: 10000, unlocks: opens(4, 'Roof Garden, 14 wide and 24 floors') },
  5: { people: 190, happy: 75, floors: 22, types: ['laundry', 'lounge', 'gym'], roof: true, bonus: 30000, unlocks: opens(5, 'and all 30 floors') },
  6: { people: 265, happy: 75, floors: 30, types: ['laundry', 'lounge', 'gym'], roof: true, width: 14, bonus: 0, unlocks: 'the Skyline Crown' },
};
export const HOLD_DAYS = 3;
export const RENT_LOCK = 3;
export const RENT_MIN = 0.7, RENT_MAX = 1.5;
export const STAY = 60, REGULAR = 70, REGULAR_DAYS = 15;
export const DAY_SECONDS = 30;
export const AWAY_MINUTES_PER_DAY = 30;
