# fabricioereche.dev

Personal site of Fabricio Reche: technology consulting, with a **Concepts** section (short engineering explainers) in Portuguese and English.

## Stack

| Layer | Choice |
|---|---|
| Framework | Next.js 16 (App Router) + TypeScript, **static export** (`output: 'export'`) |
| Styling | Tailwind CSS v4 (tokens in `app/globals.css`, `@theme` block) |
| Motion | Motion (`motion/react`), respecting `prefers-reduced-motion` |
| Fonts | Barlow, Barlow Condensed and Barlow Semi Condensed via `@fontsource` (self-hosted) |
| Content | One JSON file per concept in `content/concepts/{pt,en}/`, validated with Zod at build time |
| Hosting | Cloudflare Workers (static assets + a Worker for `/api/contact`) |
| Form | Turnstile (anti-bot) + per-IP rate limit + Resend (email delivery) |
| Tests | Vitest (Worker and content) and Playwright (main flows) |

## Structure

```
app/
  (pt)/            Portuguese pages: /, /contact, /concepts, /concepts/[slug], /privacy
  (en)/en/         English pages:    /en, /en/contact, /en/concepts, /en/concepts/[slug], /en/privacy
  global-not-found.tsx, sitemap.ts, robots.ts, globals.css
components/        pages and components (HomePage, ConceptPage, ContactForm, HeroDrawing…)
content/concepts/  concepts (pt/ and en/)
lib/               i18n (copy and routes), concepts (loading + Zod), seo, og (share images)
worker/            Cloudflare Worker: serves the site and handles POST /api/contact
tests/             unit (Vitest) and e2e (Playwright)
```

## Development

```bash
npm install
npm run dev          # http://localhost:3000 (Turnstile in test mode)
npm run lint
npm run typecheck
npm test             # Vitest
npm run build        # generates out/
npm run test:e2e     # Playwright against the build (run npm run build first)
npm run preview      # build + wrangler dev: site + /api/contact together, as in production
```

To test the form with `npm run preview`, copy `.dev.vars.example` to `.dev.vars` (it already includes the Turnstile test secret key) and add a Resend key.

## Publishing a new concept

1. Create `content/concepts/pt/<slug>.json` and `content/concepts/en/<slug>.json` with the **same `id`**. The file name must match the `slug`.
2. Use an existing concept as a template. The schema lives in `lib/concepts.ts`: 3 to 5 key points and 2 to 5 references, and `comparison` is only filled in for comparison concepts.
3. To point to another concept in the references, use `{ "title": "...", "source": "...", "concept": "<id>" }`.
4. `status: "draft"` keeps the concept off the site. `publishedAt` takes a date in `YYYY-MM-DD` format.
5. Run `npm test && npm run build`. If any field is wrong, the build fails and tells you which file to fix.

The site copy (home, contact, labels) lives in `lib/i18n.ts`.

Optional field **`narration`** in a concept JSON overrides the spoken script used for audio. When omitted, the generator builds a readable version from the card (without code or URLs).

## Concept audio (local generation)

Narration uses **Qwen3-TTS** (`qwen-tts`, Python) with voice cloning from your own reference recording. Generation runs only on your machine; CI and deploy ship whatever MP3 files are committed under `public/audio/concepts/`.

### One-time setup on Windows 11 (CPU)

1. Install [Python 3.11](https://www.python.org/downloads/) and [ffmpeg](https://ffmpeg.org/) (on your PATH).
2. From the repository root:

```bash
python -m venv .venv
.venv\Scripts\activate
pip install -U pip qwen-tts soundfile torch
```

3. Record **8–12 s** of natural speech in Brazilian Portuguese (and optionally English) as mono WAV, quiet room, no background music. Write down the **word-for-word** transcript.
4. Copy `scripts/audio-config.example.json` to `scripts/audio-config.local.json` (gitignored) and set `references.pt.audio` / `references.pt.text` (and `en` if you have one). Alternatively use `AUDIO_REF_PT_PATH`, `AUDIO_REF_PT_TEXT`, `AUDIO_REF_EN_PATH`, and `AUDIO_REF_EN_TEXT`. If English reference is missing, the PT reference is used.
5. Keep WAV files outside git, for example in `scripts/voice-references/` (also gitignored).

### Generate or refresh MP3 files

```bash
npm install
npm run audio:generate              # only changed concepts (manifest hash)
npm run audio:generate -- --force   # regenerate all
npm run audio:generate -- --slug=osi-model --lang=pt
npm run audio:generate -- --dry-run # mock worker (no model)
```

Output: `public/audio/concepts/{pt|en}/{slug}.mp3` and `content/concepts/audio-manifest.json`. Commit the MP3s and manifest together with the concept.

For Portuguese, loanwords and acronyms are rewritten for TTS only via `content/concepts/pt-pronunciation.json` (the site copy is unchanged). Extend that file when Whisper shows a mispronunciation.

## Deploying to Cloudflare

### 1. Domain
- The `fabricioereche.dev` domain must be in your Cloudflare account.
- `wrangler.jsonc` already declares the domain as the Worker's *custom domain*.
- For `www`, create a redirect rule (*Rules → Redirect Rules*) from `www.fabricioereche.dev/*` to `https://fabricioereche.dev/$1`.

### 2. Worker secrets
Use **encrypted Secrets** for keys and the inbox address — not dashboard plain-text variables. Every `wrangler deploy` (including Workers Builds) uploads `vars` from `wrangler.jsonc` and can **replace or remove** plain-text variables you only set in the dashboard, which silently breaks `/api/contact` (the UI may show a captcha error while logs show Turnstile `missing-input-secret`).

Set secrets from the terminal (recommended) or as Secrets in the dashboard:

```bash
npx wrangler secret put RESEND_API_KEY        # Resend key (Sending access, fabricioereche.dev domain)
npx wrangler secret put TURNSTILE_SECRET_KEY  # Turnstile widget secret key
npx wrangler secret put CONTACT_TO            # fabricio@fabricioereche.dev
```

`CONTACT_FROM` is a plain variable in `wrangler.jsonc` (safe across deploys). The Turnstile *site key* is public and lives in `.env.production`.

When debugging production, run `npx wrangler tail` (or Workers Logs in the dashboard) and look for structured JSON lines: `contact_config_missing` (lists binding **names** only), `turnstile_verify_failed` (`error_codes` from Cloudflare), or `resend_failed` (`status` and API error body).

### 3. Automatic deploy on every push
In *Workers & Pages → Create → Import a repository*, connect this repository and configure:
- **Build command:** `npm run build`
- **Deploy command:** `npx wrangler deploy`

To deploy manually: `npm run deploy` (after `npx wrangler login`).

### 4. Email
- **Resend:** verify the `fabricioereche.dev` domain. DKIM goes in `resend._domainkey`, and the return-path MX and SPF in `send.fabricioereche.dev`.
- **Cloudflare Email Routing:** forward `fabricio@fabricioereche.dev` to your inbox.
- **DMARC:** create a TXT record at `_dmarc.fabricioereche.dev` with the value `v=DMARC1; p=none; rua=mailto:fabricio@fabricioereche.dev`.

### 5. Analytics (optional)
Enable Cloudflare *Web Analytics* for the domain, copy the token and set `NEXT_PUBLIC_CF_BEACON_TOKEN` in the build variables. Analytics are cookieless.
