import { defaultSchema, defineCollection, defineConfig } from 'v0-cms/config'

export default defineConfig({
  collections: {
    portfolio: defineCollection({
      label: 'Portfolio designs',
      schema: defaultSchema,
    }),
  },
})
