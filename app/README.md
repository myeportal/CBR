# Cannon Ball Run App

Milestone 2 playable prototype for the Cannon Ball Run browser vertical slice.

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
- `/run-setup` route overview and launch flow
- `/garage` upgrades placeholder
- `/race` live playable race scene with HUD, timer, checkpoints, and hazards
- `/results` run recap from the last attempt
- `/settings` controls and preferences

## Current playable loop
- W / Arrow Up accelerate
- S / Arrow Down brake
- A / D or Arrow keys steer
- Hold Shift to boost
- Press `R` to restart the active stage
