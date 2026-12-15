<template>
  <header class="pb-12 sm:pb-16">
    <!-- Seul h1 de la page : chaque page en a exactement un. -->
    <PromptHeading :path="path" :level="1">{{ title }}</PromptHeading>
    <p v-if="subtitle" class="mt-6 max-w-2xl text-lg leading-relaxed">{{ subtitle }}</p>
  </header>
</template>

<script setup lang="ts">
defineProps<{
  title: string
  path: string
  subtitle?: string
}>()
</script>
