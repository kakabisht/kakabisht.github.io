import { defineConfig } from 'astro/config';
import { satteri } from '@astrojs/markdown-satteri';

import sitemap from '@astrojs/sitemap';
import { imageAttributesPlugin } from './src/lib/image-attributes.ts';

export default defineConfig({
  site: 'https://hridyesh.dev',
  output: 'static',
  integrations: [sitemap()],
  markdown: {
    processor: satteri({
      // Code in Markdown follows the site's light and dark themes (see src/styles/prose.css).
      shikiConfig: {
        themes: { light: 'github-light', dark: 'github-dark' }
      },
      // Width, height, lazy loading and phone-sized copies for images in Markdown.
      hastPlugins: [imageAttributesPlugin()]
    })
  }
});
