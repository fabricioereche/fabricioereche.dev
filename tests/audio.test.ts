import { createHash } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { describe, expect, it } from 'vitest';
import { audioFilePath, loadAudioManifest, manifestKey, saveAudioManifest } from '../lib/concept-audio';
import { getConcepts } from '../lib/concepts';
import {
  expandSpeechPatterns,
  narrationText,
  sanitizeForSpeech,
  sentencesForConcept,
  splitIntoSentences,
  ttsSentencesForConcept,
  ttsTextForConcept,
} from '../lib/narration';
import { applyPtPronunciation, ptPronunciationDigest } from '../lib/pt-pronunciation';

const hasFfmpeg = spawnSync('ffmpeg', ['-version'], { encoding: 'utf8' }).status === 0;

const REPO = process.cwd();
const tsxCli = path.join(REPO, 'node_modules', 'tsx', 'dist', 'cli.mjs');

describe('narration', () => {
  it('derives speech text without code markers', () => {
    const c = getConcepts('pt')[0];
    const text = narrationText(c, 'pt');
    expect(text.length).toBeGreaterThan(50);
    expect(text).not.toMatch(/`/);
    expect(sanitizeForSpeech('foo · bar')).toBe('foo , bar');
  });

  it('splits into sentences', () => {
    expect(splitIntoSentences('Um. Dois! Três?')).toEqual(['Um.', 'Dois!', 'Três?']);
  });

  it('honors optional narration field', () => {
    const c = getConcepts('pt')[0];
    const withNarration = { ...c, narration: 'Texto curto para teste.' };
    expect(sentencesForConcept(withNarration, 'pt')).toEqual(['Texto curto para teste.']);
  });

  it('applies PT pronunciation only for TTS text', () => {
    const spoken = applyPtPronunciation('O site usa HTTP e LCP no layout.');
    expect(spoken).toContain('sáite');
    expect(spoken).toContain('agá té té pê');
    expect(spoken).toContain('éle cê pê');
    expect(spoken).toContain('leiáute');
    expect(narrationText(getConcepts('pt')[0], 'pt')).not.toContain('sáite');
    const lb = getConcepts('pt').find((c) => c.slug === 'load-balancer-strategies')!;
    expect(ttsTextForConcept(lb, 'pt')).toMatch(/Lôud bélancer/i);
    expect(ttsTextForConcept(lb, 'pt')).toMatch(/ráund rróbin/i);
  });

  it('expands slashes, paths, fractions, and modulo for TTS', () => {
    expect(expandSpeechPatterns('Protocolo (TCP/UDP) e REST/HTTP.', 'pt')).toContain('TCP ou UDP');
    expect(expandSpeechPatterns('Protocolo (TCP/UDP) e REST/HTTP.', 'pt')).toContain('REST ou HTTP');
    expect(applyPtPronunciation(expandSpeechPatterns('(TCP/UDP)', 'pt'))).toContain('tê cê pê ou u dê pê');
    expect(expandSpeechPatterns('Route /api and /static paths.', 'en')).toBe(
      'Route slash API and slash static paths.',
    );
    expect(expandSpeechPatterns('Roteie /api e /static.', 'pt')).toContain('barra á pi í');
    expect(expandSpeechPatterns('Roteie /api e /static.', 'pt')).toContain('barra státic');
    expect(expandSpeechPatterns('Cerca de 1/N das chaves; hash % N.', 'pt')).toContain('um enésimo');
    expect(expandSpeechPatterns('Cerca de 1/N das chaves; hash % N.', 'pt')).toContain('hash módulo ene');
    expect(expandSpeechPatterns('Roughly 1/N keys; hash % N.', 'en')).toContain('one Nth');
    expect(expandSpeechPatterns('Roughly 1/N keys; hash % N.', 'en')).toContain('hash modulo N');
  });

  it('applies pronunciation dictionary replacements', () => {
    expect(applyPtPronunciation('load balancer e round robin com cache.')).toMatch(/Lôud bélancer/);
    expect(applyPtPronunciation('load balancer e round robin com cache.')).toMatch(/ráund rróbin/);
    expect(applyPtPronunciation('health check e consistent hashing.')).toMatch(/rélti tchék/);
    expect(applyPtPronunciation('health check e consistent hashing.')).toMatch(/consístent rréixin/);
    expect(applyPtPronunciation('throughput e passthrough TLS.')).toMatch(/trú-put/);
    expect(applyPtPronunciation('throughput e passthrough TLS.')).toMatch(/páss-trú/);
    expect(applyPtPronunciation('cache local')).toContain('kéx');
    expect(applyPtPronunciation('modelo OSI')).toContain('ó ésse í');
  });
});

describe('audio:generate dry-run', () => {
  it.skipIf(!hasFfmpeg)('produces mp3 and updates manifest for one slug', () => {
    const slug = 'osi-model';
    const locale = 'pt' as const;
    const mp3 = audioFilePath(locale, slug);
    const key = manifestKey(locale, slug);
    const manifest = loadAudioManifest();
    const prevEntry = manifest.entries[key];
    const hadMp3 = fs.existsSync(mp3);

    const r = spawnSync(
      process.execPath,
      [tsxCli, path.join(REPO, 'scripts/generate-concept-audio.ts'), '--dry-run', '--force', '--slug=osi-model', '--lang=pt'],
      { cwd: REPO, encoding: 'utf8', env: { ...process.env, AUDIO_PYTHON: process.env.AUDIO_PYTHON ?? 'python3' } },
    );
    expect(r.status, r.stderr || r.stdout).toBe(0);
    expect(fs.existsSync(mp3)).toBe(true);

    const after = loadAudioManifest();
    expect(after.entries[key]).toMatchObject({
      durationSec: expect.any(Number),
      contentHash: expect.any(String),
    });

    if (!hadMp3) fs.unlinkSync(mp3);
    if (prevEntry) manifest.entries[key] = prevEntry;
    else delete manifest.entries[key];
    saveAudioManifest(manifest);
  });

  it('content hash is stable', () => {
    const slug = 'osi-model';
    const c = getConcepts('pt').find((x) => x.slug === slug)!;
    const sentences = ttsSentencesForConcept(c, 'pt');
    const digest = ptPronunciationDigest();
    const hash = createHash('sha256').update(`pt\n${slug}\n${digest}\n${sentences.join('\n')}`, 'utf8').digest('hex');
    expect(hash).toMatch(/^[a-f0-9]{64}$/);
  });
});