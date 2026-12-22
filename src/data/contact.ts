import type { Lang } from '../i18n/routes';

// NOTE: the spec lists +36 70 638 0467 everywhere except section 5 (+36 70 638 1395). 0467 is used – see TODO.md.
export const contact = {
  company: 'Gammaorg Zrt.',
  phone: '+36 70 638 0467',
  phoneHref: 'tel:+36706380467',
  email: 'info@gammaorg.hu',
  hrEmail: 'hr@gammaorg.hu',
  linkedin: 'https://hu.linkedin.com/company/gammaorg-zrt',
  youtube: 'https://youtu.be/r0dtcptiJnE?si=MW0w6AGnNM9dAb4m',
  /** same video, embedded on the careers page */
  youtubeId: 'r0dtcptiJnE',
};

export type Office = {
  id: 'budapest' | 'szeged';
  city: string;
  address: Record<Lang, string>;
  street: string;
  postalCode: string;
  mapQuery: string;
};

export const offices: Office[] = [
  {
    id: 'budapest',
    city: 'Budapest',
    address: {
      hu: '1051 Budapest, Szent István tér 11., B épület',
      en: 'Szent István tér 11, Building B, 1051 Budapest, Hungary',
    },
    street: 'Szent István tér 11., B épület',
    postalCode: '1051',
    mapQuery: 'Budapest, Szent István tér 11, 1051',
  },
  {
    id: 'szeged',
    city: 'Szeged',
    address: {
      hu: '6725 Szeged, Boldogasszony sugárút 63.',
      en: 'Boldogasszony sugárút 63, 6725 Szeged, Hungary',
    },
    street: 'Boldogasszony sugárút 63.',
    postalCode: '6725',
    mapQuery: 'Szeged, Boldogasszony sugárút 63, 6725',
  },
];

// TODO: replace with the client's own Google Maps links when provided ("[IDE KERÜL A TÉRKÉP LINKJE]").
export const mapEmbed = (o: Office, lang: Lang) =>
  `https://www.google.com/maps?q=${encodeURIComponent(o.mapQuery)}&hl=${lang}&z=16&output=embed`;
export const mapLink = (o: Office) =>
  `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(o.mapQuery)}`;
