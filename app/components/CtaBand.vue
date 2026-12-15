<template>
  <!-- Chemin vers /contact, présent en bas de chaque page. -->
  <section class="reveal-scroll relative overflow-hidden rounded-2xl border border-line bg-surface p-8 sm:p-12">
    <div class="bg-grid pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
    <div class="relative grid grid-cols-1 items-center gap-8 lg:grid-cols-[1fr_auto]">
      <div>
        <h2 class="text-2xl font-semibold sm:text-3xl">{{ title }}</h2>
        <p class="mt-3 max-w-2xl leading-relaxed">{{ text }}</p>
      </div>
      <NuxtLink
        to="/contact"
        class="inline-flex items-center justify-center gap-2 rounded-lg bg-accent-400 px-6 py-3.5 font-mono text-sm font-medium text-canvas transition-colors hover:bg-accent-300"
        data-umami-event="cta-contact"
        :data-umami-event-source="source"
      >
        Parlons de votre projet
        <Icon name="heroicons:arrow-right" class="h-4 w-4" />
      </NuxtLink>
    </div>
  </section>
</template>

<script setup lang="ts">
withDefaults(defineProps<{
  title?: string
  text?: string
  /** Page d'origine, transmise à la mesure d'audience. */
  source: string
}>(), {
  title: 'Un projet que les outils standards ne couvrent pas ?',
  text: 'C\'est exactement le terrain que je préfère. Décrivez le besoin, même flou : je reviens vers vous sous 48 heures ouvrées avec des questions précises.',
})
</script>
