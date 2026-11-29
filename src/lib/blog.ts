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
  imageAlt: string;
  categories: string[];
  tags: string[];
}

export const postUrl = (slug: string) => `/blogs/${slug}/`;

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
