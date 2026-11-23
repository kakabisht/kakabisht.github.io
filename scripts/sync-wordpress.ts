import { randomUUID } from 'node:crypto';
import { readFile, rename, rm, writeFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
import { fetchWordPressPosts, type WordPressPost } from '../src/data/wordpress.ts';

const snapshot = new URL('../src/data/wordpress-posts.json', import.meta.url);

export async function syncWordPress(destination = snapshot, fetchPosts = fetchWordPressPosts) {
  const posts = await fetchPosts();
  const contents = `${JSON.stringify(posts, null, 2)}\n`;
  const previous = await readFile(destination, 'utf8').catch((error: NodeJS.ErrnoException) => {
    if (error.code === 'ENOENT') return null;
    throw error;
  });

  if (previous === contents) {
    return `WordPress archive unchanged (${posts.length} posts).`;
  }

  const previousPosts: WordPressPost[] = previous === null ? [] : JSON.parse(previous);
  const previousById = new Map(previousPosts.map((post) => [post.id, JSON.stringify(post)]));
  let added = 0;
  let updated = 0;
  for (const post of posts) {
    if (!previousById.has(post.id)) added++;
    else if (previousById.get(post.id) !== JSON.stringify(post)) updated++;
    previousById.delete(post.id);
  }

  const temporary = new URL(`${destination.href}.${randomUUID()}.tmp`);
  try {
    await writeFile(temporary, contents, { flag: 'wx' });
    await rename(temporary, destination);
  } finally {
    await rm(temporary, { force: true });
  }

  return `WordPress archive updated (${posts.length} posts, ${added} added, ${updated} edited, ${previousById.size} removed).`;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try {
    process.stdout.write(`${await syncWordPress()}\n`);
  } catch (error) {
    console.error('WordPress sync failed. The last successful snapshot was kept.', error);
    process.exitCode = 1;
  }
}
