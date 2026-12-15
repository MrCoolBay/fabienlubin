<template>
  <article class="group relative flex h-full flex-col rounded-xl border border-line bg-surface p-6 transition-colors duration-300 hover:border-accent-400/60">
    <div class="flex items-center justify-between gap-4 font-mono text-xs">
      <span class="min-w-0 text-ink-muted">{{ project.kind }}</span>
      <span class="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-line px-2 py-0.5 whitespace-nowrap text-ink-soft">
        <span class="h-1.5 w-1.5 rounded-full" :class="project.status === 'En ligne' ? 'bg-success' : 'bg-accent-400'" />
        {{ project.status }}
      </span>
    </div>

    <h3 class="mt-5 text-2xl font-semibold">
      <!-- Lien étiré : toute la carte est cliquable, un seul lien annoncé. -->
      <NuxtLink
        :to="`/projects/${project.slug}`"
        class="after:absolute after:inset-0 after:rounded-xl"
        :data-umami-event="`projet-${project.slug}`"
      >
        {{ project.name }}
      </NuxtLink>
    </h3>
    <p class="mt-3 grow leading-relaxed">{{ project.tagline }}</p>

    <ul class="mt-6 flex flex-wrap gap-2" aria-label="Technologies">
      <li
        v-for="tech in project.stack.slice(0, 5)"
        :key="tech"
        class="rounded-sm border border-line bg-surface-2 px-2 py-1 font-mono text-xs text-ink-soft"
      >
        {{ tech }}
      </li>
    </ul>

    <p class="mt-6 inline-flex items-center gap-2 font-mono text-sm text-accent-400">
      Étude de cas
      <Icon name="heroicons:arrow-right" class="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
    </p>
  </article>
</template>

<script setup lang="ts">
import type { Project } from '~/data/projects'

defineProps<{ project: Project }>()
</script>
