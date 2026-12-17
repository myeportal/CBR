import { stageData } from '@/game/stages/stageData'
import type { RunSnapshot } from '@/types/game'

const firstStage = stageData[0]

if (!firstStage) {
  throw new Error('stageData must include at least one stage.')
}

export const totalRunTime = stageData.reduce((sum, stage) => sum + stage.lengthSecondsTarget, 0)

export const defaultRunSnapshot: RunSnapshot = {
  activeStageId: firstStage.id,
  overallTimeRemaining: totalRunTime,
  stageTimeRemaining: firstStage.lengthSecondsTarget,
  heat: 18,
  damage: 100,
  boost: 65,
  speed: 0,
  distance: 0,
  checkpointIndex: 0,
  status: 'idle',
}
