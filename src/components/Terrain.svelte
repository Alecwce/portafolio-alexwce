<script lang="ts" module>
// Project a wire mesh over the two ridges, keeping the type area quiet.
const point = (i: number, j: number) => {
  const depth = j / 32;
  const x = i * 14 + depth * (i - 52) * 3;
  const hill = (center: number, width: number) => Math.exp(-(((x - center) / width) ** 2));
  const y =
    235 +
    depth * 244 -
    (1 - depth * 0.52) *
      (94 * hill(70 - depth * 170, 180) +
        125 * hill(910 - depth * 290, 213) +
        224 * hill(1510 - depth * 360, 265) +
        16 * Math.sin(x / 72 + depth * 6));
  return [Math.round(x), Math.round(y)];
};
const range = (length: number) => Array.from({ length }, (_, index) => index);
const rows = range(33);
const columns = range(105);
const mesh = rows.map((j) => columns.map((i) => point(i, j).join(',')));
const lines = mesh.map((row) => `M${row.join(' ')}`).join('');
const cross = columns.map((i) => `M${mesh.map((row) => row[i]).join(' ')}`).join('');
</script>

<svg viewBox="0 0 1440 350" preserveAspectRatio="none" aria-hidden="true">
  <defs>
    <linearGradient id="ridge" x2="0" y2="1">
      <stop stop-color="currentColor" />
      <stop offset=".65" stop-color="currentColor" stop-opacity=".58" />
      <stop offset="1" stop-color="currentColor" stop-opacity=".1" />
    </linearGradient>
  </defs>
  <g fill="none" stroke="url(#ridge)">
    <path d={lines} opacity=".65" />
    <path d={cross} opacity=".45" />
  </g>
  {#each [[5, 2], [12, 9], [25, 15], [36, 6], [49, 10], [53, 4], [61, 14], [70, 11], [87, 15], [97, 3], [99, 10], [91, 8]].map( ([x, y]) => point(x, y) ) as [cx, cy]}
    <circle {cx} {cy} r="2.3" fill="var(--accent)" />
  {/each}
</svg>

<style>
  svg {
    position: absolute;
    bottom: 0;
    left: 0;
    width: 100%;
    height: clamp(260px, 26vw, 440px);
    color: light-dark(#2d9ace, #208ae7);
    stroke-width: 0.7;
    opacity: 0.74;
    mask-image: linear-gradient(to right, black, transparent 23%, black 56%);
  }
  circle {
    filter: drop-shadow(0 0 5px var(--accent));
  }
  @media (max-width: 960px) {
    svg {
      height: 310px;
      top: 320px;
      width: 140%;
      left: -24%;
    }
  }
</style>
