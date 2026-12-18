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

/** Other services and business lines, for the quote form's multi-select (spec Dec 2026). */
export const businessLines = {
  hu: [
    { id: 'itaudit', label: 'IT audit felkészítés' },
    { id: 'training', label: 'Oktatás – IT Security képzések' },
    { id: 'software', label: 'Software – egyedi szoftverfejlesztés' },
    { id: 'recruitment', label: 'Recruitment – IT szakemberek toborzása' },
    { id: 'research', label: 'Research' },
  ],
  en: [
    { id: 'itaudit', label: 'IT audit preparation' },
    { id: 'training', label: 'Training – IT security courses' },
    { id: 'software', label: 'Software – custom software development' },
    { id: 'recruitment', label: 'Recruitment – hiring IT professionals' },
    { id: 'research', label: 'Research' },
  ],
} satisfies Record<Lang, { id: string; label: string }[]>;

export const allQuoteOptionIds = [...serviceIds, ...businessLines.hu.map((b) => b.id)];
