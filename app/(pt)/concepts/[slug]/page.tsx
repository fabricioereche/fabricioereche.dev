import { notFound } from 'next/navigation';
import { ConceptPage } from '@/components/ConceptPage';
import { counterpartSlug, getConcept, getConcepts } from '@/lib/concepts';
import { conceptPath, routes } from '@/lib/i18n';
import { ConceptJsonLd } from '@/lib/json-ld';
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
    article: { publishedTime: c.publishedAt, tags: c.tags },
  });
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const c = getConcept('pt', slug);
  if (!c) notFound();
  return (
    <>
      <ConceptJsonLd locale="pt" concept={c} />
      <ConceptPage locale="pt" slug={slug} />
    </>
  );
}
