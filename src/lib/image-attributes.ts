// Sätteri (Markdown) plugin for Markdown images served from public/ (blog posts and docs).
// For each <img src="/...">, it adds:
//   - width and height, so the page does not jump as images load
//   - loading="lazy" (except each page's first image, which may be the largest thing
//     on screen) and decoding="async"
//   - a srcset with the 740px copy, when there is one
//
// Sizes come from src/data/image-sizes.json, which scripts/optimize-images.ts writes,
// so the build never has to open the image files. An image missing from the file just
// gets lazy loading.
import { readFileSync } from 'node:fs';
import type { HastPluginDefinition } from 'satteri';

/** The width of the text column the images sit in, in CSS pixels. */
export const COLUMN_WIDTH = 740;
export const SIZES = `(max-width: ${COLUMN_WIDTH + 40}px) calc(100vw - 40px), ${COLUMN_WIDTH}px`;

/** src → [width, height, has a 740px copy (1) or not (0)] */
export type ImageSizes = Record<string, [number, number, 0 | 1]>;

const sizesFile = new URL('../data/image-sizes.json', import.meta.url);

export function loadImageSizes(): ImageSizes {
  try {
    return JSON.parse(readFileSync(sizesFile, 'utf8')) as ImageSizes;
  } catch {
    return {};
  }
}

export function phoneCopy(src: string): string {
  return src.replace(/\.webp$/i, `-${COLUMN_WIDTH}.webp`);
}

/** The attributes to add to one image. */
export function imageAttributes(src: string, index: number, sizes: ImageSizes) {
  const attrs: Record<string, string | number> = { decoding: 'async' };
  if (index > 0) attrs.loading = 'lazy';
  const size = sizes[src.split(/[?#]/)[0]];
  if (size) {
    const [width, height, phone] = size;
    attrs.width = width;
    attrs.height = height;
    if (phone && width > COLUMN_WIDTH) {
      attrs.srcset = `${phoneCopy(src)} ${COLUMN_WIDTH}w, ${src} ${width}w`;
      attrs.sizes = SIZES;
    }
  }
  return attrs;
}

/** The plugin. A factory, so the first-image count starts again for each page. */
export function imageAttributesPlugin(sizes: ImageSizes = loadImageSizes()) {
  return (): HastPluginDefinition => {
    let index = 0;
    return {
      name: 'image-attributes',
      element: {
        filter: ['img'],
        visit(node, ctx) {
          const props = node.properties ?? {};
          const src = typeof props.src === 'string' ? props.src : '';
          const attrs = imageAttributes(src, index++, sizes);
          for (const [key, value] of Object.entries(attrs)) {
            if (props[key] === undefined) ctx.setProperty(node, key, value);
          }
        }
      }
    };
  };
}
