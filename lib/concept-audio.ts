import fs from 'node:fs';
import path from 'node:path';
import type { Locale } from './i18n';

const MANIFEST_PATH = path.join(process.cwd(), 'content', 'concepts', 'audio-manifest.json');
const AUDIO_ROOT = path.join(process.cwd(), 'public', 'audio', 'concepts');

export type AudioManifestEntry = {
  contentHash: string;
  durationSec: number;
  generatedAt: string;
};

export type AudioManifest = {
  version: 1;
  entries: Record<string, AudioManifestEntry>;
};

export function manifestKey(locale: Locale, slug: string): string {
  return `${locale}:${slug}`;
}

export function audioRelativePath(locale: Locale, slug: string): string {
  return `/audio/concepts/${locale}/${slug}.mp3`;
}

export function audioFilePath(locale: Locale, slug: string): string {
  return path.join(AUDIO_ROOT, locale, `${slug}.mp3`);
}

export function loadAudioManifest(): AudioManifest {
  if (!fs.existsSync(MANIFEST_PATH)) {
    return { version: 1, entries: {} };
  }
  const raw = JSON.parse(fs.readFileSync(MANIFEST_PATH, 'utf8')) as AudioManifest;
  if (raw.version !== 1) throw new Error(`Versão de manifesto de áudio não suportada: ${String((raw as { version?: number }).version)}`);
  return raw;
}

export function saveAudioManifest(manifest: AudioManifest): void {
  fs.mkdirSync(path.dirname(MANIFEST_PATH), { recursive: true });
  fs.writeFileSync(MANIFEST_PATH, `${JSON.stringify(manifest, null, 2)}\n`, 'utf8');
}

/** True when the MP3 is present on disk (what the static site ships). */
export function hasConceptAudio(locale: Locale, slug: string): boolean {
  return fs.existsSync(audioFilePath(locale, slug));
}

export function conceptHasAudioInManifest(locale: Locale, slug: string): boolean {
  const m = loadAudioManifest();
  return Boolean(m.entries[manifestKey(locale, slug)]);
}