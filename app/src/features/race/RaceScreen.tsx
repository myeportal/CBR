import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Panel } from '@/components/Panel'
import { selectVehicleStats } from '@/state/garageStore'
import { useRunStore } from '@/state/runStore'
import { RaceScene } from '@/game/RaceScene'
import { RaceHud } from '@/game/hud/RaceHud'

export function RaceScreen() {
  const selectedStageId = useRunStore((state) => state.selectedStageId)
  const snapshot = useRunStore((state) => state.snapshot)
  const startRun = useRunStore((state) => state.startRun)
  const vehicleStats = selectVehicleStats()

  useEffect(() => {
    startRun(selectedStageId)
  }, [selectedStageId, startRun])

  return (
    <div className="space-y-6">
      <div className="relative">
        <RaceScene vehicleStats={vehicleStats} />
        <RaceHud />
      </div>
      <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <Panel title="Structured route loop" eyebrow="Milestone 3 playable slice">
          <p className="text-sm leading-7 text-zinc-300">
            The live run now chains route stages together with auto stage transitions, checkpoint time extensions,
            hazard pressure, and garage stat carryover across the full sprint.
          </p>
          <div className="mt-4 flex flex-wrap gap-3 text-sm text-zinc-400">
            <span>W / ↑ accelerate</span>
            <span>•</span>
            <span>S / ↓ brake</span>
            <span>•</span>
            <span>A/D steer</span>
            <span>•</span>
            <span>Shift boost</span>
            <span>•</span>
            <span>R restart route</span>
          </div>
        </Panel>
        <Panel
          title="Run state"
          eyebrow="Prototype flow"
          actions={
            <Link className="rounded-full bg-orange-400 px-4 py-2 text-sm font-medium text-black hover:bg-orange-300" to="/results">
              View results screen
            </Link>
          }
        >
          <ul className="space-y-3 text-sm leading-6 text-zinc-300">
            <li>• Status: {snapshot.status}</li>
            <li>• Stage: {snapshot.stageIndex + 1}/{snapshot.routeStageIds.length}</li>
            <li>• Route progress: {Math.round(((snapshot.totalDistanceCovered + snapshot.distance) / snapshot.totalRunDistanceTarget) * 100)}%</li>
            <li>• Clean passes: {snapshot.cleanPasses}</li>
            <li>• Collisions: {snapshot.collisions}</li>
          </ul>
        </Panel>
      </div>
    </div>
  )
}
