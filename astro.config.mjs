import { defineConfig } from 'astro/config';

import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://hridyesh.dev',
  output: 'static',
  integrations: [sitemap()],
  markdown: {
    // Code in the /docsbot docs follows the site's light and dark themes (see src/styles/docs.css).
    shikiConfig: {
      themes: { light: 'github-light', dark: 'github-dark' }
    }
  }
});
