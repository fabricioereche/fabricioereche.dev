import { notFound } from 'next/navigation';
import { ConceptPage } from '@/components/ConceptPage';
import { counterpartSlug, getConcept, getConcepts } from '@/lib/concepts';
import { conceptPath, routes } from '@/lib/i18n';
import { buildMetadata } from '@/lib/seo';

export const dynamicParams = false;

export function generateStaticParams() {
  return getConcepts('en').map((c) => ({ slug: c.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const c = getConcept('en', slug);
  if (!c) return {};
  const otherSlug = counterpartSlug('en', 'pt', slug);
  const self = conceptPath('en', slug);
  const other = otherSlug ? conceptPath('pt', otherSlug) : routes.concepts.pt;
  return buildMetadata({
    locale: 'en',
    ptPath: other,
    enPath: self,
    title: `${c.title} — Fabricio Reche`,
    description: c.hook,
    image: `${self}og.png`,
  });
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  if (!getConcept('en', slug)) notFound();
  return <ConceptPage locale="en" slug={slug} />;
}
