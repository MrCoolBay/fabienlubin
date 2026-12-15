<template>
  <main class="mx-auto max-w-6xl">
    <PageHeader
      title="Réalisations"
      path="projects"
      subtitle="Un produit que je cofonde, un site client, des outils en code ouvert. Chaque projet a son étude de cas : le problème, les choix, ce qui est vérifiable."
    />

    <div class="grid gap-6 md:grid-cols-2">
      <div v-for="project in projects" :key="project.slug" class="reveal-scroll" :class="{ 'md:col-span-2': project.featured }">
        <ProjectCard :project="project" />
      </div>
    </div>

    <!-- Activité GitHub, servie par notre propre API pour rester dans la CSP -->
    <section class="mt-24" aria-labelledby="titre-github">
      <SectionTitle index="—" eyebrow="Code ouvert">
        <span id="titre-github">Activité GitHub</span>
      </SectionTitle>
      <div class="mt-10">
        <GitHubPanel />
      </div>
    </section>

    <div class="mt-24">
      <CtaBand source="projets" />
    </div>
  </main>
</template>

<script setup lang="ts">
import { projects } from '~/data/projects'

useSeoMeta({
  title: 'Réalisations et études de cas',
  description:
    'Réalisations de Fabien Lubin, développeur full-stack : Nash, SaaS d\'agents '
    + 'IA qu\'il cofonde, Trame en Rust, un site client et des projets open source.',
  ogType: 'website',
})

useSchemaOrg([
  defineBreadcrumb({
    itemListElement: [
      { name: 'Accueil', item: '/' },
      { name: 'Réalisations', item: '/projects' },
    ],
  }),
  {
    '@type': 'ItemList',
    'name': 'Réalisations',
    'itemListElement': projects.map((project, index) => ({
      '@type': 'ListItem',
      'position': index + 1,
      'url': `/projects/${project.slug}`,
      'name': project.name,
    })),
  },
])
</script>
