import { create } from 'zustand'
import { createRunSummary, createStageRecord } from '@/game/systems/runSimulation'
import { advanceSnapshotToStage, createRunSnapshot, defaultRunSnapshot, getStageById } from '@/game/tuning/defaultRun'
import { useGarageStore } from '@/state/garageStore'
import { useProfileStore } from '@/state/profileStore'
import type { RunSummary, RunSnapshot, StageRunRecord, StageTransitionPayload } from '@/types/game'

interface RunStore {
  snapshot: RunSnapshot
  selectedStageId: string
  lastSummary: RunSummary | null
  stageRecords: StageRunRecord[]
  transition: StageTransitionPayload | null
  setSelectedStageId: (stageId: string) => void
  startRun: (stageId?: string) => void
  patchSnapshot: (patch: Partial<RunSnapshot>) => void
  setSnapshot: (snapshot: RunSnapshot) => void
  completeCurrentStage: () => StageTransitionPayload | null
  advanceToNextStage: () => void
  resetRun: () => void
  finishRun: (reason: string) => void
  failRun: (reason: string) => void
}

function persistRunRewards(summary: RunSummary) {
  useGarageStore.getState().addCredits(summary.creditsEarned)
  useProfileStore.getState().recordRun(summary)
}

export const useRunStore = create<RunStore>((set, get) => ({
  snapshot: defaultRunSnapshot,
  selectedStageId: defaultRunSnapshot.activeStageId,
  lastSummary: null,
  stageRecords: [],
  transition: null,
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
      stageRecords: [],
      transition: null,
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
  completeCurrentStage: () => {
    const state = get()
    const currentStage = getStageById(state.snapshot.activeStageId)
    const nextStageId = state.snapshot.routeStageIds[state.snapshot.stageIndex + 1] ?? null
    if (!nextStageId) {
      return null
    }

    const record = createStageRecord(state.snapshot, currentStage, true)
    const transition = {
      fromStageId: currentStage.id,
      toStageId: nextStageId,
      summary: record,
    }

    set({
      stageRecords: [...state.stageRecords, record],
      transition,
    })

    return transition
  },
  advanceToNextStage: () => {
    const state = get()
    const transition = state.transition
    if (!transition) {
      return
    }

    set({
      snapshot: advanceSnapshotToStage(state.snapshot, transition.toStageId, Math.min(100, state.snapshot.boost + 12)),
      transition: null,
    })
  },
  resetRun: () =>
    set((state) => ({
      snapshot: createRunSnapshot(state.selectedStageId),
      lastSummary: null,
      stageRecords: [],
      transition: null,
    })),
  finishRun: (reason) => {
    const state = get()
    const currentStage = getStageById(state.snapshot.activeStageId)
    const record = createStageRecord(state.snapshot, currentStage, true)
    const stageRecords = [...state.stageRecords, record]
    const summary = createRunSummary({ ...state.snapshot, status: 'finished' }, reason, stageRecords)

    persistRunRewards(summary)

    set({
      snapshot: {
        ...state.snapshot,
        status: 'finished',
        speed: 0,
      },
      lastSummary: summary,
      stageRecords,
      transition: null,
    })
  },
  failRun: (reason) => {
    const state = get()
    const currentStage = getStageById(state.snapshot.activeStageId)
    const alreadyRecorded = state.stageRecords.some((record) => record.stageId === currentStage.id)
    const stageRecords = alreadyRecorded ? state.stageRecords : [...state.stageRecords, createStageRecord(state.snapshot, currentStage, false)]
    const summary = createRunSummary({ ...state.snapshot, status: 'failed' }, reason, stageRecords)

    persistRunRewards(summary)

    set({
      snapshot: {
        ...state.snapshot,
        status: 'failed',
        speed: 0,
      },
      lastSummary: summary,
      stageRecords,
      transition: null,
    })
  },
}))
