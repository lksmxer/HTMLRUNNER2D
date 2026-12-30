# Szakma Sztár Gyakorló

Ingyenes, teljesen offline is használható vizsgafelkészítő az **Infokommunikációs hálózatépítő és -üzemeltető** Szakma Sztár (OSZTV) írásbeli vizsgához. Nem kell regisztrálni, a haladás a saját eszközödön marad.

- **Böngésző / PWA:** https://lksmxer.github.io/HTMLRUNNER2D/ (telepíthető kezdőképernyőre, internet nélkül is fut).
- **Android APK (offline):** töltsd le a legfrissebb `.apk` fájlt a [GitHub Releases](https://github.com/lksmxer/HTMLRUNNER2D/releases) oldalról. Az alkalmazás nem kér `INTERNET` engedélyt.

## Hogyan használd?

A felület négy nézetre oszlik (számítógépen a felső sávban, telefonon az alsó navigációs sávban):

1. **Gyakorlás:** Itt kapod a kérdéseket. Válaszd ki a **Vegyes**, **Gyenge pontok** vagy **Friss (2025+)** módot, jelöld be a helyes választ (vagy többet, ha a jelzés ezt mutatja), majd használd az alsó sáv gombjait: **Ellenőrzés**, **Csak tippelek** vagy **Nem tudom**. A **Fókusz mód** gomb (vagy az `F` billentyű) elrejti a felesleges sávokat (`Esc` kilép).
2. **Témakörök:** Keress bármilyen fogalomra (például `OSPF`, `VLAN`, `Kirchhoff`), szűrj forrás szerint, vagy válassz ki egy konkrét témakört. Témakör választásakor a korábbi szűrők automatikusan törlődnek, így nem maradnak ki kérdések.
3. **Haladás:** Átlátható összegzés az elsajátított kérdésekről, mai pontosságról (frissítés után is megmarad), esedékes ismétlésekről, témakörönkénti eredményekről, valamint **Napi cél** és opcionális **vizsgadátum szerinti tempószámító** (sorozatszámláló nélkül).
4. **Beállítások:** Világos (ajánlott tanuláshoz), sötét vagy rendszerhez igazodó mód, négy Material You színtéma (`Zsálya zöld`, `Pixel kék`, `Lila`, `Terrakotta`), kikapcsolható **20-20-20 szempihenő emlékeztető**, valamint JSON export, import és törlés.

Ha hibázol vagy a **Nem tudom** gombot választod, azonnal megjelenik egy rövid magyarázat arról, miért az a jó válasz. Helyes válasznál a magyarázatot a **Miért ez a helyes válasz?** sorra kattintva nyithatod ki. A **Gyenge pontok** listából egy korábban elrontott kérdés kikerül, amint legalább kétszer egymás után magabiztosan eltalálod.

Billentyűparancsok számítógépen a Gyakorlás nézetben (`Ctrl`/`Cmd`/`Alt` kombinációkat nem blokkol): `1`-`6` válasz kiválasztása, `Enter` ellenőrzés vagy tovább, `U` csak tippelek, `0` nem tudom, `N` vagy `Szóköz` következő kérdés, `F` fókusz mód be/ki, `Esc` kilépés a fókuszból.

Android alkalmazásban a hardveres **Vissza** gomb először a nyitott párbeszédablakot zárja be, utána kilép a Fókusz módból, majd visszalép a Gyakorlás nézetre. A JSON exportálás a natív Android megosztás/mentés lapot nyitja meg.

## Tudományos alapok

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

## Mi van a kérdésbankban?

Összesen **730 kérdés** 9 témakörben, mindegyikhez rövid magyar magyarázattal:

- **593 korábbi OSZTV vizsgakérdés** a 2016 és 2026 közötti feladatsorokból ([szakmasztar.hu](https://szakmasztar.hu/szakmai-versenyek/feladatok)).
- **137 várható (2027+) gyakorló kérdés** a visszatérő vizsgatémák alapján.

Megjegyzések: a 2021-es feladatsor nem szerepelt a szakmasztar.hu oldalon, és mintegy 42 kizárólag ábrára támaszkodó feladat kimaradt ebből a szöveges verzióból. A 2016-2026 közötti kérdések magyarázatai tanulási segédletek, nem hivatalos javítókulcsok.

## Haladás mentése és adatvédelem

Minden statisztika, napi számláló, célbeállítás és ismétlési időzítés csak a saját eszközödön (`localStorage`) tárolódik. Betöltéskor az adatok ellenőrzésen mennek keresztül a hibás bejegyzések kiszűréséhez. A **Beállítások** nézetben (vagy a **Haladás** oldalon) az **Exportálás (JSON)** gombbal mentheted a `szakmasztar-haladas.json` fájlt (a napi cél beállításával együtt), másik eszközön pedig az **Importálás (JSON)** gombbal visszatöltheted.

## Fejlesztői tudnivalók

Zero-build statikus HTML/CSS/JavaScript webalkalmazás, amit a `scripts/prepare-web.mjs` másol a `www/` mappába GitHub Pages és Capacitor Android csomagoláshoz:

- `index.html`, `styles.css`, `theme.js`, `learn.js`, `questions.js`: a webalkalmazás négy nézete, Material 3 Expressive stílus, tanulási motor, napi cél, PWA regisztráció és Android natív hidak.
- `fonts/`: helyileg csomagolt `Plus Jakarta Sans` és `Roboto Flex` `.woff2` fájlok.
- `icons/`, `manifest.json`, `sw.js`: offline PWA telepítés és cache-first gyorsítótárazás.
- `capacitor.config.json`, `android/`: offline Capacitor Android APK projekt (`com.lksmxer.szakmasztar`, `INTERNET` engedély nélkül).
- `.github/workflows/static.yml`: GitHub Pages telepítés (`www/`).
- `.github/workflows/android-build.yml`: Android APK build és automatikus GitHub Release (`main` pushkor). Ha a `KEYSTORE_BASE64`, `KEYSTORE_PASSWORD`, `KEY_ALIAS` és `KEY_PASSWORD` GitHub Secrets nincsenek beállítva, a Gradle automatikusan debug kulccsal írja alá az APK-t.
- `tests/learn.test.mjs`: automatikus ellenőrzések.

Parancsok:

```bash
npm test
npm run prepare:web
npm run cap:sync
npm run android:release
```

## Készítette

Erdővölgyi Bendegúz
