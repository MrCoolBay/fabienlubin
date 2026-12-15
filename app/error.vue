<template>
  <NuxtLayout>
    <main class="grid grid-cols-1 items-start gap-14 py-6 lg:grid-cols-2">
      <div>
        <!-- Le chemin est rendu par interpolation Vue : échappé, jamais du HTML. -->
        <p class="font-mono text-sm break-all text-ink-muted">
          <span class="text-accent-700">/</span>FabienLubin<span class="text-accent-700">&gt;</span> cd {{ path }}
        </p>
        <p class="mt-2 font-mono text-sm text-danger">{{ message }}</p>
        <h1 class="mt-8 font-mono text-7xl font-bold text-ink">{{ error.statusCode }}</h1>
        <p class="mt-6 max-w-md text-lg leading-relaxed">{{ description }}</p>

        <div class="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4 font-mono text-sm">
          <!--
            Un simple <NuxtLink to="/"> ne suffit pas : tant que `clearError()`
            n'a pas été appelé, Nuxt reste sur la page d'erreur. Le `href` est
            conservé (clic milieu, nouvel onglet) et `@click.prevent` prend le
            relais pour la navigation normale.
          -->
          <NuxtLink
            to="/"
            class="bg-ink px-5 py-3 font-semibold text-paper hover:bg-ink-soft"
            @click.prevent="goTo('/')"
          >retour à l'accueil</NuxtLink>
          <NuxtLink to="/projects" class="link" @click.prevent="goTo('/projects')">voir les projets</NuxtLink>
        </div>
      </div>

      <!-- Easter egg : en attendant de retrouver son chemin, une partie de Snake. -->
      <div>
        <SnakeGame v-if="playing" />
        <div v-else class="mx-auto flex aspect-square w-full max-w-[400px] items-center justify-center border border-line">
          <button
            type="button"
            class="cursor-pointer border border-line-strong px-5 py-3 font-mono text-sm text-ink hover:border-ink"
            data-umami-event="snake"
            @click="playing = true"
          >./snake --start</button>
        </div>
        <p class="mt-3 text-center font-mono text-xs text-ink-muted">les flèches pour jouer</p>
      </div>
    </main>
  </NuxtLayout>
</template>

<script setup>
const props = defineProps({
  error: { type: Object, required: true },
})

/**
 * Messages issus d'une liste blanche : `error.message` peut contenir des
 * détails internes au serveur et ne doit jamais être rendu tel quel.
 */
const MESSAGES = {
  404: 'no such file or directory',
  403: 'permission denied',
  500: 'internal server error',
}

const DESCRIPTIONS = {
  404: 'Cette page n\'existe pas ou a été déplacée.',
  403: 'Vous n\'avez pas les permissions nécessaires pour accéder à cette ressource.',
  500: 'Une erreur est survenue sur le serveur. Merci de réessayer dans un instant.',
}

const message = computed(() => MESSAGES[props.error.statusCode] ?? 'unexpected error')
const description = computed(() => DESCRIPTIONS[props.error.statusCode] ?? 'Une erreur inattendue s\'est produite.')

useSeoMeta({ title: () => `Erreur ${props.error.statusCode}`, robots: 'noindex, follow' })

const playing = ref(false)
// Borné : une URL forgée très longue ne doit pas déformer la page.
const path = useRoute().path.slice(0, 80)
const goTo = path => clearError({ redirect: path })
</script>
