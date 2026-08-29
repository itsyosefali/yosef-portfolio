export const profile = {
  firstName: 'YOUSEF',
  lastName: 'ALI',
  displayName: 'Yousef Ali',
  userId: 'YOSEF_ALI',
  handle: 'YOSEF_ALI',
  titles: ['SYSTEMS ARCHITECT', 'FULL-STACK DEVELOPER'],
  role: 'Systems Architect · Full-Stack Developer · Infrastructure Engineer',
  occupation: 'Systems Architect',
  domain: 'SOFTWARE / INFRASTRUCTURE',
  focus: 'ERP · SAAS · DEVOPS',
  specialization: 'DEVOPS • SAAS • AUTOMATION • ERP SYSTEMS',
  tagline: 'Code. Build. Deploy. Repeat.',
  location: 'Tripoli, Libya',
  locationShort: 'TRIPOLI, LIBYA',
  email: 'joeyxjoey123@gmail.com',
  github: 'github.com/itsyosefali',
  githubUrl: 'https://github.com/itsyosefali',
  githubUser: 'itsyosefali',
  linkedin: 'Yousef Ali',
  linkedinUrl: 'https://www.linkedin.com/in/yosef-ali-97b184216/',
  portfolio: 'yosefali.netlify.app',
  portfolioUrl: 'https://yosefali.netlify.app/',
  memberSince: '07-02-2020',
  established: '2020',
  status: 'ONLINE' as const,
  summary:
    'Full-Stack Developer and Systems Architect with experience designing, developing, deploying, and maintaining business-critical software systems and infrastructure.',
  profileParagraphs: [
    'Full-Stack Developer and Systems Architect with experience designing, developing, deploying, and maintaining business-critical software systems and infrastructure.',
    'Specialized in ERPNext/Frappe, Python, Laravel, Vue.js, JavaScript, Docker, Linux, databases, APIs, and cloud infrastructure, with hands-on experience building custom business applications, SaaS platforms, POS systems, automation workflows, and multi-tenant infrastructure.',
    'Currently working across both software engineering and infrastructure architecture, with a strong focus on scalable deployments, containerization, automation, system reliability, and developer tooling.',
  ],
  portrait: '/portrait.png',
  systemName: 'YOSEFNET',
  networkName: 'NETLINK',
  version: '2.6.08',
}

export const specializations = [
  'Full-Stack Web Development',
  'Systems Architecture',
  'Infrastructure & DevOps',
  'SaaS Architecture',
  'ERPNext / Frappe Development',
  'Backend Development',
  'API Development & Integration',
  'Database Architecture',
  'Linux Server Administration',
  'Docker & Containerization',
  'Automation & Workflow Engineering',
  'POS & Retail Systems',
  'Multi-Tenant Architecture',
]

export const languages = [
  { name: 'Arabic', level: 'Native' },
  { name: 'English', level: 'Professional' },
]

export const education = {
  school: 'College of Electronic Technology',
  location: 'Tripoli, Libya',
  field: 'Computer / Electronic Technology',
  topics: [
    'Data Structures',
    'Algorithms',
    'Computer Architecture',
    'Data Analysis',
    'Networking',
    'Java',
    'Programming',
    'Systems & Infrastructure',
  ],
}

export const leadership = {
  org: 'College of Electronic Technology Student Union',
  role: 'Vice President / Student Leadership',
  summary:
    'Participated in student technology initiatives, digital services, and activities supporting students at the College of Electronic Technology. Contributed to the development and operation of digital platforms serving the student community.',
}

export function getYearsActive(): number {
  return new Date().getFullYear() - Number(profile.established)
}
