export type Lang = 'hu' | 'en';
export const langs: Lang[] = ['hu', 'en'];

/**
 * Pages and subpages have their own slugs, except the Rólunk sections (on the home page) and the Karrier sections (on /karrier/).
 * Localized paths, always with trailing slash.
 */
export const routes = {
  // Rólunk = the continuous home page; its sections are anchors (ids in homeAnchors below), only the FAQ is a page
  home: { hu: '/', en: '/en/' },
  certs: { hu: '/#kepesiteseink', en: '/en/#certifications' },
  partners: { hu: '/#partnereink', en: '/en/#clients' },
  leaders: { hu: '/#vezetoink', en: '/en/#leadership' },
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
  // Karrier = one continuous page; its sections are anchors (ids in careersAnchors below), only the job ads are pages
  careers: { hu: '/karrier/', en: '/en/careers/' },
  openPositions: { hu: '/karrier/#nyitott-poziciok', en: '/en/careers/#open-positions' },
  selection: { hu: '/karrier/#kivalasztasi-folyamat', en: '/en/careers/#selection-process' },
  whyUs: { hu: '/karrier/#miert-mi', en: '/en/careers/#why-us' },
  benefits: { hu: '/karrier/#amit-kinalunk', en: '/en/careers/#benefits' },
  testimonials: { hu: '/karrier/#kollegaink-mondtak', en: '/en/careers/#testimonials' },
  sendCv: { hu: '/karrier/#cv-bekuldese', en: '/en/careers/#send-cv' },
  careersContact: { hu: '/karrier/#kapcsolat', en: '/en/careers/#contact' },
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
  certs: { hu: 'kepesiteseink', en: 'certifications' },
  partners: { hu: 'partnereink', en: 'clients' },
  leaders: { hu: 'vezetoink', en: 'leadership' },
  pentest: { hu: 'penetracios-teszt', en: 'penetration-testing' },
} as const satisfies Record<string, Record<Lang, string>>;

/** Sections of the continuous Karrier page (element ids). */
export const careersAnchors = {
  openPositions: { hu: 'nyitott-poziciok', en: 'open-positions' },
  selection: { hu: 'kivalasztasi-folyamat', en: 'selection-process' },
  whyUs: { hu: 'miert-mi', en: 'why-us' },
  benefits: { hu: 'amit-kinalunk', en: 'benefits' },
  testimonials: { hu: 'kollegaink-mondtak', en: 'testimonials' },
  sendCv: { hu: 'cv-bekuldese', en: 'send-cv' },
  careersContact: { hu: 'kapcsolat', en: 'contact' },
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
