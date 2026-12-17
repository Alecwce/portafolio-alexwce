<script lang="ts">
import { DISCIPLINES } from '../lib/data';
import { i18n, t } from '../lib/i18n.svelte';
</script>

<section id="arquitectura" class="py-16 sm:py-24 border-b border-[var(--border-hairline)]">
  <div class="max-w-6xl mx-auto px-4 sm:px-6 space-y-10">
    <div class="space-y-3 max-w-2xl">
      <h2 class="text-2xl sm:text-4xl font-bold text-[var(--text-primary)]">
        {t('arch.heading')}
      </h2>
      <p class="text-sm sm:text-base text-[var(--text-secondary)]">
        {t('arch.subtitle')}
      </p>
    </div>

    <div class="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] divide-y divide-[var(--border-hairline)]">
      {#each DISCIPLINES as row}
        <div class="p-5 sm:p-6 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 items-baseline">
          <div class="md:col-span-3 font-semibold text-sm text-[var(--text-primary)]">
            {row.domain[i18n.lang]}
          </div>
          <div class="md:col-span-5 font-mono text-xs text-[var(--accent)]">
            {row.tools}
          </div>
          <div class="md:col-span-4 text-sm text-[var(--text-secondary)]">
            {row.standard[i18n.lang]}
          </div>
        </div>
      {/each}
    </div>
  </div>
</section>
