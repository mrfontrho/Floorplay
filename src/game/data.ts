/** Every rule number in the game. Tuned with scripts/balance.ts; see docs/plan/game-design.md. */
export type UnitType =
  | 'studio' | 'family' | 'corner' | 'pent'
  | 'office' | 'bigoffice'
  | 'shop' | 'cafe' | 'rest' | 'cinema'
  | 'laundry' | 'lounge' | 'gym';
export type Family = 'home' | 'office' | 'shop' | 'amenity';
export type Role = 'cleaner' | 'tech' | 'desk' | 'mgr';

export interface UnitDef {
  name: string; slots: number; cost: number; rent: number; upkeep: number;
  people: number; trips: number; noise: number; star: number; family: Family;
  /** Customers a shop needs for a full score. */
  need?: number;
  /** How many floors away an amenity still counts. */
  range?: number;
  blurb: string;
}

export const UNITS: Record<UnitType, UnitDef> = {
  studio: { name: 'Studio Condo', slots: 2, cost: 300, rent: 80, upkeep: 12, people: 2, trips: 1, noise: 0, star: 1, family: 'home', blurb: 'Wants a laundry within 3 floors and a shop or café within 5.' },
  family: { name: 'Family Condo', slots: 3, cost: 800, rent: 145, upkeep: 20, people: 4, trips: 2, noise: 0, star: 2, family: 'home', blurb: 'Wants a laundry within 3 floors and a garden lounge within 4.' },
  corner: { name: 'Corner Condo', slots: 4, cost: 2000, rent: 270, upkeep: 36, people: 3, trips: 2, noise: 0, star: 3, family: 'home', blurb: 'Wants a gym within 6 floors and a café or restaurant within 5.' },
  pent: { name: 'Penthouse', slots: 6, cost: 9000, rent: 520, upkeep: 80, people: 4, trips: 2, noise: 0, star: 4, family: 'home', blurb: 'Wants a gym within 6 floors and a roof garden.' },
  office: { name: 'Small Office', slots: 3, cost: 500, rent: 115, upkeep: 22, people: 5, trips: 5, noise: 1, star: 1, family: 'office', blurb: 'Wants a shop or café within 5 floors and very easy access.' },
  bigoffice: { name: 'Big Office', slots: 6, cost: 3500, rent: 370, upkeep: 60, people: 14, trips: 12, noise: 1, star: 3, family: 'office', blurb: 'Wants a café or restaurant within 5 floors and very easy access.' },
  shop: { name: 'Corner Shop', slots: 2, cost: 400, rent: 92, upkeep: 14, people: 1, trips: 1, noise: 1, star: 1, family: 'shop', need: 8, blurb: 'Needs 8 customers. Best on floors 1 and 2.' },
  cafe: { name: 'Café', slots: 3, cost: 1200, rent: 180, upkeep: 28, people: 2, trips: 2, noise: 2, star: 2, family: 'shop', need: 18, blurb: 'Needs 18 customers. Best on floors 1 and 2.' },
  rest: { name: 'Restaurant', slots: 4, cost: 2800, rent: 310, upkeep: 50, people: 4, trips: 3, noise: 3, star: 3, family: 'shop', need: 30, blurb: 'Needs 30 customers. Noisy, so keep homes away.' },
  cinema: { name: 'Cinema', slots: 6, cost: 9000, rent: 620, upkeep: 90, people: 4, trips: 8, noise: 3, star: 4, family: 'shop', need: 40, blurb: 'Needs 40 customers and brings 60 more to the building.' },
  laundry: { name: 'Laundry', slots: 2, cost: 350, rent: 0, upkeep: 15, people: 0, trips: 0, noise: 1, star: 1, family: 'amenity', range: 3, blurb: 'Pleases studios and families within 3 floors.' },
  lounge: { name: 'Garden Lounge', slots: 3, cost: 1000, rent: 0, upkeep: 25, people: 0, trips: 0, noise: 0, star: 2, family: 'amenity', range: 4, blurb: 'Pleases families within 4 floors.' },
  gym: { name: 'Gym', slots: 4, cost: 3500, rent: 0, upkeep: 60, people: 0, trips: 0, noise: 1, star: 3, family: 'amenity', range: 6, blurb: 'Pleases corner condos and penthouses within 6 floors.' },
};
export const UNIT_TYPES = Object.keys(UNITS) as UnitType[];

export interface Want { label: string; types?: UnitType[]; range?: number; roof?: boolean; access?: number }
export const WANTS: Partial<Record<UnitType, [Want, Want]>> = {
  studio: [{ label: 'a laundry', types: ['laundry'], range: 3 }, { label: 'a shop or café', types: ['shop', 'cafe'], range: 5 }],
  family: [{ label: 'a laundry', types: ['laundry'], range: 3 }, { label: 'a garden lounge', types: ['lounge'], range: 4 }],
  corner: [{ label: 'a gym', types: ['gym'], range: 6 }, { label: 'a café or restaurant', types: ['cafe', 'rest'], range: 5 }],
  pent: [{ label: 'a gym', types: ['gym'], range: 6 }, { label: 'a roof garden', roof: true }],
  office: [{ label: 'a shop or café', types: ['shop', 'cafe'], range: 5 }, { label: 'easier access', access: 80 }],
  bigoffice: [{ label: 'a café or restaurant', types: ['cafe', 'rest'], range: 5 }, { label: 'easier access', access: 80 }],
};

export const ROLES: Record<Role, { name: string; wage: number; star: number; covers: number; does: string }> = {
  cleaner: { name: 'Cleaner', wage: 100, star: 1, covers: 14, does: 'Keeps 14 units clean' },
  tech: { name: 'Technician', wage: 140, star: 1, covers: 20, does: 'Does 20 repair jobs' },
  desk: { name: 'Front Desk', wage: 120, star: 3, covers: 120, does: 'Fills empty units 50% faster' },
  mgr: { name: 'Manager', wage: 250, star: 3, covers: 0, does: 'More money while you are away' },
};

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
export const RENOVATE_STAR = 3;
export const STAIR_ACCESS = [100, 95, 80, 50];

export interface Goal { people: number; happy: number; floors: number; types: UnitType[]; roof?: boolean; width?: number; bonus: number; unlocks: string }
/** GOALS[n] is what earns star n. 6 is the Skyline Crown. */
export const GOALS: Record<number, Goal> = {
  2: { people: 18, happy: 60, floors: 5, types: [], bonus: 1000, unlocks: 'Family Condo, Café, Garden Lounge, 9 wide and 10 floors' },
  3: { people: 50, happy: 65, floors: 9, types: ['laundry'], bonus: 3000, unlocks: 'Corner Condo, Big Office, Restaurant, Gym, Front Desk, Manager, renovations, 11 wide and 16 floors' },
  4: { people: 95, happy: 70, floors: 15, types: ['laundry', 'lounge'], bonus: 10000, unlocks: 'Penthouse, Cinema, Roof Garden, 14 wide and 24 floors' },
  5: { people: 190, happy: 75, floors: 22, types: ['laundry', 'lounge', 'gym'], roof: true, bonus: 30000, unlocks: 'all 30 floors' },
  6: { people: 280, happy: 75, floors: 30, types: ['laundry', 'lounge', 'gym'], roof: true, width: 14, bonus: 0, unlocks: 'the Skyline Crown' },
};
export const HOLD_DAYS = 3;
export const RENT_LOCK = 3;
export const RENT_MIN = 0.7, RENT_MAX = 1.5;
export const STAY = 60, REGULAR = 70, REGULAR_DAYS = 15;
export const DAY_SECONDS = 30;
export const AWAY_MINUTES_PER_DAY = 30;
