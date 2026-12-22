# Hiányzó / pontosítandó tartalmak – Missing or unclear content

Az oldal ezek nélkül is működik; a helyükön ideiglenes tartalom vagy „Hamarosan” állapot látható.

## Képek és logók
- [x] ~~**Vezetők fotói**~~ (megérkeztek, 2026. december)
- [ ] (régi) **Vezetők fotói**: Bartalus Károly, Csatai Bálint, Dr. Németh Zoltán, Zöld András, Szárics Diána, Sales Manager. Most monogram látszik.
  → Fájl: `src/assets/team/<nev>.jpg` (négyzetes, min. 400×400), majd a `photo` mező a `src/data/about.ts`-ben.
- [ ] **HR csapat fotói**: Szárics Diána, Gottschling Petra (`hrTeam`, `src/data/about.ts`).
- [ ] **Kollégák profilképei a véleményekhez**: Tamás, Gergő, Petra, Csaba, Diána, Josh, Bálint, Ádám, András (`src/data/careers.ts`).
- [ ] **Tanúsítvány logók**: OSEE, OSCE³, OSCP, OSWP, OSWE megérkezett (2026. december). A szövegek „OSCE”-t írnak, a kapott logó OSCE³ – ellenőrizni. CEH, CISM és ISTQB logó most nem jelenik meg (fájlok: `src/assets/certs/`). Hiányzik: **HTB Dante, ARTE, CISA**.
  → PNG/SVG a `src/assets/certs/` mappába (legalább 400 px széles), és bejegyzés a `certBadges` listába (`src/data/about.ts`). A főoldalon csak a meglévő 6 logó látszik; az ARTE és a HTB Dante jelenleg sehol nincs megemlítve.
- [ ] **Céglogó**: a triangle jel és a GAMMAORG felirat a régi gammaorg.hu oldalról származik (`src/assets/brand/`). Ha van hivatalos vektoros logó (Gammaorg_logo_fooldal.pdf), érdemes lecserélni.
- [ ] **Partnerlogók**: a specifikáció szerint fehér, csak körvonalas (outline) logók kellenének. Most **fehér, kitöltött (sziluett)** verzió látszik, mert a vonalas átalakítás torzítaná pl. a Cisco és KPMG logót, és a moodboard is így mutatja. Kérjük, erősítsétek meg, hogy ez így jó-e.

## Szövegek
- [ ] **Research, Software, Recruitment** üzletágak tartalma: üres volt a dokumentumban, most „Hamarosan” oldal látszik. Az ajánlatkérő listába is be kell még írni ezek szolgáltatásait (`businessLines`, `src/data/services.ts`).
- [ ] **Vezetők pozíciója**: Csatai Bálint, Dr. Németh Zoltán, Zöld András (most „Pozíció hamarosan”).
- [ ] **Sales Manager** neve, e-mail címe és LinkedIn profilja. (A moodboardon egy név szerepel, de nem egyértelműen olvasható.) Addig az e-mail ikon az info@ címre mutat.
- [ ] **Bálint és Ádám** pozíciója a véleményeknél.
- [ ] **Impresszum**: székhely, cégjegyzékszám, adószám, tárhelyszolgáltató (`src/views/LegalView.astro`).
- [ ] **Adatvédelmi tájékoztató**: a régi oldal PDF-jét linkeljük (`public/docs/adatvedelmi-tajekoztato.pdf`). Ellenőrizni kell, hogy aktuális-e, és lefedi-e a CV-k tárolását.
- [ ] **Lábléc rövid bemutatkozás**: a Rólunk szövegből állítottuk össze, jóváhagyás kell.
- [ ] **Esettanulmányok** (3 db, Software oldal és blog): a magyar szöveg a kapott Word fájlokból származik, az angol fordítás, a rövid kártyaszövegek és a dátum (2026-12-22) tőlünk. Kérjük, nézzétek át.
- [ ] **Blogcikk**: a cikk címe és dátuma (2026-11-20) tőlünk származik, a magyar szöveg pedig fordítás. Kérjük, nézzétek át.
- [ ] **Angol fordítások**: minden angol szöveg a magyarból készült. Anyanyelvi vagy szakmai átnézés javasolt.
- [ ] **Megszólítás**: a specifikáció tegező hangnemet kér, ezért néhány szolgáltatásleírásban a „Növelje”, „Ön … kap” stb. tegező alakra változott.

## Új specifikáció (2026. december) – nyitott pontok
- [ ] **Research** oldal tartalma (a specifikáció szerint Bálint és Károly segítségével készül) – most „Hamarosan” oldal.
- [ ] **GYIK a Research, Software és Recruitment menükhöz** – a specifikáció minden almenü végére GYIK-et kér, de ezekhez nincs tartalom; most csak a Rólunk és az IT Security alatt van GYIK oldal.
- [ ] **Partnercégek nyitott pozíciói** (Recruitment oldal) – nincs megadva, most üres állapot + CV beküldés gomb jelenik meg (`src/data/recruitment.ts` → `recruitmentJobs`).
- [ ] **Vezetők területe** – kérjük, erősítsétek meg: Bartalus Károly → IT Security, Zöld András → Software, Cseke Anna → Ajánlatkérés (a specifikáció nem nevezi meg). A többi a specifikáció szerint: Csatai Bálint → Research, Dr. Németh Zoltán → Penetration Test, Szárics Diána → Recruitment.
- [ ] **Angol fordítás** az új tartalmakhoz (IT audit felkészítés, Oktatás, Software, Recruitment, Penetration test, Képesítéseink, Partnereink, blog bevezető) – anyanyelvi átnézés javasolt.
- [ ] **Megszólítás**: az új ügyfélszövegek (IT audit, Oktatás, Recruitment) magázó formában érkeztek („Készüljön fel”, „Fejlessze”), a korábbi szövegek tegezők – változatlanul hagytuk, kérjük döntsetek az egységesítésről.
- [x] Az első verzió URL-jei (`/szolgaltatasok/...`, `/en/services/...`) átirányítanak az új oldalakra.

## Design-döntések, amelyek eltérnek a specifikációtól
- [x] **Igazítás**: a specifikáció középre igazított címeket és sorkizárt szöveget kért; a megrendelő kérésére a weboldal **balra igazított, szerkesztőségi elrendezést** kapott (a kollégák véleményei sorkizártak maradtak).
- [x] **Vizuális történetmesélés (a moodboardtól eltérően, megrendelői kérésre)**: a főoldal egy vizsgálat útját meséli el 5 lépésben (Megkeresés → Felmérés → Vizsgálat → Jelentés → Utóellenőrzés), rögzített illusztrációval. A jelentés-kártyán szereplő sérülékenységek **illusztratív példák** („Példa” címkével), nem valós ügyfélleletek.
- [x] **Eltérések a specifikációtól**: nincs céglogó a főoldali nyitóképen (helyette nagy főcím és irodai fotó); az IT Security aloldalon a 15 szolgáltatás gombrács helyett számozott listaként, előnézettel jelenik meg; a vezetők elrendezése: tulajdonos balra kiemelve, a többiek listában; az ügyféllogók rács helyett lassan futó sávban (megállítható).
- [ ] **Szerethető Munkahelyek oklevél**: a főoldal „Nálunk” blokkja a fotón látható oklevélre hivatkozik – kérjük, erősítsétek meg, hogy megemlíthető.
- [x] **Világos téma**: meleg törtfehér alap (#F5F3EE), navy szöveg, narancs kiemelés; navy sávok csak az ügyfél-logóknál, a nyitott pozícióknál és a láblécben.

## Adatok, amelyek ellentmondanak egymásnak
- [ ] **Telefonszám**: a dokumentum mindenhol **+36 70 638 0467**-et ad meg, kivéve az 5. pontot, ahol **+36 70 638 1395** szerepel. Az oldalon a 0467 szerepel (`src/data/contact.ts`).
- [ ] **Kapcsolat oldal H1**: a dokumentumban „Blog” szerepel, ez valószínűleg elírás. Az oldalon „Kapcsolat” van.

## Beállítások
- [ ] **Ajánlatkérések fogadó e-mail címe** (a dokumentumban: „[IDE KERÜL]”). Most `QUOTE_TO=info@gammaorg.hu` (`.env`).
- [ ] **SMTP fiók** az éles küldéshez (`.env`: `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS`, `MAIL_FROM`). A feladó domainhez kell SPF/DKIM beállítás.
- [ ] **Google Maps linkek**: most a cím alapján generált térkép és útvonaltervező link van. Ha van saját Google Business link, cseréljük (`src/data/contact.ts`).
