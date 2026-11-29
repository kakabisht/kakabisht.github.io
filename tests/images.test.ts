import { describe, expect, it } from 'vitest';
import {
  COLUMN_WIDTH,
  imageAttributes,
  loadImageSizes,
  phoneCopy,
  SIZES,
  type ImageSizes
} from '../src/lib/image-attributes';

const sizes: ImageSizes = {
  '/blogs/post/wide.webp': [1480, 833, 1],
  '/blogs/post/wide-no-copy.webp': [1480, 833, 0],
  '/blogs/post/narrow.webp': [600, 400, 0],
  '/blogs/post/diagram.png': [1200, 800, 0]
};

describe('image attributes', () => {
  it('loads the first image straight away and the rest lazily', () => {
    expect(imageAttributes('/blogs/post/narrow.webp', 0, sizes).loading).toBeUndefined();
    expect(imageAttributes('/blogs/post/narrow.webp', 1, sizes).loading).toBe('lazy');
    expect(imageAttributes('/blogs/post/narrow.webp', 5, sizes).decoding).toBe('async');
  });

  it('adds width and height from the sizes file', () => {
    expect(imageAttributes('/blogs/post/narrow.webp', 1, sizes)).toEqual({
      decoding: 'async',
      loading: 'lazy',
      width: 600,
      height: 400
    });
  });

  it('offers the 740px copy to phones when there is one', () => {
    expect(imageAttributes('/blogs/post/wide.webp', 1, sizes)).toMatchObject({
      srcset: `/blogs/post/wide-${COLUMN_WIDTH}.webp ${COLUMN_WIDTH}w, /blogs/post/wide.webp 1480w`,
      sizes: SIZES
    });
  });

  it('adds no srcset without a copy, for narrow images, or for non-WebP files', () => {
    for (const src of [
      '/blogs/post/wide-no-copy.webp',
      '/blogs/post/narrow.webp',
      '/blogs/post/diagram.png'
    ]) {
      expect(imageAttributes(src, 1, sizes).srcset).toBeUndefined();
    }
  });

  it('only lazy-loads images it has no size for, such as remote ones', () => {
    expect(imageAttributes('https://example.com/a.png', 2, sizes)).toEqual({
      decoding: 'async',
      loading: 'lazy'
    });
  });

  it('names the phone copy after the image', () => {
    expect(phoneCopy('/blogs/post/wide.webp')).toBe('/blogs/post/wide-740.webp');
  });
});

describe('the sizes file', () => {
  it('has a size for every blog image referenced in a post', async () => {
    const { readdir, readFile } = await import('node:fs/promises');
    const known = loadImageSizes();
    const dir = new URL('../src/content/blog/', import.meta.url);
    const missing: string[] = [];
    for (const file of await readdir(dir)) {
      const text = await readFile(new URL(file, dir), 'utf8');
      for (const [, src] of text.matchAll(/!\[[^\]]*\]\((\/blogs\/[^)\s]+)\)/g)) {
        if (!known[src] && !src.endsWith('.svg')) missing.push(`${file}: ${src}`);
      }
    }
    expect(missing, 'run npm run optimize:images after adding images').toEqual([]);
  });
});
