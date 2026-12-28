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

export type Localized = Record<Lang, string>;
export const l = (es: string, en = es): Localized => ({ es, en });
export const tr = (value: Localized): string => value[i18n.lang];

const copy = {
  skip: l('Saltar al contenido', 'Skip to content'),
  nav: l('Navegación principal', 'Main navigation'),
  menu: l('Abrir menú', 'Open menu'),
  close: l('Cerrar', 'Close'),
  dark: l('Activar modo oscuro', 'Switch to dark mode'),
  light: l('Activar modo claro', 'Switch to light mode'),
  solutions: l('Soluciones', 'Solutions'),
  demos: l('Demos'),
  lab: l('Laboratorio', 'Lab'),
  roadmap: l('Roadmap'),
  quote: l('Cotizador', 'Get a quote'),
  about: l('Ingeniería', 'Engineering'),
  contact: l('Contacto', 'Contact'),
  demoTitle: l(
    'Una web para\nrecibir pedidos.\nUna agenda para\norganizar citas.',
    'A website to\ntake orders.\nA calendar to\nmanage bookings.',
  ),
  quoteTitle: l('Software que hace crecer tu negocio.', 'Software that grows your business.'),
  lead: l(
    'Desde Chupaca y Huancayo, Perú, desarrollo productos digitales para negocios y herramientas para desarrolladores.',
    'Based in Chupaca and Huancayo, Peru, I build digital products for businesses and tools for developers.',
  ),
  explore: l('Explorar demos', 'Explore demos'),
  request: l('Cotizar mi proyecto', 'Get a project quote'),
  seeLab: l('Ver el laboratorio', 'Explore the lab'),
  status: l('Estado de servicios', 'Service status'),
  showcase: l('Vistas interactivas', 'Interactive previews'),
  openDemo: l('Abrir demo', 'Open demo'),
  openSite: l('Visitar sitio', 'Visit site'),
  qr: l('Carta QR', 'QR menu'),
  table: l('Mesa', 'Table'),
  add: l('Agregar', 'Add'),
  remove: l('Quitar', 'Remove'),
  order: l('Pedir por WhatsApp', 'Order via WhatsApp'),
  draft: l('Borrador de WhatsApp', 'WhatsApp draft'),
  orderIntro: l('Hola, quisiera pedir', 'Hi, I would like to order'),
  empty: l('Agrega un producto para preparar tu pedido.', 'Add an item to prepare your order.'),
  preview: l(
    'Simulación local. No se envía ningún pedido.',
    'Local preview. No order will be sent.',
  ),
  floor: l('Reservas de mesas', 'Table reservations'),
  free: l('Libre', 'Available'),
  reserved: l('Reservada', 'Reserved'),
  taken: l('Ocupada', 'Occupied'),
  booking: l('Agenda de citas', 'Appointment calendar'),
  duration: l('Duración', 'Duration'),
  slot: l('Inicio de la cita', 'Start time'),
  conflict: l(
    'Se cruza con otra cita. Elige otro horario.',
    'Overlapping appointment. Choose another time.',
  ),
  busy: l('Ocupado', 'Booked'),
  available: l('Horario disponible', 'Slot available'),
  privatePreview: l('Sistema privado · Demo pronto', 'Private system · Demo soon'),
  inbox: l('Bandeja', 'Inbox'),
  follow: l('Seguimientos', 'Follow-ups'),
  templates: l('Plantillas', 'Templates'),
  solutionsTitle: l('Soluciones para tu negocio', 'Solutions for your business'),
  ready: l('Listas para implementar', 'Ready to implement'),
  readyText: l(
    'Cada solución parte de una demo o de un sistema que ya funciona. La adapto a tu forma de trabajar.',
    'Each solution starts with a demo or a working system. I adapt it to the way you work.',
  ),
  want: l('Quiero algo así', 'I want this'),
  expansion: l('Expansión progresiva', 'Planned expansion'),
  scope: l(
    'Según el alcance del proyecto y la hoja de ruta.',
    'Subject to project scope and the roadmap.',
  ),
  projects: l('Proyectos y laboratorio', 'Projects and lab'),
  filter: l('Filtrar proyectos', 'Filter projects'),
  all: l('Todos', 'All'),
  live: l('Demos en vivo', 'Live demos'),
  systems: l('Sistemas & Laboratorio', 'Systems & Lab'),
  open: l('Open Source'),
  demo: l('Demo en vivo', 'Live demo'),
  client: l('Cliente · En producción', 'Client · In production'),
  private: l('Privado · Demo pronto', 'Private · Demo soon'),
  brief: l('Ficha técnica', 'Technical brief'),
  source: l('Código', 'Source'),
  season: l('Temporada', 'Season'),
  ecosystem: l('Subdominios del ecosistema', 'Ecosystem subdomains'),
  prep: l('En preparación', 'In preparation'),
  discipline: l('Disciplina de ingeniería', 'Engineering disciplines'),
  bio: l(
    'Fundé Ryukami Labs y desarrollo sus productos. Trabajo con negocios locales para simplificar pedidos, reservas y atención. En el laboratorio construyo herramientas para quienes escriben software.',
    'I founded Ryukami Labs and build its products. I work with local businesses to simplify orders, bookings and customer service. In the lab I build tools for people who write software.',
  ),
  builder: l('Cotiza tu proyecto', 'Plan your project'),
  intro: l(
    'Elige lo que necesitas y revisa el mensaje antes de enviarlo.',
    'Select what you need and review the message before sending.',
  ),
  sector: l('Rubro', 'Sector'),
  service: l('Servicio', 'Service'),
  features: l('Funciones', 'Features'),
  time: l('Plazo', 'Timeline'),
  budget: l('Presupuesto', 'Budget'),
  optional: l('opcional', 'optional'),
  problem: l('¿Qué quieres resolver?', 'What do you want to solve?'),
  placeholder: l(
    'Por ejemplo, evitar que dos pacientes reserven la misma hora.',
    'For example, prevent two patients from booking the same slot.',
  ),
  message: l('Tu mensaje', 'Your message'),
  edit: l('Actualizar desde el formulario', 'Refresh from form'),
  edited: l(
    'Borrador editado. Actualízalo para aplicar los cambios del formulario.',
    'Edited draft. Refresh to apply changes from the form.',
  ),
  estimate: l(
    'Estimación orientativa sujeta a evaluación real — nunca contrato automático.',
    'Indicative estimate subject to a full review — never an automatic contract.',
  ),
  greeting: l(
    'Hola Alejandro, me gustaría cotizar un proyecto.',
    'Hi Alejandro, I would like a project quote.',
  ),
  note: l('Notas', 'Notes'),
  subject: l('Consulta de proyecto', 'Project inquiry'),
  copy: l('Copiar mensaje', 'Copy message'),
  mail: l('Enviar por correo', 'Send by email'),
  wa: l('Preparar para WhatsApp', 'Prepare for WhatsApp'),
  copyEmail: l('Copiar correo', 'Copy email address'),
  copied: l('Mensaje copiado.', 'Message copied.'),
  emailCopied: l('Correo copiado.', 'Email address copied.'),
  paste: l(
    'Mensaje copiado y listo para pegar en WhatsApp.',
    'Message copied and ready to paste into WhatsApp.',
  ),
  failed: l(
    'No se pudo copiar. Selecciona el texto y cópialo manualmente.',
    'Copy failed. Select the text and copy it manually.',
  ),
  back: l('Volver arriba', 'Back to top'),
};
export type CopyKey = keyof typeof copy;
export const t = (key: CopyKey): string => tr(copy[key]);
