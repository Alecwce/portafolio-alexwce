<script lang="ts">
import { MapPin } from '@lucide/svelte';
import { disciplines } from '../lib/data';
import { t, tr } from '../lib/i18n.svelte';
import { SITE_CONFIG as site } from '../lib/siteConfig';
</script>

<section id="arquitectura" class="band">
  <div class="wrap grid lg:grid-cols-[.85fr_1.35fr] gap-12 lg:gap-20 reveal">
    <div>
      <h2>{site.founder}</h2>
      <p class="accent mt-3 font-medium">Founder & AI Product Engineer</p>
      <p class="mt-5">{t('bio')}</p>
      <p class="mt-5 inline-flex items-center gap-2 text-sm">
        <MapPin size={16} />{tr(site.location)}
      </p>
    </div>
    <div>
      <h3 class="mb-6">{t('discipline')}</h3>
      <dl>
        {#each disciplines as [name, tools]}
          <div class="grid sm:grid-cols-[1fr_1.5fr] gap-2">
            <dt>{tr(name)}</dt>
            <dd class="mono muted">{tools}</dd>
          </div>
        {/each}
      </dl>
    </div>
  </div>
</section>

<style>
  dl div {
    border-top: 1px solid var(--line);
    padding: 16px 0;
    align-items: center;
  }
  dt {
    font-weight: 500;
  }
</style>
