<template>
  <main>
    <!-- Hero -->
    <section class="relative mx-auto max-w-6xl">
      <div class="bg-grid pointer-events-none absolute -inset-x-40 -top-40 bottom-0 [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_70%)]" aria-hidden="true" />

      <div class="relative grid grid-cols-1 items-center gap-14 lg:grid-cols-[1.05fr_1fr]">
        <div>
          <div class="reveal">
            <AvailabilityPill />
          </div>

          <p class="reveal mt-8 font-mono text-sm text-ink-muted" style="--delay: 60ms">
            Fabien Lubin <span class="text-accent-400">·</span> développeur full-stack <span class="text-accent-400">·</span> Reims
          </p>

          <!-- Pas d'animation d'opacité : le h1 est l'élément LCP, il doit être peint au premier rendu. -->
          <h1 class="mt-4 text-4xl leading-[1.05] font-semibold sm:text-5xl lg:text-6xl">
            J'imagine et je construis des applications
            <span class="text-accent-400">sur mesure</span>.
          </h1>

          <p class="reveal mt-6 max-w-xl text-lg leading-relaxed" style="--delay: 200ms">
            Plateformes métier, traitement de données, agents IA, applications
            mobiles : quand votre besoin ne rentre dans aucun outil existant, je
            conçois celui qui lui correspond, du modèle de données à la mise en
            production.
          </p>

          <div class="reveal mt-9 flex flex-wrap gap-3" style="--delay: 280ms">
            <NuxtLink
              to="/contact"
              class="inline-flex items-center gap-2 rounded-lg bg-accent-400 px-5 py-3 font-mono text-sm font-medium text-canvas transition-colors hover:bg-accent-300"
              data-umami-event="cta-contact"
              data-umami-event-source="hero"
            >
              Parlons de votre projet
              <Icon name="heroicons:arrow-right" class="h-4 w-4" />
            </NuxtLink>
            <NuxtLink
              to="/projects"
              class="inline-flex items-center gap-2 rounded-lg border border-line-strong px-5 py-3 font-mono text-sm text-ink transition-colors hover:border-accent-400 hover:text-accent-400"
              data-umami-event="cta-projets"
            >
              Voir les réalisations
            </NuxtLink>
          </div>
        </div>

        <div class="reveal" style="--delay: 200ms">
          <AppWindow title="pipeline.ts — de la donnée brute à l'interface">
            <div class="p-3 sm:p-5">
              <DataFlow />
            </div>
          </AppWindow>
        </div>
      </div>
    </section>

    <!-- 01 — Ce que je construis -->
    <section class="mx-auto mt-32 max-w-6xl" aria-labelledby="titre-capacites">
      <SectionTitle
        index="01"
        eyebrow="Ce que je construis"
        lead="Je prends plaisir aux projets que d'autres jugent trop complexes : beaucoup de règles métier, des données qui viennent de partout, des utilisateurs aux besoins différents."
      >
        <span id="titre-capacites">Des logiciels taillés pour un métier, pas l'inverse.</span>
      </SectionTitle>

      <div class="mt-12 grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
        <article
          v-for="item in capabilities"
          :key="item.title"
          class="reveal-scroll bg-surface p-7"
        >
          <div class="flex items-center gap-3">
            <Icon :name="item.icon" class="h-5 w-5 text-signal-400" />
            <span class="font-mono text-xs text-ink-muted">{{ item.tag }}</span>
          </div>
          <h3 class="mt-5 text-xl font-semibold">{{ item.title }}</h3>
          <p class="mt-3 leading-relaxed">{{ item.text }}</p>
        </article>
      </div>
    </section>

    <!-- 02 — Projet phare -->
    <section v-if="featured" class="mx-auto mt-32 max-w-6xl" aria-labelledby="titre-phare">
      <SectionTitle index="02" eyebrow="Projet phare">
        <span id="titre-phare">{{ featured.name }} — {{ featured.tagline }}</span>
      </SectionTitle>

      <div class="mt-12 grid grid-cols-1 items-start gap-10 lg:grid-cols-[1fr_1.05fr]">
        <div class="reveal-scroll">
          <p class="font-mono text-xs text-accent-400">{{ featured.kind }} · {{ featured.status }}</p>
          <p class="mt-4 text-lg leading-relaxed">{{ featured.summary }}</p>
          <ul class="mt-6 space-y-2.5">
            <li v-for="point in featuredPoints" :key="point" class="flex gap-3 leading-relaxed">
              <span class="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-signal-400" />
              <span>{{ point }}</span>
            </li>
          </ul>
          <div class="mt-8 flex flex-wrap gap-3">
            <NuxtLink
              :to="`/projects/${featured.slug}`"
              class="inline-flex items-center gap-2 rounded-lg border border-line-strong px-5 py-3 font-mono text-sm text-ink transition-colors hover:border-accent-400 hover:text-accent-400"
              data-umami-event="projet-nash"
            >
              Lire l'étude de cas
              <Icon name="heroicons:arrow-right" class="h-4 w-4" />
            </NuxtLink>
            <a
              href="https://just-nash.com"
              target="_blank"
              rel="noopener"
              class="inline-flex items-center gap-2 px-2 py-3 font-mono text-sm text-ink-soft transition-colors hover:text-accent-400"
              data-umami-event="sortie-nash"
            >
              just-nash.com
              <Icon name="heroicons:arrow-up-right" class="h-4 w-4" />
            </a>
          </div>
        </div>

        <div class="reveal-scroll">
          <DecisionRecord />
        </div>
      </div>
    </section>

    <!-- 03 — Autres réalisations -->
    <section class="mx-auto mt-32 max-w-6xl" aria-labelledby="titre-projets">
      <div class="flex flex-wrap items-end justify-between gap-6">
        <SectionTitle index="03" eyebrow="Réalisations">
          <span id="titre-projets">Produit, client, code ouvert.</span>
        </SectionTitle>
        <NuxtLink to="/projects" class="font-mono text-sm text-accent-400 hover:text-accent-300">
          Tous les projets →
        </NuxtLink>
      </div>

      <div class="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <div v-for="project in others" :key="project.slug" class="reveal-scroll">
          <ProjectCard :project="project" />
        </div>
      </div>
    </section>

    <!-- 04 — Méthode -->
    <section class="mx-auto mt-32 max-w-6xl" aria-labelledby="titre-methode">
      <SectionTitle
        index="04"
        eyebrow="Méthode"
        lead="Un logiciel sur mesure réussit ou échoue sur la compréhension du métier. C'est là que je passe le plus de temps, avant la première ligne de code."
      >
        <span id="titre-methode">Comprendre, modéliser, construire, transmettre.</span>
      </SectionTitle>

      <ol class="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <li
          v-for="(step, index) in method"
          :key="step.title"
          class="reveal-scroll relative rounded-xl border border-line bg-surface p-6"
        >
          <p class="font-mono text-3xl font-semibold text-line-strong">0{{ index + 1 }}</p>
          <h3 class="mt-4 text-lg font-semibold">{{ step.title }}</h3>
          <p class="mt-2 text-sm leading-relaxed">{{ step.text }}</p>
        </li>
      </ol>
    </section>

    <!-- 05 — Stack -->
    <TechStack class="mx-auto mt-32 max-w-6xl" />

    <!-- 06 — FAQ -->
    <TheFaq class="mx-auto mt-32 max-w-6xl" />

    <div class="mx-auto mt-32 max-w-6xl">
      <CtaBand source="accueil" />
    </div>
  </main>
</template>

<script setup lang="ts">
import { projects } from '~/data/projects'

useSeoMeta({
  title: 'Développeur full-stack freelance à Reims',
  description:
    'Développeur full-stack freelance à Reims : applications métier sur mesure, '
    + 'plateformes de données, agents IA et mobile. Nuxt, FastAPI, React Native.',
  ogType: 'website',
})

const featured = projects.find(project => project.featured)
const others = projects.filter(project => !project.featured).slice(0, 3)
const featuredPoints = featured?.sections.find(section => section.points && section.title === 'Ce que je construis')?.points ?? []

const capabilities = [
  {
    icon: 'heroicons:squares-2x2',
    tag: 'métier',
    title: 'Applications métier complexes',
    text: 'Outils internes, back-offices, plateformes multi-utilisateurs : beaucoup de règles, des rôles et des droits, des parcours qui épousent la réalité du terrain.',
  },
  {
    icon: 'heroicons:circle-stack',
    tag: 'données',
    title: 'Données en désordre, mises en ordre',
    text: 'Imports de fichiers, API, bases existantes : je valide, normalise et modélise, puis j\'en tire des tableaux de bord et des traitements fiables.',
  },
  {
    icon: 'heroicons:cpu-chip',
    tag: 'IA',
    title: 'Agents IA utiles',
    text: 'Des agents qui travaillent dans un cadre défini, rendent des comptes et reviennent vers l\'humain quand il le faut. Pas de gadget : un rôle précis dans le produit.',
  },
  {
    icon: 'heroicons:device-phone-mobile',
    tag: 'mobile',
    title: 'Applications mobiles',
    text: 'iOS et Android en React Native, sur une seule base de code, branchées sur la même API que l\'application web.',
  },
  {
    icon: 'heroicons:code-bracket-square',
    tag: 'API',
    title: 'API et intégrations',
    text: 'API documentées en Nuxt/Nitro, Node.js ou FastAPI, et branchement des outils que vous utilisez déjà.',
  },
  {
    icon: 'heroicons:shield-check',
    tag: 'sécurité',
    title: 'Sécurité dès la conception',
    text: 'Alternant en cyberdéfense : validation stricte, authentification solide, durcissement, tests de sécurité rejouables, déploiement conteneurisé.',
  },
]

const method = [
  {
    title: 'Comprendre',
    text: 'Le métier, les utilisateurs, les données réelles et leurs défauts. On fixe ensemble ce qui doit marcher en premier.',
  },
  {
    title: 'Modéliser',
    text: 'Le modèle de données et les contrats d\'API d\'abord : c\'est ce qui rend une application complexe maintenable.',
  },
  {
    title: 'Construire',
    text: 'Par itérations courtes, avec des versions utilisables que vous testez au fil de l\'eau plutôt qu\'un effet tunnel.',
  },
  {
    title: 'Transmettre',
    text: 'Mise en production, documentation, code qui vous appartient. Vous restez libre de la suite.',
  },
]
</script>
