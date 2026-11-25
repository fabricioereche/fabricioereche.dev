'use client';

import { useState } from 'react';

type Item = { href: string; n: string; title: string; meta: string; category: string; current: boolean };

export function ConceptIndex({ items, allLabel, indexLabel }: { items: Item[]; allLabel: string; indexLabel: string }) {
  const [cat, setCat] = useState<string>('all');
  const categories = [...new Set(items.map((i) => i.category))];
  const visible = cat === 'all' ? items : items.filter((i) => i.category === cat);
  return (
    <>
      <div className="flex flex-wrap gap-2">
        {[['all', allLabel] as const, ...categories.map((c) => [c, c] as const)].map(([id, label]) => (
          <button
            key={id}
            type="button"
            aria-pressed={cat === id}
            onClick={() => setCat(id)}
            className="min-h-10 cursor-pointer border border-line-2 bg-transparent px-3.5 font-semi text-[15px] font-medium text-muted aria-pressed:border-gold aria-pressed:bg-panel aria-pressed:font-semibold aria-pressed:text-ink"
          >
            {label}
          </button>
        ))}
      </div>
      <nav aria-label={indexLabel}>
        <h2 className="label mb-1.5">{indexLabel}</h2>
        <ol>
          {visible.map((i) => (
            <li key={i.href}>
              <a
                href={i.href}
                aria-current={i.current ? 'page' : undefined}
                className="group grid grid-cols-[44px_minmax(0,1fr)] gap-2 border-t border-line px-2.5 py-3 text-muted no-underline hover:text-ink aria-[current=page]:bg-panel aria-[current=page]:text-ink"
              >
                <span className="tnum font-cond text-xl font-semibold text-faint group-aria-[current=page]:text-gold">{i.n}</span>
                <span>
                  {i.title}
                  <span className="label block">{i.meta}</span>
                </span>
              </a>
            </li>
          ))}
        </ol>
      </nav>
    </>
  );
}
