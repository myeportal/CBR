import { Panel } from '@/components/Panel'
import { StatChip } from '@/components/StatChip'
import { useRunStore } from '@/state/runStore'

const fallbackSummary = {
  totalTimeMs: 405000,
  stagesCleared: 4,
  cleanPasses: 11,
  nearMisses: 6,
  conditionRemaining: 62,
  creditsEarned: 850,
  grade: 'B' as const,
  reason: 'Placeholder results until full run simulation lands in Milestones 2–4.',
}

export function ResultsScreen() {
  const summary = useRunStore((state) => state.lastSummary) ?? fallbackSummary

  return (
    <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
      <Panel title="Run recap" eyebrow="Results Screen">
        <div className="grid gap-3 sm:grid-cols-3">
          <StatChip label="Grade" value={summary.grade} accent="bg-orange-400/10" />
          <StatChip label="Credits" value={summary.creditsEarned.toString()} accent="bg-emerald-400/10" />
          <StatChip label="Stages Cleared" value={`${summary.stagesCleared}/6`} />
          <StatChip label="Time" value={`${Math.round(summary.totalTimeMs / 1000)}s`} />
          <StatChip label="Near Misses" value={`${summary.nearMisses}`} />
          <StatChip label="Condition" value={`${summary.conditionRemaining}%`} />
        </div>
      </Panel>

      <Panel title="Assessment" eyebrow="Prototype Notes">
        <p className="text-sm leading-7 text-zinc-300">{summary.reason}</p>
      </Panel>
    </div>
  )
}
