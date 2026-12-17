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

export function createRunSnapshot(stageId = safeFirstStage.id): RunSnapshot {
  const activeStage = stageData.find((stage) => stage.id === stageId) ?? safeFirstStage

  return {
    activeStageId: activeStage.id,
    overallTimeRemaining: totalRunTime,
    stageTimeRemaining: activeStage.lengthSecondsTarget,
    totalDistanceTarget: getStageDistanceTarget(activeStage.lengthSecondsTarget),
    heat: 18,
    damage: 100,
    boost: 65,
    speed: 0,
    boostActive: false,
    distance: 0,
    lateralOffset: 0,
    steering: 0,
    checkpointIndex: 0,
    cleanPasses: 0,
    nearMisses: 0,
    collisions: 0,
    status: 'ready',
  }
}

export const defaultRunSnapshot: RunSnapshot = createRunSnapshot()
