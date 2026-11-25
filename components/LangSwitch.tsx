import type { Locale } from '@/lib/i18n';

const item =
  'inline-flex min-h-11 min-w-11 items-center justify-center px-2.5 font-semi text-[13px] font-semibold tracking-[0.08em] no-underline aria-[current=page]:bg-gold aria-[current=page]:text-bg';

export function LangSwitch({ locale, ptHref, enHref, label }: { locale: Locale; ptHref: string; enHref: string; label: string }) {
  return (
    <div role="group" aria-label={label} className="inline-flex border border-line-2">
      <a href={ptHref} lang="pt-BR" hrefLang="pt-BR" className={item} aria-current={locale === 'pt' ? 'page' : undefined}>
        PT
      </a>
      <a href={enHref} lang="en" hrefLang="en" className={item} aria-current={locale === 'en' ? 'page' : undefined}>
        EN
      </a>
    </div>
  );
}
