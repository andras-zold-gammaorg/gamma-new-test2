import type { ImageMetadata } from 'astro';
import type { Lang, RouteKey } from '../i18n/routes';

import ceh from '../assets/certs/CEH.png';
import cism from '../assets/certs/CISM.png';
import istqb from '../assets/certs/ISQB.png';
import osce from '../assets/certs/OSCE.png';
import oscp from '../assets/certs/OSCP.png';
import oswp from '../assets/certs/OSWP.png';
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

/** Képesítéseink page text (spec p. 44–45). */
export const certPage: Record<Lang, { title: string; paras: string[]; featuredTitle: string; othersTitle: string; closing: string }> = {
  hu: {
    title: 'Szakértelem és nemzetközi képesítések',
    paras: [
      'A GAMMAORG számára a magas szintű szakmai tudás és a folyamatos fejlődés alapvető érték. Kollégáink széles körű informatikai és kiberbiztonsági végzettségekkel rendelkeznek, többek között ICT biztonsági szakértői, mérnökinformatikus és programtervező informatikus képesítésekkel, BSc, MSc és PhD fokozaton.',
      'Szakértőink tudását emellett számos nemzetközileg elismert szakmai minősítés igazolja, amelyek az etikus hackelés, a sérülékenységkutatás, a penetrációs tesztelés, a biztonsági auditálás és az információbiztonsági menedzsment területén tanúsítják kompetenciájukat.',
      'Kiemelt minősítéseink közé tartoznak az Offensive Security szakmai tanúsítványai (OSEE, OSCP, OSCE, OSWP, OSWE), valamint olyan nemzetközi képesítések, mint a CISM, a CISA és a CEH.',
      'Hiszünk a folyamatos fejlődésben és a szakmai kiválóságban. Kollégáink képzését és nemzetközi képesítéseinek megszerzését időben és anyagilag is támogatjuk, mert a kiemelkedő szakértelem a folyamatos tanulás eredménye.',
    ],
    featuredTitle: 'Kiemelt szakmai minősítéseink',
    othersTitle: 'További minősítések',
    closing:
      'A folyamatos szakmai képzés és a nemzetközi minősítések megszerzése biztosítja, hogy ügyfeleinket naprakész tudással, korszerű módszertanokkal és magas szintű technikai kompetenciával támogassuk.',
  },
  en: {
    title: 'Expertise and international certifications',
    paras: [
      'For GAMMAORG, high-level professional knowledge and continuous development are core values. Our colleagues hold a wide range of IT and cybersecurity degrees, including ICT security expert, computer engineering and software engineering qualifications at BSc, MSc and PhD level.',
      'Our experts’ knowledge is also proven by many internationally recognised certifications covering ethical hacking, vulnerability research, penetration testing, security auditing and information security management.',
      'Our key certifications include the Offensive Security certifications (OSEE, OSCP, OSCE, OSWP, OSWE) and international qualifications such as CISM, CISA and CEH.',
      'We believe in continuous development and professional excellence. We support our colleagues’ training and international certifications with both time and money, because outstanding expertise is the result of continuous learning.',
    ],
    featuredTitle: 'Key certifications',
    othersTitle: 'Further certifications',
    closing:
      'Continuous training and international certifications ensure that we support our clients with up-to-date knowledge, modern methodologies and a high level of technical competence.',
  },
};

export type Cert = { code: string; name: string; img?: ImageMetadata; desc?: Record<Lang, string> };
/** Featured three (spec p. 45) – OSEE and OSWE logos still missing (TODO). */
export const featuredCerts: Cert[] = [
  {
    code: 'OSEE',
    name: 'OffSec Exploitation Expert',
    desc: {
      hu: 'A magas szintű sérülékenységkutatási, exploitfejlesztési és rendszerbiztonsági elemzési szakértelem igazolása.',
      en: 'Proof of high-level expertise in vulnerability research, exploit development and system security analysis.',
    },
  },
  {
    code: 'OSWE',
    name: 'OffSec Web Expert',
    desc: {
      hu: 'A webalkalmazások mélyreható biztonsági elemzéséhez, forráskódvizsgálatához és sérülékenységeinek feltárásához szükséges szakértelem igazolása.',
      en: 'Proof of the expertise needed for in-depth security analysis, source code review and vulnerability discovery of web applications.',
    },
  },
  {
    code: 'OSCP',
    name: 'OffSec Certified Professional',
    img: oscp,
    desc: {
      hu: 'A gyakorlati penetrációs tesztelési, sérülékenység-feltárási és támadóoldali biztonsági vizsgálati kompetenciák nemzetközileg ismert igazolása.',
      en: 'Internationally recognised proof of hands-on penetration testing, vulnerability discovery and offensive security assessment skills.',
    },
  },
];
export const otherCerts: Cert[] = [
  { code: 'OSCE', name: 'Offensive Security Certified Expert', img: osce },
  { code: 'OSWP', name: 'Offensive Security Wireless Professional', img: oswp },
  { code: 'ARTE', name: 'AWS Red Team Expert' },
  { code: 'HTB Dante', name: 'Hack The Box Dante Certification' },
  { code: 'CTFL', name: 'ISTQB Certified Tester – Foundation Level', img: istqb },
  { code: 'CTAL-SEC', name: 'ISTQB Certified Tester – Advanced Level, Security Tester', img: istqb },
  { code: 'CISM', name: 'Certified Information Security Manager', img: cism },
  { code: 'CISA', name: 'Certified Information Systems Auditor' },
  { code: 'CEH', name: 'Certified Ethical Hacker', img: ceh },
];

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

/** Partnereink page (spec p. 46). */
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

/** Kept for compatibility (first build). */
export const partnersText: Record<Lang, string[]> = {
  hu: ['Olyan neves partnerekkel dolgoztunk és dolgozunk együtt, mint a Magyar Posta, NN Biztosító, KPMG Hungária, Kapos Holding Zrt, Magyar Irattár Zrt, MeDirect Bank PLC, Wizz Air.'],
  en: ['We have worked and continue to work with renowned partners such as Magyar Posta, NN Insurance, KPMG Hungary, Kapos Holding Zrt, Magyar Irattár Zrt, MeDirect Bank PLC and Wizz Air.'],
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
