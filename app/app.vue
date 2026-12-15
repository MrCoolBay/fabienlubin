<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>

<script setup>
const route = useRoute()
const { siteUrl, verification, umami } = useRuntimeConfig().public

/**
 * Mesure d'audience Umami, servie depuis notre origine (`/stats/script.js`,
 * relayé par server/routes/stats). Sans cookie ni stockage local : rien n'est
 * écrit sur le terminal du visiteur. Le traceur suit seul les navigations
 * côté client ; les attributs `data-umami-event` des liens et boutons
 * déclarent les événements (CTA, liens sortants, formulaire).
 * `data-domains` limite la collecte au domaine de production.
 */
if (umami.websiteId) {
  useHead({
    script: [{
      'src': '/stats/script.js',
      'defer': true,
      'data-website-id': umami.websiteId,
      'data-domains': new URL(siteUrl).hostname,
    }],
  })
}

/**
 * Canonical calculée par route.
 *
 * Elle était auparavant posée en dur dans `nuxt.config.ts`, donc identique sur
 * toutes les pages : chacune déclarait l'accueil comme sa version canonique,
 * ce qui invite les moteurs à désindexer /about, /projects et /contact.
 */
const canonical = computed(() => {
  // En minuscules : le routeur accepte `/About`, et une canonical qui reprend
  // la casse reçue déclarerait chaque variante comme une page distincte. Le
  // middleware serveur `redirects` redirige déjà ces variantes ; ceci couvre
  // la navigation côté client.
  const path = route.path === '/' ? '/' : route.path.replace(/\/+$/, '').toLowerCase()
  return `${siteUrl}${path}`
})

useHead({
  htmlAttrs: { lang: 'fr-FR' },
  link: [
    { rel: 'canonical', href: canonical },
    // Site monolingue : `x-default` évite que les moteurs supposent
    // l'existence de variantes traduites.
    { rel: 'alternate', hreflang: 'fr-FR', href: canonical },
    { rel: 'alternate', hreflang: 'x-default', href: canonical },
  ],
  meta: [
    { property: 'og:url', content: canonical },
    // Vérification de propriété Search Console / Bing Webmaster Tools.
    // Valeurs publiques par nature, fournies par l'environnement de déploiement.
    ...(verification.google ? [{ name: 'google-site-verification', content: verification.google }] : []),
    ...(verification.bing ? [{ name: 'msvalidate.01', content: verification.bing }] : []),
  ],
})

/**
 * Graphe schema.org global.
 *
 * Il sert deux publics : les moteurs classiques, pour les résultats enrichis
 * et le référencement local ; et les moteurs génératifs, qui consomment
 * massivement le JSON-LD parce que c'est la seule partie d'une page dont la
 * sémantique est explicite.
 *
 * Aucune adresse postale n'y figure : le siège est une adresse personnelle. Le
 * signal géographique passe par `areaServed`, qui est précisément ce que les
 * moteurs attendent d'un prestataire de services.
 */
/**
 * Image commune à la personne et à l'activité. Déclarée une fois avec un `@id`
 * absolu : nuxt-schema-org 7 numérote sinon les images par page
 * (`/about#/schema/image/1`), et la même entité changerait d'image d'une page
 * à l'autre.
 */
const siteImage = {
  '@type': 'ImageObject',
  '@id': `${siteUrl}/#og-image`,
  'url': `${siteUrl}/og-image.png`,
  'contentUrl': `${siteUrl}/og-image.png`,
  'width': 1200,
  'height': 630,
}

useSchemaOrg([
  definePerson({
    name: 'Fabien Lubin',
    jobTitle: 'Développeur full-stack',
    description:
      'Développeur full-stack à Reims, spécialisé dans les applications sur mesure '
      + 'à forte composante données : Vue.js / Nuxt, FastAPI, React Native, agents '
      + 'IA. Cofondateur de Nash, alternant chez France CyberDefense et freelance.',
    image: siteImage,
    url: siteUrl,
    email: 'bonjour@fabienlubin.fr',
    knowsLanguage: ['fr-FR', 'en'],
    knowsAbout: [
      'Vue.js', 'Nuxt', 'TypeScript', 'React Native', 'Node.js',
      'Python', 'FastAPI', 'PostgreSQL', 'Rust', 'Docker', 'Intégration continue',
      'Agents IA', 'Traitement de données', 'Applications métier sur mesure',
      'Cybersécurité applicative', 'Développement web', 'Développement mobile',
    ],
    worksFor: {
      '@type': 'Organization',
      'name': 'France CyberDefense',
    },
    alumniOf: {
      '@type': 'CollegeOrUniversity',
      'name': 'ESGI — École supérieure de génie informatique',
      'address': {
        '@type': 'PostalAddress',
        'addressLocality': 'Reims',
        'addressCountry': 'FR',
      },
    },
    sameAs: [
      'https://github.com/MrCoolBay',
      'https://www.linkedin.com/in/fabien-lubin-695344291/',
    ],
  }),

  // Nash : entreprise cofondée, liée à la personne par `founder`.
  {
    '@type': 'Organization',
    '@id': 'https://just-nash.com/#organization',
    'name': 'Nash',
    'url': 'https://just-nash.com',
    'founder': { '@id': `${siteUrl}/#identity` },
  },

  defineWebSite({
    name: 'Fabien Lubin — Développeur full-stack freelance',
    description:
      'Portfolio et vitrine freelance : sites vitrines, applications web et '
      + 'mobiles, API. Reims et Grand Est, missions à distance.',
    inLanguage: 'fr-FR',
  }),

  /**
   * L'activité est déclarée sur un `@id` distinct.
   *
   * Sans lui, le module fusionne Person et LocalBusiness en une identité
   * unique : le nœud sort typé `Organization` tout en portant `jobTitle` et
   * `alumniOf`, propriétés réservées à `Person` par schema.org. Le graphe
   * devenait invalide et l'entité personne disparaissait — précisément celle
   * qui compte sur un portfolio-CV.
   *
   * L'entrepreneur individuel et la personne sont juridiquement la même
   * entité ; `founder` exprime ce lien sans les confondre.
   */
  defineLocalBusiness({
    '@id': `${siteUrl}/#business`,
    '@type': 'ProfessionalService',
    'name': 'Fabien Lubin — Entrepreneur individuel',
    'founder': { '@id': `${siteUrl}/#identity` },
    'description':
      'Conception et développement d\'applications web et mobiles sur mesure, '
      + 'de plateformes de données, d\'API et d\'intégrations d\'agents IA. '
      + 'Conteneurisation, intégration continue et durcissement applicatif.',
    'url': siteUrl,
    'email': 'bonjour@fabienlubin.fr',
    'image': siteImage,
    'priceRange': 'Sur devis',
    'identifier': { '@type': 'PropertyValue', 'name': 'SIREN', 'value': '988265195' },
    'foundingDate': '2025-06-19',
    'areaServed': [
      { '@type': 'City', 'name': 'Reims' },
      { '@type': 'AdministrativeArea', 'name': 'Grand Est' },
      { '@type': 'Country', 'name': 'France' },
    ],
    'availableLanguage': ['fr-FR', 'en'],
    'hasOfferCatalog': {
      '@type': 'OfferCatalog',
      'name': 'Prestations',
      'itemListElement': [
        'Application métier sur mesure',
        'Plateforme et traitement de données',
        'Intégration d\'agents IA',
        'Développement d\'application mobile iOS et Android',
        'Création de site vitrine',
        'Sécurisation et mise en production',
      ].map(name => ({
        '@type': 'Offer',
        'itemOffered': { '@type': 'Service', 'name': name },
      })),
    },
  }),
])

</script>

<style>
/* Transition de page : fondu court, neutralisé si l'utilisateur réduit le mouvement (main.css). */
.page-enter-active,
.page-leave-active {
  transition: opacity 0.25s ease;
}

.page-enter-from,
.page-leave-to {
  opacity: 0;
}
</style>
