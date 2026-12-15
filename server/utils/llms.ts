import { projects } from '../../app/data/projects'

/**
 * Contenu de /llms.txt et /llms-full.txt, généré depuis la même source que
 * les pages (app/data/projects.ts) : il ne peut plus diverger du site.
 *
 * llms.txt est une proposition (Answer.AI, 2024), pas un standard ; les grands
 * moteurs ne s'engagent pas à le lire. Coût quasi nul, donc conservé, mais le
 * vrai levier GEO reste le HTML des pages (résumés en réponse directe, JSON-LD).
 */
export function buildLlmsTxt(siteUrl: string, full: boolean): string {
  const lines = [
    '# Fabien Lubin — développeur full-stack freelance',
    '',
    '> Développeur full-stack basé à Reims (Grand Est, France), spécialisé dans les',
    '> applications sur mesure à forte composante données : applications métier,',
    '> plateformes de traitement de données, agents IA, applications mobiles iOS et',
    '> Android. Cofondateur de Nash (just-nash.com). Disponible en freelance.',
    '> Entrepreneur individuel, SIREN 988265195, code APE 62.01Z.',
    '',
    '## Prestations',
    '',
    '- Applications métier complexes et sur mesure : règles, rôles, parcours métier.',
    '- Données : import, validation, modélisation, tableaux de bord et traitements.',
    '- Agents IA intégrés dans un cadre défini, avec retour humain.',
    '- Applications mobiles iOS et Android en React Native.',
    '- API et intégrations : Nuxt/Nitro, Node.js, FastAPI.',
    '- Sécurité dès la conception, conteneurisation, CI/CD.',
    '',
    'Zone : Reims et le Grand Est sur place, toute la France à distance.',
    'Devis gratuit après un premier échange. Réponse sous 48 heures ouvrées.',
    '',
    '## Parcours',
    '',
    '- Cofondateur de Nash, conception et développement de la plateforme, depuis 2026.',
    '- Alternance développeur full-stack chez France CyberDefense, depuis décembre 2025.',
    '- Alternance développeur full-stack chez Agreego, février à décembre 2025.',
    '- Stage développeur full-stack chez HK-Tech, juin à août 2024.',
    '- Sapeur-pompier volontaire au SDIS de la Marne, depuis septembre 2021.',
    '- Master 1 Informatique en cours à l\'ESGI Reims ; Bachelor obtenu en 2026.',
    '',
    '## Réalisations',
    '',
    ...projects.map(project => `- [${project.name}](${siteUrl}/projects/${project.slug}) — ${project.kind}. ${project.tagline}`),
    '',
    '## Pages',
    '',
    `- [Accueil](${siteUrl}/) — positionnement, méthode, stack, questions fréquentes.`,
    `- [Réalisations](${siteUrl}/projects) — études de cas et activité GitHub.`,
    `- [Parcours](${siteUrl}/about) — expériences, compétences, formation.`,
    `- [Contact](${siteUrl}/contact) — formulaire et devis.`,
    `- [Texte complet](${siteUrl}/llms-full.txt) — toutes les études de cas.`,
    '',
    '## Contact',
    '',
    'bonjour@fabienlubin.fr',
  ]

  if (full) {
    for (const project of projects) {
      lines.push('', '---', '', `# ${project.name} — étude de cas`, '', `${project.kind} · ${project.status} · ${project.year}`, `Stack : ${project.stack.join(', ')}`, `Liens : ${project.links.map(link => link.href).join(', ')}`, `Mis à jour : ${project.updated}`, '', project.summary)
      for (const section of project.sections) {
        lines.push('', `## ${section.title}`, '', ...section.body.flatMap(paragraph => [paragraph, '']))
        if (section.points) lines.push(...section.points.map(point => `- ${point}`))
      }
    }
  }

  return `${lines.join('\n')}\n`
}
