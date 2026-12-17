<script lang="ts">
import ArchitectureLedger from './components/ArchitectureLedger.svelte';
import Header from './components/Header.svelte';
import Hero from './components/Hero.svelte';
import ProjectsSection from './components/ProjectsSection.svelte';
import ServicesContact from './components/ServicesContact.svelte';
import { t } from './lib/i18n.svelte';
</script>

<div class="min-h-[100dvh] flex flex-col">
  <Header />

  <main id="contenido" class="flex-1">
    <Hero />
    <ProjectsSection />
    <ArchitectureLedger />
    <ServicesContact />
  </main>

  <footer class="border-t border-[var(--border-hairline)] py-8">
    <div class="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[var(--text-muted)]">
      <p>{t('footer.copy')}</p>
      <p class="font-mono">ryukamilabs.com · Rust · Svelte 5 · Zero-Trust</p>
    </div>
  </footer>
</div>
