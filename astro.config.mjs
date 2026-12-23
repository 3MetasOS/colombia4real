// @ts-check
import { defineConfig } from 'astro/config';

// Canonical base. Juan owns the domain and deploys to Cloudflare Pages
// himself; if the production domain differs, change `site` here and every
// canonical / hreflang / OG / sitemap URL follows.
export default defineConfig({
  site: 'https://colombia4real.com',
  output: 'static',
  trailingSlash: 'always',
  build: { format: 'directory', inlineStylesheets: 'always' },
  compressHTML: true,
});
