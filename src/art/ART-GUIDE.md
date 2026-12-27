# Floorplay art guide

For anyone redrawing the game, including Codex. Everything visual about the building lives in `src/art/`. You can change any picture here without touching the rules, and you can't break a saved tower by doing so.

## See it

```
npm install
npm run dev
```

- `/gallery.html` shows every picture the game can draw, in every state. Work here.
- `/` is the game. Pictures reload as you save.

## The one rule

**The game imports only `src/art/index.ts`.** Keep the names, arguments and sizes of what it exports. Change anything behind them.

| File | Holds |
|---|---|
| `tokens.ts` | Every color, sky, skin tone, size and timing |
| `kit.ts` | Shapes (`R` rectangle, `O` circle, `P` path, `L` line, `G` group, `T` text), patterns, gradients, room walls and floor |
| `people.ts` | People, hair, poses, cats and dogs |
| `furniture.ts` | Sofas, lamps, plants, windows, awnings |
| `rooms/` | One function per room, by family |
| `shaft.ts`, `exterior.ts`, `scenery.ts` | Elevators, roof, crane, stairs, houses, street, skyline |
| `workers.ts`, `icons.ts` | Staff, messes, faces, pins, button icons |
| `index.ts` | What the game may ask for |

Screens and buttons are HTML: `src/style.css` for the look, `src/ui/` for the content. `src/view/tower.ts` places the pictures and draws the frame, slabs, floor numbers and signs.

## Sizes

Art units, not pixels. A 390px phone shows them at 0.8 to 1.4 times.

- One slot is **28 wide**. A floor is **68 tall**: a 62 room and a 6 slab, which the game draws.
- Rooms are `slots * 28` by 62, with (0, 0) at the top left. The floor line is at **y = 58**.
- Tall buildings are one picture over all their floors: **130 high for two floors, 198 for three** (`roomHeight`). The floor line is 4 units above the bottom. They live in `rooms/tall.ts`.
- Slots: newsstand, workshop 1. Studio, shop, laundry, bakery, meeting hub 2. Family, shared house, small office, café, lounge, daycare 3. Corner condo, loft, storage, data center, restaurant, nightclub, gym 4. Hotel, spa 5. Penthouse, big office, cinema, aquarium 6. Mansion, TV studio 7. `UNITS` in `src/game/data.ts` always has the current list.
- Roof landmarks live in `landmarks.ts`, sized by `LANDMARK_SIZE`. The game draws the clock hands, the rotor and the tower's name itself, at the spots named in that file.
- A person is about 30 tall with (0, 0) between the feet.
- Rooms are clipped to their own rectangle.

## Rules for a room

1. It must read at 44px tall: one big object says what the room is.
2. Leave the left 10 units and right 10 units free of faces. Walls overlap a little.
3. Draw people only with `man`, `kid`, `cat` or `dog`. They disappear by themselves in empty rooms, and change hair, skin and clothes from tenant to tenant.
4. `S.night` is true at night: use it for windows and lamps. The game darkens the room itself.
5. `S.frame` is 0 or 1, the two idle pictures. They swap every 0.7 seconds, so keep the difference small.
6. No words inside pictures. They cannot use the game's fonts and cannot be read aloud. Labels are drawn by the game.
7. Color never carries meaning alone. Faces also change shape.

## Common jobs

- **Another version of a room:** handle one more number in its function, then raise `versions` in `ROOMS`.
- **A new palette:** change `C` and `SKY` in `tokens.ts`. Some furniture has its own colors in place.
- **Use PNG or hand-made SVG instead:** return a complete `<svg>` with the same width and height. A PNG must be embedded as a data address, because pictures are drawn one at a time without network access.

## Performance

Each picture is drawn once per size and then reused, up to 64 MB. Keep a room under about 200 shapes. Avoid filters and blurs, which are slow on older phones.

## Check before you finish

```
npm run build
npm test
```

Then look at the gallery and a tall tower by day and night, on a 390px wide screen and a 360px one.
