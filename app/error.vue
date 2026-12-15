<template>
  <NuxtLayout>
    <main class="mx-auto grid grid-cols-1 max-w-5xl items-center gap-12 py-10 lg:grid-cols-[1fr_1fr]">
      <div class="reveal">
        <p class="font-mono text-sm text-ink-muted"><span class="text-signal-400">~/</span>{{ error.statusCode }}</p>
        <h1 class="mt-4 font-mono text-7xl font-bold text-accent-400">{{ error.statusCode }}</h1>
        <p class="mt-6 font-mono text-sm">
          <span class="text-danger">throw new</span>
          <span class="text-accent-400"> Error</span>(<span class="text-success">{{ message }}</span>)
        </p>
        <p class="mt-6 max-w-md text-lg leading-relaxed">{{ description }}</p>

        <div class="mt-9 flex flex-wrap gap-3">
          <!--
            Un simple <NuxtLink to="/"> ne suffit pas : tant que `clearError()`
            n'a pas été appelé, Nuxt reste sur la page d'erreur. Le `href` est
            conservé (clic milieu, nouvel onglet) et `@click.prevent` prend le
            relais pour la navigation normale.
          -->
          <NuxtLink
            to="/"
            class="inline-flex items-center gap-2 rounded-lg bg-accent-400 px-5 py-3 font-mono text-sm font-medium text-canvas hover:bg-accent-300"
            @click.prevent="goTo('/')"
          >
            cd ~
          </NuxtLink>
          <NuxtLink
            to="/projects"
            class="inline-flex items-center gap-2 rounded-lg border border-line-strong px-5 py-3 font-mono text-sm text-ink hover:border-accent-400 hover:text-accent-400"
            @click.prevent="goTo('/projects')"
          >
            ls ~/projects
          </NuxtLink>
        </div>
      </div>

      <!-- Easter egg : en attendant de retrouver son chemin, une partie de Snake. -->
      <div class="reveal" style="--delay: 120ms">
        <AppWindow title="snake.ts — les flèches pour jouer">
          <SnakeGame v-if="playing" />
          <div v-else class="flex aspect-square max-h-[400px] w-full items-center justify-center bg-canvas">
            <button
              type="button"
              class="rounded-lg border border-line-strong px-5 py-3 font-mono text-sm text-ink hover:border-accent-400 hover:text-accent-400"
              data-umami-event="snake"
              @click="playing = true"
            >
              ./snake --start
            </button>
          </div>
        </AppWindow>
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
  404: '\'page not found\'',
  403: '\'forbidden\'',
  500: '\'internal server error\'',
}

const DESCRIPTIONS = {
  404: 'Cette page n\'existe pas ou a été déplacée.',
  403: 'Vous n\'avez pas les permissions nécessaires pour accéder à cette ressource.',
  500: 'Une erreur est survenue sur le serveur. Merci de réessayer dans un instant.',
}

const message = computed(() => MESSAGES[props.error.statusCode] ?? '\'unexpected error\'')
const description = computed(() => DESCRIPTIONS[props.error.statusCode] ?? 'Une erreur inattendue s\'est produite.')

useSeoMeta({ title: () => `Erreur ${props.error.statusCode}`, robots: 'noindex, follow' })

const playing = ref(false)
const goTo = path => clearError({ redirect: path })
</script>
