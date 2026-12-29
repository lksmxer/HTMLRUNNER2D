# Szakma Sztár Gyakorló

Ingyenes, böngészőben futó vizsgafelkészítő az **Infokommunikációs hálózatépítő és -üzemeltető** Szakma Sztár (OSZTV) írásbeli vizsgához. Nem kell telepíteni és nem kell regisztrálni.

Megnyitás a böngészőben: https://lksmxer.github.io/HTMLRUNNER2D/

## Hogyan használd?

1. Nyisd meg a fenti linket telefonon vagy számítógépen.
2. A bal oldali menüben (mobilon a **Menü** gombbal) válaszd a **Vegyes gyakorlás** módot, keress kulcsszóra (például `OSPF`, `Kirchhoff`, `VLAN`), vagy kattints egy konkrét témakörre.
3. Jelöld be a helyes választ (vagy többet, ha a kék jelzés ezt mutatja), majd kattints az **Ellenőrzés** gombra. Ha csak tippeltél, használd a **Csak tippelek** gombot; ha fogalmad sincs, nyomd meg a **Nem tudom** gombot.

Ha hibázol vagy a **Nem tudom** gombot választod, azonnal megjelenik egy rövid magyarázat arról, miért az a jó válasz. Helyes válasznál a magyarázatot a **Miért ez a helyes válasz?** sorra kattintva nyithatod ki.

Billentyűparancsok számítógépen: `1`-`6` válasz kiválasztása, `Enter` ellenőrzés vagy tovább, `U` csak tippelek, `0` nem tudom, `N` vagy `Szóköz` következő kérdés. A bal oldali sávot asztali gépen a **Fókusz mód** gombbal elrejtheted.

## Hogyan segít gyorsabban tanulni?

A program egyszerű, kutatásokon alapuló szabályokat követ, hogy ne csak bemagold a válaszokat, hanem meg is értsd és meg is jegyezd őket:

- **Válaszolj, mielőtt megnézed a megoldást:** A saját próbálkozás (még akkor is, ha rontasz) jobban rögzíti a tudást, mint a jegyzetek újraolvasása ([PMID 25150680](https://pubmed.ncbi.nlm.nih.gov/25150680/), [PMID 24910566](https://pubmed.ncbi.nlm.nih.gov/24910566/), [PMID 34634998](https://pubmed.ncbi.nlm.nih.gov/34634998/)).
- **Okos ismétlés:** Amit magabiztosan rontottál el, az gyorsan visszajön magyarázattal együtt (2 perc múlva); amit tippeltél, azt is hamarabb kérdezi újra; amit biztosan tudsz, az egyre ritkábban jön elő ([PMID 39250798](https://pubmed.ncbi.nlm.nih.gov/39250798/), [PMID 28671026](https://pubmed.ncbi.nlm.nih.gov/28671026/)).
- **Kevert témakörök:** A **Vegyes gyakorlás** váltogatja a témákat, így megtanulod felismerni, melyik szabály vagy képlet mikor érvényes ([PMID 31556629](https://pubmed.ncbi.nlm.nih.gov/31556629/)).

PubMed felhasználási feltételek: [NCBI Disclaimer](https://pubmed.ncbi.nlm.nih.gov/disclaimer/) és [NCBI Policies](https://www.ncbi.nlm.nih.gov/home/about/policies/).

## Mi van a kérdésbankban?

Összesen **730 kérdés** 9 témakörben, mindegyikhez rövid magyar magyarázattal:

- **593 korábbi OSZTV vizsgakérdés** a 2016 és 2026 közötti feladatsorokból ([szakmasztar.hu](https://szakmasztar.hu/szakmai-versenyek/feladatok)).
- **137 várható (2027+) gyakorló kérdés** a visszatérő vizsgatémák alapján.

Megjegyzések: a 2021-es feladatsor nem szerepelt a szakmasztar.hu oldalon, és mintegy 42 kizárólag ábrára támaszkodó feladat kimaradt ebből a szöveges verzióból. A 2016-2026 közötti kérdések magyarázatai tanulási segédletek, nem hivatalos javítókulcsok.

## Haladás mentése és adatvédelem

Minden statisztika és ismétlési időzítés csak a saját böngésződben (`localStorage`) tárolódik, semmilyen szerverre nem kerül el. Ha másik gépre vagy telefonra költöztetnéd az eredményeidet:

- A bal oldali menü alján az **Export** gombbal letöltheted a `szakmasztar-haladas.json` fájlt.
- A másik eszközön az **Import** gombbal visszatöltheted ugyanezt a fájlt.
- A **Törlés** gomb megerősítés után nullázza a jelenlegi böngésző adatait.

## Fejlesztői tudnivalók

A projekt tiszta HTML/CSS/JavaScript alapú, külső függőségek és build lépés nélkül fut (GitHub Pages közvetlenül a repó gyökerét szolgálja ki):

- `index.html`: az oldal szerkezete, oldalsáv, kvízkártya és párbeszédablakok.
- `styles.css`: sötét megjelenés, reszponzív töréspontok és akadálymentes állapotok.
- `DESIGN.md`: a színpaletta, kontrasztok, tipográfia és elrendezési szabályok.
- `learn.js`: tanulási motor, kereső, szűrés, JSON export/import és felületkezelés.
- `questions.js`: a 730 kérdés és magyarázat (`window.SZAKMASZTAR_QUESTIONS`).
- `theme.js`: párbeszédablak-támogatás régebbi böngészőkhöz.
- `tests/learn.test.mjs`: automatikus ellenőrzések.

Tesztek futtatása:

```bash
node --test tests/learn.test.mjs
```

## Készítette

Erdővölgyi Bendegúz
