import { HomePage } from '@/components/HomePage';
import { HomeJsonLd } from '@/lib/json-ld';
import { getDictionary, routes } from '@/lib/i18n';
import { buildMetadata } from '@/lib/seo';

const D = getDictionary('en');
export const metadata = buildMetadata({ locale: 'en', ptPath: routes.home.pt, enPath: routes.home.en, title: D.meta.homeTitle, description: D.meta.homeDesc });

export default function Page() {
  return (
    <>
      <HomeJsonLd locale="en" />
      <HomePage locale="en" />
    </>
  );
}
