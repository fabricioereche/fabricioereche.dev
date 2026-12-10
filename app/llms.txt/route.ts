import { getConcepts } from '@/lib/concepts';
import { SITE_URL, conceptPath, getDictionary, routes } from '@/lib/i18n';

export const dynamic = 'force-static';

/** llms.txt (https://llmstxt.org): a plain-text map of the site for AI assistants and answer engines. */
export function GET() {
  const en = getDictionary('en');
  const pt = getDictionary('pt');
  const link = (title: string, path: string, note?: string) => `- [${title}](${SITE_URL}${path})${note ? `: ${note}` : ''}`;
  const body = [
    '# Fabricio Reche',
    '',
    `> ${en.meta.homeDesc}`,
    '',
    'Independent technology consultant and tech lead based in Joinville (SC), Brazil, working with companies in Brazil, the US and Europe. The site is bilingual: Portuguese at / and English at /en/.',
    '',
    '## Site',
    '',
    link(en.meta.homeTitle, routes.home.en, 'services, engagement formats, process and work history'),
    link(en.meta.contactTitle, routes.contact.en, en.meta.contactDesc),
    link(en.meta.conceptsTitle, routes.concepts.en, en.meta.conceptsDesc),
    link(pt.meta.homeTitle, routes.home.pt, 'versão em português'),
    '',
    '## Concepts',
    '',
    ...getConcepts('en').map((c) => link(c.title, conceptPath('en', c.slug), c.hook)),
    '',
    '## Conceitos (português)',
    '',
    ...getConcepts('pt').map((c) => link(c.title, conceptPath('pt', c.slug), c.hook)),
    '',
    '## Optional',
    '',
    link(en.meta.privacyTitle, routes.privacy.en),
    '',
  ].join('\n');
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
