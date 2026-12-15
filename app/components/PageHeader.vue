<template>
  <header class="reveal pb-14">
    <p class="font-mono text-sm text-ink-muted">
      <span class="text-signal-400">~/</span>{{ path }}
    </p>
    <!-- Seul h1 de la page : chaque page en a exactement un. -->
    <h1 class="mt-4 max-w-4xl text-4xl font-semibold sm:text-5xl lg:text-6xl">{{ title }}</h1>
    <p v-if="subtitle" class="mt-6 max-w-2xl text-lg leading-relaxed">{{ subtitle }}</p>
    <div class="mt-8">
      <AvailabilityPill />
    </div>
  </header>
</template>

<script setup lang="ts">
defineProps<{
  title: string
  /** Chemin affiché au-dessus du titre, façon invite de terminal. */
  path: string
  subtitle?: string
}>()
</script>
