import { useEffect, useState } from 'react'
import { SystemTitleBar } from './SystemTitleBar'
import { MenuBar } from './MenuBar'
import { Sidebar } from './Sidebar'
import { SystemMessage } from './SystemMessage'
import { StatusBar } from './StatusBar'
import { HomeView } from '../views/HomeView'
import { ProjectsView } from '../views/ProjectsView'
import { ExperienceView } from '../views/ExperienceView'
import { SkillsView } from '../views/SkillsView'
import { NetworkView } from '../views/NetworkView'
import { TerminalView } from '../views/TerminalView'
import { ContactView } from '../views/ContactView'
import { SettingsView } from '../views/SettingsView'
import { ProfilePanel } from './ProfilePanel'
import { Panel } from './Panel'
import { usePortfolioStats } from '../hooks/usePortfolioStats'
import { profile } from '../data/profile'
import type { DisplaySettings } from '../hooks/useDisplaySettings'
import { ACCESS_MESSAGES, parseHash, toHash, type Route, type ViewId } from '../lib/routing'

export function CRTScreen({
  onReboot,
  startedAt,
  settings,
  onUpdateSettings,
}: {
  onReboot: () => void
  startedAt: number
  settings: DisplaySettings
  onUpdateSettings: (patch: Partial<DisplaySettings>) => void
}) {
  const [route, setRoute] = useState<Route>(() => parseHash(window.location.hash))
  const [navOpen, setNavOpen] = useState(false)
  const [flash, setFlash] = useState<string | null>(null)
  const stats = usePortfolioStats()

  useEffect(() => {
    const onHash = () => setRoute(parseHash(window.location.hash))
    window.addEventListener('hashchange', onHash)
    if (!window.location.hash) {
      window.location.hash = '#/home'
    }
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  function navigate(view: ViewId, projectId?: string) {
    const next: Route =
      view === 'projects' && projectId
        ? { view: 'projects', projectId }
        : { view }
    setFlash(ACCESS_MESSAGES[view])
    window.setTimeout(() => setFlash(null), 450)
    window.location.hash = toHash(next)
    setRoute(next)
  }

  function onExternal(kind: 'github' | 'linkedin') {
    setFlash('ESTABLISHING EXTERNAL CONNECTION...')
    window.setTimeout(() => setFlash(null), 450)
    window.open(kind === 'github' ? profile.githubUrl : profile.linkedinUrl, '_blank', 'noreferrer')
  }

  const activeView: ViewId = route.view === 'home' ? 'home' : route.view

  return (
    <div className="nl-app">
      <SystemTitleBar />
      <MenuBar onNavigate={(v) => navigate(v)} onReboot={onReboot} onExternal={onExternal} />

      <div className="nl-workspace">
        <button type="button" className="nl-mobile-nav-toggle" onClick={() => setNavOpen((v) => !v)}>
          {navOpen ? 'CLOSE MENU' : 'MENU ▸'}
        </button>
        {navOpen ? <button type="button" className="nl-nav-backdrop" aria-label="Close menu" onClick={() => setNavOpen(false)} /> : null}

        <Sidebar active={activeView} onNavigate={(v) => navigate(v)} open={navOpen} onClose={() => setNavOpen(false)} />

        <main className="nl-main" aria-live="polite">
          {flash ? <div className="nl-access-flash">{flash}</div> : null}
          {route.view === 'home' ? (
            <HomeView
              onOpenProject={(id) => navigate('projects', id)}
              onViewProjects={() => navigate('projects')}
              onViewNetwork={() => navigate('network')}
            />
          ) : null}
          {route.view === 'profile' ? (
            <div className="nl-home">
              <ProfilePanel stats={stats} />
              <Panel title="PROFILE SUMMARY" className="nl-page">
                {profile.profileParagraphs.map((p) => (
                  <p key={p.slice(0, 24)} className="nl-prose">
                    {p}
                  </p>
                ))}
              </Panel>
            </div>
          ) : null}
          {route.view === 'projects' ? (
            <ProjectsView
              projectId={route.projectId}
              onOpen={(id) => navigate('projects', id)}
              onBack={() => navigate('projects')}
            />
          ) : null}
          {route.view === 'experience' ? <ExperienceView /> : null}
          {route.view === 'skills' ? <SkillsView /> : null}
          {route.view === 'network' ? <NetworkView /> : null}
          {route.view === 'terminal' ? <TerminalView onReboot={onReboot} /> : null}
          {route.view === 'contact' ? <ContactView /> : null}
          {route.view === 'settings' ? <SettingsView settings={settings} onUpdate={onUpdateSettings} /> : null}
        </main>
      </div>

      <SystemMessage view={activeView} />
      <StatusBar startedAt={startedAt} />
    </div>
  )
}
