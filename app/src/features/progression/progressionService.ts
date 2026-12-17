import { baseVehicleStats, upgradeCatalog } from '@/data/upgrades'
import { stageData } from '@/game/stages/stageData'
import type { RunSummary, UpgradeDefinition, VehicleStats } from '@/types/game'

const stageIdSet = new Set(stageData.map((stage) => stage.id))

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
  return upgradeCatalog.filter((upgrade) => {
    if (unlockedUpgradeIds.includes(upgrade.id)) {
      return false
    }

    if (upgrade.tier === 1) {
      return true
    }

    const priorTier = `${upgrade.id.split('-tier-')[0]}-tier-${upgrade.tier - 1}`
    return unlockedUpgradeIds.includes(priorTier)
  })
}

export function estimateRunGrade(summary: Pick<RunSummary, 'conditionRemaining' | 'nearMisses' | 'stagesCleared' | 'didWin'>): RunSummary['grade'] {
  const winBonus = summary.didWin ? 38 : 0
  const score = summary.conditionRemaining + summary.nearMisses * 4 + summary.stagesCleared * 12 + winBonus

  if (score >= 170) return 'S'
  if (score >= 135) return 'A'
  if (score >= 105) return 'B'
  if (score >= 75) return 'C'
  return 'D'
}

export function getRouteStageIds(startStageId: string) {
  const startIndex = stageData.findIndex((stage) => stage.id === startStageId)
  const safeIndex = startIndex >= 0 ? startIndex : 0
  return stageData.slice(safeIndex).map((stage) => stage.id)
}

export function getNextStageId(stageId: string) {
  const stageIndex = stageData.findIndex((stage) => stage.id === stageId)
  if (stageIndex < 0 || stageIndex >= stageData.length - 1) {
    return null
  }

  return stageData[stageIndex + 1]?.id ?? null
}

export function getInitialUnlockedStageIds() {
  return [stageData[0]?.id ?? '']
}

export function mergeUnlockedStageIds(existingIds: string[], candidateIds: string[]) {
  const merged = new Set(existingIds.filter((id) => stageIdSet.has(id)))
  candidateIds.filter((id) => stageIdSet.has(id)).forEach((id) => merged.add(id))
  return stageData.map((stage) => stage.id).filter((id) => merged.has(id))
}
