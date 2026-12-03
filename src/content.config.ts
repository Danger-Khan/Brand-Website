import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const posts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    realm: z.enum(['Engineering', 'GIS', 'Education', 'Gaming']),
    summary: z.string(),
    date: z.string(),
    readTime: z.string(),
    plateCode: z.string(),
    featured: z.boolean().default(false),
    tags: z.array(z.string()).default([]),
    diagram: z.string().optional(),
    diagramCaption: z.string().optional(),
  }),
});

export const collections = { posts };
