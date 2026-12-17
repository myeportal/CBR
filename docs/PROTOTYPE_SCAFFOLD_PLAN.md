# Cannon Ball Run — Prototype Scaffold Plan

- Date: `2026-12-17`
- Purpose: `Translate the approved MVP spec into a build-ready repo scaffold and immediate implementation order.`

## 1) Prototype objective
Stand up a browser-playable prototype that can:
- boot into a menu
- enter a playable race scene
- complete one full run across placeholder stage content
- award credits and buy upgrades
- persist progression locally

## 2) Repo structure recommendation

```text
cannon-ball-run/
├─ app/
│  ├─ public/
│  │  ├─ audio/
│  │  ├─ icons/
│  │  └─ textures/
│  ├─ src/
│  │  ├─ app/
│  │  │  ├─ router/
│  │  │  ├─ providers/
│  │  │  └─ layout/
│  │  ├─ game/
│  │  │  ├─ camera/
│  │  │  ├─ entities/
│  │  │  ├─ stages/
│  │  │  ├─ traffic/
│  │  │  ├─ hazards/
│  │  │  ├─ systems/
│  │  │  ├─ hud/
│  │  │  └─ tuning/
│  │  ├─ features/
│  │  │  ├─ garage/
│  │  │  ├─ results/
│  │  │  ├─ progression/
│  │  │  └─ settings/
│  │  ├─ state/
│  │  ├─ data/
│  │  ├─ hooks/
│  │  ├─ lib/
│  │  ├─ styles/
│  │  ├─ types/
│  │  ├─ main.tsx
│  │  └─ index.css
│  ├─ package.json
│  ├─ tsconfig.json
│  └─ vite.config.ts
├─ docs/
├─ intake/
└─ reference/
```

## 3) Architecture approach

### App shell
React handles:
- screen routing
- shell UI
- menu and garage flows
- persistence bootstrapping

### Game runtime
React Three Fiber handles:
- race scene rendering
- chase camera
- player car model + traffic placeholders
- stage environment composition
- frame-based movement loop

### State split
Use **Zustand stores** with a clean separation:
- `runStore` = current race state
- `garageStore` = upgrades, credits, unlocks
- `settingsStore` = controls, volume, quality
- `appStore` = route state, modals, session flags

## 4) Recommended screen routing
- `/` -> title / main menu
- `/run-setup` -> route overview and start flow
- `/garage` -> upgrades
- `/race` -> active race scene
- `/results` -> end-of-run recap
- `/settings` -> controls + preferences

## 5) Immediate scaffold files to create when implementation starts

### Core setup
- `app/src/main.tsx`
- `app/src/app/router/AppRouter.tsx`
- `app/src/app/providers/AppProviders.tsx`
- `app/src/styles/tokens.css`

### Game runtime
- `app/src/game/RaceScene.tsx`
- `app/src/game/entities/PlayerCar.tsx`
- `app/src/game/camera/ChaseCameraRig.tsx`
- `app/src/game/stages/stageData.ts`
- `app/src/game/systems/runSimulation.ts`
- `app/src/game/systems/collisionModel.ts`
- `app/src/game/systems/checkpointModel.ts`
- `app/src/game/hud/RaceHud.tsx`

### Product features
- `app/src/features/garage/GarageScreen.tsx`
- `app/src/features/results/ResultsScreen.tsx`
- `app/src/features/progression/progressionService.ts`
- `app/src/features/settings/SettingsScreen.tsx`

### Shared state/types
- `app/src/state/runStore.ts`
- `app/src/state/garageStore.ts`
- `app/src/state/settingsStore.ts`
- `app/src/types/game.ts`
- `app/src/data/upgrades.ts`

## 6) Recommended implementation order

### Step 1 — shell bootstrap
- create Vite React TS app
- add Tailwind, Router, Zustand, R3F
- create theme tokens and base layout
- wire routes with placeholder screens

### Step 2 — race scene foundation
- render road strip and horizon
- add controllable player car proxy mesh
- add chase camera rig
- add speed, steering, and braking model

### Step 3 — race progression
- add timer
- add checkpoint zones
- add stage transitions
- add game over / finish conditions

### Step 4 — risk systems
- implement heat
- implement damage
- implement boost meter and usage
- connect HUD feedback

### Step 5 — traffic and hazards
- add traffic spawners
- add obstacle spawn patterns
- add weather visibility modifiers
- add light police pressure moments

### Step 6 — economy + garage
- credits on run end
- stat upgrades
- local persistence
- results screen summary

### Step 7 — presentation pass
- stage identity pass
- sound placeholder hooks
- juice pass: camera shake, hit flash, boost feel, checkpoint stingers

## 7) Data modeling recommendation

### Vehicle stats
```ts
{
  topSpeed: number
  acceleration: number
  handling: number
  durability: number
  cooling: number
  boostCapacity: number
}
```

### Upgrade record
```ts
{
  id: string
  label: string
  stat: 'topSpeed' | 'acceleration' | 'handling' | 'durability' | 'cooling' | 'boostCapacity'
  tier: number
  cost: number
  valueDelta: number
}
```

### Stage record
```ts
{
  id: string
  name: string
  biome: 'coast' | 'desert' | 'mountain' | 'plains' | 'storm' | 'city'
  lengthSecondsTarget: number
  trafficDensity: number
  hazardProfile: string[]
  checkpointCount: number
}
```

## 8) Placeholder art strategy
Use simple colored primitives first:
- car = box mesh with emissive accent
- traffic = color-coded sedan blocks
- obstacles = barrier/debris primitives
- stage identity = skybox color, fog, roadside props, lighting presets

This keeps the prototype buildable before custom art is ready.

## 9) Prototype success gates
The scaffold is working once the team can demonstrate:
1. route from title -> race -> results -> garage
2. one complete run with timer/checkpoints
3. upgrades changing run feel measurably
4. replay loop saved locally

## 10) Key technical rules for implementation
- keep the game deterministic enough for later ghost-run playback
- avoid backend dependency in MVP
- model upgrade/config data as JSON-like records, not hardcoded UI text
- keep physics lightweight and gameplay-authored
- preserve separation between menu UI and game loop logic

## Recommendation
Use this scaffold plan as the exact starting structure for the next implementation pass. Do not add blockchain, backend, or multiplayer code before the above sequence is playable.