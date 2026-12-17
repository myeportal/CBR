import { baseVehicleStats } from '@/data/upgrades'
import { createRunSummary, deriveCheckpointDistance, stepRunSnapshot } from '@/game/systems/runSimulation'
import { stageData } from '@/game/stages/stageData'
import { createRunSnapshot } from '@/game/tuning/defaultRun'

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

  it('marks a non-final stage as transition when its target distance is reached', () => {
    const snapshot = createRunSnapshot(stage.id)
    snapshot.status = 'racing'
    snapshot.distance = snapshot.stageDistanceTarget - 2
    snapshot.speed = 120

    const result = stepRunSnapshot({
      snapshot,
      input: { throttle: 1, brake: 0, steer: 0, boost: false },
      stage,
      stats: baseVehicleStats,
      delta: 1,
    })

    expect(result.stageCompleted).toBe(true)
    expect(result.snapshot.status).toBe('stage-transition')
    expect(result.finished).toBe(false)
  })

  it('creates a full route summary from staged records', () => {
    const snapshot = {
      ...createRunSnapshot(stage.id),
      status: 'finished' as const,
      stageIndex: 5,
      totalDistanceCovered: createRunSnapshot(stage.id).totalRunDistanceTarget,
      distance: 0,
      routeStageIds: stageData.map((entry) => entry.id),
      nearMisses: 8,
      cleanPasses: 10,
      collisions: 1,
      damage: 81,
    }

    const summary = createRunSummary(snapshot, 'Finished strong.', [
      {
        stageId: stage.id,
        stageName: stage.name,
        completed: true,
        timeMs: 62000,
        cleanPasses: 3,
        nearMisses: 3,
        collisions: 0,
      },
      {
        stageId: stageData[1]!.id,
        stageName: stageData[1]!.name,
        completed: true,
        timeMs: 65000,
        cleanPasses: 6,
        nearMisses: 5,
        collisions: 1,
      },
    ])

    expect(summary.stagesCleared).toBe(2)
    expect(summary.totalStages).toBe(6)
    expect(summary.creditsEarned).toBeGreaterThan(0)
    expect(summary.reason).toBe('Finished strong.')
    expect(summary.didWin).toBe(true)
  })
})
