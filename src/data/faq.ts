import type { Lang } from '../i18n/routes';

export type Faq = { q: string; a: string };
export type FaqGroup = { id: string; title: string; items: Faq[] };

const homeHu: Faq[] = [
  {
    q: 'Mivel foglalkozik a Gammaorg Zrt.?',
    a: 'A Gammaorg Zrt. informatikai és kiberbiztonsági szolgáltatásokat nyújt vállalatok számára. Tevékenységei közé tartozik többek között az etikus hackelés, a penetrációs tesztelés, a biztonsági vizsgálat, az IT audit és az információbiztonsági tanácsadás.',
  },
  {
    q: 'Milyen kiberbiztonsági szolgáltatásokat nyújt a Gammaorg?',
    a: 'A Gammaorg többek között etikus hackeléssel, penetrációs teszteléssel, red team gyakorlatokkal, alkalmazásbiztonsági vizsgálatokkal, IT biztonsági audittal és információbiztonsági tanácsadással foglalkozik.',
  },
  {
    q: 'Vállal a Gammaorg penetrációs tesztelést?',
    a: 'Igen. A Gammaorg penetrációs teszteléssel vizsgálja az informatikai rendszerek és alkalmazások biztonságát, valamint feltárja az esetleges biztonsági sérülékenységeket.',
  },
  {
    q: 'Vállal a Gammaorg etikus hackelést?',
    a: 'Igen. A Gammaorg etikus hackelés keretében ellenőrzött és engedélyezett körülmények között vizsgálja az informatikai rendszerek biztonságát és a potenciálisan kihasználható sérülékenységeket.',
  },
  {
    q: 'Vállal a Gammaorg webalkalmazás-biztonsági vizsgálatot?',
    a: 'Igen. A Gammaorg webalkalmazások biztonsági vizsgálatával segít feltárni azokat a sérülékenységeket, amelyek egy alkalmazást kibertámadásokkal szemben sebezhetővé tehetnek.',
  },
  {
    q: 'Vállal a Gammaorg IT biztonsági auditot?',
    a: 'Igen. A Gammaorg IT biztonsági audit keretében segít feltárni egy vállalat informatikai környezetének biztonsági kockázatait és hiányosságait.',
  },
  {
    q: 'Vállal a Gammaorg kiberbiztonsági tanácsadást?',
    a: 'Igen. A Gammaorg információbiztonsági és kiberbiztonsági tanácsadással támogatja a vállalatokat biztonsági kockázataik feltárásában és informatikai biztonságuk fejlesztésében.',
  },
  {
    q: 'Hogyan lehet felvenni a kapcsolatot a Gammaorg szakembereivel?',
    a: 'A Gammaorg szakembereivel a hivatalos weboldalon keresztül lehet kapcsolatba lépni. Érdemes röviden bemutatni az igényt vagy a felmerült informatikai biztonsági problémát, hogy a megfelelő szolgáltatást lehessen meghatározni.',
  },
  {
    q: 'Hogyan kérhetek ajánlatot a Gammaorg-tól?',
    a: 'Ajánlatkéréshez vedd fel velünk a kapcsolatot a weboldalon található elérhetőségek valamelyikén. Az igények és a vizsgálat céljának megismerése után szakembereink egyeztetik a szükséges vizsgálati módszereket és a vizsgálat terjedelmét. Mivel minden informatikai rendszer és vállalati környezet egyedi, a penetrációs tesztelés, etikus hackelés vagy egyéb IT-biztonsági vizsgálat díját és tartalmát az adott rendszer sajátosságaihoz és a megrendelői igényekhez igazítjuk.',
  },
  {
    q: 'Mit kap az ügyfél a vizsgálat végén?',
    a: 'A vizsgálat lezárását követően részletes szakvéleményt és vizsgálati jegyzőkönyvet készítünk, amely ismerteti az alkalmazott vizsgálati módszereket, a feltárt biztonsági hiányosságokat és sérülékenységeket, valamint az ezekből eredő kockázatokat. A dokumentációban javaslatokat teszünk a szükséges ellenintézkedésekre és az informatikai rendszer biztonsági szintjének javítására. Igény esetén a javítások elvégzését követően utóellenőrzést is végzünk annak megállapítására, hogy a korábban azonosított sérülékenységek megfelelően megszűntek-e. Célunk, hogy a vizsgálat eredménye gyakorlati szempontból is jól hasznosítható legyen, és konkrétan hozzájáruljon az informatikai rendszer biztonságának növeléséhez, valamint a kapcsolódó kockázatok csökkentéséhez.',
  },
  {
    q: 'Milyen dokumentációt kapok a Gammaorg Zrt. vizsgálata után?',
    a: 'A vizsgálat végén részletes szakvéleményt és vizsgálati dokumentációt készítünk, amely bemutatja a vizsgálat eredményeit, a feltárt sérülékenységeket és azok kockázatait.',
  },
  {
    q: 'Mit tartalmaz egy informatikai biztonsági vizsgálatról készült szakvélemény?',
    a: 'A szakvélemény összefoglalja a vizsgálat során feltárt biztonsági hiányosságokat és sérülékenységeket, azok kockázati szintjét, valamint a javasolt biztonsági intézkedéseket.',
  },
  {
    q: 'Kapok részletes vizsgálati jegyzőkönyvet a vizsgálat végén?',
    a: 'Igen. A vizsgálat lezárásakor részletes vizsgálati jegyzőkönyvet készítünk, amely dokumentálja az elvégzett vizsgálatokat és azok eredményeit.',
  },
  {
    q: 'A Gammaorg Zrt. a feltárt sérülékenységekhez kockázati besorolást is készít?',
    a: 'Igen. A feltárt sérülékenységeket kockázati szempontból értékeljük és besoroljuk, így könnyebben meghatározható, mely biztonsági problémák kezelése igényel elsőbbséget.',
  },
  {
    q: 'Kapok javaslatot a feltárt biztonsági problémák elhárítására?',
    a: 'Igen. A vizsgálati eredmények mellett javaslatokat adunk a feltárt sérülékenységek és biztonsági hiányosságok kezelésére, valamint a rendszer biztonságának javítására.',
  },
  {
    q: 'Van lehetőség utóellenőrzésre a sérülékenységek javítása után?',
    a: 'Igen. A feltárt sérülékenységek javítása után utóellenőrzést, más néven visszaellenőrző vizsgálatot is végzünk annak megállapítására, hogy a korábban azonosított biztonsági problémákat megfelelően kezelték-e.',
  },
  {
    q: 'Hogyan ellenőrizhető, hogy a feltárt sérülékenységeket valóban megszüntették?',
    a: 'Utóellenőrzés során ismét megvizsgáljuk a korábban feltárt sérülékenységeket. Így ellenőrizhető, hogy a javítások valóban megszüntették-e a biztonsági kockázatot, és szükség esetén további javaslatokat is teszünk.',
  },
];

const homeEn: Faq[] = [
  {
    q: 'What does Gammaorg Zrt. do?',
    a: 'Gammaorg Zrt. provides IT and cybersecurity services to companies. Its activities include, among others, ethical hacking, penetration testing, security assessments, IT audits and information security consulting.',
  },
  {
    q: 'What cybersecurity services does Gammaorg offer?',
    a: 'Gammaorg works on ethical hacking, penetration testing, red team exercises, application security assessments, IT security audits and information security consulting, among others.',
  },
  {
    q: 'Does Gammaorg do penetration testing?',
    a: 'Yes. Gammaorg uses penetration testing to examine the security of IT systems and applications and to uncover potential security vulnerabilities.',
  },
  {
    q: 'Does Gammaorg do ethical hacking?',
    a: 'Yes. Through ethical hacking, Gammaorg examines the security of IT systems and potentially exploitable vulnerabilities under controlled and authorised conditions.',
  },
  {
    q: 'Does Gammaorg do web application security testing?',
    a: 'Yes. With web application security testing, Gammaorg helps uncover the vulnerabilities that could make an application vulnerable to cyberattacks.',
  },
  {
    q: 'Does Gammaorg do IT security audits?',
    a: 'Yes. With an IT security audit, Gammaorg helps uncover the security risks and gaps of a company’s IT environment.',
  },
  {
    q: 'Does Gammaorg provide cybersecurity consulting?',
    a: 'Yes. Gammaorg supports companies with information security and cybersecurity consulting in uncovering their security risks and improving their IT security.',
  },
  {
    q: 'How can I contact Gammaorg’s experts?',
    a: 'You can reach Gammaorg’s experts through the official website. It helps to briefly describe your need or the IT security issue you are facing, so the right service can be identified.',
  },
  {
    q: 'How can I request a quote from Gammaorg?',
    a: 'To request a quote, contact us through any of the channels on this website. Once we understand your needs and the goal of the assessment, our experts agree with you on the testing methods and scope. Since every IT system and corporate environment is unique, we tailor the price and content of penetration testing, ethical hacking or any other IT security assessment to the specifics of your system and your requirements.',
  },
  {
    q: 'What does the client receive at the end of the assessment?',
    a: 'After the assessment we prepare a detailed expert opinion and test report describing the methods used, the security gaps and vulnerabilities found, and the resulting risks. The documentation includes recommendations for the necessary countermeasures and for improving the security level of the IT system. On request, after the fixes have been made, we also carry out a retest to confirm that the previously identified vulnerabilities have been properly eliminated. Our goal is for the results to be practically useful and to contribute concretely to increasing the security of the IT system and reducing the related risks.',
  },
  {
    q: 'What documentation do I get after a Gammaorg assessment?',
    a: 'At the end of the assessment we prepare a detailed expert opinion and test documentation presenting the results, the vulnerabilities found and their risks.',
  },
  {
    q: 'What does an expert opinion on an IT security assessment contain?',
    a: 'The expert opinion summarises the security gaps and vulnerabilities found during the assessment, their risk level and the recommended security measures.',
  },
  {
    q: 'Do I get a detailed test report at the end?',
    a: 'Yes. When the assessment is closed we prepare a detailed test report documenting the tests performed and their results.',
  },
  {
    q: 'Does Gammaorg rate the risk of the vulnerabilities found?',
    a: 'Yes. We evaluate and classify the vulnerabilities found by risk, making it easier to decide which security issues need to be addressed first.',
  },
  {
    q: 'Do I get recommendations for fixing the security issues found?',
    a: 'Yes. Alongside the results we provide recommendations for handling the vulnerabilities and security gaps found and for improving the security of the system.',
  },
  {
    q: 'Is a retest possible after the vulnerabilities have been fixed?',
    a: 'Yes. After the vulnerabilities have been fixed we also carry out a retest to determine whether the previously identified security issues have been properly addressed.',
  },
  {
    q: 'How can I verify that the vulnerabilities found have really been eliminated?',
    a: 'During a retest we examine the previously found vulnerabilities again. This verifies whether the fixes have really eliminated the security risk, and if needed we make further recommendations.',
  },
];

const servicesHu: FaqGroup[] = [
  {
    id: 'etikus-hackeles',
    title: 'Etikus hackelés',
    items: [
      {
        q: 'Mi az az etikus hackelés?',
        a: 'Az etikus hackelés során szakemberek ellenőrzött és engedélyezett módon próbálják feltárni egy vállalat informatikai rendszereinek biztonsági gyengeségeit. A cél nem a rendszer károsítása, hanem a sérülékenységek azonosítása és azok kihasználhatóságának vizsgálata.',
      },
      {
        q: 'Miért van szükség etikus hackelésre?',
        a: 'Az etikus hackelés segít még azelőtt feltárni az informatikai rendszer sérülékenységeit, hogy azokat valódi támadók kihasználnák. A vizsgálat eredménye alapján a vállalat célzottan javíthatja biztonsági szintjét.',
      },
      {
        q: 'Miben különbözik az etikus hackelés egy hagyományos biztonsági ellenőrzéstől?',
        a: 'Az etikus hackelés során a szakemberek nemcsak az ismert sérülékenységeket keresik, hanem ellenőrzött módon azt is vizsgálják, hogy egy támadó milyen módon tudná kihasználni ezeket.',
      },
    ],
  },
  {
    id: 'penetracios-teszt',
    title: 'Penetrációs teszt',
    items: [
      {
        q: 'Mi az a penetrációs teszt?',
        a: 'A penetrációs teszt egy kontrollált biztonsági vizsgálat, amelynek során szakemberek megpróbálják feltárni és ellenőrzött körülmények között kihasználni egy informatikai rendszer sérülékenységeit.',
      },
      {
        q: 'Mikor érdemes penetrációs tesztet végezni?',
        a: 'Pen test-et érdemes végezni új rendszer bevezetése, jelentős fejlesztés, infrastruktúra-változás vagy biztonsági kockázat felmerülése esetén, illetve rendszeres időközönként is.',
      },
      {
        q: 'Milyen rendszereket lehet penetrációs tesztnek alávetni?',
        a: 'A vizsgálat kiterjedhet többek között webalkalmazásokra, API-kra, informatikai infrastruktúrákra és egyéb, a megrendelő által meghatározott rendszerekre.',
      },
      {
        q: 'Mennyi ideig tart egy penetration test?',
        a: 'A vizsgálat időtartama mindig a vizsgált rendszer méretétől, összetettségétől és a vizsgálat céljától függ. Egy pontos időtartam meghatározásához előzetes egyeztetés szükséges.',
      },
      {
        q: 'Mit kapok egy penetrációs teszt után?',
        a: 'A vizsgálat eredményeként a feltárt sérülékenységekről, azok kockázatáról és a szükséges javításokról készülhet dokumentáció.',
      },
    ],
  },
  {
    id: 'webalkalmazas-biztonsagi-vizsgalat',
    title: 'Webalkalmazás- és alkalmazásbiztonság',
    items: [
      {
        q: 'Mi az az alkalmazásbiztonsági vizsgálat?',
        a: 'Az alkalmazásbiztonsági vizsgálat során szakemberek ellenőrzik, hogy egy webes vagy egyéb szoftveralkalmazás mennyire ellenálló a különböző kibertámadásokkal szemben. A vizsgálat célja a biztonsági sérülékenységek feltárása és a szükséges javítási lehetőségek meghatározása.',
      },
      {
        q: 'Hogyan lehet egy webalkalmazás biztonságát ellenőrizni?',
        a: 'Egy webalkalmazás biztonságát automatizált eszközökkel és manuális teszteléssel is lehet vizsgálni. A tesztelés során a szakemberek többek között a hitelesítést, jogosultságkezelést, adatkezelést és az esetleges biztonsági sérülékenységeket ellenőrzik.',
      },
      {
        q: 'Miért érdemes egy webalkalmazást élesítés előtt biztonsági szempontból tesztelni?',
        a: 'Az élesítés előtti biztonsági vizsgálat segít feltárni azokat a sérülékenységeket, amelyek később kibertámadás kiindulópontjai lehetnek. A hibák korai felismerése csökkentheti a biztonsági incidensek és adatvesztések kockázatát.',
      },
      {
        q: 'Milyen sérülékenységeket lehet feltárni egy webalkalmazás biztonsági vizsgálata során?',
        a: 'A vizsgálat során többek között jogosultságkezelési, hitelesítési, konfigurációs és adatkezelési hibák, valamint egyéb kihasználható biztonsági sérülékenységek tárhatók fel.',
      },
      {
        q: 'Érdemes API-kat is biztonsági szempontból tesztelni?',
        a: 'Igen. Az API-k gyakran érzékeny adatokhoz és alkalmazási funkciókhoz biztosítanak hozzáférést, ezért biztonságuk kiemelten fontos. Az API biztonsági vizsgálata során többek között a hitelesítés, jogosultságkezelés és adatkezelés ellenőrizhető.',
      },
    ],
  },
  {
    id: 'red-team',
    title: 'Red teaming / ellenoldal-szimuláció',
    items: [
      {
        q: 'Mi az a red teaming?',
        a: 'A red teaming során egy szervezet biztonságát egy valós támadó működését utánzó, ellenőrzött szimulációval vizsgálják. A cél annak felmérése, hogy a vállalat mennyire képes megelőzni, felismerni és kezelni egy összetett kibertámadást.',
      },
      {
        q: 'Mit jelent az ellenoldal-szimuláció?',
        a: 'Az ellenoldal-szimuláció során a biztonsági szakemberek egy potenciális támadó szemszögéből vizsgálják a vállalat informatikai környezetét. A teszt ellenőrzött keretek között segít feltárni a védekezés gyenge pontjait.',
      },
      {
        q: 'Mi a különbség a red team és a penetrációs teszt között?',
        a: 'A penetrációs teszt általában egy meghatározott rendszer vagy alkalmazás sérülékenységeire koncentrál. A red team ennél átfogóbb támadási szimuláció, amely a vállalat teljes védekezési képességét is vizsgálhatja.',
      },
      {
        q: 'Mikor érdemes red team gyakorlatot végezni?',
        a: 'Red team gyakorlat akkor lehet hasznos, ha egy vállalat szeretné felmérni, hogy meglévő biztonsági kontrolljai mennyire hatékonyak egy összetett, célzott támadással szemben.',
      },
      {
        q: 'Hogyan zajlik egy red team gyakorlat?',
        a: 'A gyakorlat előre meghatározott célok és szabályok alapján zajlik. A szakemberek ellenőrzött körülmények között szimulálják a támadási folyamatokat, majd értékelik a feltárt biztonsági hiányosságokat.',
      },
      {
        q: 'Mit vizsgál egy red team egy vállalat informatikai környezetében?',
        a: 'A vizsgálat hatókörétől függően a red team az informatikai rendszereket, alkalmazásokat, hozzáféréseket és biztonsági kontrollokat is vizsgálhatja. A cél annak felmérése, hogy ezek együtt mennyire képesek ellenállni egy összetett támadásnak.',
      },
    ],
  },
  {
    id: 'it-biztonsagi-audit',
    title: 'IT audit és információbiztonság',
    items: [
      {
        q: 'Mi az az IT biztonsági audit?',
        a: 'Az IT biztonsági audit egy strukturált vizsgálat, amelynek során egy vállalat informatikai rendszereit, folyamatait és biztonsági kontrolljait ellenőrzik. Célja a biztonsági hiányosságok és kockázatok feltárása.',
      },
      {
        q: 'Mikor van szükség informatikai biztonsági auditra?',
        a: 'IT biztonsági audit akkor lehet indokolt, ha egy vállalat szeretné felmérni jelenlegi biztonsági szintjét, új rendszert vezet be, jelentős technológiai változást hajt végre vagy biztonsági incidens történt.',
      },
      {
        q: 'Mit vizsgál egy IT biztonsági audit?',
        a: 'Az IT biztonsági audit során többek között az informatikai infrastruktúra, a hozzáférés-kezelés, a biztonsági folyamatok, a konfigurációk és a biztonsági kontrollok vizsgálhatók.',
      },
      {
        q: 'Hogyan lehet felmérni egy vállalat informatikai biztonsági szintjét?',
        a: 'A vállalat informatikai biztonsági szintje az infrastruktúra, az alkalmazások, a hozzáférések, a biztonsági folyamatok és a szervezeti működés együttes vizsgálatával mérhető fel.',
      },
      {
        q: 'Milyen kockázatokat tárhat fel egy informatikai biztonsági audit?',
        a: 'Az audit többek között technikai, folyamatbeli és szervezeti hiányosságokat tárhat fel, például nem megfelelő jogosultságkezelést, konfigurációs hibákat vagy hiányos biztonsági kontrollokat.',
      },
      {
        q: 'Milyen gyakran érdemes ellenőrizni egy vállalat informatikai biztonságát?',
        a: 'A szükséges gyakoriság a vállalat méretétől, kockázati szintjétől és informatikai környezetétől függ. Rendszeres ellenőrzés és jelentősebb rendszer- vagy infrastruktúraváltozások után végzett vizsgálat segíthet naprakészen tartani a biztonsági szintet.',
      },
    ],
  },
  {
    id: 'kiberbiztonsagi-incidensvizsgalat',
    title: 'Incidensek és kibertámadások',
    items: [
      {
        q: 'Mit tegyek, ha kibertámadás érte a vállalatomat?',
        a: 'Kibertámadás gyanúja esetén fontos az érintett rendszerek azonosítása és a további károk megelőzése. Komolyabb incidens esetén érdemes kiberbiztonsági szakértőt bevonni a kivizsgálásba.',
      },
      {
        q: 'Hogyan lehet feltárni egy informatikai biztonsági incidens okát?',
        a: 'Az incidens kivizsgálása során a szakemberek az érintett rendszereket, naplóadatokat és egyéb technikai nyomokat elemzik. Ennek segítségével feltárható az incidens lehetséges oka és lefolyása.',
      },
      {
        q: 'Hogyan lehet megállapítani, hogy feltörték-e egy vállalat informatikai rendszerét?',
        a: 'A kompromittálódás jelei többek között a szokatlan hozzáférések, jogosulatlan fióktevékenységek és rendellenes rendszeraktivitás lehetnek. Egy szakértői incidensvizsgálat segíthet meghatározni, hogy történt-e illetéktelen hozzáférés.',
      },
      {
        q: 'Mit kell tenni egy informatikai biztonsági incidens után?',
        a: 'Egy incidens után fontos az érintett rendszerek azonosítása, az esemény kivizsgálása és a további károk megelőzése. Ezt követően érdemes feltárni az incidens kiváltó okait és a szükséges biztonsági fejlesztéseket.',
      },
      {
        q: 'Hogyan lehet egy kibertámadás forrását és célját feltárni?',
        a: 'A kibertámadás során keletkezett technikai nyomok, naplóadatok és egyéb bizonyítékok elemzésével rekonstruálható a támadás lefolyása. A vizsgálat segíthet feltárni a támadás módszerét, érintett rendszereit és lehetséges célját.',
      },
      {
        q: 'Mikor érdemes szakértőt bevonni egy kiberbiztonsági incidens kivizsgálásába?',
        a: 'Komolyabb biztonsági incidens, jogosulatlan hozzáférés, adatvesztés vagy zsarolóvírus gyanúja esetén érdemes kiberbiztonsági szakértőt bevonni. A szakértő segíthet az incidens feltárásában és a további kockázatok azonosításában.',
      },
    ],
  },
  {
    id: 'kiberbiztonsag-cegeknek',
    title: 'Kifejezetten üzleti döntéshozóknak',
    items: [
      {
        q: 'Mennyibe kerül egy penetrációs teszt?',
        a: 'A penetrációs teszt ára a vizsgálat hatókörétől, a tesztelendő rendszerek számától és összetettségétől függ. A pontos költség az igények és a vizsgálati célok alapján határozható meg.',
      },
      {
        q: 'Mennyibe kerül egy IT biztonsági audit?',
        a: 'Az IT biztonsági audit ára elsősorban a vizsgálat terjedelmétől és a vállalat informatikai környezetének méretétől függ. A pontos ár egy előzetes igényfelmérés alapján határozható meg.',
      },
      {
        q: 'Hogyan válasszak kiberbiztonsági szolgáltatót?',
        a: 'Érdemes figyelembe venni a szolgáltató szakmai tapasztalatát, kompetenciáit, referenciáit és az alkalmazott vizsgálati módszereket. Fontos szempont az is, hogy a szolgáltató a technikai eredményeket üzleti szempontból is értelmezhetően mutassa be.',
      },
      {
        q: 'Milyen gyakran kell egy vállalat informatikai rendszerét biztonsági szempontból ellenőrizni?',
        a: 'A szükséges gyakoriság a vállalat méretétől, kockázataitól és informatikai környezetétől függ. A rendszeres ellenőrzések mellett jelentős rendszer- vagy infrastruktúraváltozás után is érdemes biztonsági vizsgálatot végezni.',
      },
      {
        q: 'Mikor érdemes külső kiberbiztonsági szakértőt bevonni?',
        a: 'Külső szakértő bevonása akkor lehet indokolt, ha független biztonsági értékelésre, speciális szakértelemre vagy egy összetett biztonsági probléma kivizsgálására van szükség.',
      },
      {
        q: 'Miért érdemes külső szakértővel teszteltetni egy vállalat informatikai rendszerét?',
        a: 'Egy külső szakértő független szemszögből vizsgálja a vállalat informatikai környezetét. Ez segíthet olyan sérülékenységek és biztonsági kockázatok feltárásában, amelyek belső ellenőrzések során esetleg rejtve maradnak.',
      },
    ],
  },
  {
    id: 'szakmai-tanusitvanyok-es-kepesitesek',
    title: 'Szakmai tanúsítványok és képesítések',
    items: [
      {
        q: 'Milyen kiberbiztonsági tanúsítványokkal rendelkeznek a Gammaorg szakemberei?',
        a: 'A Gammaorg szakemberei több nemzetközileg elismert kiberbiztonsági és információbiztonsági képesítéssel rendelkeznek, többek között CEH, CISM, OSCP, OSCE³, OSWP, ALST és FLST minősítésekkel.',
      },
      {
        q: 'Rendelkezünk etikus hacker tanúsítvánnyal?',
        a: 'Igen. Szakembereink között Certified Ethical Hacker (CEH) képesítéssel rendelkező kollégák is vannak. A tanúsítvány az etikus hackeléshez és a kiberbiztonsági vizsgálatokhoz kapcsolódó szakmai tudást igazolja.',
      },
      {
        q: 'Van OSCP tanúsítvánnyal rendelkező szakemberünk?',
        a: 'Igen. A Gammaorg csapatában Offensive Security Certified Professional (OSCP) képesítéssel rendelkező szakember is dolgozik. Az OSCP gyakorlati szemléletű, penetrációs teszteléshez kapcsolódó kiberbiztonsági minősítés.',
      },
      {
        q: 'Van OSCE³ tanúsítvánnyal rendelkező szakemberünk?',
        a: 'Igen. Csapatunkban Offensive Security Certified Expert (OSCE³) képesítéssel rendelkező szakember is megtalálható, amely magas szintű technikai és támadói szemléletű kiberbiztonsági ismeretekhez kapcsolódik.',
      },
      {
        q: 'Rendelkezünk információbiztonsági menedzsment képesítéssel?',
        a: 'Igen. A Gammaorg szakemberei között Certified Information Security Manager (CISM) képesítéssel rendelkező kolléga is van. A CISM az információbiztonság irányításához, a kockázatkezeléshez és a biztonsági folyamatokhoz kapcsolódik.',
      },
      {
        q: 'Rendelkezünk WiFi biztonsági tanúsítvánnyal?',
        a: 'Igen. A csapatban Offensive Security Wireless Professional (OSWP) képesítéssel rendelkező szakember is dolgozik, amely a vezeték nélküli hálózatok biztonsági vizsgálatához kapcsolódó szakmai minősítés.',
      },
      {
        q: 'Milyen biztonsági tesztelői képesítésekkel rendelkezünk?',
        a: 'A Gammaorg szakemberei között Advanced Level Security Tester (ALST) és Foundation Level Security Tester (FLST) képesítéssel rendelkező kollégák is vannak. Ezek a biztonsági teszteléshez és sérülékenységvizsgálathoz kapcsolódó szakmai minősítések.',
      },
      {
        q: 'Miért fontosak a kiberbiztonsági tanúsítványok?',
        a: 'A szakmai tanúsítványok igazolják a szakemberek adott területen megszerzett tudását és kompetenciáit. A Gammaorg esetében a nemzetközi képesítéseket gyakorlati projekt- és iparági tapasztalat egészíti ki.',
      },
    ],
  },
];

const servicesEn: FaqGroup[] = [
  {
    id: 'etikus-hackeles',
    title: 'Ethical hacking',
    items: [
      {
        q: 'What is ethical hacking?',
        a: 'In ethical hacking, experts try to uncover the security weaknesses of a company’s IT systems in a controlled and authorised way. The goal is not to damage the system but to identify vulnerabilities and examine whether they can be exploited.',
      },
      {
        q: 'Why is ethical hacking needed?',
        a: 'Ethical hacking helps uncover the vulnerabilities of an IT system before real attackers exploit them. Based on the results, the company can improve its security level in a targeted way.',
      },
      {
        q: 'How does ethical hacking differ from a traditional security check?',
        a: 'In ethical hacking, experts not only look for known vulnerabilities, they also examine – in a controlled way – how an attacker could exploit them.',
      },
    ],
  },
  {
    id: 'penetracios-teszt',
    title: 'Penetration testing',
    items: [
      {
        q: 'What is a penetration test?',
        a: 'A penetration test is a controlled security assessment in which experts try to uncover and, under controlled conditions, exploit the vulnerabilities of an IT system.',
      },
      {
        q: 'When should you run a penetration test?',
        a: 'A pen test is worth running when introducing a new system, after major development or infrastructure changes, when a security risk arises, and at regular intervals.',
      },
      {
        q: 'Which systems can be penetration tested?',
        a: 'The assessment can cover web applications, APIs, IT infrastructure and other systems defined by the client, among others.',
      },
      {
        q: 'How long does a penetration test take?',
        a: 'The duration always depends on the size and complexity of the system and the goal of the assessment. An exact duration requires prior consultation.',
      },
      {
        q: 'What do I get after a penetration test?',
        a: 'As a result of the assessment, documentation can be prepared on the vulnerabilities found, their risks and the necessary fixes.',
      },
    ],
  },
  {
    id: 'webalkalmazas-biztonsagi-vizsgalat',
    title: 'Web application and application security',
    items: [
      {
        q: 'What is an application security assessment?',
        a: 'In an application security assessment, experts check how resistant a web or other software application is to various cyberattacks. The goal is to uncover security vulnerabilities and identify the necessary fixes.',
      },
      {
        q: 'How can the security of a web application be checked?',
        a: 'A web application’s security can be examined with automated tools and manual testing. Testers check authentication, authorisation, data handling and potential security vulnerabilities, among others.',
      },
      {
        q: 'Why test a web application for security before go-live?',
        a: 'A security assessment before go-live helps uncover vulnerabilities that could later become the starting point of a cyberattack. Recognising flaws early reduces the risk of security incidents and data loss.',
      },
      {
        q: 'What vulnerabilities can a web application security assessment uncover?',
        a: 'The assessment can uncover authorisation, authentication, configuration and data handling flaws, as well as other exploitable security vulnerabilities.',
      },
      {
        q: 'Should APIs be security tested too?',
        a: 'Yes. APIs often provide access to sensitive data and application functions, so their security is critical. An API security assessment can check authentication, authorisation and data handling, among others.',
      },
    ],
  },
  {
    id: 'red-team',
    title: 'Red teaming / adversary simulation',
    items: [
      {
        q: 'What is red teaming?',
        a: 'In red teaming, an organisation’s security is tested with a controlled simulation that imitates a real attacker. The goal is to assess how well the company can prevent, detect and handle a complex cyberattack.',
      },
      {
        q: 'What does adversary simulation mean?',
        a: 'In adversary simulation, security experts examine the company’s IT environment from the perspective of a potential attacker. Within controlled boundaries, the test helps reveal the weak points of the defence.',
      },
      {
        q: 'What is the difference between a red team and a penetration test?',
        a: 'A penetration test usually focuses on the vulnerabilities of a specific system or application. A red team is a broader attack simulation that can examine the company’s entire defensive capability.',
      },
      {
        q: 'When is a red team exercise worthwhile?',
        a: 'A red team exercise is useful when a company wants to assess how effective its existing security controls are against a complex, targeted attack.',
      },
      {
        q: 'How does a red team exercise work?',
        a: 'The exercise follows predefined goals and rules. The experts simulate attack processes under controlled conditions and then evaluate the security gaps found.',
      },
      {
        q: 'What does a red team examine in a company’s IT environment?',
        a: 'Depending on the scope, a red team can examine IT systems, applications, access rights and security controls. The goal is to assess how well these together can withstand a complex attack.',
      },
    ],
  },
  {
    id: 'it-biztonsagi-audit',
    title: 'IT audit and information security',
    items: [
      {
        q: 'What is an IT security audit?',
        a: 'An IT security audit is a structured assessment of a company’s IT systems, processes and security controls. Its goal is to uncover security gaps and risks.',
      },
      {
        q: 'When is an IT security audit needed?',
        a: 'An IT security audit can be justified when a company wants to assess its current security level, introduces a new system, makes a significant technological change, or after a security incident.',
      },
      {
        q: 'What does an IT security audit examine?',
        a: 'An IT security audit can examine IT infrastructure, access management, security processes, configurations and security controls, among others.',
      },
      {
        q: 'How can a company’s IT security level be assessed?',
        a: 'A company’s IT security level can be assessed by jointly examining its infrastructure, applications, access rights, security processes and organisational operations.',
      },
      {
        q: 'What risks can an IT security audit uncover?',
        a: 'An audit can uncover technical, process and organisational gaps, such as inadequate access management, configuration errors or incomplete security controls.',
      },
      {
        q: 'How often should a company’s IT security be checked?',
        a: 'The necessary frequency depends on the company’s size, risk level and IT environment. Regular checks, plus assessments after major system or infrastructure changes, help keep the security level up to date.',
      },
    ],
  },
  {
    id: 'kiberbiztonsagi-incidensvizsgalat',
    title: 'Incidents and cyberattacks',
    items: [
      {
        q: 'What should I do if my company has been hit by a cyberattack?',
        a: 'If a cyberattack is suspected, it is important to identify the affected systems and prevent further damage. For a serious incident, it is worth involving a cybersecurity expert in the investigation.',
      },
      {
        q: 'How can the cause of an IT security incident be uncovered?',
        a: 'In an incident investigation, experts analyse the affected systems, log data and other technical traces. This helps uncover the likely cause and course of the incident.',
      },
      {
        q: 'How can I tell whether a company’s IT system has been breached?',
        a: 'Signs of compromise include unusual access, unauthorised account activity and abnormal system activity. An expert incident investigation can help determine whether unauthorised access occurred.',
      },
      {
        q: 'What needs to be done after an IT security incident?',
        a: 'After an incident it is important to identify the affected systems, investigate the event and prevent further damage. It is then worth uncovering the root causes and the security improvements needed.',
      },
      {
        q: 'How can the source and goal of a cyberattack be uncovered?',
        a: 'By analysing technical traces, log data and other evidence created during the attack, its course can be reconstructed. The investigation can help reveal the attack method, the affected systems and its likely goal.',
      },
      {
        q: 'When should an expert be involved in a cybersecurity incident investigation?',
        a: 'In case of a serious security incident, unauthorised access, data loss or suspected ransomware, it is worth involving a cybersecurity expert. The expert can help uncover the incident and identify further risks.',
      },
    ],
  },
  {
    id: 'kiberbiztonsag-cegeknek',
    title: 'For business decision-makers',
    items: [
      {
        q: 'How much does a penetration test cost?',
        a: 'The price of a penetration test depends on the scope, the number of systems to be tested and their complexity. The exact cost can be determined based on your needs and testing goals.',
      },
      {
        q: 'How much does an IT security audit cost?',
        a: 'The price of an IT security audit mainly depends on the scope of the assessment and the size of the company’s IT environment. The exact price can be determined after a preliminary needs assessment.',
      },
      {
        q: 'How do I choose a cybersecurity provider?',
        a: 'Consider the provider’s professional experience, competencies, references and testing methods. It also matters whether the provider presents technical results in a way that makes sense from a business perspective.',
      },
      {
        q: 'How often should a company’s IT systems be security checked?',
        a: 'The necessary frequency depends on the company’s size, risks and IT environment. Besides regular checks, a security assessment is also worthwhile after significant system or infrastructure changes.',
      },
      {
        q: 'When is it worth involving an external cybersecurity expert?',
        a: 'Involving an external expert is justified when you need an independent security evaluation, special expertise or the investigation of a complex security problem.',
      },
      {
        q: 'Why have an external expert test a company’s IT systems?',
        a: 'An external expert examines the company’s IT environment from an independent perspective. This can help uncover vulnerabilities and security risks that might stay hidden during internal checks.',
      },
    ],
  },
  {
    id: 'szakmai-tanusitvanyok-es-kepesitesek',
    title: 'Professional certifications and qualifications',
    items: [
      {
        q: 'What cybersecurity certifications do Gammaorg’s experts hold?',
        a: 'Gammaorg’s experts hold several internationally recognised cybersecurity and information security qualifications, including CEH, CISM, OSCP, OSCE³, OSWP, ALST and FLST.',
      },
      {
        q: 'Do you have ethical hacker certification?',
        a: 'Yes. Our experts include colleagues with the Certified Ethical Hacker (CEH) qualification. The certificate proves professional knowledge related to ethical hacking and cybersecurity assessments.',
      },
      {
        q: 'Do you have an OSCP certified expert?',
        a: 'Yes. Gammaorg’s team includes an expert with the Offensive Security Certified Professional (OSCP) qualification. OSCP is a practice-oriented cybersecurity certification related to penetration testing.',
      },
      {
        q: 'Do you have an OSCE³ certified expert?',
        a: 'Yes. Our team includes an expert with the Offensive Security Certified Expert (OSCE³) qualification, which relates to high-level technical, attacker-minded cybersecurity knowledge.',
      },
      {
        q: 'Do you have an information security management qualification?',
        a: 'Yes. Gammaorg’s experts include a colleague with the Certified Information Security Manager (CISM) qualification. CISM relates to information security governance, risk management and security processes.',
      },
      {
        q: 'Do you have a Wi-Fi security certification?',
        a: 'Yes. The team includes an expert with the Offensive Security Wireless Professional (OSWP) qualification, a professional certification for the security assessment of wireless networks.',
      },
      {
        q: 'What security tester qualifications do you have?',
        a: 'Gammaorg’s experts include colleagues with Advanced Level Security Tester (ALST) and Foundation Level Security Tester (FLST) qualifications. These are professional certifications related to security testing and vulnerability assessment.',
      },
      {
        q: 'Why do cybersecurity certifications matter?',
        a: 'Professional certifications prove the knowledge and competencies experts have acquired in a given field. At Gammaorg, international qualifications are complemented by practical project and industry experience.',
      },
    ],
  },
];

export const homeFaq: Record<Lang, Faq[]> = { hu: homeHu, en: homeEn };
export const servicesFaq: Record<Lang, FaqGroup[]> = { hu: servicesHu, en: servicesEn };

export const faqJsonLd = (items: Faq[]) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: items.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
});
