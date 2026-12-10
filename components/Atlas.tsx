import type { Concept } from '@/lib/concepts';

export const pad = (n: number) => String(n).padStart(2, '0');

/** Drawn arrow, one stroke weight for the whole site. */
export function Arrow({ dir = 'r', className = '' }: { dir?: 'r' | 'l' | 'd' | 'ne'; className?: string }) {
  const rot = { r: 0, l: 180, d: 90, ne: -45 }[dir];
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.25" aria-hidden="true" className={`flex-none ${className}`} style={{ transform: `rotate(${rot}deg)` }}>
      <line x1="1" y1="7" x2="12.5" y2="7" />
      <polyline points="8 2.5 12.5 7 8 11.5" />
    </svg>
  );
}

/** Mark: three stars of a small constellation, the brightest last. */
export function Mark({ size = 28 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 28 28" fill="none" aria-hidden="true">
      <polyline points="4 21 12 9 23 15" className="stroke-gold-lo" strokeWidth="1" />
      <circle cx="4" cy="21" r="1.8" className="fill-gold" />
      <circle cx="12" cy="9" r="2.3" className="fill-gold" />
      <circle cx="23" cy="15" r="3.2" className="fill-gold-hi" />
    </svg>
  );
}

/** A Concept's diagram drawn as a constellation: nodes are stars, flows are lines.
 *  `stacked` turns a multi-column flow top-to-bottom, for narrow screens. */
export function Constellation({ c, compact = false, stacked = false }: { c: Concept; compact?: boolean; stacked?: boolean }) {
  const cols = c.diagram.columns;
  const single = cols.length === 1;
  const maxRows = Math.max(...cols.map((col) => col.length));
  const turn = stacked && !single;
  const W = turn ? 360 : 600;
  const rowGap = single ? (compact ? 30 : 46) : compact ? 56 : 76;
  const colGap = 118;
  const H = turn
    ? 60 + (cols.length - 1) * colGap + 20
    : compact
      ? 60 + (maxRows - 1) * rowGap
      : Math.max(single ? 0 : 200, 70 + (maxRows - 1) * rowGap + (single ? 10 : 40));

  const pts = cols.map((col, i) => {
    if (turn) {
      const y = 34 + i * colGap;
      const span = W / col.length;
      return col.map((n, j) => ({ ...n, x: span * (j + 0.5), y }));
    }
    const edge = compact ? 70 : 110;
    const x = single ? (compact ? W / 2 : 150) : edge + (i * (W - edge * 2)) / Math.max(1, cols.length - 1);
    const top = (H - (col.length - 1) * rowGap) / 2 - (single || compact ? 0 : 10);
    return col.map((n, j) => ({ ...n, x, y: top + j * rowGap }));
  });

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="block h-auto w-full" role="img" aria-label={c.diagram.alt}>
      {/* Constellation lines */}
      <g className="stroke-gold-lo" strokeWidth="1">
        {single
          ? pts[0].slice(1).map((p, j) => <line key={j} x1={pts[0][j].x} y1={pts[0][j].y} x2={p.x} y2={p.y} />)
          : pts.slice(1).flatMap((col, i) =>
              col.flatMap((b, j) => pts[i].map((a, k) => <line key={`${i}-${j}-${k}`} x1={a.x} y1={a.y} x2={b.x} y2={b.y} />)),
            )}
      </g>
      {/* Flow labels at the middle of each span */}
      {!single &&
        !compact &&
        c.diagram.arrows.map((t, i) =>
          t ? (
            <text
              key={i}
              x={turn ? W / 2 + 12 : (pts[i][0].x + pts[i + 1][0].x) / 2}
              y={turn ? (pts[i][0].y + pts[i + 1][0].y) / 2 + 8 : 22}
              textAnchor={turn ? 'start' : 'middle'}
              className="fill-gold text-[11px] tracking-[0.16em] uppercase"
              style={{ fontStretch: '125%' }}
            >
              {t}
            </text>
          ) : null,
        )}
      {/* Stars */}
      {pts.flat().map((p) => (
        <g key={p.label}>
          {p.emphasis && <circle cx={p.x} cy={p.y} r={compact ? 17 : 11} fill="none" strokeWidth="1" className="stroke-gold-hi" />}
          <circle cx={p.x} cy={p.y} r={(p.emphasis ? 5.5 : 3.6) * (compact ? 1.7 : 1)} className={p.emphasis ? 'fill-gold-hi' : 'fill-gold'} />
          {!compact && (
            <text
              x={single ? p.x + 26 : p.x}
              y={single ? p.y + 5 : p.y + (turn ? 32 : 30)}
              textAnchor={single ? 'start' : 'middle'}
              className={`${p.emphasis ? 'fill-gold-hi' : 'fill-star'} tracking-[0.06em] uppercase`}
              style={{ fontSize: turn ? 12 : 13, fontStretch: '108%', paintOrder: 'stroke' }}
              stroke="var(--color-sky)"
              strokeWidth={7}
              strokeLinejoin="round"
            >
              {p.label}
            </text>
          )}
        </g>
      ))}
    </svg>
  );
}
