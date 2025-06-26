import { defineCollection, defineContentConfig, z } from '@nuxt/content'

export default defineContentConfig({
  collections: {
    content: defineCollection({
      type: 'page',
      source: {
        include: '**/*.md',
        exclude: ['blog/*.md'],
      },
    }),
    blog: defineCollection({
      source: 'blog/*.md',
      type: 'page',
      schema: z.object({
        date: z.date(),
        image: z.string().or(z.any().transform(() => undefined)).optional(),
        tags: z.array(z.string()).or(z.any().transform(() => undefined)).default([]),
      }),
    }),
  },
})