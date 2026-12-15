<!-- GÉNÉRÉ depuis AGENTS.md — NE PAS ÉDITER CE FICHIER.
     Modifier AGENTS.md, puis lancer : node .claude/tools/sync-agent-docs.mjs
     Destinataire : Claude Code. -->

# Portfolio fabienlubin.fr — instructions pour agents

Portfolio Nuxt 4 / Vue 3 / Tailwind 4. Site vitrine : pas d'authentification,
pas de base de données. La seule surface d'écriture est `POST /api/contact`.

## Avant toute commande

```bash
nvm use    # Node 24 LTS via .nvmrc
```

**Un seul runtime : Node 24.** C'est celui de l'image de production (Coolify), donc
`.nvmrc` et `engines.node` s'y tiennent. Cette égalité dev/prod n'est pas
cosmétique : deux bugs de ce projet venaient d'un décalage de version de Node.

Pièges déjà rencontrés :

- **Node impair (23, 25) ne marche pas** — ces versions ne sont pas LTS et sont
  hors de la plage supportée par Nuxt. Le Node par défaut de cette machine
  (25.x) en fait partie : toujours `nvm use` avant npm ou nuxt.
- **Node 22 n'est plus supporté ici.** Il fonctionne techniquement avec Nuxt,
  mais la production est en 24 et on ne maintient pas deux runtimes.
- **npm 10.9.x échoue** sur `npm install` (`Cannot read properties of null
  (reading 'edgesOut')`, bug arborist). npm >= 11 requis — Node 24 l'embarque.

## Commandes

| Commande | Rôle |
| --- | --- |
| `npm run dev` | serveur de dev |
| `npm run build` | build de production dans `.output/` |
| `npm run lint` / `npm run lint:fix` | ESLint |
| `npm run typecheck` | `vue-tsc` |
| `npm audit` | référence : **`found 0 vulnerabilities`** |
| `.claude/skills/security-audit/run.sh` | 79 contrôles de sécurité, référence **79 PASS / 0 FAIL** |
| `node .claude/tools/ai-council.mjs --status` | revue croisée multi-modèles |
| `node .claude/tools/sync-agent-docs.mjs --check` | vérifie que les fichiers dérivés sont à jour |

Ces scripts sont des exécutables shell ordinaires : ils fonctionnent depuis
n'importe quel agent ou terminal, indépendamment de l'outil qui les invoque.

## Structure (Nuxt 4)

Le code applicatif est sous **`app/`**, le code serveur reste à la **racine**.

```
app/{app,error}.vue  app/assets/css/main.css  app/{components,layouts,pages}/
app/data/            # contenu : projets (études de cas), navigation
server/{api,middleware,plugins,routes,utils}/
public/
```

Un `pages/` ou `components/` placé à la racine est **silencieusement ignoré** —
aucune erreur, la route n'existe simplement pas. C'est le piège n°1 de la
migration v3→v4 : vérifier l'emplacement de tout fichier nouveau.

## Tailwind 4 — il n'y a pas de fichier de config

La configuration est en CSS dans `app/assets/css/main.css` (`@import`,
`@plugin`). L'ancien `tailwind.config.js` a été supprimé : il était
intégralement du code mort.

Classes renommées en v4, **sans aucun avertissement au build** :

| v3 | v4 |
| --- | --- |
| `bg-gradient-to-*` | `bg-linear-to-*` |
| `flex-grow` / `flex-shrink-0` | `grow` / `shrink-0` |
| `outline-none` | `outline-hidden` |
| `rounded` nu / `shadow` nu | `rounded-sm` / `shadow-sm` |

Autres régressions de preflight v4 :

- Les `<button>` n'ont **plus** `cursor: pointer` : l'ajouter explicitement.
- La couleur de bordure par défaut est `currentColor`, plus `gray-200`.
- `@apply` dans un `<style>` de SFC exigerait une directive `@reference` :
  utiliser les variables du thème (`var(--color-blue-500)`).

**Conséquence pour toute relecture :** `bg-linear-to-r`, `grow`, `shrink-0`,
`outline-hidden` sont du Tailwind 4 **valide**. Ne pas les signaler comme des
fautes de frappe ou des classes inexistantes.

## Invariants de sécurité

`SECURITY.md` documente les contrôles en place **et les risques résiduels déjà
assumés** — le lire avant de signaler une faille, pour ne pas re-signaler un
risque déjà tranché. Ne jamais casser :

- **`server/api/*.ts` : l'ordre des contrôles est délibéré.** Taille vérifiée
  *avant* `readBody`, débit *avant* validation.
- **`z.strictObject`**, jamais `z.object` : les clés inconnues sont rejetées.
- **Rejet `CR`/`LF`/`NUL`** sur toute chaîne atteignant un en-tête SMTP ou HTTP
  (injection d'en-têtes, exploitable dans la version précédente du projet).
- **Jamais `error.message` au client.** Détail dans les logs, message générique
  en réponse.
- **`runtimeConfig.smtp.pass` reste vide dans `nuxt.config.ts`.** Une valeur par
  défaut lue depuis `process.env` serait figée dans `.output/`.
- **`requireTLS` + `rejectUnauthorized: true`** sur le transport SMTP.

Le périmètre compte pour calibrer une gravité : sans session ni action
authentifiée, un « contournement CSRF » sur le formulaire de contact relève de
l'abus, pas de la vulnérabilité.

`server/api/github.get.ts` est une exception assumée à l'ordre des contrôles :
c'est un GET sans entrée utilisateur, donc sans surface d'injection. Il n'a pas
besoin de validation Zod. Ce qui compte pour lui : garder le cache serveur
(l'API GitHub non authentifiée plafonne à 60 requêtes/heure et par IP), borner
les champs venus de GitHub, et se masquer côté client en cas d'échec plutôt que
de casser la page. Ne jamais y introduire de jeton d'accès : le site est public
et n'en a pas besoin.

**Aucune ressource tierce dans le navigateur.** La CSP est en `default-src
'self'` et `img-src 'self' data:`. Les cartes GitHub toutes faites
(github-readme-stats, ghchart…) sont des images distantes : elles seraient
bloquées. Passer par une route serveur, comme pour le résumé GitHub. Même
règle pour les polices (paquets `@fontsource-variable/*`, servis par Vite) et
la mesure d'audience (relais `server/routes/stats/`, voir plus bas).

### Hébergement : Coolify (Traefik devant l'application)

Le site tourne en conteneur sur un serveur Contabo, déployé par Coolify.
Traefik supprime les `X-Forwarded-*` envoyés par un client non approuvé et
pose l'IP réelle : `getRequestIP(event, { xForwardedFor: true })` est fiable
**tant que le port Node n'est pas exposé directement** sur l'hôte.

Mise en production = merge dans `main` : webhook GitHub → Coolify (Railpack).
GitHub Actions vérifie, ne déploie pas. Dans Coolify, *www redirect* reste sur
**No redirect** : le middleware `redirects` fait déjà apex → www, une
redirection inverse côté Coolify créerait une boucle.

### Mesure d'audience : Umami auto-hébergé

- `server/routes/stats/script.js.get.ts` sert le traceur, `stats/api/send.post.ts`
  relaie la collecte vers l'instance **interne** (`NUXT_UMAMI_HOST`). Taille
  bornée (8 Ko) avant lecture, débit par IP, **aucun cookie transmis**.
- Sans `NUXT_UMAMI_HOST` / `NUXT_PUBLIC_UMAMI_WEBSITE_ID`, les deux routes
  répondent 404 et aucun script n'est injecté.
- Événements : attributs `data-umami-event` sur les liens et boutons ;
  `umami.track('contact-envoye')` après un envoi réussi, **jamais** de donnée
  du formulaire dans un événement.
- Umami ne pose ni cookie ni stockage local : ne pas activer d'option qui en
  écrirait, sinon le consentement devient obligatoire (CNIL, art. 82).

### Normalisation d'URL : `server/middleware/redirects.ts`

308 de l'apex vers `www`, des majuscules vers les minuscules, et suppression
du slash final. Elle vit dans l'application pour ne pas dépendre d'une
configuration de proxy. Ne pas l'appliquer à `/api`, `/stats`, `/_nuxt` ni
aux fichiers.

## SEO — invariants à ne pas casser

- **Jamais de `canonical` dans `nuxt.config.ts`.** Une balise globale rend
  toutes les pages canoniques vers l'accueil et invite les moteurs à
  désindexer le reste. La canonical est calculée par route dans `app/app.vue`.
- **`SITE_URL` désigne `https://www.fabienlubin.fr`**, pas l'apex : celui-ci
  redirige en 308 (middleware `redirects`) et tout signal qui le traverse se
  dilue.
- **Une étude de cas par projet** (`/projects/<slug>`), générée depuis
  `app/data/projects.ts`, qui alimente aussi le sitemap, le JSON-LD
  (`TechArticle`) et `llms.txt`. Ajouter un projet = ajouter une entrée.
  Le `summary` est une réponse directe et autoportante : c'est le passage que
  les moteurs génératifs citent.
- **Chaque page a un titre et une description uniques**, via `useSeoMeta`. Des
  descriptions dupliquées valent une absence de description.
- **`public/og-image.png` doit exister** en 1200×630. Régénération :
  `scripts/generate-og-image.sh` (source `scripts/og-image.svg`). Ne pas
  installer `nuxt-og-image` : il tire un Chrome headless pour une carte
  statique.
- **Le graphe schema.org tient deux entités distinctes** : `Person`
  (`#identity`) et `ProfessionalService` (`#business`, lié par `founder`). Les
  fusionner produit un `Organization` porteur de `jobTitle` et `alumniOf`,
  propriétés réservées à `Person` — graphe invalide.
- **Aucune adresse postale dans le JSON-LD.** Le signal géographique passe par
  `areaServed`. Le siège est une adresse personnelle.
- **Les crawlers d'IA sont autorisés volontairement** dans `robots.groups`, et
  `/llms.txt` + `/llms-full.txt` (générés par `server/utils/llms.ts`) résument
  le site pour eux. C'est un choix de visibilité, pas un oubli.
- **Pas d'écran de chargement, pas de contenu masqué au rendu serveur.** Les
  animations sont en CSS (curseur du monogramme, transition de page) et ne touchent
  jamais la lisibilité : le HTML servi est visible tel quel. `@vueuse/motion`
  a été retiré parce qu'il rendait le contenu en `opacity: 0` jusqu'à
  l'hydratation, ce qui retardait le LCP.
- **Vérifications moteurs** : `NUXT_PUBLIC_VERIFICATION_GOOGLE` et
  `NUXT_PUBLIC_VERIFICATION_BING` posent les balises meta ; `NUXT_INDEXNOW_KEY`
  active `/indexnow.txt` et `node scripts/indexnow.mjs`.

## Secrets

Ne pas lire `.env` : son contenu atterrirait dans l'historique de la
conversation. Utiliser `.env.example` pour la structure. Pour vérifier qu'une
clé est renseignée sans révéler sa valeur :

```bash
node -e 'console.log(!!process.env.NUXT_SMTP_PASS)'
```

## Icônes

`<Icon name="famille:nom" />`. Le bundle est **local** avec
`fallbackToApi: false` : une famille non installée ne s'affiche pas, et aucune
requête externe ne compense. Familles disponibles : `logos`, `mdi`,
`simple-icons`, `heroicons`. En ajouter une :
`npm i -D @iconify-json/<famille>` puis l'inscrire dans
`icon.serverBundle.collections` de `nuxt.config.ts`.

## Conventions

Interface et commentaires de code en **français**, accents inclus.

### Charte graphique — « invite de commande »

Thème clair unique, fond papier. Le monogramme `/FabienLubin>` est un chemin
d'invite de commande et structure tout le site : chaque section s'ouvre par
`/FabienLubin/<chemin>>`. L'ambre sert de **surligneur** (`.mark`) sur quelques
mots, jamais en aplat décoratif.

**Ce qui a été retiré parce que ça « faisait IA »** (refonte de décembre 2026,
à ne pas réintroduire) : graphe de nœuds animé, fenêtres à trois pastilles,
grilles de cartes à icônes, sections numérotées « 01 / … », sur-titres en
capitales, pastille verte clignotante, fond quadrillé, formules du type
« … pas l'inverse » ou « Pas de gadget ».

Les couleurs passent **uniquement** par les jetons de `app/assets/css/main.css` :
jamais de couleur Tailwind brute (`amber-*`, `zinc-*`, `white`) ni
d'hexadécimal dans un composant. Seule exception assumée : les couleurs de
langages de `GitHubPanel`, qui sont des données GitHub.

| Jeton | Rôle |
| --- | --- |
| `paper`, `paper-2` | fonds |
| `line` | filets décoratifs |
| `line-strong` | bordures de champs (≥ 3:1) |
| `ink`, `ink-soft`, `ink-muted` | titres, corps, libellés secondaires |
| `accent-300` | surligneur `.mark` (fond, jamais du texte) |
| `accent-600` | barres, soulignés, bouton Nash `bg-accent-600 text-ink` |
| `accent-700`, `accent-800` | `/` et `>` du monogramme ; liens `.link` |
| `success`, `danger` | états |

Contrastes mesurés (tableau complet en tête de `main.css`) : `ink-muted` fait
5,4:1 sur `paper`, `accent-700` n'est autorisé en texte que sur `paper`,
`accent-600` seulement en décoration ou en gras ≥ 24 px. Toute nouvelle couleur
de texte se mesure avant d'être ajoutée.

Typographie : `font-mono` (JetBrains Mono, servie par `@fontsource-variable`)
pour les titres, le monogramme et les libellés ; pile système pour le corps.

### Structure visuelle

`<PageHeader title path subtitle>` porte le `h1` de chaque page (une page, un
seul `h1`). `<PromptHeading path>` titre les sections : sur mobile, l'invite
passe **sur sa propre ligne** au-dessus du titre (un chemin monospace long ne
se coupe pas et élargirait la page). Garder les chemins courts dans les
colonnes étroites ; la page Parcours utilise des `h2` simples soulignés.
Les projets sont des lignes de liste (`ProjectCard`), pas des cartes. Pas de
bandeau d'appel en bas de page : `TheFooter` porte le contact et la
disponibilité sur toutes les pages.

Mobile d'abord : vérifier toute page à **320 et 390 px** (largeur de
`scrollWidth` égale à la fenêtre), zones tactiles d'au moins 44 px en
navigation, boutons pleine largeur sous `sm`.

**Nash** : le site doit envoyer du trafic vers just-nash.com. Tout lien vers
Nash passe par `nashUrl('<emplacement>')` (`app/data/site.ts`, paramètres UTM)
avec `rel="noopener"` sans `noreferrer`, et l'attribut
`data-umami-event="nash"` + `data-umami-event-placement`.

### Contenu

Le site est à la fois CV et vitrine de l'auto-entreprise : toute page doit
laisser visible la disponibilité en freelance et un chemin vers `/contact`.
Les expériences et formations de `app/pages/about.vue` doivent rester
conformes au CV réel — ne jamais inventer de mission, de client, de chiffre ou
d'outil (missions France CyberDefense validées par le propriétaire le
2026-12-15). Pour Nash, ne publier que ce que just-nash.com affiche déjà :
c'est un produit en développement, cofondé avec un associé.

## Git

**Aucun trailer `Co-Authored-By` dans les messages de commit.** Le propriétaire
du dépôt n'en veut pas dans son historique, sans exception — y compris pour un
co-auteur d'agent. Le hook `.claude/hooks/commit-policy.mjs` refuse toute
commande `git commit`, `git merge`, `git tag -a` ou `gh pr create` dont le
message en contient un.

Ne committer et ne pousser que sur demande explicite.

## Attentes de restitution

Un build qui passe ne prouve rien sur le rendu : Tailwind 4 casse des classes
en silence. Pour toute modification visuelle, vérifier le CSS compilé ou la page
servie.

Sur un signalement de problème : `fichier:ligne`, ce qui casse, et un scénario
concret de déclenchement. Séparer ce qui a été **vérifié** de ce qui est
**supposé**. Ne pas gonfler une gravité pour faire nombre.

## Pour Claude Code

Outillage spécifique à Claude Code : skills `.claude/skills/`, sous-agents `.claude/agents/`, commandes `/audit` `/ship` `/council` `/upgrade-deps`.
