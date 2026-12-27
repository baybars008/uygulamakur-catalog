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

// What a demo does, for whom, and the sample prices inside it. One file per demo, in both languages.
const detailText = z.object({
  lead: z.string().min(40).max(170),
  about: z.array(z.string().min(120).max(600)).length(2),
  features: z.array(z.object({ title: z.string().min(3).max(60), text: z.string().min(40).max(260) })).length(6),
  audience: z.array(z.string().min(3)).min(2).max(6),
  plans: z.string().optional(),
});

const details = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/details' }),
  // setup: "sample" keeps nothing, "browser" keeps it on the visitor's device, "browser-ai" also asks an AI service,
  // "website" is a website with an admin panel that can be looked at but not changed.
  schema: z.object({ setup: z.enum(['sample', 'browser', 'browser-ai', 'website']), en: detailText, tr: detailText }),
});

// Pictures taken from the running demo in each language. The files are on the CDN, see src/pictures.ts.
const picture = z.object({ file: z.string(), kind: z.enum(['desktop', 'phone']), caption: z.string().min(2).max(60) });

const galleries = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/galleries' }),
  schema: z.object({ en: z.array(picture).min(3), tr: z.array(picture).min(3) }),
});

export const collections = { demos, details, galleries };
