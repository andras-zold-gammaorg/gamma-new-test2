import type { Lang } from '../i18n/routes';
import type { Item } from './pages';
import type { Job } from './jobs';

type L<T> = Record<Lang, T>;

/** Open positions at partner companies (spec: same layout as the careers job cards). None announced yet → empty state. */
export const recruitmentJobs: L<Job[]> = { hu: [], en: [] };

export const recruitment: L<{
  title: string;
  subtitle: string;
  intro: string[];
  jobsTitle: string;
  jobsEmpty: string;
  processTitle: string;
  process: { title: string; text: string[] }[];
  about: string[];
  areasTitle: string;
  areas: Item[];
  flowTitle: string;
  flow: Item[];
  whyTitle: string;
  why: Item[];
  closing: { title: string; text: string; strong: string };
  lead: { title: string; name: string; role: string; linkedin: string; bio: string[] };
  seo: { title: string; description: string };
}> = {
  hu: {
    title: 'IT Recruitment – Informatikai szakemberek toborzása',
    subtitle: 'Szakértelem, gyorsaság, eredmény az IT-toborzásban is!',
    intro: [
      'Ügyfeleink számára nyújtunk teljes körű recruitment szolgáltatást IT és egyéb szellemi pozíciók betöltésében. Célunk, hogy partnereink igényeire szabott toborzási megoldásokkal megtaláljuk azokat a szakembereket, akik szakmailag és emberileg is illeszkednek a csapatukba.',
      'A teljes kiválasztási folyamatot end-to-end kísérjük végig, a pozíció felvételétől a jelöltek felkutatásán, előszűrésén és kiválasztásán át egészen a sikeres belépésig és a próbaidő végéig. Szoros együttműködésben dolgozunk ügyfeleinkkel a hosszú távú sikeres munkakapcsolatok kialakítása érdekében.',
    ],
    jobsTitle: 'Nyitott pozíciók partnereink csapatában',
    jobsEmpty:
      'Jelenleg nincs meghirdetett partnerpozíciónk. Küldd el önéletrajzodat, és a GDPR hozzájárulásod esetén elsőként keresünk, amikor tapasztalataidhoz illeszkedő lehetőség nyílik.',
    processTitle: 'Kiválasztási folyamat',
    process: [
      {
        title: 'Jelentkezés áttekintése',
        text: [
          'Átnézzük a jelentkezésedet, szakmai tapasztalataidat és azt, hogyan illeszkedhetsz az adott pozícióhoz. Amennyiben látjuk a lehetőséget a partnerünkkel való közös együttműködésre, felvesszük veled a kapcsolatot a következő lépések egyeztetése érdekében.',
          'Ha jelenleg nincs számodra megfelelő nyitott pozíciónk, akkor is várjuk a CV beküldést, nem szeretnénk elveszíteni a kapcsolatot, így a GDPR hozzájárulásod esetén a jövőben elsőként keresünk, amikor tapasztalataidhoz illeszkedő lehetőség nyílik számodra.',
        ],
      },
      {
        title: 'HR interjú',
        text: [
          'Egy rövid telefonos beszélgetés során megismerjük egymást, átbeszéljük a pozíció részleteit, a motivációidat, valamint a munkavégzéssel kapcsolatos alapvető kérdéseket. Ez egy kötetlen beszélgetés, ahol te is felteheted a kérdéseidet, és jobban megismerheted a partnerünk vállalatát és a nyitott pozíciót.',
        ],
      },
      {
        title: 'Szakmai interjú',
        text: [
          'A kiválasztási folyamat során egy vagy két körös szakmai interjú vár rád partnerünkkel, online vagy személyesen, az előzetesen egyeztetettek szerint.',
          'A folyamat teljes ideje alatt számíthatsz ránk. Bármikor kereshetsz minket kérdéseiddel, illetve az interjúidőpontok egyeztetésével kapcsolatban. A pályázatod aktuális állapotáról folyamatos tájékoztatást nyújtunk számodra.',
        ],
      },
      {
        title: 'Találkozás a leendő kollégákkal és vezetőddel',
        text: [
          'A folyamat utolsó lépéseként megismerheted leendő csapattársaidat és vezetődet. Ezután partnerünkkel közvetlenül egyeztethetsz a felvétellel kapcsolatos részletekről és a további lépésekről.',
        ],
      },
    ],
    about: [
      'A megfelelő informatikai szakemberek megtalálása kulcsfontosságú a vállalatok sikeres működéséhez és fejlődéséhez. A GAMMAORG IT Recruitment szolgáltatásával támogatja partnereit a megfelelő IT szakemberek felkutatásában, kiválasztásában és felvételében. Akár saját informatikai csapatát szeretné bővíteni, akár egy kritikus pozíció betöltéséhez keres új munkatársat, tapasztalt recruitment csapatunk segítséget nyújt a teljes kiválasztási folyamat során. Abban segítünk, hogy vállalata megtalálja azokat a szakembereket, akik hosszú távon saját csapatát erősíthetik.',
      'A GAMMAORG informatikai és kiberbiztonsági háttere, valamint recruitment szakértelme egyedülálló kombinációt biztosít. Mély IT-piaci ismeretekkel és kiterjedt szakmai kapcsolatrendszerrel dolgozunk azon, hogy ne csupán megfelelő önéletrajzokat, hanem az adott pozícióhoz szakmailag és emberileg is illeszkedő jelölteket találjunk.',
    ],
    areasTitle: 'Milyen területeken keresünk szakembereket?',
    areas: [
      { t: 'Szoftverfejlesztés', d: 'frontend- és backendfejlesztők, full-stack fejlesztők, szoftverarchitektek.' },
      { t: 'IT infrastruktúra és üzemeltetés', d: 'rendszermérnökök, rendszergazdák, hálózati szakemberek és DevOps mérnökök.' },
      { t: 'Kiberbiztonság', d: 'penetrációs tesztelők, etikus hackerek, security engineerek és információbiztonsági szakértők.' },
      { t: 'Vállalati rendszerek', d: 'SAP-szakértők, ERP-specialisták és üzleti alkalmazásokkal foglalkozó IT-szakemberek.' },
      { t: 'IT vezetői pozíciók', d: 'IT managerek, technológiai vezetők és információbiztonsági vezetők.' },
      {
        t: 'Egyéb pozíciók',
        d: 'elsődleges fókuszunk az IT szakemberek toborzása, ugyanakkor tapasztalattal rendelkezünk egyéb vállalati pozíciók betöltésében is. Recruitment tevékenységünk közel 90%-a IT-területhez kapcsolódik, emellett egyedi igények alapján nem informatikai munkakörök keresésében is támogatjuk partnereinket.',
      },
    ],
    flowTitle: 'Recruitment folyamatunk',
    flow: [
      { t: 'Igényfelmérés', d: 'megismerjük a vállalat üzleti céljait, a pozíció szakmai követelményeit és a személyes elvárásokat.' },
      { t: 'Piackutatás és jelöltkeresés', d: 'aktív és passzív jelölteket kutatunk fel kiterjedt szakmai hálózatunk és célzott sourcing módszereink segítségével.' },
      { t: 'Előszűrés és interjú', d: 'szakmai és motivációs interjúkon értékeljük a jelöltek tapasztalatát és alkalmasságát.' },
      { t: 'Jelöltbemutatás', d: 'önéletrajz, részletes szakmai értékelés és bérigény alapján mutatjuk be a kiválasztott jelölteket.' },
      { t: 'Kiválasztási támogatás', d: 'végigkísérjük a folyamatot, és teljes körű HR-támogatást biztosítunk az együttműködés lezárásáig.' },
      {
        t: 'Rugalmas együttműködési konstrukciók',
        d: 'átlátható és előre tervezhető díjazási konstrukciókat kínálunk, hogy partnereink pontosan kalkulálhassanak a toborzási költségekkel. Többféle együttműködési modell közül választhatnak, így a díjazás és a számlázás feltételei az adott vállalat igényeihez igazíthatók.',
      },
    ],
    whyTitle: 'Miért a GAMMAORG?',
    why: [
      { t: 'IT piaci szakértelem', d: 'kizárólag általános HR szempontok helyett a technológiai és szakmai követelményeket is értjük.' },
      { t: 'Tapasztalt recruitment csapat', d: 'IT toborzásban jártas szakembereink kiterjedt kapcsolatrendszerrel és piaci ismeretekkel rendelkeznek.' },
      { t: 'Személyre szabott keresés', d: 'minden pozícióhoz az adott vállalat és munkakör igényeihez igazodó keresési stratégiát alakítunk ki.' },
      { t: 'Rugalmas konstrukciók', d: 'többféle együttműködési és díjazási lehetőséget biztosítunk.' },
      { t: 'Teljes körű támogatás', d: 'az igényfelméréstől a megfelelő jelölt kiválasztásáig végigkísérjük a folyamatot.' },
    ],
    closing: {
      title: 'Találjuk meg együtt vállalata következő kulcsemberét!',
      text: 'Akár egyetlen kritikus IT-pozíció betöltéséről, akár hosszú távú recruitment együttműködésről van szó, tapasztalt csapatunk örömmel segít.',
      strong: 'Kérjen ingyenes konzultációt, és találjuk meg az Ön vállalatának legmegfelelőbb együttműködési konstrukciót!',
    },
    lead: {
      title: 'Ismerje meg Recruitment üzletágunk vezetőjét!',
      name: 'Szárics Diána',
      role: 'HR Manager / Lead IT Recruitment Consultant',
      linkedin: 'https://www.linkedin.com/in/di%C3%A1na-sz%C3%A1rics/',
      bio: [
        'Szárics Diána 5 éven keresztül dolgozott Magyarország egyik legismertebb IT recruitment vállalatánál, a Bluebirdnél, Lead IT Recruitment Consultant pozícióban, valamint a Recruitment Manager helyetteseként is kulcsszerepet töltött be a csapat működésében. Pályafutása során a Bluebird kiemelkedő, legeredményesebb IT tanácsadójaként számos partner számára segített megtalálni a legjobb szakembereket a legkülönbözőbb IT pozíciókra, a fejlesztői és infrastruktúra szerepköröktől kezdve a SAP területen át a vezetői pozíciókig.',
        'Több mint 2 éve a Gammaorg Zrt. HR vezetőjeként és vezető IT recruitereként dolgozik. A belső IT toborzás mellett a partnereink számára is nyújt prémium recruitment szolgáltatást számos szektornak, mint pl. banki és biztosítói ügyfeleknek, SAP vállalatoknak, IT fejlesztő és üzemeltető vállalatoknak kedvező konstrukcióval de annál nagyobb szakértelemmel.',
        'Végzettségét tekintve az ELTE – Emberi erőforrás tanácsadó MSc. szakán végzett, majd az Óbudai Egyetemen szerzett Agilis műszaki projektmenedzser oklevelet.',
        'Munkáját a mély IT piaci ismeret, a kiterjedt szakmai kapcsolatrendszer és az eredményorientált szemlélet jellemzi. Szolgáltatásunk az ő szakértelmére építve ötvözi a magas szintű recruitment know-how-t, az erős piaci networköt, valamint a rugalmas, ügyfélközpontú együttműködési modelleket.',
        'Célja minden esetben ugyanaz: gyorsan, hatékonyan és magas minőségben megtalálni az adott pozícióra legalkalmasabb IT szakembereket.',
      ],
    },
    seo: {
      title: 'IT Recruitment – informatikai szakemberek toborzása',
      description:
        'IT recruitment end-to-end: fejlesztők, infrastruktúra- és kiberbiztonsági szakemberek, SAP- és ERP-specialisták, IT vezetők felkutatása és kiválasztása rugalmas konstrukcióban.',
    },
  },
  en: {
    title: 'IT Recruitment – hiring IT professionals',
    subtitle: 'Expertise, speed and results in IT recruitment too!',
    intro: [
      'We provide full-service recruitment for IT and other knowledge-worker positions. Our goal is to find, with recruitment solutions tailored to our partners’ needs, the professionals who fit their team both professionally and personally.',
      'We handle the entire selection process end to end – from taking the brief through sourcing, screening and selecting candidates, all the way to a successful start and the end of the probation period. We work closely with our clients to build successful long-term working relationships.',
    ],
    jobsTitle: 'Open positions at our partners',
    jobsEmpty:
      'There are no partner positions advertised right now. Send us your CV and, with your GDPR consent, we will contact you first when an opportunity matching your experience opens up.',
    processTitle: 'Selection process',
    process: [
      {
        title: 'Application review',
        text: [
          'We review your application, your professional experience and how you could fit the position. If we see an opportunity to work with our partner, we contact you to arrange the next steps.',
          'Even if we don’t currently have a suitable open position for you, send us your CV – we don’t want to lose touch, and with your GDPR consent we will contact you first when an opportunity matching your experience opens up.',
        ],
      },
      {
        title: 'HR interview',
        text: [
          'In a short phone call we get to know each other and discuss the details of the position, your motivation and the basics of the work. It’s a relaxed conversation where you can ask your questions too and learn more about our partner company and the open role.',
        ],
      },
      {
        title: 'Professional interview',
        text: [
          'During the selection process you will have one or two rounds of professional interviews with our partner, online or in person, as agreed in advance.',
          'You can count on us throughout the process. Contact us any time with questions or to arrange interview dates – we keep you continuously informed about the status of your application.',
        ],
      },
      {
        title: 'Meeting your future colleagues and manager',
        text: [
          'As the last step you meet your future teammates and manager. After that you can agree the details of your hiring and the next steps directly with our partner.',
        ],
      },
    ],
    about: [
      'Finding the right IT professionals is key to a company’s success and growth. With its IT Recruitment service, GAMMAORG supports its partners in sourcing, selecting and hiring the right IT professionals. Whether you want to grow your own IT team or need someone for a critical role, our experienced recruitment team helps throughout the selection process – so your company finds the people who can strengthen its team for the long term.',
      'GAMMAORG’s IT and cybersecurity background combined with its recruitment expertise is a unique combination. With deep knowledge of the IT market and an extensive professional network, we work to find not just suitable CVs, but candidates who fit the role both professionally and personally.',
    ],
    areasTitle: 'Which areas do we recruit for?',
    areas: [
      { t: 'Software development', d: 'frontend and backend developers, full-stack developers, software architects.' },
      { t: 'IT infrastructure and operations', d: 'system engineers, system administrators, network specialists and DevOps engineers.' },
      { t: 'Cybersecurity', d: 'penetration testers, ethical hackers, security engineers and information security experts.' },
      { t: 'Enterprise systems', d: 'SAP experts, ERP specialists and IT professionals working with business applications.' },
      { t: 'IT leadership roles', d: 'IT managers, technology leaders and information security leaders.' },
      {
        t: 'Other positions',
        d: 'our primary focus is IT recruitment, but we also have experience filling other corporate roles. Close to 90% of our recruitment work relates to IT, and on request we also support our partners in searching for non-IT positions.',
      },
    ],
    flowTitle: 'Our recruitment process',
    flow: [
      { t: 'Needs assessment', d: 'we learn the company’s business goals, the professional requirements of the role and personal expectations.' },
      { t: 'Market research and sourcing', d: 'we find active and passive candidates through our extensive professional network and targeted sourcing methods.' },
      { t: 'Screening and interviews', d: 'we assess candidates’ experience and suitability in professional and motivational interviews.' },
      { t: 'Candidate presentation', d: 'we present the shortlisted candidates with CV, detailed professional assessment and salary expectations.' },
      { t: 'Selection support', d: 'we guide the process and provide full HR support until the hire is completed.' },
      {
        t: 'Flexible cooperation models',
        d: 'we offer transparent, predictable fee structures so partners can plan their recruitment costs precisely. You can choose from several cooperation models, so fees and invoicing terms can be adapted to your company’s needs.',
      },
    ],
    whyTitle: 'Why GAMMAORG?',
    why: [
      { t: 'IT market expertise', d: 'beyond general HR considerations, we understand the technological and professional requirements.' },
      { t: 'Experienced recruitment team', d: 'our IT recruitment specialists have an extensive network and market knowledge.' },
      { t: 'Tailored search', d: 'for every role we build a search strategy matched to the company and the position.' },
      { t: 'Flexible models', d: 'we offer several cooperation and fee options.' },
      { t: 'End-to-end support', d: 'we guide the process from needs assessment to selecting the right candidate.' },
    ],
    closing: {
      title: 'Let’s find your company’s next key person together!',
      text: 'Whether it’s filling a single critical IT role or a long-term recruitment partnership, our experienced team is happy to help.',
      strong: 'Request a free consultation and let’s find the cooperation model that suits your company best!',
    },
    lead: {
      title: 'Meet the head of our Recruitment business',
      name: 'Szárics Diána',
      role: 'HR Manager / Lead IT Recruitment Consultant',
      linkedin: 'https://www.linkedin.com/in/di%C3%A1na-sz%C3%A1rics/',
      bio: [
        'Diána Szárics spent 5 years at Bluebird, one of Hungary’s best-known IT recruitment companies, as Lead IT Recruitment Consultant, and also played a key role in the team as deputy to the Recruitment Manager. As one of Bluebird’s most successful IT consultants, she helped many partners find the best people for a wide range of IT roles – from development and infrastructure through SAP to leadership positions.',
        'For more than 2 years she has been HR Manager and lead IT recruiter at Gammaorg Zrt. Besides internal IT hiring, she provides premium recruitment services to our partners across many sectors – banks and insurers, SAP companies, IT development and operations firms – on favourable terms and with all the more expertise.',
        'She holds an MSc in Human Resources Counselling from ELTE and a diploma in Agile Technical Project Management from Óbuda University.',
        'Her work is defined by deep knowledge of the IT market, an extensive professional network and a results-driven approach. Built on her expertise, our service combines high-level recruitment know-how, a strong market network and flexible, client-centred cooperation models.',
        'Her goal is always the same: to find the most suitable IT professionals for the role quickly, efficiently and with high quality.',
      ],
    },
    seo: {
      title: 'IT Recruitment – hiring IT professionals',
      description:
        'End-to-end IT recruitment: developers, infrastructure and cybersecurity professionals, SAP and ERP specialists and IT leaders, with flexible cooperation models.',
    },
  },
};
