import type { Service } from './services';

const S = (s: Service) => s;

export const servicesHu: Service[] = [
  S({
    id: 'api',
    slug: 'api-biztonsagi-teszteles',
    title: 'API biztonsági tesztelés',
    lead: 'Sérülékenységek feltárása a vállalati rendszerek kulcsfontosságú kapcsolódási pontjain – REST és SOAP API-k teljes körű vizsgálata.',
    intro: [
      'Az API-k a modern alkalmazás- és szolgáltatásarchitektúrák gerincét képezik, így kiemelten fontos azok biztonsága. Szolgáltatásunk célja a vállalati alkalmazásprogramozási interfészek (API-k) sebezhetőségeinek feltárása, melyek kihasználása jogosulatlan hozzáférést, adatvesztést vagy rendszerszintű kompromittálódást okozhat.',
      'A vizsgálat során különös figyelmet fordítunk az authentikációs folyamatokra, jogosultságkezelésre, adatkezelésre, titkosításra, valamint a kommunikációs csatornák védelmére.',
    ],
    sections: [
      {
        title: 'A tesztelés főbb területei',
        items: [
          'RESTful és SOAP API-k biztonsági ellenőrzése.',
          'JSON és XML adatformátumokkal kapcsolatos kockázatok vizsgálata.',
          'Authentikációs és jogosultsági mechanizmusok elemzése (pl. OAuth, JWT, API key).',
          'Adatkezelési logika, bemeneti validáció és titkosítási megoldások áttekintése.',
          'TLS és más kommunikációs csatornák konfigurációjának és védelmének vizsgálata.',
          'Részletes, technikai jelentés megvalósítható javítási javaslatokkal.',
        ],
      },
      {
        title: 'Mit nyújt a szolgáltatás?',
        items: [
          'Átfogó képet az API-k valós kockázatairól.',
          'Kézzel és automatizáltan végzett tesztelés OWASP API Security Top 10 alapján.',
          'Technikai és vezetői szinten is értelmezhető riport.',
          'Konkrét javaslatokat a biztonságosabb API-implementációhoz és integrációhoz.',
        ],
      },
      {
        title: 'Kinek ajánljuk?',
        items: [
          'Fejlesztőknek és integrátoroknak, akik API-kat terveznek vagy üzemeltetnek.',
          'DevSecOps és QA csapatoknak, akik biztonsági kontrollokat építenének a fejlesztési folyamatba.',
          'Vállalatoknak, amelyek ügyfél-, partner- vagy nyilvános API-kon keresztül szolgáltatásokat nyújtanak.',
          'Olyan szervezeteknek, ahol érzékeny üzleti vagy személyes adatok cserélődnek API-n keresztül.',
        ],
      },
    ],
    cta: 'Ajánlat kérés API biztonsági tesztelésre',
    seoTitle: 'API biztonsági tesztelés – REST és SOAP API vizsgálat',
    seoDescription:
      'API biztonsági tesztelés az OWASP API Security Top 10 alapján: REST és SOAP API-k, authentikáció, jogosultságkezelés és titkosítás vizsgálata. Kérj ajánlatot a Gammaorgtól!',
  }),
  S({
    id: 'source-code',
    slug: 'forraskod-biztonsagi-elemzes',
    title: 'Forráskódbiztonsági elemzés (White-box)',
    lead: 'Biztonsági gyengeségek azonosítása már a fejlesztés korai szakaszában – kódszintű átvilágítással.',
    intro: [
      'White-box típusú forráskódelemzési szolgáltatásunk célja a fejlesztés során elkövetett, gyakran rejtett biztonsági hibák strukturált feltárása. A vizsgálat során automatizált statikus elemzőeszközöket és manuális, szakértői áttekintést alkalmazunk, különféle mintaillesztéses (pattern matching) technikákkal.',
      'Ez a kombinált megközelítés lehetővé teszi a különféle programozási nyelveken írt kódbázisok mélyreható és kontextusfüggő elemzését – így a fejlesztés még időben javítható, megelőzve a jövőbeni sebezhetőségeket és költséges hibákat.',
    ],
    sections: [
      {
        title: 'A vizsgálat fő jellemzői',
        items: [
          'Statikus kódelemző eszközök és manuális kódaudit együttes alkalmazása.',
          'Mintaillesztéses technikák a tipikus biztonsági hibák felismerésére.',
          'Több nyelv támogatása: C, C++, Java, C#, Python, JavaScript, PHP és mások.',
          'Sérülékenységek kategorizálása és súlyosság szerinti osztályozása.',
          'Átlátható jelentés technikai leírásokkal és konkrét javítási javaslatokkal.',
        ],
      },
      {
        title: 'Mit nyújt a szolgáltatás?',
        items: [
          'Mélyreható biztonsági átvilágítást a kódbázis szintjén.',
          'Fejlesztési hibák időben történő azonosítását.',
          'Javítási javaslatokat, amelyek közvetlenül beépíthetők a fejlesztési ciklusba.',
          'Költséghatékony megelőzést a jövőbeni incidensek elkerülésére.',
          'Vezetői és technikai szinten is értelmezhető dokumentációt.',
        ],
      },
      {
        title: 'Kinek ajánljuk?',
        items: [
          'Fejlesztőcsapatoknak és szoftverfejlesztő cégeknek, akik biztonságos kódot szeretnének kiadni.',
          'CTO-knak és fejlesztési vezetőknek, akik beépítenék a secure coding szemléletet a folyamatokba.',
          'QA- és DevSecOps-csapatoknak, akik automatizált biztonsági kontrollokat keresnek.',
          'Startupoknak és termékalapú vállalatoknak, ahol a gyors fejlesztés mellett fontos a biztonság.',
          'Bármely szervezetnek, ahol a forráskód üzletileg kritikus érték.',
        ],
      },
    ],
    cta: 'Ajánlat kérés Forráskódbiztonsági elemzésre',
    seoTitle: 'Forráskódbiztonsági elemzés (White-box) – kódaudit',
    seoDescription:
      'White-box forráskódelemzés statikus eszközökkel és manuális kódaudittal: C, C++, Java, C#, Python, JavaScript, PHP. Találd meg a biztonsági hibákat még kiadás előtt!',
  }),
  S({
    id: 'network',
    slug: 'halozatbiztonsagi-vizsgalat',
    title: 'Hálózatbiztonsági vizsgálat',
    lead: 'A vállalati hálózat teljes védelmi képességének felmérése – belső és külső fenyegetések ellen.',
    intro: [
      'A hálózati infrastruktúra a szervezet gerince – működési stabilitása és biztonsága alapvető üzleti érdek. A hálózatbiztonsági vizsgálat célja, hogy feltárja a vállalati hálózat gyenge pontjait, a nem megfelelően védett felületeket, és pontos képet adjon a jelenlegi védelmi képességek szintjéről.',
      'A vizsgálat során elemezzük a hálózati eszközöket, tűzfalakat, VPN-beállításokat, forgalmi szabályokat és szegmentációs logikát – technikai és üzleti szempontból egyaránt.',
    ],
    sections: [
      {
        title: 'A vizsgálat főbb területei',
        items: [
          'Elavult vagy nem megfelelő konfigurációk, feleslegesen nyitott portok és szolgáltatások azonosítása.',
          'Portszkennelési, hálózati lehallgatási (sniffing) és man-in-the-middle támadási technikák modellezése.',
          'Switch-ek, routerek, tűzfalak és más hálózati eszközök beállításainak biztonsági értékelése.',
          'VPN-megoldások, tűzfalszabályok és szegmentációs irányelvek vizsgálata.',
          'Hozzáférés-kezelési szabályok és jogosultsági struktúrák áttekintése.',
          'Részletes jelentés kockázati besorolással és konkrét javítási javaslatokkal.',
        ],
      },
      {
        title: 'Mit nyújt a szolgáltatás?',
        items: [
          'Átfogó képet a hálózat aktuális biztonsági állapotáról.',
          'Sérülékenységek súlyosság szerinti priorizálása.',
          'Megvalósítható intézkedések listája a hálózat védelmének javítására.',
          'Szakmai és vezetői szinten is értelmezhető dokumentáció.',
        ],
      },
      {
        title: 'Kinek ajánljuk?',
        items: [
          'Közép- és nagyvállalatoknak, ahol összetett hálózati infrastruktúra működik.',
          'IT-vezetőknek, akik a hálózati védelem stratégiai fejlesztésén dolgoznak.',
          'Rendszergazdáknak és hálózati mérnököknek, akik gyakorlati visszajelzést szeretnének.',
          'Szervezeteknek, amelyek megfelelőségi, audit vagy szabályozói követelményeknek felelnek meg.',
        ],
      },
    ],
    cta: 'Ajánlat kérés Hálózatbiztonsági vizsgálatra',
    seoTitle: 'Hálózatbiztonsági vizsgálat – hálózati sérülékenységvizsgálat',
    seoDescription:
      'Hálózatbiztonsági vizsgálat: tűzfalak, VPN, routerek, nyitott portok és szegmentáció értékelése, kockázati besorolással és konkrét javítási javaslatokkal.',
  }),
  S({
    id: 'segregation',
    slug: 'halozati-szegregacios-vizsgalat',
    title: 'Hálózati szegregációs vizsgálat',
    lead: 'Szegmensek közötti elkülönítés vizsgálata – zónahatárok megerősítése a vállalati hálózat védelmében.',
    intro: [
      'A hálózati szegregáció alapvető biztonsági elv a vállalati környezetben: minimalizálja a támadási felületet, és megakadályozza, hogy egy esetleges betörés az egész hálózatra átterjedjen. Vizsgálatunk célja annak ellenőrzése, hogy a különböző hálózati szegmensek – például ügyviteli, fejlesztői, vendég vagy termelési zónák – valóban el vannak-e szigetelve egymástól a gyakorlatban is.',
      'A tesztelés során részletesen vizsgáljuk a VLAN beállításokat, tűzfalszabályokat, forgalomszabályozási logikát és az engedélyezési mechanizmusokat.',
    ],
    sections: [
      {
        title: 'A vizsgálat főbb területei',
        items: [
          'VLAN-ok és alhálózatok közötti logikai és fizikai szegregáció értékelése.',
          'Tűzfalszabályok, ACL-ek és szegmentációs szabályrendszerek ellenőrzése.',
          'Biztonsági zónák közötti kommunikáció gyakorlati tesztelése.',
          'Jogosulatlan átlépési lehetőségek, hozzáférési kiskapuk felderítése.',
          'Részletes jelentés kockázatelemzéssel és konkrét javítási javaslatokkal.',
        ],
      },
      {
        title: 'Mit nyújt a szolgáltatás?',
        items: [
          'Objektív értékelés arról, hogy a hálózati szegmentáció megfelel-e a biztonsági és szabályozói elvárásoknak.',
          'A gyakorlatban is működő szegregációs modell kialakításának támogatása.',
          'Megvalósítható javaslatok a szabályrendszerek, engedélyezési logikák finomhangolására.',
          'Dokumentáció, amely audit és megfelelőségi célokra is felhasználható.',
        ],
      },
      {
        title: 'Kinek ajánljuk?',
        items: [
          'IT- és hálózatbiztonsági vezetőknek, akik zónák közötti biztonsági határokat szeretnének megerősíteni.',
          'Kritikus rendszereket üzemeltető vállalatoknak, ahol elvárás a teljes szegregáció (pl. ipari, pénzügyi, egészségügyi környezetek).',
          'Rendszermérnököknek és hálózati üzemeltetőknek, akik gyakorlati visszajelzést keresnek a konfigurációikról.',
          'Szervezeteknek, ahol a hálózati szegmentáció az IT-biztonsági stratégia része.',
        ],
      },
    ],
    cta: 'Ajánlat kérés Hálózati szegregációs vizsgálatra',
    seoTitle: 'Hálózati szegregációs vizsgálat – VLAN és tűzfalszabályok',
    seoDescription:
      'Ellenőrizzük, hogy hálózati szegmenseid – ügyviteli, fejlesztői, vendég és termelési zónák – a gyakorlatban is el vannak-e szigetelve egymástól.',
  }),
  S({
    id: 'infrastructure',
    slug: 'infrastruktura-biztonsagi-vizsgalat',
    title: 'Infrastruktúra-biztonsági vizsgálat',
    lead: 'Külső nézőpontból végzett, mélyreható infrastruktúra audit szerverekre, hálózatokra és szolgáltatásokra fókuszálva.',
    intro: [
      'Az infrastruktúra biztonsági vizsgálat célja a szervezet hálózati és szerveroldali környezetének komplex biztonsági értékelése. A tesztelést jellemzően black-box megközelítéssel végezzük, külső támadó szemszögéből, kombinálva az automatizált eszközöket a manuális elemzéssel. Így biztosítjuk a vizsgálat alaposságát és gyakorlati hasznosságát. Növeld rendszered biztonságát – valós kockázatokra fókuszáló, átlátható eredményekkel dolgozunk.',
    ],
    sections: [
      {
        title: 'Ez a szolgáltatás ideális választás azoknak a szervezeteknek, akik:',
        items: [
          'szeretnék feltárni a kívülről is elérhető, potenciálisan sebezhető felületeiket,',
          'biztonságosabbá tennék hálózati és szerverinfrastruktúrájukat,',
          'vagy audit / megfelelőségi elvárásoknak kívánnak eleget tenni.',
        ],
      },
      {
        title: 'A vizsgálat főbb területei',
        items: [
          'Nyitott hálózati portok és szolgáltatások kitettségének felmérése.',
          'Szerverkonfigurációk, tűzfalak és jogosultsági beállítások ellenőrzése.',
          'Operációs rendszerek és szolgáltatások ismert sérülékenységeinek azonosítása.',
          'Elavult, nem támogatott komponensek feltérképezése.',
          'Hozzáférés-kezelési mechanizmusok és jogosultsági szintek elemzése.',
          'Részletes, jól értelmezhető dokumentáció a hiányosságokról és a javasolt lépésekről.',
        ],
      },
      {
        title: 'Mit kap a megrendelő?',
        text: ['A vizsgálat végén egy strukturált, technikai és vezetői szinten egyaránt értelmezhető jelentést kapsz, amely:'],
        items: [
          'világosan bemutatja a feltárt problémákat és azok kockázati szintjét,',
          'konkrét, priorizált intézkedési javaslatokat tartalmaz,',
          'megalapozza a biztonsági fejlesztések stratégiai tervezését.',
        ],
      },
      {
        title: 'Kinek ajánljuk?',
        items: [
          'IT-vezetőknek, akik felelősek a szervezet hálózatbiztonságáért.',
          'Rendszergazdáknak és infrastruktúra-menedzsereknek.',
          'Compliance-felelősöknek, akik szabályozási megfelelésre törekednek.',
          'Közép- és nagyvállalatoknak, szolgáltatóknak, hostingcégeknek.',
          'Bármely szervezetnek, ahol üzleti szempontból kritikus az IT-infrastruktúra rendelkezésre állása és biztonsága.',
        ],
      },
    ],
    cta: 'Ajánlat kérés Infrastruktúra-biztonsági vizsgálatra',
    seoTitle: 'Infrastruktúra-biztonsági vizsgálat – szerver és hálózat audit',
    seoDescription:
      'Black-box infrastruktúra-biztonsági vizsgálat külső támadó szemszögéből: nyitott portok, szerverkonfigurációk, ismert sérülékenységek és elavult komponensek feltárása.',
  }),
  S({
    id: 'iot',
    slug: 'iot-biztonsagi-vizsgalat',
    title: 'IoT biztonsági vizsgálat',
    lead: 'Teljes körű biztonsági értékelés eszközökre, hálózatokra és kommunikációra fókuszálva – a teljes IoT ökoszisztéma védelméért.',
    intro: [
      'Az IoT környezetek összetettsége új típusú biztonsági kihívásokat jelent.',
      'Szolgáltatásunk célja, hogy feltárja az IoT eszközök, hálózatok és az azokhoz kapcsolódó infrastruktúra sebezhetőségeit, és segítse ügyfeleinket a valós kockázatok kezelésében, a támadási felületek csökkentésében. A vizsgálat során az IoT rendszerek minden rétegét átfogóan értékeljük – beleértve a kommunikációs csatornákat, autentikációs és titkosítási megoldásokat, valamint a firmware-szintű biztonsági gyengeségeket is.',
    ],
    sections: [
      {
        title: 'A vizsgálat főbb elemei',
        items: [
          'IoT eszközök hálózati konfigurációinak és adatvédelmi beállításainak felülvizsgálata.',
          'Kommunikációs protokollok (pl. MQTT, CoAP, HTTP, BLE) és titkosítási megoldások megfelelőségének vizsgálata.',
          'Hitelesítési mechanizmusok és hozzáférés-kezelés tesztelése.',
          'Firmware-ek és debug interfészek elemzése, rejtett vagy sérülékeny komponensek feltárása.',
          'Távoli eléréshez használt megoldások és protokollok (pl. SSH, VPN, API) biztonsági vizsgálata.',
          'Részletes technikai jelentés és megvalósítható, szabványokon alapuló (pl. NIST, ENISA) javaslatok.',
        ],
      },
      {
        title: 'Eredmény: átlátható kockázatkép és célzott javítási lehetőségek',
        text: ['A vizsgálatot követően egy részletes jelentést kapsz, amely tartalmazza:'],
        items: [
          'a feltárt biztonsági problémák technikai leírását,',
          'azok potenciális kiaknázási módjait,',
          'javasolt védelmi intézkedéseket, melyek beilleszthetők a fejlesztési és üzemeltetési folyamatokba.',
        ],
      },
      {
        title: 'Kinek ajánljuk?',
        items: [
          'IoT-termékfejlesztőknek és gyártóknak, akik biztonságos eszközöket akarnak piacra vinni.',
          'Smart infrastruktúrákat (pl. okosotthon, ipari IoT, egészségügyi rendszerek) üzemeltető szervezeteknek.',
          'DevSecOps- és IT-biztonsági csapatoknak, akik átfogó képet szeretnének kapni IoT környezetük kitettségeiről.',
          'Olyan vállalatoknak, ahol kritikus szerepe van a fizikai eszközök és hálózatok online elérhetőségének.',
        ],
      },
      {
        title: 'Miért fontos?',
        text: [
          'Az IoT rendszerek sérülékenysége gyakran alulbecsült, pedig valós kaput jelenthetnek az informatikai infrastruktúra többi része felé. Vizsgálatunk segít azonosítani és kezelni ezeket a rejtett kockázatokat, mielőtt valódi támadás célpontjává válnának.',
        ],
      },
    ],
    cta: 'Ajánlat kérés IoT biztonsági vizsgálatra',
    seoTitle: 'IoT biztonsági vizsgálat – eszközök, firmware, protokollok',
    seoDescription:
      'IoT biztonsági vizsgálat: firmware és debug interfészek, MQTT, CoAP, BLE kommunikáció, hitelesítés és távoli elérés értékelése NIST és ENISA alapú javaslatokkal.',
  }),
  S({
    id: 'consulting',
    slug: 'it-biztonsagi-tanacsadas',
    title: 'IT Biztonsági Tanácsadás',
    lead: 'Stratégiai és operatív támogatás az információbiztonság fejlesztéséhez, megfeleléshez és auditkészséghez.',
    intro: [
      'IT biztonsági tanácsadási szolgáltatásunk célja, hogy szervezetek számára átfogó és testreszabott segítséget nyújtsunk az információbiztonsági célok eléréséhez. Támogatjuk a megfelelést a folyamatosan változó szabályozói, iparági és üzleti elvárások mentén – beleértve a NIS2, DORA és ISO/IEC 27001 követelményeket is.',
    ],
    sections: [
      {
        title: 'A tanácsadás főbb területei',
        items: [
          'Információbiztonsági stratégia és irányítás kialakítása vagy finomhangolása.',
          'Kockázatalapú szemlélet integrálása az üzleti és technológiai döntéshozatalba.',
          'Biztonsági szabályzatok, házirendek kidolgozása, bevezetése és oktatása.',
          'Technikai és szervezeti kontrollok kialakítása, működtetése és auditálása.',
          'Kritikus infrastruktúrákra és szabályozott környezetekre vonatkozó támogatás.',
        ],
      },
      {
        title: 'DORA – Digital Operational Resilience Act',
        items: [
          'Pénzügyi szektor szereplőinek felkészítése a digitális működési ellenállóképesség kialakítására.',
          'Kockázatkezelési keretrendszer, harmadik fél kitettségek, TLPT (Threat-Led Penetration Testing) előkészítés.',
          'Működésbiztonsági eljárások, riportálási és felügyeleti megfelelés támogatása.',
        ],
      },
      {
        title: 'ISO/IEC 27001 – Információbiztonsági irányítási rendszer (ISMS)',
        items: [
          'Felkészítés új ISO/IEC 27001 tanúsítvány megszerzésére vagy újratanúsításra.',
          'Segítség a kockázatértékelési metodika kialakításában és alkalmazásában.',
          'Szabályzatok, ellenőrző intézkedések (Annex A kontrollok) implementációja.',
          'Belső audit támogatása, hiányosságok felmérése és korrigáló lépések meghatározása.',
        ],
      },
      {
        title: 'Mit nyújt a szolgáltatás?',
        items: [
          'Iparágspecifikus, érettségi szinthez igazított javaslatcsomag.',
          'Vezetői és technikai szinten is értelmezhető dokumentáció.',
          'Megvalósítható intézkedési terv az információbiztonság fejlesztésére.',
          'Felkészítés auditokra, megfelelési ellenőrzésekre, szabályozói vizsgálatokra.',
        ],
      },
      {
        title: 'Kinek ajánljuk?',
        items: [
          'Közép- és nagyvállalatoknak, ahol stratégiai fontosságú a biztonság és a megfelelés.',
          'Pénzügyi, energetikai, egészségügyi és közszolgáltatói szervezeteknek.',
          'IT-, compliance- és kockázatkezelési vezetőknek.',
          'ISO 27001, NIS2, DORA vagy egyéb szabályozás hatálya alá eső cégeknek.',
        ],
      },
    ],
    cta: 'Ajánlat kérés IT Biztonsági Tanácsadásra',
    seoTitle: 'IT biztonsági tanácsadás – NIS2, DORA, ISO 27001',
    seoDescription:
      'IT biztonsági és információbiztonsági tanácsadás: NIS2 megfelelőség, DORA felkészítés, ISO/IEC 27001 tanácsadás, szabályzatok és auditfelkészítés.',
  }),
  S({
    id: 'malware',
    slug: 'malware-elemzes',
    title: 'Malware elemzés',
    lead: 'Ismeretlen fájlok és programok viselkedésének mélyreható vizsgálata, hogy a fertőzés ne maradjon rejtve.',
    intro: [
      'A malware elemzés célja, hogy részletes képet adjon egy gyanús fájl vagy program működéséről, kockázatairól és potenciális hatásáról. A szolgáltatás során statikus és dinamikus technikákat alkalmazunk kontrollált környezetben, hogy pontosan feltérképezzük a rosszindulatú kód viselkedését, kommunikációját és rejtett funkcióit.',
      'Ez a vizsgálat különösen fontos akkor, ha egy új, ismeretlen vagy célzott támadás gyanúja merül fel, illetve ha gyors döntést kell hozni a további védekezésről.',
    ],
    sections: [
      {
        title: 'A vizsgálat főbb elemei',
        items: [
          'Gyanús binárisok és szkriptek statikus elemzése: szerkezet, függőségek, obfuszkáció.',
          'Dinamikus elemzés sandbox környezetben, valós idejű viselkedésfigyeléssel.',
          'Fájl- és hálózati műveletek, rendszerhívások és külső kapcsolatok vizsgálata.',
          'Perzisztencia-mechanizmusok, hátsó kapuk (backdoor-ok), adatlopás nyomai.',
          'IoC-k (Indicators of Compromise), vírusaláírások és C2-kommunikációk feltérképezése.',
          'Részletes technikai jelentés kockázati értékeléssel és védekezési javaslatokkal.',
        ],
      },
      {
        title: 'Mit nyújt a szolgáltatás?',
        items: [
          'Gyors és pontos értékelést egy potenciális fertőzés mibenlétéről.',
          'Mély technikai betekintést a kód működésébe és hatásaiba.',
          'Segítséget a válaszlépések meghatározásában: izoláció, eltávolítás, kommunikációs korlátozások.',
          'Dokumentáció, amely támogathatja a belső incidenskezelési és megfelelőségi folyamatokat.',
        ],
      },
      {
        title: 'Kinek ajánljuk?',
        items: [
          'IT-biztonsági csapatoknak, SOC és CERT egységeknek.',
          'Rendszergazdáknak, akik ismeretlen vagy gyanús fájlokat találnak a hálózaton.',
          'Vállalatoknak, akik célzott támadásoknak lehetnek kitéve.',
          'Szervezeteknek, ahol fontos a gyors és megbízható válasz képessége incidens esetén.',
        ],
      },
    ],
    cta: 'Ajánlat kérés Malware elemzésre',
    seoTitle: 'Malware elemzés – statikus és dinamikus kártevőelemzés',
    seoDescription:
      'Gyanús fájlok és programok malware elemzése sandbox környezetben: IoC-k, C2-kommunikáció, perzisztencia és backdoorok feltárása, védekezési javaslatokkal.',
  }),
  S({
    id: 'mobile',
    slug: 'mobilalkalmazas-biztonsagi-vizsgalat',
    title: 'Mobilalkalmazások biztonsági vizsgálata',
    lead: 'iOS, Android és Huawei alkalmazások átfogó biztonsági tesztelése – adatvédelem, titkosítás és hálózati védelem egy kézből.',
    intro: [
      'A mobilalkalmazások kulcsszerepet töltenek be a modern üzleti működésben – éppen ezért kiemelten fontos azok biztonságos működése. Szolgáltatásunk célja az iOS és Android platformokon futó alkalmazások sebezhetőségeinek feltárása, különös figyelemmel az adatkezelés, titkosítás, authentikáció és hálózati kommunikáció biztonságára.',
      'A vizsgálat nemcsak a kliensoldali működést, hanem az alkalmazás által használt háttérrendszerekhez való kapcsolódást is elemzi, így átfogó képet ad a mobilalkalmazás valós kockázatairól.',
    ],
    sections: [
      {
        title: 'A vizsgálat főbb területei',
        items: [
          'Helyi adattárolás és adatvédelmi beállítások biztonsági értékelése.',
          'Hálózati kommunikációs csatornák (pl. TLS, HTTPS) és titkosítási eljárások ellenőrzése.',
          'Bejelentkezési és authentikációs mechanizmusok tesztelése.',
          'Harmadik féltől származó könyvtárak (SDK-k) biztonsági kockázatainak vizsgálata.',
          'Az alkalmazás által használt webes és felhőalapú háttérrendszerek sebezhetőségeinek feltárása.',
          'Részletes jelentés a talált gyengeségekről, valamint gyakorlati, megvalósítható javítási javaslatokkal.',
          'Huawei Mobile Services (HMS) integrációk biztonsági vizsgálata, különös tekintettel az alternatív API-k és engedélykezelés használatára.',
        ],
      },
      {
        title: 'Kinek ajánljuk?',
        items: [
          'Mobilfejlesztő csapatoknak és appfejlesztő cégeknek.',
          'Termék- és IT-biztonsági vezetőknek, akik garantálni szeretnék a biztonságos felhasználói élményt.',
          'DevSecOps- és QA-csapatoknak, akik a release előtt megbízható biztonsági ellenőrzést keresnek.',
          'Olyan vállalatoknak, ahol a mobilalkalmazás üzletkritikus szerepet játszik (pl. pénzügy, egészségügy, kereskedelem, logisztika).',
        ],
      },
    ],
    cta: 'Ajánlat kérés Mobilalkalmazások biztonsági vizsgálatára',
    seoTitle: 'Mobilalkalmazás biztonsági vizsgálat – iOS, Android, Huawei',
    seoDescription:
      'iOS, Android és Huawei (HMS) alkalmazások biztonsági tesztelése: adattárolás, titkosítás, authentikáció, SDK-k és háttérrendszerek vizsgálata.',
  }),
  S({
    id: 'workstation',
    slug: 'munkaallomas-biztonsagi-vizsgalat',
    title: 'Munkaállomások biztonsági vizsgálata',
    lead: 'Végponti eszközök biztonsági állapotának felmérése – hogy a munkaállomás ne legyen belépési pont a támadónak.',
    intro: [
      'A vállalati munkaállomások gyakran a támadások első célpontjai. Szolgáltatásunk célja, hogy feltárja azokat a sebezhetőségeket, hibás beállításokat és konfigurációs hiányosságokat, amelyek kihasználhatók lehetnek egy kompromittált munkaállomásról induló támadás során.',
      'A vizsgálat során különös figyelmet fordítunk a jogosultságemelési lehetőségekre, a hozzáférés kezelésre, valamint a helyi biztonsági szabályok és végpontvédelmi megoldások megfelelőségére.',
    ],
    sections: [
      {
        title: 'A vizsgálat főbb területei',
        items: [
          'Jogosultságemelési lehetőségek azonosítása (lokális és rendszerszinten).',
          'Hozzáférés-kezelési mechanizmusok és szerepkörök biztonsági vizsgálata.',
          'Helyi biztonsági szabályok, házirendek (pl. GPO-k, antivírus beállítások) áttekintése.',
          'Csatlakoztatható eszközök (USB, hálózati adapterek) korlátozási lehetőségeinek vizsgálata.',
          'Elavult, sebezhető szoftverek és hibás konfigurációk feltérképezése.',
          'Részletes technikai jelentés, üzleti hatás szerinti súlyozással és javítási javaslatokkal.',
        ],
      },
      {
        title: 'Mit nyújt a szolgáltatás?',
        items: [
          'Objektív értékelést a végpontok biztonsági állapotáról.',
          'Gyakorlati útmutatást a hibák kijavítására és a védelmi szint növelésére.',
          'Teljes áttekintést a munkaállomások konfigurációjáról, frissítési és hozzáférési állapotáról.',
          'Dokumentációt, amely a megfelelőségi vagy auditkövetelmények teljesítését is támogatja.',
        ],
      },
      {
        title: 'Kinek ajánljuk?',
        items: [
          'IT-biztonsági és rendszerüzemeltető csapatoknak.',
          'Közép- és nagyvállalatoknak, ahol több száz vagy ezer végpontot kezelnek.',
          'Olyan szervezeteknek, amelyek érzékeny adatokat kezelnek és elvárás a végpontvédelmi megfelelés.',
          'Cégeknek, ahol fontos a belső védelem megerősítése a támadások terjedésének megelőzése érdekében.',
        ],
      },
    ],
    cta: 'Ajánlat kérés Munkaállomások biztonsági vizsgálatára',
    seoTitle: 'Munkaállomások biztonsági vizsgálata – végpontvédelem',
    seoDescription:
      'Munkaállomások és végpontok biztonsági vizsgálata: jogosultságemelés, GPO-k, antivírus beállítások, USB-korlátozás és elavult szoftverek feltárása.',
  }),
  S({
    id: 'phishing',
    slug: 'phishing-es-social-engineering-teszteles',
    title: 'Phishing és Social Engineering tesztelés',
    lead: 'Valósághű szimulációk az emberi tényező kockázatainak felmérésére – tudatosságépítés és megelőzés első kézből.',
    intro: [
      'A technikai védelem önmagában nem elég – a támadók gyakran a munkavállalókat célozzák meg. Phishing és social engineering tesztelésünk célja a szervezet emberi védelmi vonalának, azaz a dolgozók biztonságtudatosságának objektív, kontrollált vizsgálata.',
      'Valósághű támadási szcenáriókat szimulálunk, amelyek célja a manipuláció és bizalmas adatok megszerzése – e-mailen, telefonon vagy hamis weboldalakon keresztül.',
      'A teszt nem csak a hiányosságokat tárja fel, hanem alapot biztosít egy tudatosabb szervezeti kultúra kialakításához is.',
    ],
    sections: [
      {
        title: 'Mit tartalmaz a szolgáltatás?',
        items: [
          'E-mail alapú, telefonos és webes social engineering támadások szimulációja.',
          'Felhasználói reakciók elemzése: kattintások, adatmegadások, riportálás hiánya.',
          'Érzékeny adatok és jogosultságok megszerzésére irányuló próbálkozások.',
          'Gyenge pontok azonosítása és az azokhoz kapcsolódó kockázatok értékelése.',
          'Részletes jelentés a teszt eredményeiről, gyakorlati javaslatokkal a tudatosság növelésére.',
        ],
      },
      {
        title: 'Mire fókuszálunk?',
        items: [
          'A felhasználók biztonságtudatossági szintjének mérésére.',
          'A jelenlegi védekezési mechanizmusok hatékonyságának értékelésére.',
          'A lehetséges adatvesztések és jogosulatlan hozzáférések kockázatának csökkentésére.',
        ],
      },
      {
        title: 'Kinek ajánljuk?',
        items: [
          'HR- és IT-biztonsági vezetőknek, akik szeretnék objektíven felmérni a munkavállalók felkészültségét.',
          'Közép- és nagyvállalatoknak, ahol kritikus adatkezelés vagy ügyfélkommunikáció zajlik.',
          'Oktatási, egészségügyi, pénzügyi vagy közigazgatási szervezeteknek.',
          'Olyan cégeknek, ahol fontos a belső védelmi vonal folyamatos fejlesztése és auditálása.',
        ],
      },
      {
        title: 'Miért fontos?',
        text: [
          'A támadók leggyengébb láncszemként gyakran az embert célozzák. A social engineering tesztelés segít megérteni, hogy a szervezet hogyan reagálna egy valós támadásra – és mit lehet tenni annak megelőzésére.',
        ],
      },
    ],
    cta: 'Ajánlat kérés Phishing és Social Engineering tesztelésre',
    seoTitle: 'Phishing és social engineering tesztelés – phishing szimuláció',
    seoDescription:
      'Phishing szimuláció és social engineering tesztelés e-mailen, telefonon és hamis weboldalakon keresztül: mérd fel munkatársaid biztonságtudatosságát.',
  }),
  S({
    id: 'red-team',
    slug: 'red-teaming-dora-tlpt',
    title: 'Red Teaming – DORA / Threat Led Penetration Testing (TLPT)',
    lead: 'Célzott, valós támadási szcenáriókat modellező tesztelés a szervezet teljes védekezési képességének értékelésére.',
    intro: [
      'A Red Teaming komplex és összehangolt műveletek sorozata, amely teljeskörűen a támadó szerepébe helyezkedve vizsgálja a szervezet észlelési, reagálási és incidenskezelési készségét. A teszt több támadási vektort használ (hálózat, alkalmazások, folyamatok, emberi tényezők), és a védekezési lánc valós működését, hiányosságait tárja fel.',
    ],
    sections: [
      {
        title: 'A szolgáltatás jellemzői',
        items: [
          'Teljes körű, célzott behatolási tesztelés támadó szemléletben.',
          'Adathalász kampányok és social engineering technikák alkalmazása.',
          'Malware szerű támadások kontrollált szimulációja a környezet biztonsága mellett.',
          'A védelmi lánc tesztelése: észlelés, reagálás, incidenskezelés és helyreállítás.',
          'DORA és TLPT követelményeknek megfelelő tesztelési metodika és dokumentáció.',
          'Részletes jelentés: technikai leírások, üzleti hatás elemzés és priorizált javítási javaslatok.',
        ],
      },
      {
        title: 'Mit kap a megrendelő?',
        items: [
          'Valós körülményekhez közeli, gyakorlatias vizsgálat a szervezet kitettségeiről.',
          'Mérések és megfigyelések az észlelési és reagálási képességekről.',
          'Prioritások szerint rendezett javítási terv, amely a technológiát, folyamatokat és emberi tényezőket is érinti.',
          'Támogatás a megfelelőségi dokumentáció elkészítéséhez (DORA/TLPT követelmények).',
        ],
      },
      {
        title: 'Kinek ajánljuk?',
        items: [
          'Pénzügyi intézményeknek és szolgáltatóknak, akik kötelesek megfelelni a DORA előírásainak.',
          'IT- és biztonsági vezetőknek, akik valós kockázati képet szeretnének kapni.',
          'Incidenskezelésért felelős csapatoknak, SOC-oknak, akik tesztelni kívánják reagálási folyamataikat.',
          'Nagyvállalatoknak és kritikus infrastruktúrákat működtető szervezeteknek, ahol a védelmi ökoszisztéma éles próbatétele szükséges.',
        ],
      },
      {
        title: 'Miért érdemes Red Teaminget végeztetni?',
        text: [
          'Mert csak a valós támadási szcenáriók feltérképezése ad megbízható képet arról, hogyan működnek a védekezési mechanizmusok éles helyzetben. A Red Teaming nemcsak technikai hiányosságokat tár fel, hanem a folyamatok és az emberi reakciók fejlesztéséhez is konkrét irányokat ad, ezáltal növelve a szervezet rezilienciáját.',
        ],
      },
    ],
    cta: 'Ajánlat kérés Red Teaming – DORA / TLPT tesztelésre',
    seoTitle: 'Red Teaming és DORA TLPT – Threat-Led Penetration Testing',
    seoDescription:
      'Red Teaming és DORA szerinti Threat-Led Penetration Testing (TLPT): valós támadási szcenáriók a szervezet észlelési, reagálási és incidenskezelési képességének mérésére.',
  }),
  S({
    id: 'thick-client',
    slug: 'vastagkliens-alkalmazas-biztonsagi-vizsgalat',
    title: 'Vastagkliens alkalmazások biztonsági vizsgálata',
    lead: 'Helyileg futó alkalmazások elemzése technikai és logikai szempontból – a kliensoldali biztonság megerősítéséért.',
    intro: [
      'A vastagkliens (thick client) alkalmazások biztonsági vizsgálatának célja a telepített, lokálisan futó szoftverek sérülékenységeinek feltárása. A vizsgálat fókuszában a kliensoldali működés, a szerverrel történő kommunikáció, valamint az adatkezelési és hitelesítési folyamatok állnak.',
      'A tesztelés során technikai és logikai szempontból is vizsgáljuk az alkalmazás működését, hogy minimalizáljuk az illetéktelen hozzáférés, az adatszivárgás és a manipuláció kockázatát.',
    ],
    sections: [
      {
        title: 'A vizsgálat főbb területei',
        items: [
          'Sérülékeny vagy elavult komponensek azonosítása.',
          'Konfigurációs hibák és nem biztonságos alapbeállítások feltárása.',
          'Alkalmazásbiztonsági problémák vizsgálata (pl. bemeneti validáció, hibakezelés, logikai hibák).',
          'Titkosítási hiányosságok, nem biztonságos kommunikációs csatornák elemzése.',
          'Hitelesítési és jogosultságkezelési mechanizmusok értékelése.',
          'Kliensoldali erőforrásokhoz való hozzáférés biztonságának ellenőrzése.',
          'Részletes, technikai és üzleti szempontokat egyaránt lefedő jelentés, konkrét javítási javaslatokkal.',
        ],
      },
    ],
    cta: 'Ajánlat kérés Vastagkliens alkalmazások biztonsági vizsgálatára',
    seoTitle: 'Vastagkliens (thick client) alkalmazások biztonsági vizsgálata',
    seoDescription:
      'Telepített, lokálisan futó (thick client) alkalmazások biztonsági tesztelése: kliens–szerver kommunikáció, titkosítás, hitelesítés és logikai hibák feltárása.',
  }),
  S({
    id: 'web-app',
    slug: 'webalkalmazas-biztonsagi-vizsgalat',
    title: 'Webalkalmazásbiztonsági vizsgálat',
    lead: 'A webalkalmazások biztonsága ma már nem csupán technikai kérdés – üzleti, adatvédelmi és reputációs kockázatok is tétre mennek.',
    intro: [
      'A webalkalmazások biztonsága ma már nem csupán technikai kérdés – üzleti, adatvédelmi és reputációs kockázatok is tétre mennek. Szolgáltatásunk célja a sebezhetőségek feltárása, értelmezése és gyakorlati megoldások javaslása, mielőtt azok valódi incidenssé válnának.',
      'Vizsgálatainkat az OWASP Testing Guide módszertana szerint végezzük, a projekt igényeihez igazított black-box, grey-box vagy white-box megközelítéssel.',
    ],
    sections: [
      {
        title: 'A vizsgálat során ellenőrizzük',
        items: [
          'Az alkalmazáslogika, jogosultságkezelés és bemeneti validáció hibáit.',
          'Elavult vagy sebezhető könyvtárak, keretrendszerek és külső komponensek jelenlétét.',
          'Authentikációs, session- és állapotkezelési mechanizmusok biztonságát.',
          'Infrastrukturális kockázatokat: hibás szerverbeállítások, nyitott portok, verziószivárgás.',
          'A feltárt sérülékenységek technikai és üzleti szintű kockázatát a CVSS alapján.',
        ],
      },
      {
        title: 'Amit kapsz',
        items: [
          'Részletes, érthető jelentés: technikai leírás, reprodukálható lépések és javítási javaslatok.',
          'Üzleti hatás szerint priorizált sérülékenységlista, vezetői összefoglalóval.',
          'Igény szerint utóellenőrzés a javítások hatékonyságának igazolására.',
        ],
      },
      {
        title: 'Kinek ajánljuk?',
        items: [
          'IT- és információbiztonsági vezetőknek (CISO, CIO), akik stratégiai szinten gondolkodnak.',
          'CTO-knak és fejlesztési vezetőknek, akik biztonságos szoftverfejlesztést irányítanak.',
          'Compliance- és auditfelelősöknek, akik számára fontos a szabályozási megfelelés (pl. ISO 27001, GDPR).',
          'Startupoknak és szoftverfejlesztő cégeknek, akik piacra lépés előtt szeretnék biztonságossá tenni alkalmazásaikat.',
          'Szabályozott iparágak szereplőinek (pénzügyi, egészségügyi, e-kereskedelmi cégeknek), akik érzékeny adatokkal dolgoznak.',
        ],
      },
      {
        title: 'Miért érdemes velünk dolgozni?',
        text: [
          'Mert nemcsak a sérülékenységeket találjuk meg – segítünk azok üzleti kockázatának értelmezésében és priorizálásában is. Így megalapozott döntéseket hozhatsz a fejlesztések, javítások és kockázatcsökkentő intézkedések terén.',
        ],
      },
    ],
    cta: 'Ajánlat kérés Webalkalmazásbiztonsági vizsgálatra',
    seoTitle: 'Webalkalmazás biztonsági tesztelés – OWASP penetrációs teszt',
    seoDescription:
      'Webalkalmazás biztonsági vizsgálat az OWASP Testing Guide szerint, black-, grey- vagy white-box megközelítéssel, CVSS alapú kockázatértékeléssel és utóellenőrzéssel.',
  }),
  S({
    id: 'wifi',
    slug: 'wifi-halozati-biztonsagi-vizsgalat',
    title: 'Wi-Fi hálózati biztonsági vizsgálat',
    lead: 'Vezeték nélküli hálózatok biztonsági tesztelése modern támadási szcenáriók ellen – valós kockázatok feltárása, gyakorlati védelem.',
    intro: [
      'A Wi-Fi hálózati biztonsági vizsgálat célja a vezeték nélküli infrastruktúra sebezhetőségeinek feltárása, valamint az illetéktelen hozzáférések, adatvesztések és adatszivárgások megelőzése.',
      'A teszt során elemzésre kerülnek a hálózat konfigurációs beállításai, a titkosítási és hitelesítési protokollok, valamint a hozzáférési pontok fizikai és logikai védelme. A gyakorlati tesztelés során valós támadási szcenáriók kerülnek modellezésre.',
    ],
    sections: [
      {
        title: 'A vizsgálat során értékeljük',
        items: [
          'A vezeték nélküli hálózat beállításait, SSID-konfigurációkat és titkosítási protokollokat (pl. WPA2/WPA3, PSK, EAP).',
          'Hitelesítési eljárásokat (pl. RADIUS, captive portal), valamint az access pointok védelmét.',
          'A hálózat gyakorlati ellenállását man-in-the-middle (MITM) támadásokkal, jelszótörési kísérletekkel (brute force), valamint rogue access point (ál-AP) telepítésével és észlelésével szemben.',
        ],
      },
      {
        title: 'Mit tartalmaz az eredménydokumentáció?',
        items: [
          'Részletes technikai jelentés a feltárt sebezhetőségekről.',
          'A támadások lehetséges kimeneteinek és üzleti kockázatainak bemutatása.',
          'Megvalósítható, iparági szabványokon alapuló (pl. NIST, OWASP) javaslatok.',
          'Javasolt intézkedések a hálózat védelmének megerősítésére és az adatok biztonságának fenntartására.',
        ],
      },
      {
        title: 'Kinek ajánljuk?',
        items: [
          'IT-vezetőknek és rendszergazdáknak, akik felelősek a vezeték nélküli infrastruktúra biztonságáért.',
          'Intézményeknek és vállalatoknak, ahol vendég- vagy belső Wi-Fi hálózat működik.',
          'Oktatási, egészségügyi, pénzügyi és gyártási környezeteknek, ahol a Wi-Fi szolgáltatás kritikus.',
          'Bármely szervezetnek, ahol a vezeték nélküli hálózat elérése üzletileg vagy adatvédelmi szempontból érzékeny.',
        ],
      },
      {
        title: 'Miért fontos?',
        text: [
          'A vezeték nélküli hálózat gyakran a támadók első célpontja. Egy nem megfelelően védett Wi-Fi kapcsolat kaput nyithat az egész IT-rendszer felé. Vizsgálatunk célja, hogy ezt még időben, kockázatok nélkül tárjuk fel és orvosoljuk.',
        ],
      },
    ],
    cta: 'Ajánlat kérés Wi-Fi hálózati biztonsági vizsgálatra',
    seoTitle: 'Wi-Fi hálózati biztonsági vizsgálat – vezeték nélküli pentest',
    seoDescription:
      'Wi-Fi biztonsági vizsgálat: WPA2/WPA3, RADIUS, captive portal, MITM, brute force és rogue access point tesztek NIST és OWASP alapú javaslatokkal.',
  }),
];
