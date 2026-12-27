import type { UnitType } from './data';
const FIRST = ['Lena', 'Omar', 'Priya', 'Theo', 'Rosa', 'Kim', 'Dev', 'Ines', 'Marcus', 'Yuki', 'Nora', 'Sam', 'Amara', 'Felix', 'Joy', 'Mateo', 'Zadie', 'Hugo', 'Leila', 'Pete', 'Wren', 'Abdul', 'Greta', 'Tomas', 'Bea'];
const LAST = ['Ortiz', 'Okafor', 'Park', 'Novak', 'Silva', 'Haddad', 'Brooks', 'Nguyen', 'Rossi', 'Patel', 'Lind', 'Mensah', 'Doyle', 'Tanaka', 'Reyes', 'Cohen', 'Adeyemi', 'Fischer', 'Larsen', 'Moreau', 'Bell', 'Santos', 'Khan'];
const FIRM = ['Bright Ideas', 'Paperclip & Co', 'Tall Order', 'Blue Door Design', 'North Star Maps', 'Quill & Ink', 'Second Draft', 'Good Measure', 'Rainy Day Insurance', 'Kite Travel', 'Sunny Side Media', 'Copper Kettle Accounts'];
export const SHOP_LOOKS = ['Florist', 'Grocer', 'Bookstore', 'Barber'];
const SHOP = [['Petal & Stem', 'Blooms', 'The Flower Pot'], ['Green Basket', 'Corner Pantry', 'Fresh & Co'], ['Dog-Eared Books', 'The Reading Nook', 'Chapter One'], ['Clip Joint', 'Sharp & Sons', 'The Close Shave']];
const CAFE = ['Morning Cup', 'The Daily Grind', 'Café Lune', 'Crumb'];
const REST = ['Lucky Noodle', 'Red Lantern', 'Slurp', 'Golden Bowl'];
const CINE = ['The Rialto', 'Starlight Cinema', 'The Bijou'];
const NAMES: Partial<Record<UnitType, string[]>> = {
  pets: ['Paws & Claws', 'Good Boy', 'Fin, Fur & Feather', 'The Happy Hamster'],
  market: ['Copper Street Market', 'The Long Table', 'Barrow & Basket'],
  photo: ['Say Cheese', 'Four for a Smile', 'Snap'],
  arcade: ['High Score', 'Pixel Palace', 'Insert Coin'],
  climb: ['Hold Fast', 'The Overhang', 'Chalk & Rope'],
  jewel: ['Facet', 'Two Carats', 'The Gilded Case'],
  sushi: ['Little Wave', 'Rice & Tide', 'Kaiten Corner'],
  observe: ['The Big Lens', 'Star Deck', 'Moonwatch'],
  rocket: ['Museum of Up', 'Launch Hall', 'The Space Place'],
  clinic: ['Bright Smiles', 'Dr. Molar', 'The Tooth Parlor'],
  atelier: ['Loud Pencil', 'Studio Ampersand', 'Big Table Design', 'Offcut'],
  kiosk: ['Hot Off the Press', 'Daily News', 'Paper & Mints', 'The Little Stand'],
  bakery: ['Rise & Shine', 'Flour Power', 'The Warm Loaf', 'Crust & Co'],
  club: ['Club Neon', 'The Velvet Room', 'Afterglow', 'Disco Nap'],
  spa: ['Still Waters', 'The Steam Room', 'Cloud Nine Spa', 'Lavender & Salt'],
  aquarium: ['The Deep End', 'Blue Planet Hall', 'Ocean in the Sky'],
  storage: ['Boxed In', 'Spare Room Storage', 'Lock & Leave', 'Attic & Sons'],
  tv: ['Channel 9', 'Good Morning Tower', 'Spotlight Studios', 'Big Window TV'],
  data: ['Cloud Cellar', 'Byte Barn', 'Humming Servers', 'Cold Aisle'],
  hotel: ['The Pillow', 'Hotel Meridian', 'Sleep Tight', 'The Grand Nap'],
};
const at = <T,>(a: T[], n: number) => a[Math.abs(n) % a.length];
export function tenantName(t: UnitType, look: number): string {
  const own = NAMES[t]; if (own) return at(own, look);
  if (t === 'shared') return `${at(FIRST, look)}, ${at(FIRST, look * 3 + 4)} & co`;
  if (t === 'studio' || t === 'micro' || t === 'corner' || t === 'loft') return `${at(FIRST, look)} ${at(LAST, look * 7 + 3)}`;
  if (t === 'solo') return `${at(FIRST, look * 5 + 2)} ${at(LAST, look)}`;
  if (t === 'family' || t === 'town') return `The ${at(LAST, look)} family`;
  if (t === 'pent' || t === 'mansion') return `${at(FIRST, look * 3)} ${at(LAST, look)}`;
  if (t === 'office' || t === 'bigoffice') return at(FIRM, look);
  if (t === 'shop') return at(SHOP[look % 4], look >> 2);
  if (t === 'cafe') return at(CAFE, look);
  if (t === 'rest') return at(REST, look);
  if (t === 'cinema') return at(CINE, look);
  return '';
}
