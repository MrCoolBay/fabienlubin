<template>
  <!-- Rien à afficher si l'API GitHub est indisponible : le bloc se masque
       plutôt que de laisser un vide ou un message d'erreur. -->
  <div v-if="data" class="grid grid-cols-1 gap-10 lg:grid-cols-[16rem_minmax(0,1fr)]">
    <div>
      <dl class="grid grid-cols-2 gap-x-6 gap-y-4 font-mono">
        <div v-for="stat in stats" :key="stat.label">
          <dt class="text-xs text-ink-muted">{{ stat.label }}</dt>
          <dd class="text-2xl font-semibold text-ink">{{ stat.value }}</dd>
        </div>
      </dl>
      <ul v-if="data.languages.length" class="mt-6 flex flex-wrap gap-x-4 gap-y-1 font-mono text-xs" aria-label="Langages utilisés">
        <li v-for="language in data.languages" :key="language" class="flex items-center gap-1.5">
          <span class="h-2 w-2 rounded-full" :style="{ backgroundColor: colorFor(language) }" />
          {{ language }}
        </li>
      </ul>
    </div>

    <div class="min-w-0">
      <ul v-if="data.topRepos.length" class="divide-y divide-line border-y border-line">
        <li v-for="repo in data.topRepos" :key="repo.name" class="py-3">
          <a
            :href="repo.url"
            target="_blank"
            rel="noopener noreferrer"
            class="group flex flex-wrap items-baseline gap-x-3 gap-y-1 font-mono text-sm"
            data-umami-event="sortie-github-repo"
          >
            <span class="font-semibold text-ink group-hover:underline">{{ repo.name }}</span>
            <span v-if="repo.language" class="text-xs text-ink-muted">{{ repo.language }}</span>
            <span v-if="repo.stars" class="text-xs text-ink-muted">★ {{ repo.stars }}</span>
          </a>
          <p v-if="repo.description" class="mt-1 text-sm leading-relaxed">{{ repo.description }}</p>
        </li>
      </ul>
      <a
        :href="data.url"
        target="_blank"
        rel="noopener noreferrer"
        class="link mt-4 inline-block font-mono text-sm"
        data-umami-event="social-github"
      >github.com/{{ data.login }} ↗</a>
    </div>
  </div>
</template>

<script setup>
// Rendu côté serveur puis hydraté : le panneau est dans le HTML initial, donc
// visible sans JavaScript et indexable.
const { data } = await useFetch('/api/github')

const stats = computed(() => data.value
  ? [
      { label: 'dépôts publics', value: data.value.repos },
      { label: 'abonnés', value: data.value.followers },
      { label: 'langages', value: data.value.languages.length },
      { label: 'depuis', value: data.value.since },
    ]
  : [])

/**
 * Couleurs officielles GitHub par langage. Exception assumée à la règle
 * « jetons uniquement » : ce sont des données (l'identité de chaque langage
 * sur GitHub), pas des choix de charte.
 */
const LANGUAGE_COLORS = {
  Rust: '#dea584',
  Python: '#3572A5',
  Lua: '#000080',
  Kotlin: '#A97BFF',
  HCL: '#844FBA',
  Shell: '#89e051',
  Vue: '#41b883',
  TypeScript: '#3178c6',
  JavaScript: '#f1e05a',
  PHP: '#4F5D95',
  CSS: '#663399',
  HTML: '#e34c26',
  Dockerfile: '#384d54',
}

function colorFor(language) {
  return LANGUAGE_COLORS[language] ?? '#71717a'
}
</script>
