import { estimateRunGrade } from '@/features/progression/progressionService'
import { checkpointTimeExtension } from '@/game/systems/checkpointModel'
import { getStageById, getStageDistanceTarget } from '@/game/tuning/defaultRun'
import type { RunSnapshot, RunSummary, StageDefinition, StageRunRecord, VehicleStats } from '@/types/game'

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
  kind: 'traffic' | 'barrier' | 'police' | 'storm'
  lane: -1 | 0 | 1
  distance: number
  speed: number
  width: number
  length: number
  damageScale: number
  color: string
  pressure: number
}

export interface SimulationResult {
  snapshot: RunSnapshot
  checkpointHit: boolean
  finished: boolean
  failed: boolean
  stageCompleted: boolean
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

export function projectRouteProgress(snapshot: RunSnapshot) {
  const routeDistance = snapshot.totalDistanceCovered + snapshot.distance
  return Math.min(100, Math.round((routeDistance / snapshot.totalRunDistanceTarget) * 100))
}

export function getLaneX(lane: number) {
  return lane * LANE_WIDTH
}

export function getCheckpointDistance(stage: StageDefinition, checkpointIndex: number) {
  return deriveCheckpointDistance(stage.checkpointCount, stage.lengthSecondsTarget) * checkpointIndex
}

export function buildEncounterLayout(stage: StageDefinition): EncounterDefinition[] {
  const targetDistance = getStageDistanceTarget(stage.lengthSecondsTarget)
  const spacing = Math.max(48, Math.round(targetDistance / (9 + stage.trafficDensity * 12)))
  const encounters: EncounterDefinition[] = []

  for (let index = 0; index < 15; index += 1) {
    const lane = ((index + stage.order) % 3) - 1
    const distance = 80 + index * spacing + ((index + stage.order) % 2 === 0 ? 18 : -8)
    const profileSlot = stage.hazardProfile[index % stage.hazardProfile.length] ?? 'traffic'

    let kind: EncounterDefinition['kind'] = 'traffic'
    if (profileSlot.includes('weather')) kind = 'storm'
    if (profileSlot.includes('police')) kind = 'police'
    if (profileSlot.includes('debris') || profileSlot.includes('rockfall')) kind = 'barrier'
    if (profileSlot.includes('night')) kind = index % 4 === 0 ? 'police' : 'traffic'
    if (profileSlot.includes('heat')) kind = index % 5 === 0 ? 'barrier' : 'traffic'
    if (index % 5 === 0 && kind === 'traffic') kind = 'barrier'

    encounters.push({
      id: `${stage.id}-${index}`,
      kind,
      lane: lane as -1 | 0 | 1,
      distance,
      speed: kind === 'traffic' ? 70 + stage.order * 5 + (index % 4) * 5 : kind === 'police' ? 92 + stage.order * 7 : 0,
      width: kind === 'storm' ? 1.3 : kind === 'barrier' ? 0.76 : 0.82,
      length: kind === 'storm' ? 2.6 : kind === 'barrier' ? 1.4 : 1.95,
      damageScale: kind === 'barrier' ? 1.2 : kind === 'police' ? 1.35 : kind === 'storm' ? 0.55 : 0.82,
      color:
        kind === 'barrier'
          ? '#f97316'
          : kind === 'police'
            ? '#22d3ee'
            : kind === 'storm'
              ? '#60a5fa'
              : index % 3 === 0
                ? '#38bdf8'
                : '#a1a1aa',
      pressure: kind === 'police' ? 1.4 : kind === 'storm' ? 0.8 : 0.25,
    })
  }

  return encounters.filter((encounter) => encounter.distance < targetDistance - 20)
}

export function stepRunSnapshot(params: {
  snapshot: RunSnapshot
  input: DriverInput
  stage: StageDefinition
  stats: VehicleStats
  delta: number
  nearbyPressure?: number
  weatherPenalty?: number
}): SimulationResult {
  const { snapshot, input, stage, stats, delta, nearbyPressure = 0, weatherPenalty = 0 } = params

  if (snapshot.status !== 'racing') {
    return { snapshot, checkpointHit: false, finished: false, failed: snapshot.status === 'failed', stageCompleted: false }
  }

  const maxBoost = Math.max(40, stats.boostCapacity)
  const handlingFactor = 1 + (stats.handling - 65) / 130
  const coolingFactor = 1 + stats.cooling / 100
  const topSpeed = stats.topSpeed + (input.boost ? 26 + stats.acceleration * 0.05 : 0)
  const accelForce = input.throttle * (stats.acceleration * 0.9)
  const brakeForce = input.brake * 138
  const aerodynamicDrag = 20 + snapshot.speed * 0.16 + nearbyPressure * 4
  let speed = snapshot.speed + (accelForce - brakeForce - aerodynamicDrag + (input.boost ? 38 : 0)) * delta
  speed = clamp(speed, 0, topSpeed)

  const steeringRate = (1.15 + stats.handling / 85) * (0.55 + speed / Math.max(120, stats.topSpeed)) * handlingFactor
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
  let heat = snapshot.heat + (speed / Math.max(1, topSpeed)) * (17 + nearbyPressure * 3) * delta
  heat += (input.boost ? 23 : -(stats.cooling * 0.085 * coolingFactor)) * delta
  heat += Math.abs(steering) * (9 + weatherPenalty * 5) * delta
  heat += weatherPenalty * 8 * delta
  heat = clamp(heat, 0, 100)

  let boost = snapshot.boost + (input.boost ? -(26 - stats.cooling * 0.03) : 8 + stats.cooling * 0.03 - nearbyPressure * 0.8) * delta
  boost = clamp(boost, 0, maxBoost)

  if (input.boost && boost <= 0.5) {
    boost = 0
  }

  let damage = snapshot.damage
  if (heat > 82) {
    damage = clamp(damage - (heat - 82) * 0.05 * delta, 0, 100)
  }
  if (offRoadPenalty > 0.3) {
    damage = clamp(damage - offRoadPenalty * 1.5 * delta, 0, 100)
  }
  if (nearbyPressure > 0.8) {
    damage = clamp(damage - nearbyPressure * 0.35 * delta, 0, 100)
  }

  let checkpointIndex = snapshot.checkpointIndex
  let checkpointHit = false
  const nextCheckpointDistance = getCheckpointDistance(stage, checkpointIndex + 1)
  if (checkpointIndex < stage.checkpointCount && distance >= nextCheckpointDistance) {
    checkpointIndex += 1
    checkpointHit = true
    overallTimeRemaining += checkpointTimeExtension(checkpointIndex) + Math.max(0, stage.order - 1)
    boost = clamp(boost + 10, 0, maxBoost)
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
    policePressure: clamp(nearbyPressure * 45, 0, 100),
  }

  const failed = overallTimeRemaining <= 0 || damage <= 0 || stageTimeRemaining <= -8
  const stageCompleted = distance >= snapshot.stageDistanceTarget
  const finished = stageCompleted && snapshot.stageIndex >= snapshot.routeStageIds.length - 1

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
      stageCompleted: false,
    }
  }

  if (finished) {
    return {
      snapshot: {
        ...nextSnapshot,
        totalDistanceCovered: snapshot.totalDistanceCovered + snapshot.stageDistanceTarget,
        speed: 0,
        status: 'finished',
        boostActive: false,
      },
      checkpointHit,
      finished: true,
      failed: false,
      stageCompleted: true,
    }
  }

  if (stageCompleted) {
    return {
      snapshot: {
        ...nextSnapshot,
        speed: 0,
        status: 'stage-transition',
        boostActive: false,
      },
      checkpointHit,
      finished: false,
      failed: false,
      stageCompleted: true,
    }
  }

  return {
    snapshot: nextSnapshot,
    checkpointHit,
    finished: false,
    failed: false,
    stageCompleted: false,
  }
}

export function createStageRecord(snapshot: RunSnapshot, stage: StageDefinition, completed: boolean): StageRunRecord {
  const elapsedMs = Math.max(0, Math.round((stage.lengthSecondsTarget - Math.max(0, snapshot.stageTimeRemaining)) * 1000))

  return {
    stageId: stage.id,
    stageName: stage.name,
    completed,
    timeMs: elapsedMs,
    cleanPasses: snapshot.cleanPasses,
    nearMisses: snapshot.nearMisses,
    collisions: snapshot.collisions,
  }
}

export function createRunSummary(snapshot: RunSnapshot, reason: string, stageRecords: StageRunRecord[]): RunSummary {
  const currentStage = getStageById(snapshot.activeStageId)
  const completedStages = stageRecords.filter((record) => record.completed)
  const totalTimeMs = stageRecords.reduce((sum, record) => sum + record.timeMs, 0)
  const completionRatio = clamp((snapshot.totalDistanceCovered + snapshot.distance) / snapshot.totalRunDistanceTarget, 0, 1)
  const stageBonus = completedStages.length * 165
  const didWin = snapshot.status === 'finished'
  const creditsEarned = Math.round(250 + completionRatio * 450 + stageBonus + snapshot.cleanPasses * 14 + snapshot.nearMisses * 20 - snapshot.collisions * 28 + snapshot.damage * 0.9)
  const conditionRemaining = Math.round(snapshot.damage)

  return {
    totalTimeMs,
    stagesCleared: completedStages.length,
    totalStages: snapshot.routeStageIds.length,
    cleanPasses: snapshot.cleanPasses,
    nearMisses: snapshot.nearMisses,
    collisions: snapshot.collisions,
    conditionRemaining,
    creditsEarned: Math.max(100, creditsEarned),
    grade: estimateRunGrade({
      conditionRemaining,
      nearMisses: snapshot.nearMisses,
      stagesCleared: completedStages.length,
      didWin,
    }),
    reason,
    didWin,
    startStageId: snapshot.routeStageIds[0] ?? currentStage.id,
    lastStageReachedId: currentStage.id,
    lastStageName: currentStage.name,
    stageRecords,
  }
}
