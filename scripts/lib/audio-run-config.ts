import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import type { Locale } from '../../lib/i18n.js';

export type VoiceReference = { audio: string; text: string };

export type AudioRunConfig = {
  python: string;
  ffmpeg: string;
  model: string;
  torchThreads: number;
  seedBase: number;
  references: Partial<Record<Locale, VoiceReference>>;
};

const SCRIPT_ROOT = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.join(SCRIPT_ROOT, '..', '..');
const LOCAL_CONFIG = path.join(REPO_ROOT, 'scripts', 'audio-config.local.json');

function defaultPython(): string {
  const venvWin = path.join(REPO_ROOT, '.venv', 'Scripts', 'python.exe');
  const venvUnix = path.join(REPO_ROOT, '.venv', 'bin', 'python');
  if (process.env.AUDIO_PYTHON) return process.env.AUDIO_PYTHON;
  if (process.platform === 'win32' && fs.existsSync(venvWin)) return venvWin;
  if (fs.existsSync(venvUnix)) return venvUnix;
  return process.platform === 'win32' ? 'python' : 'python3';
}

function envReference(locale: Locale): VoiceReference | undefined {
  const prefix = locale === 'pt' ? 'AUDIO_REF_PT' : 'AUDIO_REF_EN';
  const audio = process.env[`${prefix}_PATH`];
  const text = process.env[`${prefix}_TEXT`];
  if (audio && text) return { audio, text };
  return undefined;
}

export function loadAudioRunConfig(): AudioRunConfig {
  let file: Partial<AudioRunConfig> = {};
  if (fs.existsSync(LOCAL_CONFIG)) {
    file = JSON.parse(fs.readFileSync(LOCAL_CONFIG, 'utf8')) as Partial<AudioRunConfig>;
  }

  const references: Partial<Record<Locale, VoiceReference>> = {
    ...file.references,
  };
  const ptEnv = envReference('pt');
  const enEnv = envReference('en');
  if (ptEnv) references.pt = ptEnv;
  if (enEnv) references.en = enEnv;

  return {
    python: (file.python && file.python.length > 0 ? file.python : undefined) ?? defaultPython(),
    ffmpeg: process.env.AUDIO_FFMPEG ?? file.ffmpeg ?? 'ffmpeg',
    model: file.model ?? 'Qwen/Qwen3-TTS-12Hz-0.6B-Base',
    torchThreads: file.torchThreads ?? 8,
    seedBase: file.seedBase ?? 10,
    references,
  };
}

export function resolveVoiceReference(config: AudioRunConfig, locale: Locale): VoiceReference {
  const ref = config.references[locale] ?? (locale === 'en' ? config.references.pt : undefined);
  if (!ref?.audio || !ref.text) {
    throw new Error(
      `Referência de voz ausente para ${locale}. Configure scripts/audio-config.local.json (veja audio-config.example.json) ou AUDIO_REF_${locale === 'pt' ? 'PT' : 'EN'}_PATH e _TEXT.`,
    );
  }
  const audioPath = path.isAbsolute(ref.audio) ? ref.audio : path.join(REPO_ROOT, ref.audio);
  if (!fs.existsSync(audioPath)) {
    throw new Error(`Arquivo de referência não encontrado: ${audioPath}`);
  }
  return { audio: audioPath, text: ref.text };
}

export const qwenLanguage: Record<Locale, string> = {
  pt: 'Portuguese',
  en: 'English',
};

export function repoRoot(): string {
  return REPO_ROOT;
}