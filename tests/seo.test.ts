import { describe, expect, it } from 'vitest';
import { getConcepts } from '../lib/concepts';
import { conceptPath, locales, SITE_URL } from '../lib/i18n';
import { conceptGraph } from '../lib/json-ld';
import { buildMetadata } from '../lib/seo';

describe('concept SEO', () => {
  it('builds a TechArticle and breadcrumb for every concept', () => {
    for (const l of locales) {
      for (const c of getConcepts(l)) {
        const [article, crumbs] = conceptGraph(l, c)['@graph'] as Record<string, unknown>[];
        expect(article['@type']).toBe('TechArticle');
        expect(article.url).toBe(`${SITE_URL}${conceptPath(l, c.slug)}`);
        expect(article.headline).toBe(c.title);
        if (c.publishedAt) expect(article.datePublished).toBe(c.publishedAt);
        expect(crumbs['@type']).toBe('BreadcrumbList');
        expect((crumbs.itemListElement as unknown[]).length).toBe(3);
      }
    }
  });

  it('marks article pages as og:type article and the rest as website', () => {
    const base = { locale: 'en' as const, ptPath: '/a/', enPath: '/en/a/', title: 't', description: 'd' };
    expect(buildMetadata(base).openGraph).toMatchObject({ type: 'website' });
    expect(buildMetadata({ ...base, article: { publishedTime: '2026-11-25', tags: ['x'] } }).openGraph).toMatchObject({
      type: 'article',
      publishedTime: '2026-11-25',
      tags: ['x'],
    });
  });
});
