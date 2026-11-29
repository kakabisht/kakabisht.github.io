// Checks the built blog (run after `npm run build`):
//  - /blogs lists every post in src/content/blog exactly once, newest first
//  - every post has a page at /blogs/<slug>/ with its title, date and canonical URL
//  - every listing entry links to that page and shows the same title
//  - every image a post uses exists in the build
import assert from 'node:assert/strict';
import { access, readdir, readFile } from 'node:fs/promises';
import { decodeHTML } from 'entities';
import { parse, TEXT_NODE, type Node } from 'ultrahtml';
import { querySelector, querySelectorAll } from 'ultrahtml/selector';

const dist = new URL('../dist/', import.meta.url);
const content = new URL('../src/content/blog/', import.meta.url);

function textContent(node: Node | undefined): string | undefined {
  if (node?.type === TEXT_NODE) return decodeHTML(node.value);
  if (node && 'children' in node) return node.children.map(textContent).join('').trim();
}

function attribute(node: Node | undefined, name: string): string | undefined {
  const value = node && 'attributes' in node ? node.attributes[name] : undefined;
  return value === undefined ? undefined : decodeHTML(value);
}

async function page(path: string) {
  return parse(await readFile(new URL(path, dist), 'utf8'));
}

// drafts are not built; count only published posts
const files = (await readdir(content)).filter((f) => f.endsWith('.md'));
const slugs: string[] = [];
for (const file of files) {
  const source = await readFile(new URL(file, content), 'utf8');
  if (!/^draft:\s*true\s*$/m.test(source.split(/^---\s*$/m)[1] ?? '')) {
    slugs.push(file.replace(/\.md$/, ''));
  }
}

const archive = await page('blogs/index.html');
const links = querySelectorAll(archive, 'a.writing-item').filter((a) =>
  (attribute(a, 'aria-labelledby') ?? '').startsWith('article-title-')
);

assert.equal(links.length, slugs.length, 'The archive must list every published post once.');
assert.match(
  attribute(querySelector(archive, 'link[rel="canonical"]'), 'href') ?? '',
  /\/blogs\/?$/
);

const listed = links.map((a) => attribute(a, 'href') ?? '');
assert.equal(new Set(listed).size, listed.length, 'A post is listed twice.');

let previousDate = '';
let images = 0;
for (const link of links) {
  const href = attribute(link, 'href') ?? '';
  const slug = href.match(/^\/blogs\/([^/]+)\/$/)?.[1];
  assert.ok(slug && slugs.includes(slug), `Listing links to ${href}, which is not a post.`);

  const date = attribute(querySelector(link, 'time'), 'datetime') ?? '';
  if (previousDate) assert.ok(previousDate >= date, `${slug} is out of publication order.`);
  previousDate = date;

  const post = await page(`blogs/${slug}/index.html`);
  const title = textContent(querySelector(post, 'article.post h1'));
  assert.equal(title, textContent(querySelector(link, 'h3')), `${slug}: titles differ.`);
  assert.equal(attribute(querySelector(post, 'article.post time'), 'datetime'), date);
  assert.match(
    attribute(querySelector(post, 'link[rel="canonical"]'), 'href') ?? '',
    new RegExp(`/blogs/${slug}/?$`),
    `${slug}: wrong canonical URL.`
  );

  for (const img of querySelectorAll(post, '.post-body img')) {
    const src = attribute(img, 'src') ?? '';
    if (src.startsWith('/')) {
      await access(new URL(decodeURI(src.slice(1)), dist)).catch(() => {
        assert.fail(`${slug}: image ${src} is not in the build.`);
      });
      images++;
    }
  }
}

process.stdout.write(`Validated /blogs: ${links.length} posts, ${images} images.\n`);
