import type { Metadata } from 'next';
import { SITE_URL, htmlLang, type Locale } from './i18n';

type Args = {
  locale: Locale;
  ptPath: string;
  enPath: string;
  title: string;
  description: string;
  /** Path to the OG image route, relative to the site root. */
  image?: string;
};

export function buildMetadata({ locale, ptPath, enPath, title, description, image }: Args): Metadata {
  const self = locale === 'pt' ? ptPath : enPath;
  return {
    metadataBase: new URL(SITE_URL),
    title,
    description,
    alternates: {
      canonical: self,
      languages: { 'pt-BR': ptPath, en: enPath, 'x-default': ptPath },
    },
    openGraph: {
      type: 'website',
      url: self,
      siteName: 'Fabricio Reche',
      title,
      description,
      locale: htmlLang[locale].replace('-', '_'),
      images: [{ url: image ?? (locale === 'pt' ? '/og.png' : '/en/og.png'), width: 1200, height: 630, alt: title }],
    },
    twitter: { card: 'summary_large_image', title, description },
  };
}
