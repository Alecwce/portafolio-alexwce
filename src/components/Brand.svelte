<script lang="ts">
import { SITE_CONFIG } from '../lib/siteConfig';
import { themeState } from '../lib/theme.svelte';
</script>

<a href="#top" class="flex items-center gap-2">
  <img
    src={themeState.isDark ? '/brand/ryukami-logo-dark.webp' : '/brand/ryukami-logo-light.webp'}
    width="43"
    height="43"
    alt=""
  />
  {SITE_CONFIG.brand}
</a>

<style>
  a {
    font: 700 1.32rem var(--display);
    letter-spacing: -0.055em;
    white-space: nowrap;
  }
  @media (max-width: 520px) {
    a {
      font-size: 1.09rem;
      gap: 3px;
    }
    img {
      width: 34px;
    }
  }
</style>
