# Floorplay: shared brief

Status: planning only. No game code until the owner approves the plan.

## What the owner asked for
- A game to share with others that installs to their phone the way Jerry's Slots does.
- In the style of SimTower (a side-on cutaway tower).
- Players start with a small building and add condos, commercial businesses or office space that generate rent, which pays for more upgrades.
- Advancing adds new floors to a growing tower.
- Elevators and other amenities keep residents happy.
- Players adjust rent up or down to keep the building profitable.
- Players hire workers to maintain the tower.
- The design agents flesh out the remaining details.

## Size requirements from the owner (added in round 2; these override earlier drafts)
- The tower can reach 30 floors.
- The tower can reach 14 wide.
- The player starts with 1 floor, 7 wide.
- Up to 4 elevators are possible.

Producer's reading: "wide" is counted in slots; the starting floor is the ground floor and the 30 floors include it; width is something the player buys, growing from 7 to 14; "4 elevators" means 4 separate shafts.

## Fixed constraints
- Installable web app (PWA), portrait phone first, added to the home screen from a link or QR code, playable offline, updates itself. Jerry's Slots does this with Vite + TypeScript, a manifest, a service worker and GitHub Pages. Reuse that approach.
- No server, no accounts, no real-money purchases, no ads. Saves live on the device.
- One-handed touch play; sessions of 2 to 5 minutes that can also run longer.
- Original names, art and characters; SimTower is a genre reference only.
- Suitable for all ages.
- Working title: Floorplay.

## Ownership
- game-designer: docs/plan/game-design.md
- visual-designer: docs/plan/visual-design.md and docs/plan/mockups/
- Shared record of cross-review and resolved disagreements: docs/plan/decisions.md

## Art handoff (from the owner, round 2)
After the initial build, Codex will review and update the visual graphics. So the build must keep art separate from game rules: all artwork in its own folder behind a small documented interface, colors and sizes in one tokens file, a gallery page showing every room, person, worker and state, and a short art guide with do-not-change rules (grid sizes, ids, state names, touch areas, performance limits).

## Mock-up source
`node docs/plan/mockups/source/screens2.js` redraws every mock-up. Numbers and room layouts are in `data.js`. This is planning art, not game code.
