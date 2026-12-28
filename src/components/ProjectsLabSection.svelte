<script lang="ts">
import { ArrowUpRight, BookOpen, CodeXml, LockKeyhole } from '@lucide/svelte';
import { tick } from 'svelte';
import { type Filter, filters, type Project, projects } from '../lib/data';
import { t, tr } from '../lib/i18n.svelte';
import Modal from './Modal.svelte';

function linkedFilter(): Filter {
  if (location.hash === '#laboratorio') return 'systems';
  if (location.hash === '#proyectos') return 'live';
  return 'all';
}

let filter = $state<Filter>(linkedFilter());
let shown = $derived(
  projects.filter((item) => {
    switch (filter) {
      case 'live':
        return Boolean(item.liveUrl);
      case 'systems':
        return item.status === 'private';
      case 'open':
        return Boolean(item.repoUrl);
      default:
        return true;
    }
  }),
);
let selected = $state<Project>(projects[0]);
let modal: Modal;

function choose(next: Filter) {
  if (linkedFilter() !== 'all')
    history.replaceState(history.state, '', location.pathname + location.search);
  filter = next;
}
async function inspect(item: Project) {
  selected = item;
  await tick();
  modal.open();
}
</script>

<svelte:window
  onhashchange={() => {
    const next = linkedFilter();
    if (next !== 'all') filter = next;
  }}
/>

{#snippet actions(item: Project, details = false)}
  <div class="flex flex-wrap gap-x-5 gap-y-1 items-center">
    {#if item.liveUrl}
      <a class="link" href={item.liveUrl} target="_blank" rel="noreferrer">
        {t(item.status === 'client' || item.status === 'open' ? 'openSite' : 'openDemo')}<ArrowUpRight size={15} />
      </a>
    {/if}
    {#if item.repoUrl}
      <a class="link" href={item.repoUrl} target="_blank" rel="noreferrer">
        <CodeXml size={16} />{t('source')}
      </a>
    {/if}
    {#if !details}
      <button class="link" type="button" onclick={() => inspect(item)} aria-haspopup="dialog">
        <BookOpen size={15} />{t('brief')}
      </button>
    {/if}
  </div>
{/snippet}

<section id="proyectos" class="band relative">
  <span id="laboratorio" class="absolute top-0"></span>
  <div class="wrap">
    <h2 class="reveal">{t('projects')}</h2>
    <div
      class="tabs"
      role="group"
      aria-label={t('filter')}
      style:--active={filters.indexOf(filter)}
      style:--count={filters.length}
    >
      {#each filters as key}
        <button type="button" aria-pressed={filter === key} onclick={() => choose(key)}>
          {t(key)}
        </button>
      {/each}
    </div>
    <div class="list grid grid-cols-2 gap-x-6">
      {#each shown as project (project.name)}
        <article
          class={{
            featured: project.featured && filter === 'all',
            private: project.status === 'private',
          }}
        >
          <div class="summary">
            <span class="badge">
              {#if project.status === 'private'}<LockKeyhole
                  size={13}
                />{:else if project.status === 'open'}<CodeXml size={15} />{:else}<i class="dot"
                ></i>{/if}
              {t(project.status)}
            </span>
            <h3>{project.name}</h3>
            <p>{tr(project.summary)}</p>
          </div>
          <div class="tags flex flex-wrap gap-2">
            {#each project.stack as tool}
              <span class="mono">{tool}</span>
            {/each}
          </div>
          {@render actions(project)}
        </article>
      {/each}
    </div>
  </div>
</section>
<Modal bind:this={modal} label={selected.name}>
  <div class="grid gap-5">
    <span class="mono accent">{t(selected.status)}</span>
    <p>{tr(selected.brief)}</p>
    <span class="mono muted">{selected.stack.join(' · ')}</span>
    {@render actions(selected, true)}
  </div>
</Modal>

<style>
  .tabs {
    margin-block: 30px 35px;
  }
  .tabs button {
    font-size: 1rem;
  }
  article {
    display: grid;
    grid-column: span 2;
    grid-template-columns: 1.45fr 1fr minmax(185px, auto);
    align-items: center;
    gap: 20px;
    border-bottom: 1px solid var(--line);
    padding: 23px 0;
  }
  article button {
    color: var(--sub);
  }
  .summary {
    display: grid;
    gap: 8px;
  }
  .summary .badge {
    justify-self: start;
  }
  h3 {
    font-size: 1.28rem;
    letter-spacing: -0.028em;
  }
  p {
    font-size: 0.97rem;
  }
  .tags span {
    font-size: 0.72rem;
    background: var(--raised);
    padding: 4px 8px;
    color: var(--sub);
    border-radius: 5px;
  }
  .featured {
    position: relative;
    isolation: isolate;
    overflow: hidden;
    grid-column: span 1;
    grid-template-columns: 1fr;
    padding: clamp(20px, 2.8vw, 38px);
    border-radius: 16px;
    border: 1px solid var(--edge);
    background:
      radial-gradient(ellipse at top right, light-dark(#e9e3ff, #2b2050), transparent 70%),
      var(--surface);
    margin-bottom: 20px;
  }
  .featured.private {
    background: radial-gradient(ellipse at top right, var(--tint), transparent 70%), var(--surface);
  }
  .featured::after {
    position: absolute;
    content: '';
    width: 370px;
    height: 370px;
    right: -160px;
    top: -110px;
    border-radius: 50%;
    background: repeating-radial-gradient(ellipse, transparent 0 7px, var(--edge) 7px 8px);
    opacity: 0.65;
    mask-image: linear-gradient(55deg, transparent 30%, black);
    z-index: -1;
    transform: skew(-28deg);
  }
  .featured.private::after {
    border-radius: 0;
    background:
      repeating-linear-gradient(35deg, transparent 0 14px, var(--edge) 14px 15px),
      repeating-linear-gradient(-35deg, transparent 0 14px, var(--edge) 14px 15px);
    transform: none;
  }
  .featured h3 {
    font-size: 1.65rem;
    margin-top: 18px;
  }
  @media (max-width: 1050px) {
    article {
      grid-template-columns: 1fr 1fr;
      gap: 14px;
    }
    article:not(.featured) .summary {
      grid-column: span 2;
    }
  }
  @media (max-width: 760px) {
    article,
    .featured {
      grid-template-columns: 1fr;
      grid-column: span 2;
    }
    article:not(.featured) .summary {
      grid-column: span 1;
    }
    .tabs button {
      font-size: 0.8rem;
    }
  }
  @media (max-width: 440px) {
    .tabs button {
      font-size: 0.73rem;
    }
    .tabs {
      margin-block: 22px;
      grid-auto-columns: 0.7fr 1fr 1.45fr 1fr;
    }
    .tabs::before {
      display: none;
    }
    .tabs button {
      border-bottom: 2px solid transparent;
    }
    .tabs button[aria-pressed='true'] {
      border-color: var(--accent);
    }
  }
</style>
