<script lang="ts">
import { ArrowRight, ArrowUpRight, FlaskConical } from '@lucide/svelte';
import { t } from '../lib/i18n.svelte';
import { SITE_CONFIG as site } from '../lib/siteConfig';
import Showcase from './Showcase.svelte';
import Terrain from './Terrain.svelte';

const demos = site.mode === 'demos';
let title = $derived(t(demos ? 'demoTitle' : 'quoteTitle'));
let lines = $derived(title.split('\n'));
</script>

<section id="top" class="relative isolate overflow-hidden">
  <div class="grid-paper absolute inset-0 -z-10"></div>
  <Terrain />
  <div class="wrap relative grid items-center">
    <div>
      <h1 aria-label={title.replaceAll('\n', ' ')}>
        {#each lines as line, i}
          <span class="block">
            {#if i % 2}{line.slice(0, line.lastIndexOf(' '))}
              <span class="accent">{line.slice(line.lastIndexOf(' ') + 1)}</span>{:else}{line}{/if}
          </span>
        {/each}
      </h1>
      <p>{t('lead')}</p>
      <div class="actions flex items-center flex-wrap gap-3">
        <a class="btn primary" href={demos ? '#proyectos' : '#cotizador'}>
          {t(demos ? 'explore' : 'request')}<ArrowRight size={18} />
        </a>
        <a class="btn" href="#laboratorio"><FlaskConical size={18} />{t('seeLab')}</a>
      </div>
      <div class="meta flex items-center flex-wrap">
        <span>{site.founder}<span class="role"> · Founder & AI Product Engineer</span></span>
        <a
          href={site.statusUrl}
          class="inline-flex items-center gap-2"
          target="_blank"
          rel="noreferrer"
        >
          <i class="dot"></i>{t('status')}<ArrowUpRight size={14} />
        </a>
      </div>
    </div>
    <Showcase />
  </div>
</section>

<style>
  section {
    background:
      radial-gradient(ellipse at 83% 65%, var(--sky), transparent 52%),
      radial-gradient(ellipse at 99% 95%, var(--sky), transparent 28%);
  }
  .grid-paper {
    opacity: 0.34;
    mask-image: linear-gradient(95deg, transparent 2%, #0003 30%, black);
  }
  .wrap {
    grid-template-columns: 1fr 0.94fr;
    gap: 4%;
    padding-block: clamp(76px, 7.7vw, 124px) clamp(90px, 9vw, 152px);
  }
  h1 {
    font-size: clamp(2.7rem, 4.68vw, 4.17rem);
    letter-spacing: -0.055em;
    line-height: 1.07;
    font-weight: 700;
  }
  p {
    font-size: clamp(1.04rem, 1.37vw, 1.21rem);
    max-width: 48ch;
    margin-block: 24px 30px;
    line-height: 1.55;
  }
  .btn {
    min-height: 50px;
    padding-inline: 21px;
    font-size: 1rem;
    gap: 10px;
  }
  .meta {
    margin-top: 27px;
    gap: 15px;
    font-size: 0.875rem;
    color: var(--sub);
  }
  .meta > span {
    border-right: 1px solid var(--edge);
    padding-right: 15px;
  }
  .meta a:hover {
    color: var(--accent);
  }
  @media (min-width: 961px) and (max-width: 1120px) {
    .wrap {
      width: 93%;
      gap: 3%;
    }
  }
  @media (max-width: 960px) {
    .wrap {
      grid-template-columns: 100%;
      max-width: 620px;
      gap: 46px;
      padding-block: 60px 75px;
    }
    h1 {
      font-size: clamp(2.1rem, 8.9vw, 4.15rem);
    }
  }
  @media (max-width: 520px) {
    .wrap {
      padding-block: 44px 56px;
      gap: 36px;
    }
    h1 {
      font-size: 10.2vw;
    }
    p {
      margin: 19px 0 23px;
      font-size: 1rem;
    }
    .btn {
      font-size: clamp(0.78rem, 3.65vw, 0.94rem);
      padding-inline: 3%;
      gap: 6px;
      min-height: 46px;
    }
    .actions {
      gap: 8px;
    }
    .meta {
      margin-top: 20px;
      font-size: 0.8rem;
      gap: 10px;
    }
    .meta > span {
      padding-right: 10px;
    }
  }
  @media (max-width: 1190px) {
    .role {
      display: none;
    }
  }
  @media (max-width: 350px) {
    .btn {
      flex: 1;
      padding-inline: 4px;
      font-size: 0.75rem;
    }
    .btn :global(svg) {
      display: none;
    }
    .meta {
      font-size: 0.73rem;
    }
    .actions {
      gap: 5px;
    }
  }
</style>
