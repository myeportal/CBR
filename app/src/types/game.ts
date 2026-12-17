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

export interface StageRunRecord {
  stageId: string
  stageName: string
  completed: boolean
  timeMs: number
  cleanPasses: number
  nearMisses: number
  collisions: number
}

export interface RunSnapshot {
  activeStageId: string
  routeStageIds: string[]
  stageIndex: number
  overallTimeRemaining: number
  stageTimeRemaining: number
  totalDistanceTarget: number
  stageDistanceTarget: number
  totalRunDistanceTarget: number
  totalDistanceCovered: number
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
  policePressure: number
  status: 'idle' | 'ready' | 'racing' | 'paused' | 'stage-transition' | 'finished' | 'failed'
}

export interface RunSummary {
  totalTimeMs: number
  stagesCleared: number
  totalStages: number
  cleanPasses: number
  nearMisses: number
  collisions: number
  conditionRemaining: number
  creditsEarned: number
  grade: 'S' | 'A' | 'B' | 'C' | 'D'
  reason: string
  didWin: boolean
  startStageId: string
  lastStageReachedId: string
  lastStageName: string
  stageRecords: StageRunRecord[]
}

export interface StageTransitionPayload {
  fromStageId: string
  toStageId: string
  summary: StageRunRecord
}

export interface ProfileState {
  unlockedStageIds: string[]
  bestStageTimes: Record<string, number>
  bestRouteTimeMs: number | null
  totalRuns: number
  totalWins: number
  recentSummaries: RunSummary[]
}

export interface SettingsState {
  masterVolume: number
  effectsVolume: number
  quality: 'low' | 'medium' | 'high'
  controlScheme: 'keyboard'
  invertYAxis: boolean
}
