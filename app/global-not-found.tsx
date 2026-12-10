import type { Metadata } from 'next';
import { NotFound } from '@/components/NotFound';
import './globals.css';

export const metadata: Metadata = { title: '404 — fabricioereche.dev', robots: { index: false } };

export default function GlobalNotFound() {
  return (
    <html lang="pt-BR">
      <body>
        <NotFound
          title="Página não encontrada"
          body="Esta página não existe ou mudou de endereço."
          alt="This page doesn’t exist or has moved."
          primary={{ href: '/', label: 'Voltar ao início' }}
          secondary={{ href: '/en/', label: 'Back to home', lang: 'en' }}
        />
      </body>
    </html>
  );
}
