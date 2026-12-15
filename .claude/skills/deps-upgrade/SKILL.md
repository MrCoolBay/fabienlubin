---
name: deps-upgrade
description: Procédure de montée de version et d'hygiène des dépendances de ce projet Nuxt 4, avec les pièges spécifiques (Node LTS, npm 11, Tailwind 4, secrets figés au build). À utiliser pour toute mise à jour de dépendance, correction de CVE, ou quand npm audit remonte quelque chose.
---

# Montée de version des dépendances

Le projet est passé de **48 vulnérabilités (5 critiques) à 0**. L'objectif de
cette procédure est que ça reste vrai.

## Préalables non négociables

```bash
nvm use          # .nvmrc -> Node 24 LTS
npm --version    # doit être >= 11
```

Deux pièges déjà rencontrés ici :

- **Node impair (23, 25) ne fonctionne pas.** Nuxt 4.5 exige
  `^22.19.0 || ^24.11.0 || >=26.0.0`. Node 25 est hors plage.
- **npm 10.9.x échoue** sur `npm install` avec
  `Cannot read properties of null (reading 'edgesOut')` (bug arborist).
  `npm i -g npm@11` règle le problème.

Le hook `session-doctor` signale les deux au démarrage de session.

## Procédure

```bash
nvm use
npm outdated                       # ce qui a bougé
npm audit                          # référence : "found 0 vulnerabilities"
npm install <pkg>@<version>
npm run lint && npm run typecheck && npm run build
npm audit                          # doit toujours dire 0
.claude/skills/security-audit/run.sh   # 79 PASS / 0 FAIL
```

Le hook `audit-deps` relance automatiquement `npm audit` dès que
`package.json` change et bloque sur une high/critical.

## Vérifier l'usage avant de garder une dépendance

Le `tailwind.config.js` d'origine était **intégralement du code mort**, et deux
plugins Tailwind sur trois n'étaient jamais utilisés. Avant de monter une
dépendance, vérifie qu'elle sert :

```bash
grep -rn "<motif>" app server nuxt.config.ts
```

Supprimer bat mettre à jour.

## Pièges par écosystème

**Tailwind 4** — plus de `tailwind.config.js`, la configuration est en CSS dans
`app/assets/css/main.css`. Classes renommées en v4 :
`bg-gradient-to-*` → `bg-linear-to-*`, `flex-grow` → `grow`,
`flex-shrink-0` → `shrink-0`, `outline-none` → `outline-hidden`,
`rounded` nu → `rounded-sm`. Le preflight v4 ne met plus `cursor: pointer`
sur les `<button>`. `@apply` dans un `<style>` de SFC exigerait une directive
`@reference` : préférer les variables CSS du thème.

**`overrides` de `package.json`** — deux épinglages, chacun à retirer dès
que sa cause disparaît (vérifier par `npm ls <pkg> --all` puis un build) :

- (historique) `unimport: 7.0.3` posé le 2026-12-15 contre
  `failed to find "LazyIcon"` (unimport 7.1.0 / 7.2.0) ; retiré le même jour
  avec `@nuxt/icon`, devenu inutile. Le build passe avec unimport 7.2.1.
- `tar` sous `@mapbox/node-pre-gyp` et `readdir-glob` sous `archiver` —
  CVE de dépendances de build (non atteignables à l'exécution), forcées pour
  garder `found 0 vulnerabilities`.

Après modification d'un override, npm garde les copies imbriquées du lockfile :
supprimer leurs entrées `node_modules/**/<pkg>` de `package-lock.json` avant
`npm install`.

**npm 11.x** n'exécute plus les scripts d'installation non approuvés
(`esbuild`, `fsevents`) : l'avertissement `install-scripts` est attendu, le
build fonctionne sans.

**Nuxt 4** — code applicatif sous `app/`, code serveur à la racine.
`compatibilityDate` change des défauts Nitro : rebuilder après l'avoir touché.

**Secrets** — ne jamais donner à `runtimeConfig.smtp.pass` une valeur par
défaut lue depuis `process.env` : elle serait figée dans `.output/`. Vérifier :

```bash
grep -rl "$(grep NUXT_SMTP_PASS .env.example | cut -d= -f2)" .output || echo "pas de fuite"
```

**TypeScript** — rester en **6.x** tant que `vue-tsc` ne prend pas en charge
TypeScript 7 (réécriture native : `vue-tsc` plante sur
`Cannot read properties of undefined (reading 'Intrinsic')`). Dependabot est
configuré pour ignorer `typescript` >= 7. `typescript-eslint` déclare
`typescript <6.1.0` : vérifier sa plage avant de passer en 6.1.

**Famille Nuxt SEO** — `@nuxtjs/robots`, `@nuxtjs/sitemap` et
`nuxt-schema-org` partagent `nuxt-site-config` : les monter **ensemble**
(robots 7 + sitemap 9 + schema-org 7 exigent `nuxt-site-config` 5). Séparément,
chaque PR casse le build. Comparer ensuite `robots.txt`, `sitemap.xml` et le
JSON-LD avec la production. schema-org 7 numérote les images par page : une
image d'entité globale doit porter un `@id` absolu (voir `siteImage` dans
`app/app.vue`).

## Second avis

Pour une montée majeure risquée, confronter plusieurs modèles :

```bash
node .claude/tools/ai-council.mjs --preset architecture \
  --prompt "Montée de <pkg> de vX à vY sur Nuxt 4. Risques ? $(npm info <pkg> --json | head -60)"
```
