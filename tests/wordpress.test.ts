import { mkdtemp, readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { syncWordPress } from '../scripts/sync-wordpress';
import { fetchWordPressPosts, normalizeWordPressPosts } from '../src/data/wordpress';

function post(
  id: number,
  overrides: Partial<Parameters<typeof normalizeWordPressPosts>[0][number]> = {}
) {
  return {
    id,
    status: 'publish',
    slug: `article-${id}`,
    link: `https://programmerprodigy.code.blog/article-${id}/`,
    title: { rendered: `Article ${id}` },
    date_gmt: '2024-05-01T10:00:00',
    modified_gmt: '2024-05-02T10:00:00',
    ...overrides
  };
}

function page(posts: unknown, total = 1, pages = Math.ceil(total / 100)) {
  return Response.json(posts, {
    headers: { 'X-WP-Total': String(total), 'X-WP-TotalPages': String(pages) }
  });
}

const directories: string[] = [];
async function temporarySnapshot() {
  const directory = await mkdtemp(join(tmpdir(), 'wordpress-sync-'));
  directories.push(directory);
  return pathToFileURL(join(directory, 'archive.json'));
}

afterEach(async () => {
  vi.useRealTimers();
  await Promise.all(
    directories.splice(0).map((directory) => rm(directory, { recursive: true, force: true }))
  );
});

describe('WordPress REST API', () => {
  it('requests published posts with embeds and follows the pagination headers', async () => {
    const firstPage = Array.from({ length: 100 }, (_, index) => post(101 - index));
    const fetchPage = vi
      .fn<typeof fetch>()
      .mockResolvedValueOnce(page(firstPage, 101))
      .mockResolvedValueOnce(page([post(1)], 101));

    const archive = await fetchWordPressPosts(fetchPage);
    expect(archive.map(({ id }) => id)).toEqual(
      Array.from({ length: 101 }, (_, index) => 101 - index)
    );
    expect(fetchPage).toHaveBeenCalledTimes(2);
    const [input, options] = fetchPage.mock.calls[0];
    const firstUrl = new URL(String(input));
    expect(firstUrl.origin + firstUrl.pathname).toBe(
      'https://public-api.wordpress.com/wp/v2/sites/programmerprodigy.code.blog/posts'
    );
    expect(Object.fromEntries(firstUrl.searchParams)).toMatchObject({
      status: 'publish',
      per_page: '100',
      orderby: 'date',
      order: 'desc',
      _embed: '1'
    });
    expect(firstUrl.searchParams.has('page')).toBe(false);
    expect(firstUrl.searchParams.get('_fields')?.split(',')).not.toContain('content');
    expect(options?.signal).toBeInstanceOf(AbortSignal);
    const secondUrl = new URL(String(fetchPage.mock.calls[1][0]));
    expect(secondUrl.searchParams.get('page')).toBe('2');
  });

  it('allows a confirmed empty archive and rejects an empty payload without pagination headers', async () => {
    await expect(fetchWordPressPosts(vi.fn().mockResolvedValue(page([], 0)))).resolves.toEqual([]);
    await expect(fetchWordPressPosts(vi.fn().mockResolvedValue(Response.json([])))).rejects.toThrow(
      'pagination header'
    );
  });

  it.each([
    [() => page([], 0), 'incomplete or changing archive'],
    [() => page([], 101), 'incomplete or changing archive'],
    [() => page([post(2)], 101), 'duplicate IDs']
  ])('rejects pagination drift or missing records', async (secondPage, message) => {
    const firstPage = Array.from({ length: 100 }, (_, index) => post(101 - index));
    const fetchPage = vi
      .fn<typeof fetch>()
      .mockResolvedValueOnce(page(firstPage, 101))
      .mockResolvedValueOnce(secondPage());
    await expect(fetchWordPressPosts(fetchPage)).rejects.toThrow(message);
  });

  it('retries a rate limit and honors Retry-After', async () => {
    vi.useFakeTimers();
    const fetchPage = vi
      .fn<typeof fetch>()
      .mockResolvedValueOnce(new Response(null, { status: 429, headers: { 'Retry-After': '2' } }))
      .mockResolvedValueOnce(page([post(1)]));

    const pending = fetchWordPressPosts(fetchPage);
    await vi.advanceTimersByTimeAsync(1999);
    expect(fetchPage).toHaveBeenCalledTimes(1);
    await vi.advanceTimersByTimeAsync(1);
    await expect(pending).resolves.toMatchObject([{ id: 1 }]);
    expect(fetchPage).toHaveBeenCalledTimes(2);
  });

  it('surfaces server failures, timeouts and malformed API responses', async () => {
    const serverError = vi
      .fn<typeof fetch>()
      .mockImplementation(
        async () => new Response(null, { status: 503, headers: { 'Retry-After': '0' } })
      );
    await expect(fetchWordPressPosts(serverError)).rejects.toThrow('HTTP 503 on page 1');
    expect(serverError).toHaveBeenCalledTimes(2);

    vi.useFakeTimers();
    const timeout = vi
      .fn<typeof fetch>()
      .mockRejectedValue(new DOMException('Timed out', 'TimeoutError'));
    const timedOut = expect(fetchWordPressPosts(timeout)).rejects.toThrow(
      'request failed on page 1'
    );
    await vi.advanceTimersByTimeAsync(1000);
    await timedOut;
    expect(timeout).toHaveBeenCalledTimes(2);

    await expect(
      fetchWordPressPosts(vi.fn().mockResolvedValue(new Response('not JSON')))
    ).rejects.toThrow('Unable to read the WordPress response');
    await expect(
      fetchWordPressPosts(vi.fn().mockResolvedValue(page({ posts: [] })))
    ).rejects.toThrow('incomplete or changing archive');
  });
});

describe('normalizing published posts', () => {
  it('decodes entities and extracts the excerpt, image, terms, author, dates and original URL', () => {
    const source = post(1, {
      title: { rendered: 'A &amp; B&#8217;s &lt;code&gt; &NotEqualTilde;' },
      excerpt: {
        rendered:
          '<p>Intro<br>More <em>details</em>&nbsp;&amp; examples.</p><a href="/article" class="more-link">Read More</a><script>hidden()</script>'
      },
      _embedded: {
        'wp:featuredmedia': [
          { source_url: 'https://images.example.test/photo.png', alt_text: 'A &amp; B' }
        ],
        'wp:term': [
          [{ taxonomy: 'category', name: 'C &amp; D' }],
          [
            { taxonomy: 'post_tag', name: 'Example' },
            { taxonomy: 'post_tag', name: 'Example' }
          ]
        ],
        author: [{ name: 'A &amp; B' }]
      }
    });

    expect(normalizeWordPressPosts([source])).toEqual([
      {
        id: 1,
        title: 'A & B’s <code> ≂̸',
        slug: source.slug,
        url: source.link,
        date: '2024-05-01T10:00:00.000Z',
        modified: '2024-05-02T10:00:00.000Z',
        excerpt: 'Intro More details & examples.',
        imageUrl: 'https://images.example.test/photo.png',
        imageAlt: 'A & B',
        categories: ['C & D'],
        tags: ['Example'],
        author: 'A & B'
      }
    ]);
  });

  it('handles missing metadata and invalid dates, and limits long excerpts', () => {
    const [missing, long] = normalizeWordPressPosts([
      post(2, {
        date_gmt: '0000-00-00T00:00:00',
        modified_gmt: '2024-02-30T00:00:00',
        _embedded: { 'wp:featuredmedia': [{ source_url: 'javascript:alert(1)' }] }
      }),
      post(1, { date_gmt: null, excerpt: { rendered: 'word '.repeat(90) } })
    ]);
    expect(missing).toMatchObject({
      date: null,
      modified: null,
      excerpt: '',
      imageUrl: null,
      imageAlt: '',
      categories: [],
      tags: [],
      author: ''
    });
    expect(long.excerpt).toMatch(/^word( word)*…$/);
    expect([...long.excerpt].length).toBeLessThanOrEqual(240);
  });

  it('uses publication order and keeps the newest revision of each ID', () => {
    const archive = normalizeWordPressPosts([
      post(1),
      post(2, { date_gmt: 'invalid' }),
      post(7, { status: 'draft' }),
      post(1, {
        modified_gmt: '2025-06-01T10:00:00',
        title: { rendered: 'Updated name' },
        link: 'https://programmerprodigy.code.blog/updated-address/'
      }),
      post(4, { date_gmt: null, date: '2024-05-03T10:00:00+05:30' }),
      post(3)
    ]);
    expect(archive.map(({ id }) => id)).toEqual([4, 3, 1, 2]);
    expect(archive[0].date).toBe('2024-05-03T04:30:00.000Z');
    expect(archive[2]).toMatchObject({
      title: 'Updated name',
      url: 'https://programmerprodigy.code.blog/updated-address/'
    });
  });
});

describe('updating the snapshot', () => {
  it('detects additions and edits and removes unpublished and deleted posts', async () => {
    const destination = await temporarySnapshot();
    const sync = (posts: Parameters<typeof normalizeWordPressPosts>[0]) =>
      syncWordPress(destination, async () => normalizeWordPressPosts(posts));

    await sync([post(1), post(2), post(3)]);
    const latest = [
      post(1, { title: { rendered: 'Edited' } }),
      post(2, { status: 'draft' }),
      post(4)
    ];
    await expect(sync(latest)).resolves.toContain('1 added, 1 edited, 2 removed');
    expect(JSON.parse(await readFile(destination, 'utf8'))).toMatchObject([
      { id: 4, title: 'Article 4' },
      { id: 1, title: 'Edited' }
    ]);
    await expect(sync([...latest].reverse())).resolves.toBe(
      'WordPress archive unchanged (2 posts).'
    );
  });

  it('keeps the previous snapshot byte-for-byte when the second API page fails', async () => {
    const destination = await temporarySnapshot();
    await syncWordPress(destination, async () => normalizeWordPressPosts([post(1)]));
    const previous = await readFile(destination);

    const firstPage = Array.from({ length: 100 }, (_, index) => post(200 - index));
    const fetchPage = vi
      .fn<typeof fetch>()
      .mockResolvedValueOnce(page(firstPage, 101))
      .mockResolvedValueOnce(new Response(null, { status: 403 }));

    await expect(syncWordPress(destination, () => fetchWordPressPosts(fetchPage))).rejects.toThrow(
      'HTTP 403 on page 2'
    );
    expect(await readFile(destination)).toEqual(previous);
  });
});
