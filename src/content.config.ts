import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';
const projects = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    short: z.string(),
    year: z.number(),
    icon: z.string(),
    kind: z.enum(['Coursework', 'Personal']),
    status: z.enum(['ongoing', 'finished']).default('finished'),
    stack: z.array(z.string()),
    repo: z.string().url().optional(),
    order: z.number().default(99),
    draft: z.boolean().default(false),
    floats: z.array(z.object({ src: z.string(), side: z.enum(['left','right']).optional(), top: z.string().optional(), w: z.number().optional(), rot: z.number().optional(), note: z.string().optional(), alt: z.string().optional() })).default([]),
  }),
});
export const collections = { projects };
