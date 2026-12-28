<script lang="ts">
import EngineeringAboutSection from './components/EngineeringAboutSection.svelte';
import Footer from './components/Footer.svelte';
import Header from './components/Header.svelte';
import Hero from './components/Hero.svelte';
import ProjectsLabSection from './components/ProjectsLabSection.svelte';
import QuoteContactSection from './components/QuoteContactSection.svelte';
import RoadmapAcademySection from './components/RoadmapAcademySection.svelte';
import SolutionsSection from './components/SolutionsSection.svelte';
import { t } from './lib/i18n.svelte';
</script>

<a
  href="#contenido"
  class="sr-only focus:not-sr-only focus:fixed focus:z-50 focus:p-4 focus:bg-[var(--surface)]"
>
  {t('skip')}
</a>
<Header />
<main id="contenido">
  <Hero />
  <SolutionsSection />
  <ProjectsLabSection />
  <RoadmapAcademySection />
  <EngineeringAboutSection />
  <QuoteContactSection />
</main>
<Footer />
