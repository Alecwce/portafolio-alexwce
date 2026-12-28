<script lang="ts">
import { X } from '@lucide/svelte';
import type { Snippet } from 'svelte';
import { t } from '../lib/i18n.svelte';

let {
  label,
  children,
  drawer = false,
}: { label: string; children: Snippet; drawer?: boolean } = $props();
let dialog: HTMLDialogElement;
export function open() {
  dialog.showModal();
}
export function close() {
  dialog.close();
}

function dismiss(node: HTMLDialogElement) {
  const outside = (event: MouseEvent) => {
    if (event.target === node) close();
  };
  node.addEventListener('click', outside);
  return () => node.removeEventListener('click', outside);
}
</script>

<dialog
  bind:this={dialog}
  {@attach dismiss}
  class={{ drawer }}
  closedby="any"
  aria-label={label}
  oncancel={(event) => {
    event.preventDefault();
    close();
  }}
>
  <div class="p-6 sm:p-8">
    <div class="flex items-start justify-between gap-5 mb-5">
      <h3>{label}</h3>
      <button class="icon-btn -mt-1 shrink-0" type="button" onclick={close} aria-label={t('close')}>
        <X size={20} />
      </button>
    </div>
    {@render children()}
  </div>
</dialog>

<style>
  .drawer {
    margin: 12px 12px auto auto;
    width: min(360px, 94%);
  }
</style>
