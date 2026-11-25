import { wrap } from '@/lib/ui';

export function SiteFooter({ left, privacyHref, privacyLabel }: { left: string; privacyHref: string; privacyLabel: string }) {
  return (
    <footer className="mt-24 border-t border-line">
      <div className={`${wrap} label flex flex-wrap justify-between gap-3 pt-6 pb-8`}>
        <span>{left}</span>
        <span>
          <a href={privacyHref} className="text-faint">
            {privacyLabel}
          </a>{' '}
          · fabricioereche.dev
        </span>
      </div>
    </footer>
  );
}
