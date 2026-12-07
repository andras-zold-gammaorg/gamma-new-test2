---
title: 'Az Axios npm-incidens: amikor maga a függőségfrissítés a támadás'
description: 'Az Axios npm-incidens megmutatta, milyen könnyen bejuthat egy támadó a fejlesztői környezetekbe – akár egy egyszerű függőségfrissítésen keresztül is. Röviden összefoglaljuk, mi történt, mi volt a valódi kockázat, és mit érdemes másképp csinálni, ha nem akarunk vakon megbízni a saját kódbázisunkban.'
date: 2026-11-20
lang: hu
slug: axios-npm-incidens
translationKey: axios-npm-incident
tags: ['supply chain', 'npm', 'JavaScript']
---

Eljön az a pont, amikor már nem az a kérdés, hogy a saját kódunk biztonságos-e, hanem az, hogy mennyire bízhatunk meg abban, amit mások írtak. Az Axios körüli friss npm-incidens pontosan erről szól, és elég kellemetlen emlékeztető arra, mennyire sérülékeny a modern fejlesztés a háttérben.

Az Axios a JavaScript-világ egyik leggyakrabban használt HTTP-kliense. Rengeteg projekt alapköve, és gyakran közvetett függőségként kerül be az alkalmazásokba. Éppen ezért volt különösen veszélyes, amikor kompromittált verziók kerültek fel az npm-re.

A támadók egy legitim maintainer fiókjához szereztek hozzáférést, majd olyan verziókat publikáltak, amelyek első ránézésre teljesen ártalmatlannak tűntek. A trükk a háttérben rejlett: telepítés közben egy rejtett komponens futott le, amely egy távoli hozzáférést biztosító trójait (Remote Access Trojan, RAT) juttatott a rendszerre.

Nem valami egzotikus exploitról volt szó, csupán egy `npm install`-ról. Ennyi elég volt.

## Mi történt a fertőzés után?

A kártékony kód célja nem az azonnali rombolás volt, hanem a hozzáférés megszerzése. A telepített komponens egy külső szerverrel vette fel a kapcsolatot, és távoli irányítást biztosított a támadóknak.

Ez különösen a fejlesztői és CI/CD környezetekben problémás. Egy ilyen hozzáférésen keresztül könnyen kiszivároghatnak:

- API-kulcsok
- hozzáférési tokenek
- belső konfigurációk
- akár teljes build pipeline-ok

Ráadásul mindez gyakran észrevétlen marad. Az alkalmazás nem omlik össze, nem dob hibát, egyszerűen „csak működik”.

## Miért volt ennyire veszélyes?

Az egyik legnagyobb probléma, hogy itt nem egy gyanús, frissen létrehozott csomagról van szó. Az Axios megbízható, széles körben használt könyvtár. A legtöbb védekezési mechanizmus (például a gyanús csomagnevek szűrése) ilyen helyzetben nem segít.

A másik gond az automatizálás. A modern fejlesztésben a függőségfrissítések gyakran teljesen automatikusak. Egy CI pipeline gondolkodás nélkül behúzza az új verziót – és vele együtt a támadást is.

Végül ott van a hatókör: egyetlen kompromittált csomag több ezer projektben indíthat láncreakciót.

## Mit tehetsz?

Teljes védelem nincs, de a kockázat jelentősen csökkenthető. Az egyik legegyszerűbb lépés, hogy ne frissíts vakon. Érdemes egy frissen kiadott verziót néhány napig pihentetni, mielőtt élesbe kerül. Sok támadás éppen a publikálás utáni rövid időablakot használja ki.

Érdemes azt is korlátozni, mi futhat le telepítés közben. Az npm scriptek gyakran teljes hozzáféréssel futnak, ami ideális belépési ponttá teszi őket egy támadó számára. CI környezetben például az `--ignore-scripts` kapcsoló meglepően sok problémát megelőzhet.

A láthatóság szintén kulcskérdés. Ha nincs rálátásunk arra, mit csinál egy függőség telepítés vagy futás közben, akkor lényegében vakon repülünk. Itt jönnek képbe a modern SCA- és runtime monitoring eszközök.

Végül a hozzáférések védelme. Ez az egész incidens egy kompromittált maintainer fiókkal kezdődött. Többfaktoros hitelesítés, megfelelő tokenkezelés és a jogosultságok minimalizálása nélkül ez bármikor újra megtörténhet.

## A tanulság

Az Axios-eset jól mutatja, hogy a támadók egyre inkább a szoftveres ellátási láncot célozzák. Nem akarnak betörni az alkalmazásodba – inkább „besétálnak” egy megbízható csatornán keresztül. Ma már nem elég a saját kódunkat védeni. A függőségek ugyanúgy a támadási felület részei. Ha pedig nem figyelünk rájuk, valaki más fogja kihasználni ezt helyettünk.
