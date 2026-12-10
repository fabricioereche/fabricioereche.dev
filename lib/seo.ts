import type { Metadata } from 'next';
import { SITE_URL, htmlLang, routes, type Locale } from './i18n';

type Args = {
  locale: Locale;
  ptPath: string;
  enPath: string;
  title: string;
  description: string;
  /** Path to the OG image route, relative to the site root. */
  image?: string;
  /** Marks the page as an article (og:type article, with its date, author and tags). */
  article?: { publishedTime?: string | null; tags?: string[] };
};

export function buildMetadata({ locale, ptPath, enPath, title, description, image, article }: Args): Metadata {
  const self = locale === 'pt' ? ptPath : enPath;
  const base = {
    url: self,
    siteName: 'Fabricio Reche',
    title,
    description,
    locale: htmlLang[locale].replace('-', '_'),
    images: [{ url: image ?? (locale === 'pt' ? '/og.png' : '/en/og.png'), width: 1200, height: 630, alt: title }],
  };
  return {
    metadataBase: new URL(SITE_URL),
    title,
    description,
    alternates: {
      canonical: self,
      languages: { 'pt-BR': ptPath, en: enPath, 'x-default': ptPath },
    },
    openGraph: article
      ? {
          ...base,
          type: 'article',
          ...(article.publishedTime ? { publishedTime: article.publishedTime } : {}),
          authors: [`${SITE_URL}${routes.home[locale]}`],
          tags: article.tags,
        }
      : { ...base, type: 'website' },
    twitter: { card: 'summary_large_image', title, description },
  };
}
