import { Panel } from '@/components/Panel'
import { StatChip } from '@/components/StatChip'
import { getAvailableUpgrades } from '@/features/progression/progressionService'
import { useGarageStore } from '@/state/garageStore'
import { selectVehicleStats } from '@/state/garageStore'

export function GarageScreen() {
  const credits = useGarageStore((state) => state.credits)
  const unlockedUpgradeIds = useGarageStore((state) => state.unlockedUpgradeIds)
  const buyUpgrade = useGarageStore((state) => state.buyUpgrade)
  const stats = selectVehicleStats()
  const availableUpgrades = getAvailableUpgrades(unlockedUpgradeIds)

  return (
    <div className="grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
      <Panel title="Car profile" eyebrow="Garage">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          <StatChip label="Credits" value={credits.toLocaleString()} accent="bg-emerald-400/10" />
          <StatChip label="Top Speed" value={`${stats.topSpeed} mph`} />
          <StatChip label="Acceleration" value={`${stats.acceleration}`} />
          <StatChip label="Handling" value={`${stats.handling}`} />
          <StatChip label="Durability" value={`${stats.durability}`} />
          <StatChip label="Cooling" value={`${stats.cooling}`} />
          <StatChip label="Boost Capacity" value={`${stats.boostCapacity}`} />
        </div>
      </Panel>

      <Panel title="Available upgrades" eyebrow="Replay Loop Stub">
        <div className="space-y-3">
          {availableUpgrades.map((upgrade) => (
            <div key={upgrade.id} className="flex flex-col gap-3 rounded-2xl border border-white/10 bg-black/20 p-4 md:flex-row md:items-center md:justify-between">
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-medium text-white">{upgrade.label}</h3>
                  <span className="rounded-full bg-white/[0.08] px-2 py-1 text-xs text-zinc-300">Tier {upgrade.tier}</span>
                </div>
                <p className="mt-2 text-sm leading-6 text-zinc-300">{upgrade.description}</p>
                <div className="mt-2 text-xs uppercase tracking-[0.25em] text-zinc-400">
                  +{upgrade.valueDelta} {upgrade.stat}
                </div>
              </div>
              <button
                type="button"
                className="rounded-full bg-orange-400 px-4 py-2 text-sm font-medium text-black transition hover:bg-orange-300"
                onClick={() => {
                  buyUpgrade(upgrade.id)
                }}
              >
                Buy for {upgrade.cost}
              </button>
            </div>
          ))}
          {!availableUpgrades.length ? (
            <div className="rounded-2xl border border-emerald-400/20 bg-emerald-400/10 p-4 text-sm text-emerald-100">
              All current Milestone 1 upgrades unlocked.
            </div>
          ) : null}
        </div>
      </Panel>
    </div>
  )
}
