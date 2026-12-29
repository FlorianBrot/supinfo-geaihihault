import { enLigne } from './shared/pages'

export default defineNuxtConfig({
  compatibilityDate: '2026-12-01',
  modules: ['@nuxt/content'],
  css: ['~/assets/main.css'],
  // Retire du build les pages absentes de shared/pages.ts
  hooks: {
    'pages:extend'(pages) {
      const gardees = pages.filter(p => enLigne(p.path.startsWith('/journal/') ? '/journal' : p.path))
      pages.splice(0, pages.length, ...gardees)
    },
  },
  app: {
    head: {
      htmlAttrs: { lang: 'fr' },
      charset: 'utf-8',
      viewport: 'width=device-width, initial-scale=1',
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
        ...(enLigne('/journal') ? [{ rel: 'alternate', type: 'application/rss+xml', title: 'Journal geaihihault', href: '/rss.xml' }] : []),
      ],
    },
  },
  // Chaque page est générée en HTML au moment du build
  routeRules: { '/**': { prerender: true } },
  nitro: {
    prerender: {
      crawlLinks: true,
      // un lien vers une page pas encore publiée ne doit pas bloquer le build
      failOnError: false,
      routes: ['/', '/sitemap.xml', '/robots.txt', ...(enLigne('/journal') ? ['/rss.xml'] : [])],
    },
  },
})
