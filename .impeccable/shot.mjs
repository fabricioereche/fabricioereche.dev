import { chromium } from '@playwright/test';
const [,, base, outdir, ...names] = process.argv;
const all = {
  desktop: ['/en/', 1440, 900, true],
  'desktop-fold': ['/en/', 1440, 900, false],
  mobile: ['/', 390, 844, true],
  'mobile-fold': ['/', 390, 844, false],
  concept: ['/en/concepts/grpc-vs-rest-http/', 1440, 900, true],
  osi: ['/concepts/osi-model/', 1440, 900, false],
  'concept-mobile': ['/en/concepts/load-balancer-strategies/', 390, 844, true],
  contact: ['/en/contact/', 1440, 900, false],
  'contact-mobile': ['/contact/', 390, 844, true],
  privacy: ['/en/privacy/', 1440, 900, false],
  notfound: ['/en/404-static/', 1440, 900, false],
  og: ['/en/og.png', 1200, 630, false],
  'tablet': ['/en/', 900, 1100, false],
  'desktop-1280': ['/en/', 1280, 800, false],
  'concepts-index': ['/concepts/', 1440, 900, false],
};
const b = await chromium.launch();
for (const n of names.length ? names : Object.keys(all)) {
  const [path, w, h, full] = all[n];
  const p = await b.newPage({ viewport: { width: w, height: h }, reducedMotion: 'reduce' });
  await p.goto(base + path, { waitUntil: 'load' });
  await p.waitForTimeout(900);
  await p.screenshot({ path: `${outdir}/${n}.png`, fullPage: full });
  await p.close();
}
await b.close();
