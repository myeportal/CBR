export type Biome = 'coast' | 'desert' | 'mountain' | 'plains' | 'storm' | 'city'

export type UpgradeStat =
  | 'topSpeed'
  | 'acceleration'
  | 'handling'
  | 'durability'
  | 'cooling'
  | 'boostCapacity'

export interface VehicleStats {
  topSpeed: number
  acceleration: number
  handling: number
  durability: number
  cooling: number
  boostCapacity: number
}

export interface UpgradeDefinition {
  id: string
  label: string
  stat: UpgradeStat
  tier: number
  cost: number
  valueDelta: number
  description: string
}

export interface StageDefinition {
  id: string
  order: number
  name: string
  biome: Biome
  summary: string
  lengthSecondsTarget: number
  trafficDensity: number
  hazardProfile: string[]
  checkpointCount: number
  color: string
}

export interface RunSnapshot {
  activeStageId: string
  overallTimeRemaining: number
  stageTimeRemaining: number
  totalDistanceTarget: number
  heat: number
  damage: number
  boost: number
  speed: number
  boostActive: boolean
  distance: number
  lateralOffset: number
  steering: number
  checkpointIndex: number
  cleanPasses: number
  nearMisses: number
  collisions: number
  status: 'idle' | 'ready' | 'racing' | 'paused' | 'finished' | 'failed'
}

export interface RunSummary {
  totalTimeMs: number
  stagesCleared: number
  cleanPasses: number
  nearMisses: number
  conditionRemaining: number
  creditsEarned: number
  grade: 'S' | 'A' | 'B' | 'C' | 'D'
  reason: string
}

export interface SettingsState {
  masterVolume: number
  effectsVolume: number
  quality: 'low' | 'medium' | 'high'
  controlScheme: 'keyboard'
  invertYAxis: boolean
}
