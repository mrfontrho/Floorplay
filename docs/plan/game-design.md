# Floorplay: game design

Status: plan for the owner's approval. No game code yet. Numbers come from a throwaway simulation (section 12) and need tuning again in a playable build. Disagreements and how they were settled are in [decisions.md](decisions.md); screens are in [visual-design.md](visual-design.md).

## 1. Pitch

**You own a small building on a busy street. Fill it, look after the people inside, and build it up into the best address in town.**

**Goal:** earn five stars by growing one small ground floor into a tower with a roof garden. Then finish the job: **30 floors tall, 14 slots wide**.

What makes it its own game:
- **You are a landlord, not just a builder.** Rent is the main lever, and the game always shows what a change will do before you commit.
- **Tenants are neighbors with names.** Each unit has a named tenant who leaves sticky notes on the door ("The café is lovely. The noise is not.").
- **Regulars.** A tenant who stays happy (70+) for 15 days in a row becomes a Regular: they pay 10% more and cheer up the units on either side. Keeping people is worth more than squeezing them.
- **No surprises.** Nobody leaves without a visible countdown, and nothing bad happens while the app is closed.

## 2. Core loop

| Scale | What the player does |
|---|---|
| 30 seconds | Spot a need (an empty slot, a frown, a full elevator) → build, fix or change a rent → see the response |
| One session (2 to 5 min) | Collect the "while you were out" rent, solve one or two problems, spend on units, a floor or a wider building, get closer to the next star |
| One week | Earn stars, unlock new unit types, rework the elevators as the tower gets taller, share a postcard |

**First 5 minutes**
1. Open straight onto your building: **one floor, 7 slots wide**. A front door, one Studio Condo with a tenant (Lena) already paying, an empty space, and **$4,000**. No menus.
2. A note on Lena's door asks for a shop nearby. Build a Corner Shop ($800). Her happiness goes from 61 to 79.
3. Tap **Add floor** ($600). The crane lifts in floor 2, and you place a Small Office or two Studio Condos.
4. Raise one rent by 10%. The preview shows income up and happiness down. You decide.
5. Tidy a messy hallway by tapping it, then learn that a cleaner can do it for you.
6. The goal card appears: "2 stars: 18 people, 5 floors, 60 happiness." Floor 5 needs your first elevator.

After that, hints appear only when needed.

## 3. Tower rules

| | Start | Full size |
|---|---|---|
| **Floors** (the ground floor counts as floor 1) | 1 | 30 |
| **Width** | 7 slots | 14 slots |
| **Elevators** | 0 | 4 |

- **Slots:** units take 2, 3, 4 or 6 slots. An elevator shaft takes 1. A leftover single slot becomes a storage closet with no effect.
- **Front door:** slots 4 and 5 of the ground floor, for good. One elevator may stand in either of them and costs no ground-floor space. The rest of the ground floor takes any unit, but street noise adds 1 for homes and offices.
- **Adding a floor:** always on top. The price depends on width: $600 for floor 2 at 7 wide, then 17% more for each floor after it. Examples: floor 8 at 9 wide $1,960; floor 16 at 11 wide $8,420; floor 30 at 14 wide $96,550.
- **Widening:** the whole building at once, onto the empty lot on the **right**. Every floor gains the new slots, and nothing you built moves.

| Widen | Opens at | Price | Example |
|---|---|---|---|
| 7 to 9 | 2 stars | $800 + $260 per floor | 8 floors: $2,880 |
| 9 to 11 | 3 stars | $5,000 + $500 per floor | 12 floors: $11,000 |
| 11 to 14 | 4 stars | $20,000 + $1,500 per floor | 15 floors: $42,500 |

- **Height limit by star:** 5, 10, 16, 24, 30 floors.
- **Changing your mind:** Undo gives a full refund for 5 seconds. After that, moving a unit costs 10% of its price and the tenant stays, and demolishing refunds 50%. Building a shaft through a unit offers to move that unit first.
- **Height:** homes and offices earn 1% more for each floor above the ground. Shops do not.
- **Noise:** each unit makes 0 to 3 noise. It reaches units touching it: left, right, above and below. Each point takes 20 off a home's Quiet score, or 10 off an office's. Offices do not disturb other offices. Shops and amenities do not mind noise. An elevator shaft counts as 1 noise to a home beside it.

This creates natural zoning (shops low, homes high) without hard rules.

## 4. Units (version 1)

**Condos rent. They never sell.** A sale would be one payment and then nothing to manage, and the owner asked for rent.

Rent and upkeep are per game day, at 1 star.

| Unit | Slots | Cost | Rent | Upkeep | People | Rush trips | Noise | Wants nearby (two each) | Star |
|---|---|---|---|---|---|---|---|---|---|
| **Studio Condo** | 2 | $600 | $60 | $12 | 2 | 1 | 0 | Laundry within 3 floors; shop or café within 5 | 1 |
| **Family Condo** | 3 | $1,400 | $115 | $20 | 4 | 2 | 0 | Laundry within 3; garden lounge within 4 | 2 |
| **Corner Condo** | 4 | $3,200 | $210 | $36 | 3 | 2 | 0 | Gym within 6; café or restaurant within 5 | 3 |
| **Penthouse** | 6 | $12,000 | $380 | $80 | 4 | 2 | 0 | Gym within 6; roof garden | 4 |
| **Small Office** | 3 | $1,000 | $88 | $22 | 5 | 5 | 1 | Shop or café within 5; Access score 80+ | 1 |
| **Big Office** | 6 | $5,500 | $290 | $60 | 14 | 12 | 1 | Café or restaurant within 5; Access score 80+ | 3 |
| **Corner Shop** | 2 | $800 | $70 | $14 | 1 | 1 | 1 | 8 customers | 1 |
| **Café** | 3 | $2,000 | $145 | $28 | 2 | 2 | 2 | 18 customers | 2 |
| **Restaurant** | 4 | $4,500 | $240 | $50 | 4 | 3 | 3 | 30 customers | 3 |
| **Cinema** | 6 | $12,000 | $460 | $90 | 4 | 8 | 3 | 40 customers | 4 |

**Customers** = 15 per star from the street + 60% of the people living and working in the tower, shared between all shops. Too many shops leave every shop short. Above floor 2, shops score 15% less. **A Cinema brings in 60 extra customers for the whole building.**

Barber, florist, bookstore, noodle bar and so on are looks, not separate rules: the game picks one when you build a Corner Shop, Café or Restaurant.

**Amenities** earn no rent but meet wants, and the later stars require them:

| Amenity | Slots | Cost | Upkeep | Noise | Star |
|---|---|---|---|---|---|
| Laundry | 2 | $700 | $15 | 1 | 1 |
| Garden Lounge | 3 | $1,800 | $25 | 0 | 2 |
| Gym | 4 | $5,000 | $60 | 1 | 3 |
| Roof Garden | the roof; needs 20 floors, and moves up with the roof | $40,000 | $150 | 0 | 4 |

**Renovate** (from 3 stars): pay twice a unit's build cost for +25% rent and +5 happiness, once per unit. It keeps early units useful and gives later money a purpose.

## 5. Rent

**The lever:** a stepper from **70% to 150% of market rent**, in 10% steps. Set it for one unit, or "all Studio Condos". A new rent is fixed for 3 days.

**Market rent** = base rent × (1 + 8% per star after the first) × (1 + 1% per floor, homes and offices).

**Response**
- Above 100%: each 1% takes **1 point** off happiness.
- Below 100%: each 1% adds **half a point**.
- **Patience** starts at 100. Each day below 60 happiness, it falls by the gap (60 minus happiness). At 60 or above it recovers 5 a day. At 0 the tenant leaves, and cleaning up costs you 2 days' market rent.
- **Empty units** fill an interest meter by (expected happiness minus 20) each day. At 100, someone moves in. At 20 or lower, nobody applies and the sign says so.

The sheet always shows the result in words before you confirm: "$143 a day. Kim will leave in about 13 days."

**Worked example: the Okafor family, a Family Condo on floor 4, at 2 stars.** Market rent is $115 × 1.08 × 1.03 = **$128**. Happiness at that rent is 82 (worked out below).

| Rent | Happiness | What happens | Average per day |
|---|---|---|---|
| 100%, $128 | 82 | Stays, becomes a Regular | $128, later $141 |
| 110%, $141 | 72 | Stays, becomes a Regular | $141, later **$155** |
| 120%, $154 | 62 | Stays, but never becomes a Regular | $154 |
| 130%, $167 | 52 | Leaves after about 13 days; about 4 days empty; $256 clean-up | About $113 |

So the greedy price earns least, and 110% with a loyal tenant matches 120%. Take away the lounge and laundry and the family would score only 47 at market rent. **Better buildings earn the right to charge more.**

## 6. Happiness

| Part | Weight | Score out of 100 | Fix |
|---|---|---|---|
| **Access** | 25% | Stairs or elevator, distance and wait | Elevator, upgrade, move the unit |
| **Quiet** | 20% | 100 minus neighbor noise | Move or swap a unit |
| **Care** | 20% | Average of cleanliness and repair | Hire, or tap to fix |
| **Nearby** | 35% | 0, 50 or 100 (shops: share of customers they need) | Amenity or shop in range |

Then add or subtract the rent effect. Example above: Access 70, Quiet 60, Care 86, Nearby 100 = 17.5 + 12 + 17.2 + 35 = **82**.

**Worst-problem cap:** before rent, happiness cannot be more than 45 above the lowest of Access, Quiet and Care. A lovely condo nobody can reach is still a bad condo. The screen says "Held back by noise".

**What the player sees:** a face only when something changes; one note naming the biggest cause; four tappable bars that jump to the cause. Weights and patience are never shown as numbers, only "Leaves in about 4 days".

## 7. Stairs and elevators

**Stairs** are free, on the outside left wall, and serve floors 2 to 4 with Access 95, 80 and 50. **Floor 5 needs an elevator.**

**Elevators: up to 4.** One elevator is one shaft, one slot wide, with one cabin.
- **Price:** $1,500 + $200 per floor above the ground, and $200 for each floor added later.
- **Levels:** 1 Standard, 2 Fast ($2,000), 3 Express ($2,500). Levels 2 and 3 carry two and three times as much. Upkeep is $40 per level.
- **Floors served:** drag two handles to choose the lowest and highest floor. It always stops at the ground floor and passes the rest. Changing this is free.

**Access by elevator** = 100, minus 8 for each slot walked beyond 2, minus the wait.

**Trips it can carry each rush** = level × 1,000 ÷ (20 + 2 × floors climbed + 3 × floors served)

| Serves | Standard | Fast | Express |
|---|---|---|---|
| Floors 2 to 7 | 20 | 40 | 60 |
| Floors 23 to 30, passing the rest | 10 | 20 | 29 |
| Floors 2 to 30 | 6 | 12 | 18 |

**Wait:** no penalty up to 70% full. From 70% to 100% it rises to 30. Beyond that it takes 1 more point per 1%, and the sheet says "Too full". People choose whichever elevator gives them the best Access.

**Why build more than one?** One is right for a small tower. By about 9 floors a second lets you split low and high floors, a third helps from about 15, and a full 30-floor tower works best with four. Each one costs a slot on every floor it passes, so it is never free.

## 8. Workers

| Role | Wage per day | Looks after | If short-staffed | Star |
|---|---|---|---|---|
| **Cleaner** | $100 | 30 cleaning jobs | Cleanliness drops up to 12 a day | 1 |
| **Technician** | $140 | 40 repair jobs | Repair drops up to 12 a day. Below 40, elevators can break for a day | 1 |
| **Front Desk** | $120 | 120 people | Nothing bad. Fully staffed, empty units fill 50% faster | 3 |
| **Manager** | $250 | Whole tower, one only | Nothing bad. Better income while closed; can hold rents at "highest that keeps people happy" | 3 |
| **Elevator Operator** | $70 | One elevator, always the fullest | Nothing bad. That elevator carries 30% more | 2 |
| **Promoter** | $90 | Three at most | Nothing bad. 40 more customers, and shops pay 5% more | 2 |
| **Security Guard** | $120 | 100 people | Nothing bad. Noise bothers tenants half as much, and everyone is 3 happier | 4 |

**What a building asks of the crew depends on its kind.** Homes mostly need repairs (per slot and floor: 0.4 cleaning, 1 repair), offices mostly need cleaning (1 and 0.4), shops some of both (0.8 and 0.6). Some have their own numbers: food places and hotels are dirty, arcades, data centers and aquariums break a lot, storage needs hardly anything. Each elevator level adds 8 repair jobs. Workshops and supply rooms can do up to half of the work; people do the rest. The Build menu shows both numbers before you pay, and the staff sheet says where most of the work comes from.

- Workers have names and faces, pick their own jobs, and need no scheduling. The player decides **how many**.
- When fully staffed, cleanliness and repair recover 15 a day.
- **You can help.** Tapping messes and repairs does the work of half a cleaner and half a technician, which covers the opening floors. At most 3 things to tap show at once.
- The staff sheet shows cover, for example "Cleaner: 24 of 30 cleaning jobs", with one button to hire.
- Hiring is instant. Letting someone go is free.

## 9. Progression

All targets must hold for 3 days in a row. Stars are never taken away.

| Star | People | Average happiness | Floors | Also | Unlocks | Bonus |
|---|---|---|---|---|---|---|
| 2 | 18 | 60 | 5 | | Family Condo, Café, Garden Lounge, 9 wide, 10 floors | $1,000 |
| 3 | 50 | 65 | 9 | Laundry | Corner Condo, Big Office, Restaurant, Gym, Front Desk, Manager, Renovate, 11 wide, 16 floors | $3,000 |
| 4 | 95 | 70 | 15 | Garden Lounge | Penthouse, Cinema, Roof Garden, 14 wide, 24 floors | $10,000 |
| 5 | 190 | 75 | 22 | Gym, Roof Garden | 30 floors, the final goal | $30,000 |
| **Skyline Crown** | 265 | 75 | 30 | 14 wide | Crown on the roof, special postcard, free play | |

**Events:** about one every 6 days, one at a time, only while playing. Never during the first 10 days. A visitor waits at the front door (or by the bottom bar when the door is out of sight) until the player taps them. Nothing is decided for the player, and nobody new comes while one waits.

| Event | Choice |
|---|---|
| Street fair | Pay $5 per person for 50% more customers for 3 days, or skip |
| Loud party | Have a word (that tenant −10) or let it go (neighbors −10), for 2 days |
| Cold snap | Turn up the heat (upkeep +25% for 3 days) or offer blankets (homes −5) |
| Elevator check | Service now for a fee, or risk a one-day fault |
| Surprise guest | A critic visits one named unit in 3 days. Have it at 75+ for a cash prize |
| Good neighbor | A Regular asks for a small favour and gives a gift in return |

**Late game (4 and 5 stars):** Penthouses, Renovate, a fourth elevator, re-zoning and turning tenants into Regulars. **Endgame:** the five-star ceremony, then the climb from 22 to 30 floors for the Skyline Crown. After that, free play with medals (all Regulars, 90 happiness, no elevator over 70%). A second building comes after version 1.

### Simpler screens and landmarks, added after a play test

- **Goals starts with the tenants.** If something makes several tenants unhappy, it comes first with a button to the cure (`trouble` in the engine). The next step only suggests things that can be done now.
- **Warnings are grouped:** one message for everybody, at most every 3 days. Unhappy rooms show a small face; the three closest to leaving show a countdown.
- **Build stays open** after building, ready for the next one. The newest buildings come first and only the next locked one shows.
- **Rents** shows profit, the five least happy tenants, and Low, Fair or High (80, 100 or 120% of market) for each type. Exact rents are still on each tenant's own screen.
- **The bottom bar** has Staff, Build and Goals. Money opens Rents, and the face opens Views.

| Roof landmark (needs 30 floors) | Cost |
|---|---|
| Neon Sign with the tower's name | $150,000 |
| Giant Clock, shows the time of day | $400,000 |
| Helipad | $900,000 |
| Golden Cat | $2,000,000 |

They change nothing but the view and the postcard. They give the money earned after the Skyline Crown somewhere to go.

### Tall and small buildings, added after play feedback

A tall building stands on two or three floors, needs all of them free, and touches neighbors on every one. An elevator that stops at any of its floors serves it.

| Star | Building | Slots x floors | What is different about it | Cleaning / repair jobs |
|---|---|---|---|---|
| 1 | Micro Loft | 1 x 1 | The smallest home there is. Wants a laundry within 3 floors and a shop or café within 5. | 1 / 1 |
| 1 | Pet Shop | 2 x 1 | Pays more than a Corner Shop, but it barks. Needs 10 customers. | 3 / 1 |
| 1 | Townhouse | 2 x 2 | A home with its own stairs. Wants a laundry within 3 floors and a shop or café within 5. | 2 / 4 |
| 2 | Dentist | 2 x 1 | Its patients bring 6 customers for your shops. Wants a shop or café within 5 floors and very easy access. | 3 / 1 |
| 2 | Market Hall | 3 x 2 | Tenants count it as both a shop and a café. Needs 34 customers. | 8 / 3 |
| 2 | Solo Office | 1 x 1 | One desk and big plans. Wants a shop or café within 5 floors and very easy access. | 1 / 1 |
| 2 | Supply Room | 1 x 1 | Does 30 cleaning jobs, as much as a cleaner, for less than half the wage. | 0 / 0 |
| 3 | Arcade | 2 x 1 | High rent for its size, and very loud. Needs 22 customers. | 1 / 4 |
| 3 | Climbing Gym | 2 x 3 | Earns rent and pleases homes within 5 floors, like a gym does. Needs 26 customers. | 3 / 5 |
| 3 | Design Studio | 4 x 2 | Houses more people than any other building. Wants a café or restaurant within 5 floors and very easy access. | 8 / 3 |
| 3 | Photo Booth | 1 x 1 | Small, but it brings 10 customers and needs only 6. | 1 / 2 |
| 4 | Indoor Jungle | 3 x 2 | Homes within 5 floors pay 20% more rent. Also counts as a garden lounge. | 6 / 3 |
| 4 | Jeweler | 1 x 1 | The best rent a single slot can earn. Needs 12 customers. | 1 / 1 |
| 4 | Sushi Bar | 2 x 1 | Tenants count it as a restaurant, at half the width and far less noise. Needs 18 customers. | 3 / 1 |
| 5 | Observatory | 2 x 1 | Rent rises 3% with every floor, so build it high. Needs 20 customers and brings 30. | 1 / 3 |
| 5 | Space Museum | 4 x 3 | A real rocket, three floors tall. Needs 90 customers and brings 120. | 6 / 10 |

### Building types added after play feedback

Three new kinds at every star level, each a different width with its own job. Existing kinds keep their stars.

| Star | Building | Slots | What is different about it |
|---|---|---|---|
| 1 | Newsstand | 1 | Silent shop that fills the smallest gap |
| 1 | Shared House | 3 | Five people in a small home, but noisy |
| 1 | Storage | 4 | Wants nothing and hears nothing. No people |
| 2 | Workshop | 1 | Does a technician's 20 repair jobs |
| 2 | Bakery | 2 | Silent shop that homes can live above |
| 2 | Artist Loft | 4 | A home that never minds noise |
| 3 | Daycare | 3 | Homes within 3 floors pay 15% more |
| 3 | Nightclub | 4 | Best rent per slot at 3 stars, and the loudest |
| 3 | Hotel Suites | 5 | High rent, heavy elevator use |
| 4 | Meeting Hub | 2 | Offices within 4 floors pay 15% more |
| 4 | Spa | 5 | Earns rent and also counts as a gym for tenants |
| 4 | TV Studio | 7 | Its audience is 25 extra customers |
| 5 | Data Center | 4 | High rent and no elevator trips, but adds 8 repair jobs |
| 5 | Aquarium | 6 | Brings 100 customers |
| 5 | Sky Mansion | 7 | The highest rent of any building |

### Prices changed after play feedback

Players waited too long for money early on, so the numbers in the tables above are out of date. `src/game/data.ts` is the source of truth.

- Studios, shops, offices, laundries, families, cafés and lounges cost about half as much and earn about a quarter to a third more.
- Corner Condos, Big Offices, Restaurants, Gyms, Penthouses and Cinemas cost a quarter to 38% less, and those that pay rent earn 28% to 37% more, so they stay worth building.
- Floors start at half price, reach full price at floor 16 and double at floor 30. The first elevator costs $500 less.
- Simulated players now earn their second star on day 8 (it was 22), third by day 32 (68), fifth around day 115 (202) and the Crown around day 200 (279 at best).

## 10. Time, closing the app, and debt

- **A day is 30 seconds** at 1x, 15 at 2x and 7.5 at 4x (it was 60, 30 and 15 before play feedback). Controls: **pause, 1x, 2x, 4x**. Time keeps running in Build, elevator, Rents, Staff and tenant screens. Goals, Settings and pop-up cards pause it.
- Each day has morning and evening rushes. Rent and wages settle each morning.
- **While closed, only income runs.** The tower earns one day per 30 real minutes at **50% of daily profit**, for up to 8 hours. A Manager makes that **75% for up to 12 hours**.
- **Why it is fair:** nobody moves out, nothing gets dirty, no events occur, and stars do not progress. If the tower is losing money, closed time counts as $0. If the phone's clock goes backwards, it also counts as $0. There are no streaks.

**Debt has no game over.**
- Below $0 you cannot build or hire, but you can change rents, move, demolish or let staff go.
- After 5 days below $0, the bank offers a **Rescue Plan**: cash is brought up to $1,000, repaid from 15% of rent, and never more than $5,000 owed. It points at the three biggest losses (for example, "5 laundries, 2 tenants").
- The only costs are the slower repayment and a line in the tower's history.

## 11. Sharing, version 1 scope and risks

**Sharing without a server**
- **Postcard:** a picture of the whole tower with its name, stars and people, sent through the phone's share sheet. It includes the game's link and QR code.
- **Invite:** the same QR, text and copy-link screen as Jerry's Slots.
- **Backup code:** a file to save or move your tower to another phone.
- **Later: Visit link.** The layout packed into a web link, so a friend can look around your tower. It needs no server, but link length needs testing.

| Version 1 | Later |
|---|---|
| One building, up to 30 floors by 14 slots and 4 elevators, 10 rental units, 4 amenities, 4 worker roles, rents, Regulars, 6 events, 5 stars, closed-app income, postcard, backup | Visit link, second lot, basements and parking, escalators, seasons, decorating, weekly challenge, hotel rooms |

If time is short, cut in this order: Cinema, three of the events, Renovate.

**Top risks**
1. **Too much on a small screen.** At 14 wide a slot is only 22px. Test the rent and elevator sheets on a real phone first.
2. **Elevator rules feel hidden.** The queue and the elevator view must make the cause obvious.
3. **Players could set and forget.** Regulars, events and star goals must keep giving small decisions.
4. **Money piles up at the end.** The climb to 30 floors absorbs it for a while. After the Crown there is little to buy, and a second building is the real answer.
5. **Lost saves.** A browser may clear storage, so prompt for a backup at 3 stars.

## 12. Economy check

The simulation builds units slot by slot from 1 floor by 7 slots up to 30 by 14, and runs the formulas above day by day. "5★" and so on are the game day reached. The scripts were temporary and are not in this repository.

| Player | 2★ | 3★ | 4★ | 5★ | Crown |
|---|---|---|---|---|---|
| Sensible, never closes the app | 22 | 60 | 114 | 189 | 232 |
| Sensible, plus half a day of closed-app income per day played | 16 | 46 | 75 | 123 | 171 |
| Sensible, plus a full day of it | 14 | 35 | 65 | 100 | not by 300 |
| All rents left at 100% | 28 | 78 | 171 | 271 | 327 |
| All rents 110% | 26 | 71 | 140 | 222 | not by 400 |
| All rents 120% | 25 | 62 | 126 | not by 400 | |
| All rents 130% | 24 | 70 | never | | |
| Greedy: 150% and half the staff | never | | | | |
| Greedy for 60 days, then sensible | 65 | 117 | 168 | 241 | 285 |
| Neglectful: no staff, no rent changes | never | | | | |
| Neglectful for 100 days, then sensible | 117 | 153 | 202 | 285 | 333 |

**Real time (estimate):** with two 5-minute sessions a day, five stars should take roughly **two weeks** and the Crown about **three**. This rests on a guess of 8 to 10 game days played per real day, made when a day took 60 seconds. At 30 seconds it could be about half as long.

**Does each elevator earn its place?** Yes, at full size.

| Elevators allowed | Late profit per day | Furthest goal |
|---|---|---|
| 1 | $4,200 | 4 stars |
| 2 | $10,400 | 5 stars, day 202 |
| 3 | $11,100 | 5 stars, day 184 |
| 4 | $22,000 | Crown, day 232 |

The third one mainly brings speed; in another layout it raised profit from $9,200 to $14,100. Four at the far left edge earned 30% less than four near the middle. The game never needs a second elevator before about 9 floors.

**Do other choices matter?**
- **Staff:** none stalls at 2 stars; half stalls at 3 stars and loses money.
- **Width:** never widening stalls at 2 stars.
- **Unit mix:** with the retuned prices, the simulated player used every unit in at least one successful run. Family and Corner Condos became the backbone. Without Corner Shops the Crown came 41 days later.
- **Homes only** still reaches the Crown, but 33 days later. Offices or shops alone never got past 1 star. All three families together are fastest.

**Known weak spots**
- **Restaurant, Café and Big Office are matters of taste.** Removing any one of them did not hurt profit. **Cinema** was used in some runs and ignored in others.
- **The simulated player gets stuck at some goals** through its own habits, for example stopping just short of a population target. The "not by 300" result above looks like this, but I have not proved it.
- **An elevator in slot 4 instead of slot 5** made the simulated player stall, because it kept too much space free for a second shaft. A person would not, but this is untested.
- **Badly started towers can stall at 1 star.** I built 60 towers at random for 60 days (57 needed a rescue), then handed them to the sensible player. 48 went on to 4 stars; 12 were still short of 3 stars. I looked at the 12 that were still at 1 star after 120 days: all were making money, but 1 to 10 people short of the 18 needed, with a small tower full of shops and laundries. The simulated player never swaps units that early. A person could replace a shop with a Small Office (5 people), so I read this as a missing hint, not a dead end, but that is untested. The goal card should say which unit adds the most people, and the first playable build should test it.

**Not covered:** events, moving units, the Manager's better closed-app rate, how long people take to decide, and fun. The simulated player also sets rents more precisely than a person would.

## 13. Screens and states

**Screens:** tower view; build sheet (with locked items); placement preview; widen preview; unit and rent sheet; elevator sheet with floor handles, level and percent full; staff sheet; goals; money summary; event card; "while you were out"; Rescue Plan; star ceremony; postcard; settings, backup, invite and install help.

**Unit states:** empty (nothing built), for rent, nobody interested, occupied (happy, fine, unhappy), packing with days left, Regular, renovated, dirty, needs repair, selected, being moved.

**Elevator states:** normal, busy, too full, broken, passes this floor. **Tower views:** Happiness, Rent, Noise, Care, Elevators.
