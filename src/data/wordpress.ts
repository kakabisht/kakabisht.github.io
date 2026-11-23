import { decodeHTML } from 'entities';

const POSTS_ENDPOINT =
  'https://public-api.wordpress.com/wp/v2/sites/programmerprodigy.code.blog/posts';
const PAGE_SIZE = 100;
const EXCERPT_LENGTH = 240;

interface RenderedText {
  rendered?: string;
}

interface ApiPost {
  id: number;
  status: string;
  slug: string;
  link: string;
  date?: string | null;
  date_gmt?: string | null;
  modified?: string | null;
  modified_gmt?: string | null;
  title?: RenderedText;
  excerpt?: RenderedText;
  _embedded?: {
    'wp:featuredmedia'?: { source_url?: string; alt_text?: string }[];
    'wp:term'?: { taxonomy?: string; name?: string }[][];
    author?: { name?: string }[];
  };
}

export interface WordPressPost {
  id: number;
  title: string;
  slug: string;
  url: string;
  date: string | null;
  modified: string | null;
  excerpt: string;
  imageUrl: string | null;
  imageAlt: string;
  categories: string[];
  tags: string[];
  author: string;
}

function plainText(html = ''): string {
  const text = html
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1\s*>/gi, '')
    .replace(
      /<a\b[^>]*\bclass=(?:"[^"]*\bmore-link\b[^"]*"|'[^']*\bmore-link\b[^']*')[^>]*>[\s\S]*?<\/a\s*>/gi,
      ''
    )
    .replace(/<\/?(?:address|blockquote|br|div|h[1-6]|hr|li|ol|p|pre|td|ul)\b[^>]*>/gi, ' ')
    .replace(/<\/?[a-z](?:[^"'<>]|"[^"]*"|'[^']*')*>/gi, '');

  return decodeHTML(text).replace(/\s+/g, ' ').trim();
}

function shortExcerpt(html?: string): string {
  const excerpt = plainText(html);
  const characters = [...excerpt];
  if (characters.length <= EXCERPT_LENGTH) return excerpt;

  const prefix = characters.slice(0, EXCERPT_LENGTH - 1).join('');
  const lastSpace = prefix.lastIndexOf(' ');
  return `${lastSpace > 0 ? prefix.slice(0, lastSpace) : prefix}…`;
}

function httpUrl(value?: string): string | null {
  if (!value) return null;

  try {
    const url = new URL(value);
    return ['http:', 'https:'].includes(url.protocol) && !url.username && !url.password
      ? value
      : null;
  } catch {
    return null;
  }
}

function isoDate(...values: (string | null | undefined)[]): string | null {
  for (const value of values) {
    if (!value || !/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}/.test(value)) continue;
    const day = new Date(`${value.slice(0, 10)}T00:00:00Z`);
    const zoned = /(?:Z|[+-]\d{2}:?\d{2})$/i.test(value) ? value : `${value}Z`;
    const date = new Date(zoned);

    if (
      Number.isFinite(date.getTime()) &&
      Number.isFinite(day.getTime()) &&
      day.toISOString().slice(0, 10) === value.slice(0, 10)
    ) {
      return date.toISOString();
    }
  }

  return null;
}

export function normalizeWordPressPosts(posts: ApiPost[]): WordPressPost[] {
  const byId = new Map<number, WordPressPost>();

  for (const post of posts) {
    if (!Number.isSafeInteger(post?.id) || post.id <= 0 || typeof post.status !== 'string') {
      throw new Error('WordPress returned a post with an invalid ID or status.');
    }
    if (post.status !== 'publish') continue;

    const url = httpUrl(post.link);
    if (!url || typeof post.slug !== 'string') {
      throw new Error(`WordPress post ${post.id} has an invalid permalink or slug.`);
    }

    const terms = post._embedded?.['wp:term']?.flat() ?? [];
    const termNames = (taxonomy: string) =>
      [
        ...new Set(
          terms
            .filter((term) => term.taxonomy === taxonomy)
            .map((term) => plainText(term.name))
            .filter(Boolean)
        )
      ].sort();
    const image = post._embedded?.['wp:featuredmedia']?.[0];
    const imageUrl = httpUrl(image?.source_url);
    const normalized: WordPressPost = {
      id: post.id,
      title: plainText(post.title?.rendered) || 'Untitled article',
      slug: post.slug,
      url,
      date: isoDate(post.date_gmt, post.date),
      modified: isoDate(post.modified_gmt, post.modified),
      excerpt: shortExcerpt(post.excerpt?.rendered),
      imageUrl,
      imageAlt: imageUrl ? plainText(image?.alt_text) : '',
      categories: termNames('category'),
      tags: termNames('post_tag'),
      author: plainText(post._embedded?.author?.[0]?.name)
    };

    const previous = byId.get(post.id);
    if (!previous || (normalized.modified ?? '') > (previous.modified ?? '')) {
      byId.set(post.id, normalized);
    }
  }

  return [...byId.values()].sort(
    (a, b) => (b.date ?? '').localeCompare(a.date ?? '') || b.id - a.id
  );
}

function retryDelay(header: string | null): number {
  if (!header) return 1_000;
  if (/^\d+$/.test(header)) return Number(header) * 1_000;
  const date = Date.parse(header);
  return Number.isFinite(date) ? Math.max(0, date - Date.now()) : 1_000;
}

function delay(milliseconds: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, milliseconds));
}

async function requestPage(url: URL, page: number, fetchPage: typeof fetch) {
  let response: Response;

  for (let attempt = 0; ; attempt++) {
    try {
      response = await fetchPage(url, {
        headers: { Accept: 'application/json' },
        signal: AbortSignal.timeout(60_000)
      });
    } catch (error) {
      if (attempt === 0) {
        await delay(1_000);
        continue;
      }
      throw new Error(`WordPress request failed on page ${page}.`, { cause: error });
    }

    if (response.ok) {
      try {
        const posts: unknown = await response.json();
        return { posts, headers: response.headers };
      } catch (error) {
        throw new Error(`Unable to read the WordPress response on page ${page}.`, { cause: error });
      }
    }

    const wait = retryDelay(response.headers.get('Retry-After'));
    await response.body?.cancel();
    if (attempt > 0 || (response.status !== 429 && response.status < 500) || wait > 30_000) {
      throw new Error(`WordPress returned HTTP ${response.status} on page ${page}.`);
    }
    await delay(wait);
  }
}

function readCount(headers: Headers, name: string): number {
  const value = headers.get(name);
  if (value === null || !/^\d+$/.test(value) || !Number.isSafeInteger(Number(value))) {
    throw new Error(`Invalid or missing WordPress pagination header ${name}.`);
  }
  return Number(value);
}

export async function fetchWordPressPosts(fetchPage = fetch): Promise<WordPressPost[]> {
  const url = new URL(POSTS_ENDPOINT);
  url.search = new URLSearchParams({
    status: 'publish',
    per_page: String(PAGE_SIZE),
    orderby: 'date',
    order: 'desc',
    _embed: '1',
    _fields:
      'id,slug,link,date,date_gmt,modified,modified_gmt,status,title,excerpt,featured_media,categories,tags,author,_links,_embedded'
  }).toString();

  const posts: ApiPost[] = [];
  let total = 0;
  let pages = 0;

  for (let page = 1; page <= Math.max(1, pages); page++) {
    if (page > 1) url.searchParams.set('page', String(page));
    const result = await requestPage(new URL(url), page, fetchPage);
    const responseTotal = readCount(result.headers, 'X-WP-Total');
    const responsePages = readCount(result.headers, 'X-WP-TotalPages');

    if (page === 1) {
      total = responseTotal;
      pages = responsePages;
    }
    const expectedLength = Math.min(PAGE_SIZE, total - (page - 1) * PAGE_SIZE);
    if (
      responseTotal !== total ||
      responsePages !== pages ||
      pages !== Math.ceil(total / PAGE_SIZE) ||
      !Array.isArray(result.posts) ||
      result.posts.length !== expectedLength
    ) {
      throw new Error(`WordPress returned an incomplete or changing archive on page ${page}.`);
    }
    posts.push(...result.posts);
  }

  const normalized = normalizeWordPressPosts(posts);
  if (pages > 1 && new Set(posts.map((post) => post.id)).size !== total) {
    throw new Error('WordPress returned duplicate IDs across a paginated archive. Retry the sync.');
  }
  return normalized;
}
