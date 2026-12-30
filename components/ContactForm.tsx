'use client';

import { useEffect, useRef, useState, type FormEvent } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import type { Dictionary, Locale } from '@/lib/i18n';
import { Arrow } from './Atlas';

declare global {
  interface Window {
    turnstile?: {
      render: (el: HTMLElement, opts: Record<string, unknown>) => string;
      reset: (id?: string) => void;
    };
  }
}

const stack = 'flex flex-col gap-2.5 text-[15px] text-dim';
const SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ?? '';
const SCRIPT = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';

const CONTACT_API_ERROR: Record<string, keyof Dictionary['form']> = {
  captcha: 'errCaptcha',
  config: 'errConfig',
  invalid: 'errRequired',
};

function messageForContactApiError(status: number, errorCode: string | undefined, f: Dictionary['form']): string {
  if (status === 429) return f.errRate;
  const field = errorCode && CONTACT_API_ERROR[errorCode];
  return field ? f[field] : f.errServer;
}

type Status = 'idle' | 'sending' | 'sent';

export function ContactForm({ locale, c, f, homeHref, privacyHref }: {
  locale: Locale;
  c: Dictionary['contact'];
  f: Dictionary['form'];
  homeHref: string;
  privacyHref: string;
}) {
  const [status, setStatus] = useState<Status>('idle');
  const [error, setError] = useState('');
  const [token, setToken] = useState('');
  const widget = useRef<HTMLDivElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);
  const widgetId = useRef<string | undefined>(undefined);
  const reduce = useReducedMotion();

  // Prefills the message with what the visitor typed in the home page title block (?subject=...).
  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get('subject');
    if (q && messageRef.current && !messageRef.current.value) messageRef.current.value = q.slice(0, 200);
  }, []);

  useEffect(() => {
    if (status === 'sent' || !widget.current || !SITE_KEY) return;
    const render = () => {
      if (!window.turnstile || !widget.current || widget.current.childElementCount) return;
      widgetId.current = window.turnstile.render(widget.current, {
        sitekey: SITE_KEY,
        theme: 'dark',
        language: locale === 'pt' ? 'pt-br' : 'en',
        callback: (t: string) => setToken(t),
        'expired-callback': () => setToken(''),
        'error-callback': () => setToken(''),
      });
    };
    if (window.turnstile) {
      render();
      return;
    }
    let s = document.querySelector<HTMLScriptElement>(`script[src="${SCRIPT}"]`);
    if (!s) {
      s = document.createElement('script');
      s.src = SCRIPT;
      s.async = true;
      s.defer = true;
      document.head.appendChild(s);
    }
    s.addEventListener('load', render);
    return () => s?.removeEventListener('load', render);
  }, [status, locale]);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError('');
    const form = new FormData(e.currentTarget);
    const payload = {
      name: String(form.get('name') ?? '').trim(),
      email: String(form.get('email') ?? '').trim(),
      company: String(form.get('company') ?? '').trim(),
      topic: String(form.get('topic') ?? 'software'),
      message: String(form.get('message') ?? '').trim(),
      consent: form.get('consent') === 'on',
      website: String(form.get('website') ?? ''),
      token,
      lang: locale,
    };
    if (!payload.name || !payload.email || !payload.message || !payload.consent) return setError(f.errRequired);
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(payload.email)) return setError(f.errEmail);
    if (payload.message.length < 10) return setError(f.errMessage);
    if (!token) return setError(f.errCaptcha);

    setStatus('sending');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (res.ok) {
        setStatus('sent');
        return;
      }
      const body = (await res.json().catch(() => ({}))) as { error?: string };
      setError(messageForContactApiError(res.status, body.error, f));
    } catch {
      setError(f.errServer);
    }
    setStatus('idle');
    setToken('');
    window.turnstile?.reset(widgetId.current);
  }

  if (status === 'sent') {
    return (
      <div className="flex flex-col items-start gap-5 px-5 py-8 md:px-10 md:py-14" role="status">
        {/* A new star fixes on the chart: the ring settles onto it. */}
        <div className="flex items-center gap-4">
          <motion.span
            aria-hidden="true"
            className="relative inline-flex size-10 items-center justify-center rounded-full border border-gold-hi"
            initial={{ scale: 2.2, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={reduce ? { duration: 0 } : { duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="size-3 rounded-full bg-gold-hi" />
          </motion.span>
          <span className="chart-label text-gold">{c.ok_stamp}</span>
        </div>
        <h2 className="display mt-2 text-[44px] leading-none">{c.ok_h}</h2>
        <p className="max-w-[46ch] text-dim">{c.ok_p}</p>
        <div className="mt-2 flex flex-wrap gap-3">
          <a href={homeHref} className="btn btn-primary">{c.ok_home}</a>
          <button
            type="button"
            className="btn btn-quiet"
            onClick={() => setStatus('idle')}
          >
            {c.ok_again}
          </button>
        </div>
      </div>
    );
  }

  return (
    <form className="flex flex-col gap-7 p-5 md:p-9" onSubmit={onSubmit} noValidate>
      <div className="grid gap-5 md:grid-cols-2">
        <label className={stack}>
          {c.name} *
          <input className="field" type="text" name="name" required autoComplete="name" maxLength={100} placeholder={c.name_ph} />
        </label>
        <label className={stack}>
          {c.email} *
          <input className="field" type="email" name="email" required autoComplete="email" maxLength={200} placeholder={c.email_ph} />
        </label>
      </div>
      <label className={stack}>
        <span>
          {c.company} <span className="text-hint">({c.optional})</span>
        </span>
        <input className="field" type="text" name="company" autoComplete="organization" maxLength={120} placeholder={c.company_ph} />
      </label>
      <fieldset className="m-0 border-0 p-0">
        <legend className="mb-3 p-0 text-[15px] text-dim">{c.topic}</legend>
        <div className="flex flex-wrap gap-2">
          {c.topics.map(([id, label], i) => (
            <label key={id} className="relative">
              <input type="radio" name="topic" value={id} defaultChecked={i === 0} className="peer absolute inset-0 m-0 cursor-pointer opacity-0" />
              <span className="inline-flex min-h-11 items-center gap-3 border border-rule py-0 pr-4 pl-3 text-[15px] text-dim transition-colors before:size-2.5 before:rounded-full before:border before:border-gold-lo before:content-[''] hover:border-gold-lo peer-checked:border-gold peer-checked:text-star peer-checked:before:border-gold-hi peer-checked:before:bg-gold-hi peer-focus-visible:outline-1 peer-focus-visible:outline-offset-4 peer-focus-visible:outline-gold-hi">
                {label}
              </span>
            </label>
          ))}
        </div>
      </fieldset>
      <label className={stack}>
        {c.msg} *
        <textarea
          className="field"
          name="message"
          required
          rows={6}
          maxLength={5000}
          placeholder={c.msg_ph}
          ref={messageRef}
        />
      </label>
      {/* Honeypot: invisible to people; bots tend to fill it in. */}
      <div className="absolute -left-[10000px] size-px overflow-hidden" aria-hidden="true">
        <label>
          Website
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <div className="relative min-h-[65px]">
        {/* Sits under the widget; the Turnstile iframe covers it once painted. */}
        <p className="absolute inset-y-0 left-0 flex w-full max-w-[300px] items-center gap-3 border border-dashed border-rule px-4 text-[14px] text-hint" aria-hidden="true">
          <span className="size-1.5 rounded-full bg-gold-lo" />
          {f.verifying}
        </p>
        <div ref={widget} className="relative" />
      </div>
      <label className="flex cursor-pointer items-start gap-3 text-[15px] text-dim">
        <input type="checkbox" className="check" name="consent" required />
        <span>
          {c.consent} <a href={privacyHref}>{f.privacyLink}</a>.
        </span>
      </label>
      {error && (
        <p className="flex items-start gap-3 border border-alert px-4 py-3 text-[15px] text-alert" role="alert">
          {error}
        </p>
      )}
      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-rule pt-7">
        <p className="text-[14px] text-hint">{c.req}</p>
        <button type="submit" className="btn btn-primary min-h-14" disabled={status === 'sending'}>
          {status === 'sending' ? f.sending : c.send} <Arrow />
        </button>
      </div>
    </form>
  );
}
