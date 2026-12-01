import { Balloon, Dimension } from './Drafting';
import { Sheet, Ticks, pad } from './Sheet';
import { conceptPath, getDictionary, routes, type Locale } from '@/lib/i18n';
import { getConcepts, type Concept } from '@/lib/concepts';
import { h3, lead, linkAction, ruleList, tbValue, viewTitle, wrap } from '@/lib/ui';

const TOTAL = 7;
const partsGrid = 'grid gap-x-8 gap-y-4 md:grid-cols-[72px_minmax(0,1.1fr)_minmax(0,1fr)_minmax(0,1fr)]';

function ThumbArt({ c }: { c: Concept }) {
  if (c.comparison) {
    const [, a, b] = c.comparison.head;
    return (
      <table aria-hidden="true" className="w-full border-collapse font-semi text-sm">
        <thead>
          <tr className="text-left text-gold">
            <th className="px-2.5 py-1.5" />
            <th className="px-2.5 py-1.5 font-semibold">{a}</th>
            <th className="px-2.5 py-1.5 font-semibold">{b}</th>
          </tr>
        </thead>
        <tbody>
          {c.comparison.rows.slice(0, 3).map((r) => (
            <tr key={r[0]} className="border-t border-line">
              <th className="px-2.5 py-1.5 text-left font-medium text-muted">{r[0]}</th>
              <td className="px-2.5 py-1.5">{r[1]}</td>
              <td className="px-2.5 py-1.5">{r[2]}</td>
            </tr>
          ))}
        </tbody>
      </table>
    );
  }
  return (
    <div aria-hidden="true" className="flex items-center justify-center gap-2">
      {c.diagram.columns.map((col, i) => (
        <div key={i} className="contents">
          {i > 0 && <span className="text-faint">→</span>}
          <div className="flex flex-col gap-1.5">
            {col.slice(0, 3).map((n) => (
              <span
                key={n.label}
                className={`border px-2 py-1 text-center font-cond text-xs font-semibold uppercase ${n.emphasis ? 'border-gold text-gold' : 'border-ink'}`}
              >
                {n.label}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export function HomeSheetsBelowFold({ locale }: { locale: Locale }) {
  const D = getDictionary(locale);
  const h = D.home;
  const tb = h.tb;
  const concepts = getConcepts(locale);
  const featured = concepts.slice(0, 2);
  const others = concepts.slice(2);
  const contact = routes.contact[locale];
  const feed = routes.concepts[locale];

  return (
    <>
      <Sheet id="about" number={2} total={TOTAL} sheetLabel={tb.sheet}>
        <div className="grid items-start gap-10 md:grid-cols-2 md:gap-[72px]">
          <div>
            <h2 className="mb-7 font-cond text-[clamp(38px,3.8vw,54px)] leading-[1.02] font-semibold text-balance">{h.about_h}</h2>
            <p className={lead}>{h.about_p1}</p>
            <p className={`${lead} mt-[18px] mb-11`}>{h.about_p2}</p>
            <h3 className={h3}>{h.notes_t}</h3>
            <ol className={`${ruleList} max-w-[460px]`}>
              {h.notes.map((n, i) => (
                <li key={n} className="grid grid-cols-[28px_minmax(0,1fr)] py-2.5">
                  <span className="tnum font-cond text-lg font-semibold text-gold">{i + 1}.</span>
                  <span>{n}</span>
                </li>
              ))}
            </ol>
          </div>
          <div>
            <h3 className={h3}>{h.rev_t}</h3>
            <div className="overflow-x-auto border border-line-2 pb-2">
              <table className="w-full border-collapse text-left text-base">
                <thead>
                  <tr>
                    {h.rev_h.map((c) => (
                      <th key={c} scope="col" className="label px-3.5 py-3">
                        {c}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {h.revs.map(([rev, year, desc], i) => (
                    <tr key={rev} className="border-t border-line align-top">
                      <td className={`px-3.5 py-3 font-cond text-lg font-semibold ${i === 0 ? 'text-gold' : 'text-muted'}`}>{rev}</td>
                      <td className="tnum px-3.5 py-3 whitespace-nowrap text-muted">{year}</td>
                      <td className="px-3.5 py-3">{desc}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </Sheet>

      <Sheet id="services" number={3} total={TOTAL} sheetLabel={tb.sheet}>
        <h2 className={`${viewTitle} mb-5`}>{h.svc_h}</h2>
        <p className={`${lead} mb-10 text-[19px]`}>{h.svc_lead}</p>
        <div className={`${partsGrid} label border-b border-gold pb-2.5 max-md:hidden`} aria-hidden="true">
          {h.svc_cols.map((c) => (
            <span key={c}>{c}</span>
          ))}
        </div>
        <div className="divide-y divide-line-2">
          {h.svcs.map(([name, fn, includes], i) => (
            <div className={`${partsGrid} items-start py-7`} key={name as string}>
              <div className="pt-1">
                <Balloon n={i + 1} size={40} />
              </div>
              <h3 className="font-cond text-[clamp(30px,3vw,40px)] leading-none font-semibold">{name as string}</h3>
              <p className="text-[17px] leading-relaxed text-muted">{fn as string}</p>
              <ul className="font-semi text-base font-medium">
                {(includes as string[]).map((x) => (
                  <li key={x} className="py-0.5">
                    {x}
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div className={`${partsGrid} items-start py-7`}>
            <div aria-hidden="true" className="max-md:hidden" />
            <h3 className="font-cond text-[28px] leading-none font-semibold">{h.fmt_t}</h3>
            <ul className="grid gap-x-8 gap-y-2 md:col-span-2 md:grid-cols-3">
              {h.fmts.map(([a, b]) => (
                <li key={a}>
                  <strong className="block font-cond text-[22px] font-semibold">{a}</strong>
                  <span className="block text-base text-muted">{b}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Sheet>

      <Sheet number={4} total={TOTAL} sheetLabel={tb.sheet}>
        <h2 className={viewTitle}>{h.proc_h}</h2>
        <ol className="grid gap-y-10 md:grid-cols-4">
          {h.proc.map(([name, desc], i) => (
            <li key={name} className="min-w-0">
              <Dimension startTick={i === 0} tall />
              <h3 className="mt-3.5 mb-1.5 font-cond text-[30px] leading-none font-semibold tracking-[0.02em] uppercase">{name}</h3>
              <p className="max-w-[32ch] pr-4 text-base leading-relaxed text-muted">{desc}</p>
            </li>
          ))}
        </ol>
      </Sheet>

      <Sheet id="concepts" number={5} total={TOTAL} sheetLabel={tb.sheet}>
        <h2 className={viewTitle}>{h.c_h}</h2>
        <div className="grid items-start gap-10 xl:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] xl:gap-14">
          <div>
            <p className="mb-4 font-cond text-[clamp(30px,3vw,42px)] leading-tight font-semibold">{h.c_h2}</p>
            <p className={`${lead} mb-7 max-w-[52ch]`}>{h.c_p}</p>
            <a href={feed} className="btn btn-outline">
              {h.c_open} <span aria-hidden="true">→</span>
            </a>
            <div className="mt-12">
              <h3 className={h3}>{h.q_t}</h3>
              <ol className={ruleList}>
                {others.map((c) => (
                  <li key={c.id}>
                    <a href={conceptPath(locale, c.slug)} className="grid grid-cols-[44px_minmax(0,1fr)_auto] items-center gap-x-3 py-3 text-base no-underline">
                      <span className="tnum font-cond font-semibold text-gold">{pad(c.order)}</span>
                      <span>{c.title}</span>
                      <span aria-hidden="true" className="text-gold">
                        →
                      </span>
                    </a>
                  </li>
                ))}
                {h.q.map((x, i) => (
                  <li key={x} className="grid grid-cols-[44px_minmax(0,1fr)_auto] items-center gap-x-3 py-3 text-base text-muted">
                    <span className="tnum font-cond font-semibold text-faint">{pad(concepts.length + i + 1)}</span>
                    <span>{x}</span>
                    <span className="label">{h.q_wip}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-1 2xl:grid-cols-2">
            {featured.map((c) => (
              <a key={c.id} href={conceptPath(locale, c.slug)} className="group grid border border-line-2 bg-bg text-ink no-underline transition-colors hover:border-gold hover:text-ink">
                <div className="border-b border-line-2 px-7 pt-7 pb-5">
                  <ThumbArt c={c} />
                </div>
                <div className="grid grid-cols-[64px_minmax(0,1fr)]">
                  <div className="border-r border-line-2 p-3.5">
                    <p className="label">{tb.card}</p>
                    <p className="tnum font-cond text-[26px] font-semibold text-gold">{pad(c.order)}</p>
                  </div>
                  <div className="px-[18px] py-3.5">
                    <h3 className="mb-2 font-cond text-[28px] leading-[1.05] font-semibold">{c.title}</h3>
                    <p className="mb-2.5 text-[15px] text-muted">{c.hook}</p>
                    <p className="label">
                      {c.category} · {c.level}
                    </p>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </Sheet>

      <Sheet id="talks" number={6} total={TOTAL} sheetLabel={tb.sheet}>
        <div className="grid items-end gap-x-14 gap-y-6 md:grid-cols-2">
          <h2 className={`${viewTitle} mb-0 text-[clamp(40px,4.4vw,64px)]`}>{h.talks_h}</h2>
          <div>
            <p className={`${lead} mb-4`}>{h.talks_p}</p>
            <a href={contact} className={linkAction}>
              {h.talks_cta} <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </Sheet>

      <section id="contact" className={`${wrap} pt-8`}>
        <div className="relative grid border-[1.5px] border-gold bg-bg md:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
          <Ticks />
          <div className="flex items-end px-5 py-12 md:px-14 md:py-16">
            <h2 className="max-w-[15ch] font-cond text-[clamp(46px,6.2vw,96px)] leading-[0.92] font-semibold text-balance uppercase">{h.end_h}</h2>
          </div>
          <div className="flex flex-col divide-y divide-line-2 border-line-2 max-md:border-t md:border-l">
            <div className="flex flex-1 flex-col justify-center gap-3 px-[18px] py-7">
              <a href={contact} className="btn btn-primary min-h-[60px] justify-between text-[19px]">
                {h.end_cta} <span aria-hidden="true">→</span>
              </a>
              <p className="text-[15px] text-muted">{h.end_note}</p>
            </div>
            <div className="px-[18px] py-3.5">
              <p className="label">{h.reply_t}</p>
              <p className={tbValue}>{h.reply_v}</p>
            </div>
            <div className="flex gap-7 px-[18px] py-3.5">
              {h.social.map(([label, url]) => (
                <a key={label} href={url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center font-semi text-base font-medium">
                  {label}&nbsp;<span aria-hidden="true">↗</span>
                </a>
              ))}
            </div>
            <div className="px-[18px] py-2.5">
              <p className="label">{tb.sheet}</p>
              <p className={`${tbValue} tnum font-semibold`}>
                {pad(TOTAL)} / {pad(TOTAL)}
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}