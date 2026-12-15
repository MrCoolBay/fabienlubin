<template>
  <!--
    Une ligne de liste, pas une carte : nom, année et statut sur la première
    ligne, l'accroche dessous. Tout le bloc est cliquable par un lien étiré,
    mais un seul lien est annoncé.
  -->
  <article class="group relative grid grid-cols-1 gap-x-8 gap-y-2 border-t border-line py-6 sm:grid-cols-[14rem_minmax(0,1fr)]">
    <div class="flex items-baseline gap-3 font-mono">
      <h3 class="text-xl font-semibold">
        <NuxtLink
          :to="`/projects/${project.slug}`"
          class="after:absolute after:inset-0 group-hover:underline group-hover:decoration-accent-600 group-hover:decoration-2 group-hover:underline-offset-4"
          :data-umami-event="`projet-${project.slug}`"
        >{{ project.name }}</NuxtLink>
      </h3>
      <span class="text-sm text-ink-muted">{{ project.year }}</span>
    </div>
    <div class="min-w-0">
      <p class="leading-relaxed text-ink">{{ project.tagline }}</p>
      <p class="mt-2 font-mono text-xs text-ink-muted">
        <span :class="project.status === 'En ligne' ? 'text-success' : 'text-accent-800'">{{ project.status.toLowerCase() }}</span>
        · {{ project.stack.slice(0, 4).join(' · ') }}
      </p>
    </div>
  </article>
</template>

<script setup lang="ts">
import type { Project } from '~/data/projects'

defineProps<{ project: Project }>()
</script>
