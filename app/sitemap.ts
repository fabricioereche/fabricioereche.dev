import type { MetadataRoute } from 'next';
import { getConcepts } from '@/lib/concepts';
import { SITE_URL, conceptPath, routes } from '@/lib/i18n';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const pair = (pt: string, en: string, lastModified?: string | null) =>
    [pt, en].map((p) => ({
      url: `${SITE_URL}${p}`,
      ...(lastModified ? { lastModified } : {}),
      alternates: { languages: { 'pt-BR': `${SITE_URL}${pt}`, en: `${SITE_URL}${en}` } },
    }));
  const ptConcepts = getConcepts('pt');
  const enConcepts = getConcepts('en');
  // The concepts index changes whenever a concept is published.
  const latest = [...ptConcepts, ...enConcepts].map((c) => c.publishedAt).filter((d): d is string => !!d).sort().at(-1);
  return [
    ...pair(routes.home.pt, routes.home.en),
    ...pair(routes.contact.pt, routes.contact.en),
    ...pair(routes.concepts.pt, routes.concepts.en, latest),
    ...ptConcepts.flatMap((c) => {
      const en = enConcepts.find((e) => e.id === c.id);
      return en ? pair(conceptPath('pt', c.slug), conceptPath('en', en.slug), c.publishedAt ?? en.publishedAt) : [];
    }),
    ...pair(routes.privacy.pt, routes.privacy.en),
  ];
}
