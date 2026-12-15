<template>
  <footer class="mt-28 border-t border-line">
    <div class="mx-auto max-w-5xl px-5 py-14 sm:px-8">
      <p class="max-w-2xl font-mono text-2xl leading-snug font-semibold [overflow-wrap:anywhere] text-ink sm:text-3xl">
        Un projet compliqué en tête ?
        <a :href="`mailto:${CONTACT_EMAIL}`" class="mark" data-umami-event="mailto" data-umami-event-placement="footer">{{ CONTACT_EMAIL }}</a>
      </p>
      <p class="mt-4">Dispo en freelance, depuis Reims ou à distance. Je réponds sous 48 heures ouvrées.</p>

      <div class="mt-14 flex flex-col gap-6 border-t border-line pt-6 font-mono text-sm sm:flex-row sm:items-center sm:justify-between">
        <ul class="flex flex-wrap gap-x-6 gap-y-1">
          <li>
            <a :href="nashUrl('footer')" target="_blank" rel="noopener" class="inline-block py-2 font-semibold text-ink hover:underline" data-umami-event="nash" data-umami-event-placement="footer">nash ↗</a>
          </li>
          <li v-for="social in socialLinks" :key="social.name">
            <a :href="social.href" target="_blank" rel="noopener noreferrer" class="inline-block py-2 hover:text-ink" :data-umami-event="`social-${social.name.toLowerCase()}`">{{ social.name.toLowerCase() }} ↗</a>
          </li>
          <li><a href="https://github.com/MrCoolBay/newportfolio" target="_blank" rel="noopener noreferrer" class="inline-block py-2 hover:text-ink">code source ↗</a></li>
          <li><NuxtLink to="/mentions-legales" class="inline-block py-2 hover:text-ink">mentions légales</NuxtLink></li>
        </ul>
        <p class="text-ink-muted">© {{ year }} Fabien Lubin · EI · SIREN 988 265 195</p>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
import { CONTACT_EMAIL, nashUrl, socialLinks } from '~/data/site'

// Calculé au rendu : évite une année figée dans le build.
const year = new Date().getFullYear()
</script>
