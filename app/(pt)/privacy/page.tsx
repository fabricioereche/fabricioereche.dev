import { PrivacyPage } from '@/components/PrivacyPage';
import { getDictionary, routes } from '@/lib/i18n';
import { buildMetadata } from '@/lib/seo';

const D = getDictionary('pt');
export const metadata = buildMetadata({ locale: 'pt', ptPath: routes.privacy.pt, enPath: routes.privacy.en, title: `${D.meta.privacyTitle} — Fabricio Reche`, description: D.meta.privacyTitle });

export default function Page() {
  return <PrivacyPage locale="pt" />;
}
