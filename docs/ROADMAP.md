# Roadmap & decisions

Keep this file current: update the status column and decision log whenever work lands.
Last updated: 2026-12-11 (redesign steps 1–4 done; only the cinematic hero remains, waiting for the filmmaker's shots).

## Goal

Show the filmmaker's work and win new commissions — from businesses *and* individuals with a story
(e.g. an artist or a collector who wants their story filmed). A strong, scalable structure first; placeholder
content is replaced later. Heavy use of short video must not hurt loading.

## Phases

| #  | Phase                    | Status        | Scope / outcome |
| -- | ------------------------ | ------------- | --------------- |
| 1  | Foundation               | ✅ Done        | `features/`+`shared/` structure, pluggable contact handlers, Vitest, CI, dead code removed |
| 2  | Media engine             | ✅ Done *(real Bunny playback unverified — needs a Bunny library)* | `VideoLoop`, `StreamPlayer`, playback limiter, viewer preferences, `bunny:<id>` refs, performance budget |
| —  | Hosting stack & database | ✅ Done (pulled forward from 6) | PostgreSQL (Neon) via `DATABASE_URL` replaces Prisma/SQLite; host-neutral build; `DEPLOYMENT.md`; portability test |
| 3  | i18n                     | ✅ Done *(French is a draft needing native review; Arabic prepared, not enabled)* | `/en` `/fr` URLs, `/` redirect, UI messages, French content, per-language CMS fields, language switcher, hreflang + sitemap, RTL-ready layout, contact errors/locale in your language |
| 4  | Content model & CMS      | ✅ Done *(real Sanity not yet verified — see TESTING)* | Data layer split per feature (`cmsFetch`), photo-series model (no page yet), awards band / "how I work" steps / SEO keywords & sharing image editable, branded + organised Studio, secret-link draft preview, fake-Sanity test tool |
| 5  | Sections & design        | 🟡 **Redesign steps 1–4 done** (plan: `.notes/design/redesign-research.md`) — only the cinematic hero is left | Done: orbit hero foundation (U12–U13), step 1 type + colour (U14), step 2 films list + "screening room" film page + commission story (U15), step 3 point of view (no fake numbers), three formats, cream "Commission" chapter with steps, reply time and FAQ, menu Films · About · Commission · Contact, and step 4 real-only testimonials + contact form with format/timing/budget (U16). **Next:** 5 cinematic orbit hero with the filmmaker's best shots (when he provides them). Later: photo gallery page |
| 6  | Contact rework           | ✅ Done *(real Neon / Resend domain unverified — see TESTING U9)* | DB-backed rate limit (hashed visitors, memory fallback), honeypot + too-fast + link limit, `CONTACT_FROM_EMAIL`, booking-ready `kind`/`details` |
| 7  | Launch                   | Planned       | Domain & DNS, redirects, analytics, backups, editor walkthrough |
| ∞  | Later                    | Ideas         | Photo gallery page, booking form, Arabic, prints/client galleries (separate scope) |

Estimate for 3–7 was ~3–4 weeks of work at the time of planning; real time depends on how fast real content arrives.

## Planned site structure (from the client brief)

| Section        | Plan |
| -------------- | ---- |
| **Home**       | New hero from the supplied "orbit" design: huge stacked headline, 3D ring of project cards that **play short videos**. Keep the site's existing root style/colours. Must paint the headline immediately (LCP). **Foundation built** (cards = the projects; the hero picture/video sits dimmed behind). |
| **About**      | Same format, modified later. The filmmaker has **no awards yet**, so it must convince a client he can deliver something great: showreel, philosophy, the finished films as proof, process, clear "tell me your story" CTA. |
| **Projects**   | Today's *Films*, renamed, with creative adjustments. 4 finished films exist. |
| **Services**   | Only a "what I offer" section. |
| **Timeline**   | **New.** How the work is done — setups and phases until a project is ready — with a short summary and a link to a detail page (designed later). **Foundation built**: section + `/timeline` page, editable steps. |
| **Testimonials** | Restyle cards and motion; rename to something every visitor understands (e.g. "What clients say"). |
| **Contact**    | Unchanged for now; logic stays swappable (booking form later). |
| **Nav / Footer** | Updated for the new sections and languages. |
| **Photo gallery** | Maybe later, as its own page. Photography is secondary to film. |

## Decision log

| Date       | Decision | Why |
| ---------- | -------- | --- |
| 2026-10-10 | Persona stays **filmmaker**; photography is a secondary section | Client brief |
| 2026-10-10 | Keep **Sanity** (embedded `/admin/studio`) instead of a custom admin | Already included, branded, localizable; a custom admin = weeks of work and security risk |
| 2026-10-10 | Features own their code; contact logic = pluggable handlers | Client wants to swap the form for a booking form later |
| 2026-10-10 | Video via **Bunny Stream** | Pay per GB, free standard encoding, cheaper than Cloudflare Stream / Mux for this volume. *Check delivery pricing if most clients are in Middle East / Africa.* |
| 2026-10-11 | **Vercel** for code, **Bunny** for video, **Sanity** for content | Client's final choice |
| 2026-10-11 | Database: **PostgreSQL (Neon)**, driven only by `DATABASE_URL` — *supersedes the same-day Turso choice* | Client prefers real Postgres and a provider-agnostic setup: switching provider = change one env var |
| 2026-10-11 | Replace Prisma with the plain `pg` driver + a per-feature `store.ts`; in-process Postgres (PGlite) for dev/tests | One table doesn't justify an ORM/migrations; works on any Postgres host; zero-setup local dev |
| 2026-10-11 | Stay host-neutral: standalone output opt-in, no vendor SDKs, guarded by a test | Client wants to switch hosts (e.g. Netlify) with minor adjustments |

| 2026-10-11 | Languages in the URL (`/en`, `/fr`), **no middleware**: `/` redirects from a normal page using cookie → `Accept-Language` → English | Next 16 renamed middleware to *proxy*; avoiding it keeps the site identical on Vercel, Netlify and Docker. The redirect response is `no-store`, so CDNs can't serve one visitor's language to another |
| 2026-10-11 | next-intl for interface text; English = base content, French = overrides; CMS fields stored as `{en, fr}` with English fallback | A missing translation never breaks or blanks a page; adding a language needs no structural change |
| 2026-10-11 | Film `category` stored as a stable key, label translated | Filtering must work identically in every language |
| 2026-10-11 | Gender-neutral French ("cinéaste documentariste") | The persona's gender is unspecified; real wording to be set with the filmmaker |
| 2026-10-11 | Header: full nav from 1024 px, "Collaborate" button from 1280 px; `overflow-x: clip` on `html, body` | The nav already overflowed at tablet widths (worse with the switcher and longer French); a contact column waiting to slide in caused a stray horizontal scrollbar |

| 2026-10-11 | Each feature owns its content, types, CMS query and normaliser (`features/*/{types,content,normalize,data}.ts`); shared CMS plumbing in `lib/cms`; site settings in `shared/content` | Matches the "separate parts" goal; Phase 5 can redesign a section without touching the others |
| 2026-10-11 | A film/photo series exists only if it is in the list (placeholders only when there is no CMS or it is empty) | Deleted/unpublished content must be a 404, never a leftover placeholder |
| 2026-10-11 | Awards band and "how I work" steps moved from translation files to editable content; empty awards list hides the band | The filmmaker has no awards yet; the Timeline (Phase 5) will reuse the steps model |
| 2026-10-11 | Draft preview via a **secret link** (`/api/draft?secret=…`) and a Viewer token used only in preview mode, not Sanity's Presentation tool | Presentation needs a real Sanity project to verify and a public-bundle secret handling we cannot test here; the secret link is simple, safe and testable. Can be upgraded later |
| 2026-10-11 | A **fake Sanity API** (`npm run cms:mock`, `groq-js`) for tests and local trials | The CMS code path had never run; this verifies queries, normalisers, pages and draft mode without an account — it does not replace a real Sanity check |
| 2026-10-11 | Photo series: data layer + Studio type only, no public page yet | The roadmap places the gallery page in a later phase; editors can start entering photos now |

| 2026-10-12 | Orbit hero: cards are the projects (cover image, or the *Preview loop* clip); the hero picture/video is a dim backdrop; **no entrance animation on the headline**; cards mount ~150 ms after load | Client's design with real content; LCP text must never wait on animation or pictures |
| 2026-10-12 | Hero stats removed; new per-language `heroHeadline` field | The stats were fake numbers (34 awards…) that contradict the brief; the headline is the design's centrepiece |
| 2026-10-12 | "How I work" steps now feed the **Timeline** (section + `/timeline`), Services shows only the offer | Client's section list; the step model is reused |
| 2026-10-12 | Contact rate limit in the database; spam checks without CAPTCHA (honeypot, sent-too-fast, >3 links); `kind` + `details jsonb` on messages | Holds across serverless instances; CAPTCHAs hurt real clients; a booking form must not need a migration |
| 2026-10-12 | Owner area: `/admin/messages` inbox + password gate (`ADMIN_PASSWORD`, signed 8 h cookie) on it and `/admin/studio`; checked in each page on the server, **no middleware**; locked (404) in production when unset; never linked from public files (test-enforced) | Client wants a private inbox and a protected Studio; middleware/proxy would break host-neutrality; a single owner needs no user database |
| 2026-12-11 | **Redesign plan agreed** ("screening room + practice"): keep the orbit hero (cinematic round later); remove award/number blocks; formats Company story · Artist portrait · Family story with optional "from" prices; gold as accent only; keep all current effects; menu Films · About · Commission · Contact; one cream reading chapter; full list in `.notes/design/redesign-research.md` | Honest review + research on 15 film/commission studio sites (9 checked visually); client's answers in two rounds |
| 2026-12-11 | Steps 3–4: About → **Point of view** (stats, years badge and awards-led copy removed from the model, not just hidden); Services → **Formats** (`key, audience, length, includes[], priceFrom, exampleProject`; prices empty in placeholders); one **cream chapter** (`.surface-paper` remaps the colour tokens, darker gold for contrast) holding Formats + **How a commission works** (5 steps, reply time from *Response time*, new FAQ field); menu **Films · About · Commission · Contact**; home order Films → Point of view → Commission → Voices → Contact; **testimonials real only** (placeholder quotes removed, all shown, no carousel); contact form asks **format (required), timing, budget** stored in `details` with the format as subject | Decisions 3–5, 10–11, 13, 15 of the design notes; no invented proof anywhere; the existing `details` column means no database change; a browser event lets a format pre-select the form without features importing each other |
| 2026-12-11 | Films list = index + an always-filled "now showing" 2.39:1 frame (first film by default, last hovered kept); film page = player first in the cinema frame, then logline/credit line, story, commission story, stills, selections, next film. New optional `commission {client, brief, approach, result}`; the filmmaker's role = first credit (no new field); `awards` kept as the field name but shown as "Selections", real ones only | Research: footage first, credits as typography, brief → approach → result case studies; an empty "hover to preview" box wasted half the screen; no new field where an existing one carries the meaning |
| 2026-12-11 | Type system: **Cormorant** (titles ≥ 32 px) + **Inter Tight** (text) + **IBM Plex Mono** (labels/credits); Arabic later with Amiri + IBM Plex Sans Arabic | Rendered specimen on the site colours; Instrument Serif is over-used, Plex Serif reads corporate; Amiri is the classic Naskh match |
| 2026-10-13 | Hero cards take their video's shape (landscape / portrait / square; Studio field *Preview loop shape*, else detected from the clip), equal area per shape; card count 3–8 chosen from screen size and card shapes (target ≈ 40 % coverage), wide/tall alternate | Client's videos will be a mix of wide and tall; the ring must never look crowded or bare |
| 2026-10-13 | Hero round 1: dark stage is the only default, picture optional (Studio), **no hero video background**, eyebrow/name fields removed (Hero tab = headline, tagline, optional image); **6 cards** centred on the headline, video on both faces (only the facing face plays, own 6-clip allowance, picture always underneath), one tilted ring at equal speed with coin flips, pointer/scroll reactive; big magnetic CTA; nav "Collaborate" removed | Client's feedback on the first version; equal speed removes card collisions; both faces need video because cards flip |
| 2026-10-12 | Studio moved to `/admin/studio` under the owner header; `/admin` → login → last owner page (path-only cookie, re-validated) else inbox; `/studio` is 404 | Everything private lives under one prefix; client asked for the shared menu and "return to where I was" |
| 2026-10-12 | Treat `sslmode=require` as `verify-full` explicitly; log which database is in use (host only) | A pasted Neon URL must work unchanged without a scary driver warning and without the security level depending on a driver version; a silently ignored `DATABASE_URL` in dev was undetectable |

## Open items / risks

- Bunny URL shapes were written from Bunny's docs; verify on first upload (`PERFORMANCE.md`).
- **LCP target 2.5 s is not met in Lighthouse's simulated mobile test** (3.8 s; the same lab gives 3.5 s on a plain page, and a real browser paints the hero in ~0.2 s). The hero's entrance-animation problem is fixed; the remaining floor is site-wide (fonts/CSS/JS in the simulation) → investigate in Phase 7.
- Not yet deployed anywhere; Docker image, Netlify, real Neon, real Sanity and real Bunny are unverified — see the "Not yet tested" table in [`TESTING.md`](./TESTING.md).
- The contact rate limit now uses the database; its behaviour with many real serverless instances and a sleeping Neon database is unverified.
- **Real Sanity is still unverified**: the Studio UI (sidebar, theme, logo, per-language boxes, validation, the "Photo Series" type),
  real GROQ results, the CDN, tokens and the draft preview with a real token. Everything else on the CMS path was run against the fake API.
- **Studio brand colour** comes from `site.config.ts`, not from the Site Settings field (the Studio cannot read content before it starts).
- Ideas not done: on-demand revalidation via a Sanity webhook (pages currently refresh within 60 s), Sanity's Presentation / visual editing,
  a public photo gallery page, image `blur` placeholders.
- **French text is a draft** (placeholder content translated for structure). It must be reviewed by a native speaker, and
  real content re-translated, before launch. The gender-neutral wording should be settled with the filmmaker.
- **Business terms in the placeholder process and FAQ** (proposal within a week, two rounds of changes, ownership, travel) and the **format lengths/contents** are examples: the filmmaker must confirm or change them before launch; the **"from" prices** are empty until he sets them (currency depends on his market).
- **Arabic** (planned later) still needs: translations, its fonts loaded (chosen: Amiri + IBM Plex Sans Arabic; the current fonts are Latin only), a native review,
  and a pass over the directional hover/slide animations that are not mirrored yet (small hover nudges on film rows and
  the hero/letterbox bars). The layout, `dir="rtl"`, the CMS boxes, hreflang and sitemap are already prepared and were
  checked with a temporary fake Arabic language.
- Old un-prefixed URLs (`/work/<slug>`) return 404 — fine before launch; add redirects if any were ever published.
- Bunny delivery cost depends on where visitors are; confirm the audience's regions.
