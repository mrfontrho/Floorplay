import type { UnitType } from './data';
const FIRST = ['Lena', 'Omar', 'Priya', 'Theo', 'Rosa', 'Kim', 'Dev', 'Ines', 'Marcus', 'Yuki', 'Nora', 'Sam', 'Amara', 'Felix', 'Joy', 'Mateo', 'Zadie', 'Hugo', 'Leila', 'Pete', 'Wren', 'Abdul', 'Greta', 'Tomas', 'Bea'];
const LAST = ['Ortiz', 'Okafor', 'Park', 'Novak', 'Silva', 'Haddad', 'Brooks', 'Nguyen', 'Rossi', 'Patel', 'Lind', 'Mensah', 'Doyle', 'Tanaka', 'Reyes', 'Cohen', 'Adeyemi', 'Fischer', 'Larsen', 'Moreau', 'Bell', 'Santos', 'Khan'];
const FIRM = ['Bright Ideas', 'Paperclip & Co', 'Tall Order', 'Blue Door Design', 'North Star Maps', 'Quill & Ink', 'Second Draft', 'Good Measure', 'Rainy Day Insurance', 'Kite Travel', 'Sunny Side Media', 'Copper Kettle Accounts'];
export const SHOP_LOOKS = ['Florist', 'Grocer', 'Bookstore', 'Barber'];
const SHOP = [['Petal & Stem', 'Blooms', 'The Flower Pot'], ['Green Basket', 'Corner Pantry', 'Fresh & Co'], ['Dog-Eared Books', 'The Reading Nook', 'Chapter One'], ['Clip Joint', 'Sharp & Sons', 'The Close Shave']];
const CAFE = ['Morning Cup', 'The Daily Grind', 'Café Lune', 'Crumb'];
const REST = ['Lucky Noodle', 'Red Lantern', 'Slurp', 'Golden Bowl'];
const CINE = ['The Rialto', 'Starlight Cinema', 'The Bijou'];
const at = <T,>(a: T[], n: number) => a[Math.abs(n) % a.length];
export function tenantName(t: UnitType, look: number): string {
  if (t === 'studio' || t === 'corner') return `${at(FIRST, look)} ${at(LAST, look * 7 + 3)}`;
  if (t === 'family') return `The ${at(LAST, look)} family`;
  if (t === 'pent') return `${at(FIRST, look * 3)} ${at(LAST, look)}`;
  if (t === 'office' || t === 'bigoffice') return at(FIRM, look);
  if (t === 'shop') return at(SHOP[look % 4], look >> 2);
  if (t === 'cafe') return at(CAFE, look);
  if (t === 'rest') return at(REST, look);
  if (t === 'cinema') return at(CINE, look);
  return '';
}
