import { getDictionary } from '@/lib/i18n';
import { sheetImage } from '@/lib/og';

export const dynamic = 'force-static';

export function GET() {
  const D = getDictionary('pt');
  return sheetImage({ kicker: D.home.tb.project_v, title: 'Fabricio Reche', hook: D.meta.homeDesc, sheet: D.home.dim });
}
