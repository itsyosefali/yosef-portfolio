export type ProjectStatus = 'ACTIVE' | 'ONLINE' | 'ARCHIVED' | 'PRIVATE' | 'COMING_SOON'

export type Project = {
  id: string
  name: string
  status: ProjectStatus
  category: string
  date: string
  tags: string[]
  description: string
  architecture?: string
  href?: string
  github?: string
  featured?: boolean
  image?: string
}

export const projects: Project[] = [
  {
    id: 'PX-001',
    name: 'ERP SAAS PLATFORM',
    status: 'ACTIVE',
    category: 'INFRASTRUCTURE / SAAS',
    date: '05-29-26',
    tags: ['NEXT.JS', 'DOCKER', 'LXD', 'TRAEFIK', 'POSTGRESQL', 'REDIS', 'N8N'],
    description:
      'Multi-tenant ERPNext SaaS infrastructure: automated instance provisioning, container lifecycle management, monitoring, tenant management, and billing automation architecture.',
    architecture:
      'Frontend control plane → API → container orchestration (Docker/LXD) → Traefik ingress → PostgreSQL/MariaDB → Redis → Prometheus/Grafana monitoring → n8n automation.',
    featured: true,
  },
  {
    id: 'PX-002',
    name: 'ACCOUNTING WORKBENCH',
    status: 'ACTIVE',
    category: 'ERPNEXT / ACCOUNTING',
    date: '08-20-26',
    tags: ['FRAPPE', 'ERPNEXT', 'REACT', 'TYPESCRIPT', 'ACCOUNTING'],
    description:
      'Modern accounting UX inside ERPNext. Custom workbench that wraps ERPNext accounting documents and workflows without inventing a parallel ledger engine.',
    architecture: 'React/TypeScript frontend → Frappe API wrappers → ERPNext submit/cancel posting as source of truth.',
    featured: true,
  },
  {
    id: 'PX-003',
    name: 'INDANA BANKING',
    status: 'ACTIVE',
    category: 'BANKING / PAYMENTS',
    date: '08-23-26',
    tags: ['FRAPPE', 'ERPNEXT', 'WISE', 'APS BANK', 'SEPA', 'PAYMENTS'],
    description:
      'ERPNext banking utilities: Wise payment gateway, bank transaction sync, SEPA payouts, and APS Bank CSV statement import into submitted Bank Transactions.',
    architecture: 'Frappe Payment Gateway contract → Wise OAuth / Transfer API + APS CSV importer → ERPNext Bank Transaction / Payment Entry flows.',
    featured: true,
  },
  {
    id: 'PX-004',
    name: 'VMBS / MAFA',
    status: 'ACTIVE',
    category: 'ACCESS CONTROL / ERP',
    date: '07-29-26',
    tags: ['FRAPPE', 'ERPNEXT', 'HIKVISION', 'ACCESS PASS', 'PYTHON'],
    description:
      'Visitor and access management for MAFA. Access passes, print formats, and Hikvision device integration for controlled site entry workflows.',
    architecture: 'Frappe DocTypes + print formats → Hikvision client API → access pass lifecycle on ERPNext.',
  },
  {
    id: 'PX-005',
    name: 'CHEESE PLATFORM',
    status: 'ACTIVE',
    category: 'RESERVATIONS / SAAS',
    date: '06-24-26',
    tags: ['FRAPPE', 'ERPNEXT', 'REACT', 'WHATSAPP', 'TELEGRAM', 'REST API'],
    description:
      'Multi-company reservation and route-booking platform. Establishment operators, route admins, and WhatsApp/Telegram bots over a REST API and React SPA.',
    architecture: 'Frappe/ERPNext backend → Bot REST API → React SPA + WhatsApp/Telegram conversational channels.',
  },
  {
    id: 'PX-006',
    name: 'WASL WHATSAPP ERPNEXT',
    status: 'ACTIVE',
    category: 'INTEGRATION',
    date: '07-13-26',
    tags: ['FRAPPE', 'ERPNEXT', 'WHATSAPP', 'WASL API', 'NOTIFICATIONS'],
    description:
      'WhatsApp integration for ERPNext via Wasl API. Device pairing, subscription limits, document notifications, print attachments, and message audit logs.',
    architecture: 'Wasl WhatsApp Settings/Devices → notification rules on DocType events → Wasl API send + retry/idempotency logs.',
  },
  {
    id: 'PX-007',
    name: 'XRETAILPOS',
    status: 'ACTIVE',
    category: 'POS / RETAIL',
    date: '05-20-26',
    tags: ['PYTHON', 'FRAPPE', 'ERPNEXT', 'POS'],
    description:
      'Custom POS solution built around ERPNext/POSAwesome. Offline functionality, retail workflows, barcode, inventory integration, and custom business logic.',
    architecture: 'ERPNext POS client with offline sync, barcode scanners, and inventory-backed retail workflows.',
  },
  {
    id: 'PX-008',
    name: 'NMG POS (IBS POS)',
    status: 'ACTIVE',
    category: 'POS / RETAIL',
    date: '04-18-26',
    tags: ['FRAPPE', 'ERPNEXT', 'POS', 'TAILWIND'],
    description: 'NMG point-of-sale system built as an ERPNext POS app with custom retail workflows and UI.',
  },
  {
    id: 'PX-009',
    name: 'META GATEWAY API',
    status: 'ACTIVE',
    category: 'MESSAGING INFRASTRUCTURE',
    date: '06-01-26',
    tags: ['GO', 'NATS', 'WEBSOCKET', 'WHATSAPP', 'TELEGRAM', 'META'],
    description:
      'Developer-first customer communication infrastructure for Facebook, Instagram, WhatsApp, and Telegram. Event store, JetStream bus, webhooks, and live WebSocket streaming.',
    architecture: 'Channel webhooks → providers → event store → JetStream → projector + workers + WebSocket clients.',
  },
  {
    id: 'PX-010',
    name: 'CET EMAIL SYSTEM',
    status: 'ONLINE',
    category: 'WEB APPLICATION',
    date: '05-10-26',
    tags: ['LARAVEL', 'VUE', 'MYSQL', 'REST API'],
    description: 'Web-based student email management platform developed for the College of Electronic Technology.',
    href: 'https://email.cetsu.ly',
    featured: true,
  },
  {
    id: 'PX-011',
    name: 'CET ELECTRONIC LIBRARY',
    status: 'ONLINE',
    category: 'WEB APPLICATION',
    date: '04-22-26',
    tags: ['VUE.JS', 'LARAVEL', 'MYSQL'],
    description:
      'Digital library platform for CET students. Book inventory, lending, search, barcode scanning, and overdue notifications.',
    href: 'https://library.cetsu.ly',
  },
  {
    id: 'PX-012',
    name: 'CETSU.LY',
    status: 'ONLINE',
    category: 'WEB APPLICATION',
    date: '04-01-26',
    tags: ['LARAVEL', 'VUE.JS', 'DIGITAL SERVICES'],
    description:
      'CET Student Union platform. Web infrastructure and digital services including student resources and event registration.',
    href: 'https://cetsu.ly',
  },
  {
    id: 'PX-013',
    name: 'CET EVENTS',
    status: 'ONLINE',
    category: 'WEB APPLICATION',
    date: '03-15-26',
    tags: ['LARAVEL', 'VUE.JS', 'LIVEWIRE'],
    description:
      'Event management portal for workshops, seminars, and student activities. Registration, ticketing, and real-time updates.',
    href: 'https://events.cetsu.ly',
  },
  {
    id: 'PX-014',
    name: 'CET PROJECTS',
    status: 'ONLINE',
    category: 'ACADEMIC',
    date: '03-01-26',
    tags: ['LARAVEL', 'VUE.JS', 'REST API'],
    description:
      'Platform for managing student graduation projects. Proposal submission, supervisor assignment, progress tracking, uploads, feedback, and grading.',
    href: 'https://project.cetsu.ly',
  },
  {
    id: 'PX-015',
    name: 'PURRFECT MATCH',
    status: 'ACTIVE',
    category: 'MARKETPLACE',
    date: '08-01-26',
    tags: ['LARAVEL', 'FILAMENT', 'NEXT.JS', 'POSTGRESQL', 'REDIS'],
    description:
      'Cat adoption marketplace. Laravel API + Filament admin with a Next.js frontend for listings, adoption flows, and realtime features.',
    architecture: 'Laravel 13 + Sanctum + Reverb → Filament admin → Next.js 16 storefront.',
    github: 'https://github.com/itsyosefali/purrfect-match',
  },
  {
    id: 'PX-016',
    name: 'PADEL HOUSE BOOKING',
    status: 'ACTIVE',
    category: 'WEB APPLICATION',
    date: '04-05-26',
    tags: ['REACT', 'TYPESCRIPT', 'VITE', 'SHADCN'],
    description:
      'Court booking web app for padel facilities. Availability, sessions, and booking UI built as a Vite/React TypeScript front end.',
    github: 'https://github.com/itsyosefali/padel_house',
  },
  {
    id: 'PX-017',
    name: 'CASE CENTRAL',
    status: 'ACTIVE',
    category: 'LEGAL / ERP',
    date: '04-22-26',
    tags: ['FRAPPE', 'ERPNEXT', 'LEGAL', 'CASE MANAGEMENT'],
    description: 'Legal practice management on Frappe/ERPNext — cases, matters, and law-firm operational workflows.',
  },
  {
    id: 'PX-018',
    name: 'EASYAI CHEQUE',
    status: 'ACTIVE',
    category: 'FINANCE / ERP',
    date: '07-11-26',
    tags: ['FRAPPE', 'ERPNEXT', 'CHEQUE', 'FINANCE'],
    description:
      'Cheque management module for ERPNext focused on post-dated cheque tracking, with architecture ready for payment schedule extensions.',
  },
  {
    id: 'PX-019',
    name: 'WORK ORDER ESTIMATIONS',
    status: 'ACTIVE',
    category: 'MANUFACTURING / ERP',
    date: '06-15-26',
    tags: ['FRAPPE', 'ERPNEXT', 'MANUFACTURING', 'QUOTATION'],
    description:
      'Paper production work-order estimations for ERPNext: automatic calculations, quotation integration, production workflow, and stock management.',
    github: 'https://github.com/itsyosefali/work_order_estimations',
  },
  {
    id: 'PX-020',
    name: 'GAS DRIVER PORTAL',
    status: 'ACTIVE',
    category: 'LOGISTICS / ERP',
    date: '03-16-26',
    tags: ['FRAPPE', 'ERPNEXT', 'REACT', 'LOGISTICS'],
    description: 'Portal for gas and driver operations — logistics information, driver records, and operational workflows on ERPNext.',
  },
  {
    id: 'PX-021',
    name: 'DEWATERING SYSTEM',
    status: 'ACTIVE',
    category: 'OPERATIONS / ERP',
    date: '01-23-26',
    tags: ['FRAPPE', 'ERPNEXT', 'API', 'OPERATIONS'],
    description: 'Dewatering management system with ERPNext backend API and operational UI for field/operations workflows.',
  },
  {
    id: 'PX-022',
    name: 'CAR MAINTENANCE',
    status: 'ACTIVE',
    category: 'AUTOMOTIVE / ERP',
    date: '05-20-26',
    tags: ['FRAPPE', 'ERPNEXT', 'FLEET', 'MAINTENANCE'],
    description: 'ERPNext car maintenance module for vehicle service jobs, scheduling, and workshop operations.',
  },
  {
    id: 'PX-023',
    name: 'GARAGEPLUS API',
    status: 'ACTIVE',
    category: 'API / AUTOMOTIVE',
    date: '03-13-26',
    tags: ['FRAPPE', 'REST API', 'GARAGE', 'JOB CARDS'],
    description:
      'REST API for garage management: customers, vehicles, employees, job cards, and insurance tracking for external clients.',
  },
  {
    id: 'PX-024',
    name: 'SAAS PACKAGE MANAGEMENT',
    status: 'ACTIVE',
    category: 'INFRASTRUCTURE / SAAS',
    date: '03-04-26',
    tags: ['FRAPPE', 'SAAS', 'BILLING', 'TENANTS'],
    description: 'SaaS package and tenant lifecycle management for multi-tenant ERP hosting and packaging.',
    github: 'https://github.com/itsyosefali/saas_package_management',
  },
  {
    id: 'PX-025',
    name: 'SAAS BACKEND',
    status: 'ACTIVE',
    category: 'INFRASTRUCTURE / SAAS',
    date: '02-09-26',
    tags: ['FRAPPE', 'ERPNEXT', 'INFRASTRUCTURE', 'SAAS'],
    description: 'Backend and infrastructure layer for SaaS site provisioning and operational control of hosted ERP instances.',
  },
  {
    id: 'PX-026',
    name: 'OFF PANEL',
    status: 'ACTIVE',
    category: 'SAAS OPS',
    date: '04-06-26',
    tags: ['FRAPPE', 'SAAS', 'BILLING', 'ACCESS CONTROL'],
    description: 'Operational panel to suspend or restrict companies that fall behind on payment — SaaS enforcement tooling.',
  },
  {
    id: 'PX-027',
    name: 'CHAMPIONS HUB INTEG',
    status: 'ACTIVE',
    category: 'INTEGRATION',
    date: '08-25-26',
    tags: ['FRAPPE', 'ERPNEXT', 'ENROLLMENT', 'SYNC'],
    description: 'Champions Hub enrollment sync integration for ERPNext — keeps enrollment data aligned between systems.',
    github: 'https://github.com/itsyosefali/champions_hub_integ',
  },
  {
    id: 'PX-028',
    name: 'ZOHO INTEGRATION',
    status: 'ACTIVE',
    category: 'INTEGRATION',
    date: '02-07-26',
    tags: ['FRAPPE', 'ERPNEXT', 'ZOHO', 'API'],
    description: 'ERPNext ↔ Zoho integration for syncing business data and automating cross-platform workflows.',
    github: 'https://github.com/itsyosefali/zoho_integration',
  },
  {
    id: 'PX-029',
    name: 'EASYORDERS INTEGRATION',
    status: 'ACTIVE',
    category: 'INTEGRATION',
    date: '02-25-26',
    tags: ['FRAPPE', 'ERPNEXT', 'ECOMMERCE', 'API'],
    description: 'ERPNext integration with EasyOrders for order sync and ecommerce operations.',
  },
  {
    id: 'PX-030',
    name: 'ERP SIMPLIFIED',
    status: 'ACTIVE',
    category: 'ERPNEXT UX',
    date: '06-15-26',
    tags: ['FRAPPE', 'ERPNEXT', 'UX', 'REPORTS'],
    description:
      'ERPNext customization that hides tax UI, strips Arabic tax wording, and removes global report total rows for simplified deployments.',
  },
  {
    id: 'PX-031',
    name: 'CURRENCY EXCHANGE PLATFORM',
    status: 'PRIVATE',
    category: 'FINTECH',
    date: '05-01-25',
    tags: ['LARAVEL', 'API', 'FINANCE', 'EXCHANGE'],
    description:
      'Currency exchange / money-transfer platform work (Astro and related APIs) for transaction management and financial operations.',
  },
  {
    id: 'PX-032',
    name: 'LIBYAN CURRENCY AI',
    status: 'ACTIVE',
    category: 'AI / COMPUTER VISION',
    date: '03-01-25',
    tags: ['PYTHON', 'TENSORFLOW', 'FLASK', 'OPENCV', 'DOCKER'],
    description:
      'Computer-vision classifier for Libyan dinar banknotes. Flask API + TensorFlow model with image preprocessing and class prediction.',
    architecture: 'OpenCV/PIL preprocessing → TensorFlow Keras model → Flask inference API.',
  },
  {
    id: 'PX-033',
    name: 'GLORY GYM MANAGEMENT',
    status: 'PRIVATE',
    category: 'DESKTOP / BUSINESS',
    date: '02-01-25',
    tags: ['C#', 'WINFORMS', 'SQL SERVER'],
    description: 'Gym management desktop system — members, diet plans, dashboards, and operational forms for facility staff.',
  },
  {
    id: 'PX-034',
    name: 'JAD CAR',
    status: 'ACTIVE',
    category: 'WEB APPLICATION',
    date: '04-01-26',
    tags: ['LARAVEL', 'PHP', 'MYSQL'],
    description: 'Automotive / car-related Laravel web application for listings and vehicle service workflows.',
    github: 'https://github.com/itsyosefali/jad_car',
  },
  {
    id: 'PX-035',
    name: 'YY COLLECTION',
    status: 'ACTIVE',
    category: 'ECOMMERCE',
    date: '05-01-26',
    tags: ['LARAVEL', 'BLADE', 'ECOMMERCE'],
    description: 'Ecommerce / collection storefront built with Laravel Blade.',
    github: 'https://github.com/itsyosefali/yy_collection',
  },
  {
    id: 'PX-036',
    name: 'FREELANCE PLATFORM',
    status: 'ACTIVE',
    category: 'WEB APPLICATION',
    date: '01-15-26',
    tags: ['VUE', 'LARAVEL', 'MARKETPLACE'],
    description: 'Freelance marketplace platform for jobs, proposals, and client–freelancer workflows.',
    github: 'https://github.com/itsyosefali/freelance-platform',
  },
  {
    id: 'PX-037',
    name: 'MANUFACTURING ERP AUTOMATION',
    status: 'PRIVATE',
    category: 'AUTOMATION',
    date: '02-18-26',
    tags: ['PYTHON', 'FRAPPE', 'ERPNEXT', 'MARIADB', 'N8N'],
    description:
      'Custom ERPNext workflows for manufacturing and business operations, including automation over REST APIs, Redis, and n8n.',
  },
  {
    id: 'PX-038',
    name: 'WHATSAPP ERP INTEGRATION',
    status: 'PRIVATE',
    category: 'INTEGRATION',
    date: '02-01-26',
    tags: ['ERPNEXT', 'WHATSAPP', 'N8N', 'REST APIS'],
    description:
      'ERPNext integrations for automated WhatsApp notifications: document-based messaging, ERP event triggers, and workflow automation.',
  },
  {
    id: 'PX-039',
    name: 'FRAPPE_PORTAL',
    status: 'ACTIVE',
    category: 'OPEN SOURCE',
    date: '01-20-26',
    tags: ['FRAPPE', 'ERPNEXT', 'PORTAL KIT'],
    description:
      'Custom portal kit for Frappe/ERPNext. User dashboards, custom authentication, and modular widgets for rapid portal development.',
    github: 'https://github.com/itsyosefali/frappe_portal',
  },
  {
    id: 'PX-040',
    name: 'FRAPPE CLI SCAFFOLDING',
    status: 'ACTIVE',
    category: 'DEVELOPER TOOLS',
    date: '12-10-25',
    tags: ['PYTHON', 'FRAPPE', 'CLI'],
    description: 'CLI scaffolding tool for accelerating Frappe app/boilerplate generation.',
    github: 'https://github.com/itsyosefali/frappe_cli_scaffolding_tool',
  },
  {
    id: 'PX-041',
    name: 'NOTIFY BOT',
    status: 'ACTIVE',
    category: 'AUTOMATION',
    date: '11-15-25',
    tags: ['PYTHON', 'BOT', 'NOTIFICATIONS'],
    description: 'Notification bot for operational alerts and automated messaging workflows.',
    github: 'https://github.com/itsyosefali/notify_bot',
  },
  {
    id: 'PX-042',
    name: 'PC2 SCOREBOARD',
    status: 'ACTIVE',
    category: 'OPEN SOURCE',
    date: '01-10-26',
    tags: ['PYTHON', 'FLASK', 'WEBSOCKET'],
    description: 'Real-time scoreboard for programming contests. Live updates, team rankings, and problem statistics.',
    github: 'https://github.com/itsyosefali/pc2-scoreboard',
  },
  {
    id: 'PX-043',
    name: 'PARKING SYSTEM',
    status: 'ACTIVE',
    category: 'IOT',
    date: '12-15-25',
    tags: ['PYTHON', 'WEBSOCKET', 'RASPBERRY PI'],
    description:
      'IoT parking management with Raspberry Pi. Real-time slot monitoring via WebSocket and a web dashboard for admins.',
    github: 'https://github.com/itsyosefali/parking_system',
  },
  {
    id: 'PX-044',
    name: 'LARAVEL_12_KIT',
    status: 'ACTIVE',
    category: 'OPEN SOURCE',
    date: '12-01-25',
    tags: ['LARAVEL', 'STARTER KIT', 'CI/CD'],
    description:
      'Laravel starter kit with authentication, roles, REST API scaffolding, and CI/CD. Foundation for multiple production projects.',
    github: 'https://github.com/itsyosefali/laravel_12_kit',
  },
  {
    id: 'PX-045',
    name: 'GSX_API',
    status: 'PRIVATE',
    category: 'ENTERPRISE',
    date: '11-20-25',
    tags: ['ERPNEXT', 'FRAPPE', 'APPLE GSX'],
    description:
      'ERPNext app for Apple GSX API integration. Warranty checks, device lookups, and service management inside ERPNext.',
  },
  {
    id: 'PX-046',
    name: 'FRAPPE_UPDATE_BOT',
    status: 'ACTIVE',
    category: 'AUTOMATION',
    date: '11-01-25',
    tags: ['FRAPPE', 'TELEGRAM', 'AUTOMATION'],
    description:
      'Telegram bot to automate update, migrate, and maintenance tasks for Frappe sites. Multi-site management and remote commands.',
    github: 'https://github.com/itsyosefali/frappe_update_bot',
  },
  {
    id: 'PX-047',
    name: 'ITEMPLUS',
    status: 'ACTIVE',
    category: 'ERPNEXT',
    date: '10-15-25',
    tags: ['PYTHON', 'FRAPPE', 'ERPNEXT'],
    description: 'ERPNext/Frappe utility app for enhanced item management workflows.',
    github: 'https://github.com/itsyosefali/itemplus',
  },
  {
    id: 'PX-048',
    name: 'MARKA ACCOUNT INTEGRATION',
    status: 'ACTIVE',
    category: 'INTEGRATION',
    date: '09-20-25',
    tags: ['PYTHON', 'FRAPPE', 'ACCOUNTING', 'API'],
    description: 'Account/integration bridge between Marka systems and Frappe/ERPNext accounting flows.',
    github: 'https://github.com/itsyosefali/marka_account_integration',
  },
  {
    id: 'PX-049',
    name: 'WASL FB GATEWAY',
    status: 'ACTIVE',
    category: 'MESSAGING',
    date: '07-01-26',
    tags: ['GO', 'FACEBOOK', 'MESSAGING', 'API'],
    description: 'Go-based messaging gateway component related to Wasl / Facebook channel communication.',
    github: 'https://github.com/itsyosefali/wasl_fb',
  },
  {
    id: 'PX-050',
    name: 'BOOKS SLAYER',
    status: 'ACTIVE',
    category: 'MOBILE',
    date: '08-01-25',
    tags: ['DART', 'FLUTTER', 'MOBILE'],
    description: 'Flutter mobile app related to books / reading workflows.',
    github: 'https://github.com/itsyosefali/books_slayer',
  },
  {
    id: 'PX-051',
    name: 'AIRPLANE MODE',
    status: 'ARCHIVED',
    category: 'LEARNING / FRAPPE',
    date: '07-09-26',
    tags: ['FRAPPE', 'ERPNEXT', 'CERTIFICATION'],
    description: 'Frappe Framework v15 certification assignment app (Airplane Mode) demonstrating DocTypes, workflows, and desk patterns.',
  },
  {
    id: 'PX-052',
    name: 'TALQEEN',
    status: 'COMING_SOON',
    category: 'MOBILE',
    date: '10-01-25',
    tags: ['FLUTTER', 'MOBILE', 'REALTIME'],
    description:
      'Upcoming mobile app for collaborative learning and flashcard-based study. Real-time quizzes, spaced repetition, and peer-to-peer sharing.',
  },
  {
    id: 'PX-053',
    name: 'YOSEFNET PORTFOLIO',
    status: 'ONLINE',
    category: 'PORTFOLIO',
    date: '08-29-26',
    tags: ['REACT', 'VITE', 'TYPESCRIPT', 'CRT UI'],
    description:
      'This site — monochrome NETLINK-style developer information network portfolio with terminal, diagnostics, and project database.',
    href: 'https://yosefali.netlify.app/',
  },
]

export const featuredProjects = projects.filter((p) => p.featured)

export function getProject(id: string): Project | undefined {
  const needle = id.toLowerCase()
  return projects.find(
    (p) =>
      p.id.toLowerCase() === needle ||
      p.name.toLowerCase() === needle ||
      p.name.toLowerCase().includes(needle),
  )
}

export function getPublicProjectCount(): number {
  return projects.filter((p) => p.status !== 'PRIVATE' && p.status !== 'COMING_SOON').length
}
