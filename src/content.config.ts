import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/** Entradas del diario: una carpeta por entrada, con en.md y es.md. */
const journal = defineCollection({
  loader: glob({ base: './src/content/journal', pattern: '*/{en,es}.md' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
  }),
});

export const collections = { journal };
