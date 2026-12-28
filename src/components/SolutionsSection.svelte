<script lang="ts">
import { ArrowDownRight, Plus } from '@lucide/svelte';
import { expansion, services } from '../lib/data';
import { t, tr } from '../lib/i18n.svelte';
import { quoteState } from '../lib/quoteState.svelte';
import StackDiagram from './StackDiagram.svelte';
</script>

<section id="soluciones" class="band wash">
  <div class="wrap">
    <div class="layout reveal">
      <div class="intro">
        <h2>{t('solutionsTitle')}</h2>
        <p class="mt-5">{t('readyText')}</p>
        <StackDiagram />
      </div>
      <div>
        <h3 class="flex items-center gap-3"><span class="dot"></span>{t('ready')}</h3>
        {#each services as service}
          <article>
            <service.icon class="accent" size={23} />
            <div>
              <h4>{tr(service.title)}</h4>
              <p class="mt-2 text-[.94rem]">{tr(service.body)}</p>
            </div>
            <button type="button" class="link" onclick={() => quoteState.selectService(service.id)}>
              {t('want')}<ArrowDownRight size={16} />
            </button>
          </article>
        {/each}
      </div>
    </div>
    <div class="layout expansion reveal">
      <div>
        <h3>{t('expansion')}</h3>
        <p class="mt-3">{t('scope')}</p>
      </div>
      <ul class="grid sm:grid-cols-2 gap-x-8 gap-y-4">
        {#each expansion as item}
          <li class="flex items-center gap-3"><Plus size={16} class="muted" />{tr(item)}</li>
        {/each}
      </ul>
    </div>
  </div>
</section>

<style>
  .layout {
    display: grid;
    grid-template-columns: 32% 61%;
    justify-content: space-between;
    align-items: start;
  }
  .intro {
    position: sticky;
    top: 120px;
  }
  h2 {
    max-width: 12ch;
  }
  .intro p {
    font-size: 1.1rem;
  }
  h3 {
    font-size: 1.35rem;
    margin: 7px 0 22px;
  }
  article {
    display: grid;
    grid-template-columns: auto 1fr auto;
    column-gap: 20px;
    align-items: start;
    border-top: 1px solid var(--line);
    padding-block: 26px;
  }
  h4 {
    font-size: 1.19rem;
    letter-spacing: -0.025em;
  }
  button {
    margin-top: -6px;
  }
  .expansion {
    margin-top: 42px;
    border-top: 1px solid var(--line);
    padding-top: 42px;
  }
  .expansion h3 {
    margin: 0;
  }
  li {
    color: var(--sub);
  }
  @media (max-width: 960px) {
    .layout {
      grid-template-columns: 1fr;
      gap: 28px;
    }
    .intro {
      position: static;
    }
    h2 {
      max-width: none;
    }
  }
  @media (max-width: 620px) {
    article {
      grid-template-columns: auto 1fr;
      gap: 12px;
    }
    button {
      grid-column: 2;
      justify-self: start;
    }
  }
</style>
