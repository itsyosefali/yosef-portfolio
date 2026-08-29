import {
  architecture,
  education,
  experience,
  interests,
  languages,
  leadership,
  profile,
  projects,
  skillGroups,
  specializations,
  terminalSkills,
} from '../data/portfolio'

export type Line = {
  text: string
  href?: string
  tone?: 'dim' | 'ok' | 'warn' | 'hot'
}

export const COMMANDS = [
  'help',
  'whoami',
  'about',
  'ls',
  'cat',
  'skills',
  'works',
  'projects',
  'open',
  'cv',
  'experience',
  'contact',
  'education',
  'languages',
  'architecture',
  'neofetch',
  'fetch',
  'date',
  'clear',
  'github',
  'linkedin',
  'mail',
  'reboot',
  'sudo',
]

const FILES = [
  'about.txt',
  'cv.txt',
  'contact.txt',
  'skills.txt',
  'education.txt',
  'architecture.txt',
  'languages.txt',
  'projects',
]

export const promptUser = 'yousef@tripoli'
export const promptPath = '~'

export function promptPrefix() {
  return `${promptUser}:${promptPath}$`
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

function lineWidth() {
  if (typeof window === 'undefined') return 78
  return window.innerWidth < 700 ? 34 : 78
}

export function isNarrowScreen() {
  return typeof window !== 'undefined' && window.innerWidth < 700
}

function wrap(text: string, width = lineWidth()): string[] {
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
  if (isNarrowScreen()) {
    return [
      ok('CA-OS'),
      { text: `${profile.displayName}  //  ${profile.handle}` },
      dim(profile.role),
      dim(`${profile.location}  ·  since ${profile.established}`),
      { text: '' },
      dim('Tap a key below, or type help.'),
    ]
  }
  return [
    { text: '   ██████╗ █████╗        ██████╗ ███████╗' },
    { text: '  ██╔════╝██╔══██╗      ██╔═══██╗██╔════╝' },
    { text: '  ██║     ███████║█████╗██║   ██║███████╗' },
    { text: '  ██║     ██╔══██║╚════╝██║   ██║╚════██║' },
    { text: '  ╚██████╗██║  ██║      ╚██████╔╝███████║' },
    { text: '   ╚═════╝╚═╝  ╚═╝       ╚═════╝ ╚══════╝' },
    { text: '' },
    ok(`  ${profile.displayName}  //  ${profile.handle}`),
    dim(`  ${profile.role}`),
    dim(`  ${profile.location}  ·  since ${profile.established}`),
    { text: '' },
    dim('  Type `help` or press F1. Click a command below the screen.'),
  ]
}

function helpText(): Line[] {
  if (isNarrowScreen()) {
    return [
      ok('CA-OS command list'),
      { text: '' },
      { text: 'help        this screen' },
      { text: 'whoami      profile' },
      { text: 'ls          home files' },
      { text: 'skills      stack dump' },
      { text: 'projects    repository' },
      { text: 'open NAME   launch link' },
      { text: 'cv          experience' },
      { text: 'education   CET' },
      { text: 'contact     mail / social' },
      { text: 'clear       wipe buffer' },
      { text: 'reboot      rerun POST' },
    ]
  }
  return [
    ok('CA-OS command list'),
    { text: '' },
    { text: '  help                 this screen' },
    { text: '  whoami | about       operator profile' },
    { text: '  ls                   list home files' },
    { text: '  cat <file>           read a file' },
    { text: '  skills | works       stack dump' },
    { text: '  projects             project repository' },
    { text: '  open <project>       open live/github link' },
    { text: '  cv | experience      runtime log' },
    { text: '  education            CET studies' },
    { text: '  architecture         systems / SaaS' },
    { text: '  languages            AR / EN' },
    { text: '  contact              mail, phone, social' },
    { text: '  neofetch             system summary' },
    { text: '  clear                wipe the buffer' },
    { text: '  reboot               rerun POST' },
    { text: '' },
    dim('Tab completes. Up/Down cycles history.'),
  ]
}

function aboutText(): Line[] {
  const lines: Line[] = [
    ok(`${profile.displayName}`),
    { text: profile.role },
    dim(profile.location),
    { text: '' },
  ]
  for (const paragraph of profile.profileParagraphs) {
    lines.push(...wrap(paragraph).map((text) => ({ text })))
    lines.push({ text: '' })
  }
  lines.push(ok('CORE SPECIALIZATIONS'))
  for (const item of specializations) {
    lines.push({ text: `* ${item}` })
  }
  return lines
}

function skillsText(): Line[] {
  const lines: Line[] = [ok('$ systemctl show --skills'), { text: '' }]
  for (const row of terminalSkills) {
    lines.push({ text: `● ${row.label}: ${row.value}` })
  }
  lines.push({ text: '' })
  lines.push(ok('SPECIALIZATIONS'))
  lines.push(...wrap(specializations.join(' · ')).map((text) => ({ text })))
  lines.push({ text: '' })
  for (const group of skillGroups) {
    lines.push(hot(group.title.toUpperCase()))
    lines.push(...wrap(group.items.join(', ')).map((text) => ({ text })))
    lines.push({ text: '' })
  }
  lines.push(ok('INTERESTS'))
  lines.push(...wrap(interests.join(' · ')).map((text) => ({ text })))
  return lines
}

function projectsText(): Line[] {
  const lines: Line[] = [
    ok('// PROJECT_REPOSITORY'),
    dim(`${projects.length} entries mounted`),
    { text: '' },
  ]
  projects.forEach((project, index) => {
    const n = String(index + 1).padStart(2, '0')
    lines.push(hot(`${n}  ${project.name}   [${project.status}]`, project.href))
    lines.push(dim(`    ${project.tags.join(' · ')}  ·  ${project.code}`))
    lines.push(...wrap(project.description).map((text) => dim(`  ${text}`)))
    lines.push({ text: '' })
  })
  lines.push(dim('Use `open <name>` to launch a live/github target.'))
  return lines
}

function cvText(): Line[] {
  const lines: Line[] = [ok('| // EXPERIENCE'), { text: '' }]
  for (const job of experience) {
    lines.push(hot(job.title))
    lines.push({ text: `@ ${job.company}` })
    if (job.dates) lines.push(dim(job.dates))
    if (job.summary) {
      lines.push(...wrap(job.summary).map((text) => dim(text)))
    }
    for (const bullet of job.bullets) {
      lines.push(...wrap(`- ${bullet}`).map((text) => ({ text })))
    }
    if (job.selectedWork?.length) {
      lines.push(dim('Selected work:'))
      for (const item of job.selectedWork) {
        lines.push(...wrap(`  · ${item}`).map((text) => ({ text })))
      }
    }
    lines.push({ text: '' })
  }
  lines.push(...educationText())
  lines.push({ text: '' })
  lines.push(...leadershipText())
  return lines
}

function educationText(): Line[] {
  return [
    ok('| // EDUCATION'),
    { text: `${education.school} — ${education.location}` },
    dim(education.field),
    ...wrap(education.topics.join(' · ')).map((text) => dim(text)),
  ]
}

function leadershipText(): Line[] {
  return [
    ok('| // LEADERSHIP'),
    { text: leadership.role },
    dim(leadership.org),
    ...wrap(leadership.summary).map((text) => ({ text })),
  ]
}

function languagesText(): Line[] {
  return [
    ok('| // LANGUAGES'),
    ...languages.map((item) => ({ text: `${item.name} — ${item.level}` })),
  ]
}

function architectureText(): Line[] {
  const lines: Line[] = [
    ok('| // SYSTEMS ARCHITECTURE'),
    ...wrap(architecture.stack).map((text) => ({ text })),
    { text: '' },
    dim('Emphasis:'),
    ...wrap(architecture.emphasis.join(' · ')).map((text) => ({ text })),
    { text: '' },
    ok('| // SAAS ARCHITECTURE'),
    dim('Multi-tenant ERP environments:'),
    ...architecture.saas.map((item) => ({ text: `* ${item}` })),
  ]
  return lines
}

function contactText(): Line[] {
  return [
    ok('$ cat ./contact.txt'),
    { text: '' },
    hot(profile.email, `mailto:${profile.email}`),
    hot(profile.phone, `tel:${profile.phone}`),
    hot(profile.github, profile.githubUrl),
    hot(profile.linkedin, profile.linkedinUrl),
    hot(profile.portfolio, profile.portfolioUrl),
    { text: '' },
    dim('CET:'),
    hot('cetsu.ly', 'https://cetsu.ly'),
    hot('email.cetsu.ly', 'https://email.cetsu.ly'),
    hot('library.cetsu.ly', 'https://library.cetsu.ly'),
  ]
}

function neofetchText(): Line[] {
  if (isNarrowScreen()) {
    return [
      ok('yousef@tripoli'),
      dim('--------------'),
      { text: 'OS: CA-OS 1.0 (CRT)' },
      { text: 'Kernel: ERPNext / Laravel' },
      { text: 'Uptime: since 2020' },
      { text: 'Packages: 50+ client sites' },
      { text: 'Shell: /bin/ca-sh' },
      { text: 'CPU: Systems Architect' },
      { text: 'Location: Tripoli, LY' },
    ]
  }
  return [
    { text: '          .-/+oossssoo+/-.         yousef@tripoli' },
    { text: '      `:+ssssssssssssssssss+:`     --------------' },
    { text: '    -+ssssssssssssssssssyyssss+-   OS: CA-OS 1.0 (CRT)' },
    { text: '  .ossssssssssssssssssdMMMNysssso. Kernel: ERPNext / Laravel' },
    { text: ' /ssssssssssshdmmNNmmyNMMMMhssssss/ Uptime: since 2020' },
    { text: '+ssssssssshmydMMMMMMMNddddyssssssss+ Packages: 50+ client sites' },
    { text: 'ossyyssshNMMMyhhyyyyhmNMMMNhssssssso Shell: /bin/ca-sh' },
    { text: 'ossyyssshNMMMhsssssssshNMMMdssssssso Resolution: phosphor 80x24' },
    { text: '+sssssssssdmmddddddddddddmmdsssssss+ DE: terminal' },
    { text: ' /ssssssssssssssssssssssssssssssss/  CPU: Systems Architect' },
    { text: '  .ossssssydMMMNhsssssssshNMMhssso.  GPU: Vue.js compositor' },
    { text: '   -+ssssssmMMMNhsssssssshNMMdss+-   Memory: ∞ learning' },
    { text: '     `:+sssssdmNNmyyyyyyhmNms+:`     Location: Tripoli, LY' },
    { text: '        .-/+oossssoo+/-.' },
  ]
}

function lsText(arg?: string): Line[] {
  if (!arg || arg === '~' || arg === '.' || arg === './') {
    return [{ text: FILES.join('   ') }]
  }
  if (arg === 'projects' || arg === 'projects/' || arg === '~/projects') {
    return projects.map((project) => ({
      text: project.name,
      href: project.href,
      tone: 'hot' as const,
    }))
  }
  return [warn(`ls: cannot access '${arg}': No such file or directory`)]
}

function findProject(query: string) {
  const needle = query.toLowerCase()
  return projects.find(
    (project) =>
      project.name.toLowerCase() === needle ||
      project.code.toLowerCase() === needle ||
      project.name.toLowerCase().includes(needle),
  )
}

function catText(arg?: string): Line[] {
  if (!arg) return [warn('cat: missing operand')]
  const file = arg.replace(/^\.\//, '').replace(/^~\//, '')
  if (file === 'about.txt' || file === 'about') return aboutText()
  if (file === 'cv.txt' || file === 'cv') return cvText()
  if (file === 'contact.txt' || file === 'contact') return contactText()
  if (file === 'skills.txt' || file === 'skills') return skillsText()
  if (file === 'education.txt' || file === 'education') return educationText()
  if (file === 'architecture.txt' || file === 'architecture') return architectureText()
  if (file === 'languages.txt' || file === 'languages') return languagesText()
  if (file.startsWith('projects/') || file.startsWith('projects\\')) {
    const name = file.split(/[\\/]/)[1]
    const project = findProject(name)
    if (!project) return [warn(`cat: ${file}: No such file or directory`)]
    return projectCard(project)
  }
  return [warn(`cat: ${file}: No such file or directory`)]
}

function projectCard(project: (typeof projects)[number]): Line[] {
  const lines: Line[] = [
    ok(project.name),
    dim(`${project.code}  ·  ${project.vibe}  ·  [${project.status}]`),
    dim(project.tags.join(', ')),
    { text: '' },
    ...wrap(project.description).map((text) => ({ text })),
  ]
  if (project.href) {
    lines.push({ text: '' })
    lines.push(hot(project.href, project.href))
  }
  return lines
}

function openProject(arg?: string): Line[] {
  if (!arg) return [warn('open: missing project name. Try `projects`.')]
  const project = findProject(arg)
  if (!project) return [warn(`open: '${arg}' not found`)]
  if (!project.href) return [warn(`open: ${project.name} is ${project.status}`)]
  return [ok(`launching ${project.href}`), hot(project.href, project.href)]
}

export function completeToken(input: string): string | null {
  const parts = input.split(/\s+/)
  const last = parts.at(-1) ?? ''
  if (parts.length <= 1) {
    const hit = COMMANDS.find((command) => command.startsWith(last))
    return hit ?? null
  }
  const cmd = parts[0]
  if (cmd === 'cat' || cmd === 'ls' || cmd === 'open') {
    const names = [
      ...FILES,
      ...projects.map((project) => project.name),
      ...projects.map((project) => `projects/${project.name}`),
    ]
    const hit = names.find((name) => name.toLowerCase().startsWith(last.toLowerCase()))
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
    case 'whoami':
    case 'about':
      return { lines: aboutText() }
    case 'ls':
      return { lines: lsText(arg) }
    case 'cat':
      return { lines: catText(arg) }
    case 'skills':
    case 'works':
      return { lines: skillsText() }
    case 'projects':
      return { lines: projectsText() }
    case 'open':
      return openLaunch(arg)
    case 'cv':
    case 'experience':
      return { lines: cvText() }
    case 'education':
      return { lines: educationText() }
    case 'languages':
      return { lines: languagesText() }
    case 'architecture':
      return { lines: architectureText() }
    case 'contact':
      return { lines: contactText() }
    case 'neofetch':
    case 'fetch':
      return { lines: neofetchText() }
    case 'date':
      return { lines: [{ text: new Date().toString() }] }
    case 'clear':
      return { lines: [], action: 'clear' }
    case 'github':
      return { lines: [hot(profile.githubUrl, profile.githubUrl)], action: 'open', url: profile.githubUrl }
    case 'linkedin':
      return { lines: [hot(profile.linkedinUrl, profile.linkedinUrl)], action: 'open', url: profile.linkedinUrl }
    case 'mail':
      return {
        lines: [ok(`compose -> ${profile.email}`)],
        action: 'open',
        url: `mailto:${profile.email}`,
      }
    case 'reboot':
      return { lines: [ok('rebooting CA-OS...')], action: 'reboot' }
    case 'sudo':
      return { lines: [warn('yousef is not in the sudoers file. This incident will be reported.')] }
    case 'exit':
      return { lines: [dim('There is no exit. Try `help`.')] }
    default:
      return { lines: [warn(`ca-sh: ${cmd}: command not found. Type \`help\`.`)] }
  }
}

function openLaunch(arg?: string): CommandResult {
  const lines = openProject(arg)
  const href = lines.find((line) => line.href)?.href
  if (href) return { lines, action: 'open', url: href }
  return { lines }
}
