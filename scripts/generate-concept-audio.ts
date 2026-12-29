/**
 * Generates concept narration MP3s with Qwen3-TTS (local Python worker).
 * Usage: npm run audio:generate [-- --dry-run] [-- --force] [-- --slug=osi-model] [-- --lang=pt]
 */
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { getConcepts } from '../lib/concepts.js';
import {
  audioFilePath,
  loadAudioManifest,
  manifestKey,
  saveAudioManifest,
  type AudioManifest,
} from '../lib/concept-audio.js';
import type { Locale } from '../lib/i18n.js';
import { ttsSentencesForConcept } from '../lib/narration.js';
import { ptPronunciationDigest } from '../lib/pt-pronunciation.js';
import { loadAudioRunConfig, qwenLanguage, repoRoot, resolveVoiceReference } from './lib/audio-run-config.js';
import { TtsWorker } from './lib/tts-worker.js';

const SCRIPT_DIR = path.dirname(fileURLToPath(import.meta.url));
const locales: Locale[] = ['pt', 'en'];

type Cli = { dryRun: boolean; force: boolean; slug?: string; lang?: Locale };

function parseCli(argv: string[]): Cli {
  let dryRun = false;
  let force = false;
  let slug: string | undefined;
  let lang: Locale | undefined;
  for (const a of argv) {
    if (a === '--dry-run') dryRun = true;
    else if (a === '--force') force = true;
    else if (a.startsWith('--slug=')) slug = a.slice('--slug='.length);
    else if (a.startsWith('--lang=')) {
      const v = a.slice('--lang='.length);
      if (v === 'pt' || v === 'en') lang = v;
      else throw new Error('--lang must be pt or en');
    }
  }
  return { dryRun, force, slug, lang };
}

function contentHash(locale: Locale, slug: string, sentences: string[], pronDigest: string): string {
  const payload = `${locale}\n${slug}\n${pronDigest}\n${sentences.join('\n')}`;
  return createHash('sha256').update(payload, 'utf8').digest('hex');
}

function runFfmpeg(config: { ffmpeg: string }, args: string[]): void {
  const r = spawnSync(config.ffmpeg, args, {
    encoding: 'utf8',
    windowsHide: true,
    maxBuffer: 16 * 1024 * 1024,
  });
  if (r.error) {
    throw new Error(`ffmpeg could not be executed: ${r.error.message}`);
  }
  if (r.status !== 0) {
    throw new Error(`ffmpeg failed (${r.status}): ${r.stderr || r.stdout}`);
  }
}

function ensurePauseWav(tmpDir: string, ffmpeg: string): string {
  const pausePath = path.join(tmpDir, '_pause.wav');
  if (!fs.existsSync(pausePath)) {
    runFfmpeg(
      { ffmpeg },
      ['-y', '-f', 'lavfi', '-i', 'anullsrc=r=24000:cl=mono', '-t', '0.35', pausePath],
    );
  }
  return pausePath;
}

function normalizeSentenceWav(ffmpeg: string, input: string, output: string): void {
  runFfmpeg({ ffmpeg }, ['-y', '-i', input, '-ar', '24000', '-ac', '1', output]);
}

function concatAndEncodeMp3(
  ffmpeg: string,
  sentenceWavs: string[],
  pauseWav: string,
  tmpDir: string,
  outMp3: string,
): number {
  const listPath = path.join(tmpDir, 'concat.txt');
  const lines: string[] = [];
  const normalized: string[] = [];
  const tmpNorm = path.join(tmpDir, 'norm');
  fs.mkdirSync(tmpNorm, { recursive: true });
  sentenceWavs.forEach((wav, i) => {
    const norm = path.join(tmpNorm, `n${i}.wav`);
    normalizeSentenceWav(ffmpeg, wav, norm);
    normalized.push(norm);
    lines.push(`file '${norm.replace(/'/g, "'\\''")}'`);
    if (i < sentenceWavs.length - 1) {
      lines.push(`file '${pauseWav.replace(/'/g, "'\\''")}'`);
    }
  });
  fs.writeFileSync(listPath, `${lines.join('\n')}\n`, 'utf8');

  runFfmpeg(
    { ffmpeg },
    [
      '-y',
      '-f',
      'concat',
      '-safe',
      '0',
      '-i',
      listPath,
      '-af',
      'loudnorm=I=-16:TP=-1.5:LRA=11',
      '-codec:a',
      'libmp3lame',
      '-b:a',
      '64k',
      '-ac',
      '1',
      outMp3,
    ],
  );

  const probe = spawnSync(ffmpeg, ['-i', outMp3, '-f', 'null', '-'], { encoding: 'utf8' });
  const match = (probe.stderr ?? '').match(/Duration: (\d+):(\d+):(\d+)\.(\d+)/);
  if (!match) return 0;
  const h = Number(match[1]);
  const m = Number(match[2]);
  const s = Number(match[3]);
  const cs = Number(match[4].padEnd(2, '0').slice(0, 2));
  return h * 3600 + m * 60 + s + cs / 100;
}

function seedForSentence(seedBase: number, slug: string, index: number): number {
  let h = 0;
  const key = `${slug}:${index}`;
  for (let i = 0; i < key.length; i++) h = (h * 31 + key.charCodeAt(i)) | 0;
  return seedBase + Math.abs(h % 10_000);
}

async function processConcept(
  worker: TtsWorker,
  locale: Locale,
  slug: string,
  cli: Cli,
  config: ReturnType<typeof loadAudioRunConfig>,
  manifest: AudioManifest,
): Promise<boolean> {
  const concepts = getConcepts(locale);
  const concept = concepts.find((c) => c.slug === slug);
  if (!concept) {
    console.warn(`Skipping ${locale}:${slug} (not published or missing).`);
    return false;
  }

  const pronDigest = locale === 'pt' ? ptPronunciationDigest() : '';
  const sentences = ttsSentencesForConcept(concept, locale);
  const hash = contentHash(locale, slug, sentences, pronDigest);
  const key = manifestKey(locale, slug);
  const prev = manifest.entries[key];
  const outMp3 = audioFilePath(locale, slug);

  if (!cli.force && prev?.contentHash === hash && fs.existsSync(outMp3)) {
    console.log(`OK  ${key} (unchanged)`);
    return false;
  }

  console.log(`GEN ${key} (${sentences.length} sentences)`);
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'concept-audio-'));
  const sentenceWavs: string[] = [];

  try {
    for (let i = 0; i < sentences.length; i++) {
      const outWav = path.join(tmpDir, `s${i}.wav`);
      const id = `${key}:${i}`;
      await worker.generate(id, sentences[i], seedForSentence(config.seedBase, slug, i), outWav);
      sentenceWavs.push(outWav);
    }

    fs.mkdirSync(path.dirname(outMp3), { recursive: true });
    const pauseWav = ensurePauseWav(tmpDir, config.ffmpeg);
    const durationSec = concatAndEncodeMp3(config.ffmpeg, sentenceWavs, pauseWav, tmpDir, outMp3);

    manifest.entries[key] = {
      contentHash: hash,
      durationSec: Math.round(durationSec * 10) / 10,
      generatedAt: new Date().toISOString().slice(0, 10),
    };
    return true;
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
}

async function main(): Promise<void> {
  const cli = parseCli(process.argv.slice(2));
  const config = loadAudioRunConfig();
  const workerScript = path.join(
    SCRIPT_DIR,
    'tts',
    cli.dryRun ? 'mock_tts_worker.py' : 'qwen_tts_worker.py',
  );

  if (cli.dryRun) {
    console.log('Dry-run mode: mock worker (no Qwen3-TTS).');
  }

  const manifest = loadAudioManifest();
  const worker = new TtsWorker(config.python, workerScript);
  let changed = false;
  let workerReady = false;

  try {
    for (const locale of locales) {
      if (cli.lang && cli.lang !== locale) continue;
      const voicePayload = cli.dryRun
        ? { refAudio: 'dry-run', refText: 'dry-run', language: qwenLanguage[locale] }
        : (() => {
            const ref = resolveVoiceReference(config, locale);
            return { refAudio: ref.audio, refText: ref.text, language: qwenLanguage[locale] };
          })();

      if (!workerReady) {
        await worker.init({
          model: config.model,
          torchThreads: config.torchThreads,
          ...voicePayload,
        });
        workerReady = true;
      } else {
        await worker.setVoice(voicePayload);
      }

      const slugs = getConcepts(locale)
        .map((c) => c.slug)
        .filter((s) => !cli.slug || cli.slug === s);

      for (const slug of slugs) {
        const did = await processConcept(worker, locale, slug, cli, config, manifest);
        if (did) changed = true;
      }
    }
  } finally {
    await worker.shutdown();
  }

  if (changed) {
    saveAudioManifest(manifest);
    console.log('Updated manifest at content/concepts/audio-manifest.json');
  } else {
    console.log('No new audio generated.');
  }
}

main().catch((e) => {
  console.error(e instanceof Error ? e.message : e);
  process.exit(1);
});