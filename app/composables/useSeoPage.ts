import { infos, nomComplet } from '#shared/infos'
import { enLigne } from '#shared/pages'

interface Options {
  titre: string
  description: string
  chemin: string
  type?: 'website' | 'article' | 'profile'
  schemas?: Record<string, unknown>[]
  miettes?: { nom: string, chemin: string }[]
}

export const urlAbsolue = (chemin: string) => infos.url + (chemin === '/' ? '/' : chemin)

export function useSeoPage(o: Options) {
  const url = urlAbsolue(o.chemin)
  const image = urlAbsolue('/og.png')

  useSeoMeta({
    title: o.titre,
    description: o.description,
    robots: 'index, follow, max-image-preview:large',
    ogTitle: o.titre,
    ogDescription: o.description,
    ogUrl: url,
    ogType: o.type ?? 'website',
    ogImage: image,
    ogSiteName: infos.nomDuSite,
    ogLocale: 'fr_FR',
    twitterCard: 'summary_large_image',
    googleSiteVerification: infos.googleVerification || undefined,
  })

  const graphe: Record<string, unknown>[] = [
    {
      '@type': 'WebSite',
      '@id': `${infos.url}/#website`,
      url: `${infos.url}/`,
      name: infos.nomDuSite,
      alternateName: 'Geaihihault',
      inLanguage: 'fr-FR',
      publisher: { '@id': `${infos.url}/#personne` },
    },
    {
      '@type': 'Person',
      '@id': `${infos.url}/#personne`,
      name: nomComplet,
      url: urlAbsolue(enLigne('/a-propos') ? '/a-propos' : '/'),
      jobTitle: 'Développeur freelance',
      sameAs: [infos.github, infos.linkedin],
    },
    ...(o.schemas ?? []),
  ]

  if (o.miettes) {
    const liste = [{ nom: 'Accueil', chemin: '/' }, ...o.miettes]
    graphe.push({
      '@type': 'BreadcrumbList',
      itemListElement: liste.map((m, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: m.nom,
        // le dernier élément n'a pas de "item"
        ...(i < liste.length - 1 ? { item: urlAbsolue(m.chemin) } : {}),
      })),
    })
  }

  useHead({
    link: [{ rel: 'canonical', href: url }],
    script: [{
      type: 'application/ld+json',
      innerHTML: JSON.stringify({ '@context': 'https://schema.org', '@graph': graphe }).replace(/</g, '\\u003c'),
    }],
  })
}
