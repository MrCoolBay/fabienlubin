/**
 * Réalisations — source unique des cartes, des études de cas, du sitemap et
 * du JSON-LD.
 *
 * RÈGLE DE CONTENU : chaque affirmation doit être vérifiable dans une source
 * publique (site du projet, dépôt GitHub, ce dépôt). Aucun chiffre, client ou
 * résultat inventé. Nash est en développement : on n'en publie que ce que
 * just-nash.com affiche déjà, sans détail d'architecture interne.
 */

export type ProjectSection = {
  /** Intertitre de la section (h2 de l'étude de cas). */
  title: string
  /** Paragraphes. La première phrase doit se suffire à elle-même (citabilité). */
  body: string[]
  /** Liste à puces facultative. */
  points?: string[]
}

export type Project = {
  slug: string
  name: string
  /** Rôle et nature du projet, une ligne. */
  kind: string
  /** Statut affiché en pastille. */
  status: string
  year: string
  /** Accroche courte, carte et méta-description. */
  tagline: string
  /** Résumé « réponse directe » en tête d'étude de cas. */
  summary: string
  stack: string[]
  /** Mots-clés de domaine, réutilisés en JSON-LD (`keywords`). */
  domains: string[]
  links: Array<{ label: string, href: string }>
  image?: { src: string, alt: string, width: number, height: number }
  sections: ProjectSection[]
  /** Date de dernière révision du texte (ISO), exposée en `dateModified`. */
  updated: string
  featured?: boolean
}

export const projects: Project[] = [
  {
    slug: 'nash',
    name: 'Nash',
    kind: 'Cofondateur · SaaS B2B',
    status: 'En développement',
    year: '2026',
    tagline:
      'Des agents IA tiennent la réunion à votre place et rendent un relevé de décision.',
    summary:
      'Nash est un SaaS B2B que je cofonde et dont je conçois et développe la '
      + 'plateforme : chaque participant d\'une réunion confie sa position à son '
      + 'propre agent IA, les agents négocient, reviennent vers leur humain en '
      + 'cas de doute, puis rendent un relevé qui classe chaque point en accord, '
      + 'divergence ou refus.',
    stack: ['Nuxt 4', 'TypeScript', 'FastAPI', 'PostgreSQL', 'Agents IA', 'OIDC'],
    domains: ['agents IA', 'négociation automatisée', 'SaaS B2B', 'théorie des jeux'],
    links: [{ label: 'just-nash.com', href: 'https://just-nash.com' }],
    featured: true,
    updated: '2026-12-15',
    sections: [
      {
        title: 'Le problème',
        body: [
          'Une grande partie des réunions sert à partager du contexte, aligner des '
          + 'positions et confirmer des décisions. Ce travail compte ; y passer sa '
          + 'semaine, non. Et ce qui a été décidé finit dispersé entre des notes et '
          + 'des relances.',
        ],
      },
      {
        title: 'Le principe',
        body: [
          'Chaque participant rédige un brief pour son agent : ses objectifs, sa '
          + 'marge de manœuvre, sa position de repli. C\'est le mandat que l\'agent '
          + 'défend. Les agents échangent ensuite des propositions à tour de rôle, '
          + 'comme le modélise la théorie de la négociation de John F. Nash, dont le '
          + 'produit tire son nom.',
          'L\'humain reste dans la boucle : quand une décision sort du mandat ou qu\'il '
          + 'manque une information, l\'agent pose la question à son humain, qui '
          + 'répond quand il le souhaite. La réunion reprend avec sa réponse.',
        ],
        points: [
          'Accord : le point est validé par toutes les parties.',
          'Divergence : les positions restent éloignées, et le relevé le dit.',
          'Refus : une partie a décliné, conformément à son mandat.',
        ],
      },
      {
        title: 'Ce que je construis',
        body: [
          'Une plateforme complète, de l\'interface à l\'orchestration des agents : '
          + 'application web en Nuxt 4, API en Python, traitements asynchrones '
          + 'durables, gestion de l\'identité déléguée à un fournisseur OIDC '
          + '(double facteur, passkeys). Le tout pensé pour être hébergé en France '
          + 'et traité selon le RGPD, avec le choix du modèle d\'IA laissé au client.',
        ],
        points: [
          'Modélisation d\'un domaine complexe : mandats, tours de négociation, '
          + 'relevés de décision.',
          'Orchestration d\'agents IA avec retour humain asynchrone.',
          'Sécurité dès la conception : authentification déléguée, données '
          + 'hébergées en France.',
        ],
      },
      {
        title: 'Où en est le projet',
        body: [
          'Nash est en développement actif, avec un accès anticipé sur invitation. '
          + 'La liste d\'attente est ouverte sur just-nash.com.',
        ],
      },
    ],
  },
  {
    slug: 'trame',
    name: 'Trame',
    kind: 'Projet personnel · Code ouvert',
    status: 'En construction',
    year: '2026',
    tagline:
      'Plusieurs agents de code dans un même répertoire, avec une coordination imposée et observable.',
    summary:
      'Trame est un outil local écrit en Rust qui fait travailler plusieurs agents '
      + 'de code dans un répertoire partagé : au lieu d\'isoler chaque agent, il '
      + 'fait passer leurs écritures par un registre d\'admission qui détecte '
      + 'quand un agent raisonne sur un fichier modifié entre-temps par un autre.',
    stack: ['Rust', 'macOS', 'Local-first'],
    domains: ['agents de code', 'coordination', 'systèmes concurrents', 'outillage développeur'],
    links: [{ label: 'Code sur GitHub', href: 'https://github.com/MrCoolBay/trame' }],
    updated: '2026-12-15',
    sections: [
      {
        title: 'La thèse',
        body: [
          'Les outils concurrents isolent chaque agent dans une copie de travail. '
          + 'L\'isolement supprime les collisions, mais rend la coordination '
          + 'impossible : chaque agent est aveugle aux autres par construction. '
          + 'Trame fait le pari inverse : répertoire partagé, coordination imposée.',
        ],
      },
      {
        title: 'Le cas que personne ne voit',
        body: [
          'L\'agent A lit un fichier et retient la signature d\'une fonction. '
          + 'L\'agent B renomme cette fonction. L\'agent A écrit alors un autre '
          + 'fichier qui appelle l\'ancien nom. Deux fichiers différents : aucun '
          + 'verrou par fichier ne voit rien, et pourtant le projet est cassé.',
          'Trame détecte cette lecture périmée au moment de l\'écriture et en '
          + 'informe l\'agent, qui relit et s\'adapte. Il ne bloque pas : il informe.',
        ],
      },
      {
        title: 'Choix techniques',
        body: [
          'Un seul binaire Rust, sans compte, sans serveur, sans cloud. Les '
          + 'décisions de conception sont tracées dans des ADR, et les mesures '
          + 'sont publiées avec leurs limites : le dépôt indique noir sur blanc '
          + 'ce que l\'outil fait aujourd\'hui et ce qu\'il ne fait pas encore.',
        ],
      },
    ],
  },
  {
    slug: 'lunivers-sedan',
    name: 'L\'Univers — Sedan',
    kind: 'Client · Site vitrine',
    status: 'En ligne',
    year: '2025',
    tagline:
      'Site vitrine d\'un bar historique de Sedan : contrôle d\'âge, carte, galerie et horaires.',
    summary:
      'Site vitrine du bar L\'Univers, institution sedanaise depuis 1932, '
      + 'réalisé en Nuxt : contrôle d\'âge à l\'entrée, carte des boissons, '
      + 'galerie et page de localisation avec horaires.',
    stack: ['Nuxt', 'Vue 3'],
    domains: ['site vitrine', 'commerce local'],
    links: [{ label: 'lunivers-sedan.fr', href: 'https://www.lunivers-sedan.fr' }],
    image: {
      src: '/projects/lunivers-sedan.webp',
      alt: 'Page d\'accueil du site du bar L\'Univers à Sedan',
      width: 400,
      height: 268,
    },
    updated: '2026-12-15',
    sections: [
      {
        title: 'Le besoin',
        body: [
          'Donner à un établissement ancré dans sa ville une présence en ligne '
          + 'simple à consulter sur mobile : ce qu\'on y boit, à quoi ressemble le '
          + 'lieu, quand il est ouvert et comment s\'y rendre.',
        ],
      },
      {
        title: 'La réalisation',
        body: [
          'Un site Nuxt léger : contrôle d\'âge à l\'entrée, exigé pour un débit de '
          + 'boissons, carte, galerie et page pratique. Les visuels sont servis en '
          + 'WebP avec des variantes adaptées à chaque taille d\'écran.',
        ],
      },
    ],
  },
  {
    slug: 'fabienlubin-fr',
    name: 'fabienlubin.fr',
    kind: 'Projet personnel · Code ouvert',
    status: 'En ligne',
    year: '2026',
    tagline:
      'Ce site : un portfolio durci, auto-hébergé et vérifié par 79 tests de sécurité rejouables.',
    summary:
      'Ce portfolio est un site Nuxt 4 auto-hébergé dont la seule surface '
      + 'd\'écriture, le formulaire de contact, est durcie et vérifiée par une '
      + 'campagne de 79 contrôles de sécurité rejouable en une commande.',
    stack: ['Nuxt 4', 'Tailwind 4', 'Nitro', 'Zod', 'Coolify'],
    domains: ['sécurité applicative', 'SEO technique', 'auto-hébergement'],
    links: [{ label: 'Code sur GitHub', href: 'https://github.com/MrCoolBay/newportfolio' }],
    updated: '2026-12-15',
    sections: [
      {
        title: 'Un formulaire de contact traité comme une surface d\'attaque',
        body: [
          'L\'ordre des contrôles est délibéré : type de contenu, taille vérifiée '
          + 'avant toute lecture du corps, origine, débit par IP, puis validation '
          + 'stricte. Les retours à la ligne sont refusés dans tout champ réinjecté '
          + 'dans un en-tête de mail, ce qui ferme l\'injection d\'en-têtes SMTP.',
        ],
        points: [
          'Schéma Zod strict : toute clé inconnue est refusée.',
          'Quota par IP et quota global, piège à robots silencieux.',
          'STARTTLS obligatoire et certificat vérifié vers le relais SMTP.',
          'Aucun détail d\'erreur interne renvoyé au navigateur.',
        ],
      },
      {
        title: 'Aucune ressource tierce dans le navigateur',
        body: [
          'La politique de sécurité du contenu n\'autorise que la propre origine du '
          + 'site. Les polices, les icônes et la mesure d\'audience sont servies '
          + 'depuis le même domaine, et le résumé GitHub passe par une route serveur '
          + 'mise en cache plutôt que par un widget distant.',
        ],
      },
      {
        title: 'Vérifié, pas déclaré',
        body: [
          'Une campagne de 79 tests boîte noire tourne contre le build de '
          + 'production avec un relais SMTP factice : en-têtes, exposition de '
          + 'fichiers, injections, pollution de prototype, fuites d\'information, '
          + 'limitation de débit. L\'intégration continue la rejoue à chaque '
          + 'modification, avec l\'audit des dépendances.',
        ],
      },
    ],
  },
  {
    slug: 'rcurl',
    name: 'rcurl',
    kind: 'Projet d\'école · Code ouvert',
    status: 'Terminé',
    year: '2026',
    tagline:
      'Un raccourcisseur d\'URL conteneurisé : Nuxt, PostgreSQL, cache Redis et Nginx.',
    summary:
      'rcurl est un raccourcisseur d\'URL full-stack orchestré avec Docker '
      + 'Compose : une application Nuxt 4 derrière Nginx, PostgreSQL pour le '
      + 'stockage et Redis comme cache de résolution des liens.',
    stack: ['Nuxt 4', 'PostgreSQL', 'Redis', 'Nginx', 'Docker Compose'],
    domains: ['architecture conteneurisée', 'cache', 'reverse proxy'],
    links: [{ label: 'Code sur GitHub', href: 'https://github.com/MrCoolBay/rcurl' }],
    updated: '2026-12-15',
    sections: [
      {
        title: 'L\'architecture',
        body: [
          'Quatre services sur un réseau interne, un seul port publié : Nginx est '
          + 'l\'unique point d\'entrée, l\'application consulte d\'abord Redis pour '
          + 'résoudre un lien court, puis PostgreSQL en repli, qui reste la source '
          + 'de vérité.',
        ],
        points: [
          'Base et cache jamais exposés sur l\'hôte.',
          'Volume nommé pour la persistance des liens.',
          'Démarrage complet en une commande.',
        ],
      },
    ],
  },
]

export function findProject(slug: string): Project | undefined {
  return projects.find(project => project.slug === slug)
}
