import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import markdownPages from './scripts/markdown-pages.mjs';

// SITE y BASE dicen dónde se publica: los pone scripts/publicar.sh.
export default defineConfig({
  site: process.env.SITE || 'http://localhost:4321',
  base: process.env.BASE || '/',
  trailingSlash: 'always',
  integrations: [
    sitemap({ i18n: { defaultLocale: 'en', locales: { en: 'en', es: 'es-AR' } } }),
    markdownPages(),
  ],
});
