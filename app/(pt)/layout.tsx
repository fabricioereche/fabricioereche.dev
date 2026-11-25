import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import '../globals.css';

export const viewport: Viewport = { themeColor: '#1A1A18', colorScheme: 'dark' };
export const metadata: Metadata = { metadataBase: new URL('https://fabricioereche.dev'), icons: { icon: '/favicon.svg' } };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>
        {children}
        <AnalyticsBeacon />
      </body>
    </html>
  );
}

/** Cloudflare Web Analytics (cookieless). Set NEXT_PUBLIC_CF_BEACON_TOKEN to enable. */
function AnalyticsBeacon() {
  const token = process.env.NEXT_PUBLIC_CF_BEACON_TOKEN;
  if (!token) return null;
  return <script defer src="https://static.cloudflareinsights.com/beacon.min.js" data-cf-beacon={JSON.stringify({ token })} />;
}
