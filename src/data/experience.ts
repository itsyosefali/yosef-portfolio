export type ExperienceRecord = {
  id: string
  organization: string
  location?: string
  position: string
  domain: string
  status: 'CURRENT' | 'COMPLETED'
  dates: string
  responsibilities: string[]
  selectedWork?: string[]
}

export const experience: ExperienceRecord[] = [
  {
    id: 'REC-001',
    organization: 'EBKAR — TECHNOLOGY & MANAGEMENT SOLUTIONS',
    location: 'LIBYA',
    position: 'HEAD OF INFRASTRUCTURE / ERPNEXT DEVELOPER',
    domain: 'SOFTWARE / CLOUD / ERP',
    status: 'CURRENT',
    dates: 'NOV 2022 – PRESENT',
    responsibilities: [
      'Infrastructure architecture and deployment for ERPNext-based systems',
      'Production Linux infrastructure design and maintenance',
      'Containerized ERP environments using Docker and LXD/LXC',
      'Automation workflows using n8n and backend integrations',
      'SaaS infrastructure for multi-tenant ERP deployments',
      'Custom ERPNext/Frappe applications, reports, print formats, and workflows',
      'MariaDB/MySQL optimization and production troubleshooting',
      'Redis, Nginx, Supervisor, Traefik, Docker, and SSL management',
      'Monitoring with Prometheus, Grafana, node-exporter, and Alertmanager',
      'Automated provisioning and lifecycle management of ERP instances',
    ],
    selectedWork: [
      'ERPNext SaaS hosting architecture',
      'Multi-tenant ERP infrastructure',
      'POS systems and offline POS functionality',
      'Custom ERPNext applications',
      'Manufacturing workflows',
      'Payment and WhatsApp integrations',
      'Reporting and business intelligence systems',
    ],
  },
  {
    id: 'REC-002',
    organization: 'SMART SOLUTIONS COMPANY',
    location: 'SAUDI ARABIA',
    position: 'ERPNEXT DEVELOPER / TECHNICAL SUPPORT',
    domain: 'ERP / ACCOUNTING / OPERATIONS',
    status: 'COMPLETED',
    dates: '2025',
    responsibilities: [
      'ERPNext/Frappe customizations for accounting, inventory, and operations',
      'Custom reports, server scripts, and client scripts',
      'Workflow and form customization',
      'Production troubleshooting and SQL/database analysis',
      'ERPNext environment deployment and maintenance',
      'Technical support with customers and technical teams',
    ],
  },
  {
    id: 'REC-003',
    organization: 'CNIT',
    location: 'UNITED ARAB EMIRATES',
    position: 'SENIOR ERPNEXT DEVELOPER',
    domain: 'FINANCIAL SYSTEMS / ERP',
    status: 'COMPLETED',
    dates: '2025',
    responsibilities: [
      'Complex financial reports including Fixed Assets vs GL reconciliation',
      'Accounting dimension conflict resolution and aggregation fixes',
      'ERPNext integration with external systems via REST APIs',
    ],
  },
  {
    id: 'REC-004',
    organization: 'EASYAI',
    location: 'QATAR',
    position: 'ERPNEXT DEVELOPER',
    domain: 'BUSINESS OPERATIONS / ERP',
    status: 'COMPLETED',
    dates: '2025',
    responsibilities: [
      'ERPNext module customization for internal business operations',
      'Bilingual English / Arabic print formats',
      'Workflows, validations, and permissions',
    ],
  },
  {
    id: 'REC-005',
    organization: 'SAS TECHNOLOGIES',
    location: 'KUWAIT',
    position: 'LEAD ERPNEXT DEVELOPER',
    domain: 'POS / INVENTORY / ERP',
    status: 'COMPLETED',
    dates: '2025',
    responsibilities: [
      'ERPNext POS, inventory, and warehouse workflows',
      'Multi-company and permission-related issue resolution',
      'Custom reports, workflows, and business-specific ERP functionality',
      'External system integrations and production troubleshooting',
    ],
  },
  {
    id: 'REC-006',
    organization: 'FREELANCE',
    location: 'LIBYA / REMOTE',
    position: 'LARAVEL · VUE.JS · FULL-STACK DEVELOPER',
    domain: 'WEB APPLICATIONS / BUSINESS SYSTEMS',
    status: 'CURRENT',
    dates: 'MAY 2020 – PRESENT',
    responsibilities: [
      'Full-stack web application design and development',
      'REST APIs and third-party integrations',
      'Laravel backends and Vue.js frontends',
      'Relational database design',
      'Authentication and authorization systems',
      'Linux and cloud server deployments',
      'Production application maintenance and optimization',
    ],
  },
]

export function getExperience(id: string): ExperienceRecord | undefined {
  return experience.find((e) => e.id.toLowerCase() === id.toLowerCase())
}
