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

/** The primary call to action, used in the header, hero and CTA band. */
export const CTA = { label: 'Start a project', href: '/contact' } as const;

/**
 * The four service tiers. `id` is the anchor on /services; the home cards and the
 * contact form's "project type" select reuse these.
 */
export const SERVICES = [
  {
    id: 'websites',
    title: 'Website design and build',
    summary: 'Be found, look credible and turn visitors into enquiries, with a site that’s fast, easy to update and built to last.',
  },
  {
    id: 'web-applications',
    title: 'Web applications and custom software',
    summary: 'Replace the spreadsheets, whiteboards and re-typing with software that fits how you actually work: portals, admin tools, bookings, billing, reporting.',
  },
  {
    id: 'ai-automation',
    title: 'AI, automation and integration',
    summary: 'Take the repetitive work off your plate: connect the systems you already use, automate the hand-offs between them, and put AI to work where it genuinely saves time.',
  },
  {
    id: 'support',
    title: 'Support and hosting',
    summary: 'Keep it running, secure and improving without having to think about it, on a simple monthly arrangement.',
  },
] as const;

/**
 * Founder contact block shown in the footer and on /contact — a real person, not a
 * mailbox. Email only, no phone (same approach as Hutvista). A labelled placeholder
 * renders until the headshot exists at `photo`.
 */
export const FOUNDER = {
  name: 'Albert Janse v Rensburg',
  role: 'Founder & developer, Deploy the Camel',
  email: CONTACT_EMAIL,
  photo: '/images/founder.png',
  promise: 'You’ll deal with me directly, from the first call to go-live and after.',
} as const;
