import { describe, expect, it, vi } from 'vitest';
import { buildEmail, handleContact, missingContactConfig, parseInput, type ContactEnv } from '../worker/contact';

const env: ContactEnv = {
  RESEND_API_KEY: 're_test',
  TURNSTILE_SECRET_KEY: 'secret',
  CONTACT_TO: 'fabricio@fabricioereche.dev',
  CONTACT_FROM: 'Site <fabricio@fabricioereche.dev>',
};

const valid = {
  name: 'Ana',
  email: 'ana@company.com',
  company: 'Empresa',
  topic: 'software',
  message: 'Preciso integrar o ERP ao e-commerce.',
  consent: true,
  website: '',
  token: 'tok',
  lang: 'pt',
};

const req = (body: unknown, headers: Record<string, string> = {}) =>
  new Request('https://fabricioereche.dev/api/contact', {
    method: 'POST',
    headers: { 'content-type': 'application/json', 'cf-connecting-ip': '1.2.3.4', ...headers },
    body: typeof body === 'string' ? body : JSON.stringify(body),
  });

function mockFetch({
  captcha = true,
  captchaErrorCodes,
  resend = 200,
  resendBody = '{}',
}: {
  captcha?: boolean;
  captchaErrorCodes?: string[];
  resend?: number;
  resendBody?: string;
} = {}) {
  return vi.fn(async (url: string | URL | Request) => {
    const u = String(url);
    if (u.includes('siteverify')) {
      if (captchaErrorCodes) {
        return new Response(JSON.stringify({ success: false, 'error-codes': captchaErrorCodes }));
      }
      return new Response(JSON.stringify({ success: captcha }));
    }
    if (u.includes('resend')) return new Response(resendBody, { status: resend });
    throw new Error('unexpected ' + u);
  }) as unknown as typeof fetch;
}

describe('parseInput', () => {
  it('accepts a valid payload and normalizes unknown topics', () => {
    expect(parseInput({ ...valid, topic: 'xyz' })?.topic).toBe('other');
  });
  it('rejects missing consent, bad email or short message', () => {
    expect(parseInput({ ...valid, consent: false })).toBeNull();
    expect(parseInput({ ...valid, email: 'nope' })).toBeNull();
    expect(parseInput({ ...valid, message: 'oi' })).toBeNull();
  });
  it('strips line breaks from single-line fields', () => {
    expect(parseInput({ ...valid, name: 'Ana\r\nBcc: x@y.z' })?.name).toBe('Ana Bcc: x@y.z');
  });
});

describe('buildEmail', () => {
  it('replies to the visitor and never exposes the recipient in the body', () => {
    const mail = buildEmail(parseInput(valid)!, env);
    expect(mail.reply_to).toBe('ana@company.com');
    expect(mail.to).toEqual(['fabricio@fabricioereche.dev']);
    expect(mail.subject).toBe('[Site] Desenvolvimento de software · Ana');
    expect(mail.text).toContain('Preciso integrar');
  });
});

describe('missingContactConfig', () => {
  it('lists every unset required binding', () => {
    expect(missingContactConfig({ ...env, RESEND_API_KEY: '' })).toEqual(['RESEND_API_KEY']);
    expect(missingContactConfig({ ...env, TURNSTILE_SECRET_KEY: '  ' })).toEqual(['TURNSTILE_SECRET_KEY']);
  });
  it('returns empty when all bindings are present', () => {
    expect(missingContactConfig(env)).toEqual([]);
  });
});

describe('handleContact', () => {
  it('sends the email when everything checks out', async () => {
    const f = mockFetch();
    const res = await handleContact(req(valid), env, f);
    expect(res.status).toBe(200);
    expect(f).toHaveBeenCalledTimes(2);
  });
  it('silently drops honeypot submissions', async () => {
    const f = mockFetch();
    const res = await handleContact(req({ ...valid, website: 'http://spam' }), env, f);
    expect(res.status).toBe(200);
    expect(f).not.toHaveBeenCalled();
  });
  it('rejects a failed captcha', async () => {
    const res = await handleContact(req(valid), env, mockFetch({ captcha: false }));
    expect(res.status).toBe(403);
  });
  it('logs Turnstile error-codes without changing the client response', async () => {
    const spy = vi.spyOn(console, 'error').mockImplementation(() => {});
    const res = await handleContact(
      req(valid),
      env,
      mockFetch({ captchaErrorCodes: ['missing-input-secret'] }),
    );
    expect(res.status).toBe(403);
    expect(await res.json()).toEqual({ ok: false, error: 'captcha' });
    expect(spy).toHaveBeenCalledWith(
      JSON.stringify({ event: 'turnstile_verify_failed', error_codes: ['missing-input-secret'] }),
    );
    spy.mockRestore();
  });
  it('returns config error when required bindings are missing', async () => {
    const spy = vi.spyOn(console, 'error').mockImplementation(() => {});
    const bad = { ...env, RESEND_API_KEY: '' };
    const res = await handleContact(req(valid), bad, mockFetch());
    expect(res.status).toBe(500);
    expect(await res.json()).toEqual({ ok: false, error: 'config' });
    expect(spy).toHaveBeenCalledWith(JSON.stringify({ event: 'contact_config_missing', missing: ['RESEND_API_KEY'] }));
    spy.mockRestore();
  });
  it('rejects invalid input and wrong methods', async () => {
    expect((await handleContact(req({ ...valid, consent: false }), env, mockFetch())).status).toBe(400);
    expect((await handleContact(req('{bad json'), env, mockFetch())).status).toBe(400);
    expect((await handleContact(new Request('https://x/api/contact'), env, mockFetch())).status).toBe(405);
  });
  it('applies the rate limiter', async () => {
    const limited = { ...env, CONTACT_LIMITER: { limit: async () => ({ success: false }) } };
    expect((await handleContact(req(valid), limited, mockFetch())).status).toBe(429);
  });
  it('reports provider failures as 502', async () => {
    const spy = vi.spyOn(console, 'error').mockImplementation(() => {});
    const res = await handleContact(req(valid), env, mockFetch({ resend: 500, resendBody: '{"name":"validation_error"}' }));
    expect(res.status).toBe(502);
    expect(spy).toHaveBeenCalledWith(
      JSON.stringify({ event: 'resend_failed', status: 500, body: { name: 'validation_error' } }),
    );
    spy.mockRestore();
  });
});
