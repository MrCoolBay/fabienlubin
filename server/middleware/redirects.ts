/**
 * Redirections permanentes de normalisation d'URL (308 : méthode conservée).
 *
 * 1. Apex → www. Coolify sert le site sur les deux hôtes ; sans cette règle,
 *    `https://fabienlubin.fr/` répondait 200 et dupliquait tout le site.
 *    Elle vit dans l'application pour ne pas dépendre d'une configuration de
 *    proxy facile à perdre lors d'une réinstallation.
 * 2. Majuscules → minuscules. Le routeur Vue est insensible à la casse :
 *    `/About` servait la page avec sa propre canonical.
 * 3. Slash final retiré (`/projects/` → `/projects`).
 *
 * Seules les requêtes GET/HEAD de pages sont concernées : ni l'API, ni la
 * mesure d'audience, ni les fichiers (dont le chemin contient un point).
 */
const SKIP = /^\/(?:api|stats|_nuxt|__nuxt|_ipx|\.well-known)(?:\/|$)/

export default defineEventHandler((event) => {
  const method = event.method
  if (method !== 'GET' && method !== 'HEAD') return

  const { siteUrl } = useRuntimeConfig(event).public
  let canonicalHost: string
  try {
    canonicalHost = new URL(siteUrl).host
  }
  catch {
    return
  }

  const url = getRequestURL(event, { xForwardedHost: true })
  const path = url.pathname

  // 1. Apex → www, uniquement pour l'apex exact du domaine canonique : le
  //    développement local et les URL de prévisualisation ne sont pas touchés.
  if (canonicalHost.startsWith('www.') && url.host === canonicalHost.slice(4)) {
    return sendRedirect(event, `${siteUrl}${path}${url.search}`, 308)
  }

  if (SKIP.test(path) || /\.[a-z0-9]+$/i.test(path)) return

  let normalized = path.toLowerCase()
  if (normalized.length > 1) normalized = normalized.replace(/\/+$/, '')

  if (normalized !== path) {
    return sendRedirect(event, `${normalized}${url.search}`, 308)
  }
})
