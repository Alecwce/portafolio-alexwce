<script lang="ts">
import { Activity, ArrowDownRight, ArrowUpRight, GitBranch } from 'lucide-svelte';
import { INFRA_ROWS } from '../lib/data';
import { t } from '../lib/i18n.svelte';
</script>

<section id="top" class="pt-14 pb-16 sm:pt-20 sm:pb-24 border-b border-[var(--border-hairline)]">
  <div class="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
    <div class="lg:col-span-7 space-y-6">
      <div class="flex items-center gap-3 text-sm font-mono text-[var(--text-secondary)]">
        <span
          class="inline-block w-2 h-2 rounded-full bg-[var(--live-dot)] shrink-0"
          aria-hidden="true"
        ></span>
        <span>Alejandro Lazo · Chupaca & Huancayo, Perú</span>
      </div>

      <h1 class="text-3xl sm:text-5xl font-bold leading-[1.08] text-[var(--text-primary)] max-w-[18ch]">
        {t('hero.title')}
      </h1>

      <p class="text-base sm:text-lg leading-relaxed text-[var(--text-secondary)] max-w-2xl">
        {t('hero.lead')}
      </p>

      <div class="flex flex-wrap items-center gap-3 pt-2">
        <a
          href="https://dental.ryukamilabs.com/"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[var(--accent)] text-[var(--accent-ink)] text-sm font-semibold hover:opacity-90 transition-opacity"
        >
          <span>{t('hero.ctaDemo')}</span>
          <ArrowUpRight size={16} />
        </a>

        <a
          href="#proyectos"
          class="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)] text-sm font-medium hover:bg-[var(--bg-elevated)] transition-colors"
        >
          <span>{t('hero.ctaProjects')}</span>
          <ArrowDownRight size={16} />
        </a>

        <a
          href="https://github.com/Alecwce"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex items-center gap-2 px-4 py-3 rounded-lg text-sm font-mono text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
        >
          <GitBranch size={15} />
          <span>{t('hero.ctaGithub')}</span>
        </a>
      </div>
    </div>

    <aside
      aria-label={t('hero.ledgerTitle')}
      class="lg:col-span-5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] overflow-hidden"
    >
      <div class="px-4 py-3 border-b border-[var(--border-hairline)] bg-[var(--bg-elevated)] flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
        <span class="text-xs font-mono font-semibold text-[var(--text-primary)]">
          {t('hero.ledgerTitle')}
        </span>
        <span class="text-xs font-mono text-[var(--accent)]">
          {t('hero.ledgerStatus')}
        </span>
      </div>

      <dl class="divide-y divide-[var(--border-hairline)]">
        {#each INFRA_ROWS as row}
          <div class="px-4 py-3 flex items-baseline justify-between gap-3 text-xs">
            <dt class="font-mono font-medium text-[var(--text-primary)] min-w-0 truncate">
              {row.label}
            </dt>
            <dd class="text-right text-[var(--text-secondary)] shrink-0">
              <span class="block">{row.target}</span>
              <span class="block font-mono text-xs text-[var(--text-muted)]">{row.security}</span>
            </dd>
          </div>
        {/each}
      </dl>

      <div class="px-4 py-3 border-t border-[var(--border-hairline)] flex items-center justify-between gap-3 text-xs">
        <a
          href="https://status.ryukamilabs.com/"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex items-center gap-1.5 font-mono text-[var(--accent)] hover:underline"
        >
          <Activity size={14} />
          <span>{t('hero.ledgerLink')}</span>
        </a>
        <span class="font-mono text-[var(--text-muted)]">OVH CA · 4 vCPU · 8 GB</span>
      </div>
    </aside>
  </div>
</section>
