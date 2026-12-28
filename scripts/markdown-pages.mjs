import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parse } from 'node-html-parser';

const clean = (text) => text.replace(/\s+/g, ' ').trim();

/** Convierte el <main> de una página en Markdown. Lo marcado con data-skip es solo visual. */
export function toMarkdown(html) {
  const document = parse(html);
  const spanish = document.querySelector('html').getAttribute('lang').startsWith('es');
  const canonical = document.querySelector('link[rel=canonical]').getAttribute('href');
  const blocks = [];

  // Un enlace interno apunta a la versión .md de su destino.
  const href = (link) =>
    /^https?:/.test(link)
      ? link
      : link === '/' || /\/es\/$/.test(link) || link === home
        ? link + 'index.md'
        : link.replace(/\/$/, '.md');
  const home = document.querySelector('a.name').getAttribute('href').replace(/es\/$/, '');

  const inline = (node) =>
    node.childNodes
      .map((child) => {
        if (child.nodeType === 3) return child.text;
        if (child.nodeType !== 1) return '';
        return child.tagName === 'A'
          ? `[${clean(inline(child))}](${href(child.getAttribute('href'))})`
          : inline(child);
      })
      .join('');

  const walk = (node, card) => {
    for (const child of node.childNodes) {
      if (child.nodeType !== 1 || child.hasAttribute('data-skip')) continue;
      const tag = child.tagName;
      const classes = child.classList;
      const text = clean(inline(child));
      if (/^H[1-3]$/.test(tag)) {
        blocks.push(`${'#'.repeat(Number(tag[1]))} ${card ? `[${text}](${href(card)})` : text}`);
      } else if (tag === 'HEADER') {
        blocks.push(
          spanish
            ? 'Conversación de ejemplo con una empresa ficticia. Así va a funcionar:'
            : 'Example conversation with a fictional company. This is how it will work:',
        );
      } else if (tag === 'P' && child.closest('.chat')) {
        blocks.push(`> ${classes.contains('me') ? (spanish ? 'Dueño' : 'Owner') : 'ChatERP'}: ${text}`);
      } else if (tag === 'BLOCKQUOTE') {
        blocks.push(
          child
            .querySelectorAll('p')
            .map((p) => `> ${clean(inline(p))}`)
            .join('\n>\n'),
        );
      } else if (tag === 'TABLE') {
        const rows = child
          .querySelectorAll('tr')
          .map((row) => row.querySelectorAll('th, td').map((cell) => clean(inline(cell))));
        rows.splice(
          1,
          0,
          rows[0].map(() => '---'),
        );
        blocks.push(rows.map((row) => `| ${row.join(' | ')} |`).join('\n'));
      } else if (tag === 'P' && text) {
        blocks.push(text);
      } else if (tag === 'LI' && text && !child.querySelector('p, h2, h3, span')) {
        blocks.push(`- ${text}`);
      } else if (tag === 'SPAN' && text) {
        blocks.push(`*${text}*`);
      } else {
        walk(child, tag === 'A' ? child.getAttribute('href') : card);
      }
    }
  };
  walk(document.querySelector('main'));
  return `${blocks.join('\n\n')}\n\n---\n\n${spanish ? 'Fuente' : 'Source'}: ${canonical}\n`;
}

/** Integración de Astro: escribe career.md junto a career/index.html, y así con cada página. */
export default function markdownPages() {
  return {
    name: 'markdown-pages',
    hooks: {
      'astro:build:done': async ({ dir, logger }) => {
        const root = fileURLToPath(dir);
        const files = (await readdir(root, { recursive: true })).filter((f) => f.endsWith('index.html'));
        for (const file of files) {
          const folder = relative('.', join('.', file, '..'));
          const isHome = folder === '' || folder === 'es';
          const target = isHome ? join(folder, 'index.md') : `${folder}.md`;
          await writeFile(join(root, target), toMarkdown(await readFile(join(root, file), 'utf8')));
        }
        logger.info(`${files.length} páginas en Markdown`);
      },
    },
  };
}
