'use client';

import { useState } from 'react';

type Item = {
  href: string;
  n: string;
  title: string;
  meta: string;
  category: string;
  current: boolean;
  hasAudio?: boolean;
};

export function ConceptIndex({
  items,
  allLabel,
  indexLabel,
  audioAvailableLabel,
}: {
  items: Item[];
  allLabel: string;
  indexLabel: string;
  audioAvailableLabel: string;
}) {
  const [cat, setCat] = useState<string>('all');
  const categories = [...new Set(items.map((i) => i.category))];
  const visible = cat === 'all' ? items : items.filter((i) => i.category === cat);
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap gap-x-5 gap-y-1">
        {[['all', allLabel] as const, ...categories.map((c) => [c, c] as const)].map(([id, label]) => (
          <button
            key={id}
            type="button"
            aria-pressed={cat === id}
            onClick={() => setCat(id)}
            className="chart-label min-h-11 cursor-pointer bg-transparent text-hint decoration-gold underline-offset-[6px] hover:text-gold-hi aria-pressed:text-gold-hi aria-pressed:underline"
          >
            {label}
          </button>
        ))}
      </div>
      <nav aria-label={indexLabel}>
        <p className="chart-label mb-3">{indexLabel}</p>
        <ol className="border-t border-graticule">
          {visible.map((i) => (
            <li key={i.href}>
              <a
                href={i.href}
                aria-current={i.current ? 'page' : undefined}
                className="group grid grid-cols-[36px_minmax(0,1fr)] gap-2 border-b border-graticule py-3.5 text-[15px] text-dim no-underline hover:text-star aria-[current=page]:text-star"
              >
                <span className="tnum flex items-start gap-1.5 pt-0.5 text-[13px] text-dim group-aria-[current=page]:text-gold-hi">{i.n}</span>
                <span>
                  <span className="inline-flex items-center gap-1.5">
                    {i.title}
                    {i.hasAudio ? (
                      <span className="text-gold" title={audioAvailableLabel} aria-hidden="true">
                        ♪
                      </span>
                    ) : null}
                  </span>
                  <span className="chart-label mt-1 block text-[10.5px] text-hint">{i.meta}</span>
                </span>
              </a>
            </li>
          ))}
        </ol>
      </nav>
    </div>
  );
}
