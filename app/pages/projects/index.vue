<template>
  <main>
    <PageHeader
      title="Ce que j'ai construit"
      path="projets"
      subtitle="Un produit que je cofonde, un site pour un client, et des outils que j'ai publiés en code ouvert. Chaque projet a sa page : le problème de départ, mes choix, ce qu'on peut vérifier."
    />

    <div class="border-b border-line">
      <ProjectCard v-for="project in projects" :key="project.slug" :project="project" />
    </div>

    <!-- Activité GitHub, servie par notre propre API pour rester dans la CSP. -->
    <section class="mt-24" aria-labelledby="titre-github">
      <PromptHeading id="titre-github" path="projets/github">Sur GitHub</PromptHeading>
      <div class="mt-8">
        <GitHubPanel />
      </div>
    </section>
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
