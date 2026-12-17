import { create } from 'zustand'

interface AppStore {
  booted: boolean
  showStageOverlay: boolean
  setBooted: (booted: boolean) => void
  setShowStageOverlay: (show: boolean) => void
}

export const useAppStore = create<AppStore>((set) => ({
  booted: false,
  showStageOverlay: true,
  setBooted: (booted) => set({ booted }),
  setShowStageOverlay: (showStageOverlay) => set({ showStageOverlay }),
}))
