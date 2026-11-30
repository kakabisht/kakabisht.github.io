// Turns the docs/ folder of the Docs-toolkit repository into pages under /docsbot.
// Pure functions only, so the sync script and the tests share them.
import { posix } from 'node:path';

export const DOCSBOT_REPO = 'kakabisht/Docs-toolkit';
export const DOCSBOT_BRANCH = 'main';
export const DOCSBOT_DOCS_DIR = 'docs';
export const DOCSBOT_BASE = '/docsbot';

const repoUrl = `https://github.com/${DOCSBOT_REPO}`;

/** A Markdown file from the repository's docs folder. */
export interface SourceDoc {
  /** Path relative to the docs folder, for example "solutions/check.md". */
  path: string;
  contents: string;
}

/** Images in the docs folder are copied to the site (public/docsbot/) and linked there. */
export const ASSET_EXTENSIONS = /\.(png|jpe?g|gif|svg|webp|avif)$/i;

/** A file to write into the site's content collection. */
export interface SiteDoc {
  /** Path relative to the content folder, for example "solutions/check.md" or "index.md". */
  file: string;
  contents: string;
}

/** The GitHub page for a file in the repository (path relative to the repo root). */
export function githubUrl(repoPath: string): string {
  const kind = repoPath === '' || repoPath.endsWith('/') ? 'tree' : 'blob';
  return `${repoUrl}/${kind}/${DOCSBOT_BRANCH}/${repoPath}`;
}

/** The site route for a docs page: README.md and index.md become their folder's route. */
export function routeFor(docPath: string): string {
  const withoutExt = docPath.replace(/\.md$/i, '');
  const dir = withoutExt.replace(/(^|\/)(README|index)$/i, '');
  const trimmed = dir.replace(/\/$/, '');
  return trimmed === '' ? `${DOCSBOT_BASE}/` : `${DOCSBOT_BASE}/${trimmed}/`;
}

/** The content collection file for a docs page (README.md is written as index.md). */
export function siteFileFor(docPath: string): string {
  return docPath.replace(/(^|\/)README\.md$/i, '$1index.md');
}

/**
 * Rewrites one link target found in docPath.
 * - links to pages that are published become site routes, keeping the #anchor
 * - links to images in the docs folder that are copied to the site become /docsbot/<path>
 * - links to anything else in the repository (code, config, unpublished pages) go to GitHub
 * - external links, mail links and same-page anchors are left alone
 */
export function rewriteTarget(
  target: string,
  docPath: string,
  published: Set<string>,
  assets: Set<string> = new Set()
): string {
  if (/^[a-z][a-z0-9+.-]*:/i.test(target) || target.startsWith('#') || target.startsWith('//')) {
    return target;
  }
  const hashAt = target.indexOf('#');
  const pathPart = hashAt >= 0 ? target.slice(0, hashAt) : target;
  const hash = hashAt >= 0 ? target.slice(hashAt) : '';
  if (pathPart === '') return target;

  const fromRoot = pathPart.startsWith('/');
  const repoPath = fromRoot
    ? posix.normalize(pathPart.slice(1))
    : posix.normalize(posix.join(DOCSBOT_DOCS_DIR, posix.dirname(docPath), pathPart));
  const keepSlash = pathPart.endsWith('/') && !repoPath.endsWith('/') ? '/' : '';

  if (repoPath.startsWith('../')) return target; // outside the repository: leave as written

  const docsPrefix = `${DOCSBOT_DOCS_DIR}/`;
  if (repoPath.startsWith(docsPrefix)) {
    const inDocs = repoPath.slice(docsPrefix.length);
    if (published.has(inDocs)) return routeFor(inDocs) + hash;
    if (assets.has(inDocs)) return `${DOCSBOT_BASE}/${inDocs}${hash}`;
    // a folder link that has a published index page
    for (const index of ['README.md', 'index.md']) {
      const candidate = posix.join(inDocs, index);
      if (published.has(candidate)) return routeFor(candidate) + hash;
    }
  }
  return githubUrl(repoPath + keepSlash) + hash;
}

const inlineLink = /(!?\[[^\]\n]*\]\()(<[^>\n]+>|[^)\s]+)((?:\s+(?:"[^"\n]*"|'[^'\n]*'))?\))/g;
const referenceLink = /^(\s{0,3}\[[^\]\n]+\]:\s*)(<[^>\n]+>|\S+)(.*)$/;
const fence = /^\s{0,3}(`{3,}|~{3,})/;

/** Rewrites every Markdown link in a page, leaving fenced code and inline code alone. */
export function rewriteLinks(
  markdown: string,
  docPath: string,
  published: Set<string>,
  assets: Set<string> = new Set()
): string {
  const rewrite = (raw: string) => {
    const angled = raw.startsWith('<') && raw.endsWith('>');
    const target = angled ? raw.slice(1, -1) : raw;
    const next = rewriteTarget(target, docPath, published, assets);
    return angled ? `<${next}>` : next;
  };

  let openFence: string | null = null;
  return markdown
    .split('\n')
    .map((line) => {
      const marker = line.match(fence)?.[1];
      if (marker) {
        if (openFence === null) openFence = marker;
        else if (marker[0] === openFence[0] && marker.length >= openFence.length) openFence = null;
        return line;
      }
      if (openFence !== null) return line;

      const ref = line.match(referenceLink);
      if (ref) return `${ref[1]}${rewrite(ref[2])}${ref[3]}`;

      // links that start inside an inline code span are left alone
      const codeSpans = [...line.matchAll(/(`+)[^`]*?\1/g)].map((m) => [
        m.index,
        m.index + m[0].length
      ]);
      const inCode = (at: number) => codeSpans.some(([start, end]) => at >= start && at < end);
      return line.replace(inlineLink, (match, open, target, close, offset: number) =>
        inCode(offset) ? match : open + rewrite(target) + close
      );
    })
    .join('\n');
}

interface FrontMatter {
  fields: Map<string, string>;
  body: string;
}

/** Splits simple YAML front matter (one key: value per line) from the body. */
export function splitFrontMatter(markdown: string): FrontMatter {
  const match = markdown.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/);
  const fields = new Map<string, string>();
  if (!match) return { fields, body: markdown };
  for (const line of match[1].split(/\r?\n/)) {
    const kv = line.match(/^([A-Za-z_][\w-]*):\s*(.*)$/);
    if (kv) fields.set(kv[1], kv[2]);
  }
  return { fields, body: markdown.slice(match[0].length) };
}

function unquote(value: string): string {
  const v = value.trim();
  if ((v.startsWith('"') && v.endsWith('"')) || (v.startsWith("'") && v.endsWith("'"))) {
    return v.slice(1, -1);
  }
  return v;
}

function yamlString(value: string): string {
  return JSON.stringify(value);
}

/** Pages marked as drafts in their front matter are not published. */
export function isDraft(markdown: string): boolean {
  const status = splitFrontMatter(markdown).fields.get('status');
  return status !== undefined && unquote(status).toLowerCase() === 'draft';
}

/**
 * Builds the site's content files from the repository's docs. Drafts are skipped,
 * links are rewritten (image links to the copies in assets, paths relative to docs/), and each page gets a title, a description and its source path.
 */
export function buildSiteDocs(sources: SourceDoc[], assets: Set<string> = new Set()): SiteDoc[] {
  const docs = sources
    .filter((doc) => doc.path.toLowerCase().endsWith('.md') && !isDraft(doc.contents))
    .sort((a, b) => a.path.localeCompare(b.path));
  const published = new Set(docs.map((doc) => doc.path));

  return docs.map((doc) => {
    const { fields, body } = splitFrontMatter(doc.contents.replace(/\r\n/g, '\n'));
    const h1 = body.match(/^#\s+(.+?)\s*#*\s*$/m)?.[1];
    const title = unquote(fields.get('title') ?? '') || h1 || posix.basename(doc.path, '.md');
    const description = unquote(fields.get('description') ?? '');
    const frontMatter = [
      '---',
      `title: ${yamlString(title)}`,
      ...(description ? [`description: ${yamlString(description)}`] : []),
      `source: ${yamlString(`${DOCSBOT_DOCS_DIR}/${doc.path}`)}`,
      '---',
      ''
    ].join('\n');
    const rewritten = rewriteLinks(body, doc.path, published, assets).replace(/^\n+/, '');
    return {
      file: siteFileFor(doc.path),
      contents: `${frontMatter}\n${rewritten.replace(/\s*$/, '\n')}`
    };
  });
}
