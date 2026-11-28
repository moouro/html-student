import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const lessons = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/lessons' }),
  schema: z.object({
    order: z.number(),
    title: z.string(),
    shortTitle: z.string(),
    description: z.string(),
    module: z.string(),
    tags: z.array(z.string()),
    keywords: z.array(z.string()).default([]),
  }),
});

export const collections = { lessons };
