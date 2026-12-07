import type { Lang } from '../i18n/routes';

export type Job = {
  id: string;
  slug: string;
  title: string;
  summary: string[]; // shown on the card
  intro: string[];
  about: string[];
  sections: { title: string; items: string[]; groups?: { title: string; items: string[] }[] }[];
  location: string;
  datePosted: string;
};

const jobsHu: Job[] = [
  {
    id: 'ai-engineer',
    slug: 'ai-engineer',
    title: 'AI Engineer',
    summary: [
      '2+ év releváns szakmai tapasztalat AI területen (AI Engineering, Machine Learning, Python szoftverfejlesztési területen)',
      'Referenciák felmutatása',
      'Magabiztos Python- és gyakorlati SQL-ismeret, valamint gyakorlat moduláris és áttekinthető kód készítésében',
    ],
    intro: [
      'Csatlakozz a csapatunkhoz AI engineer munkakörbe, amennyiben érdekel az IT security területe, és ötvöznéd az AI tapasztalatoddal.',
      'Várjuk a jelentkezésed, amennyiben 2+ év AI tapasztalatod van, referenciát tudsz felmutatni, Python vagy más programozási nyelvben magabiztos vagy, valamint önállóan dolgozol, megfelelő AI tudással, vízióval és stratégiával rendelkezel.',
      'Feladatod az IT security munkáinkhoz, penetrációs tesztekhez AI támogatói rendszer készítése, hogy a rendszer alapvizsgálatokat tudjon végezni, és a vizsgálatokból komplett jelentéseket készítsen, on-prem. Saját minták feltanítása, az általunk használt adatbázisokból. Valamint OT rendszerekhez szeretnénk SOC-ot, ami ellenőrzi a SCADA rendszereket és a forgalmakban levő anomáliákat. Ilyen és ezekhez hasonló projektekre számíthatsz, ha csatlakozol.',
    ],
    about: [
      'A Gammaorg Zrt. 2019-ben alakult, a fő profilunk pedig az IT biztonság területe.',
      'Munkatársaink informatikai fejlesztésben, tanácsadásban, és az etikus hackelés módszereiben jártas tapasztalt szakemberek. Vállalatunk számára a kollégák szakmai fejlesztése kulcsfontosságú, így folyamatosan bővülő végzettségekkel és képesítésekkel rendelkezik a csapatunk, támogatjuk anyagilag és időben is a szakmai fejlődést.',
      'Szeged és Budapest belvárosában rendelkezünk egy-egy irodával, így a két lokáció közül bármelyikbe be tudsz járni.',
      'Bővülés miatt keressük az új kollégánkat, kezdés megbeszélés tárgya. A kiválasztási folyamat online és személyes interjúból áll.',
    ],
    sections: [
      {
        title: 'Feladatok',
        items: [],
        groups: [
          {
            title: 'AI alapú penetration testing támogató rendszer',
            items: [
              'Pentest folyamatok részleges automatizálása',
              'Sérülékenységvizsgálati eredmények AI-alapú feldolgozása',
              'Saját tudásbázis és RAG-rendszer kialakítása',
              'Pentest jelentések automatikus generálása',
              'Eredmények strukturálása, validálása és priorizálása',
              'On-premise LLM-alapú rendszer fejlesztése',
            ],
          },
          {
            title: 'AI alapú OT/ICS monitoring és SOC',
            items: [
              'SCADA és egyéb OT/ICS rendszerek hálózati forgalmának elemzése',
              'Anomáliadetektálás',
              'Gyanús kommunikációs minták felismerése',
              'Gépi tanuláson alapuló viselkedéselemzés',
              'Riasztások és események intelligens osztályozása',
              'SOC-folyamatok AI-alapú támogatása',
            ],
          },
        ],
      },
      {
        title: 'Elvárások',
        items: [
          '2+ év releváns szakmai tapasztalat AI területen (AI Engineering, Machine Learning, Python szoftverfejlesztési területen)',
          'Referenciák felmutatása',
          'Magabiztos Python- és gyakorlati SQL-ismeret, valamint gyakorlat moduláris és áttekinthető kód készítésében',
          'Gyakorlati tapasztalat LLM-alapú alkalmazások fejlesztésében',
          'RAG-architektúrák, embeddingek és vektoradatbázisok ismerete',
          'API-fejlesztési tapasztalat',
          'Docker és konténerizált alkalmazások ismerete',
          'AI-modellek integrálásában, tesztelésében és teljesítményoptimalizálásában szerzett tapasztalat',
          'Adatfeldolgozási és automatizálási feladatokban való jártasság',
          'Felsőfokú végzettség',
          'Középfokú angol nyelvtudás',
        ],
      },
      {
        title: 'Előnyt jelent',
        items: ['Kiberbiztonsági, információbiztonsági területen szerzett tapasztalat'],
      },
      {
        title: 'Amit kínálunk',
        items: [
          'Cafetéria (450.000 Ft/év)',
          '1 havi fizetésnek megfelelő bónusz',
          'Magán egészségbiztosítás',
          'Egészségpénztári hozzájárulás',
          'Szakmai vizsgák, képzések támogatása anyagilag és időben egyaránt',
          'Alkalmazotti munkaviszony, hosszú távú munkavégzés',
          'Tudásodnak megfelelő versenyképes bérezés',
          'Csapatépítő programok évi több alkalommal',
        ],
      },
    ],
    location: 'Budapest vagy Szeged',
    datePosted: '2026-12-01',
  },
];

const jobsEn: Job[] = [
  {
    id: 'ai-engineer',
    slug: 'ai-engineer',
    title: 'AI Engineer',
    summary: [
      '2+ years of relevant experience in AI (AI engineering, machine learning, Python software development)',
      'References you can show',
      'Confident Python and practical SQL skills, with experience writing modular, readable code',
    ],
    intro: [
      'Join our team as an AI Engineer if you are interested in IT security and would like to combine it with your AI experience.',
      'We look forward to your application if you have 2+ years of AI experience, can show references, are confident in Python or another programming language, work independently, and have solid AI knowledge, vision and strategy.',
      'Your task will be to build an AI support system for our IT security work and penetration tests – one that can perform baseline assessments and produce complete reports from them, on-prem – and to train our own models on the databases we use. We would also like a SOC for OT systems that monitors SCADA systems and anomalies in traffic. These and similar projects await you if you join.',
    ],
    about: [
      'Gammaorg Zrt. was founded in 2019, and our core focus is IT security.',
      'Our colleagues are experienced professionals in IT development, consulting and ethical hacking methods. Our colleagues’ professional development is key to us, so our team holds a continuously growing set of degrees and qualifications, and we support professional growth both financially and with time.',
      'We have an office in the city centre of both Szeged and Budapest, so you can work from either location.',
      'We are hiring due to growth; the start date is negotiable. The selection process consists of an online and an in-person interview.',
    ],
    sections: [
      {
        title: 'Responsibilities',
        items: [],
        groups: [
          {
            title: 'AI-based penetration testing support system',
            items: [
              'Partial automation of pentest processes',
              'AI-based processing of vulnerability assessment results',
              'Building our own knowledge base and RAG system',
              'Automatic generation of pentest reports',
              'Structuring, validating and prioritising results',
              'Developing an on-premise LLM-based system',
            ],
          },
          {
            title: 'AI-based OT/ICS monitoring and SOC',
            items: [
              'Analysing network traffic of SCADA and other OT/ICS systems',
              'Anomaly detection',
              'Recognising suspicious communication patterns',
              'Machine-learning-based behaviour analysis',
              'Intelligent classification of alerts and events',
              'AI-based support of SOC processes',
            ],
          },
        ],
      },
      {
        title: 'Requirements',
        items: [
          '2+ years of relevant experience in AI (AI engineering, machine learning, Python software development)',
          'References you can show',
          'Confident Python and practical SQL skills, with experience writing modular, readable code',
          'Hands-on experience building LLM-based applications',
          'Knowledge of RAG architectures, embeddings and vector databases',
          'API development experience',
          'Knowledge of Docker and containerised applications',
          'Experience integrating, testing and optimising the performance of AI models',
          'Experience with data processing and automation tasks',
          'University degree',
          'Intermediate English',
        ],
      },
      {
        title: 'Nice to have',
        items: ['Experience in cybersecurity or information security'],
      },
      {
        title: 'What we offer',
        items: [
          'Cafeteria allowance (HUF 450,000/year)',
          'Bonus equal to one month’s salary',
          'Private health insurance',
          'Health fund contribution',
          'Support for professional exams and trainings, financially and with time',
          'Permanent employment, long-term work',
          'Competitive pay matched to your knowledge',
          'Team-building programmes several times a year',
        ],
      },
    ],
    location: 'Budapest or Szeged',
    datePosted: '2026-12-01',
  },
];

export const getJobs = (lang: Lang) => (lang === 'hu' ? jobsHu : jobsEn);
