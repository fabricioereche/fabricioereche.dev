import { getConcept, getConcepts } from '@/lib/concepts';
import { sheetImage } from '@/lib/og';

export const dynamic = 'force-static';
export const dynamicParams = false;

export function generateStaticParams() {
  return getConcepts('pt').map((c) => ({ slug: c.slug }));
}

export async function GET(_req: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = getConcept('pt', slug)!;
  const total = getConcepts('pt').length;
  return sheetImage({
    kicker: c.category,
    title: c.title,
    hook: c.hook,
    sheet: `Ficha ${String(c.order).padStart(2, '0')} / ${String(total).padStart(2, '0')}`,
  });
}
