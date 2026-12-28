<script lang="ts">
import { themeState } from '../lib/theme.svelte';
</script>

<svg aria-hidden="true" viewBox="0 0 360 300" fill="none">
  <defs>
    <linearGradient id="pane" x1="0" y1="0" x2="1" y2="1">
      <stop stop-color="var(--accent)" stop-opacity=".16" />
      <stop offset=".5" stop-color="var(--surface)" />
      <stop offset="1" stop-color="var(--accent)" stop-opacity=".31" />
    </linearGradient>
    <pattern id="isometric" width="56" height="32" patternUnits="userSpaceOnUse">
      <path d="M0 0 56 32M56 0 0 32" stroke="currentColor" stroke-width=".6" />
    </pattern>
    <path
      id="sheet"
      d="M-105 5Q-114 0 -105 -5L-8 -60Q0 -64 8 -60L105 -5Q114 0 105 5L8 60Q0 64 -8 60Z"
    />
  </defs>
  <g transform="translate(180,105)" stroke="currentColor" stroke-width=".85">
    <rect
      x="-210"
      y="-48"
      width="420"
      height="252"
      fill="url(#isometric)"
      stroke="none"
      opacity=".19"
    />
    <path d="M-110 -40V144M0 -97V190M110 -40V144" stroke-dasharray="3 6" opacity=".6" />
    {#each [86, 43, 0] as y}
      <g transform={'translate(0 ' + y + ')'}>
        <use href="#sheet" y="6" fill="var(--tint)" opacity=".7" />
        <use href="#sheet" fill="url(#pane)" />
        <use href="#sheet" fill="url(#isometric)" opacity=".22" />
        <path d="M-108 1 -169 36M108 1 169 36" opacity=".6" />
        <circle cx="0" cy="63" r="2" fill="currentColor" />
        <circle cx="108" cy="1" r="2" fill="currentColor" />
        <circle cx="-108" cy="1" r="2" fill="currentColor" />
      </g>
    {/each}
    <image
      href={themeState.isDark ? '/brand/ryukami-logo-dark.webp' : '/brand/ryukami-logo-light.webp'}
      x="-48"
      y="-48"
      width="96"
      height="96"
      transform="matrix(.94 .53 -.94 .53 0 0)"
    />
  </g>
</svg>

<style>
  svg {
    margin-top: 30px;
    width: min(360px, 100%);
    color: var(--accent);
    mask-image: radial-gradient(ellipse, black 45%, transparent 73%);
  }
  @media (max-width: 960px), (max-height: 760px) {
    svg {
      display: none;
    }
  }
</style>
