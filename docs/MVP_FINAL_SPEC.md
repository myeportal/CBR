# Cannon Ball Run — Finalized MVP Spec

- Date: `2026-12-17`
- Status: `Recommended for founder approval`
- Scope level: `Playable browser MVP / vertical slice`

## 1) MVP decision lock

### Product format
Build Cannon Ball Run as a **single-player browser racing game** with a **2.5D behind-the-car arcade chase camera**.

### Why this is the recommended lock
- gives the strongest speed fantasy for a coast-to-coast run
- is more marketable and visually readable than top-down for an early demo
- is materially cheaper than a true open-world U.S. driving sim
- fits the imported plan's racing fantasy while protecting scope

### MVP promise
`Race from the West Coast to the East Coast through a sequence of high-speed route stages, manage heat/fuel/damage risk, hit checkpoints, beat target times, and improve your car between runs.`

## 2) Core gameplay format

### Session structure
A single run is split into **6 crafted stages** representing a cross-country route:
1. Pacific launch
2. desert sprint
3. mountain pass
4. plains night run
5. midwest storm stretch
6. east-coast final push

Each stage is a short authored highway sequence with:
- traffic pressure
- hazards
- checkpoint timer extension
- regional visual identity

### Run objective
Reach the final finish line before the overall timer expires while posting the best possible total time.

### Fail states
- timer reaches zero
- vehicle damage reaches zero
- heat maxes out for too long and triggers engine failure

### Success state
Complete all 6 stages and receive a results grade based on:
- total time
- remaining vehicle condition
- number of clean passes / near misses
- checkpoint consistency

## 3) Control model

### Platform target
- `Desktop web first`
- keyboard primary at MVP
- controller support optional stretch after core loop feels good

### Recommended controls
- `W / Up Arrow` = accelerate
- `S / Down Arrow` = brake
- `A,D / Left,Right` = steer / lane shift bias
- `Space` = boost
- `Shift` = handbrake / hard dodge
- `Esc` = pause

### Driving model
Use an **arcade handling model**:
- forgiving steering
- readable drift-lite slip at high speed
- lane-based traffic avoidance feel layered onto free steering
- no simulation-grade physics target for MVP

## 4) MVP core systems

## 4.1 Driving + camera
- behind-car chase camera with subtle sway and speed FOV pulse
- vehicle top speed, acceleration, grip, braking stats
- traffic and hazard collision feedback

## 4.2 Stage + checkpoint progression
- 6 sequential stages
- checkpoint gates every 20 to 35 seconds of target play
- checkpoint grants timer extension and updates stage rank
- lightweight stage intro card on entry

## 4.3 Resource / risk model
Use exactly **three live pressures** in MVP:
- `Timer` = overall run pressure
- `Heat` = rises from boost/high sustained speed; cools when easing off
- `Damage` = caused by collisions and hazard hits

This is intentionally simpler than separate fuel + tire + police + damage systems.

## 4.4 Boost system
- boost meter refills slowly from clean driving / near-miss play
- using boost increases speed sharply but also raises heat quickly
- boost should feel exciting enough to define player risk choices

## 4.5 Hazards
Lock the MVP hazard set to 4 types:
- civilian traffic cars
- road obstacles / debris
- weather visibility disruption
- police heat moments as short chase-pressure events, not full AI pursuit systems

## 4.6 Upgrade loop
Player earns credits after each completed or failed run.

### Upgrade categories
1. engine tuning
2. cooling system
3. chassis durability
4. nitro capacity
5. handling/grip

### MVP rule
- 3 upgrade tiers each
- simple stat deltas only
- no crafting, parts inventory, or cosmetic rarity systems yet

## 4.7 Meta progression
- local save only
- unlock later stages via repeated progression or use full-route practice unlock after first completion
- best times stored locally

## 5) Screen list

### Must-have screens
1. `Title Screen`
2. `Main Menu`
3. `Run Setup / Route Overview`
4. `Garage / Upgrades`
5. `Race HUD`
6. `Pause Menu`
7. `Stage Complete Overlay`
8. `Run Results Screen`
9. `Settings / Controls`

### Nice-to-have only if time remains
- tutorial modal
- leaderboard stub
- game over recap with upgrade shortcut

## 6) Content target for MVP

### Vehicles
- 1 playable car archetype with upgradeable stats
- optional second skin if art time allows

### Environments
- 6 route stage themes
- reusable prop kit across stages
- no free-roam U.S. map driving

### Audio
- placeholder engine loop
- boost cue
- collision cue
- checkpoint / results stingers

## 7) Visual direction
- stylized Americana arcade look
- strong sunset/night/weather color scripting
- readable road, traffic, and hazard silhouettes
- speed lines, motion blur-lite, and UI pulse over realism
- avoid realistic licensed-car expectations in MVP art

## 8) Technical stack lock

### Recommended stack
- `Vite`
- `React`
- `TypeScript`
- `React Three Fiber`
- `Three.js`
- `Zustand`
- `React Router` for shell navigation
- `Tailwind CSS` for menu/HUD speed
- `localStorage` persistence
- `Vitest` for small logic tests

### Why this stack
It is fast to scaffold, browser-native, and aligned with the prior Phase 1 brief and imported business-plan direction without forcing backend or Web3 work too early.

## 9) Explicit MVP exclusions
Do **not** include in MVP:
- real-time multiplayer
- open-world U.S. map driving
- NFT inventory
- token economy
- wallet connection
- marketplace
- account system
- backend economy services
- live ops features

## 10) Post-MVP expansion path
If the MVP is fun, Phase 2 can evaluate:
- async ghost leaderboard competition
- synchronous race events
- cosmetic ownership layer
- Mapbox-backed meta map UI
- Web3 or premium monetization path

## 11) Founder decisions still required
These are now reduced to approval checks, not open exploration:
1. approve the 2.5D chase-camera format
2. approve Web2-first / Web3-later scope
3. decide whether police pressure should stay light-touch or become a bigger fantasy pillar in Phase 2
4. decide whether the current project name is safe to keep publicly

## Recommendation
Approve this MVP exactly as scoped and begin prototype production against the scaffold plan and milestone breakdown.