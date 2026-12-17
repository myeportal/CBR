import { Link } from 'react-router-dom'
import { Panel } from '@/components/Panel'
import { getRouteStageIds } from '@/features/progression/progressionService'
import { stageData } from '@/game/stages/stageData'
import { useProfileStore } from '@/state/profileStore'
import { useRunStore } from '@/state/runStore'

export function RunSetupScreen() {
  const selectedStageId = useRunStore((state) => state.selectedStageId)
  const setSelectedStageId = useRunStore((state) => state.setSelectedStageId)
  const unlockedStageIds = useProfileStore((state) => state.unlockedStageIds)
  const routeStageIds = getRouteStageIds(selectedStageId)

  return (
    <div className="grid gap-6 xl:grid-cols-[1fr_0.9fr]">
      <Panel title="Route overview" eyebrow="Run Setup">
        <div className="grid gap-3">
          {stageData.map((stage) => {
            const active = selectedStageId === stage.id
            const unlocked = unlockedStageIds.includes(stage.id)

            return (
              <button
                key={stage.id}
                type="button"
                disabled={!unlocked}
                onClick={() => setSelectedStageId(stage.id)}
                className={`rounded-2xl border p-4 text-left transition ${
                  !unlocked
                    ? 'cursor-not-allowed border-white/5 bg-black/15 opacity-55'
                    : active
                      ? 'border-orange-300 bg-orange-400/10'
                      : 'border-white/10 bg-black/20 hover:border-white/20 hover:bg-white/[0.06]'
                }`}
              >
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-xs uppercase tracking-[0.28em] text-zinc-400">Stage {stage.order}</p>
                    <h3 className="mt-1 text-lg font-semibold text-white">{stage.name}</h3>
                  </div>
                  <span className="rounded-full px-3 py-1 text-xs font-medium" style={{ backgroundColor: `${stage.color}20`, color: stage.color }}>
                    {unlocked ? stage.biome : 'locked'}
                  </span>
                </div>
                <p className="mt-3 text-sm leading-6 text-zinc-300">{stage.summary}</p>
                <div className="mt-3 flex flex-wrap gap-2 text-xs text-zinc-400">
                  <span>{stage.lengthSecondsTarget}s target</span>
                  <span>•</span>
                  <span>{stage.checkpointCount} checkpoints</span>
                  <span>•</span>
                  <span>{stage.hazardProfile.join(', ')}</span>
                </div>
              </button>
            )
          })}
        </div>
      </Panel>

      <Panel
        title="Launch checklist"
        eyebrow="Structured MVP loop"
        actions={
          <Link className="rounded-full bg-orange-400 px-4 py-2 text-sm font-medium text-black hover:bg-orange-300" to="/race">
            Run selected route
          </Link>
        }
      >
        <ul className="space-y-3 text-sm leading-6 text-zinc-300">
          <li>• Starting from this selection will chain {routeStageIds.length} stage(s) through to the East Coast finish.</li>
          <li>• Checkpoints extend the global timer; stage pressure still matters if you limp into the next section.</li>
          <li>• Stage unlocks, credits, and best times persist locally between runs.</li>
          <li>• Garage upgrades now materially change top speed, recovery, boost size, cooling, and durability.</li>
        </ul>
      </Panel>
    </div>
  )
}
