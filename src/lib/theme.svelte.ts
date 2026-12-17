export type ColorSchemePref = 'light dark' | 'dark' | 'light';

const STORAGE_KEY = 'ryukami-color-scheme';

function readInitialScheme(): ColorSchemePref {
  if (typeof window === 'undefined') return 'dark';
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === 'dark' || saved === 'light') return saved;
  } catch {
    // Storage access can be blocked in strict privacy contexts.
  }
  return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
}

function applySchemeMeta(scheme: ColorSchemePref): void {
  if (typeof document === 'undefined') return;
  const meta = document.querySelector<HTMLMetaElement>('meta[name="color-scheme"]');
  if (meta) {
    meta.content = scheme;
  }
}

class ThemeController {
  scheme = $state<ColorSchemePref>(readInitialScheme());

  constructor() {
    if (typeof window !== 'undefined') {
      applySchemeMeta(this.scheme);
      window.addEventListener('storage', (event) => {
        if (event.key !== STORAGE_KEY) return;
        const next: ColorSchemePref =
          event.newValue === 'light' || event.newValue === 'dark' ? event.newValue : 'dark';
        this.scheme = next;
        applySchemeMeta(next);
      });
    }
  }

  get isDark(): boolean {
    return this.scheme !== 'light';
  }

  toggle(): void {
    const next: ColorSchemePref = this.isDark ? 'light' : 'dark';
    this.scheme = next;
    applySchemeMeta(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore storage persistence errors.
    }
  }
}

export const themeState = new ThemeController();
