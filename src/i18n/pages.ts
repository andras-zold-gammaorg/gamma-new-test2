import type { Lang, RouteKey } from './routes';

/** Human-readable page names (menu, sub-navigation tabs, breadcrumbs). */
const labels: Record<RouteKey, Record<Lang, string>> = {
  home: { hu: 'Rólunk', en: 'About us' },
  certs: { hu: 'Képesítéseink', en: 'Certifications' },
  partners: { hu: 'Partnereink', en: 'Clients' },
  leaders: { hu: 'Vezetőink', en: 'Leadership' },
  aboutFaq: { hu: 'Gyakori kérdések', en: 'FAQ' },
  itsec: { hu: 'IT Security', en: 'IT Security' },
  pentest: { hu: 'Penetration test', en: 'Penetration testing' },
  itaudit: { hu: 'IT audit felkészítés', en: 'IT audit preparation' },
  training: { hu: 'Oktatás', en: 'Training' },
  itsecFaq: { hu: 'Gyakori kérdések', en: 'FAQ' },
  research: { hu: 'Research', en: 'Research' },
  software: { hu: 'Software', en: 'Software' },
  recruitment: { hu: 'Recruitment', en: 'Recruitment' },
  careers: { hu: 'Csatlakozz csapatunkba', en: 'Join our team' },
  openPositions: { hu: 'Nyitott pozícióink', en: 'Open positions' },
  selection: { hu: 'Kiválasztási folyamat', en: 'Selection process' },
  whyUs: { hu: 'Miért jó nálunk dolgozni?', en: 'Why work with us' },
  benefits: { hu: 'Amit kínálunk', en: 'What we offer' },
  testimonials: { hu: 'Kollégáink mondták', en: 'What colleagues say' },
  sendCv: { hu: 'CV beküldése', en: 'Send your CV' },
  careersContact: { hu: 'Lépj velünk kapcsolatba', en: 'Get in touch' },
  blog: { hu: 'Blog', en: 'Blog' },
  contact: { hu: 'Kapcsolat', en: 'Contact' },
  quote: { hu: 'Ajánlat kérés', en: 'Request a quote' },
  privacy: { hu: 'Adatvédelmi tájékoztató', en: 'Privacy policy' },
  legal: { hu: 'Impresszum', en: 'Legal notice' },
};

/** Short tab labels where the full name is too long for the sub-navigation. */
const short: Partial<Record<RouteKey, Record<Lang, string>>> = {
  itsec: { hu: 'Áttekintés', en: 'Overview' },
  careers: { hu: 'Csatlakozz', en: 'Join us' },
  whyUs: { hu: 'Miért mi?', en: 'Why us' },
  careersContact: { hu: 'Kapcsolat', en: 'Contact' },
};

export const pageLabel = (key: RouteKey, lang: Lang) => labels[key][lang];
export const tabLabel = (key: RouteKey, lang: Lang) => short[key]?.[lang] ?? labels[key][lang];
