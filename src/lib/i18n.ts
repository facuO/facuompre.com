export type Lang = 'en' | 'es';
/** Un texto en los dos idiomas: [inglés, español]. */
export type Pair = readonly [en: string, es: string];

export const PAGES = {
  home: '',
  career: 'career/',
  projects: 'projects/',
  chaterp: 'chaterp/',
  labs: 'labs/',
  journal: 'journal/',
  contact: 'contact/',
} as const;
export type PageId = keyof typeof PAGES;

const root = import.meta.env.BASE_URL.replace(/\/?$/, '/');

/** Dirección de un archivo o ruta del sitio, con el prefijo de publicación. */
export const asset = (path: string) => root + path;

/** El inglés vive en la raíz y el español en /es/. */
export const pageUrl = (page: PageId, lang: Lang) => asset((lang === 'es' ? 'es/' : '') + PAGES[page]);

/** Versión en texto de una página: /career.md, /es/career.md, /index.md. */
export const markdownUrl = (page: PageId, lang: Lang) =>
  asset((lang === 'es' ? 'es/' : '') + (PAGES[page].slice(0, -1) || 'index') + '.md');

export const helpers = (lang: Lang) => ({
  t: (en: string, es: string) => (lang === 'es' ? es : en),
  u: (page: PageId) => pageUrl(page, lang),
});
