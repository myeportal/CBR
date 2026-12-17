import { Panel } from '@/components/Panel'
import { useSettingsStore } from '@/state/settingsStore'

export function SettingsScreen() {
  const settings = useSettingsStore()

  return (
    <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
      <Panel title="Controls and presentation" eyebrow="Settings">
        <div className="space-y-5 text-sm text-zinc-300">
          <label className="block">
            <span className="mb-2 block text-xs uppercase tracking-[0.25em] text-zinc-400">Master Volume</span>
            <input
              className="w-full accent-orange-400"
              type="range"
              min={0}
              max={100}
              value={settings.masterVolume}
              onChange={(event) => settings.updateSetting('masterVolume', Number(event.target.value))}
            />
          </label>
          <label className="block">
            <span className="mb-2 block text-xs uppercase tracking-[0.25em] text-zinc-400">Effects Volume</span>
            <input
              className="w-full accent-orange-400"
              type="range"
              min={0}
              max={100}
              value={settings.effectsVolume}
              onChange={(event) => settings.updateSetting('effectsVolume', Number(event.target.value))}
            />
          </label>
          <label className="block">
            <span className="mb-2 block text-xs uppercase tracking-[0.25em] text-zinc-400">Visual Quality</span>
            <select
              className="w-full rounded-2xl border border-white/10 bg-black/20 px-4 py-3 text-white"
              value={settings.quality}
              onChange={(event) => settings.updateSetting('quality', event.target.value as typeof settings.quality)}
            >
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
          </label>
          <label className="flex items-center gap-3 rounded-2xl border border-white/10 bg-black/20 px-4 py-3">
            <input
              className="accent-orange-400"
              type="checkbox"
              checked={settings.invertYAxis}
              onChange={(event) => settings.updateSetting('invertYAxis', event.target.checked)}
            />
            <span>Invert Y-axis for later camera look inputs</span>
          </label>
        </div>
      </Panel>

      <Panel title="Current control map" eyebrow="MVP Input Lock">
        <ul className="space-y-3 text-sm leading-6 text-zinc-300">
          <li>• W / Up Arrow — accelerate</li>
          <li>• S / Down Arrow — brake</li>
          <li>• A / D — steer or lane bias</li>
          <li>• Space — boost</li>
          <li>• Shift — hard dodge / handbrake</li>
          <li>• Esc — pause</li>
        </ul>
      </Panel>
    </div>
  )
}
