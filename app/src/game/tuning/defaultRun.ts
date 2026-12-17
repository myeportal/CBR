import { baseVehicleStats } from '@/data/upgrades'
import { getRouteStageIds } from '@/features/progression/progressionService'
import { stageData } from '@/game/stages/stageData'
import type { RunSnapshot } from '@/types/game'

const firstStage = stageData[0]

if (!firstStage) {
  throw new Error('stageData must include at least one stage.')
}

const safeFirstStage = firstStage

export const totalRunTime = stageData.reduce((sum, stage) => sum + stage.lengthSecondsTarget, 0)

export function getStageDistanceTarget(lengthSecondsTarget: number) {
  return Math.round(lengthSecondsTarget * 16)
}

export function getStageById(stageId: string) {
  return stageData.find((stage) => stage.id === stageId) ?? safeFirstStage
}

export function getTotalRouteDistance(routeStageIds: string[]) {
  return routeStageIds.reduce((sum, stageId) => sum + getStageDistanceTarget(getStageById(stageId).lengthSecondsTarget), 0)
}

export function createRunSnapshot(stageId = safeFirstStage.id): RunSnapshot {
  const routeStageIds = getRouteStageIds(stageId)
  const activeStage = getStageById(routeStageIds[0] ?? stageId)
  const stageDistanceTarget = getStageDistanceTarget(activeStage.lengthSecondsTarget)

  return {
    activeStageId: activeStage.id,
    routeStageIds,
    stageIndex: 0,
    overallTimeRemaining: totalRunTime,
    stageTimeRemaining: activeStage.lengthSecondsTarget,
    totalDistanceTarget: stageDistanceTarget,
    stageDistanceTarget,
    totalRunDistanceTarget: getTotalRouteDistance(routeStageIds),
    totalDistanceCovered: 0,
    heat: 18,
    damage: 100,
    boost: baseVehicleStats.boostCapacity,
    speed: 0,
    boostActive: false,
    distance: 0,
    lateralOffset: 0,
    steering: 0,
    checkpointIndex: 0,
    cleanPasses: 0,
    nearMisses: 0,
    collisions: 0,
    policePressure: 0,
    status: 'ready',
  }
}

export function advanceSnapshotToStage(snapshot: RunSnapshot, nextStageId: string, carryBoost: number): RunSnapshot {
  const nextStage = getStageById(nextStageId)
  const nextStageDistance = getStageDistanceTarget(nextStage.lengthSecondsTarget)

  return {
    ...snapshot,
    activeStageId: nextStage.id,
    stageIndex: snapshot.stageIndex + 1,
    stageTimeRemaining: nextStage.lengthSecondsTarget,
    totalDistanceTarget: nextStageDistance,
    stageDistanceTarget: nextStageDistance,
    totalDistanceCovered: snapshot.totalDistanceCovered + snapshot.stageDistanceTarget,
    heat: Math.min(snapshot.heat * 0.72, 56),
    boost: carryBoost,
    speed: 0,
    boostActive: false,
    distance: 0,
    lateralOffset: 0,
    steering: 0,
    checkpointIndex: 0,
    policePressure: 0,
    status: 'racing',
  }
}

export const defaultRunSnapshot: RunSnapshot = createRunSnapshot()
