import { Panel } from '@/components/Panel'
import { StatChip } from '@/components/StatChip'
import { stageData } from '@/game/stages/stageData'
import { useProfileStore } from '@/state/profileStore'
import { useRunStore } from '@/state/runStore'

const emptyState = {
  totalTimeMs: 0,
  stagesCleared: 0,
  totalStages: stageData.length,
  cleanPasses: 0,
  nearMisses: 0,
  collisions: 0,
  conditionRemaining: 0,
  creditsEarned: 0,
  grade: 'D' as const,
  reason: 'Complete or fail a run to generate a live results summary.',
  didWin: false,
  startStageId: stageData[0]?.id ?? 'pacific-launch',
  lastStageReachedId: stageData[0]?.id ?? 'pacific-launch',
  lastStageName: stageData[0]?.name ?? 'Pacific Launch',
  stageRecords: [],
}

export function ResultsScreen() {
  const summary = useRunStore((state) => state.lastSummary) ?? emptyState
  const bestStageTimes = useProfileStore((state) => state.bestStageTimes)
  const bestRouteTimeMs = useProfileStore((state) => state.bestRouteTimeMs)
  const recentSummaries = useProfileStore((state) => state.recentSummaries)

  return (
    <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
      <Panel title="Run recap" eyebrow="Results Screen">
        <div className="grid gap-3 sm:grid-cols-3">
          <StatChip label="Grade" value={summary.grade} accent="bg-orange-400/10" />
          <StatChip label="Credits" value={summary.creditsEarned.toString()} accent="bg-emerald-400/10" />
          <StatChip label="Stages" value={`${summary.stagesCleared}/${summary.totalStages}`} />
          <StatChip label="Time" value={`${Math.round(summary.totalTimeMs / 1000)}s`} />
          <StatChip label="Near Misses" value={`${summary.nearMisses}`} />
          <StatChip label="Condition" value={`${summary.conditionRemaining}%`} />
        </div>
        <div className="mt-5 rounded-2xl border border-white/10 bg-black/20 p-4 text-sm text-zinc-300">
          <div className="flex flex-wrap gap-4">
            <span>Route start: {summary.startStageId}</span>
            <span>Last stage: {summary.lastStageName}</span>
            <span>Collisions: {summary.collisions}</span>
          </div>
          <p className="mt-3 leading-7">{summary.reason}</p>
        </div>
      </Panel>

      <Panel title="Persistent progression" eyebrow="Local save">
        <div className="space-y-4 text-sm text-zinc-300">
          <div>
            <div className="text-xs uppercase tracking-[0.25em] text-zinc-400">Best full route</div>
            <div className="mt-1 text-lg font-semibold text-white">{bestRouteTimeMs ? `${Math.round(bestRouteTimeMs / 1000)}s` : 'No route clear yet'}</div>
          </div>
          <div>
            <div className="text-xs uppercase tracking-[0.25em] text-zinc-400">Per-stage bests</div>
            <div className="mt-2 grid gap-2">
              {stageData.map((stage) => {
                const bestTime = bestStageTimes[stage.id]

                return (
                  <div key={stage.id} className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2">
                    <span>{stage.name}</span>
                    <span>{bestTime ? `${Math.round(bestTime / 1000)}s` : '—'}</span>
                  </div>
                )
              })}
            </div>
          </div>
          <div>
            <div className="text-xs uppercase tracking-[0.25em] text-zinc-400">Recent runs</div>
            <div className="mt-2 space-y-2">
              {recentSummaries.slice(0, 4).map((run, index) => (
                <div key={`${run.lastStageReachedId}-${run.totalTimeMs}-${index}`} className="rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2">
                  <div className="flex items-center justify-between">
                    <span>{run.didWin ? 'Route clear' : `Failed on ${run.lastStageName}`}</span>
                    <span>{run.grade}</span>
                  </div>
                  <div className="mt-1 text-xs text-zinc-400">
                    {Math.round(run.totalTimeMs / 1000)}s • {run.creditsEarned} credits • {run.stagesCleared}/{run.totalStages} stages
                  </div>
                </div>
              ))}
              {!recentSummaries.length ? <div className="text-zinc-500">No saved run history yet.</div> : null}
            </div>
          </div>
        </div>
      </Panel>
    </div>
  )
}
