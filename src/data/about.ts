import type { ImageMetadata } from 'astro';
import type { Lang, RouteKey } from '../i18n/routes';

import osce3 from '../assets/certs/OSCE3.png';
import osee from '../assets/certs/OSEE.png';
import ceh from '../assets/certs/CEH.png';
import cisa from '../assets/certs/CISA.png';
import cism from '../assets/certs/CISM.png';
import cnp from '../assets/certs/CNP.png';
import cpsa from '../assets/certs/CPSA.png';
import crest from '../assets/certs/CREST.png';
import gpen from '../assets/certs/GPEN.png';
import iso27001 from '../assets/certs/ISO-27001.png';
import iso9001 from '../assets/certs/ISO-9001.png';
import oscp from '../assets/certs/OSCP.png';
import oswp from '../assets/certs/OSWP.png';
import oswe from '../assets/certs/OSWE.png';
import pKaroly from '../assets/team/bartalus-karoly.png';
import pBalint from '../assets/team/csatai-balint.png';
import pAnna from '../assets/team/cseke-anna.png';
import pPetra from '../assets/team/gottschling-petra.png';
import pZoltan from '../assets/team/nemeth-zoltan.png';
import pDiana from '../assets/team/szarics-diana.png';
import pAndras from '../assets/team/zold-andras.png';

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

/** Home hero (spec Dec 2026, „Főoldal" feedback). */
export const homeHero: Record<Lang, { title: string; subtitle: string }> = {
  hu: {
    title: 'Feltárjuk a sérülékenységeket, mielőtt mások kihasználnák őket.',
    subtitle:
      'A GAMMAORG elsődlegesen kiberbiztonsági vállalat, amelynek fő profilja a penetrációs tesztelés és az etikus hackelés. Emellett IT auditokra való felkészítéssel, információbiztonsági tanácsadással, valamint saját kutatási és fejlesztési tevékenységgel is foglalkozik.',
  },
  en: {
    title: 'We uncover vulnerabilities before others exploit them.',
    subtitle:
      'GAMMAORG is primarily a cybersecurity company whose core focus is penetration testing and ethical hacking. We also prepare companies for IT audits, provide information security consulting and carry out our own research and development.',
  },
};

/** Added to the Rólunk intro (feedback: „ezzel legyen kiegészítve"). */
export const aboutAddition: Record<Lang, string> = {
  hu: 'A Gammaorg Zrt. magyarországi penetration testing szolgáltató, magyar és nemzetközi ügyfelekkel (pl. Web, API, hálózat, infrastruktúra és mobil pentest), manuális és automatizált tesztelést végzünk. A szakértői riport és javítás utáni újratesztelést is végezzük.',
  en: 'Gammaorg Zrt. is a Hungarian penetration testing provider with Hungarian and international clients (e.g. web, API, network, infrastructure and mobile pentests), performing manual and automated testing. We deliver an expert report and also retest after remediation.',
};

/** Képesítéseink section text (spec p. 44–45). */
export const certPage: Record<Lang, { title: string; paras: string[]; closing: string }> = {
  hu: {
    title: 'Szakértelem és nemzetközi képesítések',
    paras: [
      'A GAMMAORG számára a magas szintű szakmai tudás és a folyamatos fejlődés alapvető érték. Kollégáink széles körű informatikai és kiberbiztonsági végzettségekkel rendelkeznek, többek között ICT biztonsági szakértői, mérnökinformatikus és programtervező informatikus képesítésekkel, BSc, MSc és PhD fokozaton.',
      'Szakértőink tudását emellett számos nemzetközileg elismert szakmai minősítés igazolja, amelyek az etikus hackelés, a sérülékenységkutatás, a penetrációs tesztelés, a biztonsági auditálás és az információbiztonsági menedzsment területén tanúsítják kompetenciájukat.',
      'Kiemelt minősítéseink közé tartoznak az Offensive Security szakmai tanúsítványai (OSEE, OSCP, OSCE³, OSWP, OSWE), valamint olyan nemzetközi képesítések, mint a CISM, a CISA és a CEH.',
      'Hiszünk a folyamatos fejlődésben és a szakmai kiválóságban. Kollégáink képzését és nemzetközi képesítéseinek megszerzését időben és anyagilag is támogatjuk, mert a kiemelkedő szakértelem a folyamatos tanulás eredménye.',
    ],
    closing:
      'A folyamatos szakmai képzés és a nemzetközi minősítések megszerzése biztosítja, hogy ügyfeleinket naprakész tudással, korszerű módszertanokkal és magas szintű technikai kompetenciával támogassuk.',
  },
  en: {
    title: 'Expertise and international certifications',
    paras: [
      'For GAMMAORG, high-level professional knowledge and continuous development are core values. Our colleagues hold a wide range of IT and cybersecurity degrees, including ICT security expert, computer engineering and software engineering qualifications at BSc, MSc and PhD level.',
      'Our experts’ knowledge is also proven by many internationally recognised certifications covering ethical hacking, vulnerability research, penetration testing, security auditing and information security management.',
      'Our key certifications include the Offensive Security certifications (OSEE, OSCP, OSCE³, OSWP, OSWE) and international qualifications such as CISM, CISA and CEH.',
      'We believe in continuous development and professional excellence. We support our colleagues’ training and international certifications with both time and money, because outstanding expertise is the result of continuous learning.',
    ],
    closing:
      'Continuous training and international certifications ensure that we support our clients with up-to-date knowledge, modern methodologies and a high level of technical competence.',
  },
};

/**
 * OffSec badges from the client (Dec 2026; originals in source-material/certs/, lettering filled with white for dark
 * backgrounds). Main page and footer show mainCerts; the penetration test page shows all five.
 */
export const offsecCerts: { name: string; img: ImageMetadata }[] = [
  { name: 'OSEE', img: osee },
  { name: 'OSCE³', img: osce3 },
  { name: 'OSCP', img: oscp },
  { name: 'OSWP', img: oswp },
  { name: 'OSWE', img: oswe },
];
export const mainCerts = offsecCerts.slice(0, 4);
/** Other certificates (client's files, white background): shown on white tiles on the penetration test page. */
export const otherCerts: { name: string; img: ImageMetadata }[] = [
  { name: 'CEH – Certified Ethical Hacker', img: ceh },
  { name: 'GPEN – GIAC Penetration Tester', img: gpen },
  { name: 'CPSA – CREST Practitioner Security Analyst', img: cpsa },
  { name: 'CISM – Certified Information Security Manager', img: cism },
  { name: 'CISA – Certified Information Systems Auditor', img: cisa },
  { name: 'CNP – Certified Nuclear Professional', img: cnp },
  { name: 'CREST', img: crest },
  { name: 'ISO 9001', img: iso9001 },
  { name: 'ISO/IEC 27001', img: iso27001 },
];

/** Partnereink section (spec p. 46). */
export const partnersPage: Record<Lang, { title: string; subtitle: string; lead: string; paras: string[]; strong: string; note: string; industriesTitle: string }> = {
  hu: {
    title: 'Partnereink',
    subtitle: 'Többek között, ők már minket választottak',
    lead: 'Partnereink bizalma a legnagyobb elismerés számunkra.',
    paras: [
      'Büszkék vagyunk arra, hogy munkánkkal számos meghatározó hazai és nemzetközi vállalat informatikai biztonságának támogatásához járulhatunk hozzá.',
      'Együttműködéseink alapja a kölcsönös bizalom, a magas szintű szakmai felkészültség és az informatikai kockázatok tudatos kezelése.',
    ],
    strong: 'A biztonság a megelőzéssel kezdődik!',
    note: 'Ügyfeleink többsége diszkréciót kér, ezért az alábbi lista nem teljes.',
    industriesTitle: 'Iparágak',
  },
  en: {
    title: 'Our clients',
    subtitle: 'Among others, they have already chosen us',
    lead: 'Our clients’ trust is our greatest recognition.',
    paras: [
      'We are proud that our work contributes to the IT security of many leading Hungarian and international companies.',
      'Our cooperation is built on mutual trust, a high level of professional expertise and the conscious management of IT risks.',
    ],
    strong: 'Security starts with prevention!',
    note: 'Most of our clients ask for discretion, so the list below is not complete.',
    industriesTitle: 'Industries',
  },
};
export const industries: { icon: 'bank' | 'factory' | 'monitor' | 'plane' | 'building' | 'cart'; t: Record<Lang, string>; d: Record<Lang, string> }[] = [
  { icon: 'bank', t: { hu: 'Pénzügyi szektor', en: 'Financial sector' }, d: { hu: 'Bankok, befektetési és pénzügyi szolgáltatók.', en: 'Banks, investment and financial service providers.' } },
  { icon: 'factory', t: { hu: 'Ipar és gyártás', en: 'Industry and manufacturing' }, d: { hu: 'Ipari, termelő- és élelmiszeripari vállalatok.', en: 'Industrial, production and food companies.' } },
  { icon: 'monitor', t: { hu: 'IT és technológia', en: 'IT and technology' }, d: { hu: 'Technológiai és informatikai szolgáltatók.', en: 'Technology and IT service providers.' } },
  { icon: 'plane', t: { hu: 'Közlekedés és logisztika', en: 'Transport and logistics' }, d: { hu: 'Légiközlekedési, postai és logisztikai vállalatok.', en: 'Aviation, postal and logistics companies.' } },
  { icon: 'building', t: { hu: 'Vállalati szolgáltatások', en: 'Business services' }, d: { hu: 'Tanácsadó, holding- és szolgáltató szervezetek.', en: 'Consulting, holding and service organisations.' } },
  { icon: 'cart', t: { hu: 'Kereskedelem és fogyasztási cikkek', en: 'Retail and consumer goods' }, d: { hu: 'Kereskedelmi és fogyasztási cikkeket gyártó vállalatok.', en: 'Retail and consumer goods manufacturers.' } },
];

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
  /** The area the person is responsible for (clickable – client feedback). */
  area?: { label: Record<Lang, string>; route: RouteKey };
};

// Area links for András (Software), Anna (Ajánlatkérés) and Károly (IT Security) are our mapping – confirm (TODO.md).
export const owner: Person = {
  name: 'Bartalus Károly',
  role: { hu: 'Owner & CTO', en: 'Owner & CTO' },
  photo: pKaroly,
  email: 'karoly.bartalus@gammaorg.hu',
  linkedin: 'https://www.linkedin.com/in/karoly-bartalus-a5b689333/',
  area: { label: { hu: 'IT Security', en: 'IT Security' }, route: 'itsec' },
};
export const leaders: Person[] = [
  { name: 'Csatai Bálint', role: { hu: 'Team Lead', en: 'Team Lead' }, photo: pBalint, area: { label: { hu: 'Research', en: 'Research' }, route: 'research' } },
  {
    name: 'Dr. Németh Zoltán',
    role: { hu: 'Lead Penetration Tester', en: 'Lead Penetration Tester' },
    photo: pZoltan,
    area: { label: { hu: 'Penetration Test', en: 'Penetration Testing' }, route: 'pentest' },
  },
  { name: 'Zöld András', role: { hu: 'Senior Full Stack Developer', en: 'Senior Full Stack Developer' }, photo: pAndras, area: { label: { hu: 'Software', en: 'Software' }, route: 'software' } },
  {
    name: 'Szárics Diána',
    role: { hu: 'HR Manager', en: 'HR Manager' },
    photo: pDiana,
    email: 'diana.szarics@gammaorg.hu',
    linkedin: 'https://www.linkedin.com/in/di%C3%A1na-sz%C3%A1rics/',
    area: { label: { hu: 'HR és Recruitment', en: 'HR and Recruitment' }, route: 'recruitment' },
  },
  {
    name: 'Cseke Anna',
    role: { hu: 'Sales Manager', en: 'Sales Manager' },
    photo: pAnna,
    email: 'anna.cseke@gammaorg.hu',
    linkedin: 'https://www.linkedin.com/in/anna-cseke-48a4b2161/',
    area: { label: { hu: 'Sales – ajánlatkérés', en: 'Sales – quotes' }, route: 'quote' },
  },
];

export const hrTeam: Person[] = [
  {
    name: 'Szárics Diána',
    role: { hu: 'HR Manager', en: 'HR Manager' },
    photo: pDiana,
    email: 'diana.szarics@gammaorg.hu',
    linkedin: 'https://www.linkedin.com/in/di%C3%A1na-sz%C3%A1rics/',
  },
  {
    name: 'Gottschling Petra',
    role: { hu: 'HR Assistant and Office Manager', en: 'HR Assistant and Office Manager' },
    photo: pPetra,
    email: 'petra.gottschling@gammaorg.hu',
    linkedin: 'https://www.linkedin.com/in/petra-gottschling-246b7b365/',
  },
];
export const dianaPhoto = pDiana;
