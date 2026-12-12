/**
 * Non-prose configuration. Words live in src/content/; addresses, routes and
 * identifiers live here so they change in exactly one place.
 */
export const SITE = {
  name: 'SocioClimate',
  domain: 'socioclimate.io',
  origin: 'https://socioclimate.io',
  /** The company line. */
  tagline: 'SocioClimate invests its own capital in real estate, employing mathematical and statistical models.',
  /** The footer line. */
  mission: 'Real estate, by measurement.',
  email: 'matthew@socioclimate.io',
  legalName: 'SocioClimate',
  place: 'San Diego, California',
} as const;

export const MAILTO = `mailto:${SITE.email}`;

/**
 * Numbered because the site reads as a sequence: the firm, how it invests,
 * the research behind it, the way in. The numbers show in the footer only.
 */
export const NAV = [
  { n: '00', href: '/', label: 'Home' },
  { n: '01', href: '/about', label: 'About' },
  { n: '02', href: '/approach', label: 'Approach' },
  { n: '03', href: '/research', label: 'Research' },
  { n: '04', href: '/contact', label: 'Contact' },
] as const;

/**
 * The single-page site's anchors are shared, and hash fragments never reach
 * the server, so this map runs client side on / (src/lib/nav.ts). Everything
 * that described services, client work or the database register now lands on
 * the closest page of the investment firm. Route redirects are in firebase.json.
 */
export const LEGACY_ANCHORS: Record<string, string> = {
  '01-what-we-do': '/approach',
  '02-portfolio': '/',
  'deed-restricted-db': '/',
  'alfred-basil': '/',
  'porchlight-website': '/',
  branshe: '/',
  '03-contact': '/contact',
};
