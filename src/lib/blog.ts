import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { getCollection, type CollectionEntry } from 'astro:content';

export type BlogEntry = CollectionEntry<'blog'>;

/** A post as the listing pages show it. */
export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  url: string;
  date: string;
  modified: string | null;
  excerpt: string;
  imageUrl: string | null;
  /** A 320x180 copy of the cover image for listings, when scripts/optimize-images.ts made one. */
  thumbUrl: string | null;
  imageAlt: string;
  categories: string[];
  tags: string[];
}

export const postUrl = (slug: string) => `/blogs/${slug}/`;

function thumbnail(image: string | undefined): string | null {
  if (!image?.startsWith('/')) return null;
  const thumb = image.replace(/\.[a-z0-9]+$/i, '-thumb.webp');
  return existsSync(join(process.cwd(), 'public', thumb)) ? thumb : null;
}

export function toPost(entry: BlogEntry): BlogPost {
  const d = entry.data;
  return {
    id: entry.id,
    slug: entry.id,
    title: d.title,
    url: postUrl(entry.id),
    date: new Date(d.date).toISOString(),
    modified: d.updated ? new Date(d.updated).toISOString() : null,
    excerpt: d.description,
    imageUrl: d.image ?? null,
    thumbUrl: thumbnail(d.image),
    imageAlt: d.imageAlt,
    categories: d.categories,
    tags: d.tags
  };
}

/** Published entries, newest first. Drafts are left out of production builds only. */
export async function getBlogEntries(): Promise<BlogEntry[]> {
  const entries = await getCollection('blog', (e) => import.meta.env.DEV || !e.data.draft);
  return entries.sort(
    (a, b) => Date.parse(b.data.date) - Date.parse(a.data.date) || a.id.localeCompare(b.id)
  );
}

export async function getBlogPosts(): Promise<BlogPost[]> {
  return (await getBlogEntries()).map(toPost);
}
