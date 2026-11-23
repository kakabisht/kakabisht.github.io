import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { decodeHTML } from 'entities';
import { parse, TEXT_NODE, type Node } from 'ultrahtml';
import { querySelector, querySelectorAll } from 'ultrahtml/selector';
import type { WordPressPost } from '../src/data/wordpress.ts';

function textContent(node: Node | undefined): string | undefined {
  if (node?.type === TEXT_NODE) return decodeHTML(node.value);
  if (node && 'children' in node) return node.children.map(textContent).join('').trim();
}

function attribute(node: Node | undefined, name: string): string | undefined {
  const value = node && 'attributes' in node ? node.attributes[name] : undefined;
  return value === undefined ? undefined : decodeHTML(value);
}

const posts: WordPressPost[] = JSON.parse(
  await readFile(new URL('../src/data/wordpress-posts.json', import.meta.url), 'utf8')
);
const archive = parse(await readFile(new URL('../dist/blogs/index.html', import.meta.url), 'utf8'));
const links = querySelectorAll(archive, 'a.writing-item');

assert.equal(links.length, posts.length, 'The archive must render every published post once.');
assert.equal(new Set(posts.map(({ id }) => id)).size, links.length, 'Duplicate post IDs');
assert.match(
  attribute(querySelector(archive, 'link[rel="canonical"]'), 'href') ?? '',
  /\/blogs\/?$/
);

if (posts.length === 0) {
  assert.match(
    textContent(querySelector(archive, '.writing-archive')) ?? '',
    /There are no published articles/
  );
}

for (const [index, post] of posts.entries()) {
  const link = links[index];
  const headingId = `article-title-${post.id}`;
  const readId = `read-article-${post.id}`;
  const image = querySelector(link, 'img');
  const topics = post.categories.length ? post.categories : post.tags;
  const previousDate = index === 0 ? post.date : posts[index - 1].date;

  assert.ok(
    (previousDate ?? '') >= (post.date ?? ''),
    `Post ${post.id} is out of publication order.`
  );
  assert.equal(attribute(link, 'href'), post.url);
  assert.equal(attribute(link, 'aria-labelledby'), `${headingId} ${readId}`);
  assert.equal(textContent(querySelector(link, `h3#${headingId}`)), post.title);
  assert.equal(textContent(querySelector(link, `#${readId}`)), 'Read article');
  assert.equal(attribute(querySelector(link, 'time'), 'datetime'), post.date ?? undefined);
  assert.equal(textContent(querySelector(link, '.archive-excerpt')), post.excerpt || undefined);
  assert.equal(textContent(querySelector(link, 'p.archive-meta')), topics.join(' · ') || undefined);
  assert.equal(attribute(image, 'src'), post.imageUrl ?? undefined);
  assert.equal(attribute(image, 'alt'), post.imageUrl ? post.imageAlt : undefined);
}

process.stdout.write(`Validated /blogs with ${links.length} WordPress article links.\n`);
