import { defineContentConfig, defineCollection, z } from '@nuxt/content'

export default defineContentConfig({
  collections: {
    content: defineCollection({
      type: 'page',
      source: '**/*.md',
    }),
    blog: defineCollection({
      source: 'blog/*.md',
      type: 'page',
      schema: z.object({
        tags: z.array(z.string()).or(z.any().transform(() => undefined)).default([]),
        image: z.string().or(z.any().transform(() => undefined)).optional(),
        date: z.date(),
      }),
    }),
  },
})