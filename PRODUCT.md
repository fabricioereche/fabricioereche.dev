# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Primary:** people at companies in Brazil, the US and Europe who decide whether to hire an outside technology consultant. They arrive with a business problem (an idea to get off paper, systems that grew too big, AI to put to real work) and need to judge quickly whether Fabricio can solve it.
- **Secondary:** software engineers who read the Concepts cards (short engineering explainers) between meetings or to back a point in a technical review.

## Product Purpose

The personal site of Fabricio Reche, an independent technology consultant and tech lead with 17+ years in software. It exists to turn the right visitors into conversations.

Success means:
- **Contact requests:** visitors send the contact form or ask to schedule a conversation.
- **Credibility:** the Concepts cards and the work history show real expertise, so visitors trust him before they reach out.

Talk and event invitations are welcome (there is a talks section and a contact topic for them) but are not a primary success measure.

## Positioning

One person who designs the solution, writes and reviews the code, and leads the team that delivers it, and who starts from the business rather than the stack. Engagements end with knowledge left in the client's team, not dependence on the consultant.

## Operating Context

- Bilingual: Portuguese at `/` and English at `/en/`, with matching routes (`/contact`, `/concepts`, `/concepts/[slug]`, `/privacy`).
- Engagement formats: Diagnosis, Project, Ongoing (recurring hours as tech lead or technical advisor).
- Process: Listen, Diagnose, Build, Transfer.
- Services: Software development, Enterprise solutions, Applied AI.
- Concepts: one topic per card, with a diagram, the key points and the trade-off; content lives in `content/concepts/{pt,en}/` as JSON validated with Zod.
- Contact goes through a form at `/contact` (Turnstile anti-bot, rate limit, email via Resend).

## Capabilities and Constraints

- Next.js 16 App Router with static export (`output: 'export'`), hosted on Cloudflare Workers; a Worker handles only `POST /api/contact`.
- The site must stay light and static: no heavy client-side extras or server-side features beyond the contact Worker.
- Portuguese and English must stay in step: every page and every piece of copy exists in both languages (copy lives in `lib/i18n.ts`).
- Analytics, if enabled, are cookieless (Cloudflare Web Analytics).
- The talks calendar is not populated yet; the section currently invites organizers to get in touch.

## Brand Commitments

- Name: Fabricio Reche; domain fabricioereche.dev.
- Voice: direct, plain and confident; first person. Stated principles: "Simple before clever", "Business before stack", "Knowledge stays with the team".
- The current technical-drawing presentation (sheets, title block, revision table) is the incumbent look, not a binding commitment.

## Evidence on Hand

- Work history from 2008 to 2026 (revision table in `lib/i18n.ts`), including SteepRock (US) tech lead work with an architecture migration that made loading about 60% faster.
- Published Concepts cards: load balancer strategies, gRPC vs REST/HTTP, OSI model (`content/concepts/`).
- No testimonials, client logos, case studies or talk recordings exist. Future work must not invent proof of any kind: no testimonials, logos, figures or case studies that are not supplied.

## Product Principles

1. Lead with the visitor's business problem, then show the technical depth behind it.
2. Earn trust with real evidence (history, Concepts) and never with invented proof.
3. Make starting a conversation easy from anywhere on the site.
4. Treat Portuguese and English as equals.
5. Keep it simple and fast: the site itself should reflect "simple before clever".
