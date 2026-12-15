<template>
  <section aria-labelledby="titre-stack">
    <SectionTitle
      index="05"
      eyebrow="Stack"
      lead="Des outils choisis pour durer et que je maîtrise en production. Pas d'auto-évaluation en pourcentage : les projets parlent pour eux."
    >
      <span id="titre-stack">Ce avec quoi je construis.</span>
    </SectionTitle>

    <div class="mt-12 grid gap-6 md:grid-cols-2">
      <div
        v-for="group in groups"
        :key="group.label"
        class="reveal-scroll rounded-xl border border-line bg-surface p-6"
      >
        <h3 class="font-mono text-xs tracking-[0.2em] text-ink-muted uppercase">{{ group.label }}</h3>
        <ul class="mt-5 grid grid-cols-2 gap-x-4 gap-y-4 sm:grid-cols-3">
          <li v-for="tech in group.items" :key="tech.name" class="flex items-center gap-3">
            <Icon :name="tech.icon" class="h-6 w-6 shrink-0" :class="{ 'text-ink': tech.mono }" />
            <span class="text-sm text-ink">{{ tech.name }}</span>
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const groups = [
  {
    label: 'Interfaces',
    items: [
      { name: 'Vue.js', icon: 'logos:vue' },
      { name: 'Nuxt', icon: 'logos:nuxt-icon' },
      { name: 'TypeScript', icon: 'logos:typescript-icon' },
      { name: 'React Native', icon: 'logos:react' },
      { name: 'Tailwind CSS', icon: 'logos:tailwindcss-icon' },
      { name: 'Vite', icon: 'logos:vitejs' },
    ],
  },
  {
    label: 'Serveur et données',
    items: [
      { name: 'Node.js', icon: 'logos:nodejs-icon' },
      { name: 'Python', icon: 'logos:python' },
      { name: 'FastAPI', icon: 'logos:fastapi-icon' },
      { name: 'PostgreSQL', icon: 'logos:postgresql' },
      { name: 'Redis', icon: 'logos:redis' },
      { name: 'Zod', icon: 'logos:zod' },
    ],
  },
  {
    label: 'Infrastructure et sécurité',
    items: [
      { name: 'Docker', icon: 'logos:docker-icon' },
      { name: 'Linux', icon: 'logos:linux-tux' },
      { name: 'Nginx', icon: 'logos:nginx' },
      { name: 'Coolify', icon: 'simple-icons:coolify' },
      { name: 'CI/CD', icon: 'logos:github-actions' },
    ],
  },
  {
    label: 'IA et systèmes',
    items: [
      { name: 'Agents IA', icon: 'heroicons:cpu-chip' },
      { name: 'API Claude', icon: 'simple-icons:anthropic' },
      // Le logo officiel de Rust est noir : invisible sur fond sombre. Version
      // monochrome (currentColor), teintée par la classe du composant.
      { name: 'Rust', icon: 'simple-icons:rust', mono: true },
    ],
  },
]
</script>
