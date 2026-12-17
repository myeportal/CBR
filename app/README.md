# Cannon Ball Run App

Milestone 3 playable prototype for the Cannon Ball Run browser vertical slice.

## Stack
- Vite
- React 19 + TypeScript
- React Router
- Zustand
- React Three Fiber / Three.js
- Tailwind CSS v4
- Vitest + ESLint

## Scripts
- `npm install`
- `npm run dev`
- `npm run build`
- `npm run lint`
- `npm run test`

## Routes
- `/` title screen
- `/run-setup` route overview, unlocked stages, and route launch flow
- `/garage` persistent upgrades and saved progression
- `/race` multi-stage playable run with HUD, checkpoints, and hazards
- `/results` run recap plus saved best times/history
- `/settings` controls and preferences

## Current playable loop
- Pick any unlocked starting stage and run from there through the East Coast finish
- W / Arrow Up accelerate
- S / Arrow Down brake
- A / D or Arrow keys steer
- Hold Shift to boost
- Press `R` to restart the active route
- Earn credits on every result, buy upgrades, and keep local progression between sessions
