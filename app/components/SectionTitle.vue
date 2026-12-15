<template>
  <div class="max-w-3xl">
    <p class="font-mono text-xs tracking-[0.2em] text-accent-400 uppercase">
      <span class="text-ink-muted">{{ index }} /</span> {{ eyebrow }}
    </p>
    <h2 class="mt-3 text-3xl font-semibold sm:text-4xl">
      <slot />
    </h2>
    <p v-if="lead" class="mt-4 text-lg leading-relaxed">{{ lead }}</p>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  /** Numéro de section, façon sommaire : « 01 ». */
  index: string
  eyebrow: string
  lead?: string
}>()
</script>
