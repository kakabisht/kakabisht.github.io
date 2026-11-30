import { mkdtemp, mkdir, readdir, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, describe, expect, it } from 'vitest';
import {
  fetchGitHubAssets,
  fetchGitHubDocs,
  readLocalAssets,
  readLocalDocs,
  writeAssets,
  writeSnapshot
} from '../scripts/sync-docsbot';
import { resolveDocsNav } from '../src/data/docsbot-nav';
import { isNavActive } from '../src/lib/nav';
import {
  buildSiteDocs,
  githubUrl,
  isDraft,
  rewriteLinks,
  rewriteTarget,
  routeFor,
  siteFileFor
} from '../src/lib/docsbot';

const published = new Set([
  'README.md',
  'getting-started.md',
  'decisions.md',
  'solutions/check.md',
  'reference/cli.md'
]);

const directories: string[] = [];
async function temporaryDirectory() {
  const directory = await mkdtemp(join(tmpdir(), 'docsbot-sync-'));
  directories.push(directory);
  return directory;
}

afterEach(async () => {
  await Promise.all(directories.splice(0).map((d) => rm(d, { recursive: true, force: true })));
});

describe('routes', () => {
  it('maps docs paths to routes under /docsbot', () => {
    expect(routeFor('README.md')).toBe('/docsbot/');
    expect(routeFor('getting-started.md')).toBe('/docsbot/getting-started/');
    expect(routeFor('solutions/check.md')).toBe('/docsbot/solutions/check/');
    expect(routeFor('solutions/README.md')).toBe('/docsbot/solutions/');
  });

  it('writes README.md as index.md', () => {
    expect(siteFileFor('README.md')).toBe('index.md');
    expect(siteFileFor('solutions/README.md')).toBe('solutions/index.md');
    expect(siteFileFor('solutions/check.md')).toBe('solutions/check.md');
  });
});

describe('rewriteTarget', () => {
  it('points published pages at their routes and keeps the anchor', () => {
    expect(
      rewriteTarget('../reference/cli.md#docsbot-check', 'solutions/check.md', published)
    ).toBe('/docsbot/reference/cli/#docsbot-check');
    expect(rewriteTarget('check.md', 'solutions/audit.md', published)).toBe(
      '/docsbot/solutions/check/'
    );
    expect(rewriteTarget('getting-started.md', 'README.md', published)).toBe(
      '/docsbot/getting-started/'
    );
  });

  it('sends files outside the docs, and unpublished pages, to GitHub', () => {
    expect(rewriteTarget('../docsbot.example.yml', 'getting-started.md', published)).toBe(
      githubUrl('docsbot.example.yml')
    );
    expect(rewriteTarget('../../CONTRIBUTING.md', 'reference/cli.md', published)).toBe(
      'https://github.com/kakabisht/Docs-toolkit/blob/main/CONTRIBUTING.md'
    );
    expect(rewriteTarget('blog/introducing-docsbot.md', 'README.md', published)).toBe(
      'https://github.com/kakabisht/Docs-toolkit/blob/main/docs/blog/introducing-docsbot.md'
    );
  });

  it('leaves external links, mail links and same-page anchors alone', () => {
    for (const target of ['https://afdocs.dev', 'mailto:a@example.com', '#install']) {
      expect(rewriteTarget(target, 'README.md', published)).toBe(target);
    }
  });
});

describe('rewriteLinks', () => {
  it('rewrites inline links, including ones whose text has code', () => {
    const md = '- [`check` in the CLI reference](../reference/cli.md#docsbot-check)';
    expect(rewriteLinks(md, 'solutions/check.md', published)).toBe(
      '- [`check` in the CLI reference](/docsbot/reference/cli/#docsbot-check)'
    );
  });

  it('rewrites reference-style link definitions', () => {
    expect(rewriteLinks('[cli]: reference/cli.md "CLI"', 'README.md', published)).toBe(
      '[cli]: /docsbot/reference/cli/ "CLI"'
    );
  });

  it('leaves fenced code and inline code untouched', () => {
    const md = [
      'See [check](solutions/check.md) and `[x](solutions/check.md)`.',
      '```markdown',
      '[check](solutions/check.md)',
      '```'
    ].join('\n');
    expect(rewriteLinks(md, 'README.md', published).split('\n')).toEqual([
      'See [check](/docsbot/solutions/check/) and `[x](solutions/check.md)`.',
      '```markdown',
      '[check](solutions/check.md)',
      '```'
    ]);
  });
});

describe('buildSiteDocs', () => {
  it('skips drafts, adds a title from the H1, and records the source', () => {
    const docs = buildSiteDocs([
      { path: 'README.md', contents: '---\ntitle: Docs\ndescription: All of it\n---\n\n# Docs\n' },
      { path: 'decisions.md', contents: '# Decisions\n\nSee [the index](README.md).\n' },
      { path: 'blog/post.md', contents: '---\ntitle: "Post"\nstatus: draft\n---\n\n# Post\n' },
      { path: 'notes.txt', contents: 'not Markdown' }
    ]);

    expect(docs.map((d) => d.file)).toEqual(['decisions.md', 'index.md']);
    expect(docs[0].contents).toBe(
      [
        '---',
        'title: "Decisions"',
        'source: "docs/decisions.md"',
        '---',
        '',
        '# Decisions',
        '',
        'See [the index](/docsbot/).',
        ''
      ].join('\n')
    );
    expect(docs[1].contents).toContain('description: "All of it"');
  });

  it('detects drafts from front matter only', () => {
    expect(isDraft('---\nstatus: "draft"\n---\n')).toBe(true);
    expect(isDraft('status: draft\n')).toBe(false);
  });
});

describe('sync', () => {
  it('reads Markdown from a local clone', async () => {
    const repo = await temporaryDirectory();
    await mkdir(join(repo, 'docs', 'solutions'), { recursive: true });
    await writeFile(join(repo, 'docs', 'README.md'), '# Docs\n');
    await writeFile(join(repo, 'docs', 'solutions', 'check.md'), '# Check\n');
    await writeFile(join(repo, 'docs', 'image.png'), '');

    const docs = await readLocalDocs(repo);
    expect(docs.map((d) => d.path)).toEqual(['README.md', 'solutions/check.md']);
  });

  it('reads Markdown under docs/ from GitHub', async () => {
    const fake = (async (input: string | URL | Request) => {
      const url = String(input);
      if (url.includes('/git/trees/')) {
        return Response.json({
          tree: [
            { path: 'docs/README.md', type: 'blob' },
            { path: 'docs/solutions', type: 'tree' },
            { path: 'docs/solutions/check.md', type: 'blob' },
            { path: 'README.md', type: 'blob' }
          ]
        });
      }
      return new Response(`# ${url.split('/').pop()}\n`);
    }) as typeof fetch;

    const docs = await fetchGitHubDocs(fake);
    expect(docs).toEqual([
      { path: 'README.md', contents: '# README.md\n' },
      { path: 'solutions/check.md', contents: '# check.md\n' }
    ]);
  });

  it('fails without touching the snapshot when GitHub errors', async () => {
    const fake = (async () => new Response('', { status: 503 })) as unknown as typeof fetch;
    await expect(fetchGitHubDocs(fake)).rejects.toThrow('HTTP 503');
  });

  it('replaces the snapshot, removing pages that are gone', async () => {
    const destination = join(await temporaryDirectory(), 'docsbot');

    expect(
      await writeSnapshot(
        [
          { file: 'index.md', contents: 'a' },
          { file: 'old.md', contents: 'b' }
        ],
        destination
      )
    ).toContain('2 added');

    expect(
      await writeSnapshot(
        [
          { file: 'index.md', contents: 'a2' },
          { file: 'solutions/new.md', contents: 'c' }
        ],
        destination
      )
    ).toBe('docsbot docs updated (2 pages, 1 added, 1 edited, 1 removed).');

    expect((await readdir(destination)).sort()).toEqual(['index.md', 'solutions']);
    expect(await readFile(join(destination, 'index.md'), 'utf8')).toBe('a2');
    expect(
      await writeSnapshot(
        [
          { file: 'index.md', contents: 'a2' },
          { file: 'solutions/new.md', contents: 'c' }
        ],
        destination
      )
    ).toBe('docsbot docs unchanged (2 pages).');
  });
});

describe('images', () => {
  it('links images in the docs folder to their copies under /docsbot', () => {
    const published = new Set(['getting-started.md']);
    const assets = new Set(['images/how-docsbot-works.svg']);
    expect(
      rewriteTarget('images/how-docsbot-works.svg', 'getting-started.md', published, assets)
    ).toBe('/docsbot/images/how-docsbot-works.svg');
    expect(
      rewriteTarget('../images/how-docsbot-works.svg', 'solutions/check.md', published, assets)
    ).toBe('/docsbot/images/how-docsbot-works.svg');
    // an image that is not copied still goes to GitHub
    expect(rewriteTarget('missing.png', 'getting-started.md', published, assets)).toBe(
      'https://github.com/kakabisht/Docs-toolkit/blob/main/docs/missing.png'
    );
  });

  it('reads and copies images, replacing the previous copies', async () => {
    const repo = await temporaryDirectory();
    await mkdir(join(repo, 'docs', 'images'), { recursive: true });
    await writeFile(join(repo, 'docs', 'README.md'), '# Docs\n');
    await writeFile(join(repo, 'docs', 'images', 'a.svg'), '<svg/>');
    const assets = await readLocalAssets(repo);
    expect(assets.map((a) => a.path)).toEqual(['images/a.svg']);

    const destination = join(await temporaryDirectory(), 'public-docsbot');
    await mkdir(destination, { recursive: true });
    await writeFile(join(destination, 'stale.png'), '');
    expect(await writeAssets(assets, destination)).toBe(1);
    expect(await readdir(destination)).toEqual(['images']);
    expect(await readFile(join(destination, 'images', 'a.svg'), 'utf8')).toBe('<svg/>');
  });

  it('reads images under docs/ from GitHub', async () => {
    const fake = (async (input: string | URL | Request) => {
      const url = String(input);
      if (url.includes('/git/trees/')) {
        return Response.json({
          tree: [
            { path: 'docs/README.md', type: 'blob' },
            { path: 'docs/images/a.svg', type: 'blob' },
            { path: 'logo.png', type: 'blob' }
          ]
        });
      }
      return new Response('<svg/>');
    }) as typeof fetch;
    const assets = await fetchGitHubAssets(fake);
    expect(assets.map((a) => [a.path, new TextDecoder().decode(a.data)])).toEqual([
      ['images/a.svg', '<svg/>']
    ]);
  });
});

describe('navigation', () => {
  it('drops missing pages and lists unlisted ones under More', () => {
    const nav = resolveDocsNav(
      [
        { id: 'index', title: 'Docs' },
        { id: 'solutions/new', title: 'A new guide' }
      ],
      [
        { title: 'Start', items: [{ id: 'index', label: 'Overview' }] },
        { title: 'Gone', items: [{ id: 'missing', label: 'Missing' }] }
      ]
    );
    expect(nav).toEqual([
      { title: 'Start', items: [{ id: 'index', label: 'Overview' }] },
      { title: 'More', items: [{ id: 'solutions/new', label: 'A new guide' }] }
    ]);
  });

  it('highlights Projects in the header on docsbot pages', () => {
    expect(isNavActive('/docsbot/', 'projects')).toBe(true);
    expect(isNavActive('/docsbot/solutions/check/', 'projects')).toBe(true);
    expect(isNavActive('/docsbotx', 'projects')).toBe(false);
    expect(isNavActive('/projects', 'projects')).toBe(true);
  });
});
