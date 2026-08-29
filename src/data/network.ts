import { profile } from './profile'

export type NetworkNode = {
  id: string
  name: string
  handle: string
  role: string
  status: 'ONLINE' | 'EXTERNAL'
  href: string
  icon: 'github' | 'linkedin' | 'globe' | 'org'
}

export const networkNodes: NetworkNode[] = [
  {
    id: 'NET-001',
    name: 'GITHUB',
    handle: profile.github,
    role: 'SOURCE CONTROL',
    status: 'ONLINE',
    href: profile.githubUrl,
    icon: 'github',
  },
  {
    id: 'NET-002',
    name: 'LINKEDIN',
    handle: profile.linkedin,
    role: 'PROFESSIONAL NETWORK',
    status: 'ONLINE',
    href: profile.linkedinUrl,
    icon: 'linkedin',
  },
  {
    id: 'NET-003',
    name: 'YOSEFNET',
    handle: profile.portfolio,
    role: 'PERSONAL PORTFOLIO',
    status: 'ONLINE',
    href: profile.portfolioUrl,
    icon: 'globe',
  },
  {
    id: 'NET-004',
    name: 'CETSU',
    handle: 'cetsu.ly',
    role: 'STUDENT UNION PLATFORM',
    status: 'ONLINE',
    href: 'https://cetsu.ly',
    icon: 'org',
  },
  {
    id: 'NET-005',
    name: 'ERPNEXT / FRAPPE',
    handle: 'frappeframework.com',
    role: 'PRIMARY PLATFORM',
    status: 'EXTERNAL',
    href: 'https://frappeframework.com',
    icon: 'org',
  },
]
