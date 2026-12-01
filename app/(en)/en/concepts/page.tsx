import { ConceptPage } from '@/components/ConceptPage';
import { getConcepts } from '@/lib/concepts';
import { getDictionary, routes } from '@/lib/i18n';
import { buildMetadata } from '@/lib/seo';

const D = getDictionary('en');
export const metadata = buildMetadata({ locale: 'en', ptPath: routes.concepts.pt, enPath: routes.concepts.en, title: `${D.meta.conceptsTitle} — Fabricio Reche`, description: D.meta.conceptsDesc });

/** The index opens on the first concept; each concept also has its own URL. */
export default function Page() {
  return <ConceptPage locale="en" slug={getConcepts('en')[0].slug} variant="index" />;
}
