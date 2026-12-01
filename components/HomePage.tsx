import dynamic from 'next/dynamic';
import { Balloon, Dimension } from './Drafting';
import { HeroDrawing } from './HeroDrawing';
import { Ticks, pad } from './Sheet';
import { SiteHeader } from './SiteHeader';
import { SiteFooter } from './SiteFooter';
import { SkipLink } from './SkipLink';
import { getDictionary, routes, type Locale } from '@/lib/i18n';
import { linkAction, tbValue, wrap } from '@/lib/ui';

const TOTAL = 7;

const HomeSheetsBelowFold = dynamic(() => import('./HomeSheetsBelowFold').then((m) => m.HomeSheetsBelowFold), { ssr: true });

export function HomePage({ locale }: { locale: Locale }) {
  const D = getDictionary(locale);
  const h = D.home;
  const tb = h.tb;
  const contact = routes.contact[locale];
  const cell = 'border-r border-b border-line-2 px-3.5 py-2.5';

  return (
    <>
      <SkipLink label={D.common.skip} />
      <SiteHeader
        locale={locale}
        homeHref={routes.home[locale]}
        ptHref={routes.home.pt}
        enHref={routes.home.en}
        contactHref={contact}
        links={h.nav.map(([href, label]) => ({ href, label }))}
        labels={{ mainNav: D.common.mainNav, langGroup: D.common.langGroup, openMenu: h.open_menu, cta: h.cta, backHome: D.common.backHome }}
      />
      <main id="content">
        {/* Sheet 01: opening */}
        <section id="top" className={`${wrap} pt-8`}>
          <div className="relative border border-line-2 bg-bg">
            <Ticks />
            <div className="label flex h-6 items-center border-b border-line max-md:hidden" aria-hidden="true">
              {'ABCDEF'.split('').map((z) => (
                <span key={z} className="flex-1 border-l border-line text-center first:border-l-0">
                  {z}
                </span>
              ))}
            </div>
            <div className="grid md:grid-cols-[24px_minmax(0,1fr)_24px]">
              {(['left', 'right'] as const).map((side) => (
                <div
                  key={side}
                  aria-hidden="true"
                  className={`label flex flex-col max-md:hidden ${side === 'left' ? 'border-r border-line md:order-first' : 'border-l border-line md:order-last'}`}
                >
                  {'1234'.split('').map((r) => (
                    <span key={r} className="flex flex-1 items-center justify-center border-t border-line first:border-t-0">
                      {r}
                    </span>
                  ))}
                </div>
              ))}
              <div className="mm-paper min-w-0">
                <div className="grid gap-x-14 gap-y-12 px-5 py-10 md:p-12 xl:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
                  <div>
                    <h1 className="font-cond text-[clamp(52px,6.6vw,96px)] leading-[0.92] font-semibold tracking-[-0.005em] text-balance uppercase">
                      {h.h1}
                    </h1>
                    <div className="mt-7">
                      <Dimension label={h.dim} />
                    </div>
                    <p className="mt-8 max-w-[60ch] text-[19px] leading-relaxed text-muted">{h.intro}</p>
                    <a href="#services" className={`${linkAction} mt-5`}>
                      {h.see} <span aria-hidden="true">↓</span>
                    </a>
                  </div>
                  <div className="flex flex-col justify-center">
                    <HeroDrawing d={h.drw} />
                  </div>
                </div>
              </div>
            </div>
            <div className="grid border-t border-line-2 md:grid-cols-[minmax(0,1fr)_minmax(0,640px)]">
              <ul className="flex flex-col gap-2.5 px-5 py-4" aria-label={h.parts}>
                {h.legend.map((t, i) => (
                  <li key={t} className="flex items-center gap-3 font-semi text-base font-medium">
                    <Balloon n={i + 1} size={26} />
                    {t}
                  </li>
                ))}
              </ul>
              <div className="grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)_96px] border-line-2 max-md:border-t md:border-l">
                <div className={cell}>
                  <p className="label">{tb.project}</p>
                  <p className={tbValue}>{tb.project_v}</p>
                </div>
                <div className={cell}>
                  <p className="label">{tb.resp}</p>
                  <p className={tbValue}>{tb.resp_v}</p>
                </div>
                <div className={`${cell} border-r-0`}>
                  <p className="label">{tb.sheet}</p>
                  <p className={`${tbValue} tnum`}>01 / {pad(TOTAL)}</p>
                </div>
                <div className="col-span-full border-b border-line-2 px-3.5 py-2.5">
                  <p className="label">{tb.status}</p>
                  <p className={`${tbValue} flex items-center gap-2.5`}>
                    <span aria-hidden="true" className="size-2 rounded-full bg-gold" />
                    {tb.status_v}
                  </p>
                </div>
                {/* Primary action in the title block itself: the text carries over to the form (?subject=). */}
                <form className="col-span-full flex flex-wrap items-end gap-2.5 px-3.5 pt-4 pb-[18px]" action={contact} method="get">
                  <label className="label flex flex-[1_1_260px] flex-col gap-1.5 text-gold">
                    {tb.ask}
                    <input className="field min-h-12" type="text" name="subject" placeholder={tb.ph} maxLength={200} />
                  </label>
                  <button type="submit" className="btn btn-primary">
                    {tb.go} <span aria-hidden="true">→</span>
                  </button>
                </form>
              </div>
            </div>
          </div>
        </section>

        <HomeSheetsBelowFold locale={locale} />
      </main>
      <SiteFooter left={h.foot_l} privacyHref={routes.privacy[locale]} privacyLabel={D.common.privacy} />
    </>
  );
}
