import type { ImageMetadata } from 'astro';
import type { Lang } from '../i18n/routes';

import ceh from '../assets/certs/CEH.png';
import cism from '../assets/certs/CISM.png';
import istqb from '../assets/certs/ISQB.png';
import osce from '../assets/certs/OSCE.png';
import oscp from '../assets/certs/OSCP.png';
import oswp from '../assets/certs/OSWP.png';

const partnerLogos = import.meta.glob<{ default: ImageMetadata }>('../assets/partners/*.png', { eager: true });

export const aboutText: Record<Lang, string[]> = {
  hu: [
    'A Gammaorg Zrt. 2019-ben alakult, Szeged és Budapest belvárosában rendelkezünk irodával.',
    'Munkatársaink informatikai fejlesztésben, tanácsadásban, és az etikus hackelés módszereiben jártas tapasztalt szakemberek. Erre a szakemberbázisra építve, **fő profilunk az IT biztonság területe**.',
    'A felmerülő feladatokat a megrendelői igények szerint rugalmasan és diszkrét módon végezzük el, akár rövid határidőkkel is, és minden esetben egyedi megoldásokat nyújtunk az ügyfeleink számára.',
    'Szolgáltatásaink kis-közép és nagyvállalkozásoknak szólnak elsősorban az informatikai biztonság területére összpontosítva.',
  ],
  en: [
    'Gammaorg Zrt. was founded in 2019 and has offices in the city centres of Szeged and Budapest.',
    'Our colleagues are experienced professionals in IT development, consulting and ethical hacking methods. Building on this team, **our core focus is IT security**.',
    'We handle every task flexibly and discreetly according to our clients’ needs, even at short notice, and always provide tailored solutions.',
    'Our services are aimed at small, medium and large enterprises, with a primary focus on information security.',
  ],
};

export const certIntro: Record<Lang, string> = {
  hu: 'Vállalatunk számára a kollégák szakmai fejlesztése kulcsfontosságú, így folyamatosan bővülő képesítésekkel rendelkezik a csapatunk:',
  en: 'Our colleagues’ professional development is key to us, so our team holds a continuously growing set of qualifications:',
};

export const certList = [
  'OSEE (Offensive Security Exploitation Expert)',
  'OSCP (Offensive Security Certified Professional)',
  'OSCE (Offensive Security Certified Expert)',
  'OSWP (Offensive Security Wireless Professional)',
  'OSWE (Offensive Security Web Expert)',
  'HTB Dante Certification',
  'ARTE (AWS Red Team Expert)',
  'ISTQB Certified Tester – Foundation Level (CTFL)',
  'ISTQB Certified Tester – Advanced Level, Security Tester (CTAL-SEC)',
  'CISM (Certified Information Security Manager)',
  'CISA (Certified Information Systems Auditor)',
  'CEH (Certified Ethical Hacker)',
];

/**
 * Badge logos taken from the current gammaorg.hu site. Still missing (TODO.md):
 * OSEE, OSWE, HTB Dante, ARTE, CISA – add PNG/SVG files to src/assets/certs/ and list them here.
 */
export const certBadges: { name: string; img: ImageMetadata }[] = [
  { name: 'OSCP', img: oscp },
  { name: 'OSCE', img: osce },
  { name: 'OSWP', img: oswp },
  { name: 'CEH', img: ceh },
  { name: 'CISM', img: cism },
  { name: 'ISTQB', img: istqb },
];

export const partnersText: Record<Lang, string[]> = {
  hu: [
    'Olyan neves partnerekkel dolgoztunk és dolgozunk együtt, mint a Magyar Posta, NN Biztosító, KPMG Hungária, Kapos Holding Zrt, Magyar Irattár Zrt, MeDirect Bank PLC, Wizz Air.',
    'Állandó partnereink egyikének sem volt eddig informatikai incidense, így informatikai támadásból eredő kár nem érte őket.',
  ],
  en: [
    'We have worked and continue to work with renowned partners such as Magyar Posta, NN Insurance, KPMG Hungary, Kapos Holding Zrt, Magyar Irattár Zrt, MeDirect Bank PLC and Wizz Air.',
    'None of our regular partners has had an IT incident so far, so none of them has suffered damage from a cyberattack.',
  ],
};

const partnerNames: Record<string, string> = {
  accesdata: 'AccessData',
  arcadia: 'Arcadia',
  atev: 'ATEV',
  cisco: 'Cisco',
  'europa-alapkezelo': 'Európa Alapkezelő',
  fundamenta: 'Fundamenta',
  gladiator: 'Gladiátor',
  iszt: 'ISZT',
  'kapos-holding': 'Kapos Holding',
  kometa: 'Kométa',
  kpmg: 'KPMG',
  'lab-cup': 'Lab Cup',
  'me-direct': 'MeDirect',
  'mfb-invest': 'MFB Invest',
  nn: 'NN',
  opswat: 'OPSWAT',
  posta: 'Magyar Posta',
  'titan-faktor-zrt': 'Titán Faktor Zrt.',
  univer: 'Univer',
  'wizz-air': 'Wizz Air',
};
// Featured ones first (named in the text), the rest alphabetically
const order = ['posta', 'nn', 'kpmg', 'kapos-holding', 'me-direct', 'wizz-air', 'cisco'];

export const partners = Object.entries(partnerLogos)
  .map(([path, mod]) => {
    const id = path.split('/').pop()!.replace('.png', '');
    return { id, name: partnerNames[id] ?? id, img: mod.default };
  })
  .sort((a, b) => {
    const ia = order.indexOf(a.id);
    const ib = order.indexOf(b.id);
    if (ia !== -1 || ib !== -1) return (ia === -1 ? 99 : ia) - (ib === -1 ? 99 : ib);
    return a.name.localeCompare(b.name, 'hu');
  });

export type Person = {
  name: string;
  role: Record<Lang, string>;
  photo?: ImageMetadata;
  email?: string;
  linkedin?: string;
};

// TODO (TODO.md): photos for everyone; positions for Csatai Bálint, Dr. Németh Zoltán, Zöld András;
// name / email / LinkedIn of the Sales Manager.
const tbd = { hu: 'Pozíció hamarosan', en: 'Position coming soon' };
export const owner: Person = { name: 'Bartalus Károly', role: { hu: 'Tulajdonos', en: 'Owner' } };
export const leaders: Person[] = [
  { name: 'Csatai Bálint', role: tbd },
  { name: 'Dr. Németh Zoltán', role: tbd },
  { name: 'Zöld András', role: tbd },
  {
    name: 'Szárics Diána',
    role: { hu: 'HR Manager', en: 'HR Manager' },
    email: 'diana.szarics@gammaorg.hu',
    linkedin: 'https://www.linkedin.com/in/di%C3%A1na-sz%C3%A1rics/',
  },
  {
    name: 'Sales Manager',
    role: { hu: 'Sales Manager', en: 'Sales Manager' },
    // TODO: real name, email and LinkedIn of the Sales Manager
    email: 'info@gammaorg.hu',
  },
];

export const hrTeam: Person[] = [
  {
    name: 'Szárics Diána',
    role: { hu: 'HR Manager', en: 'HR Manager' },
    email: 'diana.szarics@gammaorg.hu',
    linkedin: 'https://www.linkedin.com/in/di%C3%A1na-sz%C3%A1rics/',
  },
  {
    name: 'Gottschling Petra',
    role: { hu: 'HR Assistant and Office Manager', en: 'HR Assistant and Office Manager' },
    email: 'petra.gottschling@gammaorg.hu',
    linkedin: 'https://www.linkedin.com/in/petra-gottschling-246b7b365/',
  },
];
