import type { Lang } from '../i18n/routes';

type L<T> = Record<Lang, T>;

export const careersHero: L<{ title: string; text: string[] }> = {
  hu: {
    title: 'Csatlakozz a csapatunkba Szegeden vagy Budapesten, várjuk a jelentkezésed!',
    text: [
      'A Gammaorg egy magyar tulajdonú kiberbiztonsági vállalat, ahol tapasztalt etikus hackerek, malware analyst, penetration tester és fullstack fejlesztők dolgoznak együtt azon, hogy ügyfeleink biztonságosabb digitális környezetben működhessenek. Csatlakozz security vagy development üzletágunkhoz.',
      'Komplex kiberbiztonsági és fejlesztési projekteken dolgozunk. Hiszünk a szakmai fejlődésben, a tudásmegosztásban és abban, hogy a legjobb eredményeket egy támogató csapat éri el. Olyan szakembereket keresünk, akik szeretnek tanulni, kíváncsiak az új technológiákra, és szívesen dolgoznak valódi szakmai kihívásokon.',
    ],
  },
  en: {
    title: 'Join our team in Szeged or Budapest – we look forward to your application!',
    text: [
      'Gammaorg is a Hungarian-owned cybersecurity company where experienced ethical hackers, malware analysts, penetration testers and full-stack developers work together so that our clients can operate in a safer digital environment. Join our security or development business line.',
      'We work on complex cybersecurity and development projects. We believe in professional growth, knowledge sharing, and that the best results are achieved by a supportive team. We are looking for professionals who love to learn, are curious about new technologies and enjoy working on real professional challenges.',
    ],
  },
};

export const projects: L<string[]> = {
  hu: [
    'Kritikus infrastruktúrák biztonsági vizsgálata',
    'Webalkalmazások penetrációs tesztelése',
    'Biztonsági auditok',
    'AI alapú fejlesztések',
    'Enterprise rendszerek fejlesztése',
    'Zöldmezős fejlesztések',
  ],
  en: [
    'Security assessments of critical infrastructure',
    'Penetration testing of web applications',
    'Security audits',
    'AI-based development',
    'Enterprise system development',
    'Greenfield development',
  ],
};

export const whyUs: L<{ title: string; text: string }[]> = {
  hu: [
    {
      title: 'Valódi szakmai kihívások',
      text: 'Éles ügyfélkörnyezet, komplex infrastruktúrák és folyamatosan változó technológiai kihívások.',
    },
    {
      title: 'Egymástól tanulunk',
      text: 'A tudásmegosztás a mindennapok része, teret biztosítunk az oktatásokra, workshopokra, szakmai konzultációkra.',
    },
    {
      title: 'Fejlődés támogatása',
      text: 'Tanulmányok, képzések, konferenciák és szakmai tanúsítványok megszerzésében is támogatjuk kollégáinkat anyagilag és időben egyaránt, mivel a szakmai kiválóság számunkra fontos! Olyan kollégákkal dolgozhatsz együtt, akik kiemelkedőek a szakmájukban.',
    },
    {
      title: 'Emberközpontú működés',
      text: 'Nyitott kommunikáció, kölcsönös bizalom és támogató csapat tagja lehetsz, ahol a vezetők ajtaja mindig nyitva áll.',
    },
    {
      title: 'Önálló munkavégzés',
      text: 'Lapos szervezeti struktúrában dolgozunk, ahol a bizalomra és az önállóságra építünk. Nálunk teret kapsz a felelősségteljes munkavégzésre, a mikromenedzsment pedig nem része a mindennapoknak.',
    },
    {
      title: 'Hosszú távú álláslehetőség',
      text: 'Több kollégánk a cég alapítása óta nálunk dolgozik, stabil csapattal dolgozunk együtt, és nálunk a leépítéstől nem kell tartanod, mindig csak akkor veszünk fel munkatársat, ha hosszú távon tervezünk vele.',
    },
  ],
  en: [
    {
      title: 'Real professional challenges',
      text: 'Live client environments, complex infrastructures and constantly changing technological challenges.',
    },
    {
      title: 'We learn from each other',
      text: 'Knowledge sharing is part of everyday life – we make room for trainings, workshops and professional consultations.',
    },
    {
      title: 'Support for your growth',
      text: 'We support our colleagues in studies, trainings, conferences and professional certifications, both financially and with time, because professional excellence matters to us! You will work with colleagues who are outstanding in their field.',
    },
    {
      title: 'People-centred culture',
      text: 'Open communication, mutual trust and a supportive team, where the leaders’ doors are always open.',
    },
    {
      title: 'Autonomous work',
      text: 'We work in a flat organisation built on trust and autonomy. You get room to work responsibly, and micromanagement is not part of everyday life.',
    },
    {
      title: 'Long-term employment',
      text: 'Several colleagues have been with us since the company was founded. We work in a stable team, you don’t need to fear layoffs – we only hire when we plan with someone for the long term.',
    },
  ],
};

export const offer: L<{ intro: string; items: { title: string; text: string; list?: string[] }[] }> = {
  hu: {
    intro:
      'Hiszünk abban, hogy a szakmai fejlődés és a munkatársaink megbecsülése hosszú távon építi a közös sikereinket. Ezért olyan juttatási csomagot és munkakörnyezetet biztosítunk, amely támogatja a mindennapi munkádat és a szakmai céljaid elérését. Hosszú távú együttműködésben gondolkodunk, ezért számunkra alap a korrekt és kiszámítható munkáltatói működés. Kollégáink biztonságos, teljesen bejelentett munkaviszonyban dolgoznak, fizetésük pedig mindig pontosan és időben érkezik.',
    items: [
      {
        title: 'Versenyképes jövedelem',
        text: 'Tudásodhoz és tapasztalatodhoz igazodó bérezést kínálunk, fejlődéseddel együtt rendszeres bérfelülvizsgálattal.',
      },
      {
        title: 'Éves bónusz',
        text: 'Teljesítményedet elismerjük, sikeres együttműködésünk részeként 1 havi bérnek megfelelő éves bónuszra számíthatsz.',
      },
      {
        title: 'Cafetéria és egészségügyi támogatás',
        text: 'Mivel fontos számunkra a jólléted:',
        list: [
          'évi 450 000 Ft értékű cafetéria juttatást biztosítunk;',
          'egészségbiztosítással támogatjuk a biztonságodat;',
          'egészségpénztári hozzájárulást biztosítunk.',
        ],
      },
      {
        title: 'Folyamatos szakmai fejlődés',
        text: 'Az IT világa folyamatosan változik, ezért támogatjuk, hogy naprakész tudásra tegyél szert: tanulmányok, képzések, konferenciák és szakmai tanúsítványok megszerzésében is támogatunk anyagilag és időben egyaránt.',
      },
      {
        title: 'Hosszú távra tervezünk veled',
        text: 'Alkalmazotti munkaviszonyt és kiszámítható, stabil szakmai környezetet kínálunk.',
      },
      {
        title: 'Közösség és csapat',
        text: 'A szakmai kihívások mellett fontos számunkra a jó csapatszellem is. Évente több alkalommal szervezünk közös programokat, ahol munka mellett kötetlenebb formában is kapcsolódhatunk egymáshoz.',
      },
    ],
  },
  en: {
    intro:
      'We believe that professional growth and appreciating our colleagues build our shared success in the long run. That is why we provide a benefits package and work environment that support your daily work and your professional goals. We think in long-term cooperation, so fair and predictable employment is a given for us. Our colleagues work in secure, fully registered employment, and their salary always arrives accurately and on time.',
    items: [
      {
        title: 'Competitive pay',
        text: 'We offer pay matched to your knowledge and experience, with regular salary reviews as you grow.',
      },
      {
        title: 'Annual bonus',
        text: 'We recognise your performance: as part of our successful cooperation you can expect an annual bonus equal to one month’s salary.',
      },
      {
        title: 'Cafeteria and health benefits',
        text: 'Because your wellbeing matters to us:',
        list: [
          'HUF 450,000 cafeteria allowance per year;',
          'health insurance for your peace of mind;',
          'contribution to a health fund.',
        ],
      },
      {
        title: 'Continuous professional development',
        text: 'The IT world keeps changing, so we help you keep your knowledge up to date: we support studies, trainings, conferences and professional certifications, both financially and with time.',
      },
      {
        title: 'We plan with you long term',
        text: 'We offer permanent employment and a predictable, stable professional environment.',
      },
      {
        title: 'Community and team',
        text: 'Besides professional challenges, good team spirit matters to us too. Several times a year we organise joint programmes where we can connect in a more relaxed way.',
      },
    ],
  },
};

export type Testimonial = { name: string; role?: L<string>; text: L<string> };

// TODO (TODO.md): profile photos for the testimonials; roles of Bálint and Ádám.
export const testimonials: Testimonial[] = [
  {
    name: 'Tamás',
    role: { hu: 'Full Stack Developer', en: 'Full Stack Developer' },
    text: {
      hu: 'Amit egy kis céges környezet megadhat, azt a cég meg is adja, abszolút nincs multi érzése az embernek. Itt van értelme az elvégzett munkának, nem a fiókba fejlesztünk.',
      en: 'Whatever a small-company environment can offer, this company delivers – you don’t get the corporate feeling at all. The work here has meaning; we don’t develop for the drawer.',
    },
  },
  {
    name: 'Gergő',
    role: { hu: 'Back End Developer', en: 'Back End Developer' },
    text: {
      hu: 'Családias a hangulat az irodában, mindenki befogadó, segítőkész.',
      en: 'The office has a family-like atmosphere; everyone is welcoming and helpful.',
    },
  },
  {
    name: 'Petra',
    role: { hu: 'HR Assistant and Office Manager', en: 'HR Assistant and Office Manager' },
    text: {
      hu: 'Jó itt dolgozni, mert a cég érdekes és változatos dolgokkal foglalkozik, ugyanakkor nemcsak a szakmai szempontokra helyez nagy hangsúlyt, hanem a személyes kapcsolatokra is. Jó hangulatban telnek a hétköznapok, a kollégák nyitottak és segítőkészek egymással. Az emberre nem csupán alkalmazottként tekintenek, hanem személyesen is odafigyelnek rá, ami szerintem nagyon sokat számít a mindennapokban.',
      en: 'It’s good to work here because the company works on interesting and varied things, and it puts great emphasis not only on professional aspects but on personal relationships too. Weekdays pass in a good mood; colleagues are open and helpful with each other. People are not seen merely as employees – they get personal attention, which I think makes a big difference day to day.',
    },
  },
  {
    name: 'Csaba',
    role: { hu: 'Full Stack Developer', en: 'Full Stack Developer' },
    text: {
      hu: 'Gyorsan megtaláltuk a közös hangot a kollégákkal. Ebben segített, hogy szakmailag kitűnő és nagyon befogadó, támogató a csapat. Számomra a legfontosabb az volt, hogy a cég ahol dolgozok támogassa az én szakmai fejlődésemet. Ez abszolút meg is valósult, hiszen minden szempontból támogatnak, legyen szó továbbképzésről, vagy egy új technológia teszteléséről egy projektben.',
      en: 'I quickly found common ground with my colleagues. It helped that the team is professionally excellent and very welcoming and supportive. The most important thing for me was that the company I work for supports my professional growth. That has absolutely happened – they support me in every way, whether it’s further training or trying out a new technology in a project.',
    },
  },
  {
    name: 'Diána',
    role: { hu: 'HR Manager', en: 'HR Manager' },
    text: {
      hu: 'Jó érzés egy olyan közösséghez tartozni, ahol a kollégák szakmailag magas színvonalat képviselnek, ugyanakkor a jó humor és a közvetlen, emberi kapcsolatok is természetes részei a mindennapoknak. Nálunk egy szakmailag erős, összetartó és vidám csapat tagja lehetsz egy olyan munkahelyen, ahol a teljesítmény mellett a munka és a magánélet egyensúlya is fontos.',
      en: 'It feels good to belong to a community where colleagues work at a high professional level, while good humour and direct, human relationships are a natural part of everyday life. Here you can be part of a professionally strong, close-knit and cheerful team at a workplace where work–life balance matters alongside performance.',
    },
  },
  {
    name: 'Josh',
    role: { hu: 'Penetration Tester', en: 'Penetration Tester' },
    text: {
      hu: 'Jól képzett munkatársak, a munkára való igényességgel dolgoznak, jó hangulatban, és jók a projektek is, érdekes dolgokat csinálunk.',
      en: 'Well-trained colleagues who take pride in their work, a good atmosphere, and good projects too – we do interesting things.',
    },
  },
  {
    name: 'Bálint',
    text: {
      hu: 'Azért szeretek itt dolgozni, mert mindig új kihívásokkal találjuk szembe magunkat. A csapat összetartó és szakmailag a tudásunk egy nagyon széles spektrumot lefed. Lehet tanulni a másiktól. Vannak kutatási napjaink is. A főnökeink jófejek és mindent megtesznek azért, hogy minél jobb munkakörülményeket biztosítsanak. A teljesen rendhagyó csapatépítőinkről nem is beszélve.',
      en: 'I like working here because we always face new challenges. The team is close-knit and our knowledge covers a very broad spectrum. You can learn from each other. We even have research days. Our bosses are great and do everything to provide the best possible working conditions – not to mention our completely unconventional team-building events.',
    },
  },
  {
    name: 'Ádám',
    text: {
      hu: 'Kihívást jelentő projekteken dolgozhatok, és szabad kezet kapok a technológiák kiválasztásában, valamint a tanulásra a cég külön időt és erőforrást biztosít. Az irodában fiatalos, jó hangulatú társaság vár, akiktől sokat tanulhatok szakmailag.',
      en: 'I get to work on challenging projects and have a free hand in choosing technologies, and the company provides dedicated time and resources for learning. A young, cheerful crowd awaits in the office, from whom I can learn a lot professionally.',
    },
  },
  {
    name: 'András',
    role: { hu: 'Full Stack Developer', en: 'Full Stack Developer' },
    text: {
      hu: 'Szakmai döntésekben közösen tudunk dönteni. Változatos modern stack-eken dolgozunk. Jó a kávé. :)',
      en: 'We make professional decisions together. We work on a variety of modern stacks. The coffee is good. :)',
    },
  },
];

export const process: L<{ title: string; text: string[] }[]> = {
  hu: [
    {
      title: 'Jelentkezés és önéletrajz áttekintése',
      text: [
        'Átnézzük a jelentkezésedet, szakmai tapasztalataidat és azt, hogyan illeszkedhetsz az adott pozícióhoz. Amennyiben látjuk a lehetőséget a közös együttműködésre, felvesszük veled a kapcsolatot a következő lépések egyeztetése érdekében.',
        'Ha jelenleg nincs számodra megfelelő nyitott pozíciónk, akkor sem szeretnénk elveszíteni a kapcsolatot, a GDPR hozzájárulásod esetén a jövőben elsőként keresünk, amikor tapasztalataidhoz illeszkedő lehetőség nyílik nálunk.',
      ],
    },
    {
      title: 'HR interjú',
      text: [
        'Egy rövid telefonos beszélgetés során megismerjük egymást, átbeszéljük a pozíció részleteit, a motivációidat, valamint a munkavégzéssel kapcsolatos alapvető kérdéseket. Ez egy kötetlen beszélgetés, ahol te is felteheted a kérdéseidet, és jobban megismerheted a Gammaorg működését.',
      ],
    },
    {
      title: 'Szakmai interjú',
      text: [
        'Online vagy személyes találkozó keretében szakmai feladat vár rád, valamint beszélgetünk a szakmai tapasztalataidról, a korábbi projektjeidről, a gondolkodásmódodról és a szakmai megközelítésedről. Ezen a ponton lehetőséged van arra is, hogy feltehesd a pozícióval vagy szakmai kihívásokkal kapcsolatos kérdéseidet.',
      ],
    },
    {
      title: 'Találkozás a leendő kollégákkal és vezetőddel',
      text: [
        'A folyamat utolsó lépéseként megismerheted leendő csapattársaidat és vezetődet. Beszélgetünk a közös munkáról, a csapat működéséről és arról, hogyan tudnál sikeresen bekapcsolódni a mindennapi munkába. Nem csak a szakmai tudást keressük, hanem azt is, hogy kölcsönösen megtaláljuk-e az összhangot.',
        'Számunkra fontos, hogy a kiválasztás kétoldalú folyamat legyen: ne csak mi találjuk meg a megfelelő szakembert, hanem te is biztos lehess abban, hogy a Gammaorg a megfelelő hely számodra.',
      ],
    },
  ],
  en: [
    {
      title: 'Application and CV review',
      text: [
        'We review your application, your professional experience and how you could fit the position. If we see an opportunity to work together, we contact you to arrange the next steps.',
        'If we don’t currently have a suitable open position for you, we still don’t want to lose touch – with your GDPR consent, we will contact you first when an opportunity matching your experience opens up.',
      ],
    },
    {
      title: 'HR interview',
      text: [
        'In a short phone call we get to know each other and discuss the details of the position, your motivation and basic questions about the work. It’s a relaxed conversation where you can ask your questions too and learn more about how Gammaorg works.',
      ],
    },
    {
      title: 'Professional interview',
      text: [
        'In an online or in-person meeting, a professional task awaits you, and we talk about your experience, your previous projects, your way of thinking and your professional approach. This is also your chance to ask questions about the position or the professional challenges.',
      ],
    },
    {
      title: 'Meeting your future colleagues and manager',
      text: [
        'As the last step you meet your future teammates and manager. We talk about working together, how the team operates and how you could successfully join the daily work. We are not only looking for professional knowledge, but also whether we are a mutual fit.',
        'It matters to us that selection is a two-way process: not only should we find the right professional, you should also be sure that Gammaorg is the right place for you.',
      ],
    },
  ],
};

export const cvBlock: L<{ title: string; subtitle: string; text: string[] }> = {
  hu: {
    title: 'Nem találtad meg a neked való állást? Küldd el önéletrajzodat!',
    subtitle: 'Mindig örülünk tehetséges IT szakemberek jelentkezésének.',
    text: [
      'Ha jelenleg nincs számodra megfelelő nyitott pozíciónk, akkor is várjuk a CV beküldést, nem szeretnénk elveszíteni a kapcsolatot, így a GDPR hozzájárulásod esetén a jövőben elsőként keresünk, amikor tapasztalataidhoz illeszkedő lehetőség nyílik számodra.',
      'Nálunk nem csak egy állásod lesz. Egy olyan szakmai közösség része leszel, ahol komplex feladatokon, problémákon dolgozol, fejlődhetsz, és számít a tudásod.',
    ],
  },
  en: {
    title: 'Didn’t find the right job? Send us your CV!',
    subtitle: 'We are always happy to hear from talented IT professionals.',
    text: [
      'Even if we don’t currently have a suitable open position for you, send us your CV – we don’t want to lose touch. With your GDPR consent, we will contact you first when an opportunity matching your experience opens up.',
      'With us, you won’t just have a job. You’ll be part of a professional community where you work on complex tasks and problems, grow, and where your knowledge matters.',
    ],
  },
};
