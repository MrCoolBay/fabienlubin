<template>
  <main class="mx-auto max-w-6xl">
    <PageHeader
      title="Parcours"
      path="about"
      subtitle="Développeur full-stack, cofondateur de Nash, alternant en cyberdéfense et sapeur-pompier volontaire. Ce qui relie tout ça : construire des systèmes fiables pour des situations qui ne pardonnent pas l'approximation."
    />

    <div class="grid grid-cols-1 gap-16 lg:grid-cols-[1.4fr_1fr]">
      <section aria-labelledby="titre-experiences">
        <h2 id="titre-experiences" class="text-2xl font-semibold">Expériences</h2>

        <ol class="mt-10 space-y-12">
          <li
            v-for="job in experiences"
            :key="job.company + job.role"
            class="reveal-scroll relative border-l border-line pl-8"
          >
            <span
              class="absolute top-1.5 -left-[5px] h-2.5 w-2.5 rounded-full ring-4 ring-canvas"
              :class="job.current ? 'bg-accent-400' : 'bg-line-strong'"
            />
            <p class="font-mono text-xs tracking-wide text-ink-muted uppercase">{{ job.period }}</p>
            <h3 class="mt-2 text-lg font-semibold">{{ job.role }}</h3>
            <p class="font-mono text-sm text-signal-400">{{ job.company }}</p>
            <ul class="mt-4 space-y-2 leading-relaxed">
              <li v-for="task in job.tasks" :key="task" class="flex gap-3">
                <span class="text-accent-400">›</span>
                <span>{{ task }}</span>
              </li>
            </ul>
          </li>
        </ol>
      </section>

      <div class="space-y-12">
        <section class="reveal" style="--delay: 120ms" aria-labelledby="titre-competences">
          <h2 id="titre-competences" class="sr-only">Compétences</h2>
          <AppWindow title="~/skills">
            <div class="space-y-3 p-6 font-mono text-sm">
              <p>
                <span class="text-success">➜</span>
                <span class="text-signal-400"> skills</span> --list
              </p>
              <ul class="space-y-2 pl-4">
                <li v-for="skill in skills" :key="skill" class="flex items-center gap-2.5 text-ink">
                  <span class="h-1.5 w-1.5 rounded-full bg-accent-400" />
                  {{ skill }}
                </li>
              </ul>
            </div>
          </AppWindow>
        </section>

        <section class="reveal-scroll" aria-labelledby="titre-formation">
          <h2 id="titre-formation" class="text-2xl font-semibold">Formation</h2>
          <ul class="mt-6 space-y-6">
            <li v-for="item in education" :key="item.title">
              <p class="font-mono text-xs tracking-wide text-ink-muted uppercase">{{ item.year }}</p>
              <p class="mt-1 font-medium text-ink">{{ item.title }}</p>
              <p class="text-sm">{{ item.school }}</p>
            </li>
          </ul>
        </section>

        <section class="reveal-scroll" aria-labelledby="titre-langues">
          <h2 id="titre-langues" class="text-2xl font-semibold">Langues</h2>
          <ul class="mt-5 space-y-2">
            <li>Français — langue maternelle</li>
            <li>Anglais — B2 (TOEIC)</li>
          </ul>
        </section>
      </div>
    </div>

    <div class="mt-24">
      <CtaBand source="parcours" />
    </div>
  </main>
</template>

<script setup>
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
    role: 'Cofondateur — Conception et développement',
    company: 'Nash',
    period: '2026 — présent',
    current: true,
    tasks: [
      'Cofondation de Nash, SaaS B2B où des agents IA négocient les réunions pour leurs participants',
      'Conception et développement de la plateforme : application web, API, traitements asynchrones',
      'Orchestration d\'agents IA avec retour humain, authentification déléguée et sécurité dès la conception',
    ],
  },
  {
    role: 'Alternance — Développeur full-stack',
    company: 'France CyberDefense',
    period: 'Décembre 2025 — présent',
    current: true,
    tasks: [
      "Développement d'outils internes pour les équipes de supervision",
      'Conception d\'interfaces de restitution et d\'API pour exploiter les données de sécurité',
      'Automatisation de traitements récurrents et de la génération de rapports',
      'Conteneurisation Docker et intégration aux pipelines CI/CD',
    ],
  },
  {
    role: 'Alternance — Développeur full-stack',
    company: 'Agreego',
    period: 'Février 2025 — décembre 2025',
    tasks: [
      'Développement de fonctionnalités front-end et back-end pour des solutions internes',
      "Conception d'API performantes en Next.js et intégration de services externes (Google Maps)",
      "Participation à l'architecture applicative, à l'optimisation des performances et à la sécurité",
      "Mise en place de composants réutilisables et amélioration de l'expérience utilisateur",
    ],
  },
  {
    role: 'Stage — Développeur full-stack',
    company: 'HK-Tech',
    period: 'Juin — août 2024',
    tasks: [
      "Développement d'interfaces web modernes avec Vue.js et Nuxt",
      'Modules back-end en Python avec FastAPI pour automatiser des traitements de données',
      'Fonctionnalités menées de la conception à la production, avec pipeline et dockerisation',
    ],
  },
  {
    role: 'Sapeur-pompier volontaire',
    company: 'SDIS de la Marne',
    period: 'Septembre 2021 — présent',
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
    school: 'ESGI — École supérieure de génie informatique, Reims',
  },
  {
    year: 'Obtenu en 2026',
    title: 'Bachelor Informatique',
    school: 'ESGI — École supérieure de génie informatique, Reims',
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
