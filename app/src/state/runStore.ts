import { create } from 'zustand'
import { createRunSnapshot, defaultRunSnapshot } from '@/game/tuning/defaultRun'
import type { RunSummary, RunSnapshot } from '@/types/game'

interface RunStore {
  snapshot: RunSnapshot
  selectedStageId: string
  lastSummary: RunSummary | null
  setSelectedStageId: (stageId: string) => void
  startRun: (stageId?: string) => void
  patchSnapshot: (patch: Partial<RunSnapshot>) => void
  setSnapshot: (snapshot: RunSnapshot) => void
  resetRun: () => void
  finishRun: (summary: RunSummary) => void
  failRun: (summary: RunSummary) => void
}

export const useRunStore = create<RunStore>((set, get) => ({
  snapshot: defaultRunSnapshot,
  selectedStageId: defaultRunSnapshot.activeStageId,
  lastSummary: null,
  setSelectedStageId: (selectedStageId) => set({ selectedStageId }),
  startRun: (stageId) => {
    const activeStageId = stageId ?? get().selectedStageId
    set({
      selectedStageId: activeStageId,
      snapshot: {
        ...createRunSnapshot(activeStageId),
        status: 'racing',
      },
      lastSummary: null,
    })
  },
  patchSnapshot: (patch) =>
    set((state) => ({
      snapshot: {
        ...state.snapshot,
        ...patch,
      },
    })),
  setSnapshot: (snapshot) => set({ snapshot }),
  resetRun: () => set((state) => ({ snapshot: createRunSnapshot(state.selectedStageId), lastSummary: null })),
  finishRun: (summary) =>
    set((state) => ({
      snapshot: {
        ...state.snapshot,
        status: 'finished',
        speed: 0,
      },
      lastSummary: summary,
    })),
  failRun: (summary) =>
    set((state) => ({
      snapshot: {
        ...state.snapshot,
        status: 'failed',
        speed: 0,
      },
      lastSummary: summary,
    })),
}))
