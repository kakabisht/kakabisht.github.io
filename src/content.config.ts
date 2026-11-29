import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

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

export const collections = { docsbot };
