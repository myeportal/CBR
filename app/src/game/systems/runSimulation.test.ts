import { createRunSummary, deriveCheckpointDistance, stepRunSnapshot } from '@/game/systems/runSimulation'
import { stageData } from '@/game/stages/stageData'
import { createRunSnapshot } from '@/game/tuning/defaultRun'
import { baseVehicleStats } from '@/data/upgrades'

describe('runSimulation', () => {
  const stage = stageData[0]!

  it('derives a practical checkpoint distance', () => {
    expect(deriveCheckpointDistance(3, 70)).toBeGreaterThanOrEqual(140)
  })

  it('advances the run when accelerating', () => {
    const snapshot = createRunSnapshot(stage.id)
    snapshot.status = 'racing'

    const result = stepRunSnapshot({
      snapshot,
      input: { throttle: 1, brake: 0, steer: 0, boost: false },
      stage,
      stats: baseVehicleStats,
      delta: 1,
    })

    expect(result.snapshot.speed).toBeGreaterThan(0)
    expect(result.snapshot.distance).toBeGreaterThan(0)
    expect(result.failed).toBe(false)
  })

  it('creates a live run summary from the snapshot', () => {
    const snapshot = {
      ...createRunSnapshot(stage.id),
      status: 'finished' as const,
      distance: createRunSnapshot(stage.id).totalDistanceTarget,
      stageTimeRemaining: 12,
      nearMisses: 3,
      cleanPasses: 4,
      damage: 81,
    }

    const summary = createRunSummary(snapshot, stage, 'Finished strong.')

    expect(summary.stagesCleared).toBe(1)
    expect(summary.creditsEarned).toBeGreaterThan(0)
    expect(summary.reason).toBe('Finished strong.')
  })
})
