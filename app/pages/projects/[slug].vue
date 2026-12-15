<template>
  <main v-if="project">
    <header class="border-b border-line pb-12">
      <nav aria-label="Fil d'Ariane" class="font-mono text-sm text-ink-muted">
        <NuxtLink to="/projects" class="hover:text-ink hover:underline">projets</NuxtLink> / {{ project.slug }}
      </nav>
      <div class="mt-6">
        <PromptHeading :path="`projets/${project.slug}`" :level="1">{{ project.name }}</PromptHeading>
      </div>
      <p class="mt-6 max-w-3xl text-xl leading-relaxed text-ink">{{ project.tagline }}</p>

      <!-- Nash : le lien vers le produit passe avant l'étude de cas. -->
      <a
        v-if="isNash"
        :href="nashUrl('etude-de-cas')"
        target="_blank"
        rel="noopener"
        class="mt-8 block bg-accent-600 px-6 py-4 text-center font-mono text-base font-bold text-ink transition-colors hover:bg-accent-300 sm:inline-block"
        data-umami-event="nash"
        data-umami-event-placement="etude-de-cas"
      >Découvrir Nash<span class="hidden sm:inline"> sur just-nash.com</span> ↗</a>

      <dl class="mt-10 grid grid-cols-1 gap-x-10 gap-y-1 sm:gap-y-4 font-mono text-sm sm:grid-cols-[auto_minmax(0,1fr)]">
        <dt class="text-ink-muted">rôle</dt>
        <dd class="mb-3 text-ink sm:mb-0">{{ project.kind }} · {{ project.year }}</dd>
        <dt class="text-ink-muted">statut</dt>
        <dd class="mb-3 text-ink sm:mb-0">{{ project.status.toLowerCase() }}</dd>
        <dt class="text-ink-muted">stack</dt>
        <dd class="mb-3 text-ink sm:mb-0">{{ project.stack.join(' · ') }}</dd>
        <template v-if="!isNash">
          <dt class="text-ink-muted">liens</dt>
          <dd class="flex flex-wrap gap-x-5">
            <a
              v-for="link in project.links"
              :key="link.href"
              :href="link.href"
              target="_blank"
              rel="noopener"
              class="link"
              :data-umami-event="`sortie-${project.slug}`"
            >{{ link.label }} ↗</a>
          </dd>
        </template>
      </dl>
    </header>

    <div class="mt-12 grid grid-cols-1 gap-14 lg:grid-cols-[minmax(0,1fr)_15rem]">
      <article class="max-w-3xl">
        <!-- Résumé en réponse directe : c'est le passage que les moteurs citent. -->
        <p class="text-lg leading-relaxed text-ink">{{ project.summary }}</p>

        <figure v-if="project.image" class="mt-10">
          <img
            :src="project.image.src"
            :alt="project.image.alt"
            :width="project.image.width"
            :height="project.image.height"
            loading="lazy"
            decoding="async"
            class="border border-line"
          >
        </figure>

        <section v-for="section in project.sections" :key="section.title" class="mt-14">
          <h2 class="text-2xl font-semibold">{{ section.title }}</h2>
          <p v-for="paragraph in section.body" :key="paragraph" class="mt-4 leading-relaxed">{{ paragraph }}</p>
          <ul v-if="section.points" class="mt-5 space-y-2.5">
            <li v-for="point in section.points" :key="point" class="flex gap-3 leading-relaxed">
              <span class="font-mono text-accent-700" aria-hidden="true">-</span>
              <span>{{ point }}</span>
            </li>
          </ul>
        </section>

        <p v-if="isNash" class="mt-14 text-lg text-ink">
          La suite se passe sur
          <a
            :href="nashUrl('etude-de-cas-fin')"
            target="_blank"
            rel="noopener"
            class="font-semibold underline decoration-accent-600 decoration-2 underline-offset-4"
            data-umami-event="nash"
            data-umami-event-placement="etude-de-cas-fin"
          >just-nash.com ↗</a>
        </p>

        <p class="mt-14 font-mono text-xs text-ink-muted">
          Mis à jour le <time :datetime="project.updated">{{ updatedLabel }}</time>
        </p>
      </article>

      <aside aria-label="Autres projets" class="self-start lg:sticky lg:top-28">
        <p class="font-mono text-sm text-ink-muted">autres projets</p>
        <ul class="mt-3 space-y-3 font-mono">
          <li v-for="other in others" :key="other.slug">
            <NuxtLink :to="`/projects/${other.slug}`" class="font-semibold text-ink hover:underline">{{ other.name }}</NuxtLink>
            <span class="block text-xs text-ink-muted">{{ other.kind }}</span>
          </li>
        </ul>
      </aside>
    </div>
  </main>
</template>

<script setup lang="ts">
import { findProject, projects } from '~/data/projects'
import { nashUrl } from '~/data/site'

const route = useRoute()
const project = findProject(String(route.params.slug))

if (!project) {
  throw createError({ statusCode: 404, statusMessage: 'Page Not Found', fatal: true })
}

const isNash = project.slug === 'nash'
const others = projects.filter(other => other.slug !== project.slug).slice(0, 4)
const updatedLabel = new Date(project.updated).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })

useSeoMeta({
  title: `${project.name} — étude de cas`,
  description: project.summary.length > 160 ? `${project.summary.slice(0, 157).replace(/\s+\S*$/, '')}…` : project.summary,
  ogType: 'article',
  articleModifiedTime: project.updated,
})

const { siteUrl } = useRuntimeConfig().public

useSchemaOrg([
  defineBreadcrumb({
    itemListElement: [
      { name: 'Accueil', item: '/' },
      { name: 'Réalisations', item: '/projects' },
      { name: project.name, item: `/projects/${project.slug}` },
    ],
  }),
  // Nœud écrit à la main : `defineArticle` n'accepte pas le sous-type TechArticle.
  {
    '@type': 'TechArticle',
    '@id': `${siteUrl}/projects/${project.slug}#article`,
    'mainEntityOfPage': `${siteUrl}/projects/${project.slug}`,
    'inLanguage': 'fr-FR',
    'headline': `${project.name} — étude de cas`,
    'description': project.summary,
    'dateModified': project.updated,
    'author': { '@id': `${siteUrl}/#identity` },
    'keywords': [...project.domains, ...project.stack],
    'about': {
      '@type': project.slug === 'lunivers-sedan' ? 'WebSite' : 'SoftwareApplication',
      'name': project.name,
      'url': project.links[0]?.href,
      ...(project.slug === 'lunivers-sedan'
        ? {}
        : { applicationCategory: project.slug === 'nash' ? 'BusinessApplication' : 'DeveloperApplication', operatingSystem: project.slug === 'trame' ? 'macOS' : 'Web' }),
    },
  },
])
</script>
