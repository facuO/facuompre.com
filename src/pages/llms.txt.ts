import type { APIRoute } from 'astro';
import { GITHUB, LINKEDIN, META, NAME } from '../data/site';
import { journalEntries } from '../lib/entries';
import { markdownUrl, PAGES, pageUrl, type Lang, type PageId } from '../lib/i18n';

export const GET: APIRoute = async ({ site }) => {
  const list = (lang: Lang) =>
    (Object.keys(PAGES) as PageId[])
      .map((page) => {
        const { title, description } = META[page];
        const i = lang === 'es' ? 1 : 0;
        return `- [${title[i]}](${new URL(markdownUrl(page, lang), site).href}): ${description[i]}`;
      })
      .join('\n');
  const entries = async (lang: Lang) =>
    (await journalEntries(lang))
      .map(
        (e) =>
          `- [${e.title}](${new URL(`${pageUrl('journal', lang)}${e.slug}.md`, site).href}): ${e.description}`,
      )
      .join('\n');
  return new Response(
    `# ${NAME}\n\n> ${META.home.description[0]}\n\nEvery page has a Markdown version, in English and Spanish.\n\n` +
      `## Pages in English\n\n${list('en')}\n\n## Páginas en español\n\n${list('es')}\n\n` +
      `## Journal entries\n\n${await entries('en')}\n${await entries('es')}\n\n` +
      `## Elsewhere\n\n- [LinkedIn](${LINKEDIN})\n- [GitHub](${GITHUB})\n`,
  );
};
