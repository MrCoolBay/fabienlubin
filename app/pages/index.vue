<template>
  <main>
    <!-- Ouverture : qui je suis, ce que je fais, et Nash tout de suite. -->
    <section aria-labelledby="titre-accueil">
      <p class="font-mono text-sm text-ink-muted">
        <span class="text-accent-700">/</span>FabienLubin<span class="text-accent-700">&gt;</span> whoami
      </p>
      <!-- Pas d'animation : le h1 est l'élément LCP, il est peint au premier rendu. -->
      <h1 id="titre-accueil" class="mt-5 max-w-4xl text-4xl leading-[1.1] font-semibold sm:text-6xl">
        Je développe des applications <span class="mark">sur mesure</span>, surtout celles qu'aucun outil du marché ne sait faire.
      </h1>
      <p class="mt-8 max-w-2xl text-lg leading-relaxed">
        Je suis Fabien, développeur full-stack à Reims. Ce qui me plaît, ce sont
        les projets avec beaucoup de règles métier et des données qui arrivent
        de partout. Je les prends en freelance, de la première discussion à la
        mise en production.
      </p>

      <p class="mt-8 max-w-2xl border-l-4 border-accent-600 py-1 pl-5 text-lg leading-relaxed text-ink">
        En ce moment, je construis
        <a
          :href="nashUrl('hero')"
          target="_blank"
          rel="noopener"
          class="font-semibold underline decoration-accent-600 decoration-2 underline-offset-4 hover:decoration-4"
          data-umami-event="nash"
          data-umami-event-placement="hero"
        >Nash ↗</a>
        avec un associé : des agents IA qui négocient en réunion à votre place.
      </p>

      <div class="mt-10 flex flex-col items-stretch gap-4 font-mono text-sm sm:flex-row sm:items-center sm:gap-x-6">
        <NuxtLink
          to="/contact"
          class="bg-ink px-5 py-3.5 text-center font-semibold text-paper transition-colors hover:bg-ink-soft"
          data-umami-event="cta-contact"
          data-umami-event-source="hero"
        >Me parler de votre projet</NuxtLink>
        <NuxtLink to="/projects" class="link py-2 text-center sm:py-0" data-umami-event="cta-projets">voir ce que j'ai fait</NuxtLink>
      </div>
    </section>

    <!-- Nash, haut dans la page : le site doit envoyer du trafic vers just-nash.com. -->
    <section v-if="nash" class="mt-28 border-t-2 border-ink pt-10" aria-labelledby="titre-nash">
      <PromptHeading id="titre-nash" path="nash">Nash, ce qui m'occupe en ce moment</PromptHeading>

      <div class="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
        <div>
          <p class="text-lg leading-relaxed text-ink">{{ nash.summary }}</p>
          <p class="mt-4 leading-relaxed">
            Je m'occupe de la plateforme : l'application, l'API, les agents et
            leur cadre. C'est le projet le plus ambitieux que j'ai mené, et
            c'est là que je teste en vrai tout ce que je propose à mes clients.
          </p>
        </div>
        <div class="flex flex-col items-stretch gap-4 sm:items-start lg:pt-1">
          <a
            :href="nashUrl('accueil-bloc')"
            target="_blank"
            rel="noopener"
            class="bg-accent-600 px-6 py-4 text-center font-mono text-base font-bold text-ink transition-colors hover:bg-accent-300"
            data-umami-event="nash"
            data-umami-event-placement="accueil-bloc"
          >Découvrir Nash<span class="hidden sm:inline"> sur just-nash.com</span> ↗</a>
          <NuxtLink :to="`/projects/${nash.slug}`" class="link py-2 text-center font-mono text-sm sm:py-0 sm:text-left" data-umami-event="projet-nash">
            comment je le construis
          </NuxtLink>
        </div>
      </div>
    </section>

    <section class="mt-20 sm:mt-28" aria-labelledby="titre-projets">
      <PromptHeading id="titre-projets" path="projets">Ce que j'ai construit d'autre</PromptHeading>
      <div class="mt-8 border-b border-line">
        <ProjectCard v-for="project in others" :key="project.slug" :project="project" />
      </div>
      <NuxtLink to="/projects" class="link mt-5 inline-block font-mono text-sm">tous les projets</NuxtLink>
    </section>

    <section class="mt-20 sm:mt-28" aria-labelledby="titre-methode">
      <PromptHeading id="titre-methode" path="methode">Comment je travaille</PromptHeading>
      <div class="mt-8 grid grid-cols-1 gap-x-12 gap-y-5 text-lg leading-relaxed md:grid-cols-2">
        <p>
          Je commence par le métier, pas par le code. Je veux voir vos données
          réelles, avec leurs trous et leurs doublons, et comprendre qui fait
          quoi. La moitié des problèmes d'une application se règlent là.
        </p>
        <p>
          Ensuite je pose le modèle de données et l'API, puis je livre par
          petits morceaux que vous pouvez essayer. Vous voyez le projet avancer
          chaque semaine, et on corrige le tir tôt.
        </p>
        <p>
          Je suis en alternance chez France CyberDefense, en cyberdéfense. Ça se
          voit dans ce que je livre : entrées validées, accès cloisonnés,
          tests de sécurité qu'on peut rejouer.
        </p>
        <p>
          À la fin, le code est à vous, documenté, déployé sur votre serveur ou
          le mien. Vous n'êtes attaché à rien.
        </p>
      </div>
      <p class="mt-10 font-mono text-sm leading-relaxed text-ink-soft">
        <span class="text-ink-muted">stack&nbsp;:</span>
        Nuxt · Vue · TypeScript · Node.js · FastAPI · PostgreSQL · React Native · Docker · Linux
      </p>
    </section>

    <TheFaq class="mt-20 sm:mt-28" />
  </main>
</template>

<script setup lang="ts">
import { projects } from '~/data/projects'
import { nashUrl } from '~/data/site'

useSeoMeta({
  title: 'Développeur full-stack freelance à Reims',
  description:
    'Développeur full-stack freelance à Reims : applications métier sur mesure, '
    + 'plateformes de données, agents IA et mobile. Nuxt, FastAPI, React Native.',
  ogType: 'website',
})

const nash = projects.find(project => project.slug === 'nash')
const others = projects.filter(project => project.slug !== 'nash')
</script>
