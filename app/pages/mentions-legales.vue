<template>
  <main class="mx-auto max-w-3xl">
    <div>
      <PageHeader title="Mentions légales" path="legal" />

      <div class="space-y-10 leading-relaxed text-ink-soft">
        <section>
          <h2 class="text-lg font-semibold text-ink">Éditeur du site</h2>
          <dl class="mt-4 space-y-3">
            <div v-for="row in publisher" :key="row.label" class="flex flex-col gap-1 sm:flex-row sm:gap-4">
              <dt class="w-56 shrink-0 font-mono text-sm text-ink-muted">{{ row.label }}</dt>
              <dd>
                <a
                  v-if="row.mailto"
                  :href="`mailto:${row.value}`"
                  class="text-accent-400 hover:underline"
                >{{ row.value }}</a>
                <span v-else>{{ row.value }}</span>
              </dd>
            </div>
          </dl>
          <p class="mt-4 text-sm">
            Les informations d'immatriculation, dont l'adresse du siège, sont
            consultables sur
            <a
              :href="`https://annuaire-entreprises.data.gouv.fr/entreprise/${SIREN}`"
              target="_blank"
              rel="noopener noreferrer"
              class="text-accent-400 hover:underline"
            >l'annuaire des entreprises</a>, service public de la DINUM.
          </p>
        </section>

        <section>
          <h2 class="text-lg font-semibold text-ink">Hébergement</h2>
          <p class="mt-3">
            Le site est auto-hébergé par l'éditeur (plateforme Coolify) sur un
            serveur loué auprès de :
          </p>
          <p class="mt-3">
            Contabo GmbH<br>
            Welfenstrasse 22, 81541 Munich, Allemagne<br>
            Registre du commerce : AG München, HRB 180722<br>
            <a
              href="https://contabo.com/en/legal/impressum/"
              target="_blank"
              rel="noopener noreferrer"
              class="text-accent-400 hover:underline"
            >contabo.com — mentions légales</a>
          </p>
          <p class="mt-3 text-sm">
            Contabo ne publie pas de numéro de téléphone dans ses mentions
            légales ; le contact passe par son site.
          </p>
        </section>

        <section>
          <h2 class="text-lg font-semibold text-ink">Propriété intellectuelle</h2>
          <p class="mt-3">
            Le code source de ce site est publié sous licence MIT et consultable sur
            <a
              href="https://github.com/MrCoolBay/newportfolio"
              target="_blank"
              rel="noopener noreferrer"
              class="text-accent-400 hover:underline"
            >GitHub</a>. Cette licence ne couvre ni les contenus personnels ni les visuels
            des réalisations client, qui restent la propriété de leurs détenteurs
            respectifs et sont reproduits à titre de référence.
          </p>
        </section>

        <section id="donnees">
          <h2 class="text-lg font-semibold text-ink">Données personnelles</h2>
          <p class="mt-3">
            <strong class="text-ink">Formulaire de contact.</strong> Votre nom, votre
            adresse e-mail et votre message sont transmis par courrier électronique,
            dans le seul but de répondre à votre demande (base légale : mesures
            précontractuelles prises à votre demande). Ils ne sont ni stockés en
            base, ni cédés à un tiers. L'adresse IP de l'expéditeur est jointe au
            message pour permettre de traiter les abus (intérêt légitime). Les
            échanges sont conservés le temps nécessaire au suivi de la demande.
          </p>
          <p class="mt-3">
            <strong class="text-ink">Mesure d'audience.</strong> Le site utilise
            Umami, un outil libre auto-hébergé par l'éditeur : aucune donnée n'est
            transmise à un tiers. Il ne dépose aucun cookie et n'enregistre rien
            sur votre appareil. Il produit des statistiques agrégées (pages vues,
            provenance, type d'appareil, pays) ; l'adresse IP sert à déduire le pays
            et n'est pas conservée en clair (intérêt légitime : améliorer le site).
          </p>
          <p class="mt-3">
            Vous pouvez demander l'accès, la rectification, l'effacement de vos
            données ou vous opposer à leur traitement à l'adresse ci-dessus, et
            introduire une réclamation auprès de la
            <a
              href="https://www.cnil.fr/fr/adresser-une-plainte"
              target="_blank"
              rel="noopener noreferrer"
              class="text-accent-400 hover:underline"
            >CNIL</a>.
          </p>
        </section>

        <section>
          <h2 class="text-lg font-semibold text-ink">Cookies et stockage local</h2>
          <p class="mt-3">
            Ce site ne dépose aucun cookie et n'écrit rien dans le stockage de
            votre navigateur. Aucun outil publicitaire ni de suivi entre sites
            n'est utilisé, et aucune ressource n'est chargée depuis un domaine
            tiers.
          </p>
        </section>
      </div>
    </div>
  </main>
</template>

<script setup>
// Page légale : sans intérêt pour l'indexation, mais elle doit rester atteignable.
useSeoMeta({
  title: 'Mentions légales',
  description: 'Mentions légales de fabienlubin.fr : éditeur, hébergement chez Contabo, licence, données personnelles et mesure d\'audience sans cookie.',
  robots: 'noindex, follow',
})

const SIREN = '988265195'

/**
 * L'adresse du siège n'est volontairement pas publiée : c'est une adresse
 * personnelle, et l'exposer sur une page web la rend directement moissonnable.
 * Le SIREN renvoie à l'annuaire officiel, où elle figure déjà — l'information
 * reste donc accessible à qui la cherche légitimement.
 */
const publisher = [
  { label: 'Éditeur', value: 'Fabien Lubin — Entrepreneur individuel (EI)' },
  { label: 'SIREN', value: '988 265 195' },
  { label: 'Activité (code APE)', value: '62.01Z — Programmation informatique' },
  { label: 'Immatriculation au RNE', value: '19 juin 2025' },
  { label: 'Contact', value: 'bonjour@fabienlubin.fr', mailto: true },
]
</script>
