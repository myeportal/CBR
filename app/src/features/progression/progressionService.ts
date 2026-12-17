import { baseVehicleStats, upgradeCatalog } from '@/data/upgrades'
import type { RunSummary, UpgradeDefinition, VehicleStats } from '@/types/game'

export function computeVehicleStats(unlockedUpgradeIds: string[]): VehicleStats {
  return unlockedUpgradeIds.reduce<VehicleStats>((stats, upgradeId) => {
    const upgrade = upgradeCatalog.find((entry) => entry.id === upgradeId)

    if (!upgrade) return stats

    return {
      ...stats,
      [upgrade.stat]: stats[upgrade.stat] + upgrade.valueDelta,
    }
  }, { ...baseVehicleStats })
}

export function getAvailableUpgrades(unlockedUpgradeIds: string[]): UpgradeDefinition[] {
  return upgradeCatalog.filter((upgrade) => !unlockedUpgradeIds.includes(upgrade.id))
}

export function estimateRunGrade(summary: Pick<RunSummary, 'conditionRemaining' | 'nearMisses' | 'stagesCleared'>): RunSummary['grade'] {
  const score = summary.conditionRemaining + summary.nearMisses * 4 + summary.stagesCleared * 10

  if (score >= 150) return 'S'
  if (score >= 125) return 'A'
  if (score >= 100) return 'B'
  if (score >= 75) return 'C'
  return 'D'
}
