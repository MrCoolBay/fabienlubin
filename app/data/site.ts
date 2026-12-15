/** Navigation et liens sociaux, partagés par la barre de navigation et le pied de page. */
export const menuItems = [
  { name: 'projets', href: '/projects' },
  { name: 'parcours', href: '/about' },
  { name: 'contact', href: '/contact' },
]

export const socialLinks = [
  { name: 'GitHub', href: 'https://github.com/MrCoolBay', icon: 'mdi:github' },
  { name: 'LinkedIn', href: 'https://www.linkedin.com/in/fabien-lubin-695344291/', icon: 'mdi:linkedin' },
]

export const CONTACT_EMAIL = 'bonjour@fabienlubin.fr'

/**
 * Lien vers Nash, tracé par emplacement.
 *
 * Objectif assumé du site : envoyer du trafic vers just-nash.com. Les
 * paramètres UTM font apparaître ces visites, emplacement par emplacement,
 * dans la mesure d'audience de Nash. `rel="noopener"` sans `noreferrer` :
 * l'origine de la visite reste transmise (Referrer-Policy du site :
 * strict-origin-when-cross-origin, donc l'origine seule, jamais le chemin).
 */
export function nashUrl(placement: string): string {
  const params = new URLSearchParams({
    utm_source: 'fabienlubin.fr',
    utm_medium: 'referral',
    utm_campaign: placement,
  })
  return `https://just-nash.com/?${params}`
}
