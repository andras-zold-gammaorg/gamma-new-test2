export type Lang = 'hu' | 'en';
export const langs: Lang[] = ['hu', 'en'];

/** Fixed pages, localized paths. Always with trailing slash. */
export const routes = {
  home: { hu: '/', en: '/en/' },
  services: { hu: '/szolgaltatasok/', en: '/en/services/' },
  itsec: { hu: '/szolgaltatasok/it-security/', en: '/en/services/it-security/' },
  research: { hu: '/szolgaltatasok/research/', en: '/en/services/research/' },
  software: { hu: '/szolgaltatasok/software/', en: '/en/services/software/' },
  recruitment: { hu: '/szolgaltatasok/recruitment/', en: '/en/services/recruitment/' },
  careers: { hu: '/karrier/', en: '/en/careers/' },
  blog: { hu: '/blog/', en: '/en/blog/' },
  contact: { hu: '/kapcsolat/', en: '/en/contact/' },
  quote: { hu: '/ajanlatkeres/', en: '/en/request-a-quote/' },
  privacy: { hu: '/adatvedelem/', en: '/en/privacy/' },
  legal: { hu: '/impresszum/', en: '/en/legal-notice/' },
} as const satisfies Record<string, Record<Lang, string>>;

export type RouteKey = keyof typeof routes;
export type Alternates = Record<Lang, string>;

export const r = (key: RouteKey, lang: Lang) => routes[key][lang];
export const alt = (key: RouteKey): Alternates => routes[key];

export const serviceUrl = (lang: Lang, slug: string) => `${routes.itsec[lang]}${slug}/`;
export const jobUrl = (lang: Lang, slug: string) => `${routes.careers[lang]}${slug}/`;
export const postUrl = (lang: Lang, slug: string) => `${routes.blog[lang]}${slug}/`;
