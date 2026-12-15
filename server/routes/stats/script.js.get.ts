/**
 * Traceur Umami servi depuis notre origine.
 *
 * Pourquoi un relais : la CSP n'autorise que `'self'`, et un script servi par
 * le domaine du site n'est pas bloqué par les listes de filtrage qui visent
 * les domaines de mesure connus. Aucune donnée n'est confiée à un tiers :
 * l'instance Umami est la nôtre (Coolify).
 */
let cached: { body: string, at: number } | undefined
const TTL_MS = 6 * 60 * 60 * 1000

export default defineEventHandler(async (event) => {
  const { host } = useRuntimeConfig(event).umami as { host: string }
  if (!host) throw createError({ statusCode: 404, statusMessage: 'Not Found' })

  if (!cached || Date.now() - cached.at > TTL_MS) {
    try {
      const body = await $fetch<string>(`${host.replace(/\/+$/, '')}/script.js`, {
        responseType: 'text',
        signal: AbortSignal.timeout(5_000),
      })
      cached = { body, at: Date.now() }
    }
    catch (error) {
      console.error('[stats] Traceur indisponible:', error instanceof Error ? error.message : error)
      // Mieux vaut une version périmée qu'une erreur ; sinon, 503 silencieux.
      if (!cached) throw createError({ statusCode: 503, statusMessage: 'Service Unavailable' })
    }
  }

  setResponseHeaders(event, {
    'Content-Type': 'application/javascript; charset=utf-8',
    'Cache-Control': 'public, max-age=3600',
  })
  return cached!.body
})
