import { Link } from 'react-router-dom'
import { Panel } from '@/components/Panel'
import { RaceScene } from '@/game/RaceScene'
import { RaceHud } from '@/game/hud/RaceHud'
import { stageData } from '@/game/stages/stageData'
import { deriveCheckpointDistance } from '@/game/systems/runSimulation'
import { useRunStore } from '@/state/runStore'

const fallbackStage = stageData[0]!

if (!fallbackStage) {
  throw new Error('stageData must include at least one stage.')
}

export function RaceScreen() {
  const snapshot = useRunStore((state) => state.snapshot)
  const selectedStageId = useRunStore((state) => state.selectedStageId)
  const stage = stageData.find((entry) => entry.id === selectedStageId) ?? fallbackStage
  const checkpointDistance = deriveCheckpointDistance(stage.checkpointCount, stage.lengthSecondsTarget)

  return (
    <div className="space-y-6">
      <div className="relative">
        <RaceScene />
        <RaceHud />
      </div>
      <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <Panel title="Race foundation" eyebrow="Milestone 1 → 2 handoff">
          <p className="text-sm leading-7 text-zinc-300">
            The R3F race viewport is live with a placeholder car, traffic blocks, horizon treatment,
            and HUD framing. The next milestone can plug real input, camera sway, collisions, and
            checkpoint simulation into this shell without reworking navigation.
          </p>
          <div className="mt-4 flex flex-wrap gap-3 text-sm text-zinc-400">
            <span>Target checkpoint spacing: {checkpointDistance}m</span>
            <span>•</span>
            <span>Status: {snapshot.status}</span>
          </div>
        </Panel>
        <Panel
          title="Next routes"
          eyebrow="Prototype flow"
          actions={
            <Link className="rounded-full bg-orange-400 px-4 py-2 text-sm font-medium text-black hover:bg-orange-300" to="/results">
              View results screen
            </Link>
          }
        >
          <ul className="space-y-3 text-sm leading-6 text-zinc-300">
            <li>• Hook keyboard inputs to runStore snapshot updates.</li>
            <li>• Advance checkpoint counts using stage config.</li>
            <li>• Use lastSummary for actual run-end reporting and garage credit grants.</li>
          </ul>
        </Panel>
      </div>
    </div>
  )
}
