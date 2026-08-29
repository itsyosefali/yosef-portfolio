export type SkillBar = {
  name: string
  level: number // 0-20 units for terminal bar display
}

export type SkillCategory = {
  id: string
  title: string
  items: SkillBar[]
}

/** Levels are relative proficiency indicators for UI diagnostics only — not fake metrics. */
export const skillDiagnostics: SkillCategory[] = [
  {
    id: 'languages',
    title: 'PROGRAMMING LANGUAGES',
    items: [
      { name: 'PYTHON', level: 20 },
      { name: 'JAVASCRIPT', level: 18 },
      { name: 'PHP', level: 16 },
      { name: 'TYPESCRIPT', level: 15 },
      { name: 'SQL', level: 17 },
    ],
  },
  {
    id: 'infrastructure',
    title: 'INFRASTRUCTURE',
    items: [
      { name: 'LINUX', level: 19 },
      { name: 'DOCKER', level: 18 },
      { name: 'LXD', level: 17 },
      { name: 'NGINX', level: 16 },
      { name: 'TRAEFIK', level: 15 },
    ],
  },
  {
    id: 'frameworks',
    title: 'FRAMEWORKS',
    items: [
      { name: 'FRAPPE', level: 20 },
      { name: 'ERPNEXT', level: 20 },
      { name: 'LARAVEL', level: 17 },
      { name: 'VUE', level: 16 },
      { name: 'NEXT.JS', level: 15 },
    ],
  },
  {
    id: 'databases',
    title: 'DATABASES',
    items: [
      { name: 'MARIADB', level: 18 },
      { name: 'MYSQL', level: 18 },
      { name: 'POSTGRESQL', level: 15 },
      { name: 'REDIS', level: 16 },
    ],
  },
  {
    id: 'automation',
    title: 'AUTOMATION & OPS',
    items: [
      { name: 'N8N', level: 17 },
      { name: 'REST APIS', level: 18 },
      { name: 'PROMETHEUS', level: 14 },
      { name: 'GRAFANA', level: 14 },
    ],
  },
]

export const skillGroups = [
  {
    title: 'Programming Languages',
    items: ['Python', 'JavaScript', 'PHP', 'TypeScript', 'SQL', 'Dart'],
  },
  {
    title: 'Frontend',
    items: ['HTML5', 'CSS3', 'JavaScript', 'Vue.js', 'Next.js', 'Nuxt', 'Vite', 'Tailwind CSS'],
  },
  {
    title: 'Backend',
    items: ['Python', 'Frappe', 'ERPNext', 'Laravel', 'PHP', 'REST APIs', 'API integrations'],
  },
  {
    title: 'Databases',
    items: ['MariaDB', 'MySQL', 'PostgreSQL', 'Redis'],
  },
  {
    title: 'Infrastructure & DevOps',
    items: ['Linux', 'Docker', 'Docker Compose', 'LXD / LXC', 'Nginx', 'Traefik', 'Supervisor', 'Certbot', 'Git'],
  },
  {
    title: 'Automation & Integration',
    items: ['n8n', 'REST APIs', 'Webhooks', 'ERP integrations', 'WhatsApp integrations', 'Automated deployments'],
  },
  {
    title: 'Monitoring',
    items: ['Prometheus', 'Grafana', 'Node Exporter', 'Alertmanager'],
  },
]

export function getTechnologyCount(): number {
  const set = new Set<string>()
  for (const group of skillGroups) {
    for (const item of group.items) set.add(item.toLowerCase())
  }
  return set.size
}

export function renderBar(level: number, width = 20): string {
  const filled = Math.max(0, Math.min(width, level))
  return '█'.repeat(filled) + '░'.repeat(width - filled)
}
