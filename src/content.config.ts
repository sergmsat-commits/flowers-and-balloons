import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const products = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/products' }),
  schema: ({ image }) => z.object({
    name: z.object({
      pl: z.string(),
      ru: z.string(),
      en: z.string(),
    }),
    category: z.enum(['flowers', 'balloons']),
    price: z.number(),
    oldPrice: z.number().optional(),
    cover: image(),
    description: z.object({
      pl: z.string(),
      ru: z.string(),
      en: z.string(),
    }),
    inStock: z.boolean().default(true),
  }),
});

export const collections = { products };