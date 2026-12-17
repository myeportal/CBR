import { computeVehicleStats, estimateRunGrade, getAvailableUpgrades, getRouteStageIds } from '@/features/progression/progressionService'

describe('progressionService', () => {
  it('applies unlocked upgrades to vehicle stats', () => {
    const stats = computeVehicleStats(['engine-tier-1', 'cooling-tier-1'])

    expect(stats.topSpeed).toBe(213)
    expect(stats.cooling).toBe(77)
  })

  it('only exposes sequential upgrade tiers', () => {
    const upgrades = getAvailableUpgrades(['engine-tier-1'])

    expect(upgrades.some((upgrade) => upgrade.id === 'engine-tier-1')).toBe(false)
    expect(upgrades.some((upgrade) => upgrade.id === 'engine-tier-2')).toBe(true)
    expect(upgrades.some((upgrade) => upgrade.id === 'engine-tier-3')).toBe(false)
  })

  it('builds the route from the selected starting stage', () => {
    expect(getRouteStageIds('mountain-pass')).toEqual(['mountain-pass', 'plains-night-run', 'midwest-storm-stretch', 'east-coast-final-push'])
  })

  it('derives a grade from run quality', () => {
    const grade = estimateRunGrade({ conditionRemaining: 72, nearMisses: 7, stagesCleared: 6, didWin: true })
    expect(grade).toBe('S')
  })
})
