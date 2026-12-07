import type { Lang } from '../i18n/routes';

/**
 * Home page story: one security assessment, start to finish.
 * Texts are built from the client's FAQ answers (Összesített szövegek / Gamma új weboldal tartalma.docx).
 * The findings are illustrative categories taken from the service descriptions, labelled "Példa / Example".
 */
export type Chapter = { key: string; title: string; text: string[] };

export const storyIntro: Record<Lang, { label: string; title: string; lead: string }> = {
  hu: {
    label: 'Egy vizsgálat útja',
    title: 'Így dolgozunk – az első üzenettől az utóellenőrzésig.',
    lead: 'Minden informatikai rendszer és vállalati környezet egyedi. Egy vizsgálat mégis mindig ugyanazokon a lépéseken halad végig.',
  },
  en: {
    label: 'How an assessment runs',
    title: 'How we work – from the first message to the retest.',
    lead: 'Every IT system and corporate environment is unique. Yet every assessment follows the same steps.',
  },
};

export const chapters: Record<Lang, Chapter[]> = {
  hu: [
    {
      key: 'contact',
      title: 'Megkeresés',
      text: [
        'Röviden bemutatod az igényt vagy a felmerült informatikai biztonsági problémát – így meg tudjuk határozni a megfelelő szolgáltatást.',
      ],
    },
    {
      key: 'scope',
      title: 'Felmérés és ajánlat',
      text: [
        'Az igények és a vizsgálat céljának megismerése után szakembereink egyeztetik veled a vizsgálati módszereket és a vizsgálat terjedelmét.',
        'A díjat és a tartalmat a rendszered sajátosságaihoz igazítjuk.',
      ],
    },
    {
      key: 'test',
      title: 'Vizsgálat',
      text: [
        'Ellenőrzött és engedélyezett körülmények között keressük a kihasználható sérülékenységeket – a projekthez igazított black-box, grey-box vagy white-box megközelítéssel.',
      ],
    },
    {
      key: 'report',
      title: 'Jelentés',
      text: [
        'Részletes szakvéleményt és vizsgálati jegyzőkönyvet kapsz: a feltárt sérülékenységeket kockázati szint szerint besoroljuk, és konkrét javaslatot adunk az elhárításukra.',
      ],
    },
    {
      key: 'retest',
      title: 'Utóellenőrzés',
      text: [
        'A javítások után újra megvizsgáljuk a korábban feltárt sérülékenységeket, így ellenőrizhető, hogy a kockázat valóban megszűnt-e.',
      ],
    },
  ],
  en: [
    {
      key: 'contact',
      title: 'First contact',
      text: ['You briefly describe your need or the IT security issue you are facing – so we can identify the right service.'],
    },
    {
      key: 'scope',
      title: 'Scoping and quote',
      text: [
        'Once we understand your needs and the goal of the assessment, our experts agree the testing methods and scope with you.',
        'Price and content are tailored to the specifics of your system.',
      ],
    },
    {
      key: 'test',
      title: 'Testing',
      text: [
        'Under controlled and authorised conditions we look for exploitable vulnerabilities – with a black-box, grey-box or white-box approach tailored to the project.',
      ],
    },
    {
      key: 'report',
      title: 'Report',
      text: [
        'You receive a detailed expert opinion and test report: the vulnerabilities found are rated by risk, with concrete recommendations for fixing them.',
      ],
    },
    {
      key: 'retest',
      title: 'Retest',
      text: ['After the fixes we examine the previously found vulnerabilities again, so you can verify that the risk is really gone.'],
    },
  ],
};

export const stageText: Record<
  Lang,
  { example: string; findings: { name: string; risk: string; level: 'crit' | 'high' | 'med' }[]; fixed: string; scope: string; report: string; nodes: Record<string, string> }
> = {
  hu: {
    example: 'Példa',
    report: 'Vizsgálati jegyzőkönyv',
    scope: 'Vizsgálati terjedelem',
    fixed: 'Megszűnt',
    findings: [
      { name: 'Gyenge jogosultságkezelés', risk: 'Kritikus', level: 'crit' },
      { name: 'Elavult TLS-konfiguráció', risk: 'Magas', level: 'high' },
      { name: 'Feleslegesen nyitott port', risk: 'Közepes', level: 'med' },
    ],
    nodes: {
      web: 'Webalkalmazás',
      api: 'API',
      mobile: 'Mobil app',
      wifi: 'Wi-Fi',
      net: 'Hálózat',
      ws: 'Munkaállomás',
      iot: 'IoT',
      users: 'Felhasználók',
      server: 'Szerver',
    },
  },
  en: {
    example: 'Example',
    report: 'Test report',
    scope: 'Scope',
    fixed: 'Fixed',
    findings: [
      { name: 'Weak access control', risk: 'Critical', level: 'crit' },
      { name: 'Outdated TLS configuration', risk: 'High', level: 'high' },
      { name: 'Unnecessarily open port', risk: 'Medium', level: 'med' },
    ],
    nodes: {
      web: 'Web app',
      api: 'API',
      mobile: 'Mobile app',
      wifi: 'Wi-Fi',
      net: 'Network',
      ws: 'Workstation',
      iot: 'IoT',
      users: 'Users',
      server: 'Server',
    },
  },
};
