<script lang="ts">
import {
  Activity,
  ArrowUpRight,
  Check,
  CodeXml,
  Copy,
  Mail,
  MessageCircle,
  RefreshCw,
} from '@lucide/svelte';
import { budgets, features, sectors, services, timelines } from '../lib/data';
import { type CopyKey, t, tr } from '../lib/i18n.svelte';
import { quoteState as quote } from '../lib/quoteState.svelte';
import { SITE_CONFIG as site } from '../lib/siteConfig';

let chosen = $state<number[]>([]);
let timeline = $state(2);
let budget = $state(0);
let notes = $state('');
let manual = $state<string | null>(null);
let feedback = $state<CopyKey | null>(null);
let service = $derived(services.find((s) => s.id === quote.service) ?? services[0]);
let formatted = $derived(
  [
    t('greeting'),
    '',
    `${t('sector')}: ${tr(sectors[quote.sector])}`,
    `${t('service')}: ${tr(service.title)}`,
    ...(chosen.length
      ? [`${t('features')}: ${chosen.map((i) => tr(features[i])).join(', ')}`]
      : []),
    `${t('time')}: ${tr(timelines[timeline])}`,
    `${t('budget')}: ${tr(budgets[budget])}`,
    ...(notes.trim() ? ['', `${t('note')}: ${notes.trim()}`] : []),
  ].join('\n'),
);
let message = $derived(manual ?? formatted);
let mail = $derived(
  `mailto:${site.email}?subject=${encodeURIComponent(`${t('subject')} · ${site.brand}`)}&body=${encodeURIComponent(message)}`,
);

$effect(() => {
  if (!feedback) return;
  const timer = setTimeout(() => (feedback = null), 4200);
  return () => clearTimeout(timer);
});

async function copy(text: string, success: CopyKey) {
  try {
    await navigator.clipboard.writeText(text);
    feedback = success;
  } catch {
    feedback = 'failed';
  }
}
function prepare() {
  const number = site.whatsappE164;
  if (number && /^[1-9]\d{6,14}$/.test(number)) {
    window.open(
      `https://wa.me/${number}?text=${encodeURIComponent(message)}`,
      '_blank',
      'noopener,noreferrer',
    );
  } else {
    void copy(message, 'paste');
  }
}
</script>

<section id="cotizador" class="band wash relative" tabindex="-1">
  <span id="contacto" class="absolute top-0"></span>
  <div class="wrap">
    <h2>{t('builder')}</h2>
    <p class="mt-4 text-lg">{t('intro')}</p>
    <div class="builder grid gap-10 lg:gap-16 mt-10">
      <div class="grid sm:grid-cols-2 gap-6">
        <label>
          {t('sector')}
          <select bind:value={quote.sector}>
            {#each Object.entries(sectors) as [id, option]}<option value={id}>
                {tr(option)}
              </option>{/each}
          </select>
        </label>
        <label>
          {t('service')}
          <select bind:value={quote.service}>
            {#each services as item}<option value={item.id}>{tr(item.title)}</option>{/each}
          </select>
        </label>
        <fieldset class="sm:col-span-2">
          <legend>{t('features')}</legend>
          <div class="grid sm:grid-cols-2 gap-3 mt-3">
            {#each features as feature, i}
              <label class="feature">
                <input type="checkbox" bind:group={chosen} value={i} />
                {tr(feature)}
              </label>
            {/each}
          </div>
        </fieldset>
        <label>
          {t('time')}
          <select bind:value={timeline}>
            {#each timelines as option, i}<option value={i}>{tr(option)}</option>{/each}
          </select>
        </label>
        <label>
          {t('budget')} <small class="muted">({t('optional')})</small>
          <select bind:value={budget}>
            {#each budgets as option, i}<option value={i}>{tr(option)}</option>{/each}
          </select>
        </label>
        <label class="sm:col-span-2">
          {t('problem')}
          <textarea rows="4" maxlength="500" placeholder={t('placeholder')} bind:value={notes}
          ></textarea>
        </label>
      </div>
      <div class="preview">
        <label for="message">{t('message')}</label>
        <textarea
          id="message"
          rows="9"
          value={message}
          oninput={(e) => (manual = e.currentTarget.value)}></textarea>
        {#if manual !== null}
          <p class="text-sm">{t('edited')}</p>
          <button type="button" class="link" onclick={() => (manual = null)}>
            <RefreshCw size={15} />{t('edit')}
          </button>
        {/if}
        <p class="muted text-sm my-4">{t('estimate')}</p>
        <div class="flex gap-3 flex-wrap">
          <button type="button" class="btn" onclick={() => copy(message, 'copied')}>
            {#if feedback === 'copied'}<Check size={16} />{:else}<Copy size={16} />{/if}
            {t('copy')}
          </button>
          <a class="btn primary" href={mail}><Mail size={16} />{t('mail')}</a>
          <button type="button" class="link" onclick={prepare}>
            <MessageCircle size={16} />{t('wa')}
          </button>
        </div>
        <p role="status" class="text-sm accent mt-2">
          {feedback && feedback !== 'emailCopied' ? t(feedback) : ''}
        </p>
      </div>
    </div>
    <div class="direct flex items-center flex-wrap gap-x-9 gap-y-3">
      <button
        type="button"
        class="link"
        onclick={() => copy(site.email, 'emailCopied')}
        title={t('copyEmail')}
        aria-label={t('copyEmail') + ' ' + site.email}
      >
        <Copy size={16} />{site.email}
      </button>
      <a href={site.githubUrl} target="_blank" rel="noreferrer" class="link">
        <CodeXml size={18} />GitHub @{new URL(site.githubUrl).pathname.slice(1)}<ArrowUpRight
          size={14}
        />
      </a>
      <a href={site.statusUrl} target="_blank" rel="noreferrer" class="link">
        <Activity size={17} />Uptime Kuma<ArrowUpRight size={14} />
      </a>
      <span role="status" class="text-sm accent">
        {feedback === 'emailCopied' || feedback === 'failed' ? t(feedback) : ''}
      </span>
    </div>
  </div>
</section>

<style>
  .builder {
    grid-template-columns: 1.04fr 1fr;
    align-items: start;
  }
  .builder > * {
    min-width: 0;
  }
  label,
  legend {
    font-weight: 500;
    min-width: 0;
  }
  select,
  textarea {
    display: block;
    width: 100%;
    border: 1px solid var(--edge);
    background: var(--surface);
    border-radius: 9px;
    padding: 12px;
    margin-top: 10px;
    color: var(--ink);
    font-weight: 400;
  }
  select {
    text-overflow: ellipsis;
  }
  textarea {
    resize: vertical;
    line-height: 1.55;
  }
  .feature {
    display: flex;
    gap: 10px;
    align-items: center;
    cursor: pointer;
    font-size: 0.94rem;
    color: var(--sub);
    font-weight: 400;
  }
  input {
    accent-color: var(--accent);
    width: 17px;
    height: 17px;
    flex-shrink: 0;
  }
  .preview {
    padding: clamp(20px, 2.5vw, 34px);
    border: 1px solid var(--edge);
    border-radius: 17px;
    background: linear-gradient(135deg, var(--surface), var(--raised));
    box-shadow: 0 18px 42px var(--soft);
  }
  .preview label {
    font: 600 1.35rem var(--display);
    letter-spacing: -0.04em;
  }
  .preview textarea {
    background: transparent;
    border: 0;
    border-block: 1px solid var(--line);
    border-radius: 0;
    padding: 12px 0;
    color: var(--sub);
  }
  .direct {
    border-top: 1px solid var(--line);
    padding-top: 26px;
    margin-top: 50px;
  }
  .direct .link {
    color: var(--sub);
  }
  @media (max-width: 960px) {
    .builder {
      grid-template-columns: 100%;
    }
  }
  @media (max-width: 520px) {
    .btn {
      width: 100%;
    }
  }
</style>
