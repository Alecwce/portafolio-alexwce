export type Lang = 'es' | 'en';

const STORAGE_KEY = 'ryukami-portfolio-lang';

function readInitialLang(): Lang {
  if (typeof window === 'undefined') return 'es';
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === 'es' || saved === 'en') return saved;
  } catch {
    // Ignore blocked storage.
  }
  return 'es';
}

class I18nState {
  lang = $state<Lang>(readInitialLang());

  constructor() {
    if (typeof document !== 'undefined') {
      document.documentElement.lang = this.lang;
    }
  }

  toggle(): void {
    this.lang = this.lang === 'es' ? 'en' : 'es';
    if (typeof document !== 'undefined') {
      document.documentElement.lang = this.lang;
    }
    try {
      window.localStorage.setItem(STORAGE_KEY, this.lang);
    } catch {
      // Ignore blocked storage.
    }
  }
}

export const i18n = new I18nState();

const ES = {
  'nav.skip': 'Saltar al contenido principal',
  'nav.projects': 'Proyectos',
  'nav.architecture': 'Arquitectura',
  'nav.services': 'Servicios',
  'nav.contact': 'Contacto',
  'nav.themeDark': 'Activar modo oscuro',
  'nav.themeLight': 'Activar modo claro',
  'nav.langSwitch': 'Switch to English',

  'hero.title': 'Sistemas rápidos en Rust, interfaces Svelte 5 e infraestructura Linux sin ruido.',
  'hero.lead':
    'Soy Alejandro Lazo (alexwce), ingeniero de sistemas en Chupaca y Huancayo, Perú, y fundador de Ryukami Labs. Diseño software de bajo consumo, arquitectura web moderna y flujos automatizados de WhatsApp que corren en servidores propios con seguridad Zero-Trust.',
  'hero.ctaDemo': 'Ver demo Aura Dental en vivo',
  'hero.ctaProjects': 'Explorar proyectos',
  'hero.ctaGithub': 'GitHub @Alecwce',
  'hero.ledgerTitle': 'Infraestructura en producción · VPS Pro 8 GB',
  'hero.ledgerStatus': 'TLS Full (Strict) · Cloudflare Access',
  'hero.ledgerLink': 'Monitor Uptime Kuma 24/7',

  'projects.heading': 'Proyectos y sistemas seleccionados',
  'projects.subtitle':
    'Sistemas reales auditados, demos en producción y suites comerciales preparadas para negocios locales y LATAM.',
  'projects.filterAll': 'Todos',
  'projects.filterSystems': 'Sistemas & IA',
  'projects.filterDemos': 'Demos & Negocios',
  'projects.filterMobile': 'Mobile & Suites',
  'projects.inspect': 'Ficha técnica',
  'projects.liveDemo': 'Demo en vivo',
  'projects.repo': 'Código',
  'projects.dialogStack': 'Arquitectura y decisiones clave',
  'projects.dialogClose': 'Cerrar ficha técnica',

  'arch.heading': 'Disciplina técnica e ingeniería',
  'arch.subtitle':
    'Preferencia explícita por binarios nativos, tipado estricto, cero dependencias pesadas y despliegue reproducible.',

  'services.heading': 'Cómo puedo ayudar a tu empresa o equipo',
  'services.subtitle':
    'Soluciones directas desde Huancayo y Chupaca para clínicas, comercios, restaurantes y equipos técnicos.',

  'contact.heading': 'Contacto directo',
  'contact.body':
    '¿Necesitas una web rápida, automatización por WhatsApp o arquitectura Linux/Cloudflare? Escríbeme directo o revisa mis repositorios.',
  'contact.copyEmail': 'Copiar correo',
  'contact.copied': 'Correo copiado',
  'contact.openGithub': 'Ver GitHub',
  'contact.openStatus': 'Ver estado 24/7',

  'footer.copy': 'Alejandro Lazo · Ryukami Labs · Chupaca / Huancayo, Perú.',
} as const;

export type DictKey = keyof typeof ES;

const EN: Record<DictKey, string> = {
  'nav.skip': 'Skip to main content',
  'nav.projects': 'Projects',
  'nav.architecture': 'Architecture',
  'nav.services': 'Services',
  'nav.contact': 'Contact',
  'nav.themeDark': 'Switch to dark mode',
  'nav.themeLight': 'Switch to light mode',
  'nav.langSwitch': 'Cambiar a Español',

  'hero.title': 'Lean Rust systems, Svelte 5 interfaces and Linux infrastructure without bloat.',
  'hero.lead':
    'I am Alejandro Lazo (alexwce), systems engineer in Chupaca & Huancayo, Peru, and founder of Ryukami Labs. I build low-footprint software, modern web platforms and WhatsApp automation workflows running on self-hosted Linux servers with Zero-Trust security.',
  'hero.ctaDemo': 'Open live Aura Dental demo',
  'hero.ctaProjects': 'Explore projects',
  'hero.ctaGithub': 'GitHub @Alecwce',
  'hero.ledgerTitle': 'Live production infrastructure · VPS Pro 8 GB',
  'hero.ledgerStatus': 'TLS Full (Strict) · Cloudflare Access',
  'hero.ledgerLink': '24/7 Uptime Kuma monitor',

  'projects.heading': 'Selected systems & production work',
  'projects.subtitle':
    'Audited native binaries, live commercial demos and vertical suites engineered for businesses in Peru and LATAM.',
  'projects.filterAll': 'All',
  'projects.filterSystems': 'Systems & AI',
  'projects.filterDemos': 'Demos & Business',
  'projects.filterMobile': 'Mobile & Suites',
  'projects.inspect': 'Tech brief',
  'projects.liveDemo': 'Live demo',
  'projects.repo': 'Repository',
  'projects.dialogStack': 'Architecture & key decisions',
  'projects.dialogClose': 'Close tech brief',

  'arch.heading': 'Engineering discipline',
  'arch.subtitle':
    'Built around native binaries, strict static types, lean client bundles and reproducible Linux deployments.',

  'services.heading': 'What we build for teams and local businesses',
  'services.subtitle':
    'Practical engineering from Huancayo & Chupaca for clinics, retail, hospitality and software teams.',

  'contact.heading': 'Direct contact',
  'contact.body':
    'Need a fast web presence, WhatsApp automation or self-hosted Linux/Cloudflare infrastructure? Reach out directly or inspect the source.',
  'contact.copyEmail': 'Copy email',
  'contact.copied': 'Email copied',
  'contact.openGithub': 'Open GitHub',
  'contact.openStatus': 'View 24/7 status',

  'footer.copy': 'Alejandro Lazo · Ryukami Labs · Chupaca / Huancayo, Peru.',
};

export function t(key: DictKey): string {
  return i18n.lang === 'en' ? EN[key] : ES[key];
}
