import { deriveHeatBand, projectStageProgress } from '@/game/systems/runSimulation'
import { stageData } from '@/game/stages/stageData'
import { useRunStore } from '@/state/runStore'

const fallbackStage = stageData[0]!

if (!fallbackStage) {
  throw new Error('stageData must include at least one stage.')
}

const meterStyles = {
  stable: 'bg-emerald-400',
  rising: 'bg-amber-400',
  critical: 'bg-rose-500',
} as const

export function RaceHud() {
  const snapshot = useRunStore((state) => state.snapshot)
  const stage = stageData.find((entry) => entry.id === snapshot.activeStageId) ?? fallbackStage
  const heatBand = deriveHeatBand(snapshot.heat)
  const targetDistance = stage.lengthSecondsTarget * 14
  const progress = projectStageProgress(snapshot, targetDistance)

  return (
    <div className="pointer-events-none absolute inset-x-0 top-0 flex flex-col gap-4 p-4 text-white">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="rounded-2xl border border-white/10 bg-black/45 px-4 py-3 backdrop-blur">
          <div className="text-xs uppercase tracking-[0.28em] text-zinc-400">Current Stage</div>
          <div className="mt-1 text-xl font-semibold">{stage.name}</div>
          <div className="text-sm text-zinc-300">{progress}% complete • {snapshot.checkpointIndex}/{stage.checkpointCount} checkpoints</div>
        </div>
        <div className="grid min-w-[280px] grid-cols-2 gap-3 rounded-2xl border border-white/10 bg-black/45 p-3 backdrop-blur sm:grid-cols-4">
          <HudReadout label="Speed" value={`${Math.round(snapshot.speed)} mph`} />
          <HudReadout label="Timer" value={`${Math.max(0, Math.round(snapshot.overallTimeRemaining))}s`} />
          <HudReadout label="Damage" value={`${Math.round(snapshot.damage)}%`} />
          <HudReadout label="Boost" value={`${Math.round(snapshot.boost)}%`} />
        </div>
      </div>
      <div className="grid gap-3 md:grid-cols-3">
        <Meter label="Heat" value={snapshot.heat} fillClass={meterStyles[heatBand]} />
        <Meter label="Damage" value={snapshot.damage} fillClass="bg-sky-400" />
        <Meter label="Boost" value={snapshot.boost} fillClass="bg-orange-400" />
      </div>
    </div>
  )
}

function HudReadout({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div className="text-[11px] uppercase tracking-[0.25em] text-zinc-400">{label}</div>
      <div className="mt-1 text-lg font-semibold">{value}</div>
    </div>
  )
}

function Meter({ label, value, fillClass }: { label: string; value: number; fillClass: string }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-black/45 px-4 py-3 backdrop-blur">
      <div className="mb-2 flex items-center justify-between text-xs uppercase tracking-[0.25em] text-zinc-400">
        <span>{label}</span>
        <span>{Math.round(value)}%</span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-white/10">
        <div className={`h-full rounded-full ${fillClass}`} style={{ width: `${Math.max(0, Math.min(100, value))}%` }} />
      </div>
    </div>
  )
}
