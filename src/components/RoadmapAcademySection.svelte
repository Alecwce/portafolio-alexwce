<script lang="ts">
import { ArrowUpRight, GraduationCap, Orbit } from '@lucide/svelte';
import { academy, domains, seasons } from '../lib/data';
import { t, tr } from '../lib/i18n.svelte';

let index = $state(0);
let season = $derived(seasons[index]);
</script>

<section id="roadmap" class="band wash">
  <div class="wrap">
    <div class="reveal">
      <div class="heading flex justify-between items-center flex-wrap gap-5">
        <h2>Roadmap 2027</h2>
        <div
          class="tabs"
          role="group"
          aria-label={t('roadmap')}
          style:--active={index}
          style:--count={seasons.length}
        >
          {#each seasons as _, i}
            <button type="button" aria-pressed={index === i} onclick={() => (index = i)}>
              {t('season')}
              {i + 1}
            </button>
          {/each}
        </div>
      </div>
      <div class="season grid gap-8 items-center" aria-live="polite">
        <div>
          <h3>{tr(season.title)}</h3>
          <span class="mono accent flex items-center gap-2 mt-4">
            <Orbit size={16} />{tr(season.status)}
          </span>
          {#if season.note}<p class="mt-4">{tr(season.note)}</p>{/if}
        </div>
        <ul class="products grid grid-cols-2">
          {#each season.products as name}<li>{name}</li>{/each}
        </ul>
      </div>
    </div>
    <div class="directory reveal">
      <h3>{t('ecosystem')}</h3>
      <ul class="grid lg:grid-cols-2 gap-x-14 mt-7">
        {#each domains as domain}
          <li class="mono flex items-center justify-between gap-2">
            {#if domain.href}
              <a href={domain.href} target="_blank" rel="noreferrer">
                {domain.name}<ArrowUpRight size={14} />
              </a>
              <span class="live">LIVE</span>
            {:else}
              {domain.name}<span>ROADMAP</span>
            {/if}
          </li>
        {/each}
      </ul>
    </div>
    <div class="academy flex flex-wrap items-center justify-between gap-6 reveal">
      <h3 class="flex items-center gap-3">
        <GraduationCap class="accent" size={28} />Ryukami Academy
      </h3>
      <a href={academy.url} target="_blank" rel="noreferrer">
        mise-curso <ArrowUpRight size={16} /><span class="mono live">LIVE</span>
      </a>
      <a href={academy.bloodUrl} target="_blank" rel="noreferrer">
        {academy.next} <ArrowUpRight size={16} /><span class="mono live">LIVE</span>
      </a>
    </div>
  </div>
</section>

<style>
  .tabs {
    width: min(100%, 500px);
  }
  .season {
    grid-template-columns: 34% 1fr;
    padding: clamp(24px, 4vw, 64px);
    border: 1px solid var(--line);
    border-radius: 18px;
    background: radial-gradient(ellipse at 0 0, var(--sky), transparent 75%), var(--surface);
    margin: 45px 0 76px;
  }
  .products li {
    padding: 14px 10px;
    border-bottom: 1px solid var(--line);
    font: 550 1.12rem var(--display);
    letter-spacing: -0.025em;
  }
  .products li:nth-last-child(-n + 2) {
    border-bottom: none;
  }
  .directory li {
    color: var(--sub);
    padding-block: 15px;
    border-bottom: 1px solid var(--line);
    font-size: 0.87rem;
  }
  a {
    display: flex;
    align-items: center;
    gap: 8px;
    color: var(--ink);
  }
  a:hover {
    color: var(--accent);
  }
  .directory span {
    font-size: 0.72rem;
    color: var(--muted);
  }
  .live,
  .directory .live {
    color: var(--live);
  }
  .academy {
    padding: 32px 0;
    border-bottom: 1px solid var(--line);
    margin-top: 30px;
  }
  @media (max-width: 860px) {
    .season {
      grid-template-columns: 1fr;
    }
    .products li {
      font-size: 0.94rem;
      padding: 11px 0;
    }
    .products {
      gap: 0 12px;
    }
  }
  @media (max-width: 480px) {
    .directory li {
      font-size: 0.72rem;
    }
    .directory span {
      font-size: 0.62rem;
    }
    .tabs button {
      font-size: 0.75rem;
    }
    .academy {
      font-size: 0.9rem;
    }
  }
</style>
