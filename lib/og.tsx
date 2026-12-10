import fs from 'node:fs';
import path from 'node:path';
import { ImageResponse } from 'next/og';
import { horizontal, toEntries } from './chart';
import { getDictionary } from './i18n';

export const ogSize = { width: 1200, height: 630 };

const font = (file: string) => fs.readFileSync(path.join(process.cwd(), 'node_modules', '@fontsource', 'archivo', 'files', file));

const sky = '#0A0A0B';
const gold = '#C9A85A';
const goldHi = '#E6C77C';
const goldLo = '#75653F';
const star = '#ECE7D9';
const dim = '#A49D8B';
const rule = '#3A352B';

/** The career commit graph, as on the home page, drawn as a small band. */
function Graph() {
  const entries = toEntries(getDictionary('pt').home.revs);
  const g = horizontal(1056);
  const now = entries[entries.length - 1];
  return (
    <svg width="1056" height="190" viewBox="0 0 1056 190" style={{ display: 'flex' }}>
      <path d={g.main} fill="none" stroke={gold} strokeWidth="1.5" />
      {entries
        .filter((e) => e.lane)
        .map((e) => (
          <path key={e.rev} d={g.branch(e)} fill="none" stroke={goldLo} strokeWidth="1.5" />
        ))}
      {entries.map((e) => {
        const [cx, cy] = g.star(e);
        const isNow = e === now;
        return isNow ? (
          <g key={e.rev}>
            <circle cx={cx} cy={cy} r="15" fill="none" stroke={goldHi} strokeWidth="1.5" />
            <circle cx={cx} cy={cy} r="8" fill={goldHi} />
          </g>
        ) : (
          <circle key={e.rev} cx={cx} cy={cy} r={Math.min(6, 3 + (e.end - e.start) * 0.5)} fill={gold} />
        );
      })}
    </svg>
  );
}

/** Share image in the site's star-atlas language: the title, then the career commit graph. */
export function sheetImage({ kicker, title, hook, sheet }: { kicker: string; title: string; hook: string; sheet: string }) {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', background: sky, padding: '60px 72px 40px', fontFamily: 'Archivo' }}>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ fontWeight: 300, fontSize: 72, lineHeight: 1.02, letterSpacing: -2, color: star, maxWidth: 1000 }}>{title}</div>
          <div style={{ marginTop: 20, fontSize: 27, lineHeight: 1.4, color: dim, maxWidth: 980 }}>{hook}</div>
        </div>
        <div style={{ flex: 1, display: 'flex', alignItems: 'flex-end' }}>
          <Graph />
        </div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderTop: `1px solid ${rule}`, paddingTop: 20, fontSize: 22 }}>
          <div style={{ display: 'flex', color: star }}>fabricioereche.dev</div>
          <div style={{ display: 'flex', color: gold, letterSpacing: 3, textTransform: 'uppercase', fontSize: 18 }}>
            {kicker} · {sheet}
          </div>
        </div>
      </div>
    ),
    {
      ...ogSize,
      fonts: [
        { name: 'Archivo', data: font('archivo-latin-300-normal.woff'), weight: 300, style: 'normal' },
        { name: 'Archivo', data: font('archivo-latin-400-normal.woff'), weight: 400, style: 'normal' },
      ],
    },
  );
}
