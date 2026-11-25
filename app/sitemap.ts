import type { MetadataRoute } from 'next';
import { getConcepts } from '@/lib/concepts';
import { SITE_URL, conceptPath, routes } from '@/lib/i18n';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const pair = (pt: string, en: string) =>
    [pt, en].map((p) => ({ url: `${SITE_URL}${p}`, alternates: { languages: { 'pt-BR': `${SITE_URL}${pt}`, en: `${SITE_URL}${en}` } } }));
  const ptConcepts = getConcepts('pt');
  const enConcepts = getConcepts('en');
  return [
    ...pair(routes.home.pt, routes.home.en),
    ...pair(routes.contact.pt, routes.contact.en),
    ...pair(routes.concepts.pt, routes.concepts.en),
    ...ptConcepts.flatMap((c) => {
      const en = enConcepts.find((e) => e.id === c.id);
      return en ? pair(conceptPath('pt', c.slug), conceptPath('en', en.slug)) : [];
    }),
    ...pair(routes.privacy.pt, routes.privacy.en),
  ];
}
