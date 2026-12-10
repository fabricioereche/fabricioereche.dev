import type { Locale } from '@/lib/i18n';

const item =
  'inline-flex min-h-11 min-w-11 items-center justify-center px-2 text-[12px] font-medium tracking-[0.16em] no-underline text-hint hover:text-gold-hi [font-stretch:125%] aria-[current=page]:text-gold-hi aria-[current=page]:underline aria-[current=page]:decoration-gold aria-[current=page]:underline-offset-[6px]';

export function LangSwitch({ locale, ptHref, enHref, label }: { locale: Locale; ptHref: string; enHref: string; label: string }) {
  return (
    <div role="group" aria-label={label} className="inline-flex items-center">
      <a href={ptHref} lang="pt-BR" hrefLang="pt-BR" className={item} aria-current={locale === 'pt' ? 'page' : undefined}>
        PT
      </a>
      <span aria-hidden="true" className="h-3 w-px bg-rule" />
      <a href={enHref} lang="en" hrefLang="en" className={item} aria-current={locale === 'en' ? 'page' : undefined}>
        EN
      </a>
    </div>
  );
}
