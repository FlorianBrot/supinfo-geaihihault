import { defineCollection, defineContentConfig, z } from '@nuxt/content'

export default defineContentConfig({
  collections: {
    journal: defineCollection({
      type: 'page',
      source: 'journal/*.md',
      schema: z.object({
        datePublication: z.string(),
        dateModification: z.string(),
        resume: z.string(),
      }),
    }),
  },
})
