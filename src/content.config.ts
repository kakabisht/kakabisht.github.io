import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Blog posts. Write a new post by adding src/content/blog/<slug>.md; it is published
// at /blogs/<slug>/. Posts with an originalUrl were imported from WordPress
// (scripts/import-wordpress.ts), and their images live in public/blogs/<slug>/.
const blog = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string().default(''),
    date: z.string().refine((d) => !Number.isNaN(Date.parse(d)), 'date must be an ISO date'),
    updated: z.string().optional(),
    categories: z.array(z.string()).default([]),
    tags: z.array(z.string()).default([]),
    image: z.string().optional(),
    imageAlt: z.string().default(''),
    originalUrl: z.url().optional(),
    draft: z.boolean().default(false)
  })
});

// docsbot documentation, synced from the Docs-toolkit repository by scripts/sync-docsbot.ts.
const docsbot = defineCollection({
  loader: glob({
    pattern: '**/*.md',
    base: './src/content/docsbot',
    // keep the folder structure as the ID: "index", "solutions/check", "reference/cli"
    generateId: ({ entry }) => entry.replace(/\.md$/i, '')
  }),
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    source: z.string()
  })
});

export const collections = { blog, docsbot };
