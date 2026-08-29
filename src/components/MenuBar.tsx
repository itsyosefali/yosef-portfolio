import { useEffect, useRef, useState } from 'react'
import type { ViewId } from '../lib/routing'

type MenuItem = {
  label: string
  items: { label: string; action?: string; disabled?: boolean }[]
}

const MENUS: MenuItem[] = [
  {
    label: 'File',
    items: [
      { label: 'Home', action: 'home' },
      { label: 'Reboot System', action: 'reboot' },
    ],
  },
  {
    label: 'Edit',
    items: [{ label: 'Copy Selection', disabled: true }],
  },
  {
    label: 'View',
    items: [
      { label: 'Profile', action: 'profile' },
      { label: 'Projects', action: 'projects' },
      { label: 'Experience', action: 'experience' },
      { label: 'Skills', action: 'skills' },
    ],
  },
  {
    label: 'Network',
    items: [
      { label: 'Open Network', action: 'network' },
      { label: 'GitHub', action: 'github' },
      { label: 'LinkedIn', action: 'linkedin' },
    ],
  },
  {
    label: 'Projects',
    items: [{ label: 'Project Database', action: 'projects' }],
  },
  {
    label: 'Message',
    items: [{ label: 'Contact Terminal', action: 'contact' }],
  },
  {
    label: 'Options',
    items: [
      { label: 'Display Settings', action: 'settings' },
      { label: 'Terminal', action: 'terminal' },
    ],
  },
  {
    label: 'Help',
    items: [
      { label: 'About YOSEFNET', action: 'profile' },
      { label: 'Command Help', action: 'terminal' },
    ],
  },
]

export function MenuBar({
  onNavigate,
  onReboot,
  onExternal,
}: {
  onNavigate: (view: ViewId) => void
  onReboot: () => void
  onExternal: (kind: 'github' | 'linkedin') => void
}) {
  const [open, setOpen] = useState<string | null>(null)
  const rootRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const close = (e: MouseEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(null)
    }
    window.addEventListener('mousedown', close)
    return () => window.removeEventListener('mousedown', close)
  }, [])

  function run(action?: string) {
    setOpen(null)
    if (!action) return
    if (action === 'reboot') {
      onReboot()
      return
    }
    if (action === 'github' || action === 'linkedin') {
      onExternal(action)
      return
    }
    onNavigate(action as ViewId)
  }

  return (
    <div className="nl-menubar" ref={rootRef} role="menubar">
      {MENUS.map((menu) => (
        <div key={menu.label} className="nl-menubar__item-wrap">
          <button
            type="button"
            className={`nl-menubar__item ${open === menu.label ? 'is-open' : ''}`}
            role="menuitem"
            aria-haspopup="true"
            aria-expanded={open === menu.label}
            onClick={() => setOpen((v) => (v === menu.label ? null : menu.label))}
            onMouseEnter={() => {
              if (open) setOpen(menu.label)
            }}
          >
            {menu.label}
          </button>
          {open === menu.label ? (
            <div className="nl-menu-dropdown" role="menu">
              {menu.items.map((item) => (
                <button
                  key={item.label}
                  type="button"
                  role="menuitem"
                  disabled={item.disabled}
                  className="nl-menu-dropdown__item"
                  onClick={() => run(item.action)}
                >
                  {item.label}
                </button>
              ))}
            </div>
          ) : null}
        </div>
      ))}
    </div>
  )
}
