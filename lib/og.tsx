import fs from 'node:fs';
import path from 'node:path';
import { ImageResponse } from 'next/og';

export const ogSize = { width: 1200, height: 630 };

const font = (pkg: string, file: string) => fs.readFileSync(path.join(process.cwd(), 'node_modules', '@fontsource', pkg, 'files', file));

/** Share image in the site's drawing-sheet language: frame, ticks, title and a title-block strip. */
export function sheetImage({ kicker, title, hook, sheet }: { kicker: string; title: string; hook: string; sheet: string }) {
  const gold = '#D6B36A';
  const tick = (pos: Record<string, number>, sides: string[]) => (
    <div style={{ position: 'absolute', width: 28, height: 28, display: 'flex', ...pos, ...Object.fromEntries(sides.map((s) => [`border${s}`, `3px solid ${gold}`])) }} />
  );
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', background: '#1A1A18', padding: 40, fontFamily: 'Barlow' }}>
        <div style={{ position: 'relative', flex: 1, display: 'flex', flexDirection: 'column', border: '2px solid #55534C' }}>
          {tick({ top: -2, left: -2 }, ['Top', 'Left'])}
          {tick({ top: -2, right: -2 }, ['Top', 'Right'])}
          {tick({ bottom: -2, left: -2 }, ['Bottom', 'Left'])}
          {tick({ bottom: -2, right: -2 }, ['Bottom', 'Right'])}
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '40px 64px' }}>
            <div style={{ fontFamily: 'Barlow Condensed', fontWeight: 600, fontSize: 84, lineHeight: 0.95, color: '#EDEBE3', textTransform: 'uppercase' }}>{title}</div>
            <div style={{ marginTop: 28, fontSize: 30, lineHeight: 1.4, color: '#B5B2A8', maxWidth: 940 }}>{hook}</div>
          </div>
          <div style={{ display: 'flex', borderTop: '2px solid #55534C', fontFamily: 'Barlow Condensed', fontSize: 26 }}>
            <div style={{ flex: 1, display: 'flex', alignItems: 'center', padding: '16px 24px', color: '#EDEBE3', fontWeight: 600 }}>fabricioereche.dev</div>
            <div style={{ display: 'flex', alignItems: 'center', padding: '16px 24px', borderLeft: '2px solid #55534C', color: gold, fontWeight: 600, textTransform: 'uppercase' }}>{kicker}</div>
            <div style={{ display: 'flex', alignItems: 'center', padding: '16px 24px', borderLeft: '2px solid #55534C', color: '#EDEBE3', fontWeight: 600 }}>{sheet}</div>
          </div>
        </div>
      </div>
    ),
    {
      ...ogSize,
      fonts: [
        { name: 'Barlow', data: font('barlow', 'barlow-latin-400-normal.woff'), weight: 400, style: 'normal' },
        { name: 'Barlow Condensed', data: font('barlow-condensed', 'barlow-condensed-latin-600-normal.woff'), weight: 600, style: 'normal' },
      ],
    },
  );
}
