# Floorplay

A tower-building game for phones. You start with one floor, one tenant and $4,000. Build condos, offices and shops, set the rents, hire a crew, add elevators and grow to 30 floors, 14 wide.

**Play:** https://mrfontrho.github.io/Floorplay/

It installs from the browser, plays without internet and updates itself. Towers are saved only on the player's phone. There are no accounts, ads or purchases.

## Run it

```
npm install
npm run dev        # the game, and the art gallery at /gallery.html
npm test           # rules and saves
npm run balance    # simulated landlords play 300 days each
npm run early      # how long new players wait between purchases
npm run build      # makes dist/
npm run icons      # redraws the app icons (needs Playwright)
```

## Where things are

| Folder | Holds |
|---|---|
| `src/game` | The rules. No drawing. All numbers are in `data.ts` |
| `src/art` | Every picture. Read [ART-GUIDE.md](src/art/ART-GUIDE.md) before changing one |
| `src/view` | The tower on screen: camera and drawing |
| `src/ui` | Panels, cards and tips |
| `scripts` | The simulated player, balance runs, icons |
| `docs/plan` | The design plan and mock-ups |

## Publishing

Every push to the working branch or `main` is tested, built and published by GitHub Actions. This needs **Settings > Pages > Source** set to **GitHub Actions** once.

The fonts are Londrina Solid and Rubik, both under the SIL Open Font License.
