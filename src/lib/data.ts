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
    label: 'nightlife.ryukamilabs.com',
    target: 'NOCTIS Demo · Workers + D1',
    security: 'Public HTTPS',
  },
  {
    label: 'gastro.ryukamilabs.com',
    target: 'Brasas del Valle · Astro 7',
    security: 'Public HTTPS',
  },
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
    name: 'Ryukami WebOS v8.12',
    year: '2026',
    status: { es: 'Producción privada', en: 'Private production' },
    summary: {
      es: 'Escritorio operativo estilo macOS Tahoe escrito en Rust puro (Axum 0.8 + Tokio + portable-pty) y Svelte 5 para controlar servidor, archivos, PTY tmux WebGL y RAG local desde cualquier navegador.',
      en: 'macOS Tahoe-inspired operational desktop in pure Rust (Axum 0.8 + Tokio + portable-pty) and Svelte 5 for WebGL PTY terminal control, sandboxed files and local RAG from any browser.',
    },
    metric: {
      es: '~8.6 MiB RAM RSS · E2E CDP CI + Brotli + OSC 52',
      en: '~8.6 MiB RSS memory · E2E CDP CI + Brotli + OSC 52',
    },
    stack: ['Rust', 'Axum 0.8', 'SQLite FTS5', 'Svelte 5', 'Tailwind 4', 'xterm.js WebGL'],
    details: {
      es: [
        'Motor PTY con coalescing adaptativo, flow control, addon WebGL y sincronización de portapapeles OSC 52.',
        'Hardening OWASP 2026: PBKDF2-HMAC-SHA256 en tiempo constante, rate-limit atómico por IP y escrituras atómicas con mutex.',
        'Protegido en la nube mediante Cloudflare Access y validado en GitHub Actions con tests Rust + Chrome CDP E2E.',
      ],
      en: [
        'PTY engine with adaptive output coalescing, flow control, WebGL addon and write-only OSC 52 clipboard sync.',
        'OWASP 2026 hardening: constant-time PBKDF2-HMAC-SHA256, atomic per-IP rate limiting and mutex-guarded atomic writes.',
        'Protected behind Cloudflare Access and verified in CI with Rust tests plus Chrome CDP E2E smoke checks.',
      ],
    },
    repoUrl: 'https://github.com/Alecwce/ryukami-webos',
  },
  {
    id: 'noctis-nightlife',
    featured: true,
    category: 'demos',
    name: 'NOCTIS Resto Bar & Club',
    year: '2026',
    status: { es: 'Demo pública en vivo', en: 'Live public demo' },
    summary: {
      es: 'Plataforma white-label para bares y discotecas con mapa interactivo de 29 mesas, reservas anti-overbooking con pase QR, carta digital (143 ítems), cabina DJ en vivo y KDS cocina/barra sobre Cloudflare D1.',
      en: 'White-label nightlife platform with 29-table interactive floor plan, anti-overbooking QR pass reservations, 143-item digital menu, live DJ booth and kitchen/bar KDS on Cloudflare D1.',
    },
    metric: {
      es: 'En vivo en https://nightlife.ryukamilabs.com · S/ 0 Edge',
      en: 'Live at https://nightlife.ryukamilabs.com · $0 Edge',
    },
    stack: ['React 19', 'Hono', 'Cloudflare D1', 'Motion', 'Tailwind 4'],
    details: {
      es: [
        'Presets de tema clonables en una línea (noctis-gold, cyber-neon, emerald-lounge) y animaciones GPU 60 FPS.',
        'Modo Mesa inteligente (/m/M01): llamar al mozo, pedir la cuenta, pedir canción al DJ con votos y ruleta de promos.',
      ],
      en: [
        'One-line clonable theme presets (noctis-gold, cyber-neon, emerald-lounge) with 60 FPS GPU-composited motion.',
        'Smart table mode (/m/M01): call waiter, split bill, live DJ song queue with voting and promo wheel.',
      ],
    },
    liveUrl: 'https://nightlife.ryukamilabs.com/',
  },
  {
    id: 'brasas-del-valle-gastro',
    featured: true,
    category: 'demos',
    name: 'Brasas del Valle · Ryukami Gastro',
    year: '2026',
    status: { es: 'Demo pública en vivo', en: 'Live public demo' },
    summary: {
      es: 'Plantilla comercial ultra rápida para pollerías y restaurantes con carta QR móvil, combos visuales, carrito con sugerencias de cremas/bebidas y checkout directo por WhatsApp y Yape sin comisiones.',
      en: 'Blazing-fast commercial template for restaurants and rotisseries featuring mobile QR menu, visual combos, upsell cart drawer and zero-commission WhatsApp/Yape checkout.',
    },
    metric: {
      es: 'En vivo en https://gastro.ryukamilabs.com · 0% comisiones',
      en: 'Live at https://gastro.ryukamilabs.com · 0% fees',
    },
    stack: ['Astro 7.5', 'GSAP', 'Tailwind 4', 'Cloudflare Pages', 'Vitest'],
    details: {
      es: [
        'Configuración white-label centralizada en venue.config.ts con horario real America/Lima y página legal ARCO.',
        'Animaciones híbridas GSAP (0 KB en móvil) y entrega instantánea de imágenes optimizadas en el Edge.',
      ],
      en: [
        'Centralized white-label config in venue.config.ts with live America/Lima schedule and ARCO privacy page.',
        'Hybrid GSAP animations (0 KB on mobile) and instant edge-delivered responsive imagery.',
      ],
    },
    liveUrl: 'https://gastro.ryukamilabs.com/',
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
    name: 'Ryukami Tahoe Launcher v2.1',
    year: '2026',
    status: { es: 'Release v2.1.0', en: 'Release v2.1.0' },
    summary: {
      es: 'Launcher nativo Android (CATEGORY_HOME) en Kotlin 2.4, Jetpack Compose, Haze 2.1 y núcleo Rust ARM64 JNI con integración directa a Ryukami WebOS (LAN/VPS Pro) y captura rápida vía Share Sheet.',
      en: 'Native Android home launcher (CATEGORY_HOME) built with Kotlin 2.4, Jetpack Compose, Haze 2.1 and a Rust ARM64 JNI core with live Ryukami WebOS integration and Share Sheet quick capture.',
    },
    metric: {
      es: 'APK Release ~5.7 MB · 135 tests JVM + Rust en verde',
      en: '~5.7 MB Release APK · 135 green JVM + Rust tests',
    },
    stack: ['Kotlin 2.4', 'Jetpack Compose', 'Haze 2.1', 'Rust JNI', 'Clean/MVI'],
    details: {
      es: [
        'Telemetría real de WebOS /api/health (versión, RAM, latencia) con ruta inteligente LAN → VPS Pro vía Chrome Custom Tabs.',
        'Compilación CLI R8 en 3 etapas sin Android Studio, íconos monocromo Android 14 y bloqueo biométrico.',
      ],
      en: [
        'Live WebOS /api/health telemetry (version, RAM, RTT) with smart LAN → VPS Pro launching via Chrome Custom Tabs.',
        '3-stage CLI R8 release pipeline without Android Studio, Android 14 monochrome icons and biometric app lock.',
      ],
    },
    repoUrl: 'https://github.com/Alecwce/ryukami-tahoe-launcher',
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
