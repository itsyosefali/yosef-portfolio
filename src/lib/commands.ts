import {
  experience,
  featuredProjects,
  getProject,
  profile,
  projects,
  skillDiagnostics,
  renderBar,
} from '../data'

export type Line = {
  text: string
  href?: string
  tone?: 'dim' | 'ok' | 'warn' | 'hot'
}

export const COMMANDS = [
  'help',
  'about',
  'profile',
  'projects',
  'experience',
  'skills',
  'github',
  'linkedin',
  'contact',
  'clear',
  'whoami',
  'date',
  'reboot',
]

export function promptPrefix() {
  return 'YOSEF@NETLINK:~$'
}

function dim(text: string): Line {
  return { text, tone: 'dim' }
}
function ok(text: string): Line {
  return { text, tone: 'ok' }
}
function warn(text: string): Line {
  return { text, tone: 'warn' }
}
function hot(text: string, href?: string): Line {
  return { text, href, tone: 'hot' }
}

function wrap(text: string, width = 56): string[] {
  const words = text.split(' ')
  const lines: string[] = []
  let current = ''
  for (const word of words) {
    const next = current ? `${current} ${word}` : word
    if (next.length > width) {
      if (current) lines.push(current)
      current = word
    } else {
      current = next
    }
  }
  if (current) lines.push(current)
  return lines
}

export function banner(): Line[] {
  return [
    ok('YOSEFNET TERMINAL v2.6.08'),
    dim('Connected to NETLINK developer information network.'),
    { text: '' },
    { text: `${profile.displayName.toUpperCase()}  //  ${profile.userId}` },
    dim(profile.role),
    dim(`${profile.locationShort}  ·  since ${profile.established}`),
    { text: '' },
    dim('Type `help` for available commands.'),
  ]
}

function helpText(): Line[] {
  return [
    ok('AVAILABLE COMMANDS'),
    { text: '' },
    { text: '  about / profile     user record' },
    { text: '  projects [id]       project database' },
    { text: '  experience          employment records' },
    { text: '  skills              system diagnostics' },
    { text: '  github              open GitHub' },
    { text: '  linkedin            open LinkedIn' },
    { text: '  contact             communication channels' },
    { text: '  clear               wipe buffer' },
    { text: '  help                this screen' },
    { text: '  reboot              rerun POST' },
  ]
}

function aboutText(): Line[] {
  const lines: Line[] = [
    ok('USER PROFILE :: ' + profile.userId),
    { text: '' },
    { text: `NAME:           ${profile.displayName.toUpperCase()}` },
    { text: `STATUS:         [ ${profile.status} ]` },
    { text: `OCCUPATION:     ${profile.occupation.toUpperCase()}` },
    { text: `LOCATION:       ${profile.locationShort}` },
    { text: `DOMAIN:         ${profile.domain}` },
    { text: `SPECIALIZATION: ${profile.specialization}` },
    { text: '' },
    dim(`"${profile.tagline}"`),
    { text: '' },
  ]
  for (const p of profile.profileParagraphs) {
    lines.push(...wrap(p).map((t) => ({ text: t })))
    lines.push({ text: '' })
  }
  return lines
}

function projectsText(arg?: string): Line[] {
  if (arg) {
    const project = getProject(arg)
    if (!project) return [warn(`PROJECT '${arg}' NOT FOUND.`)]
    const lines: Line[] = [
      ok(`PROJECT RECORD :: ${project.id}`),
      { text: '' },
      { text: `NAME:     ${project.name}` },
      { text: `STATUS:   [ ${project.status} ]` },
      { text: `CATEGORY: ${project.category}` },
      { text: `DATE:     ${project.date}` },
      { text: '' },
      { text: 'TECHNOLOGIES:' },
      ...project.tags.map((t) => ({ text: `  ${t}` })),
      { text: '' },
      { text: 'DESCRIPTION:' },
      ...wrap(project.description).map((t) => dim(t)),
    ]
    if (project.href) lines.push(hot(project.href, project.href))
    if (project.github) lines.push(hot(project.github, project.github))
    return lines
  }
  return [
    ok('> QUERYING PROJECT DATABASE...'),
    { text: '' },
    ...projects.map((p) => ({ text: `${p.id}  ${p.name.padEnd(28)} [${p.status}]` })),
    { text: '' },
    dim(`${projects.length} RECORDS RETURNED.`),
    dim('Use `projects PX-001` for a detailed record.'),
  ]
}

function experienceText(): Line[] {
  const lines: Line[] = [ok('> RETRIEVING EMPLOYMENT RECORDS...'), { text: '' }]
  for (const job of experience) {
    lines.push(hot(job.id))
    lines.push({ text: job.organization })
    lines.push(dim(`${job.position}  ·  ${job.dates}`))
    lines.push(dim(`STATUS: [ ${job.status} ]`))
    lines.push({ text: '' })
  }
  lines.push(dim(`${experience.length} RECORDS RETURNED.`))
  return lines
}

function skillsText(): Line[] {
  const lines: Line[] = [ok('> RUNNING SYSTEM DIAGNOSTICS...'), { text: '' }]
  for (const cat of skillDiagnostics) {
    lines.push(ok(cat.title))
    lines.push(dim('─'.repeat(36)))
    for (const item of cat.items) {
      lines.push({ text: `${item.name.padEnd(12)} ${renderBar(item.level)}` })
    }
    lines.push({ text: '' })
  }
  return lines
}

function contactText(): Line[] {
  return [
    ok('> OPENING COMMUNICATION TERMINAL...'),
    { text: '' },
    hot(`EMAIL     ${profile.email}`, `mailto:${profile.email}`),
    hot(`GITHUB    ${profile.github}`, profile.githubUrl),
    hot(`LINKEDIN  ${profile.linkedinUrl}`, profile.linkedinUrl),
    hot(`PORTFOLIO ${profile.portfolio}`, profile.portfolioUrl),
  ]
}

export function completeToken(input: string): string | null {
  const parts = input.split(/\s+/)
  const last = parts.at(-1) ?? ''
  if (parts.length <= 1) {
    return COMMANDS.find((c) => c.startsWith(last)) ?? null
  }
  if (parts[0] === 'projects') {
    const ids = projects.map((p) => p.id)
    const hit = ids.find((id) => id.toLowerCase().startsWith(last.toLowerCase()))
    if (!hit) return null
    parts[parts.length - 1] = hit
    return parts.join(' ')
  }
  return null
}

export type CommandResult = {
  lines: Line[]
  action?: 'clear' | 'reboot' | 'open'
  url?: string
}

export function runCommand(raw: string): CommandResult {
  const input = raw.trim()
  if (!input) return { lines: [] }
  const [cmd, ...rest] = input.split(/\s+/)
  const arg = rest.join(' ')
  const command = cmd.toLowerCase()

  switch (command) {
    case 'help':
    case '?':
      return { lines: helpText() }
    case 'about':
    case 'profile':
    case 'whoami':
      return { lines: aboutText() }
    case 'projects':
      return { lines: projectsText(arg || undefined) }
    case 'experience':
      return { lines: experienceText() }
    case 'skills':
      return { lines: skillsText() }
    case 'contact':
      return { lines: contactText() }
    case 'github':
      return { lines: [ok('> ESTABLISHING EXTERNAL CONNECTION...'), hot(profile.githubUrl, profile.githubUrl)], action: 'open', url: profile.githubUrl }
    case 'linkedin':
      return { lines: [ok('> ESTABLISHING EXTERNAL CONNECTION...'), hot(profile.linkedinUrl, profile.linkedinUrl)], action: 'open', url: profile.linkedinUrl }
    case 'date':
      return { lines: [{ text: new Date().toString() }] }
    case 'clear':
      return { lines: [], action: 'clear' }
    case 'reboot':
      return { lines: [ok('REBOOTING YOSEFNET...')], action: 'reboot' }
    case 'featured':
      return {
        lines: [
          ok('FEATURED PROJECTS'),
          ...featuredProjects.map((p) => ({ text: `${p.id}  ${p.name}` })),
        ],
      }
    default:
      return { lines: [warn(`netlink-sh: ${cmd}: command not found. Type \`help\`.`)] }
  }
}
