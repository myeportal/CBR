import { estimateRunGrade } from '@/features/progression/progressionService'
import { checkpointTimeExtension } from '@/game/systems/checkpointModel'
import { getStageDistanceTarget } from '@/game/tuning/defaultRun'
import type { RunSnapshot, RunSummary, StageDefinition, VehicleStats } from '@/types/game'

const ROAD_HALF_WIDTH = 2.75
const LANE_WIDTH = 1.8

export interface DriverInput {
  throttle: number
  brake: number
  steer: number
  boost: boolean
}

export interface EncounterDefinition {
  id: string
  kind: 'traffic' | 'barrier'
  lane: -1 | 0 | 1
  distance: number
  speed: number
  width: number
  length: number
  damageScale: number
  color: string
}

export interface SimulationResult {
  snapshot: RunSnapshot
  checkpointHit: boolean
  finished: boolean
  failed: boolean
}

export function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value))
}

export function approach(current: number, target: number, amount: number) {
  if (current < target) return Math.min(target, current + amount)
  if (current > target) return Math.max(target, current - amount)
  return current
}

export function deriveCheckpointDistance(checkpointCount: number, stageLengthSeconds: number) {
  return Math.max(140, Math.round(getStageDistanceTarget(stageLengthSeconds) / checkpointCount))
}

export function deriveHeatBand(heat: number) {
  if (heat < 35) return 'stable'
  if (heat < 70) return 'rising'
  return 'critical'
}

export function projectStageProgress(snapshot: RunSnapshot, targetDistance: number) {
  return Math.min(100, Math.round((snapshot.distance / targetDistance) * 100))
}

export function getLaneX(lane: number) {
  return lane * LANE_WIDTH
}

export function getCheckpointDistance(stage: StageDefinition, checkpointIndex: number) {
  return deriveCheckpointDistance(stage.checkpointCount, stage.lengthSecondsTarget) * checkpointIndex
}

export function buildEncounterLayout(stage: StageDefinition): EncounterDefinition[] {
  const targetDistance = getStageDistanceTarget(stage.lengthSecondsTarget)
  const spacing = Math.max(55, Math.round(targetDistance / (7 + stage.trafficDensity * 10)))
  const hazardBias = stage.hazardProfile.includes('debris') || stage.hazardProfile.includes('rockfall') ? 3 : 2
  const encounters: EncounterDefinition[] = []

  for (let index = 0; index < 12; index += 1) {
    const lane = ((index + stage.order) % 3) - 1
    const barrierSlot = (index + hazardBias) % 5 === 0
    const distance = 90 + index * spacing + (index % 2 === 0 ? 18 : -10)

    encounters.push({
      id: `${stage.id}-${index}`,
      kind: barrierSlot ? 'barrier' : 'traffic',
      lane: lane as -1 | 0 | 1,
      distance,
      speed: barrierSlot ? 0 : 72 + stage.order * 5 + (index % 4) * 6,
      width: barrierSlot ? 0.72 : 0.82,
      length: barrierSlot ? 1.4 : 1.95,
      damageScale: barrierSlot ? 1.2 : 0.82,
      color: barrierSlot ? '#f97316' : index % 3 === 0 ? '#38bdf8' : '#a1a1aa',
    })
  }

  return encounters.filter((encounter) => encounter.distance < targetDistance - 24)
}

export function stepRunSnapshot(params: {
  snapshot: RunSnapshot
  input: DriverInput
  stage: StageDefinition
  stats: VehicleStats
  delta: number
}): SimulationResult {
  const { snapshot, input, stage, stats, delta } = params

  if (snapshot.status !== 'racing') {
    return { snapshot, checkpointHit: false, finished: false, failed: snapshot.status === 'failed' }
  }

  const topSpeed = stats.topSpeed + (input.boost ? 28 : 0)
  const accelForce = input.throttle * (stats.acceleration * 0.82)
  const brakeForce = input.brake * 138
  const aerodynamicDrag = 20 + snapshot.speed * 0.16
  let speed = snapshot.speed + (accelForce - brakeForce - aerodynamicDrag + (input.boost ? 34 : 0)) * delta
  speed = clamp(speed, 0, topSpeed)

  const steeringRate = (1.15 + stats.handling / 85) * (0.55 + speed / Math.max(120, stats.topSpeed))
  const steering = approach(snapshot.steering, input.steer, delta * 4.8)
  let lateralOffset = snapshot.lateralOffset + steering * steeringRate * delta
  lateralOffset = clamp(lateralOffset, -ROAD_HALF_WIDTH, ROAD_HALF_WIDTH)

  const offRoadPenalty = Math.max(0, Math.abs(lateralOffset) - 2.2)
  if (offRoadPenalty > 0) {
    speed = Math.max(0, speed - offRoadPenalty * 55 * delta)
  }

  const distance = snapshot.distance + speed * delta * 0.34
  const stageTimeRemaining = snapshot.stageTimeRemaining - delta
  let overallTimeRemaining = snapshot.overallTimeRemaining - delta
  let heat = snapshot.heat + (speed / Math.max(1, topSpeed)) * 18 * delta
  heat += (input.boost ? 22 : -stats.cooling * 0.08) * delta
  heat += Math.abs(steering) * 9 * delta
  heat = clamp(heat, 0, 100)

  let boost = snapshot.boost + (input.boost ? -28 : 8 + stats.cooling * 0.03) * delta
  boost = clamp(boost, 0, 100)

  if (input.boost && boost <= 0.5) {
    boost = 0
  }

  let damage = snapshot.damage
  if (heat > 82) {
    damage = clamp(damage - (heat - 82) * 0.045 * delta, 0, 100)
  }
  if (offRoadPenalty > 0.3) {
    damage = clamp(damage - offRoadPenalty * 1.5 * delta, 0, 100)
  }

  let checkpointIndex = snapshot.checkpointIndex
  let checkpointHit = false
  const nextCheckpointDistance = getCheckpointDistance(stage, checkpointIndex + 1)
  if (checkpointIndex < stage.checkpointCount && distance >= nextCheckpointDistance) {
    checkpointIndex += 1
    checkpointHit = true
    overallTimeRemaining += checkpointTimeExtension(checkpointIndex)
    boost = clamp(boost + 10, 0, 100)
  }

  const nextSnapshot: RunSnapshot = {
    ...snapshot,
    overallTimeRemaining,
    stageTimeRemaining,
    heat,
    damage,
    boost,
    speed,
    boostActive: input.boost && boost > 0,
    distance,
    lateralOffset,
    steering,
    checkpointIndex,
  }

  const failed = overallTimeRemaining <= 0 || damage <= 0
  const finished = distance >= snapshot.totalDistanceTarget

  if (failed) {
    return {
      snapshot: {
        ...nextSnapshot,
        overallTimeRemaining: Math.max(0, overallTimeRemaining),
        damage: Math.max(0, damage),
        speed: 0,
        status: 'failed',
        boostActive: false,
      },
      checkpointHit,
      finished: false,
      failed: true,
    }
  }

  if (finished) {
    return {
      snapshot: {
        ...nextSnapshot,
        speed: 0,
        status: 'finished',
        boostActive: false,
      },
      checkpointHit,
      finished: true,
      failed: false,
    }
  }

  return {
    snapshot: nextSnapshot,
    checkpointHit,
    finished: false,
    failed: false,
  }
}

export function createRunSummary(snapshot: RunSnapshot, stage: StageDefinition, reason: string): RunSummary {
  const totalTimeMs = Math.max(0, Math.round((stage.lengthSecondsTarget - Math.max(0, snapshot.stageTimeRemaining)) * 1000))
  const completionRatio = clamp(snapshot.distance / snapshot.totalDistanceTarget, 0, 1)
  const creditsEarned = Math.round(450 + completionRatio * 450 + snapshot.cleanPasses * 25 + snapshot.nearMisses * 15 + snapshot.damage * 1.2)
  const conditionRemaining = Math.round(snapshot.damage)

  return {
    totalTimeMs,
    stagesCleared: snapshot.status === 'finished' ? 1 : 0,
    cleanPasses: snapshot.cleanPasses,
    nearMisses: snapshot.nearMisses,
    conditionRemaining,
    creditsEarned,
    grade: estimateRunGrade({
      conditionRemaining,
      nearMisses: snapshot.nearMisses,
      stagesCleared: snapshot.status === 'finished' ? 1 : 0,
    }),
    reason,
  }
}
