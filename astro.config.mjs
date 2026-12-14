import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

const SITE_URL = process.env.SITE_URL || 'https://yallacalc.com';

export default defineConfig({
  site: SITE_URL,
  output: 'static',
  trailingSlash: 'never',
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/admin') && !page.includes('/stats') && !page.includes('/404'),
      changefreq: 'daily',
      priority: 0.75,
      lastmod: new Date(),
    }),
  ],
  build: {
    format: 'file',
    inlineStylesheets: 'auto',
  },
});
