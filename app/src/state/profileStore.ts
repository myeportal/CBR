import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { getInitialUnlockedStageIds, getNextStageId, mergeUnlockedStageIds } from '@/features/progression/progressionService'
import { storageKeys } from '@/lib/storage'
import type { ProfileState, RunSummary } from '@/types/game'

interface ProfileStore extends ProfileState {
  recordRun: (summary: RunSummary) => void
  resetProfile: () => void
}

const initialProfileState: ProfileState = {
  unlockedStageIds: getInitialUnlockedStageIds(),
  bestStageTimes: {},
  bestRouteTimeMs: null,
  totalRuns: 0,
  totalWins: 0,
  recentSummaries: [],
}

export const useProfileStore = create<ProfileStore>()(
  persist(
    (set) => ({
      ...initialProfileState,
      recordRun: (summary) =>
        set((state) => {
          const bestStageTimes = { ...state.bestStageTimes }
          for (const record of summary.stageRecords) {
            if (!record.completed) continue
            const currentBest = bestStageTimes[record.stageId]
            if (!currentBest || record.timeMs < currentBest) {
              bestStageTimes[record.stageId] = record.timeMs
            }
          }

          const unlockTargets = summary.didWin
            ? summary.stageRecords.map((record) => getNextStageId(record.stageId)).filter((value): value is string => Boolean(value))
            : [getNextStageId(summary.lastStageReachedId)].filter((value): value is string => Boolean(value))

          return {
            bestStageTimes,
            bestRouteTimeMs: summary.didWin
              ? state.bestRouteTimeMs === null
                ? summary.totalTimeMs
                : Math.min(state.bestRouteTimeMs, summary.totalTimeMs)
              : state.bestRouteTimeMs,
            totalRuns: state.totalRuns + 1,
            totalWins: state.totalWins + (summary.didWin ? 1 : 0),
            unlockedStageIds: mergeUnlockedStageIds(state.unlockedStageIds, unlockTargets),
            recentSummaries: [summary, ...state.recentSummaries].slice(0, 8),
          }
        }),
      resetProfile: () => set(initialProfileState),
    }),
    {
      name: storageKeys.profile,
      partialize: (state) => ({
        unlockedStageIds: state.unlockedStageIds,
        bestStageTimes: state.bestStageTimes,
        bestRouteTimeMs: state.bestRouteTimeMs,
        totalRuns: state.totalRuns,
        totalWins: state.totalWins,
        recentSummaries: state.recentSummaries,
      }),
    },
  ),
)
