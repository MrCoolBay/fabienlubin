import { rateLimit } from '../../../utils/rate-limit'

/**
 * Relais de collecte Umami : le navigateur poste ici, le serveur transmet à
 * l'instance interne.
 *
 * Contrôles, dans l'ordre (même logique que /api/contact) :
 * taille avant lecture du corps, débit par IP, puis transmission d'un corps
 * borné. On ne transmet que les en-têtes utiles : jamais les cookies.
 */
const MAX_BODY_BYTES = 8 * 1024
const PER_IP_LIMIT = 120
const PER_IP_WINDOW_MS = 60 * 1000

export default defineEventHandler(async (event) => {
  const { host } = useRuntimeConfig(event).umami as { host: string }
  if (!host) throw createError({ statusCode: 404, statusMessage: 'Not Found' })

  const contentLength = Number.parseInt(getRequestHeader(event, 'content-length') ?? '0', 10)
  if (Number.isFinite(contentLength) && contentLength > MAX_BODY_BYTES) {
    throw createError({ statusCode: 413, statusMessage: 'Payload Too Large' })
  }

  // Derrière le Traefik de Coolify, X-Forwarded-For est réécrit par le proxy
  // (les valeurs fournies par un client non approuvé sont supprimées).
  const ip = getRequestIP(event, { xForwardedFor: true }) ?? 'unknown'
  if (!rateLimit(`stats:ip:${ip}`, PER_IP_LIMIT, PER_IP_WINDOW_MS).allowed) {
    throw createError({ statusCode: 429, statusMessage: 'Too Many Requests' })
  }

  const body = await readRawBody(event, 'utf8')
  if (!body || Buffer.byteLength(body) > MAX_BODY_BYTES) {
    throw createError({ statusCode: 400, statusMessage: 'Bad Request' })
  }

  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    // Umami déduit pays et appareil de l'IP et du User-Agent ; il ne stocke
    // pas l'IP brute.
    'X-Forwarded-For': ip,
    'User-Agent': getRequestHeader(event, 'user-agent') ?? '',
  }
  const cache = getRequestHeader(event, 'x-umami-cache')
  if (cache) headers['x-umami-cache'] = cache

  try {
    const response = await $fetch.raw(`${host.replace(/\/+$/, '')}/api/send`, {
      method: 'POST',
      body,
      headers,
      responseType: 'text',
      signal: AbortSignal.timeout(5_000),
      ignoreResponseError: true,
    })
    setResponseStatus(event, response.status)
    setResponseHeader(event, 'Content-Type', response.headers.get('content-type') ?? 'application/json')
    setResponseHeader(event, 'Cache-Control', 'no-store')
    return response._data ?? ''
  }
  catch (error) {
    // La mesure ne doit jamais dégrader la navigation : échec silencieux.
    console.error('[stats] Collecte indisponible:', error instanceof Error ? error.message : error)
    setResponseStatus(event, 204)
    return null
  }
})
