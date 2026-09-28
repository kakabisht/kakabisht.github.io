import { defineConfig } from 'astro/config';

import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://hridyesh.dev',
  output: 'static',
  integrations: [sitemap()]
});
