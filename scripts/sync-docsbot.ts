// Copies the docsbot documentation from the Docs-toolkit repository into
// src/content/docsbot, where it is published under /docsbot. Images in the docs
// folder are copied to public/docsbot/, and the pages link to those copies.
//
//   npm run sync:docsbot                      # from GitHub (main)
//   npm run sync:docsbot -- --from ../Docs-toolkit   # from a local clone
//
// The snapshot is committed, so builds never depend on GitHub being reachable.
import { randomUUID } from 'node:crypto';
import { mkdir, readdir, readFile, rename, rm, writeFile } from 'node:fs/promises';
import { dirname, join, relative, sep } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import {
  ASSET_EXTENSIONS,
  buildSiteDocs,
  DOCSBOT_BRANCH,
  DOCSBOT_DOCS_DIR,
  DOCSBOT_REPO,
  type SiteDoc,
  type SourceDoc
} from '../src/lib/docsbot.ts';

const defaultDestination = fileURLToPath(new URL('../src/content/docsbot', import.meta.url));
const defaultAssetDestination = fileURLToPath(new URL('../public/docsbot', import.meta.url));

/** An image from the docs folder; path is relative to the docs folder. */
export interface SourceAsset {
  path: string;
  data: Uint8Array;
}

async function listFiles(dir: string, root = dir): Promise<string[]> {
  const entries = await readdir(dir, { withFileTypes: true }).catch(
    (error: NodeJS.ErrnoException) => {
      if (error.code === 'ENOENT') return [];
      throw error;
    }
  );
  const files: string[] = [];
  for (const entry of entries) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) files.push(...(await listFiles(full, root)));
    else if (entry.isFile()) files.push(relative(root, full).split(sep).join('/'));
  }
  return files.sort();
}

/** Reads docs/**.md from a local clone of the repository. */
export async function readLocalDocs(repoRoot: string): Promise<SourceDoc[]> {
  const docsDir = join(repoRoot, DOCSBOT_DOCS_DIR);
  const files = (await listFiles(docsDir)).filter((f) => f.toLowerCase().endsWith('.md'));
  if (files.length === 0) throw new Error(`no Markdown files in ${docsDir}`);
  return Promise.all(
    files.map(async (path) => ({ path, contents: await readFile(join(docsDir, path), 'utf8') }))
  );
}

/** Reads the images under docs/ from a local clone of the repository. */
export async function readLocalAssets(repoRoot: string): Promise<SourceAsset[]> {
  const docsDir = join(repoRoot, DOCSBOT_DOCS_DIR);
  const files = (await listFiles(docsDir)).filter((f) => ASSET_EXTENSIONS.test(f));
  return Promise.all(
    files.map(async (path) => ({ path, data: await readFile(join(docsDir, path)) }))
  );
}

/** Reads docs/**.md from GitHub. GITHUB_TOKEN, when set, raises the API rate limit. */
export async function fetchGitHubDocs(fetchImpl: typeof fetch = fetch): Promise<SourceDoc[]> {
  const paths = (await listGitHubDocs(fetchImpl)).filter((path) => /\.md$/i.test(path));
  if (paths.length === 0) throw new Error(`no Markdown files under docs/ in ${DOCSBOT_REPO}`);

  return Promise.all(
    paths.map(async (path) => {
      const response = await fetchRaw(fetchImpl, path);
      return { path: path.slice(DOCSBOT_DOCS_DIR.length + 1), contents: await response.text() };
    })
  );
}

/** Reads the images under docs/ from GitHub. */
export async function fetchGitHubAssets(fetchImpl: typeof fetch = fetch): Promise<SourceAsset[]> {
  const paths = (await listGitHubDocs(fetchImpl)).filter((path) => ASSET_EXTENSIONS.test(path));
  return Promise.all(
    paths.map(async (path) => {
      const response = await fetchRaw(fetchImpl, path);
      return {
        path: path.slice(DOCSBOT_DOCS_DIR.length + 1),
        data: new Uint8Array(await response.arrayBuffer())
      };
    })
  );
}

async function fetchRaw(fetchImpl: typeof fetch, path: string) {
  const url = `https://raw.githubusercontent.com/${DOCSBOT_REPO}/${DOCSBOT_BRANCH}/${path}`;
  const response = await fetchImpl(url);
  if (!response.ok) throw new Error(`${url}: HTTP ${response.status}`);
  return response;
}

/** Lists the files under docs/ on GitHub, as repository paths. */
async function listGitHubDocs(fetchImpl: typeof fetch): Promise<string[]> {
  const headers: Record<string, string> = { Accept: 'application/vnd.github+json' };
  if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;

  const treeUrl = `https://api.github.com/repos/${DOCSBOT_REPO}/git/trees/${DOCSBOT_BRANCH}?recursive=1`;
  const treeResponse = await fetchImpl(treeUrl, { headers });
  if (!treeResponse.ok) throw new Error(`${treeUrl}: HTTP ${treeResponse.status}`);
  const tree = (await treeResponse.json()) as {
    truncated?: boolean;
    tree: { path: string; type: string }[];
  };
  if (tree.truncated) throw new Error('GitHub truncated the repository tree');

  const prefix = `${DOCSBOT_DOCS_DIR}/`;
  return tree.tree.filter((e) => e.type === 'blob' && e.path.startsWith(prefix)).map((e) => e.path);
}

/**
 * Replaces the snapshot in destination with docs. Files are written to a new folder
 * first and swapped in, so a failed run leaves the previous snapshot untouched.
 */
export async function writeSnapshot(docs: SiteDoc[], destination = defaultDestination) {
  const previousFiles = await listFiles(destination);
  const previous = new Map<string, string>();
  for (const file of previousFiles) {
    previous.set(file, await readFile(join(destination, file), 'utf8'));
  }

  const next = new Map(docs.map((d) => [d.file, d.contents]));
  const added = [...next.keys()].filter((f) => !previous.has(f));
  const removed = [...previous.keys()].filter((f) => !next.has(f));
  const edited = [...next.keys()].filter((f) => previous.has(f) && previous.get(f) !== next.get(f));

  if (added.length + removed.length + edited.length === 0) {
    return `docsbot docs unchanged (${docs.length} pages).`;
  }

  const staging = `${destination}.${randomUUID()}.tmp`;
  const backup = `${destination}.${randomUUID()}.old`;
  try {
    for (const doc of docs) {
      const target = join(staging, doc.file);
      await mkdir(dirname(target), { recursive: true });
      await writeFile(target, doc.contents, { flag: 'wx' });
    }
    await mkdir(dirname(destination), { recursive: true });
    const hadPrevious = previousFiles.length > 0;
    if (hadPrevious) await rename(destination, backup);
    else await rm(destination, { recursive: true, force: true });
    try {
      await rename(staging, destination);
    } catch (error) {
      if (hadPrevious) await rename(backup, destination);
      throw error;
    }
    if (hadPrevious) await rm(backup, { recursive: true, force: true });
  } finally {
    await rm(staging, { recursive: true, force: true });
  }

  return `docsbot docs updated (${docs.length} pages, ${added.length} added, ${edited.length} edited, ${removed.length} removed).`;
}

/** Replaces the copied images in destination with assets. */
export async function writeAssets(assets: SourceAsset[], destination = defaultAssetDestination) {
  await rm(destination, { recursive: true, force: true });
  for (const asset of assets) {
    const target = join(destination, asset.path);
    await mkdir(dirname(target), { recursive: true });
    await writeFile(target, asset.data);
  }
  return assets.length;
}

export async function syncDocsbot(
  options: { from?: string; destination?: string; assetDestination?: string } = {}
) {
  const [sources, assets] = options.from
    ? await Promise.all([readLocalDocs(options.from), readLocalAssets(options.from)])
    : await Promise.all([fetchGitHubDocs(), fetchGitHubAssets()]);
  const summary = await writeSnapshot(
    buildSiteDocs(sources, new Set(assets.map((a) => a.path))),
    options.destination
  );
  const copied = await writeAssets(assets, options.assetDestination);
  return copied ? `${summary} ${copied} image${copied === 1 ? '' : 's'} copied.` : summary;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const fromAt = process.argv.indexOf('--from');
  const from = fromAt >= 0 ? process.argv[fromAt + 1] : undefined;
  try {
    process.stdout.write(`${await syncDocsbot({ from })}\n`);
  } catch (error) {
    console.error('docsbot docs sync failed. The last successful snapshot was kept.', error);
    process.exitCode = 1;
  }
}
