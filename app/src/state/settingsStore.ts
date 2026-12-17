import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { storageKeys } from '@/lib/storage'
import type { SettingsState } from '@/types/game'

interface SettingsStore extends SettingsState {
  updateSetting: <K extends keyof SettingsState>(key: K, value: SettingsState[K]) => void
  resetSettings: () => void
}

const initialSettings: SettingsState = {
  masterVolume: 80,
  effectsVolume: 75,
  quality: 'high',
  controlScheme: 'keyboard',
  invertYAxis: false,
}

export const useSettingsStore = create<SettingsStore>()(
  persist(
    (set) => ({
      ...initialSettings,
      updateSetting: (key, value) => set({ [key]: value } as Pick<SettingsStore, typeof key>),
      resetSettings: () => set(initialSettings),
    }),
    {
      name: storageKeys.settings,
      partialize: (state) => ({
        masterVolume: state.masterVolume,
        effectsVolume: state.effectsVolume,
        quality: state.quality,
        controlScheme: state.controlScheme,
        invertYAxis: state.invertYAxis,
      }),
    },
  ),
)
