// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://alexjschulz.com',
  // Served at the root of alexjschulz.com (custom domain on GitHub Pages since 2026-11-30).
  base: '/',
  // Addresses of project pages that are no longer published. They forward to the Work page.
  redirects: {
    '/work/pacific-county-timber': '/work',
    '/work/court-finder': '/work',
    '/work/early-maps': '/work',
    '/work/hodego': '/work',
    '/work/north-kai-franchise-index': '/work',
    '/work/options-pages': '/work',
    '/work/private-jet-tracker': '/work',
    '/work/rail-served-national': '/work',
    '/work/satellite-commodities': '/work',
    '/work/tennis-patterns': '/work',
    '/work/wealth-atlas': '/work',
  },
  vite: {
    plugins: [tailwindcss()],
  },
  integrations: [sitemap()],
});
