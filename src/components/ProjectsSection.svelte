<script lang="ts">
import { ArrowUpRight, FileText, GitBranch, X } from 'lucide-svelte';
import { PROJECTS, type ProjectCategory, type ProjectItem } from '../lib/data';
import { i18n, t } from '../lib/i18n.svelte';

type FilterValue = 'all' | ProjectCategory;

let activeFilter = $state<FilterValue>('all');
let selectedProject = $state<ProjectItem | null>(null);
let dialogEl: HTMLDialogElement | undefined;

const filtered = $derived(
  activeFilter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.category === activeFilter),
);

function openBrief(project: ProjectItem): void {
  selectedProject = project;
  dialogEl?.showModal();
}

function closeBrief(): void {
  dialogEl?.close();
  selectedProject = null;
}

function handleBackdropClick(event: MouseEvent): void {
  if (event.target === dialogEl) {
    closeBrief();
  }
}
</script>

<section id="proyectos" class="py-16 sm:py-24 border-b border-[var(--border-hairline)]">
  <div class="max-w-6xl mx-auto px-4 sm:px-6 space-y-10">
    <div class="flex flex-col md:flex-row md:items-end justify-between gap-6">
      <div class="space-y-3 max-w-2xl">
        <h2 class="text-2xl sm:text-4xl font-bold text-[var(--text-primary)]">
          {t('projects.heading')}
        </h2>
        <p class="text-sm sm:text-base text-[var(--text-secondary)]">
          {t('projects.subtitle')}
        </p>
      </div>

      <div class="flex flex-wrap gap-2" role="group" aria-label={t('projects.heading')}>
        {#each [
          { value: 'all', label: t('projects.filterAll') },
          { value: 'systems', label: t('projects.filterSystems') },
          { value: 'demos', label: t('projects.filterDemos') },
          { value: 'mobile', label: t('projects.filterMobile') },
        ] as filter}
          <button
            type="button"
            onclick={() => (activeFilter = filter.value as FilterValue)}
            aria-pressed={activeFilter === filter.value}
            class="px-3.5 py-1.5 rounded-lg text-xs font-medium border transition-colors {activeFilter ===
            filter.value
              ? 'bg-[var(--accent)] text-[var(--accent-ink)] border-[var(--accent)] font-semibold'
              : 'bg-[var(--bg-surface)] text-[var(--text-secondary)] border-[var(--border-hairline)] hover:text-[var(--text-primary)]'}"
          >
            {filter.label}
          </button>
        {/each}
      </div>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
      {#each filtered as project (project.id)}
        <article
          class="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 flex flex-col justify-between gap-6 hover:border-[var(--border-strong)] transition-colors {project.featured &&
          activeFilter === 'all'
            ? 'md:col-span-1'
            : ''}"
        >
          <div class="space-y-4">
            <div class="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
              <span class="text-[var(--accent)] font-medium">
                {project.status[i18n.lang]}
              </span>
              <span class="text-[var(--text-muted)]">{project.year}</span>
            </div>

            <div>
              <h3 class="text-xl font-bold text-[var(--text-primary)]">{project.name}</h3>
              <p class="text-sm text-[var(--text-secondary)] leading-relaxed mt-2">
                {project.summary[i18n.lang]}
              </p>
            </div>

            <div class="text-xs font-mono text-[var(--text-primary)] py-2 border-y border-[var(--border-hairline)]">
              {project.metric[i18n.lang]}
            </div>

            <div class="flex flex-wrap gap-1.5">
              {#each project.stack as tech}
                <span class="px-2 py-0.5 rounded border border-[var(--border-hairline)] bg-[var(--bg-elevated)] text-xs font-mono text-[var(--text-secondary)]">
                  {tech}
                </span>
              {/each}
            </div>
          </div>

          <div class="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              onclick={() => openBrief(project)}
              class="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--text-primary)] hover:text-[var(--accent)] transition-colors"
            >
              <FileText size={14} />
              <span>{t('projects.inspect')}</span>
            </button>

            {#if project.liveUrl}
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent)] hover:underline"
              >
                <span>{t('projects.liveDemo')}</span>
                <ArrowUpRight size={14} />
              </a>
            {/if}

            {#if project.repoUrl}
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center gap-1.5 text-xs font-mono text-[var(--text-secondary)] hover:text-[var(--text-primary)] ml-auto"
              >
                <GitBranch size={13} />
                <span>{t('projects.repo')}</span>
              </a>
            {/if}
          </div>
        </article>
      {/each}
    </div>
  </div>
</section>

<dialog
  bind:this={dialogEl}
  onclick={handleBackdropClick}
  onclose={() => (selectedProject = null)}
  aria-labelledby="project-brief-title"
  class="m-auto w-[min(92vw,38rem)] rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)] p-0 shadow-2xl"
>
  {#if selectedProject}
    <div class="p-6 space-y-5">
      <div class="flex items-start justify-between gap-4 border-b border-[var(--border-hairline)] pb-4">
        <div>
          <h3 id="project-brief-title" class="text-xl font-bold text-[var(--text-primary)]">
            {selectedProject.name}
          </h3>
          <p class="text-xs font-mono text-[var(--accent)] mt-1">
            {selectedProject.status[i18n.lang]} · {selectedProject.year}
          </p>
        </div>
        <button
          type="button"
          onclick={closeBrief}
          aria-label={t('projects.dialogClose')}
          class="p-1.5 rounded-lg border border-[var(--border-hairline)] hover:bg-[var(--bg-elevated)] text-[var(--text-secondary)]"
        >
          <X size={16} />
        </button>
      </div>

      <p class="text-sm leading-relaxed text-[var(--text-secondary)]">
        {selectedProject.summary[i18n.lang]}
      </p>

      <div class="space-y-2">
        <h4 class="text-xs font-mono font-semibold text-[var(--text-primary)]">
          {t('projects.dialogStack')}
        </h4>
        <ul class="space-y-2 text-sm text-[var(--text-secondary)] list-disc pl-5">
          {#each selectedProject.details[i18n.lang] as bullet}
            <li>{bullet}</li>
          {/each}
        </ul>
      </div>

      <div class="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[var(--border-hairline)]">
        <div class="flex flex-wrap gap-3">
          {#if selectedProject.liveUrl}
            <a
              href={selectedProject.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[var(--accent)] text-[var(--accent-ink)] text-xs font-semibold"
            >
              <span>{t('projects.liveDemo')}</span>
              <ArrowUpRight size={14} />
            </a>
          {/if}
          {#if selectedProject.repoUrl}
            <a
              href={selectedProject.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[var(--border-hairline)] text-xs font-mono text-[var(--text-primary)]"
            >
              <GitBranch size={14} />
              <span>{t('projects.repo')}</span>
            </a>
          {/if}
        </div>
        <button
          type="button"
          onclick={closeBrief}
          class="px-3.5 py-2 rounded-lg text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
        >
          {t('projects.dialogClose')}
        </button>
      </div>
    </div>
  {/if}
</dialog>
