import { getCollection } from 'astro:content';
import type { Lang } from './i18n';

/** Entradas del diario en un idioma, de la más nueva a la más vieja. */
export async function journalEntries(lang: Lang) {
  const entries = await getCollection('journal', ({ id }) => id.endsWith(`/${lang}`));
  return entries
    .map((entry) => ({ slug: entry.id.split('/')[0], entry, ...entry.data }))
    .sort((a, b) => b.date.getTime() - a.date.getTime());
}

export const dateLabel = (date: Date, lang: Lang) =>
  date.toLocaleDateString(lang === 'es' ? 'es-AR' : 'en-US', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });
