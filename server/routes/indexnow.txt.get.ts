/**
 * Fichier de clé IndexNow (`keyLocation`), lu par Bing, Yandex, Seznam…
 * La clé n'est pas un secret : elle prouve seulement la propriété du domaine.
 * Soumission des URL : `node scripts/indexnow.mjs` après un déploiement.
 */
export default defineEventHandler((event) => {
  const key = useRuntimeConfig(event).indexnowKey as string
  if (!key) throw createError({ statusCode: 404, statusMessage: 'Not Found' })
  setResponseHeader(event, 'Content-Type', 'text/plain; charset=utf-8')
  return key
})
