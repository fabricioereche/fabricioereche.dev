import { createHash } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';

export type PronunciationEntry = {
  match: string;
  spoken: string;
  caseSensitive?: boolean;
};

export type PronunciationDictionary = {
  version: 1;
  entries: PronunciationEntry[];
};

const DICT_PATH = path.join(process.cwd(), 'content', 'concepts', 'pt-pronunciation.json');

let cached: { dict: PronunciationDictionary; digest: string } | null = null;

function escapeRegExp(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

export function loadPtPronunciationDictionary(): PronunciationDictionary {
  const raw = JSON.parse(fs.readFileSync(DICT_PATH, 'utf8')) as PronunciationDictionary;
  if (raw.version !== 1) throw new Error(`Unsupported pt-pronunciation.json version: ${String((raw as { version?: number }).version)}`);
  return raw;
}

/** SHA-256 of the dictionary file (included in audio content hashes). */
export function ptPronunciationDigest(): string {
  if (cached) return cached.digest;
  return createHash('sha256').update(fs.readFileSync(DICT_PATH)).digest('hex');
}

function sortedEntries(dict: PronunciationDictionary): PronunciationEntry[] {
  return [...dict.entries].sort((a, b) => b.match.length - a.match.length);
}

/**
 * Applies Brazilian Portuguese phonetic spellings for TTS only (whole-word, case-aware).
 */
export function applyPtPronunciation(text: string, dict: PronunciationDictionary = loadPtPronunciationDictionary()): string {
  let out = text;
  for (const entry of sortedEntries(dict)) {
    const boundaryBefore = entry.match.startsWith('.') ? '' : '\\b';
    const boundaryAfter = entry.match.endsWith('.') ? '' : '\\b';
    const flags = entry.caseSensitive ? 'g' : 'gi';
    const pattern = new RegExp(`${boundaryBefore}${escapeRegExp(entry.match)}${boundaryAfter}`, flags);
    out = out.replace(pattern, entry.spoken);
  }
  return out;
}