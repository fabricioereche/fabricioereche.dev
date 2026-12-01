import { ConceptIndex } from './ConceptIndex';
import { CopyLink } from './CopyLink';
import { pad } from './Sheet';
import { SiteHeader } from './SiteHeader';
import { SiteFooter } from './SiteFooter';
import { SkipLink } from './SkipLink';
import { counterpartSlug, getConcepts, slugForId, type Concept } from '@/lib/concepts';
import { SITE_URL, conceptPath, getDictionary, routes, type Locale } from '@/lib/i18n';
import { tbValue, viewTitle, wrap } from '@/lib/ui';

const typeLabel = { pt: { concept: 'conceito', comparison: 'comparação' }, en: { concept: 'concept', comparison: 'comparison' } };
const sectionLabel = 'label mb-1.5';
const tbCell = 'border-r border-b border-line-2 px-3.5 py-2.5';

function FlowDiagram({ c, caption }: { c: Concept; caption: string }) {
  return (
    <figure className="mb-10 border border-line">
      <div className="flex items-center justify-center gap-1.5 px-4 py-9 md:gap-3.5" role="img" aria-label={c.diagram.alt}>
        {c.diagram.columns.map((col, i) => (
          <div key={i} className="contents">
            {i > 0 && (
              <div className="flex flex-none flex-col items-center gap-0.5 text-center font-semi text-xs font-semibold tracking-[0.04em] text-muted" aria-hidden="true">
                <span>{c.diagram.arrows[i - 1] ?? ''}</span>
                <svg width="40" height="12" viewBox="0 0 40 12" fill="none" stroke="currentColor" strokeWidth="1.25">
                  <line x1="0" y1="6" x2="38" y2="6" />
                  <polyline points="32 1 38 6 32 11" />
                </svg>
              </div>
            )}
            <div className="flex min-w-0 flex-col gap-2.5">
              {col.map((n) => (
                <span
                  key={n.label}
                  className={`block px-1.5 py-2 text-center font-cond text-xs font-semibold tracking-[0.03em] uppercase md:px-3.5 md:py-2.5 md:text-base ${n.emphasis ? 'border-[1.5px] border-gold text-gold' : 'border border-ink'}`}
                >
                  {n.label}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
      <figcaption className="label border-t border-line px-3.5 py-2">{caption} A</figcaption>
    </figure>
  );
}

export function ConceptPage({ locale, slug, variant = 'sheet' }: { locale: Locale; slug: string; variant?: 'index' | 'sheet' }) {
  const D = getDictionary(locale);
  const u = D.concepts;
  const all = getConcepts(locale);
  const idx = Math.max(0, all.findIndex((c) => c.slug === slug));
  const c = all[idx];
  const prev = all[(idx - 1 + all.length) % all.length];
  const next = all[(idx + 1) % all.length];
  const other: Locale = locale === 'pt' ? 'en' : 'pt';
  const otherSlug = counterpartSlug(locale, other, c.slug);
  const here = conceptPath(locale, c.slug);
  const there = otherSlug ? conceptPath(other, otherSlug) : routes.concepts[other];
  const queueStart = all.length + 1;

  return (
    <>
      <SkipLink label={D.common.skip} />
      <SiteHeader
        locale={locale}
        homeHref={routes.home[locale]}
        ptHref={locale === 'pt' ? here : there}
        enHref={locale === 'en' ? here : there}
        contactHref={routes.contact[locale]}
        labels={{ mainNav: D.common.mainNav, langGroup: D.common.langGroup, openMenu: D.home.open_menu, cta: D.home.cta, backHome: D.common.backHome }}
      />
      <main id="content" className={`${wrap} pt-12 md:pt-16`}>
        {variant === 'index' ? (
          <div className="mb-12 flex flex-wrap items-end justify-between gap-x-12 gap-y-4 border-b border-line-2 pb-5">
            <h1 className={`${viewTitle} mb-0 text-[clamp(56px,7vw,96px)]`}>{u.h1}</h1>
            <p className="max-w-[56ch] leading-relaxed text-muted">{u.intro}</p>
          </div>
        ) : null}
        <div className="flex flex-col flex-wrap items-start gap-12 md:flex-row">
          <div className="min-w-0 flex-[999_1_640px]">
            {variant === 'sheet' ? (
              <div className="mb-8 border-b border-line-2 pb-5 md:mb-10">
                <p className="label mb-3">
                  <a href={routes.concepts[locale]} className="no-underline hover:text-gold">
                    {u.h1}
                  </a>
                </p>
                <h1 className="font-cond text-[clamp(40px,4.4vw,64px)] leading-[0.98] font-semibold text-balance">{c.title}</h1>
              </div>
            ) : null}
            <article className="border border-line-2 bg-bg">
              <div className="px-5 py-6 md:px-11 md:pt-10 md:pb-9">
                {variant === 'index' ? (
                  <h2 className="mb-4 font-cond text-[clamp(40px,4.4vw,64px)] leading-[0.98] font-semibold text-balance">{c.title}</h2>
                ) : null}
                <p className="mb-9 max-w-[60ch] text-xl leading-normal">{c.hook}</p>
                <FlowDiagram c={c} caption={u.diagram} />

                {c.comparison && (
                  <div className="mb-10">
                    <h2 className="label mb-2">{u.compare}</h2>
                    <div className="overflow-x-auto border border-line">
                      <table className="w-full min-w-[520px] border-collapse text-left text-[15px]">
                        <thead>
                          <tr className="border-b border-gold">
                            {c.comparison.head.map((h, i) => (
                              <th key={h} scope="col" className={`px-3.5 py-3 ${i === 0 ? 'label' : 'font-cond text-lg font-semibold text-gold'}`}>{h}</th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {c.comparison.rows.map(([k, a, b]) => (
                            <tr key={k} className="border-t border-line">
                              <th scope="row" className="px-3.5 py-2.5 font-semi font-semibold whitespace-nowrap">{k}</th>
                              <td className="px-3.5 py-2.5 text-muted">{a}</td>
                              <td className="px-3.5 py-2.5 text-muted">{b}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

                <h2 className={sectionLabel}>{u.notes}</h2>
                <ol className="mb-10">
                  {c.keyPoints.map((p, i) => (
                    <li key={i} className="grid max-w-[75ch] grid-cols-[36px_minmax(0,1fr)] gap-1.5 border-t border-line py-3.5">
                      <span className="tnum font-cond text-xl font-semibold text-gold">{i + 1}.</span>
                      <span>{p}</span>
                    </li>
                  ))}
                </ol>

                <div className="mb-10 grid divide-line-2 border border-line-2 text-base max-md:divide-y md:grid-cols-2 md:divide-x">
                  <div className="px-5 py-[18px]">
                    <h2 className="label mb-2 text-gold">{u.when}</h2>
                    <p>{c.whenToUse}</p>
                  </div>
                  <div className="px-5 py-[18px]">
                    <h2 className="label mb-2">{u.trade}</h2>
                    <p>{c.tradeoffs}</p>
                  </div>
                </div>

                <h2 className={sectionLabel}>{u.refs}</h2>
                <ul>
                  {c.references.map((r) => {
                    const internal = 'concept' in r;
                    const href = internal ? conceptPath(locale, slugForId(locale, r.concept) ?? '') : r.url;
                    return (
                      <li key={r.title} className="border-t border-line">
                        <a
                          href={href}
                          className="flex min-h-12 items-center justify-between gap-4 py-2 no-underline" {...(internal ? {} : { target: '_blank', rel: 'noopener noreferrer' })}>
                          <span>
                            {r.title}
                            <span className="label block">{r.source}</span>
                          </span>
                          <span aria-hidden="true" className={internal ? 'text-gold' : 'text-faint'}>
                            {internal ? '→' : '↗'}
                          </span>
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </div>

              <div className="grid grid-cols-2 border-t border-line-2 md:grid-cols-[110px_repeat(3,minmax(0,1fr))]">
                <div className={tbCell}><p className="label">{u.sheet}</p><p className="tnum font-cond text-[22px] font-semibold text-gold">{pad(c.order)} / {pad(all.length)}</p></div>
                <div className={`${tbCell} max-md:border-r-0`}><p className="label">{u.type}</p><p className={tbValue}>{typeLabel[locale][c.type]}</p></div>
                <div className={tbCell}><p className="label">{u.category}</p><p className={tbValue}>{c.category}</p></div>
                <div className={`${tbCell} border-r-0`}><p className="label">{u.level}</p><p className={tbValue}>{c.level}</p></div>
                <div className={`${tbCell} md:col-span-2`}><p className="label">{u.tags}</p><p className={tbValue}>{c.tags.join('  ·  ')}</p></div>
                {c.publishedAt ? (
                  <div className={`${tbCell} border-r-0 md:col-span-2`}>
                    <p className="label">{u.published}</p>
                    <p className={tbValue}>{c.publishedAt}</p>
                  </div>
                ) : null}
                <div className="col-span-full flex flex-wrap items-center justify-between gap-3 px-3.5 py-2.5">
                  <div className="min-w-0">
                    <p className="label">{u.addr}</p>
                    <p className={`${tbValue} [overflow-wrap:anywhere]`}>{`${SITE_URL.replace('https://', '')}${here}`}</p>
                  </div>
                  <CopyLink url={`${SITE_URL}${here}`} label={u.copy} done={u.copied} />
                </div>
              </div>
            </article>

            <nav className="mt-4 flex justify-between gap-3" aria-label={u.index}>
              <a href={conceptPath(locale, prev.slug)} className="btn btn-ghost" rel="prev"><span aria-hidden="true">←</span> {u.prev}</a>
              <a href={conceptPath(locale, next.slug)} className="btn btn-primary" rel="next">{u.next} <span aria-hidden="true">→</span></a>
            </nav>
          </div>

          <aside className="flex min-w-0 flex-[1_1_280px] flex-col gap-10">
            <ConceptIndex
              allLabel={u.all}
              indexLabel={u.index}
              items={all.map((x) => ({
                href: conceptPath(locale, x.slug),
                n: pad(x.order),
                title: x.title,
                meta: `${typeLabel[locale][x.type]} · ${x.category}`,
                category: x.category,
                current: x.slug === c.slug,
              }))}
            />
            <nav aria-label={u.queue}>
              <p className={sectionLabel}>{u.queue}</p>
              <ol>
                {D.home.q.map((q, i) => (
                  <li key={q} className="grid grid-cols-[40px_minmax(0,1fr)] border-t border-line py-3 text-base text-muted">
                    <span className="tnum font-cond font-semibold text-faint">{pad(queueStart + i)}</span>
                    <span>{q}</span>
                  </li>
                ))}
              </ol>
            </nav>
          </aside>
        </div>
      </main>
      <SiteFooter left={D.home.foot_l} privacyHref={routes.privacy[locale]} privacyLabel={D.common.privacy} />
    </>
  );
}
