# Floorplay: visual design

Numbers and words on the mock-ups come from `game-design.md`.

| Mock-up | Shows |
|---|---|
| [growth](mockups/growth.svg) | The same building on day one, mid-game and at full size |
| [start](mockups/start.svg) | Day one: 1 floor, 7 slots wide |
| [tower-day](mockups/tower-day.svg) | The main screen, mid-game |
| [tower-night](mockups/tower-night.svg) | The top of a 14-wide tower with 4 elevators |
| [build](mockups/build.svg) | Placing a unit |
| [rent](mockups/rent.svg) | A tenant's happiness and rent |
| [staff](mockups/staff.svg) | Hiring workers |
| [elevator](mockups/elevator.svg) | Choosing which floors an elevator serves |
| [away](mockups/away.svg) | "While you were out" and star progress |
| [icon](mockups/icon.svg) | App icon |

## 1. The look

**A bright red toy building with its front taken off, where every room has its own wallpaper and somebody busy inside.**

It is flat, cut-paper drawing: no outlines, one shadow shape per object, a few strong colors. It suits this game for three reasons:

- The fun of a tower game is peeking in. Large rooms and big-headed people make that work on a phone.
- One red frame holds any mix of rooms together, so each player's tower looks designed.
- Flat shapes are quick to draw in code and stay sharp at every zoom.

**Avoid:**
- Pixel art, gray office blocks, and rows of identical rooms. That is the older look of the genre.
- Black outlines, glossy 3D buttons, confetti on every tap.
- Anything from Jerry's Slots: no doghouse, gold frames, soft Pixar-style shading or late-afternoon park.
- Dashboards laid over the tower. If a number can be shown by a person or an object, show it that way.

## 2. Color

| Role | Day | Dusk | Night |
|---|---|---|---|
| Sky, top to horizon | `#5EC3D6` to `#D9F3E6` | `#6C5BA8` to `#FFB38A` | `#17133F` to `#6A4B9C` |
| City, far / middle / near | `#A9DEE0` `#86CBD1` `#62B3BE` | `#C98FA6` `#9A6A9A` `#6A4B86` | `#4C3C86` `#352C70` `#241F57` |
| Pavement | `#E9C9A8` | `#C99A94` | `#4A3C78` |
| Tower frame, light / base / shade | `#FF7B5C` `#E9543A` `#B93A2C` | same | same |
| Elevator shaft | `#33224A` | same | same |

The frame never changes color. It is the game's signature.

**Interface colors:** plum ink `#2D1B3F`, paper `#FFF8EC`, marigold `#FFC23C` (money, and the one main action on a screen), quiet text `#5B4A6B`, good `#17794D`, bad `#C8322B`.

**Checked contrast.** Target: 4.5 to 1 or better for all text.

| Text on background | Ratio |
|---|---|
| Ink on paper | 14.8 |
| Quiet text on paper | 7.5 |
| Good green on paper | 5.1 |
| Bad red on paper | 5.0 |
| Ink on marigold | 9.7 |
| Marigold on ink | 9.7 |
| Ink on coral badge `#FF7B5C` | 6.1 |
| Ink on warning strip `#FFDCD3` | 12.3 |

## 3. Type

- **Londrina Solid Black** for money, titles and main buttons, 17px and up. It looks like hand-painted shop lettering and is narrow, so large sums fit.
- **Rubik 500 and 700** for everything else, 13px and up.

Both are open-license Google Fonts. We bundle cut-down files (about 41 KB for all three weights) so they work offline. Layouts were also checked with Arial-style fallbacks and nothing clips. In-room shop signs may be smaller than 13px because they are scenery; nothing the player needs is written only there.

## 4. Drawing rules

- **Grid.** A slot is 28 art units wide. A floor is 68 tall: a 62-unit room and a 6-unit slab. These proportions never change; only the camera moves. Units are 2, 3, 4 or 6 slots, and an elevator is 1.
- **Light.** Daylight comes from the upper left, so every object's right side has the shade shape. Indoors, each lamp adds one pale cone.
- **Shapes.** Base color, one shade 18 to 25% towards plum, at most one light edge. No outlines or blur.
- **Scale.** Adults are 30 units tall, about half the room height. Heads are oversized so hair, hats and skin tones read. Children are 72% of that.
- **Density.** Each room gets one wallpaper, one thing people do, two or three supporting items and one surprise, such as a cat on a sofa.
- **Variety.** Each unit type has at least four looks, picked from the unit's saved seed so it never changes on reload. A Corner Shop may look like a florist, grocer, bookshop or barber; the rules are the same.

### How big things are on a 390px phone

The camera fits the building's width and eases out when it is widened. A building of only a few floors may sit slightly smaller so its roof and crane stay in view.

| Building | Slot | Floor | Smallest unit | Adult |
|---|---|---|---|---|
| 7 wide (day one) | 40px | 97px | 80 x 88px | 43px |
| 9 wide | 32px | 78px | 64 x 71px | 34px |
| 11 wide | 28px | 68px | 56 x 62px | 30px |
| 14 wide | 22px | 54px | 45 x 50px | 24px |

**What gets small, honestly.** At 14 wide every unit is still a safe tap (44px or more) and room types, people and happiness faces read well. Facial expressions, shelf items and small signs do not. So nothing the player must know is shown only at that size: pins and labels keep a fixed screen size. A 22px elevator shaft borrows 11px from the room on either side for touch. Shafts that stand side by side cannot, so tapping any of them opens the elevator map, where they are spread apart. Pinching in and panning sideways is for looking closely; normal play never needs it.

### Three levels of detail

| Floor height on screen | Draw |
|---|---|
| 60px and more | Everything, with idle movement |
| 34 to 59px | Rooms, people and elevators; no small idle movement |
| Under 34px | One small picture per room; only elevators and lights move |

A whole 30-floor tower fits the screen at about 19px per floor. It looks lovely and is for finding your way: the first tap zooms in.

## 5. Telling units apart

The top strip of a room gives its category by **shape**, so it still works when tiny or without color.

| Category | Top strip | Wall colors | Anchor object |
|---|---|---|---|
| Homes | Curtained window, pictures | Warm: coral, mustard, pink, lilac | Sofa, bed or kitchen |
| Offices | Row of ceiling light strips | Cool: blue, teal, slate | Desk with a glowing screen |
| Shops and food | Scalloped striped awning | Bright, one per business | Counter facing the customer |
| Comfort (gym, laundry, garden) | Plain wall, white tile below | Mint and pale blue | The machine itself |
| One-slot gap | Plain wall | Sand | Storage shelf and broom |
| Empty | Bare wall studs | Dusty beige | None, so it looks buildable |
| For rent | As its category | As its category | "For rent" sign, furniture, no people |

**Elevators.** A floor that is served has an arched gold doorway and a call light. A floor that is passed has plain red brick across the shaft. Waiting people stand in front of the room next door.

**Outside.** Stairs climb the left wall from floor 1 to floor 4. Floor numbers sit on the right wall; floor 1 has a gold plate. New width is added on the right, over the vacant lot.

Every business has its own silhouette: barber's pole, paper lanterns, flower buckets, cinema beam.

## 6. People, workers and happiness

People have bell-shaped bodies, dot eyes and one bold clothing color. Hair, headwear, skin tone and clothes mix freely. Named tenants keep the same look for as long as they stay.

**Workers** wear one uniform shape each: the Cleaner has a red scarf and broom, the Technician a yellow cap and wrench, the Front Desk a brimmed hat and long purple coat, the Manager a red suit and clipboard. The same figure appears on the hire card and walking the tower.

**Happiness** uses three faces that differ in shape as well as color:

| State | Face | What you see in the room |
|---|---|---|
| Happy | Green circle, smile | They cook, dance, wave |
| Fine | Yellow square, flat mouth | Normal activity |
| Unhappy | Coral triangle, frown | Arms folded, foot tapping, then packing boxes |

The tower shows only exceptions. People queuing for an elevator fidget first, then turn red-cheeked.

**Regulars** have a small gold heart badge in the corner of their room.

**Leaving without gloom.** The room stays bright. Moving boxes stack by the door, one, two, then three, with a small paper tag such as "4 days". The tenant's note says what would change their mind.

**Problems are physical.** A leak drips and makes a puddle, dirt builds up on landings, a broken elevator stops with its doors half open. Each unit shows one pin at most, in this order: broken elevator, leaving, repair, unhappy, dirty. At most three tap-to-tidy spots appear at once, each 44px.

## 7. Time, weather and seasons

- The sky blends through dawn, day, dusk and night on the game clock.
- After dark the tower becomes a second scoreboard: lit rooms are in use, dark rooms are asleep, shut or empty.
- Weather is one light layer: rain streaks and umbrellas on the pavement, snow on slabs and the roof, wind in the washing. It is only for looks.
- Small seasonal swaps to the roof garden and lobby need no new rooms.

## 8. Motion and sound

**Motion.** Short and springy, like opening and shutting a drawer.
- Building a room: the crane lowers it in, it settles 3px, then people walk in (700ms).
- Adding a floor: the roof lifts, the floor slides under, the roof drops with a puff of dust (1.2s).
- Widening: the right wall slides out over the lot, studs drop in and the camera eases back (1.4s).
- Rent: one coin tag per floor rises 20px and fades. At fast speed they merge into one count-up on the cash plate.
- Sheets open in 220ms. Nothing blocks input for more than 300ms.

**Sound.** A small, warm band: upright bass, vibraphone, brushes. More instruments join as the tower grows, and night is quieter. Rooms near the center of the view add soft sound, such as cups in the café or a piano. The elevator dings, building goes "thunk", rent is a soft till bell. Music and effects have separate switches; sound starts after the first tap and stops when the app goes to the background.

## 9. Interface

The interface borrows from the building: enamel plates at the top and an **elevator button panel** at the bottom.

- **Top plates** (48px high, below the notch): cash and daily profit; day, stars and the speed button; happiness and people. The speed button steps through pause, 1x, 2x and 4x, and turns gold with a pause mark while a sheet is open.
- **Bottom panel:** Staff, **Build**, Goals. Rents and Views open from the money and happiness plates at the top. Build is the 60px marigold button in the middle. The others have 72 by 68px touch areas.
- **Add floor** hangs from the crane. **Widen** stands on the vacant lot. Both are also first in the Build sheet.
- **Bottom sheets** slide the tower so the chosen unit stays visible above. Swipe down, tap the tower or tap the cross to close.
- **Rent sheet:** four rows (Access, Quiet, Care, Nearby), each with its cause, a bar and a jump to that cause. The worst is tinted. Below, rent moves in 10% steps from 70% to 150% of market, for one unit or all of a type. **Now** and **New** sit side by side: rent, happiness and what will happen, in words. It all fits without scrolling. Move, renovate and demolish are behind More.
- **Staff sheet:** one row per job with cover in words, a workload label (Relaxed, Coping, Flat out), wage and stepper. Locked jobs show the star that opens them.
- **Elevator sheet:** a plain map of the whole tower. Shafts can stand side by side, so the map spreads them 46px apart. Drag two gold handles to set the lowest and highest floor, or use the plus and minus buttons, which matter because a floor on the map is only 15px tall. Bricks mark floors it passes.
- **Warnings** have three levels: something in the room, then a pin, then a badge on the bottom panel. No pop-ups unless money is about to run out.

## 10. Camera and placing a unit

- **Scroll** with one finger, with momentum and a soft stop at street and roof.
- **Zoom** with a pinch, or double-tap a room, from the whole tower up to 100px floors.
- **Floor strip.** Once the tower is taller than the screen, a strip on the right edge shows all floors with a gold window for what is on screen. Drag it to jump; a large floor number appears beside the thumb. A 30-floor tower is about two and a half screens tall at 14 wide, so any floor is one drag away. It is 32px wide with a 44px touch area.

**Placing a unit** never depends on precise dragging:
1. Choose a card. The tower dims and only the spaces where it fits stay lit.
2. The game picks a good space and shows the finished room there, with one line on why it is good or bad.
3. Tap another lit space, use the two arrows, or drag. While dragging, the room floats 56px above the finger and snaps to whole slots.
4. Nothing is bought until **Build for $…** is pressed. Undo stays for five seconds.

When floors are under 44px tall, the first tap zooms in instead of selecting.

## 11. Views

The Views button recolors the tower for one question at a time: **Happiness, Rent, Noise, Care, Elevators**. Rooms fade to plain plum and each gets a flat color **plus** a symbol or number. The scale runs teal `#1F8A8C`, pale `#FFF1D6`, coral `#E9543A`, chosen to stay distinct with common color blindness (to be tested). The Elevators view opens the map above.

## 12. Icon, install and sharing

- **Icon:** the building forms a letter F, with an elevator rider in the stem, a cat on the sofa and a tree on the roof. Its key parts sit within the area Android may crop to. Below 48px, use a simpler version without furniture.
- **Install screen:** the F building on the day sky, one sentence, and one Install button. iPhone has no install prompt for web apps, so show a drawn picture of the Share and Add to Home Screen steps. The player can skip and play straight away.
- **Tower postcard:** "Share my tower" saves a 1080 by 1920 picture with the name, stars, floors, people, day number and a code to open the game. A full 30 by 14 tower fits in one piece, about 290px wide with 50px floors, with the text beside it. Small towers are drawn larger. It is made on the phone, and nothing is uploaded unless the player shares it.

## 13. Accessibility

- Touch areas at least 44px; text at least 13px, with a larger-text setting (120%).
- Color never stands alone: faces change shape, bars carry words, gains and losses carry plus or minus.
- With reduced motion on, rooms fade in, weather is still, coins do not fly and people stand in place. Elevators still move, slowly, because they carry information.
- Screen readers get a real list of floors and rooms beside the canvas, for example "Floor 4, Family Condo, happy, $141 a day".
- A left-handed setting moves the floor strip to the left and swaps the sheet buttons.
- No flashing faster than three times a second.

## 14. Rendering and performance

**Recommendation: canvas for the tower, ordinary HTML for the interface.** Draw each room's still parts once, keep that as an image, and each frame paste only the visible rooms and add moving people, elevators and lights. HTML gives sharp text, easy accessibility and native scrolling in sheets. Drawing the live tower directly as SVG is not recommended: a full tower would hold tens of thousands of shapes.

| Budget, mid-range phone, full 30 x 14 tower | Target |
|---|---|
| Frame rate | 60 when scrolling, 30 when idle |
| Drawing per frame | Under 8ms |
| Rooms drawn in play view | About 90: floors on screen plus one either side |
| Rooms drawn in whole-tower view | About 210, from small saved pictures |
| Moving people | 60 on screen at most; none in whole-tower view |
| Room picture memory | Under 60 MB, oldest dropped first |
| First download | Under 1.5 MB including fonts and sound |

These are targets to test on a real phone early, not measurements. Night lighting is a tint plus a saved glow image, never live blur.

## 15. Art handoff

Codex will review and update the graphics after the first build. Art therefore lives apart from the rules.

```
src/art/
  tokens.ts     every color, size, font and timing
  index.ts      the only file the game imports
  rooms/        one file per unit type
  people/  workers/  shaft/  exterior/  sky/  icons/
  gallery/      review page
  ART-GUIDE.md
```

**In and out.** `drawRoom({ unitType, slots, seed, state, timeOfDay, detail })` returns a still picture plus named anchor points (door, seats, pin) in art units. People, elevators and sky follow the same pattern. Same input, same picture. Art never reads money, happiness or saves; the game passes in a named state.

**Gallery page.** Every unit type and look, in each state (empty, for rent, happy, fine, unhappy, packing 1 to 3, Regular, renovated, dirty, repair, selected), by day, dusk and night, at all three detail levels. Also every worker, person pose, elevator state, icon and face, and whole buildings at 7, 9, 11 and 14 wide.

| Codex may change | Must stay fixed |
|---|---|
| Shapes, furniture, wallpaper, extra looks | 28 x 68 grid, unit slot counts |
| Color values in the tokens file | Token names, unit ids, state names |
| Hair, clothes, poses, idle movement | Anchor names, function inputs and outputs |
| Weather, skyline, seasonal items | Touch areas, one top strip shape per category |
| Icon drawing | Game rules, words and numbers |

**Accept a change when:**
- The gallery has no missing or clipped art.
- Automated screenshots at 360x740, 390x844 and 430x932, plus the gallery, are compared with approved ones and every difference is reviewed.
- Text contrast is 4.5 to 1 or better, and states still read in grayscale.
- Section 14's limits hold with a full 30 x 14 tower.
- It works offline and with reduced motion.
- All art is original, with no traced, copied or unlicensed work.
