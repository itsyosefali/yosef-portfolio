import type { ViewId } from '../lib/routing'

const NAV: { id: ViewId; label: string; icon: string }[] = [
  { id: 'home', label: 'HOME', icon: '⌂' },
  { id: 'profile', label: 'PROFILE', icon: '웃' },
  { id: 'projects', label: 'PROJECTS', icon: '▤' },
  { id: 'experience', label: 'EXPERIENCE', icon: '☰' },
  { id: 'skills', label: 'SKILLS', icon: '▦' },
  { id: 'network', label: 'NETWORK', icon: '☍' },
  { id: 'terminal', label: 'TERMINAL', icon: '>' },
  { id: 'contact', label: 'CONTACT', icon: '✉' },
  { id: 'settings', label: 'SETTINGS', icon: '⚙' },
]

function NavIcon({ id }: { id: ViewId }) {
  switch (id) {
    case 'home':
      return (
        <svg viewBox="0 0 16 16" aria-hidden className="nl-nav-icon">
          <path d="M2 8 L8 2 L14 8 M4 7 V14 H7 V10 H9 V14 H12 V7" fill="none" stroke="currentColor" strokeWidth="1.2" />
        </svg>
      )
    case 'profile':
      return (
        <svg viewBox="0 0 16 16" aria-hidden className="nl-nav-icon">
          <circle cx="8" cy="5" r="3" fill="none" stroke="currentColor" strokeWidth="1.2" />
          <path d="M3 14 C3 10 13 10 13 14" fill="none" stroke="currentColor" strokeWidth="1.2" />
        </svg>
      )
    case 'projects':
      return (
        <svg viewBox="0 0 16 16" aria-hidden className="nl-nav-icon">
          <rect x="2" y="3" width="12" height="10" fill="none" stroke="currentColor" strokeWidth="1.2" />
          <path d="M2 6 H14 M5 3 V13" fill="none" stroke="currentColor" strokeWidth="1.2" />
        </svg>
      )
    case 'experience':
      return (
        <svg viewBox="0 0 16 16" aria-hidden className="nl-nav-icon">
          <rect x="2" y="5" width="12" height="8" fill="none" stroke="currentColor" strokeWidth="1.2" />
          <path d="M5 5 V3 H11 V5 M2 8 H14" fill="none" stroke="currentColor" strokeWidth="1.2" />
        </svg>
      )
    case 'skills':
      return (
        <svg viewBox="0 0 16 16" aria-hidden className="nl-nav-icon">
          <path d="M3 12 V8 M6 12 V5 M9 12 V7 M12 12 V3" fill="none" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      )
    case 'network':
      return (
        <svg viewBox="0 0 16 16" aria-hidden className="nl-nav-icon">
          <circle cx="8" cy="8" r="2" fill="none" stroke="currentColor" strokeWidth="1.2" />
          <circle cx="3" cy="4" r="1.5" fill="none" stroke="currentColor" strokeWidth="1.2" />
          <circle cx="13" cy="4" r="1.5" fill="none" stroke="currentColor" strokeWidth="1.2" />
          <circle cx="3" cy="12" r="1.5" fill="none" stroke="currentColor" strokeWidth="1.2" />
          <circle cx="13" cy="12" r="1.5" fill="none" stroke="currentColor" strokeWidth="1.2" />
          <path d="M4.5 5 L6.5 7 M11.5 5 L9.5 7 M4.5 11 L6.5 9 M11.5 11 L9.5 9" fill="none" stroke="currentColor" strokeWidth="1" />
        </svg>
      )
    case 'terminal':
      return (
        <svg viewBox="0 0 16 16" aria-hidden className="nl-nav-icon">
          <path d="M3 5 L7 8 L3 11 M8 11 H13" fill="none" stroke="currentColor" strokeWidth="1.2" />
        </svg>
      )
    case 'contact':
      return (
        <svg viewBox="0 0 16 16" aria-hidden className="nl-nav-icon">
          <rect x="2" y="4" width="12" height="9" fill="none" stroke="currentColor" strokeWidth="1.2" />
          <path d="M2 4 L8 9 L14 4" fill="none" stroke="currentColor" strokeWidth="1.2" />
        </svg>
      )
    case 'settings':
      return (
        <svg viewBox="0 0 16 16" aria-hidden className="nl-nav-icon">
          <circle cx="8" cy="8" r="2.5" fill="none" stroke="currentColor" strokeWidth="1.2" />
          <path
            d="M8 2 V4 M8 12 V14 M2 8 H4 M12 8 H14 M3.5 3.5 L5 5 M11 11 L12.5 12.5 M12.5 3.5 L11 5 M5 11 L3.5 12.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.2"
          />
        </svg>
      )
    default:
      return <span>{NAV.find((n) => n.id === id)?.icon}</span>
  }
}

export function Sidebar({
  active,
  onNavigate,
  open,
  onClose,
}: {
  active: ViewId
  onNavigate: (view: ViewId) => void
  open?: boolean
  onClose?: () => void
}) {
  return (
    <aside className={`nl-sidebar ${open ? 'is-open' : ''}`} aria-label="Primary navigation">
      <div className="nl-sidebar__brand">
        <div className="nl-logo" aria-hidden>
          <span className="nl-logo__glyph">Y</span>
        </div>
        <div className="nl-sidebar__brand-text">YOSEFNET</div>
      </div>
      <nav className="nl-sidebar__nav">
        {NAV.map((item) => {
          const isActive = active === item.id || (item.id === 'home' && active === 'profile')
          return (
            <button
              key={item.id}
              type="button"
              className={`nl-nav-item ${isActive ? 'is-active' : ''}`}
              onClick={() => {
                onNavigate(item.id)
                onClose?.()
              }}
            >
              <NavIcon id={item.id} />
              <span>{item.label}</span>
            </button>
          )
        })}
      </nav>
    </aside>
  )
}
