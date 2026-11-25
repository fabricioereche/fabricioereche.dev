import { notFound } from 'next/navigation';
import { ConceptPage } from '@/components/ConceptPage';
import { counterpartSlug, getConcept, getConcepts } from '@/lib/concepts';
import { conceptPath, routes } from '@/lib/i18n';
import { buildMetadata } from '@/lib/seo';

export const dynamicParams = false;

export function generateStaticParams() {
  return getConcepts('pt').map((c) => ({ slug: c.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const c = getConcept('pt', slug);
  if (!c) return {};
  const otherSlug = counterpartSlug('pt', 'en', slug);
  const self = conceptPath('pt', slug);
  const other = otherSlug ? conceptPath('en', otherSlug) : routes.concepts.en;
  return buildMetadata({
    locale: 'pt',
    ptPath: self,
    enPath: other,
    title: `${c.title} — Fabricio Reche`,
    description: c.hook,
    image: `${self}og.png`,
  });
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  if (!getConcept('pt', slug)) notFound();
  return <ConceptPage locale="pt" slug={slug} />;
}
