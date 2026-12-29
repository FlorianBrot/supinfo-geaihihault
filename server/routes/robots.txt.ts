import { infos } from '#shared/infos'

export default defineEventHandler((event) => {
  setHeader(event, 'content-type', 'text/plain; charset=utf-8')
  // "User-agent: *" autorise aussi les robots des moteurs de recherche IA
  return `User-agent: *\nAllow: /\n\nSitemap: ${infos.url}/sitemap.xml\n`
})
