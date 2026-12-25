import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const demos = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/demos' }),
  schema: z.object({
    name: z.string(),
    type: z.enum(['kit', 'nuvex']),
    category: z.string(),
    categoryTr: z.string().optional(),
    description: z.string(),
    descriptionTr: z.string().optional(),
    screenshot: z.string(),
    link: z.string().optional(),
    featured: z.boolean().optional().default(false),
  }),
});

export const collections = { demos };
