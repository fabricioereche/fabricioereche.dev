import type { Concept } from './concepts';
import type { Locale } from './i18n';
import { applyPtPronunciation } from './pt-pronunciation';

/** Optional full narration override on a concept card (`narration` in JSON). */
export function narrationText(concept: Concept, locale: Locale): string {
  if (concept.narration) return concept.narration.trim();
  return deriveNarration(concept, locale);
}

function deriveNarration(c: Concept, locale: Locale): string {
  const parts: string[] = [c.title, c.hook, c.diagram.alt];

  if (c.comparison) {
    const [h0, h1, h2] = c.comparison.head;
    if (locale === 'pt') {
      parts.push(`${h0}: comparando ${h1} e ${h2}.`);
    } else {
      parts.push(`${h0}: comparing ${h1} and ${h2}.`);
    }
    for (const [row, a, b] of c.comparison.rows) {
      parts.push(`${row}. ${h1}: ${a}. ${h2}: ${b}.`);
    }
  }

  parts.push(...c.keyPoints.map((p) => sanitizeForSpeech(p)));
  const whenLabel = locale === 'pt' ? 'Quando usar' : 'When to use';
  const tradeLabel = locale === 'pt' ? 'Trade-offs' : 'Trade-offs';
  parts.push(`${whenLabel}: ${sanitizeForSpeech(c.whenToUse)}`);
  parts.push(`${tradeLabel}: ${sanitizeForSpeech(c.tradeoffs)}`);

  return parts.map(sanitizeForSpeech).filter(Boolean).join(' ');
}

/** Strips characters that read poorly aloud while keeping meaning. */
export function sanitizeForSpeech(text: string): string {
  return text
    .replace(/`[^`]*`/g, '')
    .replace(/\[[^\]]*\]\([^)]*\)/g, (m) => m.replace(/\[[^\]]*\]\([^)]*\)/, ''))
    .replace(/https?:\/\/\S+/g, '')
    .replace(/[·•]/g, ', ')
    .replace(/[“”«»]/g, '')
    .replace(/[—–]/g, ', ')
    .replace(/\s+/g, ' ')
    .trim();
}

/** Sentence chunks for TTS (one synthesis call per sentence). */
export function splitIntoSentences(text: string): string[] {
  const normalized = text.replace(/\s+/g, ' ').trim();
  if (!normalized) return [];
  const raw = normalized.match(/[^.!?…]+[.!?…]+|[^.!?…]+$/g);
  const sentences = (raw ?? [normalized]).map((s) => s.trim()).filter((s) => s.length > 0);
  return sentences.length ? sentences : [normalized];
}

export function sentencesForConcept(concept: Concept, locale: Locale): string[] {
  const full = narrationText(concept, locale);
  return splitIntoSentences(full);
}

/**
 * Expands symbols and terse notation for TTS (slashes, URL paths, fractions, modulo).
 * Applied to both locales before PT pronunciation mapping.
 */
export function expandSpeechPatterns(text: string, locale: Locale): string {
  let out = text;

  if (locale === 'pt') {
    out = out.replace(/\bhash\s*%\s*N\b/gi, 'hash módulo ene');
    out = out.replace(/\b1\/N\b/g, 'um enésimo');
  } else {
    out = out.replace(/\bhash\s*%\s*N\b/gi, 'hash modulo N');
    out = out.replace(/\b1\/N\b/g, 'one Nth');
  }

  const pathSegment = (segment: string): string => {
    const lower = segment.toLowerCase();
    if (locale === 'pt') {
      if (lower === 'api') return 'barra á pi í';
      if (lower === 'static') return 'barra státic';
      return `barra ${segment}`;
    }
    if (lower === 'api') return 'slash API';
    if (lower === 'static') return 'slash static';
    return `slash ${segment}`;
  };
  out = out.replace(/(?<![A-Za-z0-9])\/([a-z][a-z0-9_-]*)/gi, (_m, segment: string) => pathSegment(segment));

  const slashJoin = locale === 'pt' ? ' ou ' : ' or ';
  out = out.replace(/\b([A-Za-z][A-Za-z0-9]*)\/([A-Za-z][A-Za-z0-9.]*)\b/g, (full, left: string, right: string) => {
    if (/^\d/.test(right)) return full;
    return `${left}${slashJoin}${right}`;
  });

  return out;
}

/** Text sent to TTS (Portuguese pronunciation map applied; never used on the site). */
export function ttsTextForConcept(concept: Concept, locale: Locale): string {
  const raw = narrationText(concept, locale);
  const expanded = expandSpeechPatterns(raw, locale);
  if (locale !== 'pt') return expanded;
  return applyPtPronunciation(expanded);
}

export function ttsSentencesForConcept(concept: Concept, locale: Locale): string[] {
  return splitIntoSentences(ttsTextForConcept(concept, locale));
}