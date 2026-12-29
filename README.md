# Szakma Sztár Gyakorló

Ingyenes, böngészőben futó vizsgafelkészítő az **Infokommunikációs hálózatépítő és -üzemeltető** Szakma Sztár (OSZTV) írásbeli vizsgához. Nem kell telepíteni és nem kell regisztrálni.

Megnyitás a böngészőben: https://lksmxer.github.io/HTMLRUNNER2D/

## Hogyan használd?

A felület négy nézetre oszlik (számítógépen a felső sávban, telefonon az alsó navigációs sávban):

1. **Gyakorlás:** Itt kapod a kérdéseket. Válaszd ki a **Vegyes**, **Gyenge pontok** vagy **Friss (2025+)** módot, jelöld be a helyes választ (vagy többet, ha a színes jelzés ezt mutatja), majd használd az alsó sáv gombjait: **Ellenőrzés**, **Csak tippelek** vagy **Nem tudom**.
2. **Témakörök:** Keress bármilyen fogalomra (például `OSPF`, `VLAN`, `Kirchhoff`), szűrj forrás szerint, vagy válassz ki egy konkrét témakört.
3. **Haladás:** Átlátható összegzés az elsajátított kérdésekről, esedékes ismétlésekről és témakörönkénti eredményekről.
4. **Beállítások:** Sötét, világos vagy rendszerhez igazodó mód, négy Material You színtéma (`Lila`, `Pixel kék`, `Zsálya zöld`, `Terrakotta`), valamint JSON export, import és törlés.

Ha hibázol vagy a **Nem tudom** gombot választod, azonnal megjelenik egy rövid magyarázat arról, miért az a jó válasz. Helyes válasznál a magyarázatot a **Miért ez a helyes válasz?** sorra kattintva nyithatod ki.

Billentyűparancsok számítógépen a Gyakorlás nézetben: `1`-`6` válasz kiválasztása, `Enter` ellenőrzés vagy tovább, `U` csak tippelek, `0` nem tudom, `N` vagy `Szóköz` következő kérdés.

## Hogyan segít gyorsabban tanulni?

- **Válaszolj, mielőtt megnézed a megoldást:** A saját próbálkozás (még akkor is, ha rontasz) jobban rögzíti a tudást, mint a jegyzetek újraolvasása ([PMID 25150680](https://pubmed.ncbi.nlm.nih.gov/25150680/), [PMID 24910566](https://pubmed.ncbi.nlm.nih.gov/24910566/), [PMID 34634998](https://pubmed.ncbi.nlm.nih.gov/34634998/)).
- **Okos ismétlés:** Amit magabiztosan rontottál el, az gyorsan visszajön magyarázattal együtt (2 perc múlva); amit tippeltél, azt is hamarabb kérdezi újra; amit biztosan tudsz, az egyre ritkábban jön elő ([PMID 39250798](https://pubmed.ncbi.nlm.nih.gov/39250798/), [PMID 28671026](https://pubmed.ncbi.nlm.nih.gov/28671026/)).
- **Kevert témakörök:** A **Vegyes** mód váltogatja a témákat, így megtanulod felismerni, melyik szabály vagy képlet mikor érvényes ([PMID 31556629](https://pubmed.ncbi.nlm.nih.gov/31556629/)).

PubMed felhasználási feltételek: [NCBI Disclaimer](https://pubmed.ncbi.nlm.nih.gov/disclaimer/) és [NCBI Policies](https://www.ncbi.nlm.nih.gov/home/about/policies/).

## Mi van a kérdésbankban?

Összesen **730 kérdés** 9 témakörben, mindegyikhez rövid magyar magyarázattal:

- **593 korábbi OSZTV vizsgakérdés** a 2016 és 2026 közötti feladatsorokból ([szakmasztar.hu](https://szakmasztar.hu/szakmai-versenyek/feladatok)).
- **137 várható (2027+) gyakorló kérdés** a visszatérő vizsgatémák alapján.

Megjegyzések: a 2021-es feladatsor nem szerepelt a szakmasztar.hu oldalon, és mintegy 42 kizárólag ábrára támaszkodó feladat kimaradt ebből a szöveges verzióból. A 2016-2026 közötti kérdések magyarázatai tanulási segédletek, nem hivatalos javítókulcsok.

## Haladás mentése és adatvédelem

Minden statisztika és ismétlési időzítés csak a saját böngésződben (`localStorage`) tárolódik, semmilyen szerverre nem kerül el. A **Beállítások** nézetben (vagy a **Haladás** oldalon) az **Exportálás (JSON)** gombbal letöltheted a `szakmasztar-haladas.json` fájlt, másik eszközön pedig az **Importálás (JSON)** gombbal visszatöltheted.

## Fejlesztői tudnivalók

Tiszta HTML/CSS/JavaScript alapú projekt, build lépés nélkül (a GitHub Pages közvetlenül a repó gyökerét szolgálja ki):

- `index.html`: négy nézet (`Gyakorlás`, `Témakörök`, `Haladás`, `Beállítások`), ragadós műveletsáv, mobil alsó navigáció és párbeszédablakok.
- `styles.css`: Material 3 Expressive (Material You) tónusos rendszer 4 színtémával sötét és világos módban.
- `DESIGN.md`: a színpaletta, tipográfia és elrendezési szabályok.
- `theme.js`: sötét/világos/rendszer téma, 4 akcentszín, dinamikus SVG favicon és párbeszédablak-támogatás.
- `learn.js`: tanulási motor, kereső, JSON export/import és nézetváltó.
- `questions.js`: a 730 kérdés és magyarázat (`window.SZAKMASZTAR_QUESTIONS`).
- `tests/learn.test.mjs`: automatikus ellenőrzések.

Tesztek futtatása:

```bash
node --test tests/learn.test.mjs
```

## Készítette

Erdővölgyi Bendegúz
