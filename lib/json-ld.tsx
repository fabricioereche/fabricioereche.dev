import type { Concept } from '@/lib/concepts';
import type { Locale } from '@/lib/i18n';
import { SITE_URL, conceptPath, getDictionary, htmlLang, routes } from '@/lib/i18n';

const SOCIAL = [
  'https://www.linkedin.com/in/fabricioereche',
  'https://github.com/fabricioereche',
] as const;

const PERSON_ID = `${SITE_URL}/#fabricio`;
const BUSINESS_ID = `${SITE_URL}/#business`;

const url = (path: string) => `${SITE_URL}${path}`;

function homeGraph(locale: Locale) {
  const isEn = locale === 'en';
  const home = url(routes.home[locale]);
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Person',
        '@id': PERSON_ID,
        name: 'Fabricio Reche',
        jobTitle: isEn ? 'Consultant and tech lead' : 'Consultor e tech lead',
        url: home,
        image: `${SITE_URL}/og.png`,
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Joinville',
          addressRegion: 'SC',
          addressCountry: 'BR',
        },
        sameAs: [...SOCIAL],
        worksFor: { '@id': BUSINESS_ID },
      },
      {
        '@type': 'ProfessionalService',
        '@id': BUSINESS_ID,
        name: isEn
          ? 'Fabricio Reche — Technology consulting'
          : 'Fabricio Reche — Consultoria em tecnologia',
        url: home,
        areaServed: 'Worldwide',
        founder: { '@id': PERSON_ID },
        knowsLanguage: ['pt-BR', 'en'],
        serviceType: isEn
          ? ['Software development', 'Business solutions', 'AI applied to development']
          : ['Desenvolvimento de software', 'Soluções empresariais', 'IA aplicada ao desenvolvimento'],
      },
    ],
  };
}

/** TechArticle + BreadcrumbList for one concept sheet. */
export function conceptGraph(locale: Locale, c: Concept) {
  const D = getDictionary(locale);
  const page = url(conceptPath(locale, c.slug));
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'TechArticle',
        '@id': `${page}#article`,
        headline: c.title,
        description: c.hook,
        url: page,
        mainEntityOfPage: page,
        inLanguage: htmlLang[locale],
        image: `${page}og.png`,
        ...(c.publishedAt ? { datePublished: c.publishedAt, dateModified: c.publishedAt } : {}),
        author: { '@type': 'Person', '@id': PERSON_ID, name: 'Fabricio Reche', url: url(routes.home[locale]) },
        publisher: { '@id': PERSON_ID },
        articleSection: c.category,
        proficiencyLevel: c.level,
        keywords: c.tags.join(', '),
        citation: c.references.filter((r) => 'url' in r).map((r) => r.url),
        breadcrumb: { '@id': `${page}#breadcrumb` },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${page}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Fabricio Reche', item: url(routes.home[locale]) },
          { '@type': 'ListItem', position: 2, name: D.meta.conceptsTitle, item: url(routes.concepts[locale]) },
          { '@type': 'ListItem', position: 3, name: c.title, item: page },
        ],
      },
    ],
  };
}

/** Renders JSON-LD, escaping `<` so content can never close the script tag. */
function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
    />
  );
}

export function HomeJsonLd({ locale }: { locale: Locale }) {
  return <JsonLd data={homeGraph(locale)} />;
}

export function ConceptJsonLd({ locale, concept }: { locale: Locale; concept: Concept }) {
  return <JsonLd data={conceptGraph(locale, concept)} />;
}
