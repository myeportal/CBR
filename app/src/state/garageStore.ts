import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { computeVehicleStats, getAvailableUpgrades } from '@/features/progression/progressionService'
import { storageKeys } from '@/lib/storage'

interface GarageStore {
  credits: number
  unlockedUpgradeIds: string[]
  addCredits: (amount: number) => void
  buyUpgrade: (upgradeId: string) => { ok: boolean; reason?: string }
  resetGarage: () => void
}

const initialGarageState = {
  credits: 1200,
  unlockedUpgradeIds: [] as string[],
}

export const useGarageStore = create<GarageStore>()(
  persist(
    (set, get) => ({
      ...initialGarageState,
      addCredits: (amount) =>
        set((state) => ({
          credits: state.credits + amount,
        })),
      buyUpgrade: (upgradeId) => {
        const state = get()
        const upgrade = getAvailableUpgrades(state.unlockedUpgradeIds).find((entry) => entry.id === upgradeId)

        if (!upgrade) {
          return { ok: false, reason: 'Upgrade already owned or missing.' }
        }

        if (state.credits < upgrade.cost) {
          return { ok: false, reason: 'Not enough credits yet.' }
        }

        set({
          credits: state.credits - upgrade.cost,
          unlockedUpgradeIds: [...state.unlockedUpgradeIds, upgradeId],
        })

        return { ok: true }
      },
      resetGarage: () => set(initialGarageState),
    }),
    {
      name: storageKeys.garage,
      partialize: (state) => ({
        credits: state.credits,
        unlockedUpgradeIds: state.unlockedUpgradeIds,
      }),
    },
  ),
)

export const selectVehicleStats = () => computeVehicleStats(useGarageStore.getState().unlockedUpgradeIds)
