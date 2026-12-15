<template>
  <main>
    <PageHeader
      title="Parlons de votre projet"
      path="contact"
      subtitle="Je suis disponible en freelance. Décrivez-moi votre besoin, même s'il est encore flou : je vous réponds sous 48 heures ouvrées."
    />

    <div class="grid grid-cols-1 gap-14 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
      <form class="relative space-y-6" @submit.prevent="handleSubmit">
        <div class="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div class="space-y-2">
            <label for="firstName" class="block font-mono text-sm text-ink">Prénom</label>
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
            <label for="lastName" class="block font-mono text-sm text-ink">Nom</label>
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
          <label for="email" class="block font-mono text-sm text-ink">E-mail</label>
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
          <label for="message" class="block font-mono text-sm text-ink">Votre projet</label>
          <textarea
            id="message"
            v-model="form.message"
            name="message"
            minlength="10"
            maxlength="5000"
            required
            aria-describedby="message-compteur"
            :class="`${fieldClass} h-48`"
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
          class="w-full cursor-pointer bg-ink px-6 py-3.5 sm:w-auto font-mono text-sm font-semibold text-paper transition-colors hover:bg-ink-soft disabled:cursor-not-allowed disabled:opacity-60"
        >
          {{ isSubmitting ? 'Envoi…' : 'Envoyer' }}
        </button>

        <!-- Information RGPD (art. 13) au point de collecte. -->
        <p class="max-w-xl text-xs leading-relaxed text-ink-muted">
          Vos nom, e-mail et message, ainsi que l'adresse IP de l'envoi, me sont
          transmis par e-mail pour répondre à votre demande. Ils ne sont ni
          stockés en base ni cédés à des tiers.
          <NuxtLink to="/mentions-legales#donnees" class="link">Vos droits</NuxtLink>
        </p>
      </form>

      <div class="space-y-12">
        <dl class="space-y-4 font-mono text-sm">
          <div>
            <dt class="text-ink-muted">e-mail</dt>
            <dd><a :href="`mailto:${CONTACT_EMAIL}`" class="link" data-umami-event="mailto">{{ CONTACT_EMAIL }}</a></dd>
          </div>
          <div>
            <dt class="text-ink-muted">secteur</dt>
            <dd class="text-ink">Reims et Grand Est sur place, toute la France à distance</dd>
          </div>
          <div>
            <dt class="text-ink-muted">réponse</dt>
            <dd class="text-ink">sous 48 heures ouvrées</dd>
          </div>
        </dl>

        <section aria-labelledby="titre-indices">
          <h2 id="titre-indices" class="text-lg font-semibold">Ce qui m'aide à vous répondre vite</h2>
          <ul class="mt-4 space-y-2.5 leading-relaxed">
            <li v-for="hint in hints" :key="hint" class="flex gap-3">
              <span class="font-mono text-accent-700" aria-hidden="true">-</span>
              <span>{{ hint }}</span>
            </li>
          </ul>
        </section>
      </div>
    </div>

    <div
      v-if="showToast"
      role="status"
      aria-live="polite"
      class="fixed right-4 bottom-4 z-50 border-l-4 bg-paper-2 px-6 py-3 font-mono text-sm shadow-lg"
      :class="toastIsError ? 'border-danger text-danger' : 'border-success text-success'"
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

const fieldClass = 'w-full border border-line-strong bg-paper px-4 py-2.5 text-ink focus:border-ink focus:ring-2 focus:ring-accent-600 focus:outline-hidden'

const hints = [
  'Ce que vous voulez construire, ou ce qui coince aujourd\'hui',
  'Les données en jeu : d\'où elles viennent, qui s\'en sert',
  'Une date qui compte pour vous, même approximative',
  'Un ordre de budget, si vous en avez un',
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
