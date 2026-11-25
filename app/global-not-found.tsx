import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = { title: '404 — fabricioereche.dev', robots: { index: false } };

export default function GlobalNotFound() {
  return (
    <html lang="pt-BR">
      <body>
        <main className="mx-auto flex min-h-[70vh] w-full max-w-sheet flex-col justify-center gap-5 px-4 md:px-8">
          <span className="stamp self-start">404</span>
          <h1 className="font-cond text-[clamp(46px,5.4vw,84px)] leading-[0.92] font-semibold uppercase">Prancha não encontrada</h1>
          <p className="max-w-[62ch] text-lg text-muted">
            Esta página não existe ou mudou de endereço. <span lang="en">This page doesn’t exist or has moved.</span>
          </p>
          {/* Plain links: the 404 lives outside the layouts, and switching root layouts reloads the page. */}
          <p className="flex flex-wrap gap-3">
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
            <a href="/" className="btn btn-primary">Voltar ao início</a>
            <a href="/en/" className="btn btn-ghost" lang="en">Back to home</a>
          </p>
        </main>
      </body>
    </html>
  );
}
