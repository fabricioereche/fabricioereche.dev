import { Arrow, Constellation, pad } from './Atlas';
import { conceptPath, getDictionary, routes, type Locale } from '@/lib/i18n';
import { getConcepts } from '@/lib/concepts';
import { lead, linkAction, ruleList, sectionGap, wrap } from '@/lib/ui';

/** Margin system shared by every section: title in the left margin, matter on the right. */
const margin = 'grid gap-x-16 gap-y-10 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]';

function Star({ bright = false }: { bright?: boolean }) {
  return <span aria-hidden="true" className={`inline-block size-2 flex-none rounded-full ${bright ? 'bg-gold-hi' : 'bg-gold'}`} />;
}

export function HomeSections({ locale }: { locale: Locale }) {
  const D = getDictionary(locale);
  const h = D.home;
  const concepts = getConcepts(locale);
  const contact = routes.contact[locale];
  const feed = routes.concepts[locale];
  const queueStart = concepts.length + 1;

  return (
    <>
      {/* About: who, and the full log behind the chart */}
      <section id="about" className={`${wrap} ${sectionGap}`}>
        <div className={margin}>
          <h2 className="plate-title max-w-[16ch] text-star">{h.about_h}</h2>
          <div>
            <p className="max-w-[62ch] text-xl leading-[1.6] text-star">{h.about_p1}</p>
            <p className={`${lead} mt-6`}>{h.about_p2}</p>

            <div className="mt-16 grid gap-12 xl:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
              <div>
                <h3 className="chart-label mb-5 text-gold">{h.notes_t}</h3>
                <ul className="flex flex-col gap-5">
                  {h.notes.map((n) => (
                    <li key={n} className="flex items-baseline gap-4 text-[clamp(22px,2vw,28px)] leading-tight font-light">
                      <Star />
                      {n}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="chart-label mb-5 text-gold">{h.rev_t}</h3>
                <ol className={ruleList}>
                  {h.revs.map(([rev, year, desc], i) => (
                    <li key={rev} className="grid grid-cols-[28px_96px_minmax(0,1fr)] gap-x-3 py-3.5 text-[15px] max-sm:grid-cols-[28px_minmax(0,1fr)]">
                      <span className={`font-medium ${i === 0 ? 'text-gold-hi' : 'text-gold'}`}>{rev}</span>
                      <span className="tnum text-dim">{year}</span>
                      <span className="text-star max-sm:col-start-2">{desc}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services: rank carried by size alone */}
      <section id="services" className={`${wrap} ${sectionGap}`}>
        <div className={margin}>
          <div>
            <h2 className="plate-title text-star">{h.svc_h}</h2>
            <p className={`${lead} mt-5 max-w-[40ch] text-[17px]`}>{h.svc_lead}</p>
          </div>
          <ol className="border-t border-rule">
            {h.svcs.map(([name, fn, includes]) => (
              <li key={name as string} className="grid gap-x-10 gap-y-4 border-b border-rule py-10 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
                <div>
                  <h3 className="display text-[clamp(32px,3.4vw,50px)] leading-[1.04] text-star">{name as string}</h3>
                  <p className="mt-4 max-w-[46ch] text-[17px] text-dim">{fn as string}</p>
                </div>
                <ul className="flex flex-col gap-2 self-end text-[16px] md:pt-2">
                  {(includes as string[]).map((x) => (
                    <li key={x} className="flex items-baseline gap-3">
                      <span aria-hidden="true" className="size-1 flex-none translate-y-[-3px] rounded-full bg-gold" />
                      {x}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </div>
        <div className={`${margin} mt-16`}>
          <h3 className="chart-label pt-1 text-gold">{h.fmt_t}</h3>
          <ul className="grid gap-x-10 gap-y-8 md:grid-cols-3">
            {h.fmts.map(([a, b]) => (
              <li key={a}>
                <strong className="block text-[22px] font-normal [font-stretch:112%]">{a}</strong>
                <span className="mt-2 block text-[16px] text-dim">{b}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Process: four stations on one line */}
      <section className={`${wrap} ${sectionGap}`}>
        <h2 className="plate-title text-star">{h.proc_h}</h2>
        <ol className="relative mt-14 grid gap-y-12 md:grid-cols-4">
          <span aria-hidden="true" className="absolute top-[5px] right-0 left-0 h-px bg-gold-lo max-md:top-0 max-md:bottom-0 max-md:left-[5px] max-md:h-auto max-md:w-px" />
          {h.proc.map(([name, desc], i) => (
            <li key={name} className="relative min-w-0 max-md:pl-10 md:pr-8">
              <span
                aria-hidden="true"
                className={`absolute top-0 left-0 block size-[11px] rounded-full ${i === h.proc.length - 1 ? 'bg-gold-hi' : 'bg-gold'}`}
              />
              <h3 className="text-[clamp(26px,2.4vw,34px)] leading-none font-light md:mt-9">{name}</h3>
              <p className="mt-3 max-w-[30ch] text-[16px] text-dim">{desc}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Concepts: numbered chart plates */}
      <section id="concepts" className={`${wrap} ${sectionGap}`}>
        <div className={margin}>
          <div>
            <h2 className="plate-title text-star">{h.c_h}</h2>
            <p className="mt-5 text-[22px] leading-snug font-light text-gold">{h.c_h2}</p>
            <p className={`${lead} mt-5 max-w-[44ch] text-[17px]`}>{h.c_p}</p>
            <a href={feed} className="btn btn-outline mt-8">
              {h.c_open} <Arrow />
            </a>
          </div>
          <div>
            <ol className="border-t border-rule">
              {concepts.map((c) => (
                <li key={c.id} className="border-b border-rule">
                  <a
                    href={conceptPath(locale, c.slug)}
                    className="group grid items-center gap-x-10 gap-y-5 py-8 text-star no-underline hover:text-star md:grid-cols-[minmax(0,240px)_minmax(0,1fr)_auto]"
                  >
                    <div className="max-w-[300px]" aria-hidden="true">
                      <Constellation c={c} compact />
                    </div>
                    <div className="grid grid-cols-[auto_minmax(0,1fr)] items-baseline gap-x-4">
                      <span className="tnum text-[clamp(24px,2.2vw,30px)] leading-tight font-light text-gold">{pad(c.order)}</span>
                      <div>
                        <h3 className="text-[clamp(24px,2.2vw,30px)] leading-tight font-light transition-colors group-hover:text-gold-hi">{c.title}</h3>
                        <p className="mt-2 max-w-[58ch] text-[16px] text-dim">{c.hook}</p>
                        <p className="chart-label mt-3">
                          {c.category} · {c.level}
                        </p>
                      </div>
                    </div>
                    <span className="text-gold transition-transform duration-300 group-hover:translate-x-1 max-md:hidden">
                      <Arrow />
                    </span>
                  </a>
                </li>
              ))}
            </ol>
            <div className="mt-10">
              <h3 className="chart-label mb-3">{h.q_t}</h3>
              <ul className="flex flex-col">
                {h.q.map((x, i) => (
                  <li key={x} className="grid grid-cols-[40px_minmax(0,1fr)_auto] items-baseline gap-x-3 border-b border-dashed border-graticule py-3 text-[16px] text-dim">
                    <span className="tnum text-[13px] text-dim">{pad(queueStart + i)}</span>
                    <span>{x}</span>
                    <span className="chart-label text-[10.5px] text-hint">{h.q_wip}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Talks */}
      <section id="talks" className={`${wrap} ${sectionGap}`}>
        <div className={margin}>
          <h2 className="plate-title text-star">{h.talks_h}</h2>
          <div>
            <p className={`${lead} text-star`}>{h.talks_p}</p>
            <a href={contact} className={`${linkAction} mt-4`}>
              {h.talks_cta} <Arrow />
            </a>
          </div>
        </div>
      </section>

      {/* Close: the terminus of every line */}
      <section id="contact" className={`${wrap} ${sectionGap}`}>
        <div className="plate grid gap-x-16 gap-y-10 bg-sky px-6 py-14 md:px-14 md:py-20 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
          <h2 className="display max-w-[16ch] text-[clamp(40px,4.8vw,72px)] leading-[1.02] text-star">{h.end_h}</h2>
          <div className="flex flex-col justify-end gap-6">
            <a href={contact} className="btn btn-primary min-h-14 justify-between text-[14px]">
              {h.end_cta} <Arrow />
            </a>
            <p className="text-[15px] text-dim">{h.end_note}</p>
            <dl className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-6 gap-y-2 border-t border-rule pt-5 text-[15px]">
              <dt className="chart-label pt-0.5">{h.reply_t}</dt>
              <dd>{h.reply_v}</dd>
            </dl>
            <ul className="flex flex-wrap gap-x-8">
              {h.social.map(([label, url]) => (
                <li key={label}>
                  <a href={url} target="_blank" rel="noopener noreferrer" className={linkAction}>
                    {label} <Arrow dir="ne" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
