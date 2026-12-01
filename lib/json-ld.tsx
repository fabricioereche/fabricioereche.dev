import type { Locale } from '@/lib/i18n';
import { SITE_URL } from '@/lib/i18n';

const SOCIAL = [
  'https://www.linkedin.com/in/fabricioereche',
  'https://github.com/fabricioereche',
] as const;

function graph(locale: Locale) {
  const isEn = locale === 'en';
  const home = isEn ? `${SITE_URL}/en/` : `${SITE_URL}/`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Person',
        '@id': `${SITE_URL}/#fabricio`,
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
        worksFor: { '@id': `${SITE_URL}/#business` },
      },
      {
        '@type': 'ProfessionalService',
        '@id': `${SITE_URL}/#business`,
        name: isEn
          ? 'Fabricio Reche — Technology consulting'
          : 'Fabricio Reche — Consultoria em tecnologia',
        url: home,
        areaServed: 'Worldwide',
        founder: { '@id': `${SITE_URL}/#fabricio` },
        knowsLanguage: ['pt-BR', 'en'],
        serviceType: isEn
          ? ['Software development', 'Business solutions', 'AI applied to development']
          : ['Desenvolvimento de software', 'Soluções empresariais', 'IA aplicada ao desenvolvimento'],
      },
    ],
  };
}

export function HomeJsonLd({ locale }: { locale: Locale }) {
  const jsonLd = graph(locale);
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}