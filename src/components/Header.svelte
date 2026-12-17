<script lang="ts">
import { Languages, Menu, Moon, Sun, X } from 'lucide-svelte';
import { i18n, t } from '../lib/i18n.svelte';
import { themeState } from '../lib/theme.svelte';

let mobileMenuOpen = $state(false);

function closeMobile(): void {
  mobileMenuOpen = false;
}
</script>

<a
  href="#contenido"
  class="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-3 focus:py-2 focus:rounded-lg focus:bg-[var(--accent)] focus:text-[var(--accent-ink)] focus:text-sm focus:font-semibold"
>
  {t('nav.skip')}
</a>

<header class="sticky top-0 z-40 border-b border-[var(--border-hairline)] bg-[var(--bg-canvas)]/90 backdrop-blur-md">
  <div class="max-w-6xl mx-auto px-3 sm:px-6 h-16 flex items-center justify-between gap-2 sm:gap-4">
    <a href="#top" class="flex items-center gap-2.5 sm:gap-3 min-w-0 group">
      <img
        src="/brand/ryukami-logo-dark.webp"
        alt="Ryukami Labs"
        width="36"
        height="36"
        class="logo-for-dark w-8 h-8 sm:w-9 sm:h-9 object-contain shrink-0"
      />
      <img
        src="/brand/ryukami-logo-light.webp"
        alt="Ryukami Labs"
        width="36"
        height="36"
        class="logo-for-light w-8 h-8 sm:w-9 sm:h-9 object-contain shrink-0"
      />
      <div class="leading-tight min-w-0">
        <span class="block text-sm font-bold tracking-tight text-[var(--text-primary)] truncate">
          Ryukami Labs
        </span>
        <span class="hidden sm:block text-xs font-mono text-[var(--text-secondary)] truncate">
          alexwce · ryukamilabs.com
        </span>
      </div>
    </a>

    <nav aria-label="Navegación principal" class="hidden md:flex items-center gap-7 text-sm">
      <a href="#proyectos" class="text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors">
        {t('nav.projects')}
      </a>
      <a href="#arquitectura" class="text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors">
        {t('nav.architecture')}
      </a>
      <a href="#servicios" class="text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors">
        {t('nav.services')}
      </a>
      <a href="#contacto" class="text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors">
        {t('nav.contact')}
      </a>
    </nav>

    <div class="flex items-center gap-2">
      <button
        type="button"
        onclick={() => i18n.toggle()}
        aria-label={t('nav.langSwitch')}
        title={t('nav.langSwitch')}
        class="inline-flex items-center gap-1.5 px-2.5 h-9 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] hover:border-[var(--border-strong)] text-xs font-mono font-medium text-[var(--text-primary)] transition-colors"
      >
        <Languages size={14} class="text-[var(--accent)]" />
        <span>{i18n.lang === 'es' ? 'ES' : 'EN'}</span>
      </button>

      <button
        type="button"
        onclick={() => themeState.toggle()}
        aria-label={themeState.isDark ? t('nav.themeLight') : t('nav.themeDark')}
        title={themeState.isDark ? t('nav.themeLight') : t('nav.themeDark')}
        class="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] hover:border-[var(--border-strong)] text-[var(--text-primary)] transition-colors"
      >
        {#if themeState.isDark}
          <Sun size={15} />
        {:else}
          <Moon size={15} />
        {/if}
      </button>

      <button
        type="button"
        class="md:hidden inline-flex items-center justify-center w-9 h-9 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-primary)]"
        aria-label="Menú"
        aria-expanded={mobileMenuOpen}
        onclick={() => (mobileMenuOpen = !mobileMenuOpen)}
      >
        {#if mobileMenuOpen}
          <X size={16} />
        {:else}
          <Menu size={16} />
        {/if}
      </button>
    </div>
  </div>

  {#if mobileMenuOpen}
    <nav
      aria-label="Navegación móvil"
      class="md:hidden border-t border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 py-3 flex flex-col gap-2 text-sm"
    >
      <a href="#proyectos" onclick={closeMobile} class="py-1.5 text-[var(--text-primary)]">
        {t('nav.projects')}
      </a>
      <a href="#arquitectura" onclick={closeMobile} class="py-1.5 text-[var(--text-primary)]">
        {t('nav.architecture')}
      </a>
      <a href="#servicios" onclick={closeMobile} class="py-1.5 text-[var(--text-primary)]">
        {t('nav.services')}
      </a>
      <a href="#contacto" onclick={closeMobile} class="py-1.5 text-[var(--text-primary)]">
        {t('nav.contact')}
      </a>
    </nav>
  {/if}
</header>
