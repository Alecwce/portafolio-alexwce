<script lang="ts">
import { Activity, Check, Copy, GitBranch, Mail } from 'lucide-svelte';
import { SERVICES } from '../lib/data';
import { i18n, t } from '../lib/i18n.svelte';

const EMAIL = 'alexlazoas23@gmail.com';
let copied = $state(false);

async function copyEmail(): Promise<void> {
  try {
    await navigator.clipboard.writeText(EMAIL);
    copied = true;
    setTimeout(() => {
      copied = false;
    }, 2400);
  } catch {
    window.location.href = `mailto:${EMAIL}`;
  }
}
</script>

<section id="servicios" class="py-16 sm:py-24 border-b border-[var(--border-hairline)]">
  <div class="max-w-6xl mx-auto px-4 sm:px-6 space-y-10">
    <div class="space-y-3 max-w-2xl">
      <h2 class="text-2xl sm:text-4xl font-bold text-[var(--text-primary)]">
        {t('services.heading')}
      </h2>
      <p class="text-sm sm:text-base text-[var(--text-secondary)]">
        {t('services.subtitle')}
      </p>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
      {#each SERVICES as service, idx}
        <article class="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 space-y-4">
          <div class="text-xs font-mono text-[var(--accent)] font-semibold">
            0{idx + 1}
          </div>
          <h3 class="text-lg font-bold text-[var(--text-primary)]">
            {service.title[i18n.lang]}
          </h3>
          <p class="text-sm text-[var(--text-secondary)] leading-relaxed">
            {service.outcome[i18n.lang]}
          </p>
          <ul class="space-y-1.5 pt-2 border-t border-[var(--border-hairline)] text-xs font-mono text-[var(--text-secondary)]">
            {#each service.deliverables[i18n.lang] as item}
              <li>— {item}</li>
            {/each}
          </ul>
        </article>
      {/each}
    </div>
  </div>
</section>

<section id="contacto" class="py-16 sm:py-20">
  <div class="max-w-6xl mx-auto px-4 sm:px-6">
    <div class="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
      <div class="lg:col-span-7 space-y-3">
        <h2 class="text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">
          {t('contact.heading')}
        </h2>
        <p class="text-sm sm:text-base text-[var(--text-secondary)] max-w-xl leading-relaxed">
          {t('contact.body')}
        </p>
      </div>

      <div class="lg:col-span-5 flex flex-wrap lg:justify-end gap-3">
        <a
          href={`mailto:${EMAIL}`}
          class="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[var(--accent)] text-[var(--accent-ink)] text-sm font-semibold hover:opacity-90 transition-opacity"
        >
          <Mail size={15} />
          <span>{EMAIL}</span>
        </a>

        <button
          type="button"
          onclick={copyEmail}
          aria-live="polite"
          class="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-elevated)] text-sm font-medium text-[var(--text-primary)] hover:border-[var(--accent)] transition-colors"
        >
          {#if copied}
            <Check size={15} class="text-[var(--live-dot)]" />
            <span>{t('contact.copied')}</span>
          {:else}
            <Copy size={15} />
            <span>{t('contact.copyEmail')}</span>
          {/if}
        </button>

        <a
          href="https://github.com/Alecwce"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-lg border border-[var(--border-hairline)] text-xs font-mono text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
        >
          <GitBranch size={14} />
          <span>{t('contact.openGithub')}</span>
        </a>

        <a
          href="https://status.ryukamilabs.com/"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-lg border border-[var(--border-hairline)] text-xs font-mono text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
        >
          <Activity size={14} />
          <span>{t('contact.openStatus')}</span>
        </a>
      </div>
    </div>
  </div>
</section>
