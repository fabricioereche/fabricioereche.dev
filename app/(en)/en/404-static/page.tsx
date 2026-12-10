import type { Metadata } from 'next';
import { NotFound } from '@/components/NotFound';
import { routes } from '@/lib/i18n';

export const metadata: Metadata = { title: '404 — fabricioereche.dev', robots: { index: false } };

/** Build artifact: postbuild copies this HTML to `out/en/404.html` for Workers Static Assets. */
export default function En404Page() {
  return (
    <NotFound
      title="Page not found"
      body="This page doesn’t exist or has moved."
      primary={{ href: routes.home.en, label: 'Back to home' }}
      secondary={{ href: routes.home.pt, label: 'Voltar ao início', lang: 'pt-BR' }}
    />
  );
}
