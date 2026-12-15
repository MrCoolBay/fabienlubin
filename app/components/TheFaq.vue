<template>
  <section aria-labelledby="titre-faq">
    <PromptHeading id="titre-faq" path="faq">Les questions qu'on me pose</PromptHeading>

    <div class="mt-8 border-b border-line">
      <!-- <details> natif : accessible au clavier, lisible sans JavaScript, et
           le texte des réponses reste dans le HTML pour les moteurs. -->
      <details v-for="item in faq" :key="item.question" class="group border-t border-line py-5">
        <summary class="flex cursor-pointer list-none items-baseline gap-4 [&::-webkit-details-marker]:hidden">
          <span class="w-4 shrink-0 font-mono font-bold text-accent-700" aria-hidden="true"><span class="group-open:hidden">+</span><span class="hidden group-open:inline">−</span></span>
          <h3 class="font-sans text-base font-semibold text-ink">{{ item.question }}</h3>
        </summary>
        <p class="mt-3 max-w-3xl pl-8 leading-relaxed">{{ item.answer }}</p>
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
      'Surtout des applications sur mesure : outils métier, plateformes qui '
      + 'brassent beaucoup de données, agents IA branchés sur un vrai processus, '
      + 'API, applis mobiles iOS et Android en React Native. Je prends aussi des '
      + 'sites vitrines, la reprise d\'un code existant et la mise en production '
      + 'd\'un projet déjà écrit.',
  },
  {
    question: 'Intervenez-vous uniquement à Reims ?',
    answer:
      'J\'habite à Reims et je me déplace dans le Grand Est. Le reste du temps '
      + 'je travaille à distance, partout en France : on se parle en visio, on '
      + "s'écrit, et vous voyez l'avancement au fil de l'eau.",
  },
  {
    question: 'Pouvez-vous intégrer de l\'IA dans mon application ?',
    answer:
      'Oui, si elle sert à quelque chose de précis : extraire et classer des '
      + 'informations, aider à la saisie, confier une tâche à un agent qui agit '
      + 'dans un cadre défini. C\'est ce que je construis avec Nash. Et si une '
      + 'simple règle suffit, je vous le dirai.',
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
      "Ça dépend du périmètre et de ce que j'ai en cours. Un site vitrine, c'est "
      + 'quelques semaines ; une application métier, quelques mois. La date que '
      + 'je donne avec le devis, je la tiens.',
  },
  {
    question: 'Puis-je reprendre la main sur le site après la livraison ?',
    answer:
      'Oui. Le code est à vous, livré avec sa documentation de mise en route. '
      + 'Aucun abonnement ni outil maison ne vous attache à moi : vous pouvez '
      + 'changer de prestataire quand vous voulez.',
  },
  {
    question: 'Travaillez-vous avec une stack imposée ?',
    answer:
      "Je travaille surtout avec Vue.js et Nuxt pour l'interface, Node.js ou "
      + "FastAPI côté serveur, React Native pour le mobile. Si votre existant "
      + 'tourne sur autre chose, on en parle avant ; si je ne connais pas assez '
      + 'le terrain, je vous le dis.',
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
