// Revisa el sitio ya compilado: enlaces internos, versión en texto, idiomas y restos del diseño.
import { existsSync } from 'node:fs';
import { readdir, readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { parse } from 'node-html-parser';

const base = (process.env.BASE || '/').replace(/\/?$/, '/');
const errors = [];
const exists = (url) => {
  if (!url.startsWith(base)) return false;
  const path = url.slice(base.length).split('#')[0];
  return existsSync(join('dist', path === '' || path.endsWith('/') ? path + 'index.html' : path));
};

const files = (await readdir('dist', { recursive: true })).filter((f) => /\.(html|md)$/.test(f));
const pages = files.filter((f) => f.endsWith('index.html'));
if (pages.length < 14) errors.push(`se esperaban al menos 14 páginas y hay ${pages.length}`);
for (const page of pages) {
  const other = page.startsWith('es/') ? page.slice(3) : join('es', page);
  if (!pages.includes(other)) errors.push(`${page}: falta la versión en el otro idioma`);
}

for (const file of files) {
  const text = await readFile(join('dist', file), 'utf8');
  if (/\b(Falta|Missing):|undefined|\[object/.test(text)) errors.push(`${file}: quedó un texto que no va`);
  const links = file.endsWith('.md')
    ? [...text.matchAll(/\]\(([^)]+)\)/g)].map((m) => m[1])
    : parse(text)
        .querySelectorAll('[href],[src],[poster]')
        .flatMap((el) => ['href', 'src', 'poster'].map((name) => el.getAttribute(name)).filter(Boolean));
  for (const link of links) {
    if (!/^https?:/.test(link) && !exists(link)) errors.push(`${file}: enlace roto ${link}`);
  }
  if (!pages.includes(file)) continue;
  const document = parse(text);
  if (document.querySelectorAll('h1').length !== 1) errors.push(`${file}: tiene que haber un solo h1`);
  for (const name of [
    'title',
    'meta[name=description]',
    'link[rel=canonical]',
    'link[type="text/markdown"]',
  ]) {
    if (!document.querySelector(name)) errors.push(`${file}: falta ${name}`);
  }
  const lang = document.querySelector('html').getAttribute('lang');
  if (lang.startsWith('es') !== file.startsWith('es/')) errors.push(`${file}: idioma equivocado (${lang})`);
}

for (const file of ['robots.txt', 'llms.txt', 'sitemap-index.xml', '404.html', 'og-en.png', 'og-es.png']) {
  if (!existsSync(join('dist', file))) errors.push(`falta ${file}`);
}

if (errors.length) {
  console.error(errors.join('\n'));
  process.exit(1);
}
console.log(
  `Sitio verificado: ${pages.length} páginas, ${files.length - pages.length - 1} versiones en texto.`,
);
