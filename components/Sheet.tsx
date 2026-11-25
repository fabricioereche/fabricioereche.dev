import type { ReactNode } from 'react';
import { tbValue, wrap } from '@/lib/ui';

export const pad = (n: number) => String(n).padStart(2, '0');

export function Ticks() {
  return (
    <>
      <span aria-hidden="true" className="tick tick-tl" />
      <span aria-hidden="true" className="tick tick-tr" />
      <span aria-hidden="true" className="tick tick-bl" />
      <span aria-hidden="true" className="tick tick-br" />
    </>
  );
}

type SheetProps = { id?: string; number: number; total: number; sheetLabel: string; children: ReactNode };

/** Sheet: frame with corner brackets, body and a title-block strip with the sheet number. */
export function Sheet({ id, number, total, sheetLabel, children }: SheetProps) {
  return (
    <section id={id} className={`${wrap} scroll-mt-20 pt-8`}>
      <div className="relative border border-line-2 bg-bg">
        <Ticks />
        <div className="px-5 py-12 md:px-14 md:pt-16 md:pb-14">{children}</div>
        <div className="flex justify-end border-t border-line-2">
          <div className="min-w-24 border-l border-line-2 px-4 py-2.5">
            <p className="label">{sheetLabel}</p>
            <p className={`${tbValue} tnum font-semibold`}>
              {pad(number)} / {pad(total)}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
