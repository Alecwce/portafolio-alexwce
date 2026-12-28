import {
  FlaskConical,
  Headset,
  Martini,
  MessagesSquare,
  ShieldCheck,
  Stethoscope,
  Utensils,
} from '@lucide/svelte';
import { type Localized, l } from './i18n.svelte';
import { SITE_CONFIG as site } from './siteConfig';

export const navigation = [
  ['soluciones', 'solutions'],
  ['proyectos', 'demos'],
  ['laboratorio', 'lab'],
  ['roadmap', 'roadmap'],
  ['cotizador', 'quote'],
] as const;

export const services = [
  {
    id: 'gastro',
    icon: Utensils,
    sector: 'restaurant',
    title: l('Restaurantes & Pollerías', 'Restaurants & rotisseries'),
    body: l(
      'Gastro conecta tu carta QR con pedidos por WhatsApp y pagos por Yape.',
      'Gastro connects QR menus with WhatsApp orders and Yape payments.',
    ),
  },
  {
    id: 'nightlife',
    icon: Martini,
    sector: 'bar',
    title: l('Bares & Clubes', 'Bars & clubs'),
    body: l(
      'Con Nightlife, tu equipo gestiona las reservas y ve qué mesas quedan libres.',
      'Nightlife lets your team manage bookings and see which tables are free.',
    ),
  },
  {
    id: 'dental',
    icon: Stethoscope,
    sector: 'clinic',
    title: l('Consultorios & Clínicas', 'Practices & clinics'),
    body: l(
      'Dental organiza las citas según la duración de cada tratamiento.',
      'Dental schedules appointments around the length of each treatment.',
    ),
  },
  {
    id: 'desk',
    icon: Headset,
    sector: 'tech',
    title: l('Mesa de Ayuda TI', 'IT service desk'),
    body: l(
      'Ryukami Desk centraliza tickets, responsables y seguimiento con ITIL 4.',
      'Ryukami Desk tracks tickets, ownership and progress with ITIL 4.',
    ),
  },
  {
    id: 'web',
    icon: MessagesSquare,
    sector: 'store',
    title: l('Webs comerciales & automatización', 'Business websites & automation'),
    body: l(
      'Conecta tu catálogo con WhatsApp y automatiza el seguimiento con n8n.',
      'Connect your catalog to WhatsApp and automate follow-ups with n8n.',
    ),
  },
  {
    id: 'infra',
    icon: ShieldCheck,
    sector: 'tech',
    title: l('Infraestructura Self-Hosted & Zero-Trust', 'Self-hosted infrastructure & Zero Trust'),
    body: l(
      'Aloja tus aplicaciones con acceso privado, copias de seguridad y monitoreo.',
      'Run your apps with private access, backups and monitoring.',
    ),
  },
] as const;
export type ServiceId = (typeof services)[number]['id'];
export const expansion = [
  l(
    'Apps móviles & desktop · Kotlin, Flutter, Tauri',
    'Mobile & desktop apps · Kotlin, Flutter, Tauri',
  ),
  l('CRM & ERP modular', 'CRM & modular ERP'),
  l('Diseño UI & marketing por proyecto', 'UI design & project marketing'),
  l('DevOps & seguridad defensiva', 'DevOps & defensive security'),
];
const url = (prefix: 'gastro' | 'nightlife' | 'dental') => `https://${prefix}.${site.domain}/`;
const repo = (name: string) => `${site.githubUrl}/${name}`;
export const academy = {
  course: 'Mise Curso (Ryukami Academy)',
  url: 'https://mise-curso.pages.dev/',
  next: 'Blood desde Cero ES',
  bloodUrl: 'https://ryukami-blood-es.pages.dev/',
  bloodRepo: 'https://github.com/Alecwce/ryukami-blood-es',
};
export const slides = [
  { id: 'gastro', title: l('Gastro'), icon: Utensils, liveUrl: url('gastro') },
  { id: 'nightlife', title: l('Nightlife'), icon: Martini, liveUrl: url('nightlife') },
  { id: 'dental', title: l('Dental'), icon: Stethoscope, liveUrl: url('dental') },
  { id: 'lab', title: l('Laboratorio', 'Lab'), icon: FlaskConical, liveUrl: null },
] as const;
export const dishes = [
  { name: l('1/4 de pollo a la brasa', 'Quarter roast chicken'), price: 22, img: 'pollo' },
  { name: l('Chicha morada · 1 L', 'Chicha morada · 1 L'), price: 10, img: 'chicha' },
];
export const tableStates = ['free', 'reserved', 'taken'] as const;
export const tables = [
  'free',
  'reserved',
  'free',
  'taken',
  'free',
  'taken',
  'reserved',
  'free',
] as const satisfies readonly (typeof tableStates)[number][];
export const filters = ['all', 'live', 'systems', 'open'] as const;
export type Filter = (typeof filters)[number];
type Access =
  | { status: 'demo' | 'client'; liveUrl: string; repoUrl?: string }
  | { status: 'private'; liveUrl?: never; repoUrl?: never }
  | { status: 'open'; repoUrl: string; liveUrl?: string };
export type Project = Access & {
  name: string;
  summary: Localized;
  stack: string[];
  brief: Localized;
  featured?: boolean;
};
export const projects: Project[] = [
  {
    name: 'NOCTIS Resto Bar & Club',
    featured: true,
    status: 'demo',
    liveUrl: url('nightlife'),
    summary: l(
      'Reservas con pase QR y un plano interactivo del salón.',
      'QR pass reservations with an interactive floor plan.',
    ),
    stack: ['React 19', 'Hono', 'Cloudflare D1'],
    brief: l(
      'El plano distingue el estado de 29 mesas. Desde la mesa, el cliente puede consultar la carta, llamar al mozo y pedir la cuenta. Cocina y barra reciben las comandas por separado.',
      'The floor plan tracks 29 tables. Guests can browse the menu, call a waiter and request the bill. Kitchen and bar receive separate orders.',
    ),
  },
  {
    name: 'Ryukami WebOS',
    featured: true,
    status: 'private',
    summary: l(
      'Un escritorio web para trabajar con archivos, terminales y agentes de IA.',
      'A web desktop for files, terminals and AI agents.',
    ),
    stack: ['Rust', 'Axum 0.8', 'Tokio', 'Svelte 5'],
    brief: l(
      'v8.16.0 combina un backend en Rust puro con Axum 0.8 y Tokio y una interfaz en Svelte 5. Agent Harness permite reconectar a sesiones interactivas persistentes de tmux y gestionar estados de bandeja, seguimientos, plantillas y worktrees de Git. Verificación local de ~11.9 MB RSS y 100 pruebas de Rust.',
      'v8.16.0 pairs a pure Rust backend using Axum 0.8 and Tokio with a Svelte 5 interface. Agent Harness supports attaching to persistent interactive tmux sessions, inbox states, follow-ups, templates and Git worktrees. Local verification recorded ~11.9 MB RSS and 100 Rust tests.',
    ),
  },
  {
    name: 'Brasas del Valle · Ryukami Gastro',
    status: 'demo',
    liveUrl: url('gastro'),
    summary: l(
      'Carta móvil y pedidos por WhatsApp para pollerías.',
      'Mobile menu and WhatsApp orders for rotisseries.',
    ),
    stack: ['Astro 7.5', 'Tailwind 4', 'Vitest'],
    brief: l(
      'Los clientes escanean la carta QR, combinan platos, cremas y bebidas y revisan el pedido antes de enviarlo. Cada local configura su carta y horario de atención.',
      'Guests scan the QR menu, combine dishes, sauces and drinks and review their order before sending it. Each venue can configure its menu and opening hours.',
    ),
  },
  {
    name: 'Aura Dental Pro',
    status: 'demo',
    liveUrl: url('dental'),
    repoUrl: repo('automatizacion-whatsapp-odontologia'),
    summary: l(
      'Agenda y simulador de presupuesto para odontología.',
      'Scheduling and treatment estimates for dentists.',
    ),
    stack: ['SvelteKit', 'Tailwind CSS', 'n8n'],
    brief: l(
      'La reserva toma en cuenta el tiempo de consulta. Un webhook de n8n permite conectar el seguimiento de citas por WhatsApp.',
      'Booking takes appointment length into account. An n8n webhook connects to WhatsApp follow-ups.',
    ),
  },
  {
    name: 'BRUJAS Resto Bar',
    status: 'client',
    liveUrl: 'https://brujasrestobar.com/',
    summary: l(
      'Sitio comercial en producción para un resto bar.',
      'Production website for a restaurant and bar.',
    ),
    stack: ['Web', 'HTTPS'],
    brief: l(
      'Sitio público del cliente con información del local, carta y eventos. El enlace abre la web en producción.',
      'The client’s public site presents the venue, menu and events. The link opens the production website.',
    ),
  },
  {
    name: academy.course,
    status: 'demo',
    liveUrl: academy.url,
    summary: l(
      'Curso de mise para gestionar entornos de desarrollo.',
      'A course on using mise to manage development environments.',
    ),
    stack: ['mise', 'CLI'],
    brief: l(
      'Recurso de Ryukami Academy sobre la gestión de herramientas y versiones por proyecto desde la terminal.',
      'A Ryukami Academy resource on managing tools and versions per project from the terminal.',
    ),
  },
  {
    name: 'Ryukami Tahoe Launcher',
    status: 'private',
    summary: l(
      'Pantalla de inicio Android con búsqueda local.',
      'Android home screen with on-device search.',
    ),
    stack: ['Kotlin 2.4', 'Jetpack Compose', 'Rust JNI'],
    brief: l(
      'El motor ARM64 de Rust se comunica por JNI con la interfaz de Compose. Combina BM25 y trigramas para buscar sin conexión. El APK de lanzamiento pesa ~5.7 MB.',
      'An ARM64 Rust engine connects to Compose through JNI. It combines BM25 and trigrams for offline search. The release APK is ~5.7 MB.',
    ),
  },
  {
    name: 'Vault RAG & Mente Digital',
    status: 'private',
    summary: l(
      'Búsqueda híbrida en una biblioteca personal de notas.',
      'Hybrid retrieval across a personal note library.',
    ),
    stack: ['SQLite FTS5', 'RRF', 'MCP'],
    brief: l(
      'Combina texto completo y vectores de 128 dimensiones mediante RRF. El servidor MCP permite consultar 392 notas indexadas con menos de 5 MB de memoria adicional.',
      'RRF combines full-text matches with 128-D vectors. The MCP server exposes 392 indexed notes with less than 5 MB of memory overhead.',
    ),
  },
  {
    name: 'Motor B2B WhatsApp + n8n Pro',
    status: 'private',
    summary: l(
      'Flujos autohospedados de atención y recordatorios.',
      'Self-hosted support and reminder workflows.',
    ),
    stack: ['Evolution API', 'n8n', 'PostgreSQL 17', 'Redis'],
    brief: l(
      'Evolution API conecta WhatsApp a flujos de n8n. La instalación propia integra PostgreSQL 17 con pgvector y Redis para gestionar contexto y automatizaciones.',
      'Evolution API connects WhatsApp to n8n workflows. The self-hosted setup uses PostgreSQL 17 with pgvector and Redis for context and automation.',
    ),
  },
  {
    name: 'Chopux',
    status: 'open',
    repoUrl: repo('chopux'),
    summary: l(
      'Gestor de herramientas para agentes de programación.',
      'Tool manager for coding agents.',
    ),
    stack: ['Tauri v2', 'Rust', 'MCP'],
    brief: l(
      'Reúne skills, reglas y servidores MCP en una interfaz de escritorio para gestionar la configuración de los agentes.',
      'A desktop interface brings together skills, rules and MCP servers to manage agent configuration.',
    ),
  },
  {
    name: 'Ryukami UI',
    status: 'open',
    repoUrl: repo('ryukami-ui'),
    summary: l(
      'Registro de componentes para desarrolladores y agentes.',
      'Component registry for developers and agents.',
    ),
    stack: ['Astro 7', 'Tailwind 4', 'MCP'],
    brief: l(
      'El registro permite consultar componentes de interfaz reutilizables desde la web o mediante MCP.',
      'The registry makes reusable interface components discoverable through the web or MCP.',
    ),
  },
  {
    name: 'Obsidian GitFácil',
    status: 'open',
    repoUrl: repo('obsidian-git-facil'),
    summary: l(
      'Sincronización de notas con Git en móvil y escritorio.',
      'Git sync for notes on mobile and desktop.',
    ),
    stack: ['Obsidian', 'Git'],
    brief: l(
      'El plugin usa dos motores para adaptar la sincronización de una bóveda a las capacidades de cada plataforma.',
      'The plugin uses two engines to adapt vault synchronization to the capabilities of each platform.',
    ),
  },
  {
    name: 'Blood desde Cero ES',
    status: 'open',
    liveUrl: 'https://ryukami-blood-es.pages.dev/',
    repoUrl: repo('ryukami-blood-es'),
    summary: l(
      '15 clases en español + Playground WebAssembly real (75 KB) de Blood 0.0.25.',
      '15 Spanish lessons + real 75 KB WebAssembly playground for Blood 0.0.25.',
    ),
    stack: ['Blood 0.0.25', 'WASM', 'Astro 7', 'Svelte 5'],
    brief: l(
      'Curso comunitario independiente en español comparado con Rust 1.100.1. Incluye pruebas nativas verificadas con Clang 18, búsqueda offline con Pagefind y ejecución real de Blood compilado a wasm32 en el navegador.',
      'Independent community course in Spanish compared with Rust 1.100.1. Includes native tests verified with Clang 18, offline Pagefind search, and real Blood compiled to wasm32 running in the browser.',
    ),
  },
  {
    name: 'Ryukami Desk (PuntoNet-Desk)',
    status: 'open',
    repoUrl: repo('PuntoNet-Desk'),
    summary: l('Mesa de ayuda para equipos de soporte TI.', 'Service desk for IT support teams.'),
    stack: ['ITIL 4', 'PostgreSQL'],
    brief: l(
      'Organiza el registro y la asignación de incidencias en tickets y permite seguir cada caso hasta su resolución.',
      'Organizes incident intake and assignment into tickets and tracks each case through resolution.',
    ),
  },
];

export const seasons = [
  {
    title: l('Joyas en consolidación', 'Products being refined'),
    status: l('En consolidación', 'Under refinement'),
    products: [
      'WebOS',
      'Tahoe Launcher',
      'Gastro',
      'Dental Suite',
      'Nightlife',
      'Ryukami Desk',
      'Ryukami UI',
      'Chopux',
    ],
  },
  {
    title: l('8 nuevas herramientas IA', '8 new AI tools'),
    status: l('Roadmap 2027'),
    products: [
      'AgentOS',
      'TokenPilot',
      'MemoryBox',
      'AutoNegocio',
      'BloodKit',
      'LocalMind',
      'BrowserWorker',
      'StudyAI',
    ],
    note: l(
      'AgentOS integrará WebOS y Chopux en un solo entorno.',
      'AgentOS will integrate WebOS and Chopux into one environment.',
    ),
  },
  {
    title: l('Suite empresarial', 'Enterprise suite'),
    status: l('Post-2027'),
    products: [
      'Ryukami CRM',
      'ERP Modular',
      'POS',
      'Inventory',
      'Booking',
      'Analytics',
      'Marketing',
      'Cloud',
    ],
  },
];
export const domains = [
  `https://${site.domain}/`,
  url('gastro'),
  url('nightlife'),
  url('dental'),
  site.statusUrl,
]
  .map<{ name: string; href: string | null }>((href) => ({ name: new URL(href).hostname, href }))
  .concat([{ name: `blood.${site.domain}`, href: 'https://ryukami-blood-es.pages.dev/' }])
  .concat(
    ['desk', 'labs', 'ui', 'learn', 'docs', 'chopux'].map((prefix) => ({
      name: `${prefix}.${site.domain}`,
      href: null,
    })),
  );
export const disciplines = [
  [l('Sistemas & Backend', 'Systems & backend'), 'Rust · Axum · Tokio · SQLite · PostgreSQL'],
  [l('Frontend & Mobile', 'Frontend & mobile'), 'Svelte 5 · TypeScript · Tailwind 4 · Kotlin'],
  [l('Cloud & Zero-Trust'), 'Linux · Docker · Cloudflare Access'],
  [l('IA & Automatización', 'AI & automation'), 'n8n · Evolution API · RAG · MCP'],
] as const;

export const sectors = {
  restaurant: l('Restaurante', 'Restaurant'),
  clinic: l('Clínica / Consultorio', 'Clinic / Practice'),
  bar: l('Bar / Eventos', 'Bar / Events'),
  store: l('Comercio / Tienda', 'Retail / Store'),
  tech: l('Equipo técnico / Startup', 'Tech team / Startup'),
  other: l('Otro', 'Other'),
};
export type Sector = keyof typeof sectors;
export const features = [
  l('Pedidos o citas por WhatsApp', 'WhatsApp checkout or booking'),
  l('Automatización IA', 'AI automation'),
  l('Panel admin', 'Admin dashboard'),
  l('Bilingüe ES/EN', 'Bilingual ES/EN'),
  l('Dominio y hosting', 'Domain and hosting'),
];
export const timelines = [
  l('Lo antes posible', 'As soon as possible'),
  l('1–2 meses', '1–2 months'),
  l('Flexible / Explorando', 'Flexible / Exploring'),
];
export const budgets = [
  l('Sin definir aún', 'Undecided'),
  l('S/450–S/1,000'),
  l('S/1,000–S/2,500'),
  l('S/2,500+'),
];
