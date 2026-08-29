import { useEffect, useMemo, useState } from 'react'
import type { ViewId } from '../lib/routing'

const MESSAGES = [
  'YOSEFNET system operational. Portfolio database loaded successfully.',
  'Available records: PROFILE · PROJECTS · EXPERIENCE · SKILLS · NETWORK. CONNECTED.',
  'GitHub uplink ready. LinkedIn uplink ready. Terminal interface online.',
  'No critical alerts. Display subsystem nominal.',
  'Query cache warm. Navigation channels open.',
]

export function SystemMessage({ view }: { view: ViewId }) {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const id = window.setInterval(() => {
      setIndex((i) => (i + 1) % MESSAGES.length)
    }, 12000)
    return () => window.clearInterval(id)
  }, [])

  const text = useMemo(() => {
    if (view === 'projects') return 'PROJECT DATABASE mounted. Use records PX-001 … for details.'
    if (view === 'experience') return 'EMPLOYMENT DATABASE mounted. Records REC-001 … available.'
    if (view === 'skills') return 'SYSTEM DIAGNOSTICS running. Skill modules enumerated.'
    if (view === 'terminal') return 'COMMAND TERMINAL active. Type help for available commands.'
    if (view === 'contact') return 'COMMUNICATION TERMINAL ready. External channels enumerated.'
    if (view === 'settings') return 'DISPLAY SETTINGS. Changes persist in local storage.'
    if (view === 'network') return 'NETWORK NODE DIRECTORY loaded. External links available.'
    return MESSAGES[index]
  }, [view, index])

  return (
    <div className="nl-sysmsg">
      <div className="nl-sysmsg__title">SYSTEM MESSAGE</div>
      <div className="nl-sysmsg__body" aria-live="polite">
        {text}
      </div>
    </div>
  )
}
