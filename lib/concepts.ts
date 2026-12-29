import fs from 'node:fs';
import path from 'node:path';
import { z } from 'zod';
import type { Locale } from './i18n';

const node = z.object({ label: z.string().min(1), emphasis: z.boolean() });

const reference = z.union([
  z.object({ title: z.string(), source: z.string(), url: z.url() }),
  z.object({ title: z.string(), source: z.string(), concept: z.string() }),
]);

export const conceptSchema = z.object({
  id: z.string().regex(/^[a-z0-9-]+$/),
  slug: z.string().regex(/^[a-z0-9-]+$/),
  order: z.number().int().positive(),
  status: z.enum(['draft', 'published']),
  publishedAt: z.iso.date().nullable(),
  type: z.enum(['concept', 'comparison']),
  category: z.string().min(1),
  level: z.string().min(1),
  tags: z.array(z.string()).min(1).max(5),
  title: z.string().min(1),
  hook: z.string().min(1),
  diagram: z.object({
    columns: z.array(z.array(node).min(1)).min(1),
    arrows: z.array(z.string()),
    alt: z.string().min(1),
  }),
  keyPoints: z.array(z.string().min(1)).min(3).max(5),
  whenToUse: z.string().min(1),
  tradeoffs: z.string().min(1),
  comparison: z
    .object({ head: z.tuple([z.string(), z.string(), z.string()]), rows: z.array(z.tuple([z.string(), z.string(), z.string()])).min(1) })
    .nullable(),
  references: z.array(reference).min(2).max(5),
  /** Full spoken script; when omitted, narration is derived at audio generation time. */
  narration: z.string().min(1).optional(),
});

export type Concept = z.infer<typeof conceptSchema>;
export type Reference = z.infer<typeof reference>;

const ROOT = path.join(process.cwd(), 'content', 'concepts');
const cache = new Map<Locale, Concept[]>();

/** Reads, validates and sorts every published concept for a locale. Invalid files fail the build. */
export function getConcepts(locale: Locale): Concept[] {
  const hit = cache.get(locale);
  if (hit) return hit;
  const dir = path.join(ROOT, locale);
  const items = fs
    .readdirSync(dir)
    .filter((f) => f.endsWith('.json'))
    .map((f) => {
      const raw = JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8'));
      const parsed = conceptSchema.safeParse(raw);
      if (!parsed.success) throw new Error(`Conteúdo inválido em content/concepts/${locale}/${f}: ${parsed.error.message}`);
      if (`${parsed.data.slug}.json` !== f) throw new Error(`O slug de ${f} deve ser igual ao nome do arquivo.`);
      return parsed.data;
    })
    .filter((c) => c.status === 'published')
    .sort((a, b) => a.order - b.order);
  cache.set(locale, items);
  return items;
}

export function getConcept(locale: Locale, slug: string): Concept | undefined {
  return getConcepts(locale).find((c) => c.slug === slug);
}

/** Slug of the same concept in the other locale, for the language switch and hreflang. */
export function counterpartSlug(from: Locale, to: Locale, slug: string): string | undefined {
  const c = getConcept(from, slug);
  return c ? getConcepts(to).find((o) => o.id === c.id)?.slug : undefined;
}

export function slugForId(locale: Locale, id: string): string | undefined {
  return getConcepts(locale).find((c) => c.id === id)?.slug;
}
