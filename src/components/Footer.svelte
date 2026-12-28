<script lang="ts">
import { ArrowUp, ArrowUpRight } from '@lucide/svelte';
import { navigation, projects } from '../lib/data';
import { t } from '../lib/i18n.svelte';
import { SITE_CONFIG as site } from '../lib/siteConfig';
import Brand from './Brand.svelte';

const fields = ['liveUrl', 'repoUrl'] as const;
</script>

<footer>
  <div class="wrap">
    <div class="columns grid gap-9">
      <div>
        <Brand />
        <a class="mt-5" href={site.statusUrl} target="_blank" rel="noreferrer">
          <i class="dot"></i>{t('status')}<ArrowUpRight size={14} />
        </a>
      </div>
      <nav aria-label={site.brand}>
        {#each navigation as [anchor, key]}<a href={'#' + anchor}>{t(key)}</a>{/each}
        <a href="#arquitectura">{t('about')}</a>
        <a href="#contacto">{t('contact')}</a>
      </nav>
      {#each fields as field}
        <div>
          <h3>{t(field === 'liveUrl' ? 'live' : 'open')}</h3>
          {#each projects as item}
            {#if item[field]}<a href={item[field]} target="_blank" rel="noreferrer">
                {item.name}
              </a>{/if}
          {/each}
        </div>
      {/each}
    </div>
    <div class="copyright flex flex-wrap justify-between gap-5 items-center">
      <span>© {new Date().getFullYear()} {site.brand} · {site.founder}</span>
      <a href="#top">{t('back')}<ArrowUp size={16} /></a>
    </div>
  </div>
</footer>

<style>
  footer,
  .copyright {
    border-top: 1px solid var(--line);
    font-size: 0.89rem;
    color: var(--sub);
  }
  .columns {
    grid-template-columns: 1.3fr 0.8fr 1.35fr 1.25fr;
    padding-block: 65px;
  }
  .columns > div:first-child {
    color: var(--ink);
  }
  h3 {
    font-size: 1rem;
    margin-bottom: 12px;
    color: var(--ink);
  }
  a {
    display: flex;
    align-items: center;
    gap: 8px;
    min-height: 31px;
  }
  a:hover {
    color: var(--accent);
  }
  .copyright {
    padding-block: 26px;
  }
  @media (max-width: 920px) {
    .columns {
      grid-template-columns: 1fr 1fr;
    }
  }
  @media (max-width: 560px) {
    .columns {
      grid-template-columns: 1fr;
    }
    .columns nav {
      display: grid;
      grid-template-columns: 1fr 1fr;
    }
  }
</style>
