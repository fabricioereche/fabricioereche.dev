/**
 * Contact form handler. No dependencies: manual validation,
 * Turnstile (siteverify) and sending through Resend via fetch.
 */

export interface ContactEnv {
  RESEND_API_KEY: string;
  TURNSTILE_SECRET_KEY: string;
  CONTACT_TO: string;
  CONTACT_FROM: string;
  CONTACT_LIMITER?: { limit: (opts: { key: string }) => Promise<{ success: boolean }> };
}

const TOPICS: Record<string, { pt: string; en: string }> = {
  software: { pt: 'Desenvolvimento de software', en: 'Software development' },
  business: { pt: 'Soluções empresariais', en: 'Business solutions' },
  ai: { pt: 'IA aplicada', en: 'Applied AI' },
  talk: { pt: 'Palestra ou evento', en: 'Talk or event' },
  other: { pt: 'Outro assunto', en: 'Something else' },
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_BODY = 20_000;

const REQUIRED_CONFIG_KEYS = ['RESEND_API_KEY', 'TURNSTILE_SECRET_KEY', 'CONTACT_TO', 'CONTACT_FROM'] as const;

/** Returns names of required env bindings that are missing or empty (values never logged). */
export function missingContactConfig(env: ContactEnv): string[] {
  const missing: string[] = [];
  for (const key of REQUIRED_CONFIG_KEYS) {
    const v = env[key];
    if (typeof v !== 'string' || !v.trim()) missing.push(key);
  }
  return missing;
}

export type ContactInput = {
  name: string;
  email: string;
  company: string;
  topic: string;
  message: string;
  consent: boolean;
  website: string;
  token: string;
  lang: 'pt' | 'en';
};

const json = (status: number, body: Record<string, unknown>) =>
  new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' } });

/** Strips line breaks and control characters (prevents email header injection). */
const oneLine = (s: string) => s.replace(/[\u0000-\u001f\u007f]+/g, ' ').trim();

export function parseInput(raw: unknown): ContactInput | null {
  if (!raw || typeof raw !== 'object') return null;
  const r = raw as Record<string, unknown>;
  const str = (k: string, max: number) => (typeof r[k] === 'string' ? (r[k] as string).trim().slice(0, max) : '');
  const input: ContactInput = {
    name: oneLine(str('name', 100)),
    email: oneLine(str('email', 200)),
    company: oneLine(str('company', 120)),
    topic: str('topic', 20),
    message: str('message', 5000),
    consent: r.consent === true,
    website: str('website', 200),
    token: str('token', 2048),
    lang: r.lang === 'en' ? 'en' : 'pt',
  };
  if (!input.name || !EMAIL_RE.test(input.email) || input.message.length < 10 || !input.consent) return null;
  if (!(input.topic in TOPICS)) input.topic = 'other';
  return input;
}

type TurnstileVerifyResponse = { success?: boolean; 'error-codes'?: string[] };

async function verifyTurnstile(token: string, secret: string, ip: string | null, fetcher: typeof fetch): Promise<boolean> {
  if (!token) {
    console.error(JSON.stringify({ event: 'turnstile_verify_failed', reason: 'missing_token' }));
    return false;
  }
  const body = new FormData();
  body.append('secret', secret);
  body.append('response', token);
  if (ip) body.append('remoteip', ip);
  const res = await fetcher('https://challenges.cloudflare.com/turnstile/v0/siteverify', { method: 'POST', body });
  if (!res.ok) {
    console.error(JSON.stringify({ event: 'turnstile_verify_failed', http_status: res.status }));
    return false;
  }
  const data = (await res.json()) as TurnstileVerifyResponse;
  if (data.success === true) return true;
  console.error(JSON.stringify({ event: 'turnstile_verify_failed', error_codes: data['error-codes'] ?? [] }));
  return false;
}

export function buildEmail(input: ContactInput, env: ContactEnv) {
  const topic = TOPICS[input.topic][input.lang];
  const lines = [
    `Nome: ${input.name}`,
    `E-mail: ${input.email}`,
    input.company ? `Empresa: ${input.company}` : null,
    `Assunto: ${topic}`,
    `Idioma do site: ${input.lang === 'pt' ? 'português' : 'inglês'}`,
    '',
    input.message,
  ].filter((l) => l !== null);
  return {
    from: env.CONTACT_FROM,
    to: [env.CONTACT_TO],
    reply_to: input.email,
    subject: oneLine(`[Site] ${topic} · ${input.name}`).slice(0, 160),
    text: lines.join('\n'),
  };
}

export async function handleContact(request: Request, env: ContactEnv, fetcher: typeof fetch = fetch): Promise<Response> {
  if (request.method !== 'POST') return json(405, { ok: false, error: 'method' });
  if (!(request.headers.get('content-type') ?? '').includes('application/json')) return json(415, { ok: false, error: 'type' });

  const configMissing = missingContactConfig(env);
  if (configMissing.length > 0) {
    console.error(JSON.stringify({ event: 'contact_config_missing', missing: configMissing }));
    return json(500, { ok: false, error: 'config' });
  }

  const ip = request.headers.get('cf-connecting-ip');
  if (env.CONTACT_LIMITER) {
    const { success } = await env.CONTACT_LIMITER.limit({ key: ip ?? 'unknown' });
    if (!success) return json(429, { ok: false, error: 'rate' });
  }

  const text = await request.text();
  if (text.length > MAX_BODY) return json(413, { ok: false, error: 'size' });
  let raw: unknown;
  try {
    raw = JSON.parse(text);
  } catch {
    return json(400, { ok: false, error: 'invalid' });
  }

  // Honeypot filled in: respond as success, but discard.
  if (raw && typeof raw === 'object' && typeof (raw as Record<string, unknown>).website === 'string' && (raw as Record<string, string>).website.trim()) {
    return json(200, { ok: true });
  }

  const input = parseInput(raw);
  if (!input) return json(400, { ok: false, error: 'invalid' });

  if (!(await verifyTurnstile(input.token, env.TURNSTILE_SECRET_KEY, ip, fetcher))) return json(403, { ok: false, error: 'captcha' });

  const res = await fetcher('https://api.resend.com/emails', {
    method: 'POST',
    headers: { authorization: `Bearer ${env.RESEND_API_KEY}`, 'content-type': 'application/json' },
    body: JSON.stringify(buildEmail(input, env)),
  });
  if (!res.ok) {
    const raw = await res.text().catch(() => '');
    let bodySummary: unknown = raw.slice(0, 500);
    try {
      bodySummary = JSON.parse(raw) as unknown;
    } catch {
      /* keep truncated text */
    }
    console.error(JSON.stringify({ event: 'resend_failed', status: res.status, body: bodySummary }));
    return json(502, { ok: false, error: 'send' });
  }
  return json(200, { ok: true });
}
