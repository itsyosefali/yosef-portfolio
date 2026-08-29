export type ViewId =
  | 'home'
  | 'profile'
  | 'projects'
  | 'experience'
  | 'skills'
  | 'network'
  | 'terminal'
  | 'contact'
  | 'settings'

export type Route =
  | { view: ViewId; projectId?: undefined }
  | { view: 'projects'; projectId: string }

export function parseHash(hash: string): Route {
  const raw = hash.replace(/^#\/?/, '').trim()
  if (!raw || raw === 'home') return { view: 'home' }
  const [head, ...rest] = raw.split('/')
  const view = (head || 'home') as ViewId
  if (view === 'projects' && rest[0]) {
    return { view: 'projects', projectId: rest[0].toUpperCase() }
  }
  const known: ViewId[] = [
    'home',
    'profile',
    'projects',
    'experience',
    'skills',
    'network',
    'terminal',
    'contact',
    'settings',
  ]
  if (known.includes(view)) return { view }
  return { view: 'home' }
}

export function toHash(route: Route): string {
  if (route.view === 'projects' && route.projectId) {
    return `#/projects/${route.projectId}`
  }
  return `#/${route.view}`
}

export const ACCESS_MESSAGES: Record<ViewId, string> = {
  home: 'LOADING HOME SCREEN...',
  profile: 'RETRIEVING USER PROFILE...',
  projects: 'ACCESSING PROJECT DATABASE...',
  experience: 'RETRIEVING EMPLOYMENT RECORDS...',
  skills: 'RUNNING SYSTEM DIAGNOSTICS...',
  network: 'ESTABLISHING EXTERNAL CONNECTION...',
  terminal: 'OPENING COMMAND TERMINAL...',
  contact: 'OPENING COMMUNICATION TERMINAL...',
  settings: 'LOADING DISPLAY SETTINGS...',
}
