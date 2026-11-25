export function Arrow({ dir }: { dir: 'l' | 'r' }) {
  return (
    <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true" className="flex-none">
      <polyline points={dir === 'l' ? '9 1 1 5 9 9' : '1 1 9 5 1 9'} fill="none" stroke="var(--color-gold)" strokeWidth="1.25" />
    </svg>
  );
}

/** Technical drawing dimension line, with optional text in the middle. */
export function Dimension({ label, startTick = true, tall = false }: { label?: string; startTick?: boolean; tall?: boolean }) {
  const tick = <span className={`dim-tick ${tall ? 'h-[30px]' : ''}`} />;
  return (
    <div className="flex max-w-[760px] items-center" aria-hidden={label ? undefined : true}>
      {startTick && tick}
      <Arrow dir="l" />
      <span className="dim-line" />
      {label && (
        <>
          <span className="tnum flex-none px-3.5 font-cond text-lg font-semibold tracking-[0.06em] text-gold uppercase">{label}</span>
          <span className="dim-line" />
        </>
      )}
      <Arrow dir="r" />
      {tick}
    </div>
  );
}

export function Balloon({ n, size = 30 }: { n: number; size?: number }) {
  return (
    <span aria-hidden="true" className="balloon" style={{ width: size, height: size, fontSize: Math.round(size * 0.48) }}>
      {n}
    </span>
  );
}

export function FLogo() {
  return (
    <svg width="30" height="30" viewBox="0 0 30 30" fill="none" aria-hidden="true">
      <rect x="0.5" y="0.5" width="29" height="29" stroke="var(--color-gold)" />
      <line x1="0.5" y1="22" x2="29.5" y2="22" stroke="var(--color-gold)" />
      <line x1="15" y1="22" x2="15" y2="29.5" stroke="var(--color-gold)" />
      <text x="15" y="16.5" textAnchor="middle" fill="var(--color-ink)" className="font-cond text-[15px] font-semibold">
        F
      </text>
    </svg>
  );
}
