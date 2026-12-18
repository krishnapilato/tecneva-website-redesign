// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  // The GitHub Pages workflow sets these; locally and on the final domain the site lives at the root of www.tecneva.it.
  site: process.env.PAGES_SITE || 'https://www.tecneva.it',
  base: process.env.PAGES_BASE || '/',
  i18n: {
    locales: ['it', 'en'],
    defaultLocale: 'it',
    routing: { prefixDefaultLocale: false },
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
