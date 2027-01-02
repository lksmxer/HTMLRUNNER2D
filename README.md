<div align="center">

# Szakma Sztár Gyakorló

Ingyenes, teljesen offline működő adaptív vizsgafelkészítő két Szakma Sztár (OSZTV) írásbeli vizsgához (**Infokommunikációs hálózatépítő és -üzemeltető** és **Informatikai rendszer- és alkalmazás-üzemeltető technikus**), összesen **1704 kérdéssel** és részletes magyar magyarázatokkal.

[![Latest Release](https://img.shields.io/github/v/release/lksmxer/szakmasztar-gyakorlo?style=flat-square&color=346334&labelColor=11140f)](https://github.com/lksmxer/szakmasztar-gyakorlo/releases/latest)
[![Deploy Pages](https://github.com/lksmxer/szakmasztar-gyakorlo/actions/workflows/static.yml/badge.svg)](https://github.com/lksmxer/szakmasztar-gyakorlo/actions/workflows/static.yml)
[![Android APK](https://github.com/lksmxer/szakmasztar-gyakorlo/actions/workflows/android-build.yml/badge.svg)](https://github.com/lksmxer/szakmasztar-gyakorlo/actions/workflows/android-build.yml)
[![License: MITNC-1.1](https://img.shields.io/badge/License-MITNC--1.1-red.svg)](./LICENSE)
[![Platforms](https://img.shields.io/badge/platforms-Web_%7C_PWA_%7C_Android-255025?style=flat-square&labelColor=11140f)](https://lksmxer.github.io/szakmasztar-gyakorlo/)

[Élő webalkalmazás](https://lksmxer.github.io/szakmasztar-gyakorlo/) · [Android APK](https://github.com/lksmxer/szakmasztar-gyakorlo/releases/latest) · [Obtainium](https://apps.obtainium.imranr.dev/redirect.html?r=obtainium%3A%2F%2Fadd%2Fhttps%3A%2F%2Fgithub.com%2Flksmxer%2Fszakmasztar-gyakorlo) · [Telepítés](#telepites-es-offline-hasznalat) · [Design](./DESIGN.md) · [Licenc](./LICENSE)

<picture>
  <source media="(prefers-color-scheme: light)" srcset="./docs/screenshots/practice-light.png" />
  <source media="(prefers-color-scheme: dark)" srcset="./docs/screenshots/practice-dark.png" />
  <img src="./docs/screenshots/practice-light.png" alt="Szakma Sztár Gyakorló Material 3 felület a Gyakorlás nézetben" width="100%" />
</picture>

</div>

## Miért ez a gyakorló?

A legtöbb vizsgafelkészítő oldal reklámokkal teli, belépést kér vagy internet nélkül megáll. Ez az alkalmazás kizárólag a saját eszközödön (`localStorage`) tárolja a haladást, betöltés után 100% offline fut böngészőben, PWA-ként és Android APK-ként is, és minden egyes kérdéshez azonnali magyar magyarázatot ad.

## Fő funkciók

- **Vizsgasor választó:** egyetlen érintéssel válthatsz az **Infokomm. hálózatépítő** (730 kérdés) és az **Informatikai rendszerüzemeltető** (974 kérdés) vizsgasor között. A haladás és az időzítések mindkét vizsgasorban közösen, egyedileg azonosítva maradnak meg (`localStorage`).
- **Gyakorlás:** három tanulási mód (**Vegyes**, **Gyenge pontok**, **Friss (2025+)**), magabiztossággal súlyozott időzített ismétlés (**Ellenőrzés**, **Csak tippelek**, **Nem tudom**), és zavaró elemektől mentes **Fókusz mód** (`F` / `Esc`).
  - Hibánál vagy a **Nem tudom** gombnál a magyarázat azonnal látszik; helyes válasznál a **Miért ez a helyes válasz?** sorra kattintva nyitható ki.
  - A **Gyenge pontok** sorból egy korábban elrontott kérdés kikerül, amint legalább kétszer magabiztosan eltalálod.
- **Témakörök:** gyors keresés az aktív kérdésbankban (például `OSPF`, `VLAN`, `Kirchhoff`, `Active Directory`, `Linux`), forrásszűrők (**Összes**, **Vizsgák (2016-2026)**, **2025-2026 + Várható**, **Várható (2027+)**) és egygombos témakörindítás szűrőszivárgás nélkül.
- **Haladás:** elsajátított kérdések, esedékes ismétlések, napi válaszok és pontosság (frissítés után is megmarad), témakörönkénti bontás, **Gyenge pontok nyomtatása** (PDF vagy önálló HTML lap magyar magyarázatokkal), valamint **Napi cél** (`10`-`100` kérdés, alapból `20`) opcionális **vizsgadátum szerinti tempószámítóval**, sorozatszámláló okozta nyomás nélkül.
- **Beállítások:** világos (meleg papírhatású `Zsálya zöld` alapértelmezett), sötét vagy rendszerkövető mód, négy Material You színtéma (`Zsálya zöld`, `Pixel kék`, `Lila`, `Terrakotta`), kikapcsolható **20-20-20 szempihenő emlékeztető**, **Billentyűparancsok** kapcsoló (WCAG 2.1.4), opcionális **rezgés visszajelzés** (mobil és APK, plusz balra húzás a következő kérdéshez), **napi helyi emlékeztető** (Android APK), szerver nélküli **átviteli kód** (`SZ1.` tömörített másolható kód), valamint JSON export/import/törlés.

## Képernyőképek

| Világos mód (`Zsálya zöld`, alapértelmezett) | Sötét mód (esti gyakorláshoz) |
| --- | --- |
| ![Gyakorlás nézet világos Zsálya zöld témában](./docs/screenshots/practice-light.png) | ![Gyakorlás nézet sötét Zsálya zöld témában](./docs/screenshots/practice-dark.png) |
| **Haladás és Napi cél (mintaadatokkal)** | **Mobil nézet (390px)** |
| ![Haladás nézet a Napi cél sávval és vizsgadátum tempóval](./docs/screenshots/progress-light.png) | ![Mobil Gyakorlás nézet 390px szélességen ragadós műveletsávval](./docs/screenshots/mobile-light.png) |

<a id="telepites-es-offline-hasznalat"></a>

## Telepítés és offline használat

A webalkalmazás és a PWA helyileg csomagolt `.woff2` betűtípusokat és cache-first service workert (`sw.js`) használ, így első betöltés után internetkapcsolat nélkül is teljes értékűen működik.

<details>
<summary><strong>Telepítés telefonra PWA-ként (iPhone / Android böngésző)</strong></summary>

1. Nyisd meg a [lksmxer.github.io/szakmasztar-gyakorlo](https://lksmxer.github.io/szakmasztar-gyakorlo/) oldalt Safari (iPhone) vagy Chrome (Android) böngészőben.
2. iPhone-on: **Megosztás** -> **Főképernyőre** -> **Hozzáadás**.
3. Androidon: **Menü** -> **Telepítés** vagy **Hozzáadás a kezdőképernyőhöz**.

> A Safari mintegy 7 nap tétlenség után törölheti a webalkalmazások helyi tárhelyét. Ritkább gyakorlásnál időnként exportálj biztonsági mentést a **Beállítások** nézetben (**Exportálás (JSON)**).

</details>

<details>
<summary><strong>Android APK letöltés, Obtainium és ellenőrzés</strong></summary>

Minden `main` ágra érkező módosítás automatikusan elindítja az [`.github/workflows/android-build.yml`](./.github/workflows/android-build.yml) folyamatot, és közzéteszi a `szakmasztar-v<verzió>.apk` fájlt a [GitHub Releases](https://github.com/lksmxer/szakmasztar-gyakorlo/releases/latest) oldalon.

- **100% offline engedélyek:** az APK **nem kér `INTERNET` engedélyt** (`android:allowBackup="false"`, `android:usesCleartextTraffic="false"`, R8 minifikálás és erőforrás-zsugorítás bekapcsolva).
- **Natív Android funkciók:** a hardveres **Vissza** gomb előbb a nyitott ablakot zárja be, majd kilép a Fókusz módból, végül visszalép a Gyakorlás nézetre. A JSON exportálás és a gyenge pontok összefoglalója a natív megosztás/mentés lapot nyitja meg, a **Beállítások** nézetben pedig opcionális helyi napi emlékeztető kapcsolható be `INTERNET` engedély nélkül.
- **Automatikus frissítés Obtainiummal:** [Hozzáadás Obtainiumhoz](https://apps.obtainium.imranr.dev/redirect.html?r=obtainium%3A%2F%2Fadd%2Fhttps%3A%2F%2Fgithub.com%2Flksmxer%2Fszakmasztar-gyakorlo).
- **Play Protect megjegyzés:** Google Play-en kívül telepített APK esetén megjelenhet ismeretlen fejlesztői figyelmeztetés. Saját állandó aláíró kulcshoz állítsd be a `KEYSTORE_BASE64`, `KEYSTORE_PASSWORD`, `KEY_ALIAS` és `KEY_PASSWORD` GitHub Secrets értékeket; ezek nélkül a Gradle debug kulccsal írja alá a buildet.

SLSA build-eredet ellenőrzés:

```bash
gh attestation verify szakmasztar-v1.4.0.apk --repo lksmxer/szakmasztar-gyakorlo
```

</details>

## Kérdésbank áttekintése

| Vizsgasor | Korábbi vizsgák (2016-2026) | Várható (2027+) | Összesen | Témakörök |
| --- | ---: | ---: | ---: | ---: |
| Infokommunikációs hálózatépítő és -üzemeltető | 593 | 137 | **730** | 9 |
| Informatikai rendszer- és alkalmazás-üzemeltető technikus | 914 | 60 | **974** | 6 |
| **Mindkét vizsgasor együtt** | **1507** | **197** | **1704** | **15** |

Forrás: [szakmasztar.hu](https://szakmasztar.hu/szakmai-versenyek/feladatok). Megjegyzések:
- A 2021-es feladatsor nem szerepelt a szakmasztar.hu oldalon egyik vizsgasorhoz sem.
- Az **Informatikai rendszer- és alkalmazás-üzemeltető technikus** 2018-as hivatalos megoldó PDF-je jelenleg nem elérhető a szakmasztar.hu szerverén (HTTP 403), ezért a 2018-as tételek kimaradtak, hogy minden válasz hivatalos kulccsal ellenőrzött legyen.
- A kizárólag hiányzó ábrára, kapcsolási rajzra vagy kódrészletre támaszkodó feladatok kimaradtak ebből a szöveges verzióból (a hálózatépítő sorban mintegy 42, a rendszerüzemeltető sorban 10 ilyen feladat).
- A magyar magyarázatok tanulási segédletek, nem hivatalos javítókulcsok.

## Billentyűparancsok

Számítógépen a **Gyakorlás** nézetben (a `Ctrl`/`Cmd`/`Alt` böngészőparancsokat nem blokkolja; a **Beállítások** nézetben kikapcsolható, az `Esc` mindig kilép a Fókusz módból):

| Billentyű | Művelet |
| --- | --- |
| `1`-`6` | Válasz kijelölése |
| `Enter` | Ellenőrzés (vagy tovább) |
| `U` | Csak tippelek |
| `0` | Nem tudom |
| `N` vagy `Szóköz` | Következő kérdés |
| `F` | Fókusz mód be/ki |
| `Esc` | Kilépés a Fókusz módból |

<details>
<summary><strong>Tudományos alapok (PubMed, Europe PMC, ClinicalTrials.gov)</strong></summary>

### Tanulási mechanika
- **Aktív felidézés:** A saját válasz előhívása jobban rögzíti a tudást, mint a jegyzetek újraolvasása ([PMID 25150680](https://pubmed.ncbi.nlm.nih.gov/25150680/), [PMID 24910566](https://pubmed.ncbi.nlm.nih.gov/24910566/), [PMID 34634998](https://pubmed.ncbi.nlm.nih.gov/34634998/)).
- **Okos ismétlés és visszajelzés:** Amit magabiztosan rontottál el, az 2 perc múlva visszajön magyarázattal együtt; amit tippeltél, azt is hamarabb kérdezi újra; amit biztosan tudsz, az egyre ritkábban jön elő ([PMID 39250798](https://pubmed.ncbi.nlm.nih.gov/39250798/), [PMID 28671026](https://pubmed.ncbi.nlm.nih.gov/28671026/), [NCT05512000](https://clinicaltrials.gov/study/NCT05512000)).
- **Kevert témakörök:** A **Vegyes** mód váltogatja a témákat, így megtanulod felismerni, melyik szabály vagy képlet mikor érvényes ([PMID 31556629](https://pubmed.ncbi.nlm.nih.gov/31556629/)).
- **Napi cél és mobil ismétlés (sorozat nélkül):** A mérhető, mérsékelt napi cél (`10`-`100` kérdés, alapból `20`) és az opcionális vizsgadátum szerinti tempó támogatja a rendszeres mobil ismétlést sorozatszámláló okozta nyomás nélkül ([PMID 38031724](https://pubmed.ncbi.nlm.nih.gov/38031724/), [PMID 30151970](https://pubmed.ncbi.nlm.nih.gov/30151970/), [PMID 34135654](https://pubmed.ncbi.nlm.nih.gov/34135654/), [PMID 27139205](https://pubmed.ncbi.nlm.nih.gov/27139205/), [PMID 33062495](https://pubmed.ncbi.nlm.nih.gov/33062495/), [PMID 17907866](https://pubmed.ncbi.nlm.nih.gov/17907866/)).

### Tanulási környezet és ergonómia
- **Alapértelmezett világos, meleg papírhatás (Zsálya zöld):** Nappali fényben a sötét szöveg világos háttéren pontosabb olvasást ad; sötét vagy esti környezetben a sötét mód váltható ki egy kattintással ([PMID 23654206](https://pubmed.ncbi.nlm.nih.gov/23654206/), [PMID 19562598](https://pubmed.ncbi.nlm.nih.gov/19562598/), [PMID 33898909](https://pubmed.ncbi.nlm.nih.gov/33898909/), [PMID 27567792](https://pubmed.ncbi.nlm.nih.gov/27567792/), [PMC6925951](https://europepmc.org/article/PMC/PMC6925951), [PMC10512131](https://europepmc.org/article/PMC/PMC10512131), [PMC12027292](https://europepmc.org/article/PMC/PMC12027292), [NCT07340359](https://clinicaltrials.gov/study/NCT07340359), [NCT07706231](https://clinicaltrials.gov/study/NCT07706231)).
- **Nyugodt hibajelzés erős piros nélkül:** Vizsgahelyzetben a telített piros kerülési reakciót válthat ki, ezért visszafogott agyagszínű visszajelzés jelenik meg ikonokkal ([PMID 20001133](https://pubmed.ncbi.nlm.nih.gov/20001133/), [PMID 21564123](https://pubmed.ncbi.nlm.nih.gov/21564123/), [PMID 22808136](https://pubmed.ncbi.nlm.nih.gov/22808136/)).
- **Lágy ívek és olvasható sorhossz:** A lekerekített kártyák kellemesebb vizuális hatást keltenek az éles sarkoknál, a korlátozott szövegszélesség és szellős sorköz pedig csökkenti a vizuális zsúfoltságot ([PMID 16913943](https://pubmed.ncbi.nlm.nih.gov/16913943/), [PMID 17462678](https://pubmed.ncbi.nlm.nih.gov/17462678/), [PMC4975689](https://europepmc.org/article/PMC/PMC4975689), [PMC4603793](https://europepmc.org/article/PMC/PMC4603793), [PMID 29866314](https://pubmed.ncbi.nlm.nih.gov/29866314/), [PMID 33652273](https://pubmed.ncbi.nlm.nih.gov/33652273/), [PMID 33813064](https://pubmed.ncbi.nlm.nih.gov/33813064/), [PMC7720185](https://europepmc.org/article/PMC/PMC7720185)).
- **Fókusz mód és kevesebb zavaró elem:** A Gyakorlás nézetben nincs állandó pontossági mutató, a **Fókusz mód** pedig elrejti a navigációt és a segédszövegeket ([PMC5132380](https://europepmc.org/article/PMC/PMC5132380), [PMC4456454](https://europepmc.org/article/PMC/PMC4456454), [PMC11868410](https://europepmc.org/article/PMC/PMC11868410)).
- **Kikapcsolható 20-20-20 szempihenő:** A rövid szünetek hatása vegyes a vizsgálatokban, ezért az emlékeztető csak kérdések között jelez, és a **Beállítások** nézetben kikapcsolható ([PMID 35963776](https://pubmed.ncbi.nlm.nih.gov/35963776/), [PMID 36473088](https://pubmed.ncbi.nlm.nih.gov/36473088/), [NCT07896395](https://clinicaltrials.gov/study/NCT07896395), [NCT05829174](https://clinicaltrials.gov/study/NCT05829174)).

Felhasználási feltételek: [NCBI Disclaimer](https://pubmed.ncbi.nlm.nih.gov/disclaimer/), [NCBI Policies](https://www.ncbi.nlm.nih.gov/home/about/policies/), [Europe PMC](https://europepmc.org/) (ellenőrizd az egyes nyílt hozzáférésű cikkek licencét), [ClinicalTrials.gov](https://clinicaltrials.gov/).

</details>

<details>
<summary><strong>Fejlesztői tudnivalók</strong></summary>

Zero-build statikus HTML/CSS/JavaScript webalkalmazás, amit a `scripts/prepare-web.mjs` másol a `www/` mappába GitHub Pages és Capacitor 9 Android csomagoláshoz.

| Fájl / mappa | Szerep |
| --- | --- |
| `index.html`, `styles.css`, `boot.js`, `theme.js`, `learn.js` | Négy nézet, vizsgasor választó, Material 3 Expressive stílus, CSP-barát előkészítő betöltés, témakezelő, tanulási motor, napi cél, PWA és Android hidak |
| `questions.js` | Infokommunikációs hálózatépítő és -üzemeltető: 730 kérdés és magyar magyarázat (`window.SZAKMASZTAR_QUESTIONS`) |
| `questions-rendszer.js` | Informatikai rendszer- és alkalmazás-üzemeltető technikus: 974 kérdés és magyar magyarázat (`window.SZAKMASZTAR_RENDSZER_QUESTIONS`) |
| `fonts/`, `icons/`, `manifest.json`, `sw.js` | Helyi `.woff2` betűtípusok, ikonok és hibatűrő offline PWA (`szakmasztar-v4`, automatikus frissítés, SWR navigáció, network-first kérdésbankok) |
| `capacitor.config.json`, `android/` | Offline Capacitor Android APK (`com.lksmxer.szakmasztar`, `INTERNET` engedély nélkül) |
| `.github/workflows/static.yml`, `android-build.yml` | GitHub Pages telepítés (`www/`) és automatikus APK Release build |
| `tests/learn.test.mjs` | Automatikus egység- és ellenőrző tesztek |

| Parancs | Cél |
| --- | --- |
| `npm test` | Egység- és repoellenőrző tesztek futtatása |
| `npm run prepare:web` | Futásidejű fájlok másolása `www/` mappába |
| `npm run cap:sync` | `www/` frissítése és szinkronizálása az Android projekthez |
| `npm run android:release` | Helyi release APK fordítás (`android/app/build/outputs/apk/release/`) |

</details>

## Adatvédelem

- Minden eredmény, napi számláló, célbeállítás, választott vizsgasor és ismétlési időzítés kizárólag a saját eszközödön (`localStorage`) tárolódik.
- Betöltéskor és importáláskor az adatok ellenőrzésen mennek keresztül a hibás bejegyzések kiszűréséhez.
- Nincs saját szerver, sütiablak, analitika vagy külső betűtípus-kérés; az Android APK nem kér `INTERNET` engedélyt.
- A **Beállítások** nézetben (**Átviteli kód** / **Exportálás (JSON)** / **Importálás (JSON)**) bármikor mentheted vagy átviheted a haladásodat, a napi célt és az aktív vizsgasort szerver nélkül (`SZ1.` tömörített kód vagy `szakmasztar-haladas.json`, legfeljebb 5 MB).

## Licenc

A projekt az **MIT + No Capture License (`MITNC-1.1`)** (`SPDX-License-Identifier: LicenseRef-MITNC-1.1`) **source-available** licenc alatt áll. Teljes szöveg: [LICENSE](./LICENSE) (eredeti forrás: [the-shop/mitnc](https://github.com/the-shop/mitnc)).

- **Mindenki másnak szabad:** használhatod, módosíthatod és terjesztheted; személyes AI-eszközbe is beillesztheted saját célra (a szolgáltató kizárólag ideiglenes munkamenet-feldolgozást végezhet, tanítási, értékelési vagy megőrzési jog nélkül).
- **Kizárt AI-laborok:** nem kapnak engedélyt azok a szereplők, amelyek nyilvánosan elérhető munkákon tanítanak, miközben aszimmetrikus kutatási korlátozásokat vagy VIP-hozzáférést alkalmaznak (30 napos nyilvánosan ellenőrizhető javítási lehetőséggel).
- **TDM-fenntartás:** minden szöveg- és adatbányászati jog fenntartva az **EU 2019/790 irányelv 4. cikk (3) bekezdése** alapján (`LICENSE`, két soros forrásfájl-fejlécek, [`.well-known/tdmrep.json`](./.well-known/tdmrep.json) és `<meta name="tdm-reservation" content="1">`).

> **Fontos:** a `MITNC-1.1` **source-available** licenc, nem OSI által jóváhagyott klasszikus open-source licenc. A csomagolt `Plus Jakarta Sans` és `Roboto Flex` betűtípusok továbbra is SIL OFL 1.1 alatt állnak, az npm/Capacitor csomagok megtartják saját licencüket, a korábbi OSZTV vizsgafeladatok pedig a `szakmasztar.hu` nyilvános feladatsoraiból származnak. Ez a leírás tájékoztató jellegű, nem jogi tanácsadás.

## Készítette

Erdővölgyi Bendegúz
