<template>
  <main v-if="project" class="mx-auto max-w-6xl">
    <nav aria-label="Fil d'Ariane" class="reveal font-mono text-sm text-ink-muted">
      <NuxtLink to="/projects" class="hover:text-accent-400">~/projects</NuxtLink>
      <span class="text-signal-400">/</span>{{ project.slug }}
    </nav>

    <header class="reveal mt-6 grid grid-cols-1 gap-10 border-b border-line pb-14 lg:grid-cols-[1.5fr_1fr]" style="--delay: 60ms">
      <div>
        <p class="font-mono text-xs text-accent-400">{{ project.kind }} · {{ project.year }}</p>
        <h1 class="mt-4 text-4xl font-semibold sm:text-5xl lg:text-6xl">{{ project.name }}</h1>
        <p class="mt-5 text-xl leading-relaxed text-ink">{{ project.tagline }}</p>
        <div class="mt-8">
          <AvailabilityPill />
        </div>
      </div>

      <dl class="grid content-start gap-5 rounded-xl border border-line bg-surface p-6 font-mono text-sm">
        <div>
          <dt class="text-xs text-ink-muted">statut</dt>
          <dd class="mt-1 text-ink">{{ project.status }}</dd>
        </div>
        <div>
          <dt class="text-xs text-ink-muted">stack</dt>
          <dd class="mt-2 flex flex-wrap gap-2">
            <span v-for="tech in project.stack" :key="tech" class="rounded-sm border border-line bg-surface-2 px-2 py-0.5 text-xs text-ink-soft">{{ tech }}</span>
          </dd>
        </div>
        <div>
          <dt class="text-xs text-ink-muted">liens</dt>
          <dd v-for="link in project.links" :key="link.href" class="mt-1">
            <a
              :href="link.href"
              target="_blank"
              rel="noopener"
              class="inline-flex items-center gap-1.5 text-accent-400 hover:text-accent-300"
              :data-umami-event="`sortie-${project.slug}`"
            >
              {{ link.label }}
              <Icon name="heroicons:arrow-up-right" class="h-3.5 w-3.5" />
            </a>
          </dd>
        </div>
      </dl>
    </header>

    <div class="mt-14 grid grid-cols-1 gap-14 lg:grid-cols-[1fr_18rem]">
      <article class="max-w-3xl">
        <!-- Résumé en réponse directe : c'est le passage que les moteurs citent. -->
        <p class="reveal text-lg leading-relaxed text-ink" style="--delay: 120ms">{{ project.summary }}</p>

        <figure v-if="project.image" class="mt-10">
          <img
            :src="project.image.src"
            :alt="project.image.alt"
            :width="project.image.width"
            :height="project.image.height"
            loading="lazy"
            decoding="async"
            class="rounded-xl border border-line"
          >
        </figure>

        <section
          v-for="(section, index) in project.sections"
          :key="section.title"
          class="reveal-scroll mt-14"
        >
          <h2 class="flex items-baseline gap-3 text-2xl font-semibold">
            <span class="font-mono text-sm text-accent-400">0{{ index + 1 }}</span>
            {{ section.title }}
          </h2>
          <p v-for="paragraph in section.body" :key="paragraph" class="mt-4 leading-relaxed">{{ paragraph }}</p>
          <ul v-if="section.points" class="mt-5 space-y-2.5">
            <li v-for="point in section.points" :key="point" class="flex gap-3 leading-relaxed">
              <span class="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-signal-400" />
              <span>{{ point }}</span>
            </li>
          </ul>
        </section>

        <p class="mt-14 font-mono text-xs text-ink-muted">
          Mis à jour le <time :datetime="project.updated">{{ updatedLabel }}</time>
        </p>
      </article>

      <aside aria-label="Autres réalisations" class="space-y-3 self-start lg:sticky lg:top-28">
        <p class="font-mono text-xs tracking-[0.2em] text-ink-muted uppercase">Autres projets</p>
        <NuxtLink
          v-for="other in others"
          :key="other.slug"
          :to="`/projects/${other.slug}`"
          class="block rounded-lg border border-line bg-surface p-4 transition-colors hover:border-accent-400/60"
        >
          <span class="block font-medium text-ink">{{ other.name }}</span>
          <span class="mt-1 block font-mono text-xs text-ink-muted">{{ other.kind }}</span>
        </NuxtLink>
      </aside>
    </div>

    <div class="mt-24">
      <CtaBand :source="`projet-${project.slug}`" />
    </div>
  </main>
</template>

<script setup lang="ts">
import { findProject, projects } from '~/data/projects'

const route = useRoute()
const project = findProject(String(route.params.slug))

if (!project) {
  throw createError({ statusCode: 404, statusMessage: 'Page Not Found', fatal: true })
}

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
