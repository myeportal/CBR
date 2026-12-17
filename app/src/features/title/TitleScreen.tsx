import { Link } from 'react-router-dom'
import { Panel } from '@/components/Panel'
import { StatChip } from '@/components/StatChip'
import { stageData } from '@/game/stages/stageData'

export function TitleScreen() {
  return (
    <div className="grid gap-6 lg:grid-cols-[1.3fr_0.7fr]">
      <Panel title="Race coast-to-coast before the timer breaks you" eyebrow="Title Screen">
        <div className="space-y-6">
          <div className="space-y-3">
            <p className="max-w-2xl text-base leading-7 text-zinc-300">
              This starter shell locks the MVP fantasy: six crafted route stages, three active risk
              meters, arcade handling, and a replay loop through upgrades.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link className="rounded-full bg-orange-400 px-5 py-3 font-medium text-black transition hover:bg-orange-300" to="/run-setup">
                Start run flow
              </Link>
              <Link className="rounded-full border border-white/[0.15] px-5 py-3 font-medium text-white transition hover:border-white/[0.3] hover:bg-white/[0.08]" to="/garage">
                Visit garage
              </Link>
            </div>
          </div>
          <div className="grid gap-3 sm:grid-cols-3">
            <StatChip label="Stages" value={`${stageData.length}`} accent="bg-orange-400/10" />
            <StatChip label="Core Pressures" value="Timer · Heat · Damage" />
            <StatChip label="Tech Stack" value="Vite · React · TS" />
          </div>
        </div>
      </Panel>

      <Panel title="MVP route pillars" eyebrow="Vertical Slice Promise">
        <div className="space-y-3 text-sm text-zinc-300">
          {stageData.slice(0, 3).map((stage) => (
            <div key={stage.id} className="rounded-2xl border border-white/10 bg-black/20 p-4">
              <div className="flex items-center justify-between gap-3">
                <h3 className="font-medium text-white">{stage.order}. {stage.name}</h3>
                <span className="rounded-full px-2 py-1 text-xs" style={{ backgroundColor: `${stage.color}22`, color: stage.color }}>
                  {stage.biome}
                </span>
              </div>
              <p className="mt-2 leading-6">{stage.summary}</p>
            </div>
          ))}
        </div>
      </Panel>
    </div>
  )
}
