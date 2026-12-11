# Portfolio redesign — honest review, research, proposed direction

Status: **decisions agreed; steps 1–4 built** (2026-12-11, see docs/TESTING.md U14–U16). Agreed decisions are in the "Decisions" section at the end.
Step 5 (cinematic hero) waits for the filmmaker's shots.

---

## 1. Honest review of the current site (checked in a browser, 1440 px and 390 px)

### What already works — keep it
- **Dark, restrained base.** Near-black warm background, one accent, no rainbow. Right instinct for film.
- **Projects index** (numbered text rows + hover preview on the side). This is the single most common pattern on
  top production-company sites (Riff Raff, Somesuch, Partizan's list view, Field of Vision). Keep and refine.
- **Film page bones**: synopsis, credits block, gallery, "discuss this project" CTA. Right ingredients, wrong order and weight.
- **Engineering underneath** (video loading budget, i18n, CMS, host-neutral) is solid; the redesign is a front-end job.

### What hurts — in order of damage
1. **The work is not the hero.** A client lands and sees a headline and floating stills, not footage. There is no
   reel, no moving image you can actually *watch*, and on the film page there is no visible player above the fold.
   Research is unanimous: clients judge "creative fit" from the films themselves first (see §3).
2. **The hero fights itself.** The cards cover the headline: on desktop it reads "FILMS THA… SPE… LOUD…", on mobile
   "F LMS … SP … WORDS", and one film appears twice. The chrome-gradient extra-wide type + glossy gold pill button
   reads as an app landing page or a gaming site, not an author. None of the 15 studios studied uses a 3D carousel;
   the one ring-of-stills site in the award library (Cipher) works because it has almost no text over it.
3. **Credibility is built on proof he doesn't have.** "18+ documentaries · 34+ awards · 25+ countries · 12+ years",
   a Cannes/Sundance/Berlin ticker, "Award-winning" in the footer, award lists on film pages. Placeholder, yes — but the
   *layout* is designed around awards. With the real content (4 films, no awards) those blocks go empty and the page
   collapses. The structure must be designed for an emerging filmmaker from the start.
4. **Template rhythm.** Six sections in a row use the same recipe: tiny letter-spaced eyebrow between two lines,
   centred bold H2, grey subtitle ("— SERVICES — What I Offer", "— TIMELINE — From First Idea…", "— CLIENTS — What
   Clients Say"). Nothing is more important than anything else, so the eye has nowhere to land. This is the most
   recognisable "AI/template" tell on the site.
5. **The copy says nothing specific.** "Films that speak louder than words", "illuminate the human condition",
   "the story behind the lens" — No Film School lists exactly this kind of line as what makes directors forgettable.
6. **Services don't speak to the real buyers.** "Feature documentaries / Short-form / Docu-series / Impact campaigns"
   is a broadcaster's menu. The brief's buyers are *a business* and *a private person with a story* (artist, collector,
   family). Nothing tells them "this is for you, this is what you get, this is roughly what it costs".
7. **Typography has no voice.** Geist is a developer/UI font; paired with a stretched Archivo display it says "tech".
   Lots of 10–11 px grey letter-spaced caps on black — hard to read, especially on phones.
8. **Effects stacked on effects.** Custom cursor + animated film grain over the whole page + scroll progress bar +
   magnetic button + marquee + scroll reveals. Each is "cinematic" alone; together they are the cinematic-template look,
   and they get between the visitor and the footage.
9. **Dead space and hidden content.** Long empty black gaps between Services/Timeline/Reviews; on the film page the
   synopsis/credits/gallery stay invisible until a scroll animation fires (a full-page capture shows ~1000 px of black).
10. **Navigation is a site map**: Home, About, Projects, Services, Timeline, Reviews, Contact + language = 8 items for a
    one-page site. Testimonials sit in a carousel (hides 3 of 4 quotes).

---

## 2. Research — what the best film portfolios actually do

Sources were fetched as page content (DOM/HTML); 9 were then checked visually from screenshots (see §4).

| Site | Why it matters here |
|---|---|
| breakwaterstudios.com | Hero = 6 s loop at 2.39:1 (letterbox) + a 3-line manifesto. Commissioned films (Unity, LA Phil) sit beside personal films. Named series ("Life's Work"). Warm cream / slate / deep green. |
| fieldofvision.org | Cards = "Title (31 min.)" + director. Serif + grotesk + **mono** for credits. |
| herenow.film | Branded micro-documentaries. **Prices on the page** ("from £9,500"), 5-step process, "we read every brief within 2 working hours", case study with numbers. Near-black + muted gold *as accent only*. |
| votaryfilms.com | Home in chapters I–VII; named formats incl. a family "Legacy film"; case studies lead with results; CTA "Start a conversation". Serif display + Inter. |
| worthitdocs.com | Awwwards SOTD. Docs "for individuals and organizations"; "(PLAY REEL)", timecode durations, live local clocks. |
| oliverbernotat.de | Awwwards HM 2025. Five full-width project cards, laurels only on the film they belong to. Helvetica Now + mono, black/white. |
| khalikallah.com | Filters ALL / PHOTO / FILM / **COMMISSIONS**; Louis Vuitton next to personal features; a named personal method. |
| somesuch.co, riffrafffilms.tv | Work as text rows "Director · Client · Title"; festival selections written as sentences. |
| partizan.com, academyfilms.com, iconoclast.tv | Full-screen video first, title + director only, Grid/List toggle, almost no UI. |
| theartistprofilearchive.com | Artist films "in their own words", commissioned by artists, galleries, collectors. |
| Award library (team kit): honest.fi, depoluxe.xyz, risk.film, milledollars.fr | Title list over full-screen film; reel-as-site; credits at body size; viewfinder framing. |

### Patterns that recur on the best sites
1. **Footage first, interface last** — muted full-bleed loop, title + name on top. Letterbox (2.39:1) as signature.
2. **Text index as the way in** — film rows with hover video preview.
3. **Credits as typography** — runtime · place · year · role, often in mono.
4. **Commissions treated with the same dignity** as personal films (filter or label, same layout).
5. **Named, buyable formats** — e.g. Company story / Artist portrait / Family story, with length and a starting price.
6. **Case study = brief → approach → result.**
7. **Open about process and price** — steps, reply-time promise, FAQ, "from" price.
8. **A person and a place** — named contact, city, local clock, direct email.
9. **Proof only when real, attached to a film** — selections written out; no badge walls.
10. **Home as chapters** (I., II., III.) instead of identical sections.

### What clients look for (sources in the research log)
- Creative fit and a clear point of view first, credits second (agency EPs, shootonline.com).
- Whole films beat montages; if a reel, 60–90 s (No Film School, Creative Bloq, Epidemic Sound).
- Testimonials with name + role + film; per-film context of *what you did*.
- Conversion: price signal, process, reply time, FAQ.
- Private clients: family legacy films (~10/15/25 min tiers), private by default, "viewable on request".
- Without awards: point of view in a few lines, named collaborators, festival *selections* as text, a named contact.

---

## 3. Proposed direction (recommendation — to be confirmed in grilling)

**"Screening room + practice":** dark screening-room look for watching (keeps the site's root colours, as the client
asked), with the honest structure of a commission studio.

- **Look:** warm near-black, off-white text, gold reduced to a thin accent (no gold gradients). Letterbox 2.39:1 frames
  everywhere footage appears. Type = editorial serif for titles + neutral grotesk for text + mono for credits/timecode,
  chosen from families with an Arabic companion.
- **Motion:** all current effects stay (custom cursor, film grain, scroll progress, magnetic button, scroll reveals);
  new pieces add edit-like motion (cuts, slow fades, video on hover/in view). *(Changed in round 2: the client keeps the effects.)*
- **Home, as chapters:**
  0. Opening — **the orbit hero stays** (cinematic redesign later, with his best shots); for now it only takes the new fonts and colours.
  I. Films — the index (4 rows: serif title, one-line logline, mono credits), hover/tap plays a letterboxed clip.
  II. Point of view — portrait + 3–5 lines of manifesto + who he is. Replaces the stats.
  III. Formats — Company story · Artist portrait · Family story: who it's for, length, what you get, example film, optional "from" price.
  IV. How a commission works — 4–5 steps, timeline, reply-time promise, short FAQ.
  V. Voices — real testimonials only, each tied to a film; hidden while there are none.
  VI. Start a conversation — form that asks format, timing, budget range.
- **Rhythm:** dark chapters for watching (hero, films, voices); one warm-cream chapter for reading (formats + commission).
- **Film page = screening room:** big letterboxed player first (still + "Trailer soon" when there is no video), then title,
  logline and mono credits, the story, (for commissions) brief → approach → result, stills, selections as text when real,
  next film + "Commission a film like this".
- **Nav:** Films · About · Commission · Contact · EN/FR.

---

## 4. Visual check of the references (Apify screenshots, 1440 px, 2026-12-11)

Files: `assets/refs-first-screens.jpg`, `assets/ref-votary.jpg`, `assets/ref-herenow.jpg`. Cipher, Depo Luxe and Worth It
showed only their loaders (heavy JS), so they are not judged visually.

- **oliverbernotat.de** — full-bleed footage, film titles as one centred sentence over it. Purest "work first".
- **honest.fi** — film stills scattered at different sizes on black, one small serif sentence on top. Closest relative
  of the orbit hero, and shows how it can feel cinematic: stills as *frames*, little text, no gloss.
- **votaryfilms.com** — dark + cream chapters alternate; italic serif headlines ("Belief builds business."), gold only in
  tiny labels; formats as a numbered list ("Seven ways to tell a story worth believing."). Very close to our direction.
- **herenow.film** — near-black + one gold italic serif word ("known for."), grotesk text, prices in dark tiles
  ("What we make, and what it costs"), FAQ, reviews with name + role.
- **breakwaterstudios.com** — slate-blue field, one big serif line ("Made With Love"), very little else.
- **fieldofvision.org** — mono wordmark and mono body text, footage carousel, plain "Shorts" grid.

## 5. Type candidates (rendered on the site's colours: `assets/type-specimen.jpg`)

All free on Google Fonts (loaded through `next/font`, so host-neutral), each with an Arabic match:

| | Titles | Text | Credits | Arabic titles / text |
|---|---|---|---|---|
| A | Cormorant (roman + italic) | Inter Tight | IBM Plex Mono | Amiri / IBM Plex Sans Arabic |
| B | IBM Plex Serif | IBM Plex Sans | IBM Plex Mono | Noto Naskh Arabic / IBM Plex Sans Arabic |
| C | Instrument Serif | Instrument Sans | Geist Mono | Noto Naskh Arabic / Noto Sans Arabic |

## Decisions

| # | Decision | Reason |
|---|---|---|
| 1 | Direction = **"Screening room + practice"**: dark screening-room look over an honest commission-studio structure | Footage-first sites win on look; Votary/Here Now win on converting clients; only 4 films makes pure "screening room" thin |
| 2 | **Keep the orbit hero**; redesign it later to be more cinematic, filled with the filmmaker's best shots | Client's choice; honest.fi shows a cinematic version of the idea is possible |
| 3 | Remove every award/number block (stats, awards ticker, "Award-winning", film-page award lists); show "Selections" only when real | He has no awards; the layout must not depend on proof he doesn't have |
| 4 | Services become three named formats: **Company story · Artist portrait · Family story** (who, length, what you get, example film) | These are the brief's buyers; named formats are how commission studios sell |
| 5 | Each format can show a **"from" price** (editable, hideable); the form asks a budget range | Here Now / Votary publish prices; it filters leads |
| 6 | Keep the warm near-black; **gold becomes a thin accent only** (no gradients, no glossy gold buttons) | Keeps the client's root colours, drops the cliché |
| 7 | Three-font system: **serif titles + sans text + mono credits**, Arabic match required | Field of Vision / Votary / Here Now pattern; Arabic is planned |
| 8 | **Keep all current effects** (custom cursor, film grain, scroll progress, magnetic button, scroll reveals; the marquee stays but, with no awards, shows only real selections or hides); new motion is edit-like (cuts, slow fades, video on hover) | Client's choice in round 2 (reverses the round-1 recommendation to remove them) |
| 9 | Type pairing **A: Cormorant (titles ≥ 32 px only) + Inter Tight + IBM Plex Mono**; Arabic **Amiri + IBM Plex Sans Arabic** | Most cinematic in the rendered specimen; Instrument Serif is over-used, Plex reads corporate; Amiri is the classic Naskh match |
| 10 | Menu: **Films · About · Commission · Contact · EN/FR** ("Commission" = formats, process, FAQ) | 8 items was a site map for a one-page site |
| 11 | Home alternates **dark chapters for watching and one cream chapter for reading** (formats + commission) | Votary pattern; ends the endless black while staying in the palette |
| 12 | Film page order: player (wide frame; still + "Trailer soon" if no video) → title, logline, mono credits → story → brief/approach/result (commissions) → stills → selections if real → next film + CTA | Work first, then the context clients need |
| 13 | Timeline chapter becomes **"How a commission works"**: compact steps + reply-time promise + short FAQ; `/timeline` page stays, renamed **Process** | Here Now pattern: process + reply time + FAQ convert |
| 14 | Phones: each film row shows its still in the wide frame and plays its clip silently while in view (within the 3-at-once cap); hover preview is desktop-only | Touch has no hover |
| 15 | Contact form: name, email, format (Company / Artist / Family / Other), timing, budget range (optional), message; reply promise + direct email beside it; stored in the existing `details` column | Qualifies leads without a database change; optional budget keeps private clients comfortable |
| 16 | Hero, until its own round: new fonts/colours only (plain button, no chrome gradient), no structural change | Avoid a clash without pre-empting the hero round |
| 17 | Build order: 1 tokens + fonts · 2 films list + film page · 3 point of view, formats, process · 4 voices + contact · 5 (later) cinematic hero. Each step done = checked in a browser at phone and desktop width, lint/typecheck/tests/build pass, docs + TESTING.md updated | CLAUDE.md requirements; smallest shippable slices |

## Left open

- Where the filmmaker is based, target markets, real footage, real name/copy — **after he provides the work**.
- Orbit hero cinematic redesign — later round, with his best shots (reference: honest.fi).
- Format prices, currency and lengths — need the filmmaker's real offer and market.
- Real testimonials and selections — sections stay hidden until they exist.
- Film page content that stays invisible until its scroll reveal fires (seen in a full-page capture): keep the reveal
  effect, but check during step 2 whether real visitors can hit it, and fix it as a bug if so.
- Arabic launch timing — fonts are chosen; translations wait for the content.
- Next.js 16.4.0 security advisory reported by `next dev` — separate upgrade task.
