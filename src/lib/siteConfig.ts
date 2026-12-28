export type SiteMode = 'demos' | 'quote';

export const SITE_CONFIG = {
  /** 'demos' while finishing demos; flip to 'quote' when opening commercial booking */
  mode: 'demos' as SiteMode,
  brand: 'Ryukami Labs',
  founder: 'Alejandro Lazo',
  handle: 'alexwce',
  domain: 'ryukamilabs.com',
  location: { es: 'Chupaca y Huancayo, Junín, Perú', en: 'Chupaca & Huancayo, Junín, Peru' },
  email: 'alexlazoas23@gmail.com',
  /** Set E.164 digits only (e.g. '519XXXXXXXX') when commercial WhatsApp is ready */
  whatsappE164: null as string | null,
  githubUrl: 'https://github.com/Alecwce',
  statusUrl: 'https://status.ryukamilabs.com/',
} as const;
