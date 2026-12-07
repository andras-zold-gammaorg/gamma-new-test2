import type { Lang } from '../i18n/routes';
import { servicesHu } from './services.hu';
import { servicesEn } from './services.en';

export type ServiceSection = {
  title?: string;
  text?: string[];
  items?: string[];
  after?: string[];
};

export type Service = {
  id: string;
  slug: string;
  title: string;
  /** Short line used on the button and in meta descriptions */
  lead: string;
  intro: string[];
  sections: ServiceSection[];
  cta: string;
  seoTitle: string;
  seoDescription: string;
};

/** Stable ids, in the order given by the spec. */
export const serviceIds = [
  'api',
  'source-code',
  'network',
  'segregation',
  'infrastructure',
  'iot',
  'consulting',
  'malware',
  'mobile',
  'workstation',
  'phishing',
  'red-team',
  'thick-client',
  'web-app',
  'wifi',
] as const;
export type ServiceId = (typeof serviceIds)[number];

const byLang: Record<Lang, Service[]> = { hu: servicesHu, en: servicesEn };

export const getServices = (lang: Lang) => byLang[lang];
export const getService = (lang: Lang, id: string) => byLang[lang].find((s) => s.id === id);

/** Other business lines, for the quote form's multi-select. */
export const businessLines = {
  hu: [
    { id: 'research', label: 'Research' },
    { id: 'software', label: 'Software – egyedi szoftver- és alkalmazásfejlesztés' },
    { id: 'recruitment', label: 'Recruitment' },
  ],
  en: [
    { id: 'research', label: 'Research' },
    { id: 'software', label: 'Software – custom software and application development' },
    { id: 'recruitment', label: 'Recruitment' },
  ],
} satisfies Record<Lang, { id: string; label: string }[]>;

export const allQuoteOptionIds = [...serviceIds, ...businessLines.hu.map((b) => b.id)];
