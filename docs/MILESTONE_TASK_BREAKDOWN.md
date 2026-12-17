# Cannon Ball Run — Milestone and Task Breakdown

- Date: `2026-12-17`
- Planning horizon: `MVP to founder-demo vertical slice`

## Milestone 0 — Spec lock
**Goal:** remove ambiguity before coding.

### Tasks
- [x] finalize MVP format and camera model
- [x] define control scheme
- [x] lock core systems
- [x] define required screens
- [x] lock technical stack
- [ ] founder approve Web2-first / Web3-later scope
- [ ] founder approve naming/IP posture for public usage

### Deliverables
- `docs/MVP_FINAL_SPEC.md`
- `docs/PROTOTYPE_SCAFFOLD_PLAN.md`
- `docs/MILESTONE_TASK_BREAKDOWN.md`

## Milestone 1 — App scaffold
**Goal:** the repo can run a routed game shell locally.

### Tasks
- [ ] create `app/` Vite React TS project
- [ ] install React Three Fiber, Three, Zustand, React Router, Tailwind
- [ ] set up lint/test scripts
- [ ] create route skeleton for menu, garage, race, results, settings
- [ ] add base visual theme tokens

### Exit criteria
- app boots locally
- all MVP screens route correctly with placeholders

## Milestone 2 — Driving foundation
**Goal:** a controllable car exists in a race scene.

### Tasks
- [ ] implement race scene canvas
- [ ] add player car proxy mesh
- [ ] implement accelerate/brake/steer inputs
- [ ] add chase camera rig
- [ ] define speed, grip, brake, and collision baseline tuning values

### Exit criteria
- player can drive a placeholder stage for at least 60 seconds
- speed fantasy is visible enough for internal review

## Milestone 3 — Stage progression
**Goal:** the run has rules, checkpoints, and completion states.

### Tasks
- [ ] add stage data config for 6 route stages
- [ ] implement checkpoint triggers
- [ ] implement overall timer and checkpoint time extension
- [ ] add stage complete overlay
- [ ] add finish and fail states

### Exit criteria
- complete run from start to finish is possible
- fail states trigger reliably

## Milestone 4 — Risk systems + HUD
**Goal:** the run becomes strategically interesting.

### Tasks
- [ ] implement heat accumulation and cooldown
- [ ] implement damage from collisions
- [ ] implement boost build/spend loop
- [ ] add HUD bars, speedometer, timer, stage indicator
- [ ] tune values until overdriving is risky but fun

### Exit criteria
- player decisions around boost and safety clearly matter
- HUD communicates state without confusion

## Milestone 5 — Traffic, hazards, and content pass
**Goal:** the race is replayable enough for a true prototype verdict.

### Tasks
- [ ] traffic lane behaviors
- [ ] obstacle spawn patterns
- [ ] weather visibility event system
- [ ] light police-pressure moments
- [ ] stage-specific visual presets for all 6 route stages

### Exit criteria
- runs feel varied across stages
- at least 3 distinct hazard patterns are noticeable

## Milestone 6 — Garage and meta progression
**Goal:** establish the replay loop.

### Tasks
- [ ] credit awards on run end
- [ ] upgrade data table
- [ ] garage purchase UI
- [ ] apply upgrade effects to vehicle stats
- [ ] local save/load
- [ ] best-times table

### Exit criteria
- player can complete a run, buy upgrades, and feel the difference on replay

## Milestone 7 — Founder demo polish
**Goal:** produce a credible internal showcase build.

### Tasks
- [ ] title and run-setup screens feel presentable
- [ ] add audio placeholders
- [ ] add gamepad support if time allows
- [ ] add tutorial copy / onboarding hints
- [ ] balancing pass for difficulty and upgrade economy
- [ ] package demo instructions

### Exit criteria
- founder can play without developer guidance
- demo communicates the product direction clearly

## Immediate next build sprint (recommended)
These are the next concrete tasks for the implementation agent:

1. scaffold `app/` with Vite + React + TypeScript
2. add dependencies and scripts
3. create routed placeholder screens
4. stand up `RaceScene.tsx` with a road strip, player cube, and chase camera
5. implement keyboard control loop
6. add timer + finish/fail states before any garage work

## Suggested working order by discipline

### Design / product
- tune fantasy
- name stages
- define HUD language
- define upgrade price curve

### Engineering
- shell scaffold
- game loop foundation
- progression systems
- persistence
- polish hooks

### Art / UI
- mood board
- color system
- HUD styling
- stage lighting presets
- car and traffic placeholder kit

## Risks to manage during build
- scope creep into multiplayer too early
- overcomplicated physics before fun is proven
- Mapbox/Open-world temptation expanding the prototype
- Web3 monetization distorting the first playable
- legal naming risk if the homage is marketed too directly

## Founder-ready summary
If approved, the project is ready to move from planning into **Milestone 1: App scaffold** immediately.