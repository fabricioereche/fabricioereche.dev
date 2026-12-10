'use client';

import { useState, type KeyboardEvent } from 'react';
import { FIRST, LAST, fieldStars, horizontal, toEntries, vertical, type Entry, type Geometry, type Rev } from '@/lib/chart';

export type { Rev };

type SkyProps = { g: Geometry; entries: Entry[]; active: string; setActive: (r: string) => void; title: string; nowLabel: string };

function Sky({ g, entries, active, setActive, title, nowLabel }: SkyProps) {
  const sky = fieldStars(g.vertical ? 26 : Math.round(g.w / 22), g.w, g.h, g.vertical ? 7 : 11);
  const now = entries[entries.length - 1];
  const delayFor = (year: number) => `${0.15 + ((year - FIRST) / (LAST - FIRST)) * 1.3}s`;

  const key = (e: KeyboardEvent<SVGGElement>, rev: string) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      setActive(rev);
    }
  };

  return (
    <svg viewBox={`0 0 ${g.w} ${g.h}`} className="block h-auto w-full overflow-visible" role="group" aria-label={title}>
      <g aria-hidden="true">
        {sky.map((s, i) => (
          <circle key={i} cx={s.x} cy={s.y} r={s.r} className="fill-gold-lo" />
        ))}
      </g>

      {/* Year coordinates */}
      <g aria-hidden="true">
        {g.ticks.map((t) =>
          g.vertical ? (
            <g key={t.year}>
              <line x1={30} x2={42} y1={t.y} y2={t.y} className="stroke-rule" />
              <text x={t.x} y={t.y + 4} className="fill-hint tnum text-[10px] tracking-[0.12em]" style={{ fontStretch: '125%' }}>
                {String(t.year).slice(2)}
              </text>
            </g>
          ) : (
            <g key={t.year}>
              <line x1={t.x} x2={t.x} y1={210} y2={222} className="stroke-rule" />
              <text x={t.x} y={t.y} className="fill-hint tnum text-[11px] tracking-[0.16em]" style={{ fontStretch: '125%' }} textAnchor="middle">
                {t.year}
              </text>
            </g>
          ),
        )}
      </g>

      <path d={g.main} fill="none" strokeWidth={1.25} className="trace stroke-gold" style={{ ['--len' as string]: 1400 }} aria-hidden="true" />

      {entries
        .filter((e) => e.lane !== 0)
        .map((e) => (
          <path
            key={e.rev}
            d={g.branch(e)}
            fill="none"
            strokeWidth={active === e.rev ? 2 : 1.25}
            className={`trace transition-[stroke] duration-300 ${active === e.rev ? 'stroke-gold-hi' : 'stroke-gold-lo'}`}
            style={{ ['--len' as string]: 1200, ['--delay' as string]: delayFor(e.start) }}
            aria-hidden="true"
          />
        ))}

      {/* Commits: one star per entry, sized by how long the branch ran */}
      {entries.map((e) => {
        const [cx, cy] = g.star(e);
        const isNow = e === now;
        const on = active === e.rev;
        const r = isNow ? 6.5 : Math.min(5.5, 2.6 + (e.end - e.start) * 0.45);
        const labelX = g.vertical ? 150 : cx;
        const labelY = g.vertical ? cy + 4 : e.lane > 0 ? cy - 16 : cy + 26;
        return (
          <g
            key={e.rev}
            role="button"
            tabIndex={0}
            aria-pressed={on}
            aria-label={`${e.rev} · ${e.years} · ${e.org}`}
            className="group cursor-pointer outline-none"
            onMouseEnter={() => setActive(e.rev)}
            onFocus={() => setActive(e.rev)}
            onClick={() => setActive(e.rev)}
            onKeyDown={(ev) => key(ev, e.rev)}
          >
            <circle cx={cx} cy={cy} r={18} fill="transparent" />
            {g.vertical && <line x1={cx + 10} x2={labelX - 8} y1={cy} y2={cy} strokeDasharray="1 4" className={on ? 'stroke-gold' : 'stroke-rule'} />}
            {(isNow || on) && <circle cx={cx} cy={cy} r={r + 6} fill="none" strokeWidth={1} className="stroke-gold-hi" />}
            <circle
              cx={cx}
              cy={cy}
              r={r}
              className={`twinkle-in [transform-box:fill-box] [transform-origin:center] transition-colors ${on || isNow ? 'fill-gold-hi' : 'fill-gold'}`}
              style={{ ['--delay' as string]: delayFor(e.start) }}
            />
            <circle cx={cx} cy={cy} r={r + 10} fill="none" strokeWidth={1} className="stroke-transparent group-focus-visible:stroke-star" />
            <text
              x={labelX}
              y={labelY}
              textAnchor={g.vertical ? 'start' : isNow ? 'end' : 'middle'}
              dx={!g.vertical && isNow ? 12 : 0}
              className={`text-[11px] tracking-[0.16em] uppercase transition-colors ${on || isNow ? 'fill-gold-hi' : 'fill-dim'}`}
              style={{ fontStretch: '125%' }}
            >
              <tspan className="font-semibold">{e.rev}</tspan>
              <tspan className="tnum">{`  ${e.years}`}</tspan>
              {isNow && <tspan>{`  · ${nowLabel}`}</tspan>}
              {g.vertical && (
                <tspan x={labelX} dy={16} className={`normal-case tracking-[0.04em] ${on ? 'fill-star' : 'fill-hint'}`} style={{ fontStretch: '100%' }}>
                  {e.org}
                </tspan>
              )}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

export function CareerChart({ revs, title, hint, nowLabel }: { revs: Rev[]; title: string; hint: string; nowLabel: string }) {
  const entries = toEntries(revs);
  const [active, setActive] = useState(entries[entries.length - 1].rev);
  const current = entries.find((e) => e.rev === active) ?? entries[entries.length - 1];
  const props = { entries, active, setActive, title, nowLabel };

  return (
    <div>
      <div className="max-xl:hidden">
        <Sky g={horizontal(1360)} {...props} />
      </div>
      <div className="max-md:hidden xl:hidden">
        <Sky g={horizontal(900)} {...props} />
      </div>
      <div className="mx-auto max-w-[420px] md:hidden">
        <Sky g={vertical()} {...props} />
      </div>
      <div className="mt-6 grid gap-x-10 gap-y-2 border-t border-rule pt-5 lg:grid-cols-[220px_minmax(0,1fr)_auto]" aria-live="polite">
        <p className="chart-label text-gold">
          {current.rev} <span className="tnum">· {current.years}</span>
        </p>
        <p className="max-w-[72ch] text-star">{current.desc}</p>
        <p className="chart-label max-lg:hidden">{hint}</p>
      </div>
    </div>
  );
}
