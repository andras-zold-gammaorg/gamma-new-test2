import type { Lang } from '../i18n/routes';

/**
 * Content pages added in the December 2026 specification (spec pp. 48–54):
 * IT Security › Penetration test intro, IT audit felkészítés, Oktatás, Software, Recruitment.
 * HU text is the client's; EN is a translation (see TODO.md).
 */
export type Item = { t?: string; d: string };
export type Block =
  | { kind: 'text'; title?: string; paras: string[] }
  | { kind: 'list'; title?: string; lead?: string; items: Item[]; after?: string[]; numbered?: boolean; visual?: 'system' | 'timeline' | 'reasons' }
  | { kind: 'strong'; text: string };

export type ContentPage = {
  label: string;
  title: string;
  subtitle?: string;
  intro: string[];
  blocks: Block[];
  closing?: { title?: string; paras: string[]; strong?: string };
  seo: { title: string; description: string };
};

type L<T> = Record<Lang, T>;

/* ───────────── Penetration test ───────────── */
export const pentest: L<ContentPage & { steps: { title: string; text: string }[]; depth: { title: string; paras: string[] } }> = {
  hu: {
    label: 'IT Security — Penetration test',
    title: 'Penetrációs tesztelés és kiberbiztonság',
    intro: [
      'A GAMMAORG fő szakterülete a penetrációs tesztelés (penetration testing) és az etikus hackelés. Szakértőink támadói szemlélettel, valós támadási technikák alkalmazásával vizsgálják a vállalati informatikai rendszereket, webalkalmazásokat és hálózati infrastruktúrákat, hogy feltárják azok ténylegesen kihasználható sérülékenységeit.',
      'Nem csupán a biztonsági hiányosságok azonosítására törekszünk, hanem azok kihasználhatóságát és lehetséges következményeit is vizsgáljuk. Részletes szakmai riportokkal és konkrét javítási javaslatokkal segítjük ügyfeleinket informatikai környezetük védelmének megerősítésében.',
      'A penetrációs tesztelés mellett IT-biztonsági auditokkal, auditfelkészítéssel és kiberbiztonsági tanácsadással is támogatjuk partnereinket.',
    ],
    blocks: [
      {
        kind: 'list',
        visual: 'reasons',
        title: 'Mikor indokolt a penetrációs teszt?',
        lead: 'A penetrációs teszt nem kizárólag akkor szükséges, amikor már felmerült egy biztonsági probléma. A megelőző biztonsági vizsgálat segít időben felismerni és kezelni a kockázatokat.',
        items: [
          { d: 'Új webalkalmazás, informatikai rendszer vagy digitális szolgáltatás élesítése előtt.' },
          { d: 'Meglévő rendszerek jelentős fejlesztése vagy átalakítása után.' },
          { d: 'Új hálózati infrastruktúra vagy felhőalapú környezet bevezetésekor.' },
          { d: 'Ügyféladatokat, pénzügyi vagy más érzékeny információkat kezelő rendszerek esetében.' },
          { d: 'IT-biztonsági audit vagy megfelelőségi vizsgálat előtt.' },
          { d: 'Rendszeres időközönként, a vállalat biztonsági állapotának ellenőrzésére.' },
        ],
      },
      {
        kind: 'list',
        title: 'Nem csak sérülékenységeket találunk, hanem megmutatjuk a kockázatokat is!',
        lead: 'A vizsgálat végén részletes szakmai dokumentációt biztosítunk, amely alapján a vállalat pontos képet kaphat informatikai rendszereinek biztonsági állapotáról. Az eredmények tartalmazzák:',
        items: [
          { d: 'A feltárt sérülékenységek részletes leírását.' },
          { d: 'A sérülékenységek súlyossági és kockázati besorolását.' },
          { d: 'A kihasználhatóságot igazoló technikai bizonyítékokat.' },
          { d: 'A lehetséges üzleti és informatikai következményeket.' },
          { d: 'A javításhoz szükséges konkrét szakmai javaslatokat.' },
        ],
        after: ['Célunk, hogy a jelentés ne csupán a technikai szakemberek, hanem a vállalatvezetés számára is értelmezhető és hasznos legyen.'],
      },
    ],
    steps: [
      { title: 'Konzultáció és hatókör meghatározása', text: 'Megismerjük a vizsgálandó rendszert, az ügyféligényeket és a vizsgálat célját.' },
      { title: 'Felderítés és információgyűjtés', text: 'Feltérképezzük a támadási felületet és az érintett informatikai környezetet.' },
      { title: 'Penetrációs tesztelés', text: 'Manuális és automatizált technikákkal vizsgáljuk a sérülékenységeket és azok kihasználhatóságát.' },
      { title: 'Eredmények dokumentálása', text: 'Részletes jelentést és javítási javaslatokat készítünk.' },
      { title: 'Utóellenőrzés', text: 'Igény szerint ellenőrizzük, hogy a javítások valóban megszüntették-e a feltárt problémákat.' },
    ],
    depth: {
      title: 'Mély technikai tudás. Támadói szemlélet. Valós eredmények.',
      paras: [
        'A penetrációs tesztelés minőségét elsősorban az azt végző szakemberek tudása és tapasztalata határozza meg.',
        'A GAMMAORG csapata nemzetközileg elismert Offensive Security minősítésekkel, többek között OSEE, OSCP, OSCE³ és OSWE képesítésekkel rendelkezik.',
        'Számunkra a penetrációs tesztelés nem egy automatizált ellenőrzés lefuttatását jelenti, hanem a rendszerek mélyreható, szakértői vizsgálatát, a valós kockázatok feltárását és azok megértését.',
      ],
    },
    seo: {
      title: 'Penetrációs tesztelés és etikus hackelés',
      description:
        'Penetrációs tesztelés támadói szemlélettel: webalkalmazások, API-k, hálózatok és infrastruktúra vizsgálata részletes riporttal, kockázati besorolással és utóellenőrzéssel.',
    },
  },
  en: {
    label: 'IT Security — Penetration testing',
    title: 'Penetration testing and cybersecurity',
    intro: [
      'GAMMAORG’s core expertise is penetration testing and ethical hacking. Our experts examine corporate IT systems, web applications and network infrastructure with an attacker’s mindset and real attack techniques, to uncover the vulnerabilities that can actually be exploited.',
      'We don’t just identify security gaps – we also examine their exploitability and possible consequences. With detailed professional reports and concrete remediation advice, we help our clients strengthen the protection of their IT environment.',
      'Alongside penetration testing, we also support our partners with IT security audits, audit preparation and cybersecurity consulting.',
    ],
    blocks: [
      {
        kind: 'list',
        visual: 'reasons',
        title: 'When is a penetration test justified?',
        lead: 'A penetration test isn’t only needed once a security problem has already appeared. A preventive assessment helps recognise and handle risks in time.',
        items: [
          { d: 'Before launching a new web application, IT system or digital service.' },
          { d: 'After significant development or restructuring of existing systems.' },
          { d: 'When introducing new network infrastructure or a cloud environment.' },
          { d: 'For systems handling customer data, financial or other sensitive information.' },
          { d: 'Before an IT security audit or compliance review.' },
          { d: 'At regular intervals, to check the company’s security posture.' },
        ],
      },
      {
        kind: 'list',
        title: 'We don’t just find vulnerabilities – we show you the risks!',
        lead: 'At the end of the assessment you receive detailed professional documentation that gives an accurate picture of the security of your IT systems. The results include:',
        items: [
          { d: 'A detailed description of the vulnerabilities found.' },
          { d: 'Severity and risk ratings for each vulnerability.' },
          { d: 'Technical evidence proving exploitability.' },
          { d: 'The possible business and IT consequences.' },
          { d: 'Concrete professional recommendations for remediation.' },
        ],
        after: ['Our goal is a report that is meaningful and useful not only for technical staff but also for company management.'],
      },
    ],
    steps: [
      { title: 'Consultation and scoping', text: 'We get to know the system to be tested, your requirements and the goal of the assessment.' },
      { title: 'Reconnaissance and information gathering', text: 'We map the attack surface and the IT environment involved.' },
      { title: 'Penetration testing', text: 'Using manual and automated techniques we examine the vulnerabilities and their exploitability.' },
      { title: 'Documenting the results', text: 'We prepare a detailed report with remediation recommendations.' },
      { title: 'Retest', text: 'On request, we verify that the fixes have really eliminated the problems found.' },
    ],
    depth: {
      title: 'Deep technical knowledge. An attacker’s mindset. Real results.',
      paras: [
        'The quality of a penetration test is determined first and foremost by the knowledge and experience of the people performing it.',
        'The GAMMAORG team holds internationally recognised Offensive Security certifications, including OSEE, OSCP, OSCE³ and OSWE.',
        'For us, penetration testing doesn’t mean running an automated scan – it means an in-depth expert examination of your systems, uncovering and understanding the real risks.',
      ],
    },
    seo: {
      title: 'Penetration testing and ethical hacking',
      description:
        'Penetration testing with an attacker’s mindset: web applications, APIs, networks and infrastructure, with a detailed report, risk ratings and retesting.',
    },
  },
};

/* ───────────── IT audit felkészítés ───────────── */
export const itaudit: L<ContentPage> = {
  hu: {
    label: 'IT Security — IT audit felkészítés',
    title: 'Készüljön fel magabiztosan az informatikai biztonsági auditra!',
    intro: [
      'Egy informatikai audit sikeres teljesítéséhez nem elegendő a szükséges dokumentumok megléte: a vállalat informatikai rendszereinek, biztonsági folyamatainak és belső kontrolljainak is meg kell felelniük az elvárásoknak. A GAMMAORG szakértői támogatást nyújtanak vállalatának az IT- és információbiztonsági auditokra való felkészülésben. Felmérjük a meglévő informatikai környezetet, áttekintjük a kapcsolódó szabályzatokat és folyamatokat, valamint azonosítjuk azokat a hiányosságokat és kockázatokat, amelyek az audit során problémát jelenthetnek. A feltárt eltérések alapján konkrét, gyakorlati javaslatokat dolgozunk ki, és támogatjuk a szükséges intézkedések megtervezését. Célunk, hogy vállalata átláthatóbb, biztonságosabb és auditálásra felkészített informatikai környezettel rendelkezzen.',
    ],
    blocks: [
      {
        kind: 'list',
        title: 'Miben segítünk',
        items: [
          { t: 'Előzetes állapotfelmérés', d: 'a vállalat informatikai és információbiztonsági helyzetének áttekintése.' },
          { t: 'Hiányosságok feltárása', d: 'a meglévő biztonsági kontrollok, folyamatok és dokumentációk vizsgálata.' },
          { t: 'Kockázatelemzés', d: 'az azonosított hiányosságok kockázati szempontú értékelése és priorizálása.' },
          { t: 'Dokumentáció felülvizsgálata', d: 'informatikai és információbiztonsági szabályzatok, eljárásrendek és kapcsolódó dokumentumok áttekintése.' },
          { t: 'Intézkedési terv készítése', d: 'a szükséges javítások és fejlesztések meghatározása, priorizálása.' },
          { t: 'Szakértői támogatás', d: 'tanácsadás a felkészülési folyamat során, a szükséges intézkedések megvalósításának támogatása.' },
        ],
      },
      {
        kind: 'list',
        title: 'Hogyan zajlik a felkészítés',
        numbered: true,
        items: [
          { t: 'Igényfelmérés és egyeztetés', d: 'megismerjük a vállalat működését, az audit célját és az elvárásokat.' },
          { t: 'Előzetes felülvizsgálat', d: 'áttekintjük az informatikai környezetet, a dokumentációkat és a biztonsági kontrollokat.' },
          { t: 'Hiányosságok és kockázatok azonosítása', d: 'feltárjuk az audit szempontjából releváns eltéréseket.' },
          { t: 'Javaslatok és intézkedési terv', d: 'meghatározzuk a szükséges fejlesztéseket és azok prioritását.' },
          { t: 'Megvalósítás támogatása', d: 'szakértői segítséget nyújtunk a felkészülés során felmerülő informatikai biztonsági kérdésekben.' },
        ],
      },
    ],
    closing: {
      title: 'Felkészülten az audit kihívásaira',
      paras: [
        'A megfelelő felkészülés nemcsak az audit során felmerülő hiányosságok kockázatát csökkenti, hanem hosszú távon is hozzájárul a vállalat informatikai biztonságának és működési megbízhatóságának javításához.',
      ],
      strong: 'Vegye fel velünk a kapcsolatot, és készüljön fel szakértői támogatással a következő IT auditra!',
    },
    seo: {
      title: 'IT audit felkészítés – informatikai biztonsági auditra felkészítés',
      description:
        'Felkészítés IT- és információbiztonsági auditra: állapotfelmérés, hiányosságok feltárása, kockázatelemzés, dokumentáció-felülvizsgálat és intézkedési terv.',
    },
  },
  en: {
    label: 'IT Security — IT audit preparation',
    title: 'Prepare for your IT security audit with confidence!',
    intro: [
      'Passing an IT audit takes more than having the right documents: your IT systems, security processes and internal controls must also meet the requirements. GAMMAORG’s experts support your company in preparing for IT and information security audits. We assess your existing IT environment, review the related policies and processes, and identify the gaps and risks that could cause problems during the audit. Based on the findings we develop concrete, practical recommendations and support the planning of the necessary measures. Our goal is a more transparent, more secure, audit-ready IT environment for your company.',
    ],
    blocks: [
      {
        kind: 'list',
        title: 'How we help',
        items: [
          { t: 'Initial assessment', d: 'a review of your IT and information security situation.' },
          { t: 'Gap analysis', d: 'examining existing security controls, processes and documentation.' },
          { t: 'Risk analysis', d: 'risk-based evaluation and prioritisation of the gaps identified.' },
          { t: 'Documentation review', d: 'reviewing IT and information security policies, procedures and related documents.' },
          { t: 'Action plan', d: 'defining and prioritising the fixes and improvements needed.' },
          { t: 'Expert support', d: 'advice throughout the preparation and support in implementing the measures.' },
        ],
      },
      {
        kind: 'list',
        title: 'How the preparation works',
        numbered: true,
        items: [
          { t: 'Needs assessment and alignment', d: 'we get to know your operations, the goal of the audit and the requirements.' },
          { t: 'Preliminary review', d: 'we review the IT environment, the documentation and the security controls.' },
          { t: 'Identifying gaps and risks', d: 'we uncover the deviations relevant to the audit.' },
          { t: 'Recommendations and action plan', d: 'we define the improvements needed and their priority.' },
          { t: 'Implementation support', d: 'we provide expert help with the IT security questions that arise during preparation.' },
        ],
      },
    ],
    closing: {
      title: 'Ready for the challenges of the audit',
      paras: [
        'Proper preparation not only reduces the risk of gaps surfacing during the audit, it also improves your company’s IT security and operational reliability in the long run.',
      ],
      strong: 'Get in touch and prepare for your next IT audit with expert support!',
    },
    seo: {
      title: 'IT audit preparation – getting ready for an IT security audit',
      description:
        'Preparation for IT and information security audits: initial assessment, gap analysis, risk analysis, documentation review and an action plan.',
    },
  },
};

/* ───────────── Oktatás ───────────── */
export const training: L<ContentPage> = {
  hu: {
    label: 'IT Security — Oktatás',
    title: 'Fejlessze munkatársai kiberbiztonsági felkészültségét!',
    intro: [
      'A vállalatok informatikai biztonsága nagymértékben függ az alkalmazott technológiák mellett a munkatársak felkészültségétől és szakmai tudásától is. A folyamatosan változó kiberfenyegetések miatt elengedhetetlen, hogy az informatikai és biztonsági szakemberek naprakész ismeretekkel rendelkezzenek a támadási módszerekről, a sérülékenységekről és a hatékony védelmi megoldásokról.',
      'A GAMMAORG vállalatok számára nyújt IT Security oktatási szolgáltatásokat, amelyekkel támogatjuk a belső informatikai és információbiztonsági csapatok szakmai fejlődését. Képzéseink a penetrációs tesztelés és az etikus hackelés területén szerzett gyakorlati tapasztalatainkra épülnek, és az adott szervezet technológiai környezetéhez, feladataihoz és képzési igényeihez igazodnak.',
    ],
    blocks: [
      {
        kind: 'list',
        title: 'Vállalati képzési területeink',
        items: [
          { t: 'Etikus hackelés és támadói szemlélet', d: 'a kibertámadások módszertana, a támadási felületek feltérképezése és a sérülékenységek felismerése.' },
          { t: 'Penetrációs tesztelés', d: 'biztonsági vizsgálati módszerek, gyakorlati tesztelési technikák és az eredmények értékelése.' },
          { t: 'Hálózatbiztonság', d: 'vállalati hálózatok, infrastruktúrák és hálózati szolgáltatások biztonsági vizsgálata.' },
          { t: 'Webalkalmazás-biztonság', d: 'webes sérülékenységek, támadási technikák és biztonságos alkalmazásfejlesztési megoldások.' },
          { t: 'Rendszerbiztonság', d: 'szerverek, operációs rendszerek és vállalati informatikai környezetek védelme.' },
          { t: 'Biztonságos szoftverfejlesztés', d: 'fejlesztőcsapatok képzése a biztonságos programozás és az alkalmazásbiztonság területén.' },
        ],
      },
      {
        kind: 'text',
        title: 'A vállalat igényeire szabott képzések',
        paras: [
          'Oktatási programjainkat az adott vállalat informatikai környezetéhez, munkatársainak szakmai felkészültségéhez és üzleti céljaihoz igazítjuk. A képzések során az elméleti ismeretek mellett kiemelt szerepet kapnak a gyakorlati feladatok, a valósághű példák és az interaktív szakmai gyakorlatok. Célunk, hogy a résztvevők a megszerzett tudást közvetlenül hasznosíthassák mindennapi munkájuk során, ezáltal hozzájárulva a vállalat informatikai biztonságának erősítéséhez.',
        ],
      },
    ],
    closing: { paras: [], strong: 'Fejlessze vállalata kiberbiztonsági képességeit a GAMMAORG szakértőinek segítségével!' },
    seo: {
      title: 'IT Security oktatás – vállalati kiberbiztonsági képzések',
      description:
        'Vállalati IT Security képzések: etikus hackelés, penetrációs tesztelés, hálózat- és webalkalmazás-biztonság, rendszerbiztonság és biztonságos szoftverfejlesztés.',
    },
  },
  en: {
    label: 'IT Security — Training',
    title: 'Strengthen your team’s cybersecurity skills!',
    intro: [
      'A company’s IT security depends not only on the technologies it uses, but to a large extent on the preparedness and professional knowledge of its people. With constantly changing cyber threats, IT and security professionals need up-to-date knowledge of attack methods, vulnerabilities and effective defences.',
      'GAMMAORG provides IT security training for companies, supporting the professional development of internal IT and information security teams. Our courses build on our hands-on experience in penetration testing and ethical hacking, and are tailored to each organisation’s technology environment, tasks and training needs.',
    ],
    blocks: [
      {
        kind: 'list',
        title: 'Corporate training areas',
        items: [
          { t: 'Ethical hacking and the attacker’s mindset', d: 'the methodology of cyberattacks, mapping attack surfaces and recognising vulnerabilities.' },
          { t: 'Penetration testing', d: 'security testing methods, practical testing techniques and evaluating the results.' },
          { t: 'Network security', d: 'security assessment of corporate networks, infrastructure and network services.' },
          { t: 'Web application security', d: 'web vulnerabilities, attack techniques and secure application development.' },
          { t: 'System security', d: 'protecting servers, operating systems and corporate IT environments.' },
          { t: 'Secure software development', d: 'training development teams in secure programming and application security.' },
        ],
      },
      {
        kind: 'text',
        title: 'Training tailored to your company',
        paras: [
          'We tailor our programmes to your IT environment, your staff’s professional level and your business goals. Alongside theory, practical tasks, realistic examples and interactive exercises play a key role. Our goal is that participants can apply what they learn directly in their daily work, strengthening your company’s IT security.',
        ],
      },
    ],
    closing: { paras: [], strong: 'Develop your company’s cybersecurity capabilities with GAMMAORG’s experts!' },
    seo: {
      title: 'IT security training – corporate cybersecurity courses',
      description:
        'Corporate IT security training: ethical hacking, penetration testing, network and web application security, system security and secure software development.',
    },
  },
};

/* ───────────── Software ───────────── */
export const software: L<ContentPage> = {
  hu: {
    label: 'Software — Egyedi szoftverfejlesztés',
    title: 'Új technológiai megoldások, biztonság már a tervezéstől.',
    intro: [
      'A GAMMAORG egyedi szoftverfejlesztési szolgáltatásaival teljesen új alkalmazások és komplex vállalati informatikai rendszerek tervezésére és megvalósítására specializálódik. Zöldmezős fejlesztési projektjeink során ügyfeleink üzleti elképzeléseiből kiindulva alakítjuk ki a megfelelő technológiai megoldásokat, a rendszerarchitektúrától a működő szoftver átadásáig.',
      'Nem előre meghatározott szoftverekhez igazítjuk az üzleti folyamatokat, hanem az adott vállalat igényeire és működésére szabott rendszereket építünk. A fejlesztés során kiemelt figyelmet fordítunk a megbízhatóságra, a skálázhatóságra, a fenntarthatóságra és mindenekelőtt az informatikai biztonságra.',
    ],
    blocks: [
      {
        kind: 'list',
        title: 'Fejlesztési kompetenciáink',
        visual: 'system',
        items: [
          { t: 'Egyedi szoftverfejlesztés', d: 'teljesen új alkalmazások és vállalati rendszerek tervezése és létrehozása.' },
          { t: 'Rendszertervezés és architektúra', d: 'az üzleti követelményekhez és technológiai célokhoz illeszkedő rendszerstruktúra kialakítása.' },
          { t: 'Backend- és frontendfejlesztés', d: 'komplex alkalmazások felhasználói felületeinek és szerveroldali komponenseinek megvalósítása.' },
          { t: 'Adatbázis- és API-fejlesztés', d: 'adatkezelési megoldások, interfészek és rendszerkapcsolatok kialakítása.' },
          { t: 'Rendszerintegráció', d: 'külső szolgáltatások és vállalati rendszerek összekapcsolása.' },
          { t: 'Biztonságközpontú fejlesztés', d: 'informatikai biztonsági szempontok érvényesítése a teljes fejlesztési folyamat során.' },
        ],
      },
      {
        kind: 'list',
        title: 'A fejlesztés folyamata',
        visual: 'timeline',
        items: [
          { t: 'Koncepció és követelményelemzés', d: 'az üzleti elképzelések, célok és funkcionális igények megismerése.' },
          { t: 'Rendszertervezés', d: 'a technológiai háttér, az architektúra és a működési logika kialakítása, a biztonsági követelmények figyelembevételével.' },
          { t: 'Implementáció', d: 'a szoftver komponenseinek és funkcióinak fejlesztése.' },
          { t: 'Tesztelés és biztonsági ellenőrzés', d: 'a működés, a megbízhatóság és a biztonság vizsgálata.' },
          { t: 'Bevezetés és átadás', d: 'az elkészült rendszer éles környezetbe történő telepítése és átadása.' },
        ],
      },
      {
        kind: 'text',
        title: 'Egyedi fejlesztés, biztonságközpontú szemlélettel',
        paras: [
          'A GAMMAORG egyik legfontosabb megkülönböztető kompetenciája az IT Security területén szerzett mély szakmai tapasztalat. Míg a szoftverfejlesztésben sok esetben a funkcionalitás és a felhasználói élmény kapja a főszerepet, mi az informatikai biztonságot is a fejlesztés alapvető követelményének tekintjük.',
          'A biztonsági szempontokat már a rendszertervezés kezdetétől figyelembe vesszük, a fejlesztés során pedig folyamatosan ügyelünk a biztonságos megvalósításra. Az elkészült rendszereket tesztelési és biztonsági ellenőrzési folyamatoknak vetjük alá, hogy ügyfeleink ne csupán az igényeikre szabott, funkcionális szoftvert, hanem biztonsági szempontból is alaposan megvizsgált informatikai megoldást kapjanak.',
        ],
      },
      { kind: 'strong', text: 'Nálunk a biztonság nem utólagos kiegészítés, hanem a fejlesztés alapja.' },
    ],
    closing: {
      paras: [
        'Valósítsuk meg együtt elképzeléseit! Legyen szó egy teljesen új vállalati alkalmazásról vagy komplex informatikai rendszerről, a GAMMAORG szakértői az ötlettől a biztonságos megoldás átadásáig támogatják projektjét.',
      ],
    },
    seo: {
      title: 'Egyedi szoftverfejlesztés – biztonságközpontú vállalati rendszerek',
      description:
        'Egyedi szoftver- és vállalati szoftverfejlesztés zöldmezős projektekben: rendszertervezés, backend- és frontendfejlesztés, API-k, integráció – biztonság már a tervezéstől.',
    },
  },
  en: {
    label: 'Software — Custom software development',
    title: 'New technology solutions, secure from the design stage.',
    intro: [
      'With its custom software development services, GAMMAORG specialises in designing and building entirely new applications and complex corporate IT systems. In our greenfield projects we start from our clients’ business ideas and shape the right technology solution, from the system architecture to the delivery of working software.',
      'We don’t bend your business processes to fit off-the-shelf software – we build systems tailored to your company’s needs and operations. Throughout development we pay special attention to reliability, scalability, maintainability and, above all, IT security.',
    ],
    blocks: [
      {
        kind: 'list',
        title: 'Our development competencies',
        visual: 'system',
        items: [
          { t: 'Custom software development', d: 'designing and building entirely new applications and corporate systems.' },
          { t: 'System design and architecture', d: 'a system structure that fits your business requirements and technology goals.' },
          { t: 'Backend and frontend development', d: 'building the user interfaces and server-side components of complex applications.' },
          { t: 'Database and API development', d: 'data handling solutions, interfaces and system connections.' },
          { t: 'System integration', d: 'connecting external services and corporate systems.' },
          { t: 'Security-focused development', d: 'applying IT security considerations throughout the entire development process.' },
        ],
      },
      {
        kind: 'list',
        title: 'The development process',
        visual: 'timeline',
        items: [
          { t: 'Concept and requirements analysis', d: 'understanding the business ideas, goals and functional needs.' },
          { t: 'System design', d: 'shaping the technology stack, architecture and operating logic, with security requirements in mind.' },
          { t: 'Implementation', d: 'developing the software’s components and features.' },
          { t: 'Testing and security review', d: 'examining functionality, reliability and security.' },
          { t: 'Deployment and handover', d: 'installing the finished system in production and handing it over.' },
        ],
      },
      {
        kind: 'text',
        title: 'Custom development with a security-first mindset',
        paras: [
          'One of GAMMAORG’s key differentiators is our deep professional experience in IT security. While software development often puts functionality and user experience first, we treat IT security as a fundamental requirement of development.',
          'We consider security from the very start of system design and keep a constant eye on secure implementation during development. Finished systems go through testing and security review processes, so our clients receive not only functional software tailored to their needs, but an IT solution that has been thoroughly examined from a security point of view.',
        ],
      },
      { kind: 'strong', text: 'With us, security is not an afterthought – it is the foundation of development.' },
    ],
    closing: {
      paras: [
        'Let’s bring your ideas to life together! Whether it is an entirely new corporate application or a complex IT system, GAMMAORG’s experts support your project from the idea to the delivery of a secure solution.',
      ],
    },
    seo: {
      title: 'Custom software development – secure corporate systems',
      description:
        'Custom and corporate software development in greenfield projects: system design, backend and frontend, APIs and integration – secure from the design stage.',
    },
  },
};
