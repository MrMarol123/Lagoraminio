import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const breeds = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/breeds' }),
  schema: z.object({
    name: z.string(),
    kicker: z.string(),
    lead: z.string(),
    description: z.string().max(170),
    facts: z.array(z.object({ label: z.string(), value: z.string() })),
    faq: z.array(z.object({ q: z.string(), a: z.string() })).default([]),
  }),
});

export const collections = { breeds };
