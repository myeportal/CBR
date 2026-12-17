import { create } from 'zustand'
import { stageData } from '@/game/stages/stageData'
import { defaultRunSnapshot } from '@/game/tuning/defaultRun'
import type { RunSummary } from '@/types/game'

const firstStage = stageData[0]

if (!firstStage) {
  throw new Error('stageData must include at least one stage.')
}

interface RunStore {
  snapshot: typeof defaultRunSnapshot
  selectedStageId: string
  lastSummary: RunSummary | null
  setSelectedStageId: (stageId: string) => void
  patchSnapshot: (patch: Partial<typeof defaultRunSnapshot>) => void
  resetRun: () => void
  finishRun: (summary: RunSummary) => void
}

export const useRunStore = create<RunStore>((set) => ({
  snapshot: defaultRunSnapshot,
  selectedStageId: firstStage.id,
  lastSummary: null,
  setSelectedStageId: (selectedStageId) => set({ selectedStageId }),
  patchSnapshot: (patch) =>
    set((state) => ({
      snapshot: {
        ...state.snapshot,
        ...patch,
      },
    })),
  resetRun: () => set({ snapshot: defaultRunSnapshot }),
  finishRun: (summary) =>
    set({
      snapshot: {
        ...defaultRunSnapshot,
        status: 'finished',
      },
      lastSummary: summary,
    }),
}))
