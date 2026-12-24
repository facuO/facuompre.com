import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import markdownPages from './scripts/markdown-pages.mjs';

// En GitHub Actions, SITE y BASE salen de la configuración de Pages: sirven igual
// para facuo.github.io/facuompre.com y para el dominio propio.
export default defineConfig({
  site: process.env.SITE || 'https://facuompre.com',
  base: process.env.BASE || '/',
  trailingSlash: 'always',
  integrations: [
    sitemap({ i18n: { defaultLocale: 'en', locales: { en: 'en', es: 'es-AR' } } }),
    markdownPages(),
  ],
});
