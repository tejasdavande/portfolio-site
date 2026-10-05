import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    summary: z.string().max(160),
    category: z.enum(['production', 'enterprise', 'open-source']),
    client: z.string().optional(),
    role: z.string(),
    period: z.string().optional(),
    status: z.enum(['live', 'in-progress']).default('live'),
    icon: z.string(),
    accent: z.string(),
    highlight: z.object({ value: z.string(), label: z.string() }),
    metrics: z.array(z.object({ value: z.string(), label: z.string() })).default([]),
    stack: z.array(z.string()),
    github: z.string().optional(),
    featured: z.boolean().default(false),
    order: z.number(),
  }),
});

export const collections = { projects };
