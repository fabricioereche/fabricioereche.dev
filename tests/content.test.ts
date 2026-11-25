import { describe, expect, it } from 'vitest';
import { counterpartSlug, getConcepts, slugForId } from '../lib/concepts';
import { locales } from '../lib/i18n';

describe('concept content', () => {
  it('validates every file and keeps pt/en in sync', () => {
    const pt = getConcepts('pt');
    const en = getConcepts('en');
    expect(pt.length).toBeGreaterThan(0);
    expect(pt.map((c) => c.id).sort()).toEqual(en.map((c) => c.id).sort());
  });
  it('resolves internal references and counterparts', () => {
    for (const l of locales) {
      for (const c of getConcepts(l)) {
        for (const r of c.references) if ('concept' in r) expect(slugForId(l, r.concept)).toBeTruthy();
        expect(counterpartSlug(l, l === 'pt' ? 'en' : 'pt', c.slug)).toBeTruthy();
      }
    }
  });
});
