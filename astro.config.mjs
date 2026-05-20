import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwind from '@astrojs/tailwind';

import cloudflare from "@astrojs/cloudflare";

export default defineConfig({
  site: 'https://astro-programmatic-directory.pages.dev',
  trailingSlash: 'never',
  output: 'static',

  build: {
    format: 'directory',
    inlineStylesheets: 'auto',
  },

  prefetch: {
    prefetchAll: true,
    defaultStrategy: 'viewport',
  },

  integrations: [
    sitemap({
      changefreq: 'monthly',
      priority: 0.7,
    }),
    tailwind({ applyBaseStyles: false }),
  ],

  vite: {
    build: {
      cssMinify: 'lightningcss',
    },
  },

  adapter: cloudflare()
});