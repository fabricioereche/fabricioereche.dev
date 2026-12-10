'use client';

import { useState } from 'react';
import { AnimatePresence, LazyMotion, domAnimation, m, useReducedMotion } from 'motion/react';
import { Arrow, Mark } from './Atlas';
import { LangSwitch } from './LangSwitch';
import type { Locale } from '@/lib/i18n';
import { navLink, wrap } from '@/lib/ui';

type Props = {
  locale: Locale;
  homeHref: string;
  ptHref: string;
  enHref: string;
  labels: { mainNav: string; langGroup: string; openMenu: string; cta: string; backHome: string };
  /** Section links (home page only). Inner pages show the "back" link. */
  links?: { href: string; label: string }[];
  contactHref: string;
};

export function SiteHeader({ locale, homeHref, ptHref, enHref, labels, links, contactHref }: Props) {
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();

  const logo = (
    <a href={homeHref} className="inline-flex min-h-11 items-center gap-3 text-[15px] font-medium tracking-[0.02em] text-star no-underline hover:text-gold-hi">
      <Mark />
      <span>Fabricio Reche</span>
    </a>
  );
  const sw = <LangSwitch locale={locale} ptHref={ptHref} enHref={enHref} label={labels.langGroup} />;

  if (!links) {
    return (
      <header className="border-b border-graticule bg-sky">
        <nav className={`${wrap} flex min-h-[68px] items-center justify-between gap-4`} aria-label={labels.mainNav}>
          {logo}
          <div className="flex items-center gap-6">
            <a href={homeHref} className={`${navLink} gap-2.5`} aria-label={labels.backHome}>
              <Arrow dir="l" />
              <span className="max-md:hidden">{labels.backHome}</span>
            </a>
            {sw}
          </div>
        </nav>
      </header>
    );
  }

  const cta = (
    <a href={contactHref} className="btn btn-outline min-h-11 px-4 text-[13px]">
      {labels.cta}
    </a>
  );

  return (
    <LazyMotion features={domAnimation} strict>
      <header className="sticky top-0 z-20 border-b border-graticule bg-sky">
        <nav className={`${wrap} flex min-h-[68px] items-center justify-between gap-3`} aria-label={labels.mainNav}>
          {logo}
          <div className="flex items-center gap-8 max-lg:hidden">
            {links.map((l) => (
              <a key={l.href} href={l.href} className={navLink}>
                {l.label}
              </a>
            ))}
            {sw}
            {cta}
          </div>
          <button
            type="button"
            className="inline-flex size-11 shrink-0 cursor-pointer items-center justify-center border border-rule bg-transparent text-star lg:hidden"
            aria-label={labels.openMenu}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25" aria-hidden="true">
              <m.line x1="4" x2="20" animate={open ? { y1: 5, y2: 19, x1: 5, x2: 19 } : { y1: 8, y2: 8 }} transition={{ duration: reduce ? 0 : 0.2 }} />
              <m.line x1="4" x2="20" animate={open ? { y1: 19, y2: 5, x1: 5, x2: 19 } : { y1: 16, y2: 16 }} transition={{ duration: reduce ? 0 : 0.2 }} />
            </svg>
          </button>
        </nav>
        <AnimatePresence initial={false}>
          {open && (
            <m.div
              id="mobile-menu"
              className="overflow-hidden border-t border-graticule lg:hidden"
              initial={reduce ? false : { height: 0 }}
              animate={{ height: 'auto' }}
              exit={reduce ? undefined : { height: 0 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className={`${wrap} flex flex-col pt-2 pb-6`}>
                {links.map((l) => (
                  <a key={l.href} href={l.href} className={`${navLink} min-h-[54px] border-b border-graticule text-[15px] text-star`} onClick={() => setOpen(false)}>
                    {l.label}
                  </a>
                ))}
                <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
                  {sw}
                  {cta}
                </div>
              </div>
            </m.div>
          )}
        </AnimatePresence>
      </header>
    </LazyMotion>
  );
}
