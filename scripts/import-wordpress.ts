// One-time import of every published post from programmerprodigy.code.blog into
// src/content/blog (Markdown) and public/blogs/<slug>/ (images).
//
//   npm run import:wordpress                  # fetch, convert and download everything
//   npm run import:wordpress -- --only <slug> # one post (for checking a conversion)
//
// Downloads are cached in .wordpress-import-cache/, so a re-run only fetches what
// failed or is new. The run writes migration/wordpress-report.md and
// migration/redirects.csv. Existing Markdown files are overwritten: do not re-run
// after editing posts by hand.
import { createHash } from 'node:crypto';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import TurndownService from 'turndown';
import { gfm } from 'turndown-plugin-gfm';
import { normalizeWordPressPosts, type WordPressPost } from '../src/data/wordpress.ts';

const SITE_HOST = 'programmerprodigy.code.blog';
const MEDIA_HOST = 'programmerprodigycode.wordpress.com';
const API = `https://public-api.wordpress.com/wp/v2/sites/${SITE_HOST}/posts`;
const root = fileURLToPath(new URL('..', import.meta.url));

/** A post as the WordPress REST API returns it with _embed. */
export interface RawPost {
  id: number;
  slug: string;
  link: string;
  status?: string;
  content: { rendered: string };
  [key: string]: unknown;
}

/** One image in a post: where it came from and the URLs to try, best first. */
export interface ImageRef {
  key: string; // the src attribute as written, used to look the image up while converting
  candidates: string[];
}

export interface PostIssues {
  brokenImages: string[];
  removedForms: number;
  externalSiteLinks: string[];
}

const decode = (s: string) =>
  s
    .replace(/&amp;/g, '&')
    .replace(/&#0?38;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#0?39;/g, "'");

function attr(tag: string, name: string): string | undefined {
  const m = tag.match(new RegExp(`\\s${name}="([^"]*)"`, 'i'));
  return m ? decode(m[1]) : undefined;
}

/** WordPress media URLs: drop resizing parameters to get the original file. */
export function originalMediaUrl(url: string): string {
  try {
    const u = new URL(url);
    if (u.host === MEDIA_HOST || /^i\d\.wp\.com$/.test(u.host)) {
      u.search = '';
      if (/^i\d\.wp\.com$/.test(u.host)) {
        const [, ...rest] = u.pathname.split('/');
        return `https://${rest.join('/')}`;
      }
    }
    return u.toString();
  } catch {
    return url;
  }
}

/** The URLs worth trying for an image, best first. */
export function imageCandidates(src: string, origFile?: string): string[] {
  const list: string[] = [];
  const add = (u: string | undefined) => {
    if (u && /^https?:\/\//i.test(u) && !list.includes(u)) list.push(u);
  };
  add(origFile && originalMediaUrl(origFile));
  add(originalMediaUrl(src));
  add(src);
  try {
    const u = new URL(src);
    // DuckDuckGo image proxy: also try the image it proxies
    if (u.host === 'external-content.duckduckgo.com') add(u.searchParams.get('u') ?? undefined);
  } catch {
    /* not a URL */
  }
  return list;
}

/** Every image in a post's HTML, in order, without duplicates. */
export function findImages(html: string): ImageRef[] {
  const seen = new Map<string, ImageRef>();
  for (const [tag] of html.matchAll(/<img\b[^>]*>/gi)) {
    if (/\bwp-smiley\b/.test(tag)) continue;
    const src = attr(tag, 'src');
    if (!src || seen.has(src)) continue;
    seen.set(src, { key: src, candidates: imageCandidates(src, attr(tag, 'data-orig-file')) });
  }
  return [...seen.values()];
}

/** Rewrites a link: posts on the old blog become /blogs/<slug>/. */
export function rewriteHref(href: string, slugs: Set<string>): string {
  let u: URL;
  try {
    u = new URL(href);
  } catch {
    return href;
  }
  if (u.host !== SITE_HOST && u.host !== `www.${SITE_HOST}`) return href;
  const parts = u.pathname.split('/').filter(Boolean);
  // /YYYY/MM/DD/slug/
  if (parts.length >= 4 && /^\d{4}$/.test(parts[0]) && slugs.has(parts[3])) {
    return `/blogs/${parts[3]}/${u.hash}`;
  }
  if (parts.length === 0) return '/blogs/';
  return href;
}

const CODE_LANGUAGES: Record<string, string> = {
  jscript: 'javascript',
  js: 'javascript',
  plain: '',
  text: '',
  csharp: 'csharp',
  cpp: 'cpp',
  bash: 'bash',
  shell: 'bash',
  python: 'python',
  yaml: 'yaml',
  xml: 'xml',
  java: 'java',
  sql: 'sql'
};

function fence(code: string, language = ''): string {
  const body = code.replace(/^\n+|\s+$/g, '');
  const longest = Math.max(2, ...[...body.matchAll(/`+/g)].map((m) => m[0].length));
  const ticks = '`'.repeat(longest + 1);
  return `\n\n${ticks}${language}\n${body}\n${ticks}\n\n`;
}

/** Tables need a heading row to become Markdown tables: promote WordPress' first row. */
export function promoteFirstRow(html: string): string {
  return html.replace(/<table\b[^>]*>([\s\S]*?)<\/table>/gi, (table) => {
    if (/<th\b/i.test(table)) return table;
    return table.replace(/<tr\b[^>]*>[\s\S]*?<\/tr>/i, (row) =>
      row.replace(/<td\b/gi, '<th').replace(/<\/td>/gi, '</th>')
    );
  });
}

/**
 * Converts a post's HTML to Markdown. images maps each image's src to its new
 * path, or null when no copy could be downloaded.
 */
export function convertPost(
  html: string,
  options: { slugs: Set<string>; images: Map<string, string | null> }
): { markdown: string; issues: PostIssues } {
  const issues: PostIssues = { brokenImages: [], removedForms: 0, externalSiteLinks: [] };
  const td = new TurndownService({
    headingStyle: 'atx',
    codeBlockStyle: 'fenced',
    bulletListMarker: '-',
    emDelimiter: '_',
    hr: '---'
  });
  td.use(gfm);
  td.remove(['script', 'style', 'noscript', 'form']);

  td.addRule('jetpack-form', {
    filter: (node) => /\bwp-block-jetpack-contact-form\b/.test(node.getAttribute?.('class') ?? ''),
    replacement: () => {
      issues.removedForms++;
      return '';
    }
  });

  // SyntaxHighlighter: <pre class="brush: python; title: ; notranslate">
  td.addRule('syntaxhighlighter', {
    filter: (node) => node.nodeName === 'PRE' && /brush:/.test(node.getAttribute('class') ?? ''),
    replacement: (_content, node) => {
      const brush = (node as HTMLElement).getAttribute('class')?.match(/brush:\s*([\w#+-]+)/)?.[1];
      const lang = brush ? (CODE_LANGUAGES[brush.toLowerCase()] ?? brush.toLowerCase()) : '';
      return fence(node.textContent ?? '', lang);
    }
  });

  // Verse blocks were used for ordinary paragraphs: keep the text and its line breaks.
  td.addRule('verse', {
    filter: (node) =>
      node.nodeName === 'PRE' && /\bwp-block-verse\b/.test(node.getAttribute('class') ?? ''),
    replacement: (_content, node) => {
      const text = (node.textContent ?? '').replace(/\r/g, '').trim();
      const paragraphs = text
        .split(/\n\s*\n/)
        .map((p) =>
          p
            .split('\n')
            .map((line) => td.escape(line.trim()))
            .filter(Boolean)
            .join('  \n')
        )
        .filter(Boolean);
      return `\n\n${paragraphs.join('\n\n')}\n\n`;
    }
  });

  // Any other <pre> without <code> (preformatted blocks): a plain code block.
  // (Turndown checks the most recently added rule first, so exclude the classes above.)
  td.addRule('preformatted', {
    filter: (node) =>
      node.nodeName === 'PRE' &&
      !node.querySelector('code') &&
      !/brush:|\bwp-block-verse\b/.test(node.getAttribute('class') ?? ''),
    replacement: (_content, node) => fence(node.textContent ?? '')
  });

  // WordPress often wraps whole headings and table headers in <strong>.
  td.addRule('redundant-bold', {
    filter: (node) =>
      (node.nodeName === 'STRONG' || node.nodeName === 'B') &&
      !!node.parentNode &&
      /^(H[1-6]|TH)$/.test(node.parentNode.nodeName),
    replacement: (content) => content
  });

  td.addRule('emoji', {
    filter: (node) =>
      node.nodeName === 'IMG' && /\bwp-smiley\b/.test(node.getAttribute('class') ?? ''),
    replacement: (_content, node) => (node as HTMLElement).getAttribute('alt') ?? ''
  });

  td.addRule('image', {
    filter: 'img',
    replacement: (_content, node) => {
      const el = node as HTMLElement;
      const src = el.getAttribute('src') ?? '';
      const alt = (el.getAttribute('alt') ?? '').replace(/\s+/g, ' ').trim();
      const local = options.images.get(src);
      if (local) return `![${alt.replace(/[[\]]/g, '')}](${local})`;
      issues.brokenImages.push(src);
      return `_[Image no longer available${alt ? `: ${td.escape(alt)}` : ''}]_`;
    }
  });

  td.addRule('figcaption', {
    filter: 'figcaption',
    replacement: (content) => (content.trim() ? `\n\n_${content.trim()}_\n\n` : '')
  });

  td.addRule('link', {
    filter: (node) => node.nodeName === 'A' && !!node.getAttribute('href'),
    replacement: (content, node) => {
      const el = node as HTMLElement;
      const href = decode(el.getAttribute('href') ?? '');
      const onlyImage =
        el.querySelectorAll('img').length === 1 && (el.textContent ?? '').trim() === '';
      // a link around an image to the image itself or its attachment page adds nothing
      if (onlyImage) {
        const imgSrc = el.querySelector('img')?.getAttribute('src') ?? '';
        let attachmentPage = false;
        try {
          const u = new URL(href, `https://${SITE_HOST}`);
          // /YYYY/MM/DD/post-slug/attachment-name/
          attachmentPage =
            u.host === SITE_HOST && u.pathname.split('/').filter(Boolean).length >= 5;
        } catch {
          /* not a URL */
        }
        const sameFile =
          originalMediaUrl(href) === originalMediaUrl(imgSrc) ||
          href.includes('/wp-content/uploads/') ||
          attachmentPage;
        if (sameFile) return content;
      }
      if (!content.trim()) return '';
      const target = rewriteHref(href, options.slugs);
      if (target === href && /programmerprodigy\.code\.blog/.test(href)) {
        issues.externalSiteLinks.push(href);
      }
      const local = options.images.get(href);
      return `[${content}](${local ?? target.replace(/[()]/g, (c) => encodeURIComponent(c))})`;
    }
  });

  const markdown = td
    .turndown(promoteFirstRow(html))
    .replace(/\u00a0/g, ' ')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
  return { markdown: `${markdown}\n`, issues };
}

function yaml(value: unknown): string {
  return JSON.stringify(value);
}

/** Front matter and body for one post. */
export function renderPost(post: WordPressPost, body: string, featured: string | null): string {
  const lines = [
    '---',
    `title: ${yaml(post.title)}`,
    `description: ${yaml(post.excerpt)}`,
    `date: ${yaml(post.date)}`,
    ...(post.modified && post.modified !== post.date ? [`updated: ${yaml(post.modified)}`] : []),
    `categories: ${yaml(post.categories)}`,
    `tags: ${yaml(post.tags)}`,
    ...(featured ? [`image: ${yaml(featured)}`, `imageAlt: ${yaml(post.imageAlt)}`] : []),
    `originalUrl: ${yaml(post.url)}`,
    '---',
    ''
  ];
  return `${lines.join('\n')}\n${body}`;
}

// ---------------------------------------------------------------------------
// Network and files

const cacheDir = join(root, '.wordpress-import-cache');
const UA = 'Mozilla/5.0 (compatible; site-migration/1.0)';
const EXTENSIONS: Record<string, string> = {
  'image/png': '.png',
  'image/jpeg': '.jpg',
  'image/gif': '.gif',
  'image/webp': '.webp',
  'image/svg+xml': '.svg',
  'image/avif': '.avif',
  'image/bmp': '.bmp'
};

async function fetchRawPosts(): Promise<RawPost[]> {
  const posts: RawPost[] = [];
  for (let page = 1; ; page++) {
    const url = `${API}?status=publish&per_page=100&page=${page}&_embed=1&orderby=date&order=desc`;
    const response = await fetch(url, { signal: AbortSignal.timeout(60_000) });
    if (!response.ok) throw new Error(`${url}: HTTP ${response.status}`);
    posts.push(...((await response.json()) as RawPost[]));
    const pages = Number(response.headers.get('X-WP-TotalPages') ?? '1');
    if (page >= pages) break;
  }
  return posts;
}

interface Downloaded {
  bytes: Buffer;
  ext: string;
  from: string;
}

async function download(candidates: string[]): Promise<Downloaded | null> {
  for (const url of candidates) {
    const id = createHash('sha256').update(url).digest('hex').slice(0, 24);
    const cached = join(cacheDir, `${id}.json`);
    const meta = await readFile(cached, 'utf8')
      .then((s) => JSON.parse(s) as { ok: boolean; ext?: string })
      .catch(() => null);
    if (meta?.ok && meta.ext) {
      return { bytes: await readFile(join(cacheDir, id)), ext: meta.ext, from: url };
    }
    if (meta && !meta.ok) continue;

    let result: Downloaded | null = null;
    for (let attempt = 0; attempt < 2 && !result; attempt++) {
      try {
        const response = await fetch(url, {
          headers: { 'User-Agent': UA, Accept: 'image/*' },
          redirect: 'follow',
          signal: AbortSignal.timeout(30_000)
        });
        const type = (response.headers.get('content-type') ?? '').split(';')[0].trim();
        if (response.ok && type.startsWith('image/')) {
          const bytes = Buffer.from(await response.arrayBuffer());
          const fromPath = new URL(url).pathname.match(/\.(png|jpe?g|gif|webp|svg|avif|bmp)$/i);
          const ext = EXTENSIONS[type] ?? (fromPath ? `.${fromPath[1].toLowerCase()}` : '.img');
          if (bytes.length > 0) result = { bytes, ext, from: url };
        } else if (response.status < 500 && response.status !== 429) {
          break; // a definite answer: don't retry
        }
      } catch {
        /* network error or timeout: retry once */
      }
    }
    await mkdir(cacheDir, { recursive: true });
    if (result) {
      await writeFile(join(cacheDir, id), result.bytes);
      await writeFile(cached, JSON.stringify({ ok: true, ext: result.ext }));
      return result;
    }
    await writeFile(cached, JSON.stringify({ ok: false }));
  }
  return null;
}

/** A short, safe file name for an image, unique within its post. */
export function fileNameFor(url: string, ext: string, taken: Set<string>): string {
  let base = 'image';
  try {
    const u = new URL(url);
    const last = decodeURIComponent(u.pathname.split('/').filter(Boolean).pop() ?? '');
    base = last.replace(/\.[a-z0-9]{2,4}$/i, '') || 'image';
  } catch {
    /* keep the default */
  }
  base = base
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 60);
  if (!base || base.length < 3 || /^[a-z0-9_-]{40,}$/.test(base)) {
    base = `image-${createHash('sha256').update(url).digest('hex').slice(0, 8)}`;
  }
  let name = `${base}${ext}`;
  for (let n = 2; taken.has(name); n++) name = `${base}-${n}${ext}`;
  taken.add(name);
  return name;
}

async function pool<T>(items: T[], size: number, fn: (item: T) => Promise<void>) {
  let next = 0;
  await Promise.all(
    Array.from({ length: Math.min(size, items.length) }, async () => {
      while (next < items.length) await fn(items[next++]);
    })
  );
}

export async function importWordPress(only?: string) {
  const raw = (await fetchRawPosts()).filter((p) => (p.status ?? 'publish') === 'publish');
  const meta = new Map(normalizeWordPressPosts(raw as never).map((p) => [p.id, p]));
  const slugs = new Set(raw.map((p) => p.slug));
  const selected = raw.filter((p) => !only || p.slug === only);
  if (selected.length === 0) throw new Error(`no published post with slug ${only}`);

  const report: { slug: string; title: string; images: number; issues: PostIssues }[] = [];
  let totalBytes = 0;
  let downloaded = 0;

  for (const post of selected) {
    const info = meta.get(post.id);
    if (!info) continue;
    const html = post.content.rendered;
    const refs = findImages(html);
    if (info.imageUrl && !refs.some((r) => r.key === info.imageUrl)) {
      refs.push({ key: info.imageUrl, candidates: imageCandidates(info.imageUrl) });
    }

    const images = new Map<string, string | null>();
    const taken = new Set<string>();
    const dir = join(root, 'public', 'blogs', post.slug);
    const results = new Map<string, Downloaded | null>();
    await pool(refs, 6, async (ref) => {
      results.set(ref.key, await download(ref.candidates));
    });
    for (const ref of refs) {
      const got = results.get(ref.key);
      if (!got) {
        images.set(ref.key, null);
        continue;
      }
      const name = fileNameFor(ref.candidates[0], got.ext, taken);
      await mkdir(dir, { recursive: true });
      await writeFile(join(dir, name), got.bytes);
      images.set(ref.key, `/blogs/${post.slug}/${name}`);
      // links to the full-size file point at the copy too
      for (const c of ref.candidates) if (!images.has(c)) images.set(c, images.get(ref.key)!);
      totalBytes += got.bytes.length;
      downloaded++;
    }

    const { markdown, issues } = convertPost(html, { slugs, images });
    const featured = info.imageUrl ? (images.get(info.imageUrl) ?? null) : null;
    await mkdir(join(root, 'src', 'content', 'blog'), { recursive: true });
    await writeFile(
      join(root, 'src', 'content', 'blog', `${post.slug}.md`),
      renderPost(info, markdown, featured)
    );
    report.push({ slug: post.slug, title: info.title, images: refs.length, issues });
    process.stdout.write(
      `${post.slug}: ${refs.length - issues.brokenImages.length}/${refs.length} images\n`
    );
  }

  if (!only) await writeReport(report, [...meta.values()], downloaded, totalBytes);
  const broken = report.reduce((n, r) => n + r.issues.brokenImages.length, 0);
  return `Imported ${report.length} posts, ${downloaded} images (${(totalBytes / 1e6).toFixed(1)} MB), ${broken} images unavailable.`;
}

async function writeReport(
  report: { slug: string; title: string; images: number; issues: PostIssues }[],
  posts: WordPressPost[],
  downloaded: number,
  bytes: number
) {
  const dir = join(root, 'migration');
  await mkdir(dir, { recursive: true });
  const broken = report.flatMap((r) => r.issues.brokenImages.map((src) => ({ ...r, src })));
  const forms = report.filter((r) => r.issues.removedForms > 0);
  const links = report.flatMap((r) =>
    [...new Set(r.issues.externalSiteLinks)].map((href) => ({ ...r, href }))
  );
  const lines = [
    '# WordPress migration report',
    '',
    `Imported ${report.length} posts from https://${SITE_HOST}/ into \`src/content/blog/\`, with ${downloaded} images (${(bytes / 1e6).toFixed(1)} MB) in \`public/blogs/\`.`,
    '',
    '## Images that could not be downloaded',
    '',
    `${broken.length} images no longer load from their original address, or any alternative tried. Each is replaced in the post by "_[Image no longer available: …]_". Find a replacement or remove the note.`,
    '',
    '| Post | Original image |',
    '| --- | --- |',
    ...broken.map((b) => `| [${b.slug}](../src/content/blog/${b.slug}.md) | <${b.src}> |`),
    '',
    '## Contact forms removed',
    '',
    `${forms.length} posts had a Jetpack contact form, which cannot work on a static site. The forms were removed.`,
    '',
    ...forms.map((f) => `- [${f.slug}](../src/content/blog/${f.slug}.md)`),
    '',
    '## Links to the old site that were not rewritten',
    '',
    'Links to posts were rewritten to `/blogs/<slug>/`. These point at other parts of the old site (pages, categories, attachments) and still go to WordPress.',
    '',
    ...links.map((l) => `- [${l.slug}](../src/content/blog/${l.slug}.md): <${l.href}>`),
    ''
  ];
  await writeFile(join(dir, 'wordpress-report.md'), lines.join('\n'));
  await writeFile(
    join(dir, 'redirects.csv'),
    ['old_url,new_url', ...posts.map((p) => `${p.url},https://hridyesh.dev/blogs/${p.slug}/`)].join(
      '\n'
    ) + '\n'
  );
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const onlyAt = process.argv.indexOf('--only');
  try {
    process.stdout.write(
      `${await importWordPress(onlyAt >= 0 ? process.argv[onlyAt + 1] : undefined)}\n`
    );
  } catch (error) {
    console.error('WordPress import failed.', error);
    process.exitCode = 1;
  }
}
