import { readFileSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import ico from 'to-ico';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const svg = readFileSync(join(root, 'public/favicon.svg'));

const apple = await sharp(svg)
  .resize(180, 180)
  .flatten({ background: '#1A1A18' })
  .png()
  .toBuffer();

const favicon32 = await sharp(svg).resize(32, 32).png().toBuffer();
const faviconIco = await ico([favicon32]);

writeFileSync(join(root, 'app/apple-icon.png'), apple);
writeFileSync(join(root, 'app/favicon.ico'), faviconIco);
writeFileSync(join(root, 'app/icon.svg'), svg);