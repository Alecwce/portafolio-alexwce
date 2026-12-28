<script lang="ts">
import { ArrowUpRight, Menu, Moon, Sun } from '@lucide/svelte';
import { navigation } from '../lib/data';
import { i18n, t } from '../lib/i18n.svelte';
import { SITE_CONFIG } from '../lib/siteConfig';
import { themeState } from '../lib/theme.svelte';
import Brand from './Brand.svelte';
import Modal from './Modal.svelte';

let drawer: Modal;
let themeLabel = $derived(t(themeState.isDark ? 'light' : 'dark'));
</script>

{#snippet links()}
  {#each navigation as [anchor, key]}
    <a href={'#' + anchor} onclick={() => drawer.close()}>
      {t(key)}{#if key === 'quote'}<ArrowUpRight size={15} />{/if}
    </a>
  {/each}
{/snippet}
<header class="sticky top-0 z-40 backdrop-blur-xl">
  <div class="wrap flex items-center justify-between">
    <Brand />
    <nav aria-label={t('nav')} class="desktop flex items-center">{@render links()}</nav>
    <div class="flex items-center gap-1 sm:gap-3">
      <button
        type="button"
        class="language mono"
        onclick={() => i18n.toggle()}
        aria-label={i18n.lang === 'es'
          ? 'ES / EN · Switch to English'
          : 'ES / EN · Cambiar a español'}
      >
        <span class={{ current: i18n.lang === 'es' }}>ES</span><span aria-hidden="true">
          /
        </span><span class={{ current: i18n.lang === 'en' }}>EN</span>
      </button>
      <span class="divider"></span>
      <button
        type="button"
        class="icon-btn"
        onclick={() => themeState.toggle()}
        aria-label={themeLabel}
        title={themeLabel}
      >
        {#if themeState.isDark}<Sun size={20} />{:else}<Moon size={19} />{/if}
      </button>
      <button
        type="button"
        class="icon-btn mobile"
        onclick={() => drawer.open()}
        aria-label={t('menu')}
        aria-haspopup="dialog"
      >
        <Menu size={22} />
      </button>
    </div>
  </div>
</header>
<Modal bind:this={drawer} label={SITE_CONFIG.brand} drawer>
  <nav aria-label={t('nav')}>{@render links()}</nav>
</Modal>

<style>
  header {
    background: color-mix(in srgb, var(--canvas) 84%, transparent);
    border-bottom: 1px solid var(--line);
  }
  .wrap {
    height: 76px;
  }
  .desktop {
    gap: clamp(20px, 2.5vw, 42px);
  }
  nav a {
    display: flex;
    align-items: center;
    gap: 4px;
    color: var(--sub);
    font-size: 0.96rem;
    font-weight: 500;
    padding: 12px 0;
  }
  nav a:hover,
  .current {
    color: var(--accent);
  }
  .language {
    display: flex;
    align-items: center;
    gap: 7px;
    font-size: 0.83rem;
    color: var(--muted);
    min-height: 40px;
  }
  .divider {
    height: 18px;
    width: 1px;
    background: var(--edge);
    margin-left: 6px;
  }
  .mobile {
    display: none;
  }
  @media (max-width: 960px) {
    .desktop {
      display: none;
    }
    .mobile {
      display: flex;
    }
    .wrap {
      height: 66px;
    }
  }
  @media (max-width: 480px) {
    .language {
      gap: 3px;
      font-size: 0.76rem;
    }
    .divider {
      display: none;
    }
    .icon-btn {
      width: 31px;
    }
  }
</style>
