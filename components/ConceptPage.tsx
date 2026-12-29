import { ConceptAudioPlayer } from './ConceptAudioPlayer';
import { Arrow, Constellation, pad } from './Atlas';
import { ConceptIndex } from './ConceptIndex';
import { CopyLink } from './CopyLink';
import { SiteHeader } from './SiteHeader';
import { SiteFooter } from './SiteFooter';
import { SkipLink } from './SkipLink';
import { audioRelativePath, hasConceptAudio } from '@/lib/concept-audio';
import { counterpartSlug, getConcepts, slugForId } from '@/lib/concepts';
import { SITE_URL, conceptPath, getDictionary, routes, type Locale } from '@/lib/i18n';
import { wrap } from '@/lib/ui';

const typeLabel = { pt: { concept: 'conceito', comparison: 'comparação' }, en: { concept: 'concept', comparison: 'comparison' } };
const sectionLabel = 'chart-label mb-4 text-gold';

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
  const TitleTag = variant === 'index' ? 'h2' : 'h1';
  const audioSrc = hasConceptAudio(locale, c.slug) ? audioRelativePath(locale, c.slug) : null;

  const meta: [string, string][] = [
    [u.type, typeLabel[locale][c.type]],
    [u.category, c.category],
    [u.level, c.level],
    [u.tags, c.tags.join(' · ')],
    ...(c.publishedAt ? ([[u.published, c.publishedAt]] as [string, string][]) : []),
  ];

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
      <main id="content" className={`${wrap} pt-14 md:pt-20`}>
        {variant === 'index' ? (
          <div className="mb-16 grid items-end gap-x-16 gap-y-6 border-b border-rule pb-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
            <h1 className="display text-[clamp(52px,7vw,96px)] leading-[0.95]">{u.h1}</h1>
            <p className="max-w-[56ch] text-lg text-dim">{u.intro}</p>
          </div>
        ) : null}

        <div className="grid items-start gap-x-16 gap-y-16 lg:grid-cols-[minmax(0,1fr)_300px]">
          <article className="min-w-0">
            <div className="grid grid-cols-[auto_minmax(0,1fr)] items-start gap-x-6 md:gap-x-10">
              <p className="tnum display pt-1 text-[clamp(40px,4.6vw,68px)] leading-none text-gold">
                <span className="sr-only">{u.sheet} </span>
                {pad(c.order)}
                <span className="sr-only"> {u.of} {pad(all.length)}</span>
              </p>
              <div>
                <TitleTag className="display text-[clamp(40px,4.6vw,68px)] leading-[1.0]">{c.title}</TitleTag>
                <p className="mt-6 max-w-[56ch] text-xl leading-normal text-star">{c.hook}</p>
              </div>
            </div>

            {audioSrc ? (
              <ConceptAudioPlayer
                src={audioSrc}
                listenLabel={u.listen}
                pauseLabel={u.pause}
                speedLabel={u.speed}
                progressLabel={u.progress}
              />
            ) : null}

            <figure className="plate graticule mt-12 bg-sky">
              <div className="px-4 py-10 md:px-12">
                {c.diagram.columns.length === 1 ? (
                  <div className="mx-auto max-w-[560px]">
                    <Constellation c={c} />
                  </div>
                ) : (
                  <>
                    <div className="mx-auto max-w-[760px] max-sm:hidden">
                      <Constellation c={c} />
                    </div>
                    <div className="mx-auto max-w-[380px] sm:hidden">
                      <Constellation c={c} stacked />
                    </div>
                  </>
                )}
              </div>
              <figcaption className="relative border-t border-rule bg-sky px-5 py-4 text-[14px] leading-snug text-dim">{c.diagram.alt}</figcaption>
            </figure>

            {c.comparison && (
              <div className="mt-14">
                <h2 className={sectionLabel}>{u.compare}</h2>
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[520px] border-collapse text-left text-[16px]">
                    <thead>
                      <tr className="border-b border-gold-lo">
                        {c.comparison.head.map((h, i) => (
                          <th key={h} scope="col" className={`py-3 pr-4 font-normal ${i === 0 ? 'chart-label' : 'text-[20px] text-gold [font-stretch:112%]'}`}>
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {c.comparison.rows.map(([k, a, b]) => (
                        <tr key={k} className="border-b border-graticule align-top">
                          <th scope="row" className="py-3 pr-4 font-medium whitespace-nowrap">{k}</th>
                          <td className="py-3 pr-4 text-dim">{a}</td>
                          <td className="py-3 text-dim">{b}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            <div className="mt-14">
              <h2 className={sectionLabel}>{u.notes}</h2>
              <ol className="border-t border-graticule">
                {c.keyPoints.map((p, i) => (
                  <li key={i} className="grid max-w-[78ch] grid-cols-[40px_minmax(0,1fr)] border-b border-graticule py-5 text-[17px] leading-[1.65]">
                    <span className="tnum pt-0.5 text-[14px] text-gold">{pad(i + 1)}</span>
                    <span>{p}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="mt-14 grid gap-px bg-rule md:grid-cols-2">
              <div className="bg-sky py-6 md:pr-8">
                <h2 className={sectionLabel}>{u.when}</h2>
                <p className="text-[16px] leading-[1.65]">{c.whenToUse}</p>
              </div>
              <div className="bg-sky py-6 md:pl-8">
                <h2 className="chart-label mb-4">{u.trade}</h2>
                <p className="text-[16px] leading-[1.65] text-dim">{c.tradeoffs}</p>
              </div>
            </div>

            <div className="mt-14">
              <h2 className={sectionLabel}>{u.refs}</h2>
              <ul className="border-t border-graticule">
                {c.references.map((r) => {
                  const internal = 'concept' in r;
                  const href = internal ? conceptPath(locale, slugForId(locale, r.concept) ?? '') : r.url;
                  return (
                    <li key={r.title} className="border-b border-graticule">
                      <a
                        href={href}
                        className="group flex min-h-14 items-center justify-between gap-4 py-3 no-underline"
                        {...(internal ? {} : { target: '_blank', rel: 'noopener noreferrer' })}
                      >
                        <span>
                          <span className="group-hover:text-gold-hi">{r.title}</span>
                          <span className="chart-label mt-1 block">{r.source}</span>
                        </span>
                        <span className={internal ? 'text-gold' : 'text-hint'}>
                          <Arrow dir={internal ? 'r' : 'ne'} />
                        </span>
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Chart legend: the plate's coordinates */}
            <dl className="mt-14 grid grid-cols-2 gap-x-8 gap-y-5 border-y border-rule py-6 md:grid-cols-5">
              {meta.map(([k, v]) => (
                <div key={k}>
                  <dt className="chart-label">{k}</dt>
                  <dd className="tnum mt-1 text-[15px]">{v}</dd>
                </div>
              ))}
            </dl>
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-rule py-4">
              <p className="min-w-0 text-[15px] text-dim [overflow-wrap:anywhere]">
                <span className="chart-label mr-3">{u.addr}</span>
                {`${SITE_URL.replace('https://', '')}${here}`}
              </p>
              <CopyLink url={`${SITE_URL}${here}`} label={u.copy} done={u.copied} />
            </div>

            <nav className="mt-8 flex flex-wrap justify-between gap-3" aria-label={u.index}>
              <a href={conceptPath(locale, prev.slug)} className="btn btn-quiet" rel="prev">
                <Arrow dir="l" /> {u.prev}
              </a>
              <a href={conceptPath(locale, next.slug)} className="btn btn-outline" rel="next">
                {u.next} <Arrow />
              </a>
            </nav>
          </article>

          <aside className="flex min-w-0 flex-col gap-12 lg:sticky lg:top-24">
            <ConceptIndex
              allLabel={u.all}
              indexLabel={u.index}
              audioAvailableLabel={u.audioAvailable}
              items={all.map((x) => ({
                href: conceptPath(locale, x.slug),
                n: pad(x.order),
                title: x.title,
                meta: `${typeLabel[locale][x.type]} · ${x.category}`,
                category: x.category,
                current: x.slug === c.slug,
                hasAudio: hasConceptAudio(locale, x.slug),
              }))}
            />
            <nav aria-label={u.queue}>
              <p className="chart-label mb-3">{u.queue}</p>
              <ol>
                {D.home.q.map((q, i) => (
                  <li key={q} className="grid grid-cols-[36px_minmax(0,1fr)] border-b border-dashed border-graticule py-3 text-[15px] text-dim">
                    <span className="tnum text-[13px] text-dim">{pad(queueStart + i)}</span>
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
