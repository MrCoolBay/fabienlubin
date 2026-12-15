<template>
  <!-- Conteneur « fenêtre » : identité visuelle du site (barre à trois pastilles). -->
  <div class="overflow-hidden rounded-xl border border-line bg-surface shadow-2xl shadow-black/40">
    <div class="flex items-center gap-2 border-b border-line bg-surface-2 px-4 py-2.5">
      <span class="h-2.5 w-2.5 rounded-full bg-dot-red" />
      <span class="h-2.5 w-2.5 rounded-full bg-dot-amber" />
      <span class="h-2.5 w-2.5 rounded-full bg-dot-green" />
      <span class="ml-2 min-w-0 truncate font-mono text-xs text-ink-muted">{{ title }}</span>
      <slot name="actions" />
    </div>
    <slot />
  </div>
</template>

<script setup lang="ts">
defineProps<{ title: string }>()
</script>
