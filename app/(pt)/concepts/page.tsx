import { ConceptPage } from '@/components/ConceptPage';
import { getConcepts } from '@/lib/concepts';
import { getDictionary, routes } from '@/lib/i18n';
import { buildMetadata } from '@/lib/seo';

const D = getDictionary('pt');
export const metadata = buildMetadata({ locale: 'pt', ptPath: routes.concepts.pt, enPath: routes.concepts.en, title: `${D.meta.conceptsTitle} — Fabricio Reche`, description: D.meta.conceptsDesc });

/** The index opens on the first concept; each concept also has its own URL. */
export default function Page() {
  return <ConceptPage locale="pt" slug={getConcepts('pt')[0].slug} variant="index" />;
}
