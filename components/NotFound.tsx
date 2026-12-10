import { Arrow } from './Atlas';

type Link = { href: string; label: string; lang?: string };

/** 404: an empty patch of sky, with a lone star and the way back. */
export function NotFound({ title, body, alt, primary, secondary }: { title: string; body: string; alt?: string; primary: Link; secondary: Link }) {
  return (
    <main className="relative flex min-h-svh items-center overflow-hidden">
      {/* A lone star, off the charted field. */}
      <svg aria-hidden="true" className="pointer-events-none absolute top-[18%] right-[12%] size-24" viewBox="0 0 96 96" fill="none">
        <circle cx="48" cy="48" r="22" className="stroke-gold-lo" strokeWidth="1" strokeDasharray="2 5" />
        <circle cx="48" cy="48" r="4" className="fill-gold" />
      </svg>
      <div className="mx-auto flex w-full max-w-chart flex-col gap-6 px-5 md:px-10 xl:px-16">
        <h1 className="display max-w-[16ch] text-[clamp(44px,5.6vw,84px)] leading-[1.0]">{title}</h1>
        <p className="max-w-[62ch] text-lg text-dim">
          {body} {alt ? <span lang="en">{alt}</span> : null}
        </p>
        {/* Plain links: the 404 can live outside the layouts, and switching root layouts reloads the page. */}
        <p className="flex flex-wrap gap-3">
          <a href={primary.href} className="btn btn-primary" lang={primary.lang}>
            {primary.label} <Arrow />
          </a>
          <a href={secondary.href} className="btn btn-quiet" lang={secondary.lang}>
            {secondary.label}
          </a>
        </p>
      </div>
    </main>
  );
}
