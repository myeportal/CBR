import type { UpgradeDefinition, VehicleStats } from '@/types/game'

export const baseVehicleStats: VehicleStats = {
  topSpeed: 205,
  acceleration: 72,
  handling: 68,
  durability: 70,
  cooling: 65,
  boostCapacity: 55,
}

export const upgradeCatalog: UpgradeDefinition[] = [
  {
    id: 'engine-tier-1',
    label: 'Engine Tuning I',
    stat: 'topSpeed',
    tier: 1,
    cost: 500,
    valueDelta: 8,
    description: 'Loosens the limiter for more top-end pace on long straights.',
  },
  {
    id: 'engine-tier-2',
    label: 'Engine Tuning II',
    stat: 'acceleration',
    tier: 2,
    cost: 900,
    valueDelta: 10,
    description: 'Sharper throttle mapping for punchier recovery after dodges.',
  },
  {
    id: 'cooling-tier-1',
    label: 'Cooling System I',
    stat: 'cooling',
    tier: 1,
    cost: 450,
    valueDelta: 12,
    description: 'Improved airflow for longer boost windows before heat spikes.',
  },
  {
    id: 'durability-tier-1',
    label: 'Chassis Durability I',
    stat: 'durability',
    tier: 1,
    cost: 550,
    valueDelta: 10,
    description: 'Reinforced front-end to survive traffic brushes and debris hits.',
  },
  {
    id: 'nitro-tier-1',
    label: 'Nitro Capacity I',
    stat: 'boostCapacity',
    tier: 1,
    cost: 650,
    valueDelta: 14,
    description: 'Adds a deeper boost reserve for late-stage pushes.',
  },
  {
    id: 'handling-tier-1',
    label: 'Handling/Grip I',
    stat: 'handling',
    tier: 1,
    cost: 500,
    valueDelta: 11,
    description: 'Stabilizes lane changes during high-speed traffic weaving.',
  },
]
