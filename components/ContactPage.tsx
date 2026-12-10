import { Arrow } from './Atlas';
import { ContactForm } from './ContactForm';
import { SiteHeader } from './SiteHeader';
import { SiteFooter } from './SiteFooter';
import { SkipLink } from './SkipLink';
import { getDictionary, routes, type Locale } from '@/lib/i18n';
import { lead, linkAction, wrap } from '@/lib/ui';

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
      <main id="content" className={`${wrap} pt-14 md:pt-20`}>
        <div className="grid items-start gap-x-20 gap-y-14 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
          <div>
            <h1 className="display max-w-[14ch] text-[clamp(42px,5vw,76px)] leading-[1.0]">{c.h1}</h1>
            <p className={`${lead} mt-8 max-w-[48ch]`}>{c.p}</p>

            <h2 className="chart-label mt-14 mb-6 text-gold">{c.next_t}</h2>
            {/* Three stations to the first conversation. */}
            <ol className="relative flex max-w-[420px] flex-col gap-7 pl-9">
              <span aria-hidden="true" className="absolute top-2 bottom-2 left-[5px] w-px bg-gold-lo" />
              {c.next.map((t, i) => (
                <li key={t} className="relative text-[17px]">
                  <span
                    aria-hidden="true"
                    className={`absolute top-[7px] -left-9 block size-[11px] rounded-full ${i === c.next.length - 1 ? 'bg-gold-hi' : 'bg-gold'}`}
                  />
                  {t}
                </li>
              ))}
            </ol>

            <ul className="mt-12 flex flex-wrap gap-x-8 border-t border-rule pt-6">
              {D.home.social.map(([label, url]) => (
                <li key={label}>
                  <a href={url} target="_blank" rel="noopener noreferrer" className={linkAction}>
                    {label} <Arrow dir="ne" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="plate bg-sky">
            <ContactForm locale={locale} c={c} f={D.form} homeHref={home} privacyHref={routes.privacy[locale]} />
          </div>
        </div>
      </main>
      <SiteFooter left={D.home.foot_l} privacyHref={routes.privacy[locale]} privacyLabel={D.common.privacy} />
    </>
  );
}
