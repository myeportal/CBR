import { Panel } from '@/components/Panel'
import { StatChip } from '@/components/StatChip'
import { useRunStore } from '@/state/runStore'

const emptyState = {
  totalTimeMs: 0,
  stagesCleared: 0,
  cleanPasses: 0,
  nearMisses: 0,
  conditionRemaining: 0,
  creditsEarned: 0,
  grade: 'D' as const,
  reason: 'Complete or fail a run to generate a live results summary.',
}

export function ResultsScreen() {
  const summary = useRunStore((state) => state.lastSummary) ?? emptyState

  return (
    <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
      <Panel title="Run recap" eyebrow="Results Screen">
        <div className="grid gap-3 sm:grid-cols-3">
          <StatChip label="Grade" value={summary.grade} accent="bg-orange-400/10" />
          <StatChip label="Credits" value={summary.creditsEarned.toString()} accent="bg-emerald-400/10" />
          <StatChip label="Stages Cleared" value={`${summary.stagesCleared}/1`} />
          <StatChip label="Time" value={`${Math.round(summary.totalTimeMs / 1000)}s`} />
          <StatChip label="Near Misses" value={`${summary.nearMisses}`} />
          <StatChip label="Condition" value={`${summary.conditionRemaining}%`} />
        </div>
      </Panel>

      <Panel title="Assessment" eyebrow="Live simulation output">
        <p className="text-sm leading-7 text-zinc-300">{summary.reason}</p>
      </Panel>
    </div>
  )
}
