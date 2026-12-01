import { copyFileSync, existsSync, mkdirSync, readdirSync, rmSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const out = join(root, 'out');

/** Workers Static Assets `404-page` resolves the nearest `404.html` walking up from the URL path. */
function placeEn404() {
  const candidates = [
    join(out, 'en/404.html'),
    join(out, 'en/404/index.html'),
    join(out, 'en/404-static/index.html'),
    join(out, 'en/not-found/index.html'),
  ];
  const source = candidates.find((p) => existsSync(p));
  if (!source) {
    const enDir = join(out, 'en');
    console.warn(
      'postbuild: no English 404 HTML found under out/en/. Checked:',
      candidates.map((p) => p.replace(root + '/', '')).join(', '),
    );
    if (existsSync(enDir)) console.warn('  out/en contents:', readdirSync(enDir).join(', '));
    process.exit(1);
  }
  mkdirSync(join(out, 'en'), { recursive: true });
  copyFileSync(source, join(out, 'en/404.html'));
  const junk = join(out, 'en/404-static');
  if (existsSync(junk)) rmSync(junk, { recursive: true, force: true });
  console.log('postbuild: wrote out/en/404.html from', source.replace(root + '/', ''));
}

placeEn404();