import { ContactForm } from './ContactForm';
import { SiteHeader } from './SiteHeader';
import { SiteFooter } from './SiteFooter';
import { SkipLink } from './SkipLink';
import { getDictionary, routes, type Locale } from '@/lib/i18n';
import { h3, lead, pageTitle, ruleList, wrap } from '@/lib/ui';

export function ContactPage({ locale }: { locale: Locale }) {
  const D = getDictionary(locale);
  const c = D.contact;
  const home = routes.home[locale];
  return (
    <>
      <SkipLink label={D.common.skip} />
      <SiteHeader
        locale={locale}
        homeHref={home}
        ptHref={routes.contact.pt}
        enHref={routes.contact.en}
        contactHref={routes.contact[locale]}
        labels={{ mainNav: D.common.mainNav, langGroup: D.common.langGroup, openMenu: D.home.open_menu, cta: D.home.cta, backHome: D.common.backHome }}
      />
      <main id="content" className={`${wrap} pt-12 md:pt-20`}>
        <div className="grid items-start gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-[72px]">
          <div>
            <h1 className={pageTitle}>{c.h1}</h1>
            <p className={`${lead} mb-10 max-w-[48ch]`}>{c.p}</p>
            <h2 className={h3}>{c.next_t}</h2>
            <ol className={`${ruleList} max-w-[420px]`}>
              {c.next.map((t, i) => (
                <li key={t} className="grid grid-cols-[28px_minmax(0,1fr)] py-2.5">
                  <span className="tnum font-cond text-lg font-semibold text-gold">{i + 1}.</span>
                  <span>{t}</span>
                </li>
              ))}
            </ol>
            <div className="mt-8 flex gap-7">
              {D.home.social.map(([label, url]) => (
                <a key={label} href={url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center font-semi text-base font-medium">
                  {label}&nbsp;<span aria-hidden="true">↗</span>
                </a>
              ))}
            </div>
          </div>
          <div className="border border-line-2 bg-bg">
            <ContactForm locale={locale} c={c} f={D.form} homeHref={home} privacyHref={routes.privacy[locale]} />
          </div>
        </div>
      </main>
      <SiteFooter left={D.home.foot_l} privacyHref={routes.privacy[locale]} privacyLabel={D.common.privacy} />
    </>
  );
}
