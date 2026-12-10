import { Arrow } from './Atlas';
import { CareerChart, type Rev } from './CareerChart';
import { HomeSections } from './HomeSections';
import { SiteHeader } from './SiteHeader';
import { SiteFooter } from './SiteFooter';
import { SkipLink } from './SkipLink';
import { getDictionary, routes, type Locale } from '@/lib/i18n';
import { linkAction, wrap } from '@/lib/ui';

/** Faint declination arcs behind the chart, running edge to edge of the window. */
function Graticule() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute top-[64px] bottom-[96px] left-1/2 w-screen -translate-x-1/2 max-md:top-[40px] max-md:bottom-[110px]">
    <svg className="block h-full w-full" viewBox="0 0 1000 300" preserveAspectRatio="none" fill="none">
      {[40, 110, 180, 250].map((y) => (
        <path key={y} d={`M0 ${y + 26} Q500 ${y - 26} 1000 ${y + 26}`} className="stroke-graticule" strokeWidth="1" vectorEffect="non-scaling-stroke" />
      ))}
      {[125, 250, 375, 500, 625, 750, 875].map((x) => (
        <path key={x} d={`M${x} 0 Q${500 + (x - 500) * 0.92} 150 ${x} 300`} className="stroke-graticule" strokeWidth="1" vectorEffect="non-scaling-stroke" />
      ))}
    </svg>
    </div>
  );
}

export function HomePage({ locale }: { locale: Locale }) {
  const D = getDictionary(locale);
  const h = D.home;
  const tb = h.tb;
  const contact = routes.contact[locale];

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
        <section id="top" className="relative overflow-hidden">
          <div className={`${wrap} grid gap-x-16 gap-y-12 pt-12 md:pt-14 lg:grid-cols-[minmax(0,1fr)_380px] xl:grid-cols-[minmax(0,1fr)_420px]`}>
            <div className="order-1">
              <h1 className="display max-w-[17ch] text-[clamp(44px,5vw,76px)] leading-[1.0] text-star">{h.h1}</h1>
              <p className="mt-7 max-w-[60ch] text-lg leading-[1.6] text-dim">{h.intro}</p>
              <a href="#services" className={`${linkAction} mt-4 lg:hidden`}>
                {h.see} <Arrow dir="d" />
              </a>
            </div>

            {/* The working action, set on the chart as a gold-ruled plate. */}
            <form className="plate order-2 self-start bg-sky p-6 md:order-3 lg:order-2" action={contact} method="get">
              <div className="mb-5 grid grid-cols-[auto_minmax(0,1fr)] items-baseline gap-x-3 gap-y-1 border-b border-graticule pb-4">
                <span aria-hidden="true" className="mt-1 size-2 translate-y-[-1px] rounded-full bg-gold-hi" />
                <p className="text-[15px] text-star">{tb.status_v}</p>
                <span aria-hidden="true" />
                <p className="text-[15px] text-dim">{tb.resp_v}</p>
              </div>
              <label className="flex flex-col gap-3">
                <span className="text-[17px] text-gold">{tb.ask}</span>
                <input className="field" type="text" name="subject" placeholder={tb.ph} maxLength={200} />
              </label>
              <button type="submit" className="btn btn-primary mt-3 w-full justify-between">
                {tb.go} <Arrow />
              </button>
            </form>

            {/* The constellation band: on tablets it comes before the form so the first view keeps it. */}
            <div className="relative order-3 col-span-full md:order-2 lg:order-3 lg:-mt-4">
              <Graticule />
              <div className="relative">
                <div className="mb-4 flex flex-wrap items-baseline justify-between gap-x-8 gap-y-1">
                  <p className="chart-label text-gold">{h.dim}</p>
                  <p className="max-w-[62ch] text-[14px] leading-snug text-dim max-md:hidden">{h.chart_t}</p>
                </div>
                <CareerChart revs={h.revs as unknown as Rev[]} title={h.chart_t} hint={h.chart_hint} nowLabel={h.chart_now} />
              </div>
            </div>
          </div>
        </section>

        <HomeSections locale={locale} />
      </main>
      <SiteFooter left={h.foot_l} privacyHref={routes.privacy[locale]} privacyLabel={D.common.privacy} />
    </>
  );
}
