import { describe, expect, it } from 'vitest';
import {
  convertPost,
  fileNameFor,
  findImages,
  imageCandidates,
  originalMediaUrl,
  promoteFirstRow,
  renderPost,
  rewriteHref
} from '../scripts/import-wordpress';

const slugs = new Set(['first-post', 'second-post']);

function convert(html: string, images = new Map<string, string | null>()) {
  return convertPost(html, { slugs, images });
}

describe('images', () => {
  it('prefers the original upload over a resized copy', () => {
    expect(
      originalMediaUrl(
        'https://programmerprodigycode.wordpress.com/wp-content/uploads/a.png?w=1000'
      )
    ).toBe('https://programmerprodigycode.wordpress.com/wp-content/uploads/a.png');
    expect(originalMediaUrl('https://i0.wp.com/example.com/img/a.png?resize=10')).toBe(
      'https://example.com/img/a.png'
    );
  });

  it('tries the image behind a DuckDuckGo proxy link', () => {
    const proxy =
      'https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fexample.com%2Fa.png&f=1';
    expect(imageCandidates(proxy)).toEqual([proxy, 'https://example.com/a.png']);
  });

  it('finds each image once, skipping emoji, and reads data-orig-file', () => {
    const html = [
      '<img data-orig-file="https://programmerprodigycode.wordpress.com/wp-content/uploads/b.png" src="https://programmerprodigycode.wordpress.com/wp-content/uploads/b.png?w=500">',
      '<img src="https://example.com/c.png"><img src="https://example.com/c.png">',
      '<img class="wp-smiley" src="https://s0.wp.com/smile.svg" alt="🙂">'
    ].join('');
    expect(findImages(html)).toEqual([
      {
        key: 'https://programmerprodigycode.wordpress.com/wp-content/uploads/b.png?w=500',
        candidates: [
          'https://programmerprodigycode.wordpress.com/wp-content/uploads/b.png',
          'https://programmerprodigycode.wordpress.com/wp-content/uploads/b.png?w=500'
        ]
      },
      { key: 'https://example.com/c.png', candidates: ['https://example.com/c.png'] }
    ]);
  });

  it('gives readable, unique file names', () => {
    const taken = new Set<string>();
    expect(fileNameFor('https://x.test/My%20Diagram.PNG', '.png', taken)).toBe('my-diagram.png');
    expect(fileNameFor('https://y.test/my-diagram.png', '.png', taken)).toBe('my-diagram-2.png');
    expect(
      fileNameFor('https://lh7.test/AD_4nXc3f9a8b7c6d5e4f3a2b1c0d9e8f7a6b5c4d3e2', '.jpg', taken)
    ).toMatch(/^image-[0-9a-f]{8}\.jpg$/);
  });

  it('uses the downloaded copy, or says the image is gone', () => {
    const images = new Map([
      ['https://x.test/a.png', '/blogs/first-post/a.png'],
      ['https://x.test/dead.png', null]
    ]);
    const { markdown, issues } = convert(
      '<figure><img src="https://x.test/a.png" alt="A [diagram]"><figcaption>Credits: X</figcaption></figure><img src="https://x.test/dead.png" alt="Old chart">',
      images
    );
    expect(markdown).toBe(
      '![A diagram](/blogs/first-post/a.png)\n\n_Credits: X_\n\n_[Image no longer available: Old chart]_\n'
    );
    expect(issues.brokenImages).toEqual(['https://x.test/dead.png']);
  });

  it('drops a link around an image to its own file or attachment page', () => {
    const images = new Map([['https://x.test/a.png', '/blogs/first-post/a.png']]);
    const html =
      '<a href="https://programmerprodigy.code.blog/2020/01/01/first-post/a/"><img src="https://x.test/a.png"></a>';
    expect(convert(html, images).markdown).toBe('![](/blogs/first-post/a.png)\n');
  });
});

describe('links', () => {
  it('points links to imported posts at /blogs/<slug>/, keeping the anchor', () => {
    expect(
      rewriteHref('https://programmerprodigy.code.blog/2020/05/02/second-post/#setup', slugs)
    ).toBe('/blogs/second-post/#setup');
    expect(rewriteHref('https://programmerprodigy.code.blog/', slugs)).toBe('/blogs/');
  });

  it('leaves other links alone and reports other old-site pages', () => {
    expect(rewriteHref('https://example.com/x', slugs)).toBe('https://example.com/x');
    const { markdown, issues } = convert(
      '<p><a href="https://programmerprodigy.code.blog/about/">About</a></p>'
    );
    expect(markdown).toBe('[About](https://programmerprodigy.code.blog/about/)\n');
    expect(issues.externalSiteLinks).toEqual(['https://programmerprodigy.code.blog/about/']);
  });
});

describe('blocks', () => {
  it('turns SyntaxHighlighter blocks into fenced code with a language', () => {
    const html =
      '<div class="wp-block-syntaxhighlighter-code"><pre class="brush: jscript; title: ; notranslate">{\n  "a": 1\n}\n</pre></div>';
    expect(convert(html).markdown).toBe('```javascript\n{\n  "a": 1\n}\n```\n');
  });

  it('keeps the language of core code blocks', () => {
    expect(
      convert('<pre class="wp-block-code"><code class="language-yaml">a: 1</code></pre>').markdown
    ).toBe('```yaml\na: 1\n```\n');
  });

  it('turns verse blocks into paragraphs with their line breaks', () => {
    const html =
      '<pre class="wp-block-verse">First line\nsecond line\n\nNew paragraph *here*</pre>';
    expect(convert(html).markdown).toBe('First line  \nsecond line\n\nNew paragraph \\*here\\*\n');
  });

  it('turns other preformatted blocks into plain code blocks', () => {
    expect(convert('<pre class="wp-block-preformatted">x = 1</pre>').markdown).toBe(
      '```\nx = 1\n```\n'
    );
  });

  it('converts tables, using the first row as the header', () => {
    expect(promoteFirstRow('<table><tr><td>A</td></tr><tr><td>1</td></tr></table>')).toBe(
      '<table><tr><th>A</th></tr><tr><td>1</td></tr></table>'
    );
    const html =
      '<figure class="wp-block-table"><table><tbody><tr><td><strong>Key</strong></td><td><strong>Value</strong></td></tr><tr><td>a</td><td>1</td></tr></tbody></table></figure>';
    expect(convert(html).markdown).toBe('| Key | Value |\n| --- | --- |\n| a | 1 |\n');
  });

  it('removes bold that wraps a whole heading', () => {
    expect(convert('<h2><strong>Setup</strong></h2>').markdown).toBe('## Setup\n');
  });

  it('removes Jetpack contact forms and counts them', () => {
    const { markdown, issues } = convert(
      '<p>Before</p><div class="wp-block-jetpack-contact-form"><a href="#">Submit a form.</a></div>'
    );
    expect(markdown).toBe('Before\n');
    expect(issues.removedForms).toBe(1);
  });
});

describe('front matter', () => {
  it('records the original URL and leaves out an unchanged update date', () => {
    const post = {
      id: 1,
      title: 'A "quoted" title',
      slug: 'first-post',
      url: 'https://programmerprodigy.code.blog/2020/01/01/first-post/',
      date: '2020-01-01T00:00:00.000Z',
      modified: '2020-01-01T00:00:00.000Z',
      excerpt: 'Short.',
      imageUrl: null,
      imageAlt: '',
      categories: ['Cloud'],
      tags: [],
      author: ''
    };
    expect(renderPost(post, 'Body\n', null)).toBe(
      [
        '---',
        'title: "A \\"quoted\\" title"',
        'description: "Short."',
        'date: "2020-01-01T00:00:00.000Z"',
        'categories: ["Cloud"]',
        'tags: []',
        'originalUrl: "https://programmerprodigy.code.blog/2020/01/01/first-post/"',
        '---',
        '',
        'Body',
        ''
      ].join('\n')
    );
  });
});
