# Szakma Sztár Gyakorló (Infokommunikációs hálózatépítő és -üzemeltető)

Adaptív vizsgafelkészítő alkalmazás a Szakma Sztár (OSZTV) **Infokommunikációs hálózatépítő és -üzemeltető** szakma korábbi (2016-2026) és várható (2027+) írásbeli feladatsoraival.

## Tudományos alapok (PubMed)

A tanulási algoritmus PubMed-en dokumentált kognitív kutatásokra épül:

- **Aktív felidézés (Testing effect):** A válasz előhívása hatékonyabb memórianyomot képez, mint a passzív újraolvasás ([PMID 25150680](https://pubmed.ncbi.nlm.nih.gov/25150680/), [PMID 24910566](https://pubmed.ncbi.nlm.nih.gov/24910566/), [PMID 34634998](https://pubmed.ncbi.nlm.nih.gov/34634998/)).
- **Időzített ismétlés és hiperkorrekció:** A nagy elemszámú (n = 26 258) vizsgálat igazolta az időzített ismétlés előnyét, valamint a magabiztosan elrontott válaszok kiemelt újratesztelésének hatékonyságát azonnali visszajelzéssel ([PMID 39250798](https://pubmed.ncbi.nlm.nih.gov/39250798/), [PMID 28671026](https://pubmed.ncbi.nlm.nih.gov/28671026/)).
- **Kevert gyakorlás (Interleaving):** Az összetéveszthető műszaki témakörök kevert gyakorlása javítja a megkülönböztető képességet és a problémamegoldást ([PMID 31556629](https://pubmed.ncbi.nlm.nih.gov/31556629/)).

## Működés és billentyűparancsok

- `1`-`6`: válaszlehetőség kijelölése.
- `Enter`: válasz ellenőrzése **Biztos** magabiztossággal (értékelés után továbblépés).
- `U`: válasz ellenőrzése **Bizonytalan** jelöléssel.
- `0`: **Nem tudom** (azonnali megoldásmegjelenítés és rövid távú ismétlés ütemezése).
- `N` vagy `Szóköz`: következő kérdés értékelés után.

## Fájlok

- `index.html`: Egyoldalas tanulási felület szűrőkkel, valós idejű haladási mutatókkal, témakör-bontással és akadálymentes párbeszédablakokkal.
- `learn.js`: Időzített ismétlő (SM-2 + hiperkorrekciós sorrend), témakör-keverő motor és `localStorage` mentés.
- `questions.js`: 653 ellenőrzött kérdés (593 korábbi OSZTV vizsgafeladat 2016-2026-ból a [szakmasztar.hu](https://szakmasztar.hu/szakmai-versenyek/feladatok) oldalról + 60 várható 2027+ kérdés).
- `styles.css` és `theme.js`: WCAG AA kontrasztos világos/sötét téma és reszponzív elrendezés.
- `tests/learn.test.mjs`: Egységtesztek és tartalom-ellenőrzések.

## Tesztelés

```bash
node --test tests/learn.test.mjs
```

## Készítette

Erdővölgyi Bendegúz
