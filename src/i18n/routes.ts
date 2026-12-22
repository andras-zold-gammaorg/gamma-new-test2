export type Lang = 'hu' | 'en';
export const langs: Lang[] = ['hu', 'en'];

/**
 * Every page and subpage has its own slug (client feedback, Dec 2026).
 * Localized paths, always with trailing slash.
 */
export const routes = {
  // Rólunk (home = Rólunk)
  home: { hu: '/', en: '/en/' },
  certs: { hu: '/rolunk/kepesiteseink/', en: '/en/about/certifications/' },
  partners: { hu: '/rolunk/partnereink/', en: '/en/about/clients/' },
  leaders: { hu: '/rolunk/vezetoink/', en: '/en/about/leadership/' },
  aboutFaq: { hu: '/rolunk/gyik/', en: '/en/about/faq/' },
  // IT Security
  itsec: { hu: '/it-security/', en: '/en/it-security/' },
  pentest: { hu: '/it-security/penetracios-teszt/', en: '/en/it-security/penetration-testing/' },
  itaudit: { hu: '/it-security/it-audit-felkeszites/', en: '/en/it-security/it-audit-preparation/' },
  training: { hu: '/it-security/oktatas/', en: '/en/it-security/training/' },
  itsecFaq: { hu: '/it-security/gyik/', en: '/en/it-security/faq/' },
  // Other business lines
  research: { hu: '/research/', en: '/en/research/' },
  software: { hu: '/software/', en: '/en/software/' },
  recruitment: { hu: '/recruitment/', en: '/en/recruitment/' },
  // Karrier
  careers: { hu: '/karrier/', en: '/en/careers/' },
  openPositions: { hu: '/karrier/nyitott-poziciok/', en: '/en/careers/open-positions/' },
  selection: { hu: '/karrier/kivalasztasi-folyamat/', en: '/en/careers/selection-process/' },
  whyUs: { hu: '/karrier/miert-mi/', en: '/en/careers/why-us/' },
  benefits: { hu: '/karrier/amit-kinalunk/', en: '/en/careers/benefits/' },
  testimonials: { hu: '/karrier/kollegaink-mondtak/', en: '/en/careers/testimonials/' },
  sendCv: { hu: '/karrier/cv-bekuldese/', en: '/en/careers/send-cv/' },
  careersContact: { hu: '/karrier/kapcsolat/', en: '/en/careers/contact/' },
  // Rest
  blog: { hu: '/blog/', en: '/en/blog/' },
  contact: { hu: '/kapcsolat/', en: '/en/contact/' },
  quote: { hu: '/ajanlatkeres/', en: '/en/request-a-quote/' },
  privacy: { hu: '/adatvedelem/', en: '/en/privacy/' },
  legal: { hu: '/impresszum/', en: '/en/legal-notice/' },
} as const satisfies Record<string, Record<Lang, string>>;

/** Sections of the continuous home page (element ids). */
export const homeAnchors = {
  about: { hu: 'rolunk', en: 'about' },
} as const satisfies Record<string, Record<Lang, string>>;

export type RouteKey = keyof typeof routes;
export type NavId = 'about' | 'itsec' | 'research' | 'software' | 'recruitment' | 'careers' | 'blog' | 'contact' | 'quote';
export type Alternates = Record<Lang, string>;

export const r = (key: RouteKey, lang: Lang) => routes[key][lang];
export const alt = (key: RouteKey): Alternates => routes[key];

export const serviceUrl = (lang: Lang, slug: string) => `${routes.pentest[lang]}${slug}/`;
export const jobUrl = (lang: Lang, slug: string) => `${routes.careers[lang]}${slug}/`;
export const postUrl = (lang: Lang, slug: string) => `${routes.blog[lang]}${slug}/`;

/** Sibling pages per menu section – used by SubNav (tabs + "next page" pager) and the header submenus. */
export const sections = {
  about: ['home', 'certs', 'partners', 'leaders', 'aboutFaq'],
  itsec: ['itsec', 'pentest', 'itaudit', 'training', 'itsecFaq'],
  careers: ['careers', 'openPositions', 'selection', 'whyUs', 'benefits', 'testimonials', 'sendCv', 'careersContact'],
} as const satisfies Record<string, readonly RouteKey[]>;
export type SectionKey = keyof typeof sections;
