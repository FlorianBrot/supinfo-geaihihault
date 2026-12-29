import { queryCollection } from '@nuxt/content/server'
import { infos } from '#shared/infos'

const echapper = (t: string) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

export default defineEventHandler(async (event) => {
  const articles = await queryCollection(event, 'journal').order('datePublication', 'DESC').all()
  setHeader(event, 'content-type', 'application/rss+xml; charset=utf-8')
  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0"><channel>
<title>Journal geaihihault</title>
<link>${infos.url}/journal</link>
<description>Le journal du concours geaihihault</description>
<language>fr</language>
${articles.map(a => `<item><title>${echapper(a.title)}</title><link>${infos.url}${a.path}</link><guid>${infos.url}${a.path}</guid><description>${echapper(a.resume)}</description><pubDate>${new Date(a.datePublication).toUTCString()}</pubDate></item>`).join('\n')}
</channel></rss>`
})
