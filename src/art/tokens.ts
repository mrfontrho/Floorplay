/** Every color, size and timing the art uses. Change values freely; keep the names. */
export const SLOT = 28; // width of one slot, in art units
export const FLOOR = 68; // height of one floor: a 62-unit room and a 6-unit slab
export const ROOM = 62;

export const C = {
  ink: '#2D1B3F',
  plum: '#43295C',
  paper: '#FFF8EC',
  card: '#FFFFFF',
  frame: '#E9543A',
  frameShade: '#B93A2C',
  frameLight: '#FF7B5C',
  gold: '#FFC23C',
  goldShade: '#D98E12',
  aqua: '#7FD1DC',
  teal: '#1F8A8C',
  good: '#17794D',
  bad: '#C8322B',
  quiet: '#5B4A6B',
  line: '#E7DAE0',
  leaf: '#2F8F6B',
  leafShade: '#24765A',
  wood: '#7A4430',
  pink: '#F48FA5',
  blue: '#2F77A8',
  violet: '#7A4FA0',
  shaft: '#132D36',
  shaftRail: '#5C4676',
  brick: '#C9483A',
  brickLine: '#A03028',
};
/** Skin tones people are drawn from. */
export const SKIN = ['#F6C9A4', '#8A5236', '#D99A6C', '#5E3626', '#FBDCC0', '#B97A50'];

export interface SkyTokens {
  top: string;
  low: string;
  city: [string, string, string];
  window: string;
  pavement: string;
  pavementEdge: string;
  crack: string;
  road: string;
  cloud: string;
  grass: string;
}
export type Hour = 'day' | 'dusk' | 'night';
export const SKY: Record<Hour, SkyTokens> = {
  day: {
    top: '#40BADD',
    low: '#FFF0CC',
    city: ['#A9DEE0', '#86CBD1', '#62B3BE'],
    window: '#A6D8DB',
    pavement: '#E9C9A8',
    pavementEdge: '#FFF1D6',
    crack: '#D2AA88',
    road: '#635366',
    cloud: '#FFFDF4',
    grass: '#8FBF7A',
  },
  dusk: {
    top: '#6C5BA8',
    low: '#FFB38A',
    city: ['#C98FA6', '#9A6A9A', '#6A4B86'],
    window: '#FFD08A',
    pavement: '#C99A94',
    pavementEdge: '#E9BBA6',
    crack: '#AF807E',
    road: '#3E3058',
    cloud: '#FFD9C2',
    grass: '#8A8F74',
  },
  night: {
    top: '#060F35',
    low: '#235CB1',
    city: ['#184881', '#172B63', '#101D46'],
    window: '#FFC23C',
    pavement: '#22345D',
    pavementEdge: '#5A4B8C',
    crack: '#2A2255',
    road: '#0A1130',
    cloud: '#4B3E86',
    grass: '#3E4F70',
  },
};
/** Seconds. */
export const TIME = { settle: 0.55, floor: 0.9, idle: 0.7, step: 0.18, coin: 1.5 };
