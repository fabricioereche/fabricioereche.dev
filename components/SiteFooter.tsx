import { Mark } from './Atlas';
import { wrap } from '@/lib/ui';

export function SiteFooter({ left, privacyHref, privacyLabel }: { left: string; privacyHref: string; privacyLabel: string }) {
  return (
    <footer className="mt-32 border-t border-graticule">
      <div className={`${wrap} flex flex-wrap items-center justify-between gap-x-8 gap-y-4 pt-8 pb-10`}>
        <p className="chart-label flex items-center gap-3">
          <Mark size={20} />
          {left}
        </p>
        <p className="chart-label">
          <a href={privacyHref} className="text-dim no-underline hover:text-gold-hi">
            {privacyLabel}
          </a>
          <span aria-hidden="true" className="px-3 text-rule">/</span>
          fabricioereche.dev
        </p>
      </div>
    </footer>
  );
}
