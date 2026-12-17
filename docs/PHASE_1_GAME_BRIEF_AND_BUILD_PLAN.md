# Phase 1 Game Brief + Build Plan — Cannon Ball Run

## Source basis
This Phase 1 brief is based on:
- the existing I2C intake/docs in this repo
- the Telegram attachment imported under `reference/imports/2026-12-17-telegram-cbr-zip/`
- the one-page `CannonBall_Run_Business_Plan.pdf`

## Current product direction
Build `Cannon Ball Run` as a cross-country racing game framed around a coast-to-coast U.S. run. The imported plan points toward a multiplayer Web3 racing product, but the safest Phase 1 path is to validate the core racing loop first and defer blockchain dependencies until the game is fun without them.

## Recommended Phase 1 product thesis
Create a **web-playable vertical slice** where players race across a stylized U.S. route, manage speed/risk/resources, and upgrade a vehicle between runs.

### Why this direction
- matches the imported racing + U.S. route concept
- keeps build scope practical for an MVP
- allows later expansion into multiplayer, cosmetics, marketplace, and tokenization
- reduces risk by proving gameplay before Web3 complexity

## MVP definition
### MVP goal
A single-player playable prototype proving that the route-racing loop is fun, readable, and expandable.

### MVP player fantasy
`Outrun rivals across the country, make route/risk decisions, preserve your vehicle, and finish with the best time.`

### MVP loop
1. choose or start a run
2. race through route segments
3. make live decisions around speed, fuel/heat/durability, and hazards
4. reach checkpoints/cities
5. earn currency/results based on time + condition
6. buy upgrades or cosmetic unlocks
7. replay for better times and new routes

## Recommended gameplay model for Phase 1
### Core mode
- single-player time-trial / arcade endurance run
- AI rivals simulated through ghost data or light scripted competitors
- route split into segments/checkpoints instead of full open-world simulation

### Core systems to implement first
- vehicle movement and feel
- segment/checkpoint progression
- speed vs risk tradeoff
- one durability or heat system
- one resource system (`fuel` or `boost`)
- upgrade screen with 3 to 5 meaningful upgrades
- end-of-run scoring/results

### Systems to defer
- live multiplayer
- wallet connection
- NFTs
- token economy
- marketplace
- large map simulation
- advanced garage/customization pipeline

## Platform recommendation
### Phase 1 target
- `Web desktop first`
- optional mobile-responsive UI later, but not as the primary control surface

### Why
- matches proposed React/Three.js stack well
- easiest for internal demos and rapid iteration
- avoids app-store friction during concept validation

## Technical recommendation
### Preferred stack for Phase 1
- `Vite + React + TypeScript`
- `Three.js` for 3D/2.5D scene rendering
- `React Three Fiber` if the team wants cleaner React-native scene composition
- `Zustand` or lightweight state store for game/session state
- simple local persistence via `localStorage`

### Map approach
Use a **stylized route abstraction**, not literal nationwide map navigation for the MVP.

Recommended interpretation:
- U.S. map acts as a meta-progression/navigation layer
- actual race moment-to-moment play happens on crafted segments
- each segment can visually represent region type: desert, highway, city edge, mountain, night stretch

This avoids prematurely building a full GIS-heavy driving sim.

## Web3 recommendation
Treat blockchain as **Phase 2+ only** unless the founder explicitly wants Web3-first.

### Best Phase 1 posture
- keep upgrade/cosmetic inventory off-chain
- model digital ownership internally first
- design metadata structures so cosmetics can later become NFTs if desired
- leave `Solana` as a later integration candidate rather than an MVP dependency

### Reason
The attachment suggests Web3 monetization, but gameplay validation should come first.

## Art / UX direction
### Visual direction
- arcade racing energy
- stylized Americana road-trip atmosphere
- readable HUD over realism
- strong speed sensation, weather/region mood, and checkpoint drama

### UI surfaces needed in Phase 1
- title screen
- run start / route select
- in-race HUD
- pause state
- results screen
- garage / upgrades

## Practical build plan

### Phase 1A — Design lock
Deliverables:
- confirm gameplay format: `top-down`, `behind-car arcade`, or `2.5D chase`
- confirm MVP platform: `web desktop`
- confirm single-player-first approach
- define upgrade categories and fail states
- define art direction reference set

Output:
- final MVP spec
- wireframe sketches
- mechanic list

### Phase 1B — Prototype foundation
Build:
- frontend app shell
- basic game scene
- controllable vehicle
- segment/checkpoint system
- timer and results state
- placeholder HUD

Success gate:
- player can complete a run from start to finish

### Phase 1C — Gameplay loop proof
Build:
- risk/resource system
- at least 3 hazards or encounter types
- upgrade economy
- replay loop
- better feedback/audio hooks/placeholders

Success gate:
- repeat play is meaningfully different and upgrades matter

### Phase 1D — Vertical slice polish
Build:
- stylized environment pass
- onboarding/tutorial text
- balancing pass
- save/load progression
- founder demo package

Success gate:
- playable demo feels presentation-ready for internal review

## Proposed repo expansion
When implementation starts, add:
- `game/` or `app/` for source
- `docs/design/` for mechanic specs
- `docs/art-direction/` for visual references
- `reference/imports/` for source materials like this PDF

## Immediate next tasks
1. lock the camera/gameplay format
2. decide whether this is Web2-first with optional Web3 later, or truly Web3-first
3. choose the MVP control model and route structure
4. scaffold the actual prototype repo/app
5. convert this brief into a milestone board with engineering tasks

## Open questions
- Should racing feel more like simulation, arcade, or strategy-racing?
- Is multiplayer a business requirement or a later growth feature?
- Is the U.S. map diegetic gameplay or a progression wrapper?
- Does `Solana` remain the intended chain, or was it only a brainstorming suggestion?
- Is the product supposed to be a premium indie game, F2P live game, or Web3 collector ecosystem?
- Is the project name temporary pending IP review?

## Decision lock applied
The recommended Phase 1 lock is now:
- **2.5D behind-the-car arcade chase camera**
- **single-player desktop-web MVP**
- **6 authored route stages instead of open-world simulation**
- **timer + heat + damage as the primary run pressures**
- **garage upgrades and local persistence only**
- **Web3 deferred until after fun-first validation**

See also:
- `docs/MVP_FINAL_SPEC.md`
- `docs/PROTOTYPE_SCAFFOLD_PLAN.md`
- `docs/MILESTONE_TASK_BREAKDOWN.md`

## Recommendation
Proceed with a **fun-first browser vertical slice** and explicitly postpone token/NFT implementation until after the single-player loop is validated.
