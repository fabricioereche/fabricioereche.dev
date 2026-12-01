'use client';

import { LazyMotion, domAnimation, m, useReducedMotion, type Transition } from 'motion/react';

type Labels = { ui: string; api: string; erp: string; data: string; ai: string; alt: string };

const EASE: Transition['ease'] = [0.16, 1, 0.3, 1];

/**
 * The site's only moment of motion: the drawing's lines are drawn once,
 * as on a drafting board. Without reduced motion, each piece enters in sequence;
 * with it, the drawing appears already finished.
 */
export function HeroDrawing({ d }: { d: Labels }) {
  const reduce = useReducedMotion();
  // Always the same initial/final states (the built HTML already ships with them);
  // with reduced motion, the transition lasts zero and the drawing appears finished.
  const draw = (delay: number, duration = 1.1) => ({
    initial: { pathLength: 0 },
    animate: { pathLength: 1 },
    transition: reduce ? { duration: 0 } : { duration, delay, ease: EASE },
  });
  const appear = (delay: number) => ({
    initial: { opacity: 0 },
    animate: { opacity: 1 },
    transition: reduce ? { duration: 0 } : { duration: 0.4, delay },
  });

  const box = { fill: 'var(--color-bg)', stroke: 'var(--color-ink)', strokeWidth: 1.25 };
  const label = 'font-cond text-[16px] font-semibold uppercase tracking-[0.03em]';
  const ball = 'font-cond text-[15px] font-semibold';
  const [aiTop, ...aiRest] = d.ai.split(' ');
  const gold = 'var(--color-gold)';

  const balloon = (cx: number, cy: number, n: number, at: number) => (
    <m.g key={`b${n}`} {...appear(at)}>
      <circle cx={cx} cy={cy} r="15" fill="var(--color-bg)" stroke={gold} strokeWidth="1.5" />
      <text x={cx} y={cy + 5.5} textAnchor="middle" fill={gold} className={ball}>
        {n}
      </text>
    </m.g>
  );

  const box4 = (x: number, y: number, text: string, at: number) => (
    <g key={text}>
      <m.rect x={x} y={y} width="170" height="70" {...box} {...draw(at)} />
      <m.text x={x + 85} y={y + 40} textAnchor="middle" fill="var(--color-ink)" className={label} {...appear(at + 0.5)}>
        {text}
      </m.text>
    </g>
  );

  return (
    <LazyMotion features={domAnimation} strict>
    <svg viewBox="0 0 520 420" role="img" aria-label={d.alt} className="mx-auto block w-full max-w-[560px] overflow-visible">
      <line x1="20" y1="210" x2="500" y2="210" stroke="var(--color-line-2)" strokeDasharray="18 4 3 4" />
      <line x1="260" y1="20" x2="260" y2="400" stroke="var(--color-line-2)" strokeDasharray="18 4 3 4" />

      {box4(30, 56, d.ui, 0)}
      {box4(320, 56, d.api, 0.15)}
      {box4(30, 294, d.erp, 0.3)}
      {box4(320, 294, d.data, 0.45)}

      <m.line x1="200" y1="91" x2="320" y2="91" stroke="var(--color-ink)" strokeWidth="1.25" {...draw(0.7, 0.6)} />
      <m.line x1="405" y1="126" x2="405" y2="294" stroke="var(--color-ink)" strokeWidth="1.25" {...draw(0.8, 0.6)} />
      <m.line x1="200" y1="329" x2="320" y2="329" stroke="var(--color-ink)" strokeWidth="1.25" strokeDasharray="6 5" {...appear(0.9)} />

      <m.circle cx="260" cy="210" r="50" fill="var(--color-bg)" stroke={gold} strokeWidth="1.5" {...draw(1, 0.9)} />
      <m.g {...appear(1.4)}>
        <text x="260" y="206" textAnchor="middle" fill={gold} className={`${label} text-[14px]`}>
          {aiTop}
        </text>
        <text x="260" y="224" textAnchor="middle" fill={gold} className={`${label} text-[14px]`}>
          {aiRest.join(' ')}
        </text>
      </m.g>
      <m.line x1="296" y1="175" x2="350" y2="126" stroke={gold} strokeWidth="1.25" {...draw(1.4, 0.5)} />
      <m.line x1="296" y1="245" x2="350" y2="294" stroke={gold} strokeWidth="1.25" {...draw(1.5, 0.5)} />

      <m.line x1="460" y1="56" x2="482" y2="26" stroke={gold} {...draw(1.8, 0.3)} />
      {balloon(494, 16, 1, 2)}
      <m.line x1="60" y1="364" x2="40" y2="392" stroke={gold} {...draw(1.9, 0.3)} />
      {balloon(32, 403, 2, 2.1)}
      <m.line x1="213" y1="192" x2="62" y2="172" stroke={gold} {...draw(2, 0.4)} />
      {balloon(46, 170, 3, 2.3)}
    </svg>
    </LazyMotion>
  );
}
