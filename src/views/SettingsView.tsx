import type { DisplaySettings } from '../hooks/useDisplaySettings'
import { Panel } from '../components/Panel'

export function SettingsView({
  settings,
  onUpdate,
}: {
  settings: DisplaySettings
  onUpdate: (patch: Partial<DisplaySettings>) => void
}) {
  return (
    <Panel title="YOSEFNET :: DISPLAY SETTINGS" className="nl-page">
      <div className="nl-settings">
        <Toggle
          label="CRT EFFECT"
          value={settings.crt ? 'ON' : 'OFF'}
          onClick={() => onUpdate({ crt: !settings.crt })}
        />
        <Toggle
          label="SCANLINES"
          value={settings.scanlines ? 'ON' : 'OFF'}
          onClick={() => onUpdate({ scanlines: !settings.scanlines })}
        />
        <Toggle
          label="FLICKER"
          value={settings.flicker.toUpperCase()}
          onClick={() => {
            const order: DisplaySettings['flicker'][] = ['low', 'medium', 'off']
            const next = order[(order.indexOf(settings.flicker) + 1) % order.length]
            onUpdate({ flicker: next })
          }}
        />
        <Toggle
          label="CURVATURE"
          value={settings.curvature ? 'ON' : 'OFF'}
          onClick={() => onUpdate({ curvature: !settings.curvature })}
        />
        <Toggle
          label="SOUND"
          value={settings.sound ? 'ON' : 'OFF'}
          onClick={() => onUpdate({ sound: !settings.sound })}
        />
        <p className="nl-hint">Settings stored in localStorage. Sound reserved for future click tones.</p>
      </div>
    </Panel>
  )
}

function Toggle({ label, value, onClick }: { label: string; value: string; onClick: () => void }) {
  return (
    <button type="button" className="nl-settings__row" onClick={onClick}>
      <span>{label}</span>
      <span className="nl-badge">[ {value} ]</span>
    </button>
  )
}
