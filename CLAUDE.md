# Deploy the Camel — marketing site

The public site for **Deploy the Camel**, a New Zealand software studio
(website design and build → web applications and custom software → AI, automation and
integration → support and hosting).
Static Astro site + one Cloudflare Pages Function for the contact form, deployed to
Cloudflare Pages at **https://deploythecamel.com**. Cloned from the Hutvista marketing
site's stack; `README.md` is the ops record (local dev, env vars, Postmark, deploy).

This file is the design record. Add new decisions here; do not create separate plan files.

## Locked decisions (2026-10-24)

1. **Stack** — same as the Hutvista marketing site: Astro 7 static, Tailwind CSS v4
   (CSS-first tokens in `src/styles/global.css`), self-hosted variable font, `@astrojs/sitemap`,
   ESLint flat config, strict TS with `@components/* @layouts/* @config/*` aliases, Node 24.22.2
   (`.nvmrc`; Astro 7.4+ needs ≥ 22.23.4, and 24.22.2 is the pin Cloudflare's build image
   is known to install for the Hutvista site), Cloudflare Pages + Pages Functions. Zero JS framework; the only client scripts
   are the mobile menu and the contact form submit.
2. **Env prefix is `DTC_`** (`DTC_SITE_URL`, `DTC_CONTACT_EMAIL`, `DTC_TURNSTILE_SITE_KEY`).
   Function secrets are unprefixed and read from `context.env` only.
3. **Brand** — the palette and font were chosen for this site; the logo was supplied by the user on 2026-10-26:
   - Font: **Comfortaa** (variable, self-hosted via fontsource, weights 300–700; chosen
     2026-10-25, replacing Manrope). Not Outfit, to keep the studio visually
     distinct from Hutvista.
   - Palette: warm gray "paper" neutrals, **ink** (`gray-900`) for headings and primary
     buttons, **camel** (`brand-*`, `#b57a40` at 500) as a sparing accent (eyebrow labels,
     link underlines, small marks, focus ring). Camel is deliberately *not* the button colour.
   - Logo (user-supplied 2026-10-26): line-art camel head with sunglasses + "DEPLOY / THE
     CAMEL" wordmark, in `#46200a` (dark brown, now `brand-900`) and `#b57a40` (`brand-500`).
     Source files are PNG only (`public/logo.png` 859×426 lockup, `public/logo-mark.png`
     225×426 icon); the SVG exports were Inkscape wrappers around the same PNG and were
     dropped. `favicon.ico` (16/32/48), `icon-192.png`, `icon-512.png`, `apple-touch-icon.png`
     (white background) and `images/og-image.png` are generated from the PNGs with Pillow;
     regenerate them if the logo changes.
   - Look: editorial rather than "SaaS template" — left-aligned, ruled sections, numbered
     tiers, generous whitespace, no gradients/blobs/glassmorphism/emoji icons, `rounded-xl`
     at most, borders over shadows.
4. **Site map** — `/` home, `/services` (anchors `websites`, `web-applications`,
   `ai-automation`, `support`, `pricing`), `/work` (anchor `hutvista`), `/about` (anchors
   `commitments`, `founder`, `stack`), `/process` ("How a project runs", added 2026-12-08;
   linked from the home page, services, about, contact and the footer, **not** in the header
   nav), `/faq` ("Questions", added 2026-12-08; anchors `working-together`, `money`,
   `after-go-live`; footer, contact and services links, not in the header nav), `/contact`, `404`. Nav: Services · Work · About · Contact; primary CTA everywhere is
   **"Start a project" → `/contact`**. No login link (this is a services company, not a product).
5. **Service tiers** (reshaped 2026-10-26) — the four in `SERVICES` (`src/config/site.ts`):
   website design and build; web applications and custom software (absorbs the former
   "bespoke business systems"); AI, automation and integration; support and hosting. The home
   cards, footer, services page and the contact form's "project type" select all derive from
   it. The AI tier is described as an *offer* (use cases we would build), with the shipped
   automation/integration work (scheduled jobs, email, imports/exports, document generation)
   as its evidence; no shipped AI example is claimed.
6. **Pricing** (revised 2026-12-08, replacing "no figures anywhere") — two tiers carry a
   starting price and two deliberately do not. `price` on each entry in `SERVICES` is the
   single source: websites **"From $500"**; support and hosting **"From $95 a month"**
   (websites; application support is sized to the system); web applications / custom
   software and AI / automation / integration are **"Priced per project"**, with
   `/services#pricing` explaining that cost depends on scale and complexity and is fixed in
   the written plan. Do not add a figure or a range to the two project-priced tiers. Still:
   fixed price for fixed scope; no lock-in (ownership wording: decision 16). No GST
   wording (see decision 15).
7. **Truth in copy** — an internal rule for whoever writes the site, never stated on the
   page itself. Every claim on the site is backed by something actually shipped
   (Hutvista, the CamelArmor identity server, this site's own stack). No invented years of
   experience, team size, client logos, testimonials or SLAs. The one soft promise is the
   contact page's "usually within two working days" reply time, which the founder can edit.
8. **Portfolio** — **Hutvista only** for now (the studio's own product, in production). The
   product is written **"Hutvista"** (lowercase v) everywhere. Other projects are added only
   when the user says so.
9. **Contact** — enquiries go to **enquiries@deploythecamel.com** (`DTC_CONTACT_EMAIL`
   default and `CONTACT_TO_EMAIL`). No phone. The footer, CTA band and `/contact` show the
   enquiries email only. Postmark sender/domain is set up by the user later.
10. **Images** — `ImageSlot` renders a labelled placeholder until the real file exists in
    `public/`. Never mock up UI or use stock art. Expected files: `images/work/hutvista.png`
    (bookings calendar, light theme, no customer data). No founder photo (removed
    2026-12-09 at the user's request; do not add a headshot slot back).
11. **Tech names stay off the marketing copy** (2026-10-28). Home, services and the tier
    summaries talk about problems and outcomes only. Technology is named in exactly two
    places: `/about#stack` ("What we build with", framed as optional reading for the client's
    IT person) and the one-line "Under the hood" at the end of the Hutvista case study. The
    services page uses a plain-language "For example" scenario per tier instead of
    "How it's built". **Hutvista runs on MongoDB, not PostgreSQL** (PostgreSQL is the identity
    server); the stack list also names Angular, Vue, Next.js, Node.js, Python and AWS as
    things we work with.
12. **Accessibility / SEO baseline** — one `h1` per page, skip link, `aria-current` on nav,
    `scroll-mt-24` anchors, keyboard-visible focus rings, trailing-slash canonicals, JSON-LD
    (`Organization` + `ProfessionalService`, `WebSite`) on the home page only, `noindex` 404,
    CSP in `public/_headers` allowing only self + Turnstile.

13. **Voice: the studio, not the founder** (2026-12-08). The site speaks as "we", with the
    work and the client's outcome as the subject. The founder is named in exactly one
    place: the founder section on `/about` (`FounderCard`: name, role and email, no photo; two plain sentences) plus the home page's JSON-LD. No
    "one person", "the developer", "the founder" or the founder's name anywhere else, and
    no founder card on the home page, `/contact` or the footer. "We" must never imply a
    head count or a team that doesn't exist. Reason: the user builds everything today but
    that will not stay true, and the copy should be about the work.
14. **Copy is written from the client's side** (2026-12-08). Lead with the client's problem
    or worry, state consequences and not principles, and say what the client is holding at
    the end of each step (`PROCESS` in `src/config/site.ts`, each with a `leaveWith`).
    `/about#commitments` ("What you can hold us to") replaced the old "How we build"
    section. Each service tier on `/services` opens with a `problem` paragraph.
15. **Commercial terms** (confirmed by the user 2026-12-08; stated on `/faq`, keep the two
    in step). Websites: 50% to start, 50% at go-live. Larger builds: about 30% deposit,
    milestone payments, final payment at go-live. Bugs fixed free for 30 days after
    go-live. Support is month to month with one month's notice either way; the $95 website
    plan includes up to one hour of small changes a month. Typical website: three to four
    weeks from content being ready, always with the caveat that timing depends on scope and
    availability and is confirmed in the written plan. Every project has a short written
    agreement plus the project plan. **New Zealand clients only.** Website wording (site
    copy) and logos are supplied by the client; we can help shape a draft or do a simple
    logo, but never present either as a service we lead with. **Not GST-registered** as of 2026-12-08: prices are stated as-is with no GST
    wording; when that changes, add "+ GST" to `price` in `SERVICES`, `/services#pricing`
    and `/faq`.
16. **Ownership wording** (2026-12-09). Never write "the accounts are in your name": hosted
    systems run on Deploy the Camel's own hosting accounts, which is what the support fee
    pays for. The client always owns the **code** (once the project is paid for), their
    **data and content**, and their **domain name** (registered to them; they pay the
    renewal). On leaving, within the month's notice, we hand over the code and a full copy
    of the data and help move the system to hosting of their choice. Paid third-party
    services a system depends on (email sending, AI providers) are not mentioned on the
    site; who holds those accounts is settled per project in the written plan.
17. **Client self-editing is an option, never a default promise** (2026-12-09). Astro sites
    have no built-in editor; content lives in the source. Copy must not say or imply that
    clients can edit their own site. Changes are made by us (the support plan's included
    hour) unless the client opts for a CMS, which is offered as an add-on per project and
    described on the site only as an optional "editing login". No CMS product is named.

## Working rules

- `npm run lint`, `npm run check`, `npm run build` must be clean before shipping; the
  user runs them on the Mac (the Linux sandbox lacks the rolldown binding and must not
  `npm install` into the host-mounted repo).
- Commits per workstream, no AI-attribution trailers.
- Keep `README.md` current when env vars, deploy steps or the site map change.
