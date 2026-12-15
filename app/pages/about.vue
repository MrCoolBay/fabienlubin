<template>
  <main>
    <PageHeader
      title="Mon parcours"
      path="parcours"
      subtitle="Développeur full-stack, cofondateur de Nash, en alternance chez France CyberDefense, et sapeur-pompier volontaire depuis 2021. Je suis disponible en freelance pour vos projets."
    />

    <section aria-labelledby="titre-experiences">
      <h2 id="titre-experiences" class="border-b-2 border-ink pb-3 text-xl font-semibold">Expériences</h2>

      <!-- Mobile d'abord : période au-dessus du poste ; à partir de `md`, la
           période passe dans une colonne à gauche, comme une frise. -->
      <ol>
        <li
          v-for="job in experiences"
          :key="job.company + job.role"
          class="grid grid-cols-1 gap-x-10 gap-y-2 border-b border-line py-7 md:grid-cols-[12rem_minmax(0,1fr)]"
        >
          <p class="font-mono text-sm text-ink-muted md:pt-1.5">
            {{ job.period }}<span v-if="job.current" class="ml-2 text-success md:mt-1 md:ml-0 md:block">en cours</span>
          </p>
          <div class="min-w-0">
            <h3 class="font-mono text-xl font-semibold">
              <a
                v-if="job.company === 'Nash'"
                :href="nashUrl('parcours')"
                target="_blank"
                rel="noopener"
                class="underline decoration-accent-600 decoration-2 underline-offset-4"
                data-umami-event="nash"
                data-umami-event-placement="parcours"
              >Nash ↗</a>
              <template v-else>{{ job.company }}</template>
            </h3>
            <p class="text-ink">{{ job.role }}</p>
            <ul class="mt-4 max-w-3xl space-y-2 leading-relaxed">
              <li v-for="task in job.tasks" :key="task" class="flex gap-3">
                <span class="font-mono text-accent-700" aria-hidden="true">-</span>
                <span>{{ task }}</span>
              </li>
            </ul>
          </div>
        </li>
      </ol>
    </section>

    <div class="mt-20 grid grid-cols-1 gap-14 md:grid-cols-2 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)_minmax(0,0.8fr)]">
      <section aria-labelledby="titre-outils">
        <h2 id="titre-outils" class="border-b-2 border-ink pb-3 text-xl font-semibold">Outils</h2>
        <ul class="mt-5 space-y-2 font-mono text-sm text-ink">
          <li v-for="skill in skills" :key="skill">{{ skill }}</li>
        </ul>
      </section>

      <section aria-labelledby="titre-formation">
        <h2 id="titre-formation" class="border-b-2 border-ink pb-3 text-xl font-semibold">Formation</h2>
        <ul class="mt-5 space-y-5">
          <li v-for="item in education" :key="item.title">
            <p class="font-mono text-sm text-ink-muted">{{ item.year }}</p>
            <p class="font-semibold text-ink">{{ item.title }}</p>
            <p class="text-sm">{{ item.school }}</p>
          </li>
        </ul>
      </section>

      <section aria-labelledby="titre-langues">
        <h2 id="titre-langues" class="border-b-2 border-ink pb-3 text-xl font-semibold">Langues</h2>
        <ul class="mt-5 space-y-2">
          <li>Français, langue maternelle</li>
          <li>Anglais, niveau B2 (TOEIC)</li>
        </ul>
      </section>
    </div>
  </main>
</template>

<script setup>
import { nashUrl } from '~/data/site'

useSeoMeta({
  title: 'Parcours et compétences',
  description:
    'Parcours de Fabien Lubin, développeur full-stack : cofondateur de Nash, '
    + "alternant chez France CyberDefense, Master 1 à l'ESGI. Nuxt, FastAPI, React Native.",
  ogType: 'profile',
})

const { siteUrl } = useRuntimeConfig().public

useSchemaOrg([
  defineBreadcrumb({
    itemListElement: [
      { name: 'Accueil', item: '/' },
      { name: 'Parcours', item: '/about' },
    ],
  }),
  // Page de profil : désigne explicitement la personne comme sujet principal.
  {
    '@type': 'ProfilePage',
    'mainEntity': { '@id': `${siteUrl}/#identity` },
  },
])

const experiences = [
  {
    role: 'Cofondateur, je conçois et développe la plateforme',
    company: 'Nash',
    period: 'Depuis 2026',
    current: true,
    tasks: [
      'Cofondation de Nash, SaaS B2B où des agents IA négocient les réunions pour leurs participants',
      'Conception et développement de la plateforme : application web, API, traitements asynchrones',
      'Orchestration d\'agents IA avec retour humain, authentification déléguée et sécurité dès la conception',
    ],
  },
  {
    role: 'Développeur full-stack en alternance',
    company: 'France CyberDefense',
    period: 'Depuis décembre 2025',
    current: true,
    tasks: [
      "Développement d'outils internes pour les équipes de supervision",
      'Conception d\'interfaces de restitution et d\'API pour exploiter les données de sécurité',
      'Automatisation de traitements récurrents et de la génération de rapports',
      'Conteneurisation Docker et intégration aux pipelines CI/CD',
    ],
  },
  {
    role: 'Développeur full-stack en alternance',
    company: 'Agreego',
    period: 'Février à décembre 2025',
    tasks: [
      'Développement de fonctionnalités front-end et back-end pour des solutions internes',
      "Conception d'API performantes en Next.js et intégration de services externes (Google Maps)",
      "Participation à l'architecture applicative, à l'optimisation des performances et à la sécurité",
      "Mise en place de composants réutilisables et amélioration de l'expérience utilisateur",
    ],
  },
  {
    role: 'Développeur full-stack en stage',
    company: 'HK-Tech',
    period: 'Juin à août 2024',
    tasks: [
      "Développement d'interfaces web modernes avec Vue.js et Nuxt",
      'Modules back-end en Python avec FastAPI pour automatiser des traitements de données',
      'Fonctionnalités menées de la conception à la production, avec pipeline et dockerisation',
    ],
  },
  {
    role: 'Sapeur-pompier volontaire',
    company: 'SDIS de la Marne',
    period: 'Depuis septembre 2021',
    current: true,
    tasks: [
      'Interventions de secours à personnes, incendies et opérations diverses',
      'Gestion du stress, décision rapide et travail en équipe sous pression',
      'Formation continue aux techniques de secours et protocoles de sécurité',
    ],
  },
]

const skills = [
  'Vue.js, Nuxt, TypeScript',
  'React Native (iOS / Android)',
  'Node.js, Python, FastAPI, PHP',
  'PostgreSQL, modélisation de données',
  'Agents IA et intégration de LLM',
  'Rust (outillage système)',
  'Docker, Coolify, pipelines CI/CD',
  'Cybersécurité applicative, administration Linux',
]

const education = [
  {
    year: 'En cours',
    title: 'Master 1 Informatique',
    school: 'ESGI, École supérieure de génie informatique, Reims',
  },
  {
    year: 'Obtenu en 2026',
    title: 'Bachelor Informatique',
    school: 'ESGI, École supérieure de génie informatique, Reims',
  },
  {
    year: '2023',
    title: 'Baccalauréat technologique',
    school: 'Lycée Roosevelt, Reims',
  },
  {
    year: '2021',
    title: 'Brevet national de jeune sapeur-pompier',
    school: 'UDJSP51, Suippes',
  },
]
</script>
