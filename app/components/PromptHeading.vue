<template>
  <!--
    Titre au format du monogramme : `/FabienLubin/<chemin>>` puis une phrase.
    Mobile d'abord : l'invite occupe sa propre ligne, plus petite, au-dessus
    du titre ; elle ne passe sur la même ligne qu'à partir de `md`. Une invite
    longue sur une seule ligne élargirait la page sur téléphone (un mot
    monospace ne se coupe pas), d'où `overflow-wrap:anywhere` en filet.
  -->
  <component
    :is="level === 1 ? 'h1' : 'h2'"
    :class="level === 1
      ? 'text-3xl leading-tight font-semibold sm:text-4xl md:text-5xl'
      : 'text-2xl leading-snug font-semibold md:text-3xl'"
  >
    <span class="mb-1 block text-base font-bold [overflow-wrap:anywhere] text-ink-muted sm:text-lg md:mb-0 md:inline md:text-[length:inherit]"><span class="text-accent-700">/</span>FabienLubin<template v-if="path">/{{ path }}</template><span class="text-accent-700">&gt;</span></span>
    <span class="hidden md:inline">{{ ' ' }}</span><slot />
  </component>
</template>

<script setup lang="ts">
withDefaults(defineProps<{
  /** Segment après le monogramme : `projets` donne `/FabienLubin/projets>`. */
  path?: string
  level?: 1 | 2
}>(), { path: '', level: 2 })
</script>
