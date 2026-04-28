// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://glossary.rebuildrelief.com.au',
  integrations: [sitemap()],
  vite: {
    plugins: [tailwindcss()],
  },
});