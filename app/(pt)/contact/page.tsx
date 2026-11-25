import { ContactPage } from '@/components/ContactPage';
import { getDictionary, routes } from '@/lib/i18n';
import { buildMetadata } from '@/lib/seo';

const D = getDictionary('pt');
export const metadata = buildMetadata({ locale: 'pt', ptPath: routes.contact.pt, enPath: routes.contact.en, title: `${D.meta.contactTitle} — Fabricio Reche`, description: D.meta.contactDesc });

export default function Page() {
  return <ContactPage locale="pt" />;
}
