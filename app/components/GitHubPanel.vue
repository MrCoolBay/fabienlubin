<template>
  <!-- Rien à afficher si l'API GitHub est indisponible : le panneau se masque
       plutôt que de laisser un bloc vide ou un message d'erreur. -->
  <AppWindow v-if="data" title="github — gh api">
    <div class="p-6 font-mono text-sm">
      <p>
        <span class="text-success">➜</span>
        <span class="text-signal-400"> gh api</span> /users/{{ data.login }}
      </p>

      <dl class="mt-4 grid grid-cols-2 gap-x-6 gap-y-3 pl-4 sm:grid-cols-4">
        <div v-for="stat in stats" :key="stat.label">
          <dt class="text-xs text-ink-muted">{{ stat.label }}</dt>
          <dd class="mt-0.5 text-accent-400">{{ stat.value }}</dd>
        </div>
      </dl>

      <template v-if="data.languages.length">
        <p class="mt-6">
          <span class="text-success">➜</span>
          <span class="text-signal-400"> languages</span> --used
        </p>
        <ul class="mt-3 flex flex-wrap gap-2 pl-4">
          <li
            v-for="language in data.languages"
            :key="language"
            class="flex items-center gap-1.5 rounded-sm border border-line px-2 py-1 text-xs text-ink-soft"
          >
            <span class="h-2 w-2 rounded-full" :style="{ backgroundColor: colorFor(language) }" />
            {{ language }}
          </li>
        </ul>
      </template>

      <template v-if="data.topRepos.length">
        <p class="mt-6">
          <span class="text-success">➜</span>
          <span class="text-signal-400"> gh repo list</span> --limit {{ data.topRepos.length }}
        </p>
        <ul class="mt-3 space-y-3 pl-4">
          <li v-for="repo in data.topRepos" :key="repo.name">
            <a
              :href="repo.url"
              target="_blank"
              rel="noopener noreferrer"
              class="group flex flex-wrap items-baseline gap-x-3 gap-y-1"
              data-umami-event="sortie-github-repo"
            >
              <span class="text-accent-400 group-hover:underline">{{ repo.name }}</span>
              <span v-if="repo.language" class="flex items-center gap-1.5 text-xs text-ink-muted">
                <span class="h-2 w-2 rounded-full" :style="{ backgroundColor: colorFor(repo.language) }" />
                {{ repo.language }}
              </span>
              <span v-if="repo.stars" class="text-xs text-ink-muted">★ {{ repo.stars }}</span>
            </a>
            <p v-if="repo.description" class="mt-0.5 text-xs leading-relaxed text-ink-muted">
              {{ repo.description }}
            </p>
          </li>
        </ul>
      </template>

      <a
        :href="data.url"
        target="_blank"
        rel="noopener noreferrer"
        class="mt-6 inline-flex items-center gap-2 text-accent-400 transition-colors hover:text-accent-300"
        data-umami-event="social-github"
      >
        <Icon name="mdi:github" class="h-4 w-4" />
        <span>Voir le profil complet</span>
      </a>
    </div>
  </AppWindow>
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
