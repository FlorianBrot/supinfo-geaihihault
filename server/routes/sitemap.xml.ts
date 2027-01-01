import { queryCollection } from '@nuxt/content/server'
import { infos } from '#shared/infos'
import { enLigne } from '#shared/pages'

const pages: Record<string, string> = {
  '/': '2026-12-31',
  '/a-propos': '2027-01-01',
  '/projets': '2026-12-31',
  '/outil': '2026-12-31',
  '/journal': '2027-01-01',
  '/mentions-legales': '2026-12-31',
}

export default defineEventHandler(async (event) => {
  const articles = enLigne('/journal') ? await queryCollection(event, 'journal').all() : []
  const liste = [
    ...Object.entries(pages).filter(([chemin]) => enLigne(chemin)),
    ...articles.map(a => [a.path, a.dateModification] as [string, string]),
  ]
  setHeader(event, 'content-type', 'application/xml; charset=utf-8')
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${liste.map(([chemin, date]) => `  <url><loc>${infos.url}${chemin}</loc><lastmod>${date}</lastmod></url>`).join('\n')}
</urlset>`
})
