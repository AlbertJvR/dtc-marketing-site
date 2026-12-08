/**
 * Site-wide constants resolved from build-time env (DTC_ prefix). Centralised so
 * pages/components never read import.meta.env directly.
 */
export const CONTACT_EMAIL = import.meta.env.DTC_CONTACT_EMAIL ?? 'enquiries@deploythecamel.com';
export const TURNSTILE_SITE_KEY = import.meta.env.DTC_TURNSTILE_SITE_KEY ?? '';

export const SITE_NAME = 'Deploy the Camel';
export const SITE_TAGLINE = 'Software development, New Zealand';
export const SITE_DESCRIPTION =
  'Deploy the Camel builds the websites, custom software and automation New Zealand businesses run on: tools that make the day-to-day easier and growth possible, built and supported here.';

/** Primary nav (header + footer "Company" column). */
export const NAV_LINKS = [
  { label: 'Services', href: '/services' },
  { label: 'Work', href: '/work' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
] as const;

/** Footer "Company" column: the primary nav plus pages that are not in the header. */
export const FOOTER_LINKS = [...NAV_LINKS, { label: 'How a project runs', href: '/process' },
  { label: 'Questions', href: '/faq' },
] as const;

/** The primary call to action, used in the header, hero and CTA band. */
export const CTA = { label: 'Start a project', href: '/contact' } as const;

/**
 * The four service tiers. `id` is the anchor on /services; the home cards and the
 * contact form's "project type" select reuse these. `price` is the only place a figure
 * appears: websites and support have a starting price, the two project-dependent tiers
 * deliberately do not (see CLAUDE.md → Pricing).
 */
export const SERVICES = [
  {
    id: 'websites',
    title: 'Website design and build',
    summary: 'Be found, look credible and turn visitors into enquiries, with a site that’s fast, easy to update and built to last.',
    price: 'From $500',
  },
  {
    id: 'web-applications',
    title: 'Web applications and custom software',
    summary: 'Replace the spreadsheets, whiteboards and re-typing with software that fits how you actually work: portals, admin tools, bookings, billing, reporting.',
    price: 'Priced per project',
  },
  {
    id: 'ai-automation',
    title: 'AI, automation and integration',
    summary: 'Take the repetitive work off your plate: connect the systems you already use, automate the hand-offs between them, and put AI to work where it genuinely saves time.',
    price: 'Priced per project',
  },
  {
    id: 'support',
    title: 'Support and hosting',
    summary: 'Keep it running, secure and improving without having to think about it, on a simple monthly arrangement.',
    price: 'From $95 a month',
  },
] as const;

/**
 * How a project runs. The home page shows the first four steps (title + body); /process
 * shows all five with the "You leave with" line. Written once here so the two never drift.
 */
export const PROCESS = [
  {
    title: 'A conversation',
    body: 'You describe what the business does and what keeps getting in the way, in your own words. We ask enough questions to work out whether software is the right fix, and what kind.',
    leaveWith: 'A straight answer on whether it’s worth building. Sometimes that answer is no, or that a product you can buy today already does the job.',
  },
  {
    title: 'A written plan and a price',
    body: 'We write down what will be built, what won’t, what it costs and when it will be ready. Nothing starts until you’ve read it and agreed.',
    leaveWith: 'A plan in plain language, with a fixed price for the agreed scope and the dates it will be delivered.',
  },
  {
    title: 'The build',
    body: 'Work is delivered in small steps you can see and try for yourself. If something isn’t what you meant, we find out in days, while it’s still cheap to change.',
    leaveWith: 'Working software you can click through, well before launch.',
  },
  {
    title: 'Go-live',
    body: 'We put it live, bring across your existing records where there are any, and walk your team through using it.',
    leaveWith: 'The system running, your domain name registered to you, and documentation another developer could pick up.',
  },
  {
    title: 'Afterwards, if you want it',
    body: 'Once it’s live, the choice is yours. We can keep hosting, maintaining and improving it on a monthly arrangement, or hand everything over for you to run.',
    leaveWith: 'A support arrangement if you want one, and no lock-in if you don’t.',
  },
] as const;

/**
 * The founder, shown once, on /about (and named in the home page's structured data).
 * The rest of the site speaks as the studio. A labelled placeholder renders until the
 * headshot exists at `photo`.
 */
export const FOUNDER = {
  name: 'Albert Janse v Rensburg',
  role: 'Founder, Deploy the Camel',
  email: CONTACT_EMAIL,
  photo: '/images/founder.png',
} as const;
