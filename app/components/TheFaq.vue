<template>
  <section aria-labelledby="titre-faq">
    <SectionTitle index="06" eyebrow="Questions fréquentes">
      <span id="titre-faq">Avant de se parler.</span>
    </SectionTitle>

    <div class="mt-12 divide-y divide-line rounded-xl border border-line bg-surface">
      <!-- <details> natif : accessible au clavier, lisible sans JavaScript, et
           le texte des réponses reste dans le HTML pour les moteurs. -->
      <details v-for="item in faq" :key="item.question" class="group px-6 py-5">
        <summary class="flex cursor-pointer list-none items-center justify-between gap-6 font-medium text-ink [&::-webkit-details-marker]:hidden">
          <h3 class="font-sans text-base font-medium tracking-normal">{{ item.question }}</h3>
          <Icon name="heroicons:plus" class="h-5 w-5 shrink-0 text-accent-400 transition-transform duration-300 group-open:rotate-45" />
        </summary>
        <p class="mt-4 max-w-3xl leading-relaxed">{{ item.answer }}</p>
      </details>
    </div>
  </section>
</template>

<script setup>
/**
 * Le format question/réponse est celui que les moteurs génératifs reprennent le
 * plus volontiers : une question explicite suivie d'une réponse autoportante se
 * cite sans contexte supplémentaire.
 *
 * Aucun tarif n'est annoncé : les prix réels ne sont pas connus et inventer un
 * montant exposerait à une réclamation. « Sur devis » est exact.
 */
const faq = [
  {
    question: 'Quels types de projets prenez-vous en freelance ?',
    answer:
      'Ma spécialité, ce sont les applications sur mesure : outils métier, '
      + 'plateformes qui manipulent beaucoup de données, intégration d\'agents IA, '
      + 'API et applications mobiles iOS et Android en React Native. Je prends '
      + 'aussi des sites vitrines, la reprise d\'un existant, et la mise en '
      + 'production ou la sécurisation d\'un projet déjà développé.',
  },
  {
    question: 'Intervenez-vous uniquement à Reims ?',
    answer:
      'Je suis basé à Reims et j\'interviens sur place dans le Grand Est. Les '
      + 'missions à distance sont la norme et couvrent toute la France : le suivi '
      + "se fait par visio et par écrit, avec un accès à l'avancement en continu.",
  },
  {
    question: 'Pouvez-vous intégrer de l\'IA dans mon application ?',
    answer:
      'Oui, quand elle a un rôle précis : extraire et classer des informations, '
      + 'assister une saisie, ou confier une tâche à un agent qui agit dans un '
      + 'cadre défini et rend des comptes. C\'est le cœur de Nash, que je '
      + 'cofonde. Je vous dirai aussi quand une règle classique fait mieux.',
  },
  {
    question: 'Combien coûte une application sur mesure ?',
    answer:
      'Le prix dépend du périmètre, des données à reprendre et des intégrations. '
      + 'Le devis est gratuit et établi après un premier échange sur votre '
      + 'besoin, sans engagement.',
  },
  {
    question: 'Quels sont vos délais ?',
    answer:
      "Ils dépendent de la charge en cours et du périmètre. Un site vitrine se "
      + 'compte en semaines, une application métier en mois. Je donne une date '
      + 'ferme avec le devis plutôt qu\'une estimation optimiste.',
  },
  {
    question: 'Puis-je reprendre la main sur le site après la livraison ?',
    answer:
      'Oui. Le code vous appartient et vous est livré avec sa documentation de '
      + 'mise en route. Rien ne dépend d\'un abonnement ou d\'un outil propriétaire '
      + "de mon côté, et vous restez libre de changer de prestataire.",
  },
  {
    question: 'Travaillez-vous avec une stack imposée ?',
    answer:
      "Mon terrain principal est Vue.js / Nuxt côté front, Node.js ou FastAPI "
      + "côté serveur, et React Native pour le mobile. Si votre existant repose "
      + 'sur autre chose, on en parle avant : je préfère refuser une mission que '
      + 'la mener sur un terrain que je ne maîtrise pas.',
  },
]

// Le même contenu, exposé en données structurées pour les moteurs.
// `defineQuestion` prend une seule question : on en produit un nœud par entrée.
useSchemaOrg(
  faq.map(item => defineQuestion({
    name: item.question,
    acceptedAnswer: item.answer,
  })),
)
</script>
