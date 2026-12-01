import type { Metadata } from 'next';
import { routes } from '@/lib/i18n';

export const metadata: Metadata = { title: '404 — fabricioereche.dev', robots: { index: false } };

/** Build artifact: postbuild copies this HTML to `out/en/404.html` for Workers Static Assets. */
export default function En404Page() {
  return (
    <main className="mx-auto flex min-h-[70vh] w-full max-w-sheet flex-col justify-center gap-5 px-4 md:px-8">
      <span className="stamp self-start">404</span>
      <h1 className="font-cond text-[clamp(46px,5.4vw,84px)] leading-[0.92] font-semibold uppercase">Sheet not found</h1>
      <p className="max-w-[62ch] text-lg text-muted">This page doesn’t exist or has moved.</p>
      <p className="flex flex-wrap gap-3">
        <a href={routes.home.en} className="btn btn-primary">
          Back to home
        </a>
        <a href={routes.home.pt} className="btn btn-ghost" lang="pt-BR">
          Voltar ao início
        </a>
      </p>
    </main>
  );
}