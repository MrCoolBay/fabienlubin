<template>
  <nav
    class="fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300"
    :class="isScrolled ? 'border-line bg-paper/90 backdrop-blur-sm' : 'border-transparent bg-paper'"
    aria-label="Navigation principale"
  >
    <div class="mx-auto flex max-w-5xl flex-wrap items-center gap-x-8 gap-y-2 px-5 py-4 sm:px-8">
      <!--
        Logo : `/FabienLubin>` se replie en `/FL>` au défilement. Largeurs en
        `ch` : en monospace, 1ch vaut une gouttière de caractère, donc `5ch` est
        la largeur juste d'« abien ». `items-center` plutôt que `items-baseline` :
        un élément flex en `overflow-hidden` voit sa ligne de base synthétisée
        depuis son bord. Les lettres repliées restent dans le DOM : un lecteur
        d'écran annonce le nom complet.
      -->
      <NuxtLink to="/" class="inline-flex items-center font-mono text-lg font-bold text-ink" aria-label="Fabien Lubin, accueil">
        <span class="text-accent-700">/</span>
        <span>F</span>
        <span
          class="overflow-hidden whitespace-nowrap transition-all duration-300 ease-out"
          :class="isScrolled ? 'max-w-0 opacity-0' : 'max-w-[5ch] opacity-100'"
        >abien</span>
        <span>L</span>
        <span
          class="overflow-hidden whitespace-nowrap transition-all duration-300 ease-out"
          :class="isScrolled ? 'max-w-0 opacity-0' : 'max-w-[4ch] opacity-100'"
        >ubin</span>
        <span class="text-accent-700">&gt;</span>
        <span class="ml-1 inline-block h-[1.1em] w-[0.55em] bg-ink animate-caret" aria-hidden="true" />
      </NuxtLink>

      <ul class="order-3 -mb-2 flex w-full gap-6 font-mono text-sm sm:order-none sm:mb-0 sm:w-auto">
        <li v-for="item in menuItems" :key="item.href">
          <NuxtLink
            :to="item.href"
            class="inline-block py-3 transition-colors hover:text-ink sm:py-1"
            :class="isCurrent(item.href) ? 'text-ink underline decoration-accent-600 decoration-2 underline-offset-8' : 'text-ink-soft'"
            :aria-current="isCurrent(item.href) ? 'page' : undefined"
          >{{ item.name }}</NuxtLink>
        </li>
      </ul>

      <div class="ml-auto flex items-center gap-5 font-mono text-sm">
        <span class="hidden text-ink-muted md:inline">dispo en freelance</span>
        <a
          :href="nashUrl('nav')"
          target="_blank"
          rel="noopener"
          class="inline-block py-2 font-semibold text-ink"
          data-umami-event="nash"
          data-umami-event-placement="nav"
        ><span class="mark">nash ↗</span></a>
      </div>
    </div>
  </nav>
</template>

<script setup lang="ts">
import { menuItems, nashUrl } from '~/data/site'

const route = useRoute()
const isScrolled = ref(false)

/**
 * Défilement lu par un écouteur natif passif, regroupé par
 * `requestAnimationFrame` : pas de réévaluation à chaque événement.
 */
let pending = false
function readScroll() {
  if (pending) return
  pending = true
  requestAnimationFrame(() => {
    isScrolled.value = window.scrollY > 40
    pending = false
  })
}

onMounted(() => {
  readScroll()
  window.addEventListener('scroll', readScroll, { passive: true })
})
onUnmounted(() => window.removeEventListener('scroll', readScroll))

/** Une rubrique est courante sur sa page et ses sous-pages (/projects/nash). */
function isCurrent(href: string) {
  return route.path === href || route.path.startsWith(`${href}/`)
}
</script>
