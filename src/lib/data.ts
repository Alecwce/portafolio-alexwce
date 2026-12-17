export type ProjectCategory = 'systems' | 'demos' | 'mobile';

export interface ProjectItem {
  id: string;
  featured?: boolean;
  category: ProjectCategory;
  name: string;
  year: string;
  status: { es: string; en: string };
  summary: { es: string; en: string };
  metric: { es: string; en: string };
  stack: string[];
  details: { es: string[]; en: string[] };
  liveUrl?: string;
  repoUrl?: string;
}

export interface InfraRow {
  label: string;
  target: string;
  security: string;
}

export interface DisciplineRow {
  domain: { es: string; en: string };
  tools: string;
  standard: { es: string; en: string };
}

export interface ServiceOffering {
  title: { es: string; en: string };
  outcome: { es: string; en: string };
  deliverables: { es: string[]; en: string[] };
}

export const INFRA_ROWS: InfraRow[] = [
  { label: 'ryukamilabs.com', target: 'Caddy Static · VPS Pro', security: 'TLS Full (Strict)' },
  {
    label: 'webos.ryukamilabs.com',
    target: 'Rust Kernel · ~9 MiB RSS',
    security: 'Cloudflare Access',
  },
  {
    label: 'vault.ryukamilabs.com',
    target: 'Obsidian FTS5 · 350+ notas',
    security: 'Cloudflare Access',
  },
  { label: 'dental.ryukamilabs.com', target: 'Aura Dental Pro Demo', security: 'Public HTTPS' },
  {
    label: 'n8n-pro / wa.ryukamilabs.com',
    target: 'n8n + Evolution + pgvector',
    security: 'Zero-Trust / API',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'ryukami-webos',
    featured: true,
    category: 'systems',
    name: 'Ryukami WebOS v7.2',
    year: '2026',
    status: { es: 'Producción privada', en: 'Private production' },
    summary: {
      es: 'Escritorio operativo estilo macOS Tahoe escrito en Rust puro (Axum 0.8 + Tokio + portable-pty) y Svelte 5 para controlar servidor, archivos, PTY tmux y RAG local desde cualquier navegador.',
      en: 'macOS Tahoe-inspired operational desktop in pure Rust (Axum 0.8 + Tokio + portable-pty) and Svelte 5 for terminal PTY control, sandboxed files and local RAG from any browser.',
    },
    metric: {
      es: '~9 MiB RAM RSS · Auditoría ohmyrust 100/100',
      en: '~9 MiB RSS memory · 100/100 ohmyrust audit',
    },
    stack: ['Rust', 'Axum 0.8', 'SQLite FTS5', 'Svelte 5', 'Tailwind 4', 'xterm.js'],
    details: {
      es: [
        'Migración completa de Python/FastAPI a binario Rust estático con pruebas de paridad 16/16.',
        'Terminal PTY interactiva vía WebSocket, telemetría en vivo y sandbox estricto contra Path Traversal.',
        'Protegido en la nube mediante Cloudflare Access (solo correo autorizado) y guardia anti-apagado remoto.',
      ],
      en: [
        'Full migration from Python/FastAPI to a static Rust binary backed by 16/16 parity integration tests.',
        'Interactive WebSocket PTY terminal, live host telemetry and strict path-traversal sandbox.',
        'Protected behind Cloudflare Access Zero-Trust with cloud poweroff guard enabled.',
      ],
    },
    repoUrl: 'https://github.com/Alecwce/ryukami-webos',
  },
  {
    id: 'aura-dental-pro',
    featured: true,
    category: 'demos',
    name: 'Aura Dental Pro',
    year: '2026',
    status: { es: 'Demo pública en vivo', en: 'Live public demo' },
    summary: {
      es: 'Plataforma comercial para clínica odontológica con diseño editorial, reservación rápida de citas, simulador interactivo de presupuesto y preparación para seguimiento automático por WhatsApp.',
      en: 'Commercial dental clinic platform featuring editorial design, fast appointment booking, interactive budget estimator and WhatsApp automation readiness.',
    },
    metric: {
      es: 'Desplegada en https://dental.ryukamilabs.com/',
      en: 'Live at https://dental.ryukamilabs.com/',
    },
    stack: ['SvelteKit / Vite', 'Tailwind CSS', 'n8n Webhook', 'Cloudflare CDN'],
    details: {
      es: [
        'Arquitectura liviana servida en contenedor Docker endurecido detrás de Traefik v3 y TLS Origin CA.',
        'Pensada como plantilla base comercial (Ryukami Dental Suite) adaptable en horas a clínicas locales.',
      ],
      en: [
        'Lightweight container deployed behind Traefik v3 and Cloudflare Origin CA TLS.',
        'Built as the reference commercial template (Ryukami Dental Suite) ready to onboard local clinics quickly.',
      ],
    },
    liveUrl: 'https://dental.ryukamilabs.com/',
    repoUrl: 'https://github.com/Alecwce/automatizacion-whatsapp-odontologia',
  },
  {
    id: 'vault-rag-pokedex',
    category: 'systems',
    name: 'Vault Pokédex & Mente RAG',
    year: '2026',
    status: { es: 'Producción interna', en: 'Internal production' },
    summary: {
      es: 'Motor de conocimiento híbrido en proceso (SQLite FTS5 BM25 + vectores 128-D RRF) que indexa más de 350 notas Obsidian y genera briefs compactos para ahorrar tokens en agentes IA.',
      en: 'In-process hybrid RAG engine (SQLite FTS5 BM25 + 128-D RRF vectors) indexing 350+ Obsidian notes and generating compact context briefs for AI coding agents.',
    },
    metric: {
      es: '<5 MB RAM · Sincronización incremental por mtime',
      en: '<5 MB RAM · Incremental mtime indexing',
    },
    stack: ['SQLite FTS5', 'Rust', 'Caddy', 'Obsidian', 'MCP'],
    details: {
      es: [
        'Expone consultas por CLI, API REST (/api/vault/search) y servidor MCP local (ryukami-vault).',
        'Catálogo visual Scorch publicado estáticamente con búsqueda instantánea sin backend pesado.',
      ],
      en: [
        'Exposes queries over CLI, REST API (/api/vault/search) and a local MCP server (ryukami-vault).',
        'Static visual knowledge catalog served cleanly over Caddy without heavy runtime databases.',
      ],
    },
  },
  {
    id: 'b2b-whatsapp-engine',
    category: 'systems',
    name: 'Motor B2B WhatsApp + n8n Pro',
    year: '2026',
    status: { es: 'Stack activo 24/7', en: '24/7 active stack' },
    summary: {
      es: 'Infraestructura comercial autohospedada con Evolution API, n8n, PostgreSQL 17 (pgvector) y Redis para atención automatizada, recordatorios de citas y captura de leads sin costos por mensaje de terceros.',
      en: 'Self-hosted commercial automation stack combining Evolution API, n8n, PostgreSQL 17 (pgvector) and Redis for 24/7 customer triage and booking workflows.',
    },
    metric: {
      es: 'PostgreSQL 17 pgvector + Redis 7 + Docker aislado',
      en: 'PostgreSQL 17 pgvector + Redis 7 + isolated Docker',
    },
    stack: ['n8n', 'Evolution API', 'PostgreSQL 17', 'Redis', 'Docker'],
    details: {
      es: [
        'Orquestado con Dokploy Pro y túneles privados sobre WireGuard/Tailscale.',
        'Webhooks segregados para operar con clínicas, restaurantes y tiendas sin exponer paneles administrativos.',
      ],
      en: [
        'Managed via Dokploy Pro with Tailscale/WireGuard private admin tunnels.',
        'Segregated public webhook paths keeping admin dashboards locked behind Zero-Trust Access.',
      ],
    },
  },
  {
    id: 'ryukami-tahoe-launcher',
    category: 'mobile',
    name: 'Ryukami Tahoe Launcher',
    year: '2026',
    status: { es: 'Desarrollo activo', en: 'Active development' },
    summary: {
      es: 'Launcher nativo Android (CATEGORY_HOME) en Kotlin y Jetpack Compose con arquitectura Clean/MVI, estética Liquid Glass y compilación CLI optimizada para equipos de recursos ajustados.',
      en: 'Native Android home launcher (CATEGORY_HOME) written in Kotlin and Jetpack Compose with Clean/MVI architecture and CLI-first builds.',
    },
    metric: {
      es: 'Kotlin + Jetpack Compose · Clean Architecture / MVI',
      en: 'Kotlin + Jetpack Compose · Clean Architecture / MVI',
    },
    stack: ['Kotlin', 'Jetpack Compose', 'Clean/MVI', 'Android SDK'],
    details: {
      es: [
        'Sin dependencia de Android Studio para compilar y validar vía ADB inalámbrico.',
        'Interfaz fluida enfocada en claridad tipográfica, accesos rápidos y bajo consumo de memoria.',
      ],
      en: [
        'Compiled cleanly via headless CLI Gradle workflow and deployed wirelessly via ADB.',
        'Focused on responsive gestures, clear hierarchy and minimal background memory overhead.',
      ],
    },
  },
  {
    id: 'ryukami-vertical-suites',
    category: 'demos',
    name: 'Suites Comerciales (Gastro · Nightlife · Desk)',
    year: '2026',
    status: { es: 'Portafolio de soluciones', en: 'Solution suites' },
    summary: {
      es: 'Familia de plantillas y sistemas listos para negocio: carta QR con pedidos WhatsApp/Yape (Ryukami Gastro), vitrina para bares (Brujas Restobar), catálogo e-commerce y Mesa de Ayuda ITIL 4 (Ryukami Desk).',
      en: 'Modular vertical solutions ready for local businesses: QR menu with WhatsApp/Yape orders (Ryukami Gastro), hospitality showcase, retail commerce and an ITIL 4 service desk (Ryukami Desk).',
    },
    metric: {
      es: '4 líneas verticales · Huancayo / Chupaca & LATAM',
      en: '4 vertical lines · Huancayo / Chupaca & LATAM',
    },
    stack: ['Svelte 5', 'TypeScript', 'PostgreSQL', 'Tailwind 4'],
    details: {
      es: [
        'Ryukami Gastro (lena-polleria): carta móvil rápida y envío de pedido directo por WhatsApp.',
        'Ryukami Nightlife (brujas-resto-bar): reservas de mesa, carta nocturna y eventos.',
        'Ryukami Desk (PuntoNet-Desk): tickets TI bajo flujo ITIL 4 preparado para PostgreSQL 17.',
      ],
      en: [
        'Ryukami Gastro (lena-polleria): mobile-first QR menu with structured WhatsApp checkout.',
        'Ryukami Nightlife (brujas-resto-bar): table bookings, menu showcase and event updates.',
        'Ryukami Desk (PuntoNet-Desk): ITIL 4 service desk backed by PostgreSQL 17.',
      ],
    },
    repoUrl: 'https://github.com/Alecwce/PuntoNet-Desk',
  },
];

export const DISCIPLINES: DisciplineRow[] = [
  {
    domain: { es: 'Sistemas & Backend', en: 'Systems & Backend' },
    tools: 'Rust · Axum 0.8 · Tokio · Python FastAPI · SQLite FTS5 · PostgreSQL 17',
    standard: {
      es: 'Binarios livianos (<15 MB RSS), tipado estricto, cero panics y validación OWASP.',
      en: 'Lean binaries (<15 MB RSS), strict type safety, zero panics and OWASP input validation.',
    },
  },
  {
    domain: { es: 'Frontend & Mobile', en: 'Frontend & Mobile' },
    tools: 'Svelte 5 · TypeScript · Tailwind CSS 4 · Vite 8 · Biome · Kotlin Compose',
    standard: {
      es: 'Bundles <150 KB, diseño mobile-first sin overflow, contraste WCAG AA y 0 bloat.',
      en: 'Sub-150 KB bundles, mobile-first layouts, WCAG AA contrast and zero runtime bloat.',
    },
  },
  {
    domain: { es: 'Cloud & Zero-Trust', en: 'Cloud & Zero-Trust' },
    tools: 'Linux · Docker · Traefik v3 · Dokploy · Cloudflare Origin CA · Tailscale',
    standard: {
      es: 'TLS Full (Strict), paneles privados tras Cloudflare Access y puertos administrativos cerrados.',
      en: 'TLS Full (Strict), private admin panels locked behind Cloudflare Access and closed WAN ports.',
    },
  },
  {
    domain: { es: 'IA & Automatización', en: 'AI & Automation' },
    tools: 'n8n · Evolution API · RAG Híbrido BM25+RRF · MCP Servers · Antigravity CLI',
    standard: {
      es: 'Flujos con historial persistente, alertas operativas reales y optimización estricta de tokens.',
      en: 'Persistent workflow automation, real uptime alerts and disciplined token optimization.',
    },
  },
];

export const SERVICES: ServiceOffering[] = [
  {
    title: {
      es: 'Web Comercial + Automatización WhatsApp',
      en: 'Commercial Web + WhatsApp Automation',
    },
    outcome: {
      es: 'Captura clientes en segundos desde Google o redes sociales y atiende citas o pedidos 24/7 por WhatsApp.',
      en: 'Convert visitors cleanly on mobile and automate bookings or orders 24/7 over WhatsApp.',
    },
    deliverables: {
      es: [
        'Landing ultrarrápida bajo tu dominio',
        'Flujo n8n + agenda automática',
        'HTTPS + analítica sin costo mensual oculto',
      ],
      en: [
        'Fast responsive site on your domain',
        'n8n + WhatsApp booking workflow',
        'Strict HTTPS with predictable infrastructure',
      ],
    },
  },
  {
    title: {
      es: 'Sistemas Web & Paneles a Medida',
      en: 'Custom Web Systems & Dashboards',
    },
    outcome: {
      es: 'Dashboards internos, mesas de ayuda ITIL o catálogos diseñados para trabajar rápido incluso en conexiones 4G.',
      en: 'Internal tools, ITIL service desks and catalogs engineered to stay fast even over mobile 4G.',
    },
    deliverables: {
      es: [
        'Backend Rust / FastAPI + PostgreSQL',
        'Control de acceso y roles',
        'Exportación limpia y respaldos automáticos',
      ],
      en: [
        'Rust / FastAPI + PostgreSQL backend',
        'Role-based access & audit trail',
        'Automated backups & clean deployment',
      ],
    },
  },
  {
    title: {
      es: 'Despliegue Self-Hosted & Blindaje Cloud',
      en: 'Self-Hosted Cloud & Zero-Trust Hardening',
    },
    outcome: {
      es: 'Consolida tus aplicaciones en un VPS propio sin pagar SaaS caros, con monitoreo y túneles privados.',
      en: 'Consolidate apps onto your own Linux VPS with Zero-Trust access, strict TLS and 24/7 monitoring.',
    },
    deliverables: {
      es: [
        'Docker + Traefik + Cloudflare Full (Strict)',
        'Red privada WireGuard / Tailscale',
        'Alertas de caída y uso real en vivo',
      ],
      en: [
        'Docker + Traefik + Cloudflare Full (Strict)',
        'WireGuard / Tailscale private mesh',
        'Live uptime probes & Telegram alerts',
      ],
    },
  },
];
