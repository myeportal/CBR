import { computeVehicleStats, estimateRunGrade, getAvailableUpgrades } from '@/features/progression/progressionService'

describe('progressionService', () => {
  it('applies unlocked upgrades to vehicle stats', () => {
    const stats = computeVehicleStats(['engine-tier-1', 'cooling-tier-1'])

    expect(stats.topSpeed).toBe(213)
    expect(stats.cooling).toBe(77)
  })

  it('filters out purchased upgrades', () => {
    const upgrades = getAvailableUpgrades(['engine-tier-1'])

    expect(upgrades.some((upgrade) => upgrade.id === 'engine-tier-1')).toBe(false)
  })

  it('derives a grade from run quality', () => {
    const grade = estimateRunGrade({ conditionRemaining: 72, nearMisses: 7, stagesCleared: 6 })
    expect(grade).toBe('S')
  })
})
