<template>
  <footer class="mt-24 border-t border-line">
    <div class="mx-auto max-w-6xl px-4 py-14 sm:px-6">
      <div class="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <NuxtLink to="/" class="font-mono text-lg font-bold text-ink">
            <span class="text-accent-400">/</span>FabienLubin<span class="text-accent-400">&gt;</span>
          </NuxtLink>
          <p class="mt-4 max-w-sm text-sm leading-relaxed">
            Développeur full-stack à Reims. J'imagine et je construis des
            applications sur mesure, celles où la donnée est au cœur du métier.
          </p>
          <div class="mt-5">
            <AvailabilityPill />
          </div>
        </div>

        <nav aria-label="Pied de page">
          <h2 class="font-mono text-xs tracking-[0.2em] text-ink-muted uppercase">Navigation</h2>
          <ul class="mt-4 space-y-2.5 text-sm">
            <li><NuxtLink to="/" class="transition-colors hover:text-accent-400">Accueil</NuxtLink></li>
            <li v-for="item in menuItems" :key="item.name">
              <NuxtLink :to="item.href" class="transition-colors hover:text-accent-400">{{ item.name }}</NuxtLink>
            </li>
          </ul>
        </nav>

        <div>
          <h2 class="font-mono text-xs tracking-[0.2em] text-ink-muted uppercase">Contact</h2>
          <ul class="mt-4 space-y-2.5 text-sm">
            <li>
              <a :href="`mailto:${CONTACT_EMAIL}`" class="transition-colors hover:text-accent-400" data-umami-event="mailto">
                {{ CONTACT_EMAIL }}
              </a>
            </li>
            <li v-for="social in socialLinks" :key="social.name">
              <a
                :href="social.href"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center gap-2 transition-colors hover:text-accent-400"
                :data-umami-event="`social-${social.name.toLowerCase()}`"
              >
                <Icon :name="social.icon" class="h-4 w-4" />
                {{ social.name }}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div class="mt-12 flex flex-col gap-3 border-t border-line pt-6 font-mono text-xs text-ink-muted sm:flex-row sm:items-center sm:justify-between">
        <p>© {{ year }} Fabien Lubin · EI · SIREN 988 265 195</p>
        <div class="flex gap-5">
          <a href="https://github.com/MrCoolBay/newportfolio" target="_blank" rel="noopener noreferrer" class="transition-colors hover:text-accent-400">Code source</a>
          <NuxtLink to="/mentions-legales" class="transition-colors hover:text-accent-400">Mentions légales</NuxtLink>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
import { CONTACT_EMAIL, menuItems, socialLinks } from '~/data/site'

// Calculé au rendu : évite une année figée dans le build.
const year = new Date().getFullYear()
</script>
