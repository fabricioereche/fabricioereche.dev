'use client';

import { useState } from 'react';
import { AnimatePresence, LazyMotion, domAnimation, m, useReducedMotion } from 'motion/react';
import { FLogo } from './Drafting';
import { LangSwitch } from './LangSwitch';
import type { Locale } from '@/lib/i18n';
import { wrap } from '@/lib/ui';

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

const navLink = 'inline-flex min-h-11 items-center font-semi text-[15px] font-medium tracking-[0.04em] no-underline';

export function SiteHeader({ locale, homeHref, ptHref, enHref, labels, links, contactHref }: Props) {
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();

  const logo = (
    <a href={homeHref} className="inline-flex min-h-11 items-center gap-3 font-semi text-base font-semibold tracking-[0.04em] no-underline">
      <FLogo />
      <span>
        fabricioereche<span className="text-faint">.dev</span>
      </span>
    </a>
  );
  const sw = <LangSwitch locale={locale} ptHref={ptHref} enHref={enHref} label={labels.langGroup} />;

  if (!links) {
    return (
      <header className="border-b border-line bg-bg">
        <nav className={`${wrap} flex items-center justify-between gap-4 py-2.5`} aria-label={labels.mainNav}>
          {logo}
          <div className="flex items-center gap-6">
            <a href={homeHref} className={navLink} aria-label={labels.backHome}>
              <span aria-hidden="true">←</span>
              <span className="max-md:hidden">&nbsp;{labels.backHome}</span>
            </a>
            {sw}
          </div>
        </nav>
      </header>
    );
  }

  const ctaOutline = (
    <a href={contactHref} className="btn btn-outline min-h-11 px-[18px] text-[15px]">
      {labels.cta}
    </a>
  );
  const ctaShort = locale === 'en' ? 'Book' : 'Agendar';
  const ctaPrimaryMobile = (
    <a
      href={contactHref}
      className="btn btn-primary inline-flex min-h-11 shrink items-center px-2.5 text-sm font-medium lg:hidden"
      aria-label={labels.cta}
    >
      {ctaShort}
    </a>
  );
  return (
    <LazyMotion features={domAnimation} strict>
    <header className="sticky top-0 z-20 border-b border-line bg-bg">
      <nav className={`${wrap} flex items-center justify-between gap-2 py-2.5 sm:gap-4`} aria-label={labels.mainNav}>
        {logo}
        <div className="flex items-center gap-7 max-lg:hidden">
          {links.map((l) => (
            <a key={l.href} href={l.href} className={navLink}>
              {l.label}
            </a>
          ))}
          {sw}
          {ctaOutline}
        </div>
        <div className="flex items-center gap-2 lg:hidden">
          {ctaPrimaryMobile}
          <button
            type="button"
            className="inline-flex size-11 shrink-0 cursor-pointer items-center justify-center border border-line-2 bg-transparent text-ink"
            aria-label={labels.openMenu}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
              <m.line x1="4" x2="20" animate={open ? { y1: 5, y2: 19, x1: 5, x2: 19 } : { y1: 7, y2: 7 }} transition={{ duration: reduce ? 0 : 0.2 }} />
              <m.line x1="4" y1="12" x2="20" y2="12" animate={{ opacity: open ? 0 : 1 }} transition={{ duration: reduce ? 0 : 0.15 }} />
              <m.line x1="4" x2="20" animate={open ? { y1: 19, y2: 5, x1: 5, x2: 19 } : { y1: 17, y2: 17 }} transition={{ duration: reduce ? 0 : 0.2 }} />
            </svg>
          </button>
        </div>
      </nav>
      <AnimatePresence initial={false}>
        {open && (
          <m.div
            id="mobile-menu"
            className="overflow-hidden border-t border-line lg:hidden"
            initial={reduce ? false : { height: 0 }}
            animate={{ height: 'auto' }}
            exit={reduce ? undefined : { height: 0 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className={`${wrap} flex flex-col pt-2 pb-6`}>
              {links.map((l) => (
                <a key={l.href} href={l.href} className={`${navLink} min-h-[52px] border-b border-line text-lg`} onClick={() => setOpen(false)}>
                  {l.label}
                </a>
              ))}
              <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
                {sw}
                {ctaOutline}
              </div>
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </header>
    </LazyMotion>
  );
}
