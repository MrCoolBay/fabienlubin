<template>
  <nav class="fixed z-50 w-full px-4 pt-4" aria-label="Navigation principale">
    <div class="mx-auto max-w-6xl">
      <div
        class="rounded-2xl border backdrop-blur-md transition-colors duration-300"
        :class="isScrolled || isOpen ? 'border-line bg-canvas/80' : 'border-transparent bg-transparent'"
      >
        <div class="flex h-16 items-center justify-between px-5">
          <!--
            Logo : `/FabienLubin>` se replie en `/FL>` au défilement, à tous les
            formats d'écran. Largeurs en `ch` : en monospace, 1ch vaut exactement
            une gouttière de caractère, donc `5ch` est la largeur juste
            d'« abien ». `items-center` plutôt que `items-baseline` : un élément
            flex en `overflow-hidden` voit sa ligne de base synthétisée depuis son
            bord, ce qui décalerait les lettres pendant le repli. Les lettres
            repliées restent dans le DOM : un lecteur d'écran annonce le nom complet.
          -->
          <NuxtLink
            to="/"
            class="inline-flex items-center font-mono text-lg font-bold text-ink transition-colors hover:text-accent-400"
          >
            <span class="text-accent-400">/</span>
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
            <span class="text-accent-400">&gt;</span>
            <span class="ml-0.5 h-4 w-2 bg-accent-400 animate-blink" aria-hidden="true" />
          </NuxtLink>

          <div class="hidden items-center gap-1 md:flex">
            <NuxtLink
              v-for="item in menuItems"
              :key="item.name"
              :to="item.href"
              class="rounded-lg px-4 py-2 font-mono text-sm transition-colors hover:text-ink"
              :class="isCurrent(item.href) ? 'text-ink' : 'text-ink-soft'"
              :aria-current="isCurrent(item.href) ? 'page' : undefined"
            >
              <span class="text-accent-400" :class="isCurrent(item.href) ? 'opacity-100' : 'opacity-0'">›</span>
              {{ item.name }}
            </NuxtLink>
          </div>

          <div class="flex items-center gap-1">
            <a
              v-for="social in socialLinks"
              :key="social.name"
              :href="social.href"
              :aria-label="social.name"
              target="_blank"
              rel="noopener noreferrer"
              class="hidden rounded-lg p-2 text-ink-soft transition-colors hover:text-accent-400 sm:block"
              :data-umami-event="`social-${social.name.toLowerCase()}`"
            >
              <Icon :name="social.icon" class="h-5 w-5" />
            </a>

            <button
              type="button"
              :aria-expanded="isOpen"
              aria-controls="menu-mobile"
              :aria-label="isOpen ? 'Fermer le menu' : 'Ouvrir le menu'"
              class="ml-1 flex h-10 w-10 flex-col items-center justify-center gap-1.5 md:hidden"
              @click="isOpen = !isOpen"
            >
              <span class="h-0.5 w-6 bg-ink-soft transition-transform duration-300" :class="{ 'translate-y-2 rotate-45': isOpen }" />
              <span class="h-0.5 w-6 bg-ink-soft transition-opacity duration-300" :class="{ 'opacity-0': isOpen }" />
              <span class="h-0.5 w-6 bg-ink-soft transition-transform duration-300" :class="{ '-translate-y-2 -rotate-45': isOpen }" />
            </button>
          </div>
        </div>

        <div v-if="isOpen" id="menu-mobile" class="border-t border-line p-2 md:hidden">
          <NuxtLink
            v-for="item in menuItems"
            :key="item.name"
            :to="item.href"
            class="block rounded-lg px-4 py-3 font-mono text-sm transition-colors hover:bg-surface-2 hover:text-ink"
            :class="isCurrent(item.href) ? 'text-accent-400' : 'text-ink-soft'"
          >
            {{ item.name }}
          </NuxtLink>
          <div class="flex gap-2 px-2 pt-2">
            <a
              v-for="social in socialLinks"
              :key="social.name"
              :href="social.href"
              :aria-label="social.name"
              target="_blank"
              rel="noopener noreferrer"
              class="rounded-lg p-2 text-ink-soft hover:text-accent-400"
            >
              <Icon :name="social.icon" class="h-5 w-5" />
            </a>
          </div>
        </div>
      </div>
    </div>
  </nav>
</template>

<script setup>
import { menuItems, socialLinks } from '~/data/site'

const route = useRoute()
const isOpen = ref(false)
const isScrolled = ref(false)

/**
 * Détection du défilement par écouteur natif.
 *
 * `useScroll` de VueUse était l'unique usage de `@vueuse/core` dans tout le
 * projet, et il imposait de différer son appel à `onMounted` puisque `window`
 * n'existe pas au rendu serveur. Quinze lignes remplacent la dépendance.
 *
 * `passive: true` empêche l'écouteur de retarder le défilement, et le
 * regroupement par `requestAnimationFrame` évite de réévaluer à chaque
 * événement.
 */
const SCROLL_THRESHOLD = 50
let pending = false

function readScroll() {
  if (pending) return
  pending = true
  requestAnimationFrame(() => {
    isScrolled.value = window.scrollY > SCROLL_THRESHOLD
    pending = false
  })
}

onMounted(() => {
  readScroll()
  window.addEventListener('scroll', readScroll, { passive: true })
})

onUnmounted(() => window.removeEventListener('scroll', readScroll))

// Referme le menu mobile à la navigation.
watch(() => route.path, () => {
  isOpen.value = false
})

/** Une rubrique est courante sur sa page et sur ses sous-pages (/projects/nash). */
function isCurrent(href) {
  return route.path === href || route.path.startsWith(`${href}/`)
}
</script>
