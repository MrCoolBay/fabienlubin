/**
 * security.txt (RFC 9116) : où signaler une vulnérabilité.
 *
 * Généré plutôt que statique : le champ `Expires` est obligatoire et un
 * fichier figé finirait périmé. Il est recalculé à un an de la date du jour.
 */
export default defineEventHandler((event) => {
  const { siteUrl } = useRuntimeConfig(event).public
  const expires = new Date(Date.now() + 365 * 24 * 60 * 60 * 1000)
  expires.setUTCHours(0, 0, 0, 0)

  setResponseHeaders(event, {
    'Content-Type': 'text/plain; charset=utf-8',
    'Cache-Control': 'public, max-age=86400',
  })

  return [
    'Contact: mailto:bonjour@fabienlubin.fr',
    `Expires: ${expires.toISOString()}`,
    'Preferred-Languages: fr, en',
    `Canonical: ${siteUrl}/.well-known/security.txt`,
    'Policy: https://github.com/MrCoolBay/newportfolio/blob/main/SECURITY.md',
    '',
  ].join('\n')
})
