<template>
  <main class="mx-auto max-w-6xl">
    <PageHeader
      title="Parlons de votre projet"
      path="contact"
      subtitle="Une application à imaginer, des données à dompter, un existant à reprendre ? Décrivez le besoin, même flou : je réponds sous 48 heures ouvrées."
    />

    <div class="grid grid-cols-1 gap-12 lg:grid-cols-[1.3fr_1fr]">
      <div class="reveal" style="--delay: 80ms">
        <AppWindow title="contact.ts">
          <form class="relative space-y-6 p-6 sm:p-8" @submit.prevent="handleSubmit">
            <div class="grid gap-6 md:grid-cols-2">
              <div class="space-y-2">
                <label for="firstName" class="block font-mono text-sm text-ink-soft">
                  firstName: <span class="text-accent-400">string</span>
                </label>
                <input
                  id="firstName"
                  v-model="form.firstName"
                  type="text"
                  name="firstName"
                  autocomplete="given-name"
                  maxlength="60"
                  required
                  :class="fieldClass"
                >
              </div>
              <div class="space-y-2">
                <label for="lastName" class="block font-mono text-sm text-ink-soft">
                  lastName: <span class="text-accent-400">string</span>
                </label>
                <input
                  id="lastName"
                  v-model="form.lastName"
                  type="text"
                  name="lastName"
                  autocomplete="family-name"
                  maxlength="60"
                  required
                  :class="fieldClass"
                >
              </div>
            </div>

            <div class="space-y-2">
              <label for="email" class="block font-mono text-sm text-ink-soft">
                email: <span class="text-accent-400">string</span>
              </label>
              <input
                id="email"
                v-model="form.email"
                type="email"
                name="email"
                autocomplete="email"
                maxlength="254"
                required
                :class="fieldClass"
              >
            </div>

            <div class="space-y-2">
              <label for="message" class="block font-mono text-sm text-ink-soft">
                message: <span class="text-accent-400">string</span>
              </label>
              <textarea
                id="message"
                v-model="form.message"
                name="message"
                minlength="10"
                maxlength="5000"
                required
                aria-describedby="message-compteur"
                :class="`${fieldClass} h-40`"
              />
              <p id="message-compteur" class="font-mono text-xs text-ink-muted">{{ form.message.length }} / 5000</p>
            </div>

            <!-- Piège à bots : sorti du flux, ignoré par le clavier et les
                 lecteurs d'écran. Un envoi avec ce champ rempli reçoit un faux
                 succès côté serveur. -->
            <div class="absolute top-0 -left-[9999px]" aria-hidden="true">
              <label for="website">Website</label>
              <input
                id="website"
                v-model="form.website"
                type="text"
                name="website"
                tabindex="-1"
                autocomplete="off"
              >
            </div>

            <button
              type="submit"
              :disabled="isSubmitting"
              class="w-full rounded-lg bg-accent-400 py-3.5 font-mono text-sm font-medium text-canvas transition-colors hover:bg-accent-300 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {{ isSubmitting ? 'Envoi…' : 'await send(message)' }}
            </button>

            <!-- Information RGPD (art. 13) au point de collecte. -->
            <p class="text-xs leading-relaxed text-ink-muted">
              Vos nom, e-mail et message, ainsi que l'adresse IP de l'envoi, me sont
              transmis par e-mail pour répondre à votre demande. Ils ne sont ni
              stockés en base ni cédés à des tiers.
              <NuxtLink to="/mentions-legales#donnees" class="text-ink-soft underline hover:text-accent-400">Vos droits</NuxtLink>
            </p>
          </form>
        </AppWindow>
      </div>

      <div class="reveal space-y-6" style="--delay: 160ms">
        <div class="rounded-xl border border-line bg-surface p-6">
          <dl class="space-y-5 text-sm">
            <div class="flex gap-4">
              <dt class="flex w-24 shrink-0 items-center gap-2 font-mono text-ink-muted">
                <Icon name="heroicons:envelope" class="h-4 w-4" />e-mail
              </dt>
              <dd>
                <a :href="`mailto:${CONTACT_EMAIL}`" class="text-accent-400 hover:underline" data-umami-event="mailto">{{ CONTACT_EMAIL }}</a>
              </dd>
            </div>
            <div class="flex gap-4">
              <dt class="flex w-24 shrink-0 items-center gap-2 font-mono text-ink-muted">
                <Icon name="heroicons:map-pin" class="h-4 w-4" />secteur
              </dt>
              <dd class="text-ink">Reims et Grand Est sur place, toute la France à distance</dd>
            </div>
            <div class="flex gap-4">
              <dt class="flex w-24 shrink-0 items-center gap-2 font-mono text-ink-muted">
                <Icon name="heroicons:clock" class="h-4 w-4" />réponse
              </dt>
              <dd class="text-ink">Sous 48 heures ouvrées</dd>
            </div>
          </dl>
        </div>

        <div class="rounded-xl border border-line bg-surface p-6">
          <h2 class="text-lg font-semibold">Ce qui m'aide à vous répondre vite</h2>
          <ul class="mt-4 space-y-2.5 text-sm leading-relaxed">
            <li v-for="hint in hints" :key="hint" class="flex gap-3">
              <span class="text-accent-400">›</span>
              <span>{{ hint }}</span>
            </li>
          </ul>
        </div>
      </div>
    </div>

    <div
      v-if="showToast"
      role="status"
      aria-live="polite"
      class="fixed right-4 bottom-4 z-50 rounded-lg border px-6 py-3 font-mono text-sm shadow-lg"
      :class="toastIsError ? 'border-danger/50 bg-surface-2 text-danger' : 'border-success/50 bg-surface-2 text-success'"
    >
      {{ toastMessage }}
    </div>
  </main>
</template>

<script setup>
import { CONTACT_EMAIL } from '~/data/site'

useSeoMeta({
  title: 'Contact et devis',
  description:
    'Contactez Fabien Lubin, développeur full-stack freelance à Reims. Devis '
    + 'gratuit pour une application sur mesure, web ou mobile. Réponse sous 48 h.',
  ogType: 'website',
})

useSchemaOrg([
  defineBreadcrumb({
    itemListElement: [
      { name: 'Accueil', item: '/' },
      { name: 'Contact', item: '/contact' },
    ],
  }),
])

const fieldClass = 'w-full rounded-lg border border-line-strong bg-canvas px-4 py-2.5 text-ink placeholder:text-ink-muted focus:border-accent-400 focus:ring-0 focus:outline-hidden'

const hints = [
  'La nature du projet : application métier, données, IA, mobile, reprise d\'un existant',
  'Les données en jeu : d\'où elles viennent, à quoi elles servent',
  'Une échéance, même approximative',
  'Un ordre de budget, pour cadrer la proposition',
]

const EMPTY_FORM = { firstName: '', lastName: '', email: '', message: '', website: '' }

const form = ref({ ...EMPTY_FORM })
const isSubmitting = ref(false)
const showToast = ref(false)
const toastMessage = ref('')
const toastIsError = ref(false)

let toastTimer

function notify(message, isError = false) {
  toastMessage.value = message
  toastIsError.value = isError
  showToast.value = true
  clearTimeout(toastTimer)
  toastTimer = setTimeout(() => {
    showToast.value = false
  }, 6000)
}

onUnmounted(() => clearTimeout(toastTimer))

async function handleSubmit() {
  // Le bouton est déjà `disabled`, mais un double submit peut passer par la
  // touche Entrée avant le re-rendu.
  if (isSubmitting.value) return

  isSubmitting.value = true

  try {
    await $fetch('/api/contact', { method: 'POST', body: form.value })
    form.value = { ...EMPTY_FORM }
    notify('Message envoyé. Je vous réponds sous 48 heures ouvrées.')
    // Conversion mesurée sans aucune donnée du formulaire.
    window.umami?.track('contact-envoye')
  }
  catch (error) {
    // Le serveur expose un message destiné à l'utilisateur pour 400/429/502/503 ;
    // tout le reste retombe sur un texte générique.
    notify(error?.data?.message || 'Une erreur est survenue. Veuillez réessayer.', true)
  }
  finally {
    isSubmitting.value = false
  }
}
</script>
