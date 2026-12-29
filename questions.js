// Szakma Sztar (OSZTV) - Infokommunikacios halozatepito es uzemelteto kerdesbank
// Forras: https://szakmasztar.hu/szakmai-versenyek/feladatok (2016-2026) + 2027+ elorejelzes
(function (root) {
  const SZAKMASZTAR_QUESTIONS = [
  {
    "id": "osz-2026-1",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Egyenáramú hálózatok",
    "prompt": "Egy 12V-os ideális feszültségforrásra egy feszültségosztót kötünk, amely egy 3 kΩ-os (R₁) és egy 1 kΩ-os (R₂) ellenállásból áll sorba kötve. Mekkora feszültség mérhető az 1 kΩ-os (R₂) ellenálláson?",
    "options": [
      "1 V",
      "3 V",
      "4 V",
      "9 V"
    ],
    "correct": [
      1
    ],
    "multi": false
  },
  {
    "id": "osz-2026-2",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Egyenáramú hálózatok",
    "prompt": "Milyen feltételek mellett valósul meg a maximális teljesítmény leadása a terhelésen egy valódi feszültséggenerátor esetén?",
    "options": [
      "Ha a terhelőellenállás értéke lényegesen nagyobb, mint a generátor belső ellenállása.",
      "Ha a terhelőellenállás értéke megegyezik a generátor belső ellenállásának értékével.",
      "Ha az áramkör hatásfoka 100 %.",
      "Ezt a jelenséget teljesítményillesztésnek nevezik."
    ],
    "correct": [
      1,
      3
    ],
    "multi": true
  },
  {
    "id": "osz-2026-3",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Egyenáramú hálózatok",
    "prompt": "Egy csomópontba befolyik 5 A és 3 A erősségű áram. Ugyanebből a csomópontból két ág vezet el, az egyiken 2 A áram folyik ki. Mekkora áram folyik ki a másik elvezető ágon?",
    "options": [
      "4 A",
      "6 A",
      "8 A",
      "10 A"
    ],
    "correct": [
      1
    ],
    "multi": false
  },
  {
    "id": "osz-2026-4",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Egyenáramú hálózatok",
    "prompt": "Mely állítások igazak a Thevenin- és Norton-modellekre a tananyag alapján?",
    "options": [
      "A Thevenin-modell egy ideális feszültséggenerátorból és egy soros belső ellenállásból áll.",
      "A Norton-modell egy ideális áramgenerátorból és egy soros belső ellenállásból áll.",
      "A Thevenin- és a Norton-féle helyettesítő ellenállás értéke megegyezik.",
      "A két modell nem alakítható át egymásba."
    ],
    "correct": [
      0,
      2
    ],
    "multi": true
  },
  {
    "id": "osz-2026-5",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Egyenáramú hálózatok",
    "prompt": "Egy 10 V feszültségű forrásra kapcsolt 5 Ω-os ellenálláson 10 másodperc alatt mennyi elektromos munka (energia) szabadul fel?",
    "options": [
      "20 Ws",
      "50 Ws",
      "200 Ws",
      "1 kWs"
    ],
    "correct": [
      2
    ],
    "multi": false
  },
  {
    "id": "osz-2026-6",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Egyenáramú hálózatok",
    "prompt": "Hogyan alkalmazható a szuperpozíció tétele többgenerátoros lineáris hálózatok elemzésére?",
    "options": [
      "A tétel csak azonos típusú (csak feszültség- vagy csak áram-) generátorokat tartalmazó körökre érvényes.",
      "Egyszerre csak egy generátor hatását vizsgáljuk, a többi feszültséggenerátort rövidzárral, az áramgenerátorokat szakadással helyettesítjük.",
      "A vizsgált áramköri elemben folyó áram vagy a rajta eső feszültség az egyes generátorok által külön-külön létrehozott áramok/feszültségek előjeles összege.",
      "A tétel nem alkalmazható, ha a hálózat tartalmaz vezérelt forrásokat."
    ],
    "correct": [
      1,
      2
    ],
    "multi": true
  },
  {
    "id": "osz-2026-1_2",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Váltakozóáramú hálózatok",
    "prompt": "Egy soros váltakozóáramú körben egy 30 Ω-os ellenállás és egy 40 Ω reaktanciájú ideális tekercs található. Mekkora a kör teljes impedanciája?",
    "options": [
      "30 Ω",
      "40 Ω",
      "50 Ω",
      "70 Ω"
    ],
    "correct": [
      2
    ],
    "multi": false
  },
  {
    "id": "osz-2026-2_2",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Váltakozóáramú hálózatok",
    "prompt": "Válassza ki az igaz állításokat a váltakozó áramú teljesítményekkel kapcsolatban!",
    "options": [
      "A hatásos teljesítmény az a teljesítmény, ami tényleges munkát végez. Mértékegysége a watt (W).",
      "A meddő teljesítmény a reaktáns elemeken tárolt és visszatáplált energiához kapcsolódik.",
      "A látszólagos teljesítmény a hatásos és a meddő teljesítmény számtani összege.",
      "A fázisjavítás célja a meddő teljesítmény növelése a hálózatban."
    ],
    "correct": [
      0,
      1
    ],
    "multi": true
  },
  {
    "id": "osz-2026-3_2",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Váltakozóáramú hálózatok",
    "prompt": "Egy soros RLC körben a rezonanciafrekvencián az impedancia 50 Ω. Mekkora az R ellenállás értéke?",
    "options": [
      "0 Ω",
      "25 Ω",
      "50 Ω",
      "Az adatokból nem határozható meg."
    ],
    "correct": [
      2
    ],
    "multi": false
  },
  {
    "id": "osz-2026-4_2",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Váltakozóáramú hálózatok",
    "prompt": "Mi jellemzi a soros RLC kör viselkedését a rezonanciafrekvencia felett?",
    "options": [
      "Az áramkör induktív jellegű, mivel az induktív reaktancia nagyobb, mint a kapacitív reaktancia.",
      "Az áramkör kapacitív jellegű.",
      "Az áram siet a feszültséghez képest.",
      "Az áram késik a feszültséghez képest."
    ],
    "correct": [
      0,
      3
    ],
    "multi": true
  },
  {
    "id": "osz-2026-5_2",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Váltakozóáramú hálózatok",
    "prompt": "Egy váltakozó áramú körben a meddő teljesítmény 60 VAr, a látszólagos teljesítmény 100 VA. Mekkora a teljesítménytényező?",
    "options": [
      "0,6",
      "0,8",
      "1,0",
      "1,25"
    ],
    "correct": [
      1
    ],
    "multi": false
  },
  {
    "id": "osz-2026-6_2",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Váltakozóáramú hálózatok",
    "prompt": "Mely állítások igazak a valóságos (veszteséges) kondenzátorokra?",
    "options": [
      "A valóságos kondenzátor helyettesíthető egy ideális kapacitás és egy vele sorba kapcsolt veszteségi ellenállás modelljével.",
      "A valóságos kondenzátor helyettesíthető egy ideális kapacitás és egy vele párhuzamosan kapcsolt szivárgási ellenállás modelljével.",
      "A veszteségi tényezőjük (tgδ) jellemzi a veszteségeiket.",
      "Egyenáramon az ellenállásuk nulla."
    ],
    "correct": [
      1,
      2
    ],
    "multi": true
  },
  {
    "id": "osz-2026-1_3",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Elektronikai alapkapcsolások",
    "prompt": "Melyik munkapontban üzemel a bipoláris tranzisztor, ha digitális áramkörökben kapcsolóként „zárt” állapotban van?",
    "options": [
      "Normál aktív tartomány",
      "Telítéses tartomány",
      "Lezárási tartomány",
      "Inverz aktív tartomány"
    ],
    "correct": [
      1
    ],
    "multi": false
  },
  {
    "id": "osz-2026-2_3",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Elektronikai alapkapcsolások",
    "prompt": "Válassza ki a negatív visszacsatolás hatásait egy erősítő áramkörben!",
    "options": [
      "Instabillá teszi a munkapontot.",
      "Csökkenti az erősítést, de cserébe javítja a többi paramétert.",
      "Csökkenti a sávszélességet.",
      "Csökkenti a nemlineáris torzítást."
    ],
    "correct": [
      1,
      3
    ],
    "multi": true
  },
  {
    "id": "osz-2026-3_3",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Elektronikai alapkapcsolások",
    "prompt": "Melyik tranzisztoros alapkapcsolásra jellemző az egységnél kisebb áramerősítés, nagy feszültségerősítés, kicsi bemeneti és nagy kimeneti ellenállás?",
    "options": [
      "Földelt emitteres (KE)",
      "Földelt bázisú (KB)",
      "Földelt kollektoros (KC)",
      "Egyikre sem"
    ],
    "correct": [
      1
    ],
    "multi": false
  },
  {
    "id": "osz-2026-4_3",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Elektronikai alapkapcsolások",
    "prompt": "Milyen célt szolgálnak a csatolókondenzátorok a többfokozatú erősítőkben?",
    "options": [
      "Az egyenáramú munkapontok beállítását.",
      "A fokozatok közötti egyenáramú leválasztást, miközben a váltakozó áramú jelet átengedik.",
      "A negatív visszacsatolás megvalósítását.",
      "Az erősítő sávszélességének korlátozását."
    ],
    "correct": [
      1
    ],
    "multi": false
  },
  {
    "id": "osz-2026-5_3",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Elektronikai alapkapcsolások",
    "prompt": "Válassza ki, hogy mely feltételek szükségesek az oszcillátorok önrezgéséhez? (Barkhausen- kritérium)",
    "options": [
      "Az áramkörnek negatív visszacsatolást kell tartalmaznia.",
      "A hurokban a teljes fázistolásnak a 2π egész számú többszörösének kell lennie.",
      "A hurokerősítés abszolút értékének 1-nek kell lennie a beinduláshoz.",
      "Az erősítésnek végtelen nagynak kell lennie."
    ],
    "correct": [
      1,
      2
    ],
    "multi": true
  },
  {
    "id": "osz-2026-6_3",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Elektronikai alapkapcsolások",
    "prompt": "Mely állítások igazak a kapcsolóüzemű tápegységekre a hagyományos, lineáris tápegységekkel összehasonlítva?",
    "options": [
      "Jellemzően jobb hatásfokkal rendelkeznek.",
      "Kisebb méretűek és tömegűek azonos teljesítmény mellett.",
      "Kisebb elektromágneses zavart (EMI) keltenek.",
      "A kimeneti feszültségük mindig zajmentesebb."
    ],
    "correct": [
      0,
      1
    ],
    "multi": true
  },
  {
    "id": "osz-2026-1_4",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Műveleti erősítők",
    "prompt": "Egy nem-invertáló műveleti erősítő visszacsatoló ellenállása (Rf) 40 kΩ, az invertáló bemenetről a föld felé vezető ellenállás (R₁) pedig 10 kΩ. Mekkora a feszültségerősítése?",
    "options": [
      "4",
      "-4",
      "5",
      "-5"
    ],
    "correct": [
      2
    ],
    "multi": false
  },
  {
    "id": "osz-2026-2_4",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Műveleti erősítők",
    "prompt": "Mely valós, nem-ideális tulajdonságok korlátozzák a műveleti erősítők nagyfrekvenciás működését, illetve okozhatnak torzítást?",
    "options": [
      "Bemeneti ofszet feszültség",
      "Véges erősítés-sávszélesség szorzat (GBP)",
      "Véges kivezérlési sebesség (Slew Rate)",
      "Végtelen közös módusú elnyomási arány (CMRR)"
    ],
    "correct": [
      1,
      2
    ],
    "multi": true
  },
  {
    "id": "osz-2026-3_4",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Műveleti erősítők",
    "prompt": "Mi jellemzi a Schmitt-triggerként működő komparátor áramkört?",
    "options": [
      "Pozitív visszacsatolást alkalmaz a hiszterézis létrehozására.",
      "A hiszterézis miatt a fel- és lefutó jelekre azonos bemeneti feszültségszintnél billen át",
      "Növeli az áramkör zajérzékenységét.",
      "Növeli az áramkör zajtűrését, megakadályozza a bizonytalan bemeneti jel által okozott kimeneti oszcillációt."
    ],
    "correct": [
      0,
      3
    ],
    "multi": true
  },
  {
    "id": "osz-2026-4_4",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Műveleti erősítők",
    "prompt": "Egy műveleti erősítős összeadó áramkör invertáló bemenetére két ág csatlakozik, mindkettő 10 kΩ-os ellenálláson keresztül. A visszacsatoló ellenállás szintén 10 kΩ. Ha az egyik bemenetre +1 V, a másikra +1,5 V feszültséget kapcsolunk, mekkora lesz a kimeneti feszültség?",
    "options": [
      "2,5V",
      "-2,5 V",
      "1,25 V",
      "-1,25 V"
    ],
    "correct": [
      1
    ],
    "multi": false
  },
  {
    "id": "osz-2026-5_4",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Műveleti erősítők",
    "prompt": "Mi a „virtuális föld” fogalma egy invertáló alapkapcsolásban?",
    "options": [
      "A műveleti erősítő invertáló bemenete fizikailag földelve van.",
      "A negatív visszacsatolás és a nagy erősítés miatt az invertáló bemenet potenciálja közel azonos lesz a földelt nem-invertáló bemenet potenciáljával, anélkül, hogy közvetlen kapcsolat lenne a földdel.",
      "A tápfeszültség negatív pólusa.",
      "Azt jelenti, hogy az áramkör nem működik megfelelően."
    ],
    "correct": [
      1
    ],
    "multi": false
  },
  {
    "id": "osz-2026-6_4",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Műveleti erősítők",
    "prompt": "Egy műveleti erősítő erősítés-sávszélesség szorzata (GBP) 1 MHz. Mekkora sávszélességgel (BW) rendelkezik, ha 100-szoros feszültségerősítésre van beállítva?",
    "options": [
      "1 MHz",
      "100 kHz",
      "10 kHz",
      "1 kHz"
    ],
    "correct": [
      2
    ],
    "multi": false
  },
  {
    "id": "osz-2026-1_5",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Digitális technika",
    "prompt": "Mennyi a 2A hexadecimális szám értéke decimális számrendszerben?",
    "options": [
      "32",
      "36",
      "42",
      "52"
    ],
    "correct": [
      2
    ],
    "multi": false
  },
  {
    "id": "osz-2026-2_5",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Digitális technika",
    "prompt": "Mely állítások igazak a Gray-kódra?",
    "options": [
      "Súlyozott kódrendszer, mint a bináris.",
      "A szomszédos kódszavak mindig csak egyetlen bitpozícióban térnek el egymástól.",
      "Aritmetikai műveletek végzésére optimalizálták.",
      "Használatával növelhető a pozícióérzékelőkben a hibás állapotok beolvasásának esélye."
    ],
    "correct": [
      1
    ],
    "multi": false
  },
  {
    "id": "osz-2026-3_5",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Digitális technika",
    "prompt": "Melyik logikai áramkör képes megvalósítani bármely logikai függvényt önmagában?",
    "options": [
      "AND",
      "XOR",
      "NAND",
      "NOT",
      "NOR"
    ],
    "correct": [
      2,
      4
    ],
    "multi": true
  },
  {
    "id": "osz-2026-4_5",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Digitális technika",
    "prompt": "Hány különböző állapotot lehet megkülönböztetni 5 bittel?",
    "options": [
      "10",
      "16",
      "32",
      "64"
    ],
    "correct": [
      2
    ],
    "multi": false
  },
  {
    "id": "osz-2026-5_5",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Digitális technika",
    "prompt": "Mi jellemzi az aszinkron szekvenciális hálózatokat a szinkronokkal szemben?",
    "options": [
      "Nincs központi órajelük, az állapotváltásokat a bemenetek megváltozása közvetlenül váltja ki.",
      "Tervezésük bonyolultabb a lehetséges versenyhelyzetek (race condition) és hazárdok miatt.",
      "Mindig lassabbak, mert nem kell megvárniuk a következő órajelet.",
      "Mindig megbízhatóbbak, mint a szinkron hálózatok."
    ],
    "correct": [
      0,
      1
    ],
    "multi": true
  },
  {
    "id": "osz-2026-6_5",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Digitális technika",
    "prompt": "Egy 4 bites, szinkron számláló bemenetére 8 MHz-es órajelet kapcsolunk. Mekkora a frekvencia a legmagasabb helyiértékű (MSB) kimeneten?",
    "options": [
      "8 MHz",
      "4 MHz",
      "2 MHz",
      "0,5 MHz"
    ],
    "correct": [
      3
    ],
    "multi": false
  },
  {
    "id": "osz-2026-7",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Digitális technika",
    "prompt": "Válassza ki a De Morgan-azonosságokat!",
    "options": [
      "A+ B∙C= (A+ B) ∙(A+ C)",
      "A∙B̅ = A̅ + B̅",
      "A∙1 = A",
      "A+ B̅ = A̅ ∙B̅"
    ],
    "correct": [
      1,
      3
    ],
    "multi": true
  },
  {
    "id": "osz-2026-8",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Digitális technika",
    "prompt": "Mi jellemzi a Karnaugh-tábla használatát logikai függvények egyszerűsítésére?",
    "options": [
      "A logikai függvény igazságtáblázatának numerikus listája.",
      "A szomszédos cellák csak egyetlen bemeneti változóban térnek el (Gray-kód szerinti elrendezés).",
      "Az egyszerűsítés az 1-esek (vagy 0-sok) minél nagyobb, kettő hatványú méretű csoportokba foglalásával történik.",
      "Csak kétváltozós függvények egyszerűsítésére alkalmas."
    ],
    "correct": [
      1,
      2
    ],
    "multi": true
  },
  {
    "id": "osz-2026-9",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Digitális technika",
    "prompt": "Mely állítások igazak a JK-típusú flip-flopra?",
    "options": [
      "Nincs tiltott bemeneti állapota, mint az SR tárolónak.",
      "Ha J=1 és K=1, akkor a kimenete minden órajelre állapotot vált (billen).",
      "Ha J=0 és K=0, akkor a kimenete az órajelre megváltozik.",
      "Csak egy bemenete van."
    ],
    "correct": [
      0,
      1
    ],
    "multi": true
  },
  {
    "id": "osz-2026-10",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Digitális technika",
    "prompt": "Mely állítások írják le a TTL és a CMOS logikai kapucsaládok közötti különbséget?",
    "options": [
      "A TTL bipoláris tranzisztorokat, míg a CMOS térvezérlésű (MOS) tranzisztorokat használ.",
      "A CMOS statikus teljesítményfelvétele nagyságrendekkel kisebb.",
      "A TTL általában lassabb kapcsolási sebességgel rendelkezik.",
      "A TTL nagyobb zajtűréssel rendelkezik."
    ],
    "correct": [
      0,
      1
    ],
    "multi": true
  },
  {
    "id": "osz-2026-11",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Digitális technika",
    "prompt": "Mi a fél-összeadó (half-adder) és a teljes-összeadó (full-adder) közötti alapvető különbség?",
    "options": [
      "A fél-összeadó két bitet ad össze, a teljes-összeadó hármat (két bitet és egy átvitelt).",
      "A teljes-összeadónak van átvitel bemenete (carry-in), ami lehetővé teszi több bites összeadók építését.",
      "A fél-összeadónak csak egy kimenete van (összeg), a teljes-összeadónak kettő (összeg, átvitel).",
      "Két fél-összeadóból és egy ÉS kapuból építhető fel egy teljes-összeadó."
    ],
    "correct": [
      0,
      1
    ],
    "multi": true
  },
  {
    "id": "osz-2026-12",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Digitális technika",
    "prompt": "Mely állítások igazak a tri-state (háromállapotú) logikai kapura?",
    "options": [
      "A szokásos 0 és 1 logikai szinteken kívül egy harmadik, nagy impedanciájú („lebegő”) állapottal is rendelkezik.",
      "Lehetővé teszi, hogy több kapu kimenetét fizikailag összekössük egy közös buszra.",
      "A nagy impedanciájú állapotot a tápfeszültség elvételével lehet beállítani.",
      "Csak analóg áramkörökben használatos."
    ],
    "correct": [
      0,
      1
    ],
    "multi": true
  },
  {
    "id": "osz-2026-1_6",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Távközlés és átviteltechnika",
    "prompt": "Egy digitális kommunikációs rendszer 16-QAM modulációt használ 2000 baud (szimbólum/másodperc) szimbólumsebességgel. Mekkora az elérhető bitsebesség (bit/s)?",
    "options": [
      "2 kbps",
      "4 kbps",
      "8 kbps",
      "16 kbps"
    ],
    "correct": [
      2
    ],
    "multi": false
  },
  {
    "id": "osz-2026-2_6",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Távközlés és átviteltechnika",
    "prompt": "Melyik állítás igaz az „aliasing” jelenségre?",
    "options": [
      "A jel amplitúdója a mintavételezés miatt megnő.",
      "Ha a mintavételezési frekvencia alacsonyabb, mint a jel sávszélességének kétszerese, a magasabb frekvenciájú jelösszetevők alacsonyabb frekvenciájúnak „álcázzák” magukat.",
      "A jel helyreállítása után a jel-zaj viszony javul.",
      "Megfelelő aluláteresztő szűrővel a mintavételezés előtt megelőzhető"
    ],
    "correct": [
      1,
      3
    ],
    "multi": true
  },
  {
    "id": "osz-2026-3_6",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Távközlés és átviteltechnika",
    "prompt": "Egy optikai szálon a bemenő teljesítmény 10 mW. A szál végén 5 mW teljesítményt mérünk. Hány decibel (dB) a szakasz csillapítása?",
    "options": [
      "- 3 dB",
      "2 dB",
      "3 dB",
      "5 dB"
    ],
    "correct": [
      2
    ],
    "multi": false
  },
  {
    "id": "osz-2026-4_6",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Távközlés és átviteltechnika",
    "prompt": "Melyek a HDB3 vonali kódolás jellemzői?",
    "options": [
      "A kódolás célja a hosszú „0” sorozatok elkerülése, ezzel biztosítva a vevőoldali órajel-visszaállítást.",
      "Bipoláris szabálysértéseket (bipolar violation, V bit) használ a „0000” szekvenciák helyettesítésére, hogy a jel DC-komponense nulla maradjon.",
      "Minden „1” -es bitet egy felfutó, minden „0” -ás bitet egy lefutó él jelöl.",
      "Kétszeresére növeli a szükséges sávszélességet az NRZ kódhoz képest."
    ],
    "correct": [
      0,
      1
    ],
    "multi": true
  },
  {
    "id": "osz-2026-5_6",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Távközlés és átviteltechnika",
    "prompt": "Egy digitális jel 10⁻⁶ bithibaaránnyal (BER) rendelkezik. Hány hibás bitre számíthatunk átlagosan 1 gigabit (10⁹ bit) adat átvitele során?",
    "options": [
      "1",
      "10",
      "100",
      "1000"
    ],
    "correct": [
      3
    ],
    "multi": false
  },
  {
    "id": "osz-2026-6_6",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Távközlés és átviteltechnika",
    "prompt": "Mely állítások igazak az FDM (Frequency Division Multiplexing) és TDM (Time Division Multiplexing) eljárásokra?",
    "options": [
      "A TDM az analóg, míg az FDM a digitális rendszerekben elterjedtebb.",
      "A TDM-nél az egyes csatornák a teljes sávszélességet használják, de csak rövid időszeletekben.",
      "Az FDM-nél az egyes csatornák folyamatosan használhatnak egy-egy keskenyebb frekvenciasávot.",
      "A hagyományos vezetékes telefonhálózat (POTS) kizárólag FDM technológiát használ."
    ],
    "correct": [
      1,
      2
    ],
    "multi": true
  },
  {
    "id": "osz-2026-7_2",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Távközlés és átviteltechnika",
    "prompt": "Melyek a kromatikus diszperzió összetevői az optikai szálakban?",
    "options": [
      "Módusdiszperzió",
      "Anyagi diszperzió",
      "Hullámvezető-diszperzió",
      "Polarizációs módus diszperzió"
    ],
    "correct": [
      1,
      2
    ],
    "multi": true
  },
  {
    "id": "osz-2026-8_2",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Távközlés és átviteltechnika",
    "prompt": "A Shannon-Hartley tétel alapján mely állítások igazak egy csatorna elméleti maximális kapacitására?",
    "options": [
      "A kapacitás egyenesen arányos a sávszélességgel.",
      "A kapacitás a jel-zaj viszony növelésével növelhető.",
      "A kapacitás nem függ a sávszélességtől.",
      "Végtelen sávszélesség esetén a kapacitás is végtelen, a zajtól függetlenül."
    ],
    "correct": [
      0,
      1
    ],
    "multi": true
  },
  {
    "id": "osz-2026-9_2",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Távközlés és átviteltechnika",
    "prompt": "Mely állítások igazak az szimbólumok közötti iterferenciára (ISI)?",
    "options": [
      "Két különböző csatorna jeleinek egymásra hatása (áthallás).",
      "Az átviteli közeg korlátozott sávszélessége miatti jeltorzulás, ahol egy továbbított szimbólum „belefolyik” a következőbe, megnehezítve a detektálást.",
      "A csatorna nemlineáris viselkedése.",
      "A jel visszaverődése a közegben."
    ],
    "correct": [
      1,
      3
    ],
    "multi": true
  },
  {
    "id": "osz-2026-10_2",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Távközlés és átviteltechnika",
    "prompt": "Melyik állítások írják le helyesen a négypólusok fogalmát és mérését?",
    "options": [
      "A négypólus egy bemeneti és egy kimeneti kapuval (azaz összesen négy csatlakozóval) rendelkező áramköri elem.",
      "Jellemzésére használhatók a bemeneti és kimeneti impedanciák, valamint az átviteli függvények (pl. csillapítás, erősítés).",
      "A négypólus paramétereit egyenfeszültség mellett kell mérni.",
      "A négypólusok mindig passzívak."
    ],
    "correct": [
      0,
      1
    ],
    "multi": true
  },
  {
    "id": "osz-2026-11_2",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Távközlés és átviteltechnika",
    "prompt": "Melyik állítások igazak a szimmetrikus és aszimmetrikus tápvonalakra?",
    "options": [
      "A szimmetrikus tápvonal két vezetője a földhöz képest szimmetrikus potenciálon van.",
      "Az aszimmetrikus tápvonal mindkét vezetője a földpotenciálon van.",
      "A szimmetrikus átvitel jobban elnyomja a közös módusú zavarokat.",
      "A koaxiális kábel szimmetrikus tápvonal."
    ],
    "correct": [
      0,
      2
    ],
    "multi": true
  },
  {
    "id": "osz-2026-12_2",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Távközlés és átviteltechnika",
    "prompt": "Mire szolgál a redundancia a digitális adatátvitelben?",
    "options": [
      "Az átviteli sebesség növelésére.",
      "Hibaészlelés és/vagy hibajavítás lehetővé tételére.",
      "A jel titkosítására.",
      "Az adatok tömörítésére."
    ],
    "correct": [
      1
    ],
    "multi": false
  },
  {
    "id": "osz-2026-1_7",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Távközlés és átviteltechnika",
    "prompt": "Egy európai E1 (PCM) keret 32 db 8 bites időszeletből áll, és másodpercenként 8000 keret kerül továbbításra. Mekkora a teljes bitsebessége?",
    "options": [
      "1,544 Mbit/s",
      "1,920 Mbit/s",
      "2,048 Mbit/s",
      "8,192 Mbit/s"
    ],
    "correct": [
      2
    ],
    "multi": false
  },
  {
    "id": "osz-2026-2_7",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Távközlés és átviteltechnika",
    "prompt": "Melyek az OFDM technológia előnyei, amelyet a 4G/5G és Wi-Fi rendszerek is használnak?",
    "options": [
      "A rendelkezésre álló sávot sok keskeny, egymásra merőleges (ortogonális) segédvivőre osztja.",
      "Rendkívül ellenálló a többutas terjedésből (multipath) adódó torzítással és az interszimbólum interferenciával (ISI) szemben.",
      "Alacsony spektrális hatékonyságot tesz lehetővé.",
      "Egyszerűbb adó- és vevőáramköröket igényel, mint az egyvivős rendszerek."
    ],
    "correct": [
      0,
      1
    ],
    "multi": true
  },
  {
    "id": "osz-2026-3_7",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Távközlés és átviteltechnika",
    "prompt": "Egy 100 km hosszú optikai kábelen a csillapítás 0,2 dB/km. A két végén a csatlakozók egyenként 0,5 dB veszteséget okoznak. Mekkora a teljes szakasz csillapítása?",
    "options": [
      "20 dB",
      "20,5 dB",
      "21 dB",
      "22 dB"
    ],
    "correct": [
      2
    ],
    "multi": false
  },
  {
    "id": "osz-2026-4_7",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Távközlés és átviteltechnika",
    "prompt": "Mely állítások igazak az OSPF és a BGP forgalomirányító protokollok közötti különbségről?",
    "options": [
      "Az OSPF egy belső átjáró protokoll (IGP), amelyet egy autonóm rendszeren (AS) belül használnak.",
      "A BGP egy külső átjáró protokoll (EGP), amelyet autonóm rendszerek között használnak az Interneten.",
      "Az OSPF distance-vector, míg a BGP link-state alapú.",
      "Az OSPF kizárólag az ugrásszámot (hop count) használja metrikaként."
    ],
    "correct": [
      0,
      1
    ],
    "multi": true
  },
  {
    "id": "osz-2026-5_7",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Távközlés és átviteltechnika",
    "prompt": "Egy VLAN-okkal szegmentált hálózatban 5 VLAN található. Hány szórási tartományt (broadcast domain) és hány ütközési tartományt (collision domain) hoztunk létre, ha a hálózat 5 darab 24 portos switchből áll, és minden port foglalt?",
    "options": [
      "1 szórási tartomány, 120 ütközési tartomány",
      "5 szórási tartomány, 5 ütközési tartomány",
      "5 szórási tartomány, 120 ütközési tartomány",
      "1 szórási tartomány, 5 ütközési tartomány"
    ],
    "correct": [
      2
    ],
    "multi": false
  },
  {
    "id": "osz-2026-6_7",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Távközlés és átviteltechnika",
    "prompt": "Mi a VTP (VLAN Trunking Protocol) szerepe és melyik a legbiztonságosabb működési módja egy nagy hálózatban?",
    "options": [
      "A VTP szerver-kliens architektúrában automatikusan szinkronizálja a VLAN információkat a switchek között.",
      "Kliens (client) mód, mert itt hozhatók létre a VLAN-ok.",
      "Szerver (server) mód, mert ez a legbiztonságosabb.",
      "A transzparens mód a legbiztonságosabb, mert a switch továbbítja a VTP hirdetéseket, de nem módosítja a saját VLAN adatbázisát azok alapján."
    ],
    "correct": [
      0,
      3
    ],
    "multi": true
  },
  {
    "id": "osz-2026-7_3",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Távközlés és átviteltechnika",
    "prompt": "Mi a „pointer” (mutató) szerepe az SDH (Synchronous Digital Hierarchy) keretekben?",
    "options": [
      "A hálózat szinkronizációját biztosítja.",
      "A hasznos teher (payload) kezdőpozícióját jelöli ki az átviteli kereten (konténeren) belül.",
      "Lehetővé teszi a pleziokron (majdnem szinkron) jelek rugalmas beillesztését a szinkron keretbe.",
      "Hibajavító kódolást valósít meg."
    ],
    "correct": [
      1,
      2
    ],
    "multi": true
  },
  {
    "id": "osz-2026-8_3",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Távközlés és átviteltechnika",
    "prompt": "Melyek a DWDM (Dense Wavelength Division Multiplexing) rendszerek jellemzői a CWDM- hez (Coarse WDM) képest?",
    "options": [
      "Lényegesen sűrűbb csatornakiosztást használ.",
      "Nagyobb átviteli kapacitást tesz lehetővé ugyanazon a szálon.",
      "Hűtés nélküli, instabil lézereket igényel.",
      "Jellemzően rövidebb távolságok áthidalására használják, mint a CWDM-et."
    ],
    "correct": [
      0,
      1
    ],
    "multi": true
  },
  {
    "id": "osz-2026-9_3",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Távközlés és átviteltechnika",
    "prompt": "Mely állítások igazak az EDFA (Erbium-Doped Fiber Amplifier) működési elvére?",
    "options": [
      "Az elektromos jelet alakítja optikaivá.",
      "Az optikai jelet először elektromossá alakítja, felerősíti, majd visszaalakítja optikaivá.",
      "Egy erbiummal szennyezett optikai szál-darabot egy pumpalézerről gerjesztve, a beérkező optikai jelet közvetlenül, átalakítás nélkül erősíti meg.",
      "Jellemzően a 1550 nm körüli hullámhossztartományban működik hatékonyan."
    ],
    "correct": [
      2,
      3
    ],
    "multi": true
  },
  {
    "id": "osz-2026-10_3",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Távközlés és átviteltechnika",
    "prompt": "Mi a különbség az „upstream” és „downstream” irányok között a HFC hálózatokban?",
    "options": [
      "Nincs különbség, a két irány szimmetrikus.",
      "A downstream a fejállomástól az előfizető felé tartó, jellemzően nagy sávszélességű adatfolyamot jelenti.",
      "Az upstream az előfizetőtől a fejállomás felé tartó, jellemzően kisebb sávszélességű és zajosabb adatfolyam.",
      "A downstream irány frekvenciatartománya alacsonyabb, mint az upstream irány frekvenciatartománya."
    ],
    "correct": [
      1,
      2
    ],
    "multi": true
  },
  {
    "id": "osz-2026-11_3",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Távközlés és átviteltechnika",
    "prompt": "Mi az OLT szerepe egy PON hálózatban?",
    "options": [
      "Az előfizetői oldalon található végberendezés (ONT/ONU).",
      "A szolgáltatói központban elhelyezett központi egység, amely a teljes PON hálózatot vezérli és menedzseli.",
      "Az optikai jelet passzívan szétosztó splitter.",
      "Az OLT osztja ki az időszeleteket az upstream irányú kommunikációhoz."
    ],
    "correct": [
      1,
      3
    ],
    "multi": true
  },
  {
    "id": "osz-2026-12_3",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Távközlés és átviteltechnika",
    "prompt": "Melyik fogalom írja le azt a folyamatot a mobil kommunikációs rendszerekben, amikor egy aktív hívásban lévő felhasználó átlépi az egyik cella határát egy másikba, és a hívás megszakadás nélkül átadódik a másik bázisállomásnak?",
    "options": [
      "Roaming",
      "Handover",
      "Cellaosztás",
      "Frekvencia-újrahasznosítás"
    ],
    "correct": [
      1
    ],
    "multi": false
  },
  {
    "id": "osz-2025-1",
    "years": [
      2025
    ],
    "source": "exam",
    "topic": "Egyenáramú hálózatok",
    "prompt": "Egy Deprez műszer segítségével áramot szeretnénk mérni. A műszeren megengedhető maximális áram 100 μA, 100 mV feszültség mellett. Mekkora söntöt kell használnunk, ha legfeljebb 1 A áramot szeretnénk mérni?",
    "options": [
      "100 mΩ",
      "9999 kΩ",
      "99 mΩ",
      "100 kΩ"
    ],
    "correct": [
      0
    ],
    "multi": false
  },
  {
    "id": "osz-2025-2",
    "years": [
      2025
    ],
    "source": "exam",
    "topic": "Egyenáramú hálózatok",
    "prompt": "380 V feszültségről 8 Ω-os fogyasztót táplálunk. A vezetékpár mindkét vezetékének ellenállása 1 Ω. Mekkora a táplálás hatásfoka?",
    "options": [
      "80 %",
      "90 %",
      "50 %",
      "20 %"
    ],
    "correct": [
      0
    ],
    "multi": false
  },
  {
    "id": "osz-2025-5",
    "years": [
      2025
    ],
    "source": "exam",
    "topic": "Egyenáramú hálózatok",
    "prompt": "Az alábbi adatok alapján határozza meg a telep üresjárási feszültségét és belső ellenállását! A 20 Ω-os üzemi terhelésre 2 A áramot szolgáltat, rövidzárban az áram 10 A-re növekszik.",
    "options": [
      "Uü = 50 V, Rb = 5 Ω",
      "Uü = 100 V, Rb = 10 Ω",
      "Uü = 100 mV, Rb = 20 Ω",
      "Uü = 20 mV, Rb = 20 Ω"
    ],
    "correct": [
      0
    ],
    "multi": false
  },
  {
    "id": "osz-2025-7",
    "years": [
      2025
    ],
    "source": "exam",
    "topic": "Egyenáramú hálózatok",
    "prompt": "Egy feszültségosztó 2 db 2 W terhelhetőségű ellenállásból áll. Az ellenállásértékek: 800 Ω és 200 Ω. Terheletlen állapotban legfeljebb mekkora feszültségre kapcsolható?",
    "options": [
      "100 V",
      "50 V",
      "10 V",
      "40 V"
    ],
    "correct": [
      1
    ],
    "multi": false
  },
  {
    "id": "osz-2025-8",
    "years": [
      2025
    ],
    "source": "exam",
    "topic": "Egyenáramú hálózatok",
    "prompt": "Egy 150 Ω-os és egy 75 Ω-os ellenállás segítségével feszültségosztót állítunk elő. Mekkora ellenállással kell terhelni a 150 Ω-os ellenállást, hogy a terhelésen maximális teljesítmény jelenjen meg?",
    "options": [
      "150 Ω",
      "225 Ω",
      "75 Ω",
      "50 Ω"
    ],
    "correct": [
      3
    ],
    "multi": false
  },
  {
    "id": "osz-2025-1_2",
    "years": [
      2025
    ],
    "source": "exam",
    "topic": "Váltakozóáramú hálózatok",
    "prompt": "Egy soros RLC kör ohmos vesztesége 40 Ω, kapacitív reaktanciája -80 Ω, induktív reaktanciája 50 Ω. Számítsa ki a kör impedanciájának nagyságát és adja meg a jellegét.",
    "options": [
      "50 Ω, kapacitív",
      "100 Ω, kapacitív",
      "100 Ω, induktív",
      "50 Ω, induktív"
    ],
    "correct": [
      0
    ],
    "multi": false
  },
  {
    "id": "osz-2025-2_2",
    "years": [
      2025
    ],
    "source": "exam",
    "topic": "Váltakozóáramú hálózatok",
    "prompt": "Egy valóságos tekercs soros veszteségi ellenállása 5 Ω, induktív reaktanciája 200 Ω. Határozza meg a jósági tényezőt!",
    "options": [
      "400",
      "1000 Ω2",
      "0,025",
      "40"
    ],
    "correct": [
      3
    ],
    "multi": false
  },
  {
    "id": "osz-2025-3",
    "years": [
      2025
    ],
    "source": "exam",
    "topic": "Váltakozóáramú hálózatok",
    "prompt": "Egy valóságos tekercs jósági tényezője 100, soros veszteségi ellenállása 10 Ω. Határozza meg a párhuzamos veszteségi ellenállást!",
    "options": [
      "10 mΩ",
      "100 kΩ",
      "1 kΩ",
      "0,1Ω"
    ],
    "correct": [
      1
    ],
    "multi": false
  },
  {
    "id": "osz-2025-4",
    "years": [
      2025
    ],
    "source": "exam",
    "topic": "Váltakozóáramú hálózatok",
    "prompt": "Egy párhuzamos rezgőkör kapacitása 100 pF, rezonancia frekvenciája 4,5 MHz. Határozza meg az induktív reaktanciát rezonancián!",
    "options": [
      "- 270 Ω",
      "- 354 Ω",
      "354 Ω",
      "270 Ω"
    ],
    "correct": [
      2
    ],
    "multi": false
  },
  {
    "id": "osz-2025-5_2",
    "years": [
      2025
    ],
    "source": "exam",
    "topic": "Váltakozóáramú hálózatok",
    "prompt": "Mekkora a feszültség a 15 μF-os kondenzátor és a 3 H induktivitású, 30 Ω veszteségi ellenállású tekercs soros kapcsolásán, ha az áram 0,8 A, a frekvencia pedig 50 Hz?",
    "options": [
      "585 V",
      "400 V",
      "325 V",
      "230 V"
    ],
    "correct": [
      0
    ],
    "multi": false
  },
  {
    "id": "osz-2025-6",
    "years": [
      2025
    ],
    "source": "exam",
    "topic": "Váltakozóáramú hálózatok",
    "prompt": "Egy 220 V, 50 Hz-ről üzemelő villamos motor felvett hatásos teljesítménye 440 W, teljesítménytényezője 0,8. Milyen értékűre javul a teljesítménytényező, ha a motorral egy 8 μF-os kondenzátort kapcsolunk párhuzamosan?",
    "options": [
      "0,75",
      "0,85",
      "0,9",
      "1"
    ],
    "correct": [
      2
    ],
    "multi": false
  },
  {
    "id": "osz-2025-7_2",
    "years": [
      2025
    ],
    "source": "exam",
    "topic": "Váltakozóáramú hálózatok",
    "prompt": "Egy párhuzamos RLC kör rezonancia frekvencián helyettesíthető egy rövidzárral.",
    "options": [
      "Igaz",
      "Hamis"
    ],
    "correct": [
      1
    ],
    "multi": false
  },
  {
    "id": "osz-2025-8_2",
    "years": [
      2025
    ],
    "source": "exam",
    "topic": "Váltakozóáramú hálózatok",
    "prompt": "Az előállított váltakozó feszültséget transzformátorok segítségével magas feszültségre transzformálják. Ennek oka, hogy a művelet során az áram lecsökken, így a szállítás során a vezeték vesztesége is csökken.",
    "options": [
      "Igaz",
      "Hamis"
    ],
    "correct": [
      0
    ],
    "multi": false
  },
  {
    "id": "osz-2025-1_3",
    "years": [
      2025
    ],
    "source": "exam",
    "topic": "Elektronikai alapkapcsolások",
    "prompt": "Jelölje be, hogy mely állítások igazak a közös kollektoros alapkapcsolásra!",
    "options": [
      "A tranzisztort szaturációs tartományban használja",
      "Szokásos elnevezése az emitterkövető kapcsolás",
      "Nyílt hurkú erősítése ideális esetben végtelen",
      "Erősítése 0 dB alatti"
    ],
    "correct": [
      1,
      3
    ],
    "multi": true
  },
  {
    "id": "osz-2025-2_3",
    "years": [
      2025
    ],
    "source": "exam",
    "topic": "Elektronikai alapkapcsolások",
    "prompt": "A közös bázisú alapkapcsolás előnye a magas felső határfrekvencia, így nagy sávszélességű erősítő alakítható ki belőle.",
    "options": [
      "Igaz",
      "Hamis"
    ],
    "correct": [
      0
    ],
    "multi": false
  },
  {
    "id": "osz-2025-4_2",
    "years": [
      2025
    ],
    "source": "exam",
    "topic": "Elektronikai alapkapcsolások",
    "prompt": "Negatív visszacsatolás hatására az erősítés drasztikusan megnő, ezért komparátor alapkapcsolás kialakításakor alkalmazzuk.",
    "options": [
      "Igaz",
      "Hamis"
    ],
    "correct": [
      1
    ],
    "multi": false
  },
  {
    "id": "osz-2025-7_3",
    "years": [
      2025
    ],
    "source": "exam",
    "topic": "Elektronikai alapkapcsolások",
    "prompt": "Válassza ki az igaz állításokat!",
    "options": [
      "Az ábrán egy Graetz híd (is) megtalálható.",
      "Az ábrán egy 1F2U2Ü (egyfázisú, kétutas, kétütemű) egyenirányító látható.",
      "A pufferkondenzátor veszteségei miatt a terhelésen megjelenő jel maximuma kisebb, mint a bemeneti jel csúcsértéke.",
      "Ha U2 tisztán szinuszos nem nulla feszültség, akkor Rt-n nulla középértékű jel jelenik meg."
    ],
    "correct": [
      0,
      1
    ],
    "multi": true
  },
  {
    "id": "osz-2025-8_3",
    "years": [
      2025
    ],
    "source": "exam",
    "topic": "Elektronikai alapkapcsolások",
    "prompt": "A kapcsolóüzemű tápegységek kisebb helyet foglalnak és nagyobb hatásfokkal működnek, mint a lineáris tápegységek.",
    "options": [
      "Igaz",
      "Hamis"
    ],
    "correct": [
      0
    ],
    "multi": false
  },
  {
    "id": "osz-2025-1_4",
    "years": [
      2025
    ],
    "source": "exam",
    "topic": "Műveleti erősítők",
    "prompt": "Válassza ki az alábbiak közül az ideális műveleti erősítő tulajdonságait!",
    "options": [
      "Nyílt hurkú erősítése végtelen",
      "Bemeneti ellenállása zérus",
      "Kimeneti ellenállása zérus",
      "Kimeneti árama megegyezik az invertáló és nem invertáló bemenetek áramainak összegével"
    ],
    "correct": [
      0,
      2
    ],
    "multi": true
  },
  {
    "id": "osz-2025-3_2",
    "years": [
      2025
    ],
    "source": "exam",
    "topic": "Műveleti erősítők",
    "prompt": "A negatív visszacsatolás hatására a műveleti erősítő erősítése mindig csökken.",
    "options": [
      "Igaz",
      "Hamis"
    ],
    "correct": [
      0
    ],
    "multi": false
  },
  {
    "id": "osz-2025-4_3",
    "years": [
      2025
    ],
    "source": "exam",
    "topic": "Műveleti erősítők",
    "prompt": "Egy műveleti erősítő nyílt hurkú erősítése 100 dB, felső határfrekvenciája 10 Hz. Visszacsatolás segítségével az erősítését 26 dB-re csökkentjük. Mekkora lesz a felső határfrekvenciája a visszacsatolt erősítőnek?",
    "options": [
      "2,6 Hz",
      "0,002 Hz",
      "50000 Hz",
      "38,46 Hz"
    ],
    "correct": [
      2
    ],
    "multi": false
  },
  {
    "id": "osz-2025-5_3",
    "years": [
      2025
    ],
    "source": "exam",
    "topic": "Műveleti erősítők",
    "prompt": "Határozza meg az uki/ug hányados értékét sávközépi frekvencián! Adatok: R1=30 kΩ; R2=150 kΩ; Rg = 5 kΩ",
    "options": [
      "6",
      "5",
      "- 5",
      "- 6"
    ],
    "correct": [
      1
    ],
    "multi": false
  },
  {
    "id": "osz-2025-1_5",
    "years": [
      2025
    ],
    "source": "exam",
    "topic": "Digitális technika",
    "prompt": "Válassza ki a hibás Boole-algebrai azonosságot!",
    "options": [
      "A∙B= B∙A",
      "A∙(B+ C) = A∙B+ A∙C",
      "A∙(A+ B) = A",
      "A+ (B∙C) = (B+ C) ∙(A+ C)"
    ],
    "correct": [
      3
    ],
    "multi": false
  },
  {
    "id": "osz-2025-2_4",
    "years": [
      2025
    ],
    "source": "exam",
    "topic": "Digitális technika",
    "prompt": "Válassza ki a helyes De Morgan azonosságokat!",
    "options": [
      "A∙B̅ = A̅ + B̅",
      "A∙B̅ = A̅ ∙B̅",
      "A+ B̅ = A̅ ∙B̅",
      "A+ B̅ = A̅ + B̅"
    ],
    "correct": [
      0,
      2
    ],
    "multi": true
  },
  {
    "id": "osz-2025-3_3",
    "years": [
      2025
    ],
    "source": "exam",
    "topic": "Digitális technika",
    "prompt": "Válassza ki a 19210 tízes számrendszerbeli szám bináris (kettes számrendszerbeli) megfelelőjét!",
    "options": [
      "0011000000",
      "1100000001",
      "0000110000",
      "0001010001"
    ],
    "correct": [
      0
    ],
    "multi": false
  },
  {
    "id": "osz-2025-4_4",
    "years": [
      2025
    ],
    "source": "exam",
    "topic": "Digitális technika",
    "prompt": "Melyik negatív számábrázolási technika eredményez matematikailag is helyes (például kivonásra alkalmas) negatív számot?",
    "options": [
      "Inverziós",
      "Egyes komplemens",
      "Kettes komplemens",
      "Előjelbites"
    ],
    "correct": [
      2
    ],
    "multi": false
  },
  {
    "id": "osz-2025-5_4",
    "years": [
      2025
    ],
    "source": "exam",
    "topic": "Digitális technika",
    "prompt": "Az alábbi kódok közül melyikre igaz, hogy a Hamming távolsága egységnyi?",
    "options": [
      "ASCII",
      "Gray",
      "Johnson",
      "Aiken"
    ],
    "correct": [
      1
    ],
    "multi": false
  },
  {
    "id": "osz-2025-6_2",
    "years": [
      2025
    ],
    "source": "exam",
    "topic": "Digitális technika",
    "prompt": "A konjunktív és diszjunktív algebrai alakok egymásba átvihetők és önmagukban teljesen alkalmasak a logikai függvények ábrázolására.",
    "options": [
      "Igaz",
      "Hamis"
    ],
    "correct": [
      0
    ],
    "multi": false
  },
  {
    "id": "osz-2025-8_4",
    "years": [
      2025
    ],
    "source": "exam",
    "topic": "Digitális technika",
    "prompt": "Válassza ki a helyes diszjunktív logikai alakot! f(x, y, z) = x̅ ∙y̅ ∙z̅ + x̅ ∙y∙z̅ + x∙y̅ ∙z̅ + x∙y∙z̅ + x∙y∙z",
    "options": [
      "f(x, y, z) = x∙y+ z̅",
      "f(x, y, z) = y̅ ∙z+ x",
      "f(x, y, z) = x∙y+ x̅ ∙z̅ + x∙z̅",
      "f(x, y, z) = x∙y+ y̅ ∙z̅ + y∙z̅"
    ],
    "correct": [
      0
    ],
    "multi": false
  },
  {
    "id": "osz-2025-9",
    "years": [
      2025
    ],
    "source": "exam",
    "topic": "Digitális technika",
    "prompt": "Az alábbiak közül melyik hazárdok nem fordulhatnak elő egy kétszintű hálózatban?",
    "options": [
      "Funkcionális hazárd",
      "Statikus hazárd",
      "Dinamikus hazárd",
      "Kritikus versenyhelyzet"
    ],
    "correct": [
      2,
      3
    ],
    "multi": true
  },
  {
    "id": "osz-2025-10",
    "years": [
      2025
    ],
    "source": "exam",
    "topic": "Digitális technika",
    "prompt": "Válassza ki az alábbiak közül a kombinációs hálózatok tervezésénél használt minimalizációs eljárásokat!",
    "options": [
      "Paul-Unger eljárás",
      "Veich-Karnaugh módszer",
      "Quine - McCluskey algoritmus",
      "Lépcsős tábla módszer"
    ],
    "correct": [
      1,
      2
    ],
    "multi": true
  },
  {
    "id": "osz-2025-1_6",
    "years": [
      2025
    ],
    "source": "exam",
    "topic": "Távközlés és átviteltechnika",
    "prompt": "Válassza ki a helyes állításokat!",
    "options": [
      "Periodikus jelek spektruma is periodikus",
      "Periodikus jelek spektruma diszkrét",
      "Aperiodikus jelek spektruma periodikus",
      "Aperiodikus jelek spektruma folytonos"
    ],
    "correct": [
      1,
      3
    ],
    "multi": true
  },
  {
    "id": "osz-2025-2_5",
    "years": [
      2025
    ],
    "source": "exam",
    "topic": "Váltakozóáramú hálózatok",
    "prompt": "Egy négyszögjel maximális értéke 5V, minimális értéke -5V, kitöltési tényezője 75%. Adja meg a jel effektív értékét!",
    "options": [
      "7,5V",
      "5V",
      "4,33V",
      "-5V"
    ],
    "correct": [
      1
    ],
    "multi": false
  },
  {
    "id": "osz-2025-3_4",
    "years": [
      2025
    ],
    "source": "exam",
    "topic": "Távközlés és átviteltechnika",
    "prompt": "Jelölje meg a másodlagos vezetékparamétereket!",
    "options": [
      "Hullámimpedancia",
      "Hurokellenállás",
      "Induktivitás",
      "Terjedési állandó"
    ],
    "correct": [
      0,
      3
    ],
    "multi": true
  },
  {
    "id": "osz-2025-4_5",
    "years": [
      2025
    ],
    "source": "exam",
    "topic": "Távközlés és átviteltechnika",
    "prompt": "Válassza ki, hogy mi a feltétele a reflexiómentes átvitelnek!",
    "options": [
      "A vezetéket a hullámimpedanciának megfelelő terheléssel kell lezárni",
      "A vezetéket szakadással kell lezárni",
      "A vezetéket rövidzárral kell lezárni",
      "A vezetéket 50Ω-os ellenállással kell lezárni"
    ],
    "correct": [
      0
    ],
    "multi": false
  },
  {
    "id": "osz-2025-5_5",
    "years": [
      2025
    ],
    "source": "exam",
    "topic": "Távközlés és átviteltechnika",
    "prompt": "Statisztikai elemzések alapján az angol nyelvben az „E” betű fordul elő a leggyakrabban, p=0,1073 valószínűséggel. Hány bit az információtartalma egy „E” betűnek?",
    "options": [
      "3,22",
      "2",
      "8",
      "1"
    ],
    "correct": [
      0
    ],
    "multi": false
  },
  {
    "id": "osz-2025-6_3",
    "years": [
      2025
    ],
    "source": "exam",
    "topic": "Távközlés és átviteltechnika",
    "prompt": "Egy 10 dBm teljesítményű forrás által előállított jelet egy 40-szeres teljesítményerősítésű erősítővel felerősítünk, majd az átvitel során használt vezeték 6 dB-es csillapítása után mérjük a teljesítményét. Mekkora teljesítményt mérünk dBm-ben kifejezve?",
    "options": [
      "44 dBm",
      "56 dBm",
      "20 dBm",
      "26 dBm"
    ],
    "correct": [
      2
    ],
    "multi": false
  },
  {
    "id": "osz-2025-7_4",
    "years": [
      2025
    ],
    "source": "exam",
    "topic": "Távközlés és átviteltechnika",
    "prompt": "Válassza ki az alábbi tömörítő eljárások közül a veszteségmentes tömörítést!",
    "options": [
      "JPEG",
      "RAR",
      "ZIP",
      "MP3"
    ],
    "correct": [
      1,
      2
    ],
    "multi": true
  },
  {
    "id": "osz-2025-8_5",
    "years": [
      2025
    ],
    "source": "exam",
    "topic": "Váltakozóáramú hálózatok",
    "prompt": "Egy ideális távvezeték kilométerenkénti induktivitása 2,2 mH/km, kapacitása 6 nF/km. Mekkora a vezeték hullámimpedanciája?",
    "options": [
      "50Ω",
      "600Ω",
      "75Ω",
      "100Ω"
    ],
    "correct": [
      1
    ],
    "multi": false
  },
  {
    "id": "osz-2025-9_2",
    "years": [
      2025
    ],
    "source": "exam",
    "topic": "Távközlés és átviteltechnika",
    "prompt": "Mekkora az 1 dBu feszültségszint viszonyítási alapja?",
    "options": [
      "1 mV",
      "1 V",
      "775 mV",
      "50 mV"
    ],
    "correct": [
      2
    ],
    "multi": false
  },
  {
    "id": "osz-2025-1_7",
    "years": [
      2025
    ],
    "source": "exam",
    "topic": "Távközlés és átviteltechnika",
    "prompt": "Válassza ki az alábbiak közül azt a két alkalmazást, ahol a legkisebb jitter elfogadható!",
    "options": [
      "Videó stream",
      "VoIP",
      "Böngészés",
      "Online játék"
    ],
    "correct": [
      1,
      3
    ],
    "multi": true
  },
  {
    "id": "osz-2025-2_6",
    "years": [
      2025
    ],
    "source": "exam",
    "topic": "Távközlés és átviteltechnika",
    "prompt": "Válassza ki az alábbiak közül azt az eljárást, ami képes hiba javítására!",
    "options": [
      "Paritás bit alkalmazása",
      "Gray-kód alkalmazása",
      "Reed-Solomon-kód alkalmazása",
      "Johnson-kód alkalmazása"
    ],
    "correct": [
      2
    ],
    "multi": false
  },
  {
    "id": "osz-2025-3_5",
    "years": [
      2025
    ],
    "source": "exam",
    "topic": "Távközlés és átviteltechnika",
    "prompt": "Válassza ki az alábbi dinamikus forgalomirányító protokollok közül a kapcsolatállapot- alapú (link state) algoritmuson alapuló protokollokat!",
    "options": [
      "IS-IS",
      "RIP",
      "OSPF",
      "IGRP"
    ],
    "correct": [
      0,
      2
    ],
    "multi": true
  },
  {
    "id": "osz-2025-4_6",
    "years": [
      2025
    ],
    "source": "exam",
    "topic": "Távközlés és átviteltechnika",
    "prompt": "Az alábbi IP címek közül melyek használhatók link-local címként?",
    "options": [
      "10.0.5.10/8",
      "169.254.5.10/16",
      "fe80:20:2/10",
      "::1/128"
    ],
    "correct": [
      1,
      2
    ],
    "multi": true
  },
  {
    "id": "osz-2025-5_6",
    "years": [
      2025
    ],
    "source": "exam",
    "topic": "Távközlés és átviteltechnika",
    "prompt": "Minek a rövidítése a CWDM?",
    "options": [
      "Complex WAN Division Method",
      "Clear Wireless Distance Meter",
      "Coarse Wavelength Division Multiplexing",
      "Casual Wide Distance Measurement"
    ],
    "correct": [
      2
    ],
    "multi": false
  },
  {
    "id": "osz-2025-6_4",
    "years": [
      2025
    ],
    "source": "exam",
    "topic": "Távközlés és átviteltechnika",
    "prompt": "Egy átviteli csatorna sávszélessége 3 kHz. A csatornán a jel-zaj viszony 30 dB. Megközelítőleg mekkora a csatorna kapacitása?",
    "options": [
      "60 kbit/s",
      "3 Mbit/s",
      "30 kbit/s",
      "60 bit/s"
    ],
    "correct": [
      2
    ],
    "multi": false
  },
  {
    "id": "osz-2025-7_5",
    "years": [
      2025
    ],
    "source": "exam",
    "topic": "Távközlés és átviteltechnika",
    "prompt": "Válassza ki az alábbiak közül a PCM keret speciális időréseit!",
    "options": [
      "Beszédcsatorna időrése",
      "Jelzési időrés",
      "Videó csatorna időrése",
      "Szinkronizációs időrés"
    ],
    "correct": [
      1,
      3
    ],
    "multi": true
  },
  {
    "id": "osz-2025-8_6",
    "years": [
      2025
    ],
    "source": "exam",
    "topic": "Távközlés és átviteltechnika",
    "prompt": "Válassza ki a PPP azonosítási protokolljait!",
    "options": [
      "PAP",
      "WPA2",
      "AES",
      "CHAP"
    ],
    "correct": [
      0,
      3
    ],
    "multi": true
  },
  {
    "id": "osz-2025-9_3",
    "years": [
      2025
    ],
    "source": "exam",
    "topic": "Távközlés és átviteltechnika",
    "prompt": "Mi jellemző a szövevényes hálózatra?",
    "options": [
      "Könnyen vezérelhető",
      "Tartalékolási megoldást kínál",
      "Alacsony a kiépítési költsége",
      "Redundáns"
    ],
    "correct": [
      1,
      3
    ],
    "multi": true
  },
  {
    "id": "osz-2025-10_2",
    "years": [
      2025
    ],
    "source": "exam",
    "topic": "Távközlés és átviteltechnika",
    "prompt": "Mitől függ a numerikus apertúra egy optikai szál esetén?",
    "options": [
      "A köpeny törésmutatójától",
      "A módusok számától",
      "A jel frekvenciájától",
      "A mag törésmutatójától"
    ],
    "correct": [
      0,
      3
    ],
    "multi": true
  },
  {
    "id": "osz-2024-2",
    "years": [
      2024
    ],
    "source": "exam",
    "topic": "IT alapok és biztonság",
    "prompt": "Milyen típusú ROM-ot lehet csak egyszer programozni?",
    "options": [
      "EEPROM",
      "EPROM",
      "PROM",
      "ROM"
    ],
    "correct": [
      2
    ],
    "multi": false
  },
  {
    "id": "osz-2024-3",
    "years": [
      2024
    ],
    "source": "exam",
    "topic": "IT alapok és biztonság",
    "prompt": "Mi a jellemzője egy számítógép esetében az üzem közben cserélhető (hot-swappable) meghajtónak?",
    "options": [
      "Ezek a meghajtók energia nélkül is működhetnek",
      "A meghajtó cseréje előtt ki kell kapcsolni a számítógépet",
      "Üzem közben nem termel hőt",
      "A számítógép kikapcsolása nélkül csatlakoztatható, vagy válaszható le a meghajtó"
    ],
    "correct": [
      3
    ],
    "multi": false
  },
  {
    "id": "osz-2024-4",
    "years": [
      2024
    ],
    "source": "exam",
    "topic": "IT alapok és biztonság",
    "prompt": "Melyik eszköz alkalmas merevlemez partíció létrehozására?",
    "options": [
      "Lemezkezelés",
      "Format",
      "Chkdsk",
      "Defrag"
    ],
    "correct": [
      0
    ],
    "multi": false
  },
  {
    "id": "osz-2024-5",
    "years": [
      2024
    ],
    "source": "exam",
    "topic": "IT alapok és biztonság",
    "prompt": "Hány FireWire eszközt tud kezelni egy FireWire port?",
    "options": [
      "12",
      "25",
      "63",
      "54"
    ],
    "correct": [
      2
    ],
    "multi": false
  },
  {
    "id": "osz-2024-6",
    "years": [
      2024,
      2022
    ],
    "source": "exam",
    "topic": "IT alapok és biztonság",
    "prompt": "Melyik RAM modult tervezték a laptopok számára?",
    "options": [
      "SRAM",
      "SODIMM",
      "DIMM",
      "SIMM"
    ],
    "correct": [
      1
    ],
    "multi": false
  },
  {
    "id": "osz-2024-7",
    "years": [
      2024
    ],
    "source": "exam",
    "topic": "IT alapok és biztonság",
    "prompt": "Amikor egy felhasználó változtatásokat hajt végre a Windows beállításaiban, hol tárolódnak ezek a módosítások?",
    "options": [
      "A boot.ini fájlban",
      "A win.ini fájlban",
      "Vezérlőpultban",
      "A rendszerleíró adatbázisban"
    ],
    "correct": [
      3
    ],
    "multi": false
  },
  {
    "id": "osz-2024-8",
    "years": [
      2024
    ],
    "source": "exam",
    "topic": "IT alapok és biztonság",
    "prompt": "Mekkora maximális átviteli sebesség érhető el egy Cat6-os osztályú kábellel?",
    "options": [
      "10 Mbps",
      "300 Mbps",
      "1 Gbps",
      "100 Mbps"
    ],
    "correct": [
      2
    ],
    "multi": false
  },
  {
    "id": "osz-2024-9",
    "years": [
      2024
    ],
    "source": "exam",
    "topic": "IT alapok és biztonság",
    "prompt": "Melyik hálózattípus nyújt szolgáltatásokat egy épületen vagy telephelyen belül lévő, közös irányítás alatt álló szervezet számára?",
    "options": [
      "WAN",
      "PAN",
      "LAN",
      "MAN"
    ],
    "correct": [
      2
    ],
    "multi": false
  },
  {
    "id": "osz-2024-10",
    "years": [
      2024,
      2022
    ],
    "source": "exam",
    "topic": "IT alapok és biztonság",
    "prompt": "Egy vállalat 4 telephellyel rendelkezik. A 4 forgalomirányítót az útvonaltartalékolás céljából teljes szövevényes (full mesh) hálózatba kell kötni. Hány összeköttetés szükséges ehhez?",
    "options": [
      "4",
      "7",
      "5",
      "6"
    ],
    "correct": [
      3
    ],
    "multi": false
  },
  {
    "id": "osz-2024-11",
    "years": [
      2024
    ],
    "source": "exam",
    "topic": "IT alapok és biztonság",
    "prompt": "Melyik protokollok működnek az OSI modell alkalmazási rétegében?",
    "options": [
      "SFTP",
      "UDP",
      "ICMP",
      "IMAP"
    ],
    "correct": [
      0,
      3
    ],
    "multi": true
  },
  {
    "id": "osz-2024-12",
    "years": [
      2024
    ],
    "source": "exam",
    "topic": "IT alapok és biztonság",
    "prompt": "Mekkora a Class 2 Bluetooth átvitel maximális hatótávolsága?",
    "options": [
      "1 m",
      "100 m",
      "10 m",
      "1 cm"
    ],
    "correct": [
      2
    ],
    "multi": false
  },
  {
    "id": "osz-2024-13",
    "years": [
      2024,
      2022
    ],
    "source": "exam",
    "topic": "IT alapok és biztonság",
    "prompt": "Az alábbiak közül melyik belső laptop összetevőt lehet üzem közben is eltávolítani, vagy csatlakoztatni?",
    "options": [
      "CPU",
      "LCD képernyő",
      "Optikai meghajtó",
      "RAM"
    ],
    "correct": [
      2
    ],
    "multi": false
  },
  {
    "id": "osz-2024-14",
    "years": [
      2024,
      2022
    ],
    "source": "exam",
    "topic": "IT alapok és biztonság",
    "prompt": "Melyik állítás írja le a legtöbb mobil eszközön elérhető repülő módot (Airplane Mode)?",
    "options": [
      "Kikapcsolja a készülék mobilhálózati, Wi-Fi és Bluetooth adó-vevőit",
      "Lezárja az eszközt, így nem tudja használni más, ha ellopják vagy elveszítjük",
      "Lehetővé teszi, hogy az eszköz mobilhálózatok közt barangoljon",
      "Automatikusan lehalkítja az eszköz hangerejét"
    ],
    "correct": [
      0
    ],
    "multi": false
  },
  {
    "id": "osz-2024-15",
    "years": [
      2024
    ],
    "source": "exam",
    "topic": "IT alapok és biztonság",
    "prompt": "Mely állítások igazak a laptopoknál alkalmazott infravörös technológiára?",
    "options": [
      "Az infravörös fény át tud áthatolni szilárd tárgyakon is",
      "Nem szabványosított eljárás",
      "Kis teljesítményű, rövid hatótávolságú, vezeték nélküli megoldás",
      "Az adatok küldése fotodiódákkal, a fogadás LED-ekkel történik"
    ],
    "correct": [
      1,
      2
    ],
    "multi": true
  },
  {
    "id": "osz-2024-16",
    "years": [
      2024,
      2022,
      2018
    ],
    "source": "exam",
    "topic": "IT alapok és biztonság",
    "prompt": "A dot per inch (dpi) mérőszám a nyomtató melyik tulajdonságát jellemzi?",
    "options": [
      "Sebesség",
      "Fenntartási költség",
      "Megbízhatóság",
      "Nyomtatási minőség"
    ],
    "correct": [
      3
    ],
    "multi": false
  },
  {
    "id": "osz-2024-17",
    "years": [
      2024
    ],
    "source": "exam",
    "topic": "IT alapok és biztonság",
    "prompt": "Melyek az operációs rendszer feladatai?",
    "options": [
      "A hardver hozzáférés vezérlése",
      "Alkalmazások vezérlése",
      "Programkód fordítás",
      "Folyamatábra szerkesztés"
    ],
    "correct": [
      0,
      1
    ],
    "multi": true
  },
  {
    "id": "osz-2024-18",
    "years": [
      2024
    ],
    "source": "exam",
    "topic": "IT alapok és biztonság",
    "prompt": "Az alábbi állítások közül melyek egy hardveres nyomtatószerver jellemzői?",
    "options": [
      "A nyomtatásra küldött dokumentumokról másolatot tárol",
      "Szünetmentes tápellátást biztosít a nyomtatók számára",
      "Nyomtatási lehetőséget biztosít a csatlakoztatott kliens számítógépek számára",
      "A nyomtatási feladatokat tárolja, amíg a nyomtató üzemkész nem lesz"
    ],
    "correct": [
      2,
      3
    ],
    "multi": true
  },
  {
    "id": "osz-2024-19",
    "years": [
      2024
    ],
    "source": "exam",
    "topic": "IT alapok és biztonság",
    "prompt": "Milyen típusú támadás során küld a támadó nagyszámú kérést a szervernek több számítógépről, amelyek különböző földrajzi helyeken találhatók? 2 pont",
    "options": [
      "Féreg",
      "Lopakodó vírus",
      "DDoS",
      "Adathalászat"
    ],
    "correct": [
      2
    ],
    "multi": false
  },
  {
    "id": "osz-2024-20",
    "years": [
      2024
    ],
    "source": "exam",
    "topic": "IT alapok és biztonság",
    "prompt": "Melyek a DNS mérgezés jellemzői?",
    "options": [
      "A támadó elfogja a számítógépek közötti kommunikációt",
      "A felhasználó a szabályos webhely helyett egy kalóz oldalra kerülhet",
      "Olyan sok kérést küld a támadó egy rendszer erőforrásai számára, hogy a kért szolgáltatás túlterhelődik",
      "Úgy változtatja meg a DNS bejegyzéseket a rendszeren, hogy egy kalóz szerverre mutassanak"
    ],
    "correct": [
      1,
      3
    ],
    "multi": true
  },
  {
    "id": "osz-2024-1",
    "years": [
      2024
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Melyik a link-local IP cím az alábbiak közül?",
    "options": [
      "FF02::1",
      "FF02::2",
      "fe80::3",
      "::1"
    ],
    "correct": [
      2
    ],
    "multi": false
  },
  {
    "id": "osz-2024-2_2",
    "years": [
      2024
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Hogyan nevezzük azt a hálózatot, amely képes hangot, videót és adatot átvinni ugyanazon a kommunikációs csatornán?",
    "options": [
      "Extranet hálózat",
      "Adattároló hálózat",
      "Konvergens hálózat",
      "Távbeszélő hálózat"
    ],
    "correct": [
      2
    ],
    "multi": false
  },
  {
    "id": "osz-2024-3_2",
    "years": [
      2024
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Melyik logikai cím használatos adatok távoli hálózatba küldésekor?",
    "options": [
      "Cél MAC cím",
      "Forrás IP cím",
      "Cél IP cím",
      "Forrás MAC cím"
    ],
    "correct": [
      2
    ],
    "multi": false
  },
  {
    "id": "osz-2024-4_2",
    "years": [
      2024
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Milyen feladatot hajt végre egy kapcsoló a copy startup-config running-config parancs kiadásakor?",
    "options": [
      "A futó konfigurációs fájlt átmásolja a RAM-ból az NVRAM-ba",
      "A futó konfigurációs fájlt áthelyezi a RAM-ból az NVRAM-ba",
      "Az elmentett konfigurációs fájlt átmásolja az NVRAM-ból a flash memóriába",
      "Az elmentett konfigurációs fájlt átmásolja az NVRAM-ból a RAM-ba"
    ],
    "correct": [
      3
    ],
    "multi": false
  },
  {
    "id": "osz-2024-5_2",
    "years": [
      2024,
      2022
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Milyen célcímet tartalmaz egy ARP kérés keret?",
    "options": [
      "0.0.0.0",
      "255.255.255.255",
      "A cél állomás fizikai címét",
      "FFFF-FFFF-FFFF-FFFF"
    ],
    "correct": [
      3
    ],
    "multi": false
  },
  {
    "id": "osz-2024-6_2",
    "years": [
      2024,
      2022
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Melyik szám vagy számok jelölnek egy socket-et?",
    "options": [
      "8080",
      "198.210.34.255",
      "AA-BB-CC-DD:80",
      "100.34.54.200:21"
    ],
    "correct": [
      3
    ],
    "multi": false
  },
  {
    "id": "osz-2024-7_2",
    "years": [
      2024
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Válassza ki a forgalomirányítóhoz konfigurációs célból történő sávon belüli hozzáférési lehetőségeket!",
    "options": [
      "Console",
      "AUX",
      "Telnet",
      "SSH"
    ],
    "correct": [
      2,
      3
    ],
    "multi": true
  },
  {
    "id": "osz-2024-8_2",
    "years": [
      2024
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Melyik lesz a 192.168.192.128/25 hálózat utolsó állomáscíme?",
    "options": [
      "192.168.192.253",
      "192.168.192.255",
      "192.168.192.254",
      "192.168.192.129"
    ],
    "correct": [
      2
    ],
    "multi": false
  },
  {
    "id": "osz-2024-9_2",
    "years": [
      2024
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Mely forrásokból képes betölteni egy forgalomirányító az IOS-t?",
    "options": [
      "TFTP szerver",
      "NVRAM",
      "Flash memória",
      "ROM"
    ],
    "correct": [
      0,
      2
    ],
    "multi": true
  },
  {
    "id": "osz-2024-10_2",
    "years": [
      2024
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Mennyi állomáscím van azon az alhálózaton, amelynek az első kiosztható címe a 172.16.0.1 és a szórási címe a 172.16.3.255?",
    "options": [
      "1022",
      "1023",
      "1024",
      "2046"
    ],
    "correct": [
      0
    ],
    "multi": false
  },
  {
    "id": "osz-2024-11_2",
    "years": [
      2024
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Mely állítások igazak egy „C” osztályú IPv4-es címre?",
    "options": [
      "Az első oktet hálózati cím, a másik 3 állomások címzésére használható",
      "Alapértelmezett alhálózati maszkja: 255.255.255.0",
      "Alapértelmezett alhálózati maszkja: 255.255.0.0",
      "Az első három oktet hálózati cím, az utolsó pedig állomások címzésére használható"
    ],
    "correct": [
      1,
      3
    ],
    "multi": true
  },
  {
    "id": "osz-2024-12_2",
    "years": [
      2024,
      2022
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Milyen sorrendben zajlik a DHCP-üzenetváltás a kliens és a szerver között, ha egy új számítógépet kötünk be a hálózatba?",
    "options": [
      "DHCPDISCOVER, DHCPOFFER, DHCPREQUEST, DHCPACK",
      "DHCPDISCOVER, DHCPREQUEST, DHCPOFFER, DHCPACK",
      "DHCPDISCOVER, DHSCPACK, DHCPREQUEST, DHCPOFFER",
      "DHCPDISCOVER, DHCPREQUEST, DHCPACK, DHCPOFFER"
    ],
    "correct": [
      0
    ],
    "multi": false
  },
  {
    "id": "osz-2024-13_2",
    "years": [
      2024
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Melyik parancs segítségével lehet manuálisan lekérdezni egy DNS-szervertől egy adott állomásnévhez tartozó IP-címet?",
    "options": [
      "Tracert",
      "Ping",
      "Ipconfig /displaydns",
      "Nslookup"
    ],
    "correct": [
      3
    ],
    "multi": false
  },
  {
    "id": "osz-2024-14_2",
    "years": [
      2024
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Melyik alkalmazási rétegbeli protokollt használja egy kliens levelek elküldésére a levelezőszervernek?",
    "options": [
      "POP",
      "IMAP",
      "SMTP",
      "SNMP"
    ],
    "correct": [
      2
    ],
    "multi": false
  },
  {
    "id": "osz-2024-15_2",
    "years": [
      2024
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Milyen statikus útvonalat állítunk be akkor, amikor csak a következő ugrás IP-címét adjuk meg?",
    "options": [
      "Rekurzív statikus útvonal",
      "Közvetlenül csatlakoztatott statikus útvonal",
      "Teljesen meghatározott statikus útvonal",
      "Lebegő statikus útvonal"
    ],
    "correct": [
      0
    ],
    "multi": false
  },
  {
    "id": "osz-2024-16_2",
    "years": [
      2024,
      2020
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Mi az a szuperhálózat?",
    "options": [
      "Olyan hálózat, amely privát és nyilvános címeket is tartalmaz",
      "Több osztály alapú IP-hálózat összegzése egyetlen IP-címtartománnyá",
      "Az alapértelmezett útvonal hálózata",
      "Egy ISP által kezelt, nem összefüggő hálózatok összessége"
    ],
    "correct": [
      1
    ],
    "multi": false
  },
  {
    "id": "osz-2024-17_2",
    "years": [
      2024,
      2022
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Mely állítás(ok) igaz(ak) a dinamikus OSPF forgalomirányító protokollra?",
    "options": [
      "Osztály nélküli protokoll",
      "Rendszeres időközönként küldi szomszédainak a frissítéseket",
      "A frissítések küldéséhez csoportos címzést használ",
      "Távolságvektor alapú protokoll"
    ],
    "correct": [
      0,
      2
    ],
    "multi": true
  },
  {
    "id": "osz-2024-18_2",
    "years": [
      2024
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Melyek a dinamikus forgalomirányító protokollok feladatai?",
    "options": [
      "A hálózat felderítése",
      "A hálózati rendszergazda által megadott útvonal használata",
      "Az irányítótáblák karbantartása",
      "Alacsony forgalomirányító terhelés biztosítása"
    ],
    "correct": [
      0,
      2
    ],
    "multi": true
  },
  {
    "id": "osz-2024-19_2",
    "years": [
      2024,
      2022
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Milyen módszer használatával küldi el a bejövő csomagokat egy PAT-ot használó forgalomirányító a megfelelő belső állomásnak?",
    "options": [
      "A bejövő csomag TCP vagy UDP forrás portszámát használja",
      "A bejövő csomag forrás IP-címét használja",
      "A bejövő csomag TCP vagy UDP cél portszámát használja",
      "A bejövő csomag cél IP-címét használja"
    ],
    "correct": [
      2
    ],
    "multi": false
  },
  {
    "id": "osz-2024-20_2",
    "years": [
      2024
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Mi az előnye a statikus forgalomirányításnak a dinamikus forgalomirányító protokollokkal szemben?",
    "options": [
      "Nagyobb sávszélességet foglalnak az üzenetek",
      "Kisebb az erőforrásigénye (RAM, CPU)",
      "Biztonságosabban kezeli az irányítási frissítéséket",
      "Aktívan keres új útvonalakat, ha a jelenlegi elérhetetlen lesz"
    ],
    "correct": [
      1
    ],
    "multi": false
  },
  {
    "id": "osz-2024-1_2",
    "years": [
      2024
    ],
    "source": "exam",
    "topic": "Egyenáramú hálózatok",
    "prompt": "Mekkora az U2 feszültség maximális értéke? 5 kΩ 4 kΩ U = 48 V U2 1 kΩ",
    "options": [
      "4,8 V",
      "12 V",
      "24 V",
      "48 V"
    ],
    "correct": [
      2
    ],
    "multi": false
  },
  {
    "id": "osz-2024-4_3",
    "years": [
      2024
    ],
    "source": "exam",
    "topic": "Egyenáramú hálózatok",
    "prompt": "Egy 100 mV végkitérésű alapműszer méréshatárát 100 V-ra akarjuk kiterjeszteni. Mekkora előtétellenállásra van szükség, ha az alapműszer belső ellenállása Rb = 50 Ω ?",
    "options": [
      "45 Ω",
      "5 kΩ",
      "450 Ω",
      "50 kΩ"
    ],
    "correct": [
      3
    ],
    "multi": false
  },
  {
    "id": "osz-2024-8_3",
    "years": [
      2024
    ],
    "source": "exam",
    "topic": "Váltakozóáramú hálózatok",
    "prompt": "Egy 100 Ω 60° impedancián 12 V feszültség mérhető. Mekkora a hatásos teljesítmény értéke?",
    "options": [
      "1,66 W",
      "1,44 W",
      "1,25 W",
      "0,72 W"
    ],
    "correct": [
      3
    ],
    "multi": false
  },
  {
    "id": "osz-2024-9_3",
    "years": [
      2024
    ],
    "source": "exam",
    "topic": "Váltakozóáramú hálózatok",
    "prompt": "Egy 5 kΩ-os ellenálláson (50 Hz-es) 40 mA amplitúdójú kétutasan egyenirányított szinuszos áram folyik. Mekkora az ellenálláson megjelenő teljesítmény?",
    "options": [
      "2 W",
      "4 W",
      "5.76 W",
      "8 W"
    ],
    "correct": [
      1
    ],
    "multi": false
  },
  {
    "id": "osz-2024-10_3",
    "years": [
      2024,
      2020
    ],
    "source": "exam",
    "topic": "Váltakozóáramú hálózatok",
    "prompt": "Mit neveznek effektív értéknek?",
    "options": [
      "Annak az állandó egyenáramnak az értékét, ami ugyanannyi idő alatt ugyanannyi töltést szállít",
      "Annak az állandó egyenáramnak az értékét, amely ugyanazon az ellenálláson ugyanannyi idő alatt ugyanannyi hőt fejleszt",
      "Annak az állandó egyenáramnak az értékét, mely a jel pillanatértékeinek számtani közepét adják",
      "Annak az állandó egyenáramnak az értékét, mely az jel átlagát adják kétutasan egyenirányított esetben"
    ],
    "correct": [
      1
    ],
    "multi": false
  },
  {
    "id": "osz-2024-13_3",
    "years": [
      2024
    ],
    "source": "exam",
    "topic": "Egyenáramú hálózatok",
    "prompt": "Melyik állítás igaz a párhuzamos RLC hálózatokra?",
    "options": [
      "A párhuzamos RLC kapcsolás impedanciája a rezonanciafrekvencián a legkisebb.",
      "Rezonanciafrekvenciánál az induktív és kapacitív ellenállások eredő hatása nulla.",
      "Minél nagyobb a veszteség, az RLC hálózat jósági tényezője annál nagyobb.",
      "Az RLC hálózat impedanciája a szuszteptanciák eredőjének és a konduktanciák rezisztenciáknak az összege."
    ],
    "correct": [
      1
    ],
    "multi": false
  },
  {
    "id": "osz-2024-14_3",
    "years": [
      2024
    ],
    "source": "exam",
    "topic": "Egyenáramú hálózatok",
    "prompt": "Mit nevezünk félvezetőknek?",
    "options": [
      "Azt az anyagot, melynek vezetőképessége fele akkora a vezetőének.",
      "Azt az anyagot, mely csak egyik irányban vezet.",
      "Azt az anyagot, mely energiaközlés hatására vezetővé válik.",
      "Azt az anyagot, melyben a külső vezetési sáv és az e fölött lévő sáv átlapolódik.",
      "Azt az anyagot, mely nagy tiltott sávval rendelkezik."
    ],
    "correct": [
      2
    ],
    "multi": false
  },
  {
    "id": "osz-2024-19_3",
    "years": [
      2024
    ],
    "source": "exam",
    "topic": "Egyenáramú hálózatok",
    "prompt": "Adott egy függvény teljes diszjunktív normál alakja. BA C CBA A B Y = Melyik egyszerűsített normál alak írja le a függvényt?",
    "options": [
      "BA",
      "A",
      "BC",
      "B"
    ],
    "correct": [
      1
    ],
    "multi": false
  },
  {
    "id": "osz-2024-20_3",
    "years": [
      2024
    ],
    "source": "exam",
    "topic": "Egyenáramú hálózatok",
    "prompt": "Az alábbi V-K tábla mely függvényeket írja le az alábbiak közül?",
    "options": [
      "D C A CD A C AB D AC Y + + + =",
      "BD A D B A D C A D C A Y + + + =",
      "D B A D C CD A Y + + =",
      "CD A D C C A Y =",
      "D B A D B A D C C A Y ="
    ],
    "correct": [
      1,
      3
    ],
    "multi": true
  },
  {
    "id": "osz-2024-1_3",
    "years": [
      2024
    ],
    "source": "exam",
    "topic": "Távközlés és átviteltechnika",
    "prompt": "Hol alkalmazzák az OPGW kábelt?",
    "options": [
      "közvetlen földbe fektetve",
      "nagyfeszültségű hálózaton",
      "beltéri összeköttetéseknél",
      "access hálózatokban"
    ],
    "correct": [
      1
    ],
    "multi": false
  },
  {
    "id": "osz-2024-2_3",
    "years": [
      2024
    ],
    "source": "exam",
    "topic": "Távközlés és átviteltechnika",
    "prompt": "Mikre alkalmazhatók az OTDR-ek az alábbiak közül?",
    "options": [
      "szimmetrikus hálózatban hibahely keresésre",
      "reflexiós csillapítás mérésére optikai hálózaton",
      "szakaszcsillapítás mérésére koaxiális hálózaton",
      "diszperzió mérésére",
      "optikai kötések csillapításának mérésére"
    ],
    "correct": [
      1,
      4
    ],
    "multi": true
  },
  {
    "id": "osz-2024-3_3",
    "years": [
      2024
    ],
    "source": "exam",
    "topic": "Távközlés és átviteltechnika",
    "prompt": "Mekkora egy 1:4 splitter csillapítása az egyes irányokban, ha egyformán osztja le a jelet?",
    "options": [
      "3 dB",
      "4 dB",
      "6 dB",
      "8 dB"
    ],
    "correct": [
      2
    ],
    "multi": false
  },
  {
    "id": "osz-2024-4_4",
    "years": [
      2024
    ],
    "source": "exam",
    "topic": "Távközlés és átviteltechnika",
    "prompt": "Mit nevezünk levágási hullámhossznak?",
    "options": [
      "A legnagyobb hullámhosszt, ahol még működik az optikai szál",
      "Azt a hullámhosszt, melytől egymódusúként viselkedik a szál",
      "Azt a hullámhosszt, melynél hirtelen megnő a szál csillapítása",
      "Azt a hullámhosszt, ahol a legkisebb a diszperzió értéke"
    ],
    "correct": [
      1
    ],
    "multi": false
  },
  {
    "id": "osz-2024-5_3",
    "years": [
      2024
    ],
    "source": "exam",
    "topic": "Távközlés és átviteltechnika",
    "prompt": "Mit neveznek illesztett lezárásnak egy távvezeték esetén?",
    "options": [
      "Ha szakadással zárjuk le a vezetéket",
      "Ha rövidzárral zárjuk le a vezetéket",
      "Ha a vezeték hullámellenállásával zárjuk le a vezetéket",
      "Ha a vezetéket visszahurkoljuk"
    ],
    "correct": [
      2
    ],
    "multi": false
  },
  {
    "id": "osz-2024-6_3",
    "years": [
      2024
    ],
    "source": "exam",
    "topic": "Távközlés és átviteltechnika",
    "prompt": "Egy Z0 = 300 Ω-os vezeték végét Rt = 200 Ω terheléssel zárjuk le. Mekkora a reflexiós tényező a lezáráson?",
    "options": [
      "0,2",
      "-5",
      "0,5",
      "-0,2"
    ],
    "correct": [
      3
    ],
    "multi": false
  },
  {
    "id": "osz-2024-8_4",
    "years": [
      2024
    ],
    "source": "exam",
    "topic": "Távközlés és átviteltechnika",
    "prompt": "Miért van szükség vonali kódolásra az alábbiak közül optikai hálózaton?",
    "options": [
      "hogy minél nagyobb teljesítményt lehessen átvinni",
      "hogy kinyerhető legyen az órajel",
      "hogy a menedzselő jelek továbbíthatók legyenek a jelfolyam mellett",
      "hogy a jelfolyam a szakaszon minél jobb minőségben továbbítható legyen",
      "hogy ne kelljen regenerátort alkalmazni"
    ],
    "correct": [
      1,
      3
    ],
    "multi": true
  },
  {
    "id": "osz-2024-9_4",
    "years": [
      2024
    ],
    "source": "exam",
    "topic": "Távközlés és átviteltechnika",
    "prompt": "Melyik állítások igazak az alábbiak közül?",
    "options": [
      "A CMI kód egy két frekvenciájú kód",
      "Az AMI kód egy bináris kód.",
      "A HDB-3 kód esetén minden 3. „0”-ás bit helyére egy „1” (bitsértést) kell betenni.",
      "Az RZ kód egy 100%-os kitöltöttségű kód.",
      "A 2B1Q kód egy négyállapotú, bipoláris kód."
    ],
    "correct": [
      0,
      4
    ],
    "multi": true
  },
  {
    "id": "osz-2024-10_4",
    "years": [
      2024
    ],
    "source": "exam",
    "topic": "Távközlés és átviteltechnika",
    "prompt": "Adott egy 12 bites kód: : 1 0 0 1 0 1 1 1 1 0 0 1 Melyik 8 bites kód felel meg ennek a jelnek, ha nemlineáris „A” karakterisztikát alkalmaznak?",
    "options": [
      "1 0 0 1 1 0 0 1",
      "0 1 0 1 1 1 1 1",
      "1 0 1 1 0 1 1 1",
      "1 0 1 0 1 0 0 1"
    ],
    "correct": [
      2
    ],
    "multi": false
  },
  {
    "id": "osz-2024-11_3",
    "years": [
      2024
    ],
    "source": "exam",
    "topic": "Távközlés és átviteltechnika",
    "prompt": "Mit neveznek spektrumnak?",
    "options": [
      "a jel időfüggvényét",
      "a jel frekvencia függvényét",
      "a jel legkisebb és legnagyobb frekvenciájának különbségét",
      "a maximális átvihető frekvenciát"
    ],
    "correct": [
      1
    ],
    "multi": false
  },
  {
    "id": "osz-2024-12_3",
    "years": [
      2024
    ],
    "source": "exam",
    "topic": "Távközlés és átviteltechnika",
    "prompt": "Mekkora a fül hallástartománya?",
    "options": [
      "300 - 3400 Hz",
      "30 - 20000 Hz",
      "100 - 8000 Hz",
      "50 - 35000 Hz"
    ],
    "correct": [
      1
    ],
    "multi": false
  },
  {
    "id": "osz-2024-14_4",
    "years": [
      2024
    ],
    "source": "exam",
    "topic": "Távközlés és átviteltechnika",
    "prompt": "Milyen központok tartoznak a gerinchálózatba?",
    "options": [
      "helyi központ",
      "tandem központ",
      "primer központ",
      "szekunder központ",
      "kihelyezett fokozat"
    ],
    "correct": [
      2,
      3
    ],
    "multi": true
  },
  {
    "id": "osz-2024-15_3",
    "years": [
      2024
    ],
    "source": "exam",
    "topic": "Távközlés és átviteltechnika",
    "prompt": "Mit nevezünk FTTC hálózatnak?",
    "options": [
      "Az access hálózatot, mely az épületben található elosztó szekrényig (cabinet) optikán továbbítja a jelet",
      "Az access hálózatot, mely az épület előtti járdaszegélyig (curb) optikán továbbítja a jelet",
      "Az access hálózatot, mely a központ oldali access pontig (central point) optikán továbbítja a jelet",
      "Az access hálózatot, az előfizető számítógépéig (computer) optikán továbbítja a jelet"
    ],
    "correct": [
      1
    ],
    "multi": false
  },
  {
    "id": "osz-2024-16_3",
    "years": [
      2024
    ],
    "source": "exam",
    "topic": "Távközlés és átviteltechnika",
    "prompt": "Mit nevezünk aktív optikai hálózatnak (AON)?",
    "options": [
      "melyben éppen adatforgalom zajlik",
      "a konfigurált optikai hálózatot, melynek végpontjain aktív elemek találhatók (adók, vevők…)",
      "melyben a két végpont között további aktív elemek is találhatók",
      "melyben a két végpont között splitterek találhatók"
    ],
    "correct": [
      2
    ],
    "multi": false
  },
  {
    "id": "osz-2024-17_3",
    "years": [
      2024
    ],
    "source": "exam",
    "topic": "Távközlés és átviteltechnika",
    "prompt": "Milyen hullámhossz tartományban üzemel a DWDM rendszer?",
    "options": [
      "1260 - 1625 nm",
      "1260 - 1360 nm",
      "1460 - 1625 nm",
      "1360 - 1460 nm"
    ],
    "correct": [
      2
    ],
    "multi": false
  },
  {
    "id": "osz-2024-18_3",
    "years": [
      2024
    ],
    "source": "exam",
    "topic": "Távközlés és átviteltechnika",
    "prompt": "Az alábbi optikai száltípusok közül melyek nem alkalmazhatók az 1300 nm-es átviteli ablakban?",
    "options": [
      "G.651 multimódusú",
      "G.652/B standard egymódusú",
      "G.652/D vízcsúcs mentes egymódusú",
      "G.654 eltolt levágási hullámhosszú",
      "G.655/C szélessávú, nem nulla eltolt diszperziójú"
    ],
    "correct": [
      0,
      3
    ],
    "multi": true
  },
  {
    "id": "osz-2024-19_4",
    "years": [
      2024
    ],
    "source": "exam",
    "topic": "Távközlés és átviteltechnika",
    "prompt": "Mit jelent a szelektív erősítés az optikai erősítőkben?",
    "options": [
      "Csak az 1550 nm hullámhosszakat erősíti",
      "Az átküldött jelek közül csak 2-őt erősít",
      "Mindegyik átküldött jelet egyenként erősíti",
      "Kiszűri a hibás jeleket, csak a többit erősíti"
    ],
    "correct": [
      2
    ],
    "multi": false
  },
  {
    "id": "osz-2024-20_4",
    "years": [
      2024
    ],
    "source": "exam",
    "topic": "Távközlés és átviteltechnika",
    "prompt": "A GPON rendszereket hány optikai szálon építik ki?",
    "options": [
      "0, nem optikán, hanem elektromos UTP kábelen történik a kommunikáció",
      "1 szálon a meglévő KTV hálózaton",
      "2 szálon, a duplex összeköttetés miatt",
      "4 szálon, tartalékolt hálózati megoldással"
    ],
    "correct": [
      1
    ],
    "multi": false
  },
  {
    "id": "osz-2023-2",
    "years": [
      2023
    ],
    "source": "exam",
    "topic": "IT alapok és biztonság",
    "prompt": "Az alábbiak közül melyek lehetnek egy számítógép kimeneti eszközei?",
    "options": [
      "Fejhallgató.",
      "Monitor.",
      "Ujjlenyomat olvasó.",
      "Mikrofon."
    ],
    "correct": [
      0,
      1
    ],
    "multi": true
  },
  {
    "id": "osz-2023-3",
    "years": [
      2023
    ],
    "source": "exam",
    "topic": "IT alapok és biztonság",
    "prompt": "Melyik állítás igaz a DDR3-as SDRAM-ra az alábbiak közül?",
    "options": [
      "Olyan memória, amelynek 800 MHz az órajele, és 240 érintkezővel rendelkezik.",
      "Egyedi memóriachip, amelynek alaplapi csatlakozásra szolgáló érintkezői két sorban vannak rendezve.",
      "Kicsi áramköri kártya, amely több memóriachipet tartalmaz, és 30 vagy 72 tűs érintkezővel rendelkezik.",
      "Kifejezetten videografikához tervezett chipek, amelyeket egy dedikált GPU-val együtt használnak."
    ],
    "correct": [
      0
    ],
    "multi": false
  },
  {
    "id": "osz-2023-4",
    "years": [
      2023
    ],
    "source": "exam",
    "topic": "IT alapok és biztonság",
    "prompt": "Milyen típusú interfészt fejlesztettek ki eredetileg a nagy felbontású televíziókhoz?",
    "options": [
      "Firewire.",
      "HDMI.",
      "USB.",
      "VGA."
    ],
    "correct": [
      1
    ],
    "multi": false
  },
  {
    "id": "osz-2023-5",
    "years": [
      2023
    ],
    "source": "exam",
    "topic": "IT alapok és biztonság",
    "prompt": "Mi a célja az RJ45-ös csatlakozóra szerelt törésgátlónak?",
    "options": [
      "Megóvja a csatlakozót a fizikai behatások okozta töréstől.",
      "Feladata a csatlakozó rögzítő fülének letörés elleni védelme.",
      "A csatlakozóból kilépő kábel meredek szögben történő hajlítását akadályozza meg.",
      "A különböző színükkel a kábelek könnyebb áttekinthetőségét szolgálják, ma már nem gátolnak semmit."
    ],
    "correct": [
      2
    ],
    "multi": false
  },
  {
    "id": "osz-2023-6",
    "years": [
      2023
    ],
    "source": "exam",
    "topic": "IT alapok és biztonság",
    "prompt": "Hogyan nevezzük azt a jelenséget, amikor egy UTP kábeles összeköttetésnél azt tapasztaljuk, hogy az egyik érpáron észleljük a másik érpárra adott jelet is?",
    "options": [
      "EMI.",
      "RFI.",
      "NEXT vagy FEXT.",
      "MRI."
    ],
    "correct": [
      2
    ],
    "multi": false
  },
  {
    "id": "osz-2023-7",
    "years": [
      2023
    ],
    "source": "exam",
    "topic": "IT alapok és biztonság",
    "prompt": "Az alábbi alkotóelemek közül melyik tápellátását szolgálja az alaplapi gombelem?",
    "options": [
      "Cache.",
      "DRAM.",
      "BIOS.",
      "ROM."
    ],
    "correct": [
      2
    ],
    "multi": false
  },
  {
    "id": "osz-2023-8",
    "years": [
      2023
    ],
    "source": "exam",
    "topic": "IT alapok és biztonság",
    "prompt": "Melyik elem nem része egy lézer nyomtatónak?",
    "options": [
      "Dobegység.",
      "Toner.",
      "Piezo.",
      "Festékpor."
    ],
    "correct": [
      2
    ],
    "multi": false
  },
  {
    "id": "osz-2023-9",
    "years": [
      2023
    ],
    "source": "exam",
    "topic": "IT alapok és biztonság",
    "prompt": "Egy kétmagos, Hyper-Threading funkciókat támogató processzor hány utasítást tud egyidejűleg elvégezni?",
    "options": [
      "2.",
      "8.",
      "6.",
      "4."
    ],
    "correct": [
      3
    ],
    "multi": false
  },
  {
    "id": "osz-2023-10",
    "years": [
      2023
    ],
    "source": "exam",
    "topic": "IT alapok és biztonság",
    "prompt": "Az alábbi állítások közül melyik nem jellemzője a CISC architektúrának?",
    "options": [
      "Nagy számú utasítása miatt nagy memória szükséges az utasítások kódjainak tárolásá- hoz.",
      "Mivel az utasítások egyforma hosszúak, azokat gyorsabban hajtja végre.",
      "A nagyszámú utasítás miatt kényelmesebb a programozása.",
      "Az utasítások nagy száma miatt kevesebb lépésben hajtja végre a feladatot."
    ],
    "correct": [
      1
    ],
    "multi": false
  },
  {
    "id": "osz-2023-11",
    "years": [
      2023
    ],
    "source": "exam",
    "topic": "IT alapok és biztonság",
    "prompt": "Az alábbi állítások közül melyik igaz optikai kábelek esetén?",
    "options": [
      "Az egymódusú optikai szálnál akár 100 km is lehet az átviteli szakasz regenerálás nélkül.",
      "Az egymódusú optikai szálnál általában LED-et használnak fényforrásként.",
      "Az egymódusú optikai szál magátmérője 62,5 mikrométer.",
      "Az egymódusú optikai szál anyaga műanyag."
    ],
    "correct": [
      0
    ],
    "multi": false
  },
  {
    "id": "osz-2023-12",
    "years": [
      2023
    ],
    "source": "exam",
    "topic": "IT alapok és biztonság",
    "prompt": "Mi a BIOS feladata?",
    "options": [
      "Biztosítja a számítógép csatlakozását a hálózathoz.",
      "Biztosítja a CPU számára az adatok átmeneti tárolását.",
      "Ellenőrzi az összes belső összetevő működését.",
      "Grafikai szolgáltatást nyújt alkalmazások és játékok részére."
    ],
    "correct": [
      2
    ],
    "multi": false
  },
  {
    "id": "osz-2023-13",
    "years": [
      2023
    ],
    "source": "exam",
    "topic": "IT alapok és biztonság",
    "prompt": "Melyik két protokoll működik a TCP/IP modell szállítási rétegében?",
    "options": [
      "UDP.",
      "HTTP.",
      "FTP.",
      "ICMP."
    ],
    "correct": [
      0
    ],
    "multi": false
  },
  {
    "id": "osz-2023-14",
    "years": [
      2023
    ],
    "source": "exam",
    "topic": "IT alapok és biztonság",
    "prompt": "Melyik hálózati szolgáltatás rendeli automatikusan az IP-címeket a hálózat eszközeihez?",
    "options": [
      "DHCP.",
      "DNS.",
      "FTP.",
      "ICMP."
    ],
    "correct": [
      0
    ],
    "multi": false
  },
  {
    "id": "osz-2023-15",
    "years": [
      2023
    ],
    "source": "exam",
    "topic": "IT alapok és biztonság",
    "prompt": "Melyik két készülék tápellátása történik általában PoE-módszerrel?",
    "options": [
      "Hozzáférési pont (AP).",
      "IP-telefon.",
      "Moduláris kapcsoló.",
      "Forgalomirányító."
    ],
    "correct": [
      0,
      1
    ],
    "multi": true
  },
  {
    "id": "osz-2023-16",
    "years": [
      2023
    ],
    "source": "exam",
    "topic": "IT alapok és biztonság",
    "prompt": "Az interferencia melyik két típusát csökkenti jobban az STP kialakítású kábel, mint az UTP?",
    "options": [
      "Rádiófrekvenciás (RFI)",
      "Fehérzaj",
      "MDF",
      "Elektromágneses (EMI)"
    ],
    "correct": [
      0,
      3
    ],
    "multi": true
  },
  {
    "id": "osz-2023-17",
    "years": [
      2023
    ],
    "source": "exam",
    "topic": "IT alapok és biztonság",
    "prompt": "Milyen típusú csatlakozót használnak egy analóg modem telefonos aljzathoz történő bekötéséhez?",
    "options": [
      "RJ-11.",
      "RJ-45.",
      "BNC.",
      "ST."
    ],
    "correct": [
      0
    ],
    "multi": false
  },
  {
    "id": "osz-2023-18",
    "years": [
      2023
    ],
    "source": "exam",
    "topic": "IT alapok és biztonság",
    "prompt": "Melyik két paramétert lehet ellenőrizni az ipconfig /all paranccsal?",
    "options": [
      "Alapértelmezett átjáró.",
      "Állomásnév.",
      "Közeg állapota.",
      "Alhálózati maszk."
    ],
    "correct": [
      0,
      3
    ],
    "multi": true
  },
  {
    "id": "osz-2023-19",
    "years": [
      2023
    ],
    "source": "exam",
    "topic": "IT alapok és biztonság",
    "prompt": "Melyek a nyomtatószerverek feladatai?",
    "options": [
      "Nyomtatási lehetőséget biztosítani a csatlakoztatott kliens számítógépek számára.",
      "A nyomtatási feladatok tárolása, amíg a nyomtató üzemkész nem lesz.",
      "Biztosítani, hogy a csatlakoztatott kliens számítógépek nyomtató meghajtóprogramja naprakész legyen.",
      "A nyomtatásra küldött dokumentumokról másolatot tárolni."
    ],
    "correct": [
      0,
      1
    ],
    "multi": true
  },
  {
    "id": "osz-2023-20",
    "years": [
      2023
    ],
    "source": "exam",
    "topic": "IT alapok és biztonság",
    "prompt": "Melyik mobil technológia támogatja a 20 Gbps sebességet?",
    "options": [
      "Z-Wave.",
      "Zigbee.",
      "5G.",
      "4G."
    ],
    "correct": [
      2
    ],
    "multi": false
  },
  {
    "id": "osz-2023-1",
    "years": [
      2023
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Mekkora maximális kábelhosszúság megengedett két berendezés között 100BASE-T szabvány esetében?",
    "options": [
      "80 m.",
      "100 m.",
      "120 m.",
      "200 m."
    ],
    "correct": [
      1
    ],
    "multi": false
  },
  {
    "id": "osz-2023-2_2",
    "years": [
      2023
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Az alábbi vezetéknélküli szabványok közül melyik nem képes együtt működni egy már meglévő 802.11g szabványú eszközzel?",
    "options": [
      "802.11ax.",
      "Wi-Fi 3.",
      "Wi-Fi 6.",
      "802.11 ac."
    ],
    "correct": [
      3
    ],
    "multi": false
  },
  {
    "id": "osz-2023-3_2",
    "years": [
      2023
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Mi a decimális értéke az alábbi bináris számnak: 100011100010?",
    "options": [
      "2272.",
      "1246.",
      "2274.",
      "2276."
    ],
    "correct": [
      2
    ],
    "multi": false
  },
  {
    "id": "osz-2023-4_2",
    "years": [
      2023
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Az alábbi protokollok közül melyik belső forgalomirányító protokoll?",
    "options": [
      "ICMP.",
      "IS-IS.",
      "BGP.",
      "OSP."
    ],
    "correct": [
      1
    ],
    "multi": false
  },
  {
    "id": "osz-2023-5_2",
    "years": [
      2023
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Egy 126.82.10.107/27 IP címmel rendelkező állomásnak mi a hálózati címe?",
    "options": [
      "126.82.10.97.",
      "126.82.10.255.",
      "126.82.10.96.",
      "126.82.10.98."
    ],
    "correct": [
      2
    ],
    "multi": false
  },
  {
    "id": "osz-2023-6_2",
    "years": [
      2023
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Az alábbiak közül melyik nyújtja a legjobb titkosítást egy WLAN hálózatban?",
    "options": [
      "WEP.",
      "TKIP.",
      "WPA2.",
      "AES."
    ],
    "correct": [
      3
    ],
    "multi": false
  },
  {
    "id": "osz-2023-7_2",
    "years": [
      2023
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Az alábbiak közül melyik információ szerepel a forgalomirányító tábla bejegyzéseiben?",
    "options": [
      "A forrás IP címe és alhálózati maszkja.",
      "A bejövő interfész azonosítója.",
      "A cél IP címe és alhálózati maszkja.",
      "A következő ugrás IP címe."
    ],
    "correct": [
      2,
      3
    ],
    "multi": true
  },
  {
    "id": "osz-2023-8_2",
    "years": [
      2023
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Az OSI modell melyik rétegeit vonták össze a TCP/IP modellben hálózatelérési réteg néven?",
    "options": [
      "A fizikai és a hálózati réteget.",
      "A fizikai és az adatkapcsolati réteget.",
      "Az alkalmazási, a megjelenítési és a viszony réteget.",
      "A fizikai, az adatkapcsolati és a hálózati réteget."
    ],
    "correct": [
      1
    ],
    "multi": false
  },
  {
    "id": "osz-2023-9_2",
    "years": [
      2023
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Az OSI modell melyik rétegében történik az adatok szegmentálása?",
    "options": [
      "Hálózati.",
      "Alkalmazási.",
      "Szállítási.",
      "Adatkapcsolati."
    ],
    "correct": [
      2
    ],
    "multi": false
  },
  {
    "id": "osz-2023-10_2",
    "years": [
      2023
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Az alábbi állítások közül melyek nem igazak az alapértelmezett VLAN-ra egy kapcsoló esetében?",
    "options": [
      "Nem lehet törölni.",
      "Azonosítója a VLAN0",
      "Alapértelmezés szerint a natív VLAN is az lesz.",
      "A kapcsoló portjai automatikusan ide kerülnek vissza, ha egy másik VLAN-t megszüntetünk."
    ],
    "correct": [
      1,
      3
    ],
    "multi": true
  },
  {
    "id": "osz-2023-11_2",
    "years": [
      2023
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Az alábbi forgalomirányító protokollok közül melyek osztály nélküli protokollok?",
    "options": [
      "EIGRP.",
      "IS-IS.",
      "RIPv1",
      "IGRP."
    ],
    "correct": [
      0,
      1
    ],
    "multi": true
  },
  {
    "id": "osz-2023-12_2",
    "years": [
      2023
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Mely állítások nem igazak IPv4 esetében a csoportos címekre?",
    "options": [
      "Alapértelmezett alhálózati maszkjuk: 255.255.255.255.",
      "Címtartományuk: 224.0.0.0-239.255.255.255.",
      "Akkor alkalmazzuk, ha egy hálózatban mindenkihez el akarjuk juttatni az üzenetet.",
      "Nem tartozik alhálózati maszk hozzá."
    ],
    "correct": [
      0,
      2
    ],
    "multi": true
  },
  {
    "id": "osz-2023-13_2",
    "years": [
      2023
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Az alábbi információk közül melyik szerepel egy forgalomirányító táblázat bejegyzésének legvégén?",
    "options": [
      "A következő ugrás IP címe.",
      "A kimenő interfész azonosítója.",
      "Az útvonal mértéke.",
      "A célhálózat IP címe és alhálózati maszkja."
    ],
    "correct": [
      1
    ],
    "multi": false
  },
  {
    "id": "osz-2023-14_2",
    "years": [
      2023
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Az alábbi protokollok közül melyek nem a hálózati rétegben működnek?",
    "options": [
      "EIGRP.",
      "POP.",
      "ICMP.",
      "ARP."
    ],
    "correct": [
      1,
      3
    ],
    "multi": true
  },
  {
    "id": "osz-2023-15_2",
    "years": [
      2023
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Melyik állítás igaz a TCP és az UDP protokollra is?",
    "options": [
      "Megbízható átvitelt valósít meg.",
      "A célállomáson a vett szegmenseket sorrendben adja át az alkalmazási rétegnek.",
      "Küldéskor a szegmenseket sorszámozza.",
      "Az adatot küldés előtt szegmensekre tördeli."
    ],
    "correct": [
      3
    ],
    "multi": false
  },
  {
    "id": "osz-2023-16_2",
    "years": [
      2023
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Az alábbi állítások közül melyik igaz az IP protokollra?",
    "options": [
      "A célhoz el nem érő csomagokat újraküldi.",
      "A legjobb szándékú kézbesítést biztosító protokoll.",
      "Az IP fejléc tartalmaz olyan adatokat, amellyel a csomagokat sorrendbe tudja rakni a célállomáson.",
      "Az IP fejléc tartalmaz olyan adatokat, amellyel a megsérült adatokat kijavítja."
    ],
    "correct": [
      1
    ],
    "multi": false
  },
  {
    "id": "osz-2023-17_2",
    "years": [
      2023
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Az alábbi útvonalak közül melyik biztosítja a forgalomirányító számára az olyan csomagok továbbítását, melynek elérési útvonala nem szerepel az irányító táblázatban?",
    "options": [
      "Alapértelmezett útvonal.",
      "Tartalék (lebegő) útvonal.",
      "Alternatív útvonal.",
      "Másodlagos útvonal."
    ],
    "correct": [
      0
    ],
    "multi": false
  },
  {
    "id": "osz-2023-18_2",
    "years": [
      2023
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Egy 10.10.0.0 hálózatban hány kiosztható állomáscím van, ha az alhálózat maszkja 255.255.254.0?",
    "options": [
      "254.",
      "512.",
      "510.",
      "256."
    ],
    "correct": [
      2
    ],
    "multi": false
  },
  {
    "id": "osz-2023-19_2",
    "years": [
      2023
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Egy távoli hálózat állomására szeretnénk üzenetet küldeni. A forrásállomás keretében melyik eszköz MAC címe fog szerepelni cél címként?",
    "options": [
      "A kapcsoló MAC címe.",
      "A célállomás MAC címe.",
      "Az alapértelmezett átjáró MAC címe.",
      "A távoli hálózat forgalomirányítójának MAC címe."
    ],
    "correct": [
      2
    ],
    "multi": false
  },
  {
    "id": "osz-2023-20_2",
    "years": [
      2023
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Az OSI modell melyik rétegéhez tartozó adategység neve a keret?",
    "options": [
      "Szállítási réteg.",
      "Hálózati réteg.",
      "Fizikai réteg.",
      "Adatkapcsolati réteg."
    ],
    "correct": [
      3
    ],
    "multi": false
  },
  {
    "id": "osz-2023-II/1",
    "years": [
      2023,
      2018
    ],
    "source": "exam",
    "topic": "Távközlés és átviteltechnika",
    "prompt": "Mikor alkalmaznak előtét ellenállást?",
    "options": [
      "ha az árammérő műszer nem képes megfelelő nagyságú áram mérésére",
      "ha nagyobb feszültségű generátorról kisebb feszültségű fogyasztót kell működtetni",
      "ha egy alapműszerből feszültségmérő műszert szeretnének kialakítani",
      "a hídkapcsolás kiegyenlítésére alkalmazzák"
    ],
    "correct": [
      1,
      2
    ],
    "multi": true
  },
  {
    "id": "osz-2023-II/2",
    "years": [
      2023,
      2018
    ],
    "source": "exam",
    "topic": "Távközlés és átviteltechnika",
    "prompt": "Mi a váltakozó áram esetében az effektív érték?",
    "options": [
      "négyzetes középérték",
      "az egyenirányítást követő középérték",
      "az érték, mely ugyanazon ellenálláson, ugyanannyi idő alatt ugyanannyi hőt fejleszt",
      "amely ugyanannyi idő alatt ugyanannyi töltést szállít"
    ],
    "correct": [
      0,
      2
    ],
    "multi": true
  },
  {
    "id": "osz-2023-II/3",
    "years": [
      2023
    ],
    "source": "exam",
    "topic": "Távközlés és átviteltechnika",
    "prompt": "Mekkora a kétutasan egyenirányított szinuszos váltakozóáram középértéke, ha a feszültség maximális értéke 10 V?",
    "options": [
      "3,2 V",
      "6,4 V",
      "0,7 V",
      "1,4 V"
    ],
    "correct": [
      1
    ],
    "multi": false
  },
  {
    "id": "osz-2023-II/5",
    "years": [
      2023
    ],
    "source": "exam",
    "topic": "Távközlés és átviteltechnika",
    "prompt": "Mekkora a határfrekvenciája annak a soros RL kapcsolásnak, melyben R = 3,14 kΩ és L = 2 mH?",
    "options": [
      "250 kHz",
      "250 Hz",
      "100 kHz",
      "100 Hz"
    ],
    "correct": [
      1
    ],
    "multi": false
  },
  {
    "id": "osz-2023-II/6",
    "years": [
      2023
    ],
    "source": "exam",
    "topic": "Távközlés és átviteltechnika",
    "prompt": "Mit nevezünk rezonanciafrekvenciának az RLC hálózatok esetében?",
    "options": [
      "ahol az induktív és kapacitív ellenállások értéke maximum",
      "ahol az induktív reaktancia nulla",
      "ahol a kapacitív reaktancia nulla",
      "ahol az induktív és kapacitív ellenállások eredő hatása nulla"
    ],
    "correct": [
      3
    ],
    "multi": false
  },
  {
    "id": "osz-2023-II/7",
    "years": [
      2023,
      2018
    ],
    "source": "exam",
    "topic": "Távközlés és átviteltechnika",
    "prompt": "Milyen adatok jelzik az impedanciát?",
    "options": [
      "frekvenciája",
      "szöge",
      "teljesítménye",
      "nagysága"
    ],
    "correct": [
      1,
      3
    ],
    "multi": true
  },
  {
    "id": "osz-2023-II/8",
    "years": [
      2023,
      2018
    ],
    "source": "exam",
    "topic": "Távközlés és átviteltechnika",
    "prompt": "Az alábbiak közül mitől függ a tekercsek induktivitása?",
    "options": [
      "permeabilitás",
      "menetszám",
      "dielektromos állandó",
      "feszültség"
    ],
    "correct": [
      0,
      1
    ],
    "multi": true
  },
  {
    "id": "osz-2023-III/1",
    "years": [
      2023
    ],
    "source": "exam",
    "topic": "Távközlés és átviteltechnika",
    "prompt": "Egy C = 3,2 μF-os kondenzátorral sorba van kötve egy R = 1 kΩ-os ellenállás, melyet egy U = 230 V, f = 50 Hz-es hálózathoz csatlakoztatnak. Mekkora a reaktancia nagysága ebben a hálózatban?",
    "options": [
      "500 Ω",
      "1 kΩ",
      "1,4 kΩ",
      "2 kΩ"
    ],
    "correct": [
      1
    ],
    "multi": false
  },
  {
    "id": "osz-2023-1_2",
    "years": [
      2023
    ],
    "source": "exam",
    "topic": "Távközlés és átviteltechnika",
    "prompt": "Melyek a fa hálózati struktúra hátrányai?",
    "options": [
      "hálózati struktúra bonyolultsága",
      "tartalékolási megoldás lehetősége",
      "kábeligényes kialakítás",
      "vezérelhetőség"
    ],
    "correct": [
      1
    ],
    "multi": false
  },
  {
    "id": "osz-2023-2_3",
    "years": [
      2023
    ],
    "source": "exam",
    "topic": "Távközlés és átviteltechnika",
    "prompt": "Mit nevezünk Overlay hálózatnak?",
    "options": [
      "párhuzamosan kialakított hálózatot",
      "tartalékolással kialakított hálózatot",
      "szövevényes hálózatot",
      "az országos gerinchálózatot"
    ],
    "correct": [
      0
    ],
    "multi": false
  },
  {
    "id": "osz-2023-3_3",
    "years": [
      2023
    ],
    "source": "exam",
    "topic": "Távközlés és átviteltechnika",
    "prompt": "A gerinchálózat mely hálózati síkokat tartalmazza?",
    "options": [
      "helyi központok által lefedett terület",
      "szekunder hálózati sík",
      "primer hálózati sík",
      "access hálózati sík"
    ],
    "correct": [
      1,
      2
    ],
    "multi": true
  },
  {
    "id": "osz-2023-4_3",
    "years": [
      2023
    ],
    "source": "exam",
    "topic": "Távközlés és átviteltechnika",
    "prompt": "Mit nevezünk HFC hálózatnak?",
    "options": [
      "nagysebességű optikai hálózatot",
      "nagyfelbontású adatátviteli hálózatot",
      "előfizetői kábeltévés, tisztán optikai hálózatot",
      "hibrid optikai-elektromos hálózatot"
    ],
    "correct": [
      3
    ],
    "multi": false
  },
  {
    "id": "osz-2023-5_3",
    "years": [
      2023
    ],
    "source": "exam",
    "topic": "Távközlés és átviteltechnika",
    "prompt": "Mi az előnye a GPON hálózatnak a kétszálas PON hálózattal szemben?",
    "options": [
      "meglévő kábeltévés optikai hálózatra köthető",
      "több hullámhossz alkalmazása",
      "gyorsabb kiépítést tesz lehetővé",
      "egyszerűbb, olcsóbb hálózatelemek használata"
    ],
    "correct": [
      0,
      2
    ],
    "multi": true
  },
  {
    "id": "osz-2023-6_3",
    "years": [
      2023
    ],
    "source": "exam",
    "topic": "Távközlés és átviteltechnika",
    "prompt": "Melyik optikai száltípus nem alkalmazható a nagytávolságú összeköttetésekben?",
    "options": [
      "G.651 multimódusú szál (MM-GI)",
      "G.652 standard egymódusú szál (SSMF)",
      "G.653 eltolt diszperziójú szál (DS-SMF)",
      "G.654 minimál csillapítású (eltolt levágási hullámhosszú) szál (CS-SMF)"
    ],
    "correct": [
      0
    ],
    "multi": false
  },
  {
    "id": "osz-2023-7_3",
    "years": [
      2023
    ],
    "source": "exam",
    "topic": "Távközlés és átviteltechnika",
    "prompt": "Melyik diszperziós hatás mértéke a legnagyobb az optikai szálak esetén?",
    "options": [
      "kromatikus diszperzió",
      "anyagi diszperzió",
      "polarizációs módus diszperzió",
      "módusdiszperzió"
    ],
    "correct": [
      3
    ],
    "multi": false
  },
  {
    "id": "osz-2023-8_3",
    "years": [
      2023
    ],
    "source": "exam",
    "topic": "Távközlés és átviteltechnika",
    "prompt": "Mekkora egy standard egymódusú optikai szál kilométerenkénti csillapítása 1300 nm- en?",
    "options": [
      "2,5 dB/km",
      "1,2 dB/km",
      "0,36 dB/km",
      "0,24 dB/km"
    ],
    "correct": [
      2
    ],
    "multi": false
  },
  {
    "id": "osz-2023-9_3",
    "years": [
      2023
    ],
    "source": "exam",
    "topic": "Távközlés és átviteltechnika",
    "prompt": "Honnan kapta a nevét a „8”-as légkábel?",
    "options": [
      "8 optikai szálat tartalmaz",
      "maximum 8 pászma helyezhető el benne",
      "a külső köpeny alakjáról",
      "a külső köpeny átmérőjéről (8 mm)"
    ],
    "correct": [
      2
    ],
    "multi": false
  },
  {
    "id": "osz-2023-10_3",
    "years": [
      2023
    ],
    "source": "exam",
    "topic": "Távközlés és átviteltechnika",
    "prompt": "Melyik állítás igaz a multimódusú szálakra?",
    "options": [
      "A kis magátmérő miatt a maggal párhuzamosan halad benne a fény.",
      "Csak rövid szakaszokon, LAN hálózatokban alkalmazható.",
      "Csak egyirányban terjedhet benne a fény.",
      "Általában 850 nm-en használják."
    ],
    "correct": [
      1,
      3
    ],
    "multi": true
  },
  {
    "id": "osz-2023-11_3",
    "years": [
      2023,
      2022
    ],
    "source": "exam",
    "topic": "Távközlés és átviteltechnika",
    "prompt": "Mit jelent a Numerikus apertúra elnevezés?",
    "options": [
      "annak a belépési szögnek a szinuszát, mely alatt bevilágítva a szálban marad a fény",
      "a mag és a héj közötti határszög nagyságát",
      "az akceptancia szög szinuszát",
      "a multimódusú szálban terjedő módusok számát"
    ],
    "correct": [
      0,
      2
    ],
    "multi": true
  },
  {
    "id": "osz-2023-12_3",
    "years": [
      2023
    ],
    "source": "exam",
    "topic": "Távközlés és átviteltechnika",
    "prompt": "Az alábbiak közül melyik kábeltípust kell védőcsőben elhelyezni a hálózatépítés során?",
    "options": [
      "„8”-as kábel",
      "páncélos kábel",
      "OPGW kábel",
      "behúzó kábel"
    ],
    "correct": [
      3
    ],
    "multi": false
  },
  {
    "id": "osz-2023-13_3",
    "years": [
      2023
    ],
    "source": "exam",
    "topic": "Távközlés és átviteltechnika",
    "prompt": "Melyik sodrott érpár tartalmaz árnyékolást és fémfóliát is?",
    "options": [
      "UTP",
      "FTP",
      "SFTP",
      "F-UTP"
    ],
    "correct": [
      2
    ],
    "multi": false
  },
  {
    "id": "osz-2023-14_3",
    "years": [
      2023
    ],
    "source": "exam",
    "topic": "Távközlés és átviteltechnika",
    "prompt": "Mi a Jokari kés?",
    "options": [
      "a pászmák eltávolítására alkalmazott eszköz",
      "kábelköpeny eltávolítására alkalmazott eszköz",
      "a szál primer védelmét lehet vele eltávolítani",
      "a kábel elvágására szolgáló eszköz"
    ],
    "correct": [
      1
    ],
    "multi": false
  },
  {
    "id": "osz-2023-15_3",
    "years": [
      2023
    ],
    "source": "exam",
    "topic": "Távközlés és átviteltechnika",
    "prompt": "Miért van szükség hőlégfúvó használatára a kábelszerelés technológiájában?",
    "options": [
      "a pászmák kiegyenesítésére",
      "a vazelin (töltőanyag) felmelegítésére",
      "a zsugorhüvelyek rázsugorításához",
      "a kábel síkosításához"
    ],
    "correct": [
      0,
      2
    ],
    "multi": true
  },
  {
    "id": "osz-2023-16_3",
    "years": [
      2023
    ],
    "source": "exam",
    "topic": "Távközlés és átviteltechnika",
    "prompt": "Optikai szakaszok OTDR-es mérésénél miért van szükség előtét szál alkalmazására?",
    "options": [
      "hogy hosszabb legyen a szakasz",
      "hogy a köpenyben terjedő módusok ne zavarják a mérést",
      "referenciaként üzemelnek, ehhez viszonyítja a többi eredményt",
      "hogy a reflexiót csökkentse"
    ],
    "correct": [
      1
    ],
    "multi": false
  },
  {
    "id": "osz-2023-17_3",
    "years": [
      2023
    ],
    "source": "exam",
    "topic": "Távközlés és átviteltechnika",
    "prompt": "Mire nem alkalmazható az OTDR?",
    "options": [
      "reflexió mérésére",
      "kötéscsillapítás mérésére",
      "diszperzió mérésére",
      "szakaszcsillapítás mérésére"
    ],
    "correct": [
      2
    ],
    "multi": false
  },
  {
    "id": "osz-2023-18_3",
    "years": [
      2023
    ],
    "source": "exam",
    "topic": "Távközlés és átviteltechnika",
    "prompt": "Mekkora egy 1:4 splitter csillapítása az egyes irányokban? (A sajátcsillapítástól eltekintünk, és minden irányban egyenlően osztja le a jelet.)",
    "options": [
      "3 dB",
      "4 dB",
      "6 dB",
      "12 dB"
    ],
    "correct": [
      2
    ],
    "multi": false
  },
  {
    "id": "osz-2023-19_3",
    "years": [
      2023
    ],
    "source": "exam",
    "topic": "Távközlés és átviteltechnika",
    "prompt": "Mit neveznek GRIN lencsének?",
    "options": [
      "a gömblencse elnevezése",
      "a planártechnológiával előállított mikrolencsét",
      "a cilinderlencse hivatalos neve",
      "egy változó törésmutatóval megvalósított lencsét"
    ],
    "correct": [
      3
    ],
    "multi": false
  },
  {
    "id": "osz-2023-20_3",
    "years": [
      2023
    ],
    "source": "exam",
    "topic": "Távközlés és átviteltechnika",
    "prompt": "Hogyan történik az optikai szálak hegesztését követően a primer védelem helyreállítása?",
    "options": [
      "szigetelőszalag alkalmazásával",
      "szilikon tömítőpaszta alkalmazásával",
      "zsugorhüvely alkalmazásával",
      "speciális száltartó kazetta alkalmazásával"
    ],
    "correct": [
      2
    ],
    "multi": false
  },
  {
    "id": "osz-2022-2",
    "years": [
      2022
    ],
    "source": "exam",
    "topic": "IT alapok és biztonság",
    "prompt": "Milyen típusú ROM-ot lehet UV fénnyel törölni, majd elektronikusan újraprogramozni?",
    "options": [
      "EEPROM",
      "UVEPROM",
      "PROM",
      "ROM"
    ],
    "correct": [
      1
    ],
    "multi": false
  },
  {
    "id": "osz-2022-3",
    "years": [
      2022
    ],
    "source": "exam",
    "topic": "IT alapok és biztonság",
    "prompt": "Egy számítógépen belül, melyik összetevő felelős az összes aritmetikai és logikai művelet végrehajtásáért?",
    "options": [
      "Merevlemez",
      "Processzor",
      "RAM",
      "ROM"
    ],
    "correct": [
      1
    ],
    "multi": false
  },
  {
    "id": "osz-2022-4",
    "years": [
      2022
    ],
    "source": "exam",
    "topic": "IT alapok és biztonság",
    "prompt": "Mi jellemzi az üzem közben cserélhető (hot-swappable) meghajtót?",
    "options": [
      "A meghajtó csatlakoztatásához a számítógépet ki kell kapcsolni.",
      "Az üzem közben cserélhető meghajtó kevesebb hőt termel.",
      "A számítógép kikapcsolása nélkül csatlakoztatható vagy válaszható le.",
      "Kisebb fordulatszámon (RPM) pörög."
    ],
    "correct": [
      2
    ],
    "multi": false
  },
  {
    "id": "osz-2022-5",
    "years": [
      2022
    ],
    "source": "exam",
    "topic": "IT alapok és biztonság",
    "prompt": "Melyik állítások helyesek az alábbi Wi-Fi szabványok esetében?",
    "options": [
      "A 802.11b szabvány maximális átviteli sebessége 11 Mbps.",
      "A 802.11a szabvány az 5 GHz-es frekvenciasávot használja.",
      "A 802.11n szabvány maximális átviteli sebessége 54 Mbps.",
      "A WEP titkosítási szabvány időnként új kulcsot generál."
    ],
    "correct": [
      0,
      1
    ],
    "multi": true
  },
  {
    "id": "osz-2022-7",
    "years": [
      2022
    ],
    "source": "exam",
    "topic": "IT alapok és biztonság",
    "prompt": "Melyik hálózati eszköz hoz továbbítási döntést a csomagban található cél IP-cím alapján?",
    "options": [
      "Jelismétlő",
      "Forgalomirányító",
      "Kapcsoló",
      "Hub"
    ],
    "correct": [
      1
    ],
    "multi": false
  },
  {
    "id": "osz-2022-8",
    "years": [
      2022
    ],
    "source": "exam",
    "topic": "IT alapok és biztonság",
    "prompt": "Maximum hány elsődleges partíció engedélyezett merevlemezenként?",
    "options": [
      "2",
      "8",
      "1",
      "4"
    ],
    "correct": [
      3
    ],
    "multi": false
  },
  {
    "id": "osz-2022-9",
    "years": [
      2022
    ],
    "source": "exam",
    "topic": "IT alapok és biztonság",
    "prompt": "Melyik hálózattípus nyújt szolgáltatásokat egy várost átszövő, közös irányítás alatt álló szervezet hálózata számára?",
    "options": [
      "WAN",
      "PAN",
      "LAN",
      "MAN"
    ],
    "correct": [
      3
    ],
    "multi": false
  },
  {
    "id": "osz-2022-11",
    "years": [
      2022
    ],
    "source": "exam",
    "topic": "IT alapok és biztonság",
    "prompt": "Melyik protokollok működnek a TCP/IP modell szállítási rétegében?",
    "options": [
      "ICMP",
      "TCP",
      "DNS",
      "UDP"
    ],
    "correct": [
      1,
      3
    ],
    "multi": true
  },
  {
    "id": "osz-2022-12",
    "years": [
      2022
    ],
    "source": "exam",
    "topic": "IT alapok és biztonság",
    "prompt": "Melyik szoftver védi a számítógépet a jogosulatlan forgalomtól?",
    "options": [
      "Rosszindulatú programeltávolító (antimalware)",
      "Biztonsági központ",
      "Vírusirtó szoftver",
      "Tűzfal"
    ],
    "correct": [
      3
    ],
    "multi": false
  },
  {
    "id": "osz-2022-15",
    "years": [
      2022
    ],
    "source": "exam",
    "topic": "IT alapok és biztonság",
    "prompt": "Mi a helyes elnevezése és sorrendje a TCP/IP rétegeinek?",
    "options": [
      "Alkalmazási, szállítási, internet, hálózatelérési",
      "Alkalmazási, szállítási, hálózati, adatkapcsolati",
      "Alkalmazási, megjelenítési, internet, hálózati",
      "Fizikai, adatkapcsolati, hálózati, szállítási"
    ],
    "correct": [
      0
    ],
    "multi": false
  },
  {
    "id": "osz-2022-17",
    "years": [
      2022
    ],
    "source": "exam",
    "topic": "IT alapok és biztonság",
    "prompt": "Melyek az operációs rendszer feladata?",
    "options": [
      "A hardver hozzáférés vezérlése",
      "Alkalmazások vezérlése",
      "Programkód fordítás",
      "Folyamatábra szerkesztés"
    ],
    "correct": [
      0,
      1
    ],
    "multi": true
  },
  {
    "id": "osz-2022-18",
    "years": [
      2022
    ],
    "source": "exam",
    "topic": "IT alapok és biztonság",
    "prompt": "Válassza ki az elektronikus levelek olvasására használatos protokollokat!",
    "options": [
      "IMAP",
      "SMTP",
      "POP3",
      "SNMP"
    ],
    "correct": [
      0,
      2
    ],
    "multi": true
  },
  {
    "id": "osz-2022-19",
    "years": [
      2022
    ],
    "source": "exam",
    "topic": "IT alapok és biztonság",
    "prompt": "Milyen típusú támadás során küld a támadó nagyszámú kérést a szervernek egy számítógépről, azzal a céllal, hogy elérhetetlenné tegye a szerver szolgáltatásait? 2 pont",
    "options": [
      "Beékelődéses támadás",
      "DHCP hamisítás",
      "DDoS",
      "DoS"
    ],
    "correct": [
      3
    ],
    "multi": false
  },
  {
    "id": "osz-2022-20",
    "years": [
      2022
    ],
    "source": "exam",
    "topic": "IT alapok és biztonság",
    "prompt": "Melyek a levélszemét (spam) jellemzői?",
    "options": [
      "Megrongálja vagy törli a fájlokat a számítógépen.",
      "A felhasználó beavatkozása nélkül terjed.",
      "Reklámokat, káros linkeket, rosszindulatú programokat tartalmaznak.",
      "Fertőzött weboldalra hivatkozó linket, vagy mellékletet használ. II. Feladat: Hálózati ismeretek I teszt"
    ],
    "correct": [
      2,
      3
    ],
    "multi": true
  },
  {
    "id": "osz-2022-1",
    "years": [
      2022
    ],
    "source": "exam",
    "topic": "IT alapok és biztonság",
    "prompt": "Hogyan nevezzük azt a hálózatot, amely egy szervezet tulajdonában van és csak az általa meghatározott személyek használhatják?",
    "options": [
      "Extranet hálózat",
      "Intranet hálózat",
      "Konvergens hálózat",
      "Távbeszélő hálózat"
    ],
    "correct": [
      1
    ],
    "multi": false
  },
  {
    "id": "osz-2022-2_2",
    "years": [
      2022
    ],
    "source": "exam",
    "topic": "IT alapok és biztonság",
    "prompt": "Melyik szervezet fejleszti a VoIP szabványcsaládját?",
    "options": [
      "ITU-T",
      "ISO",
      "IANA",
      "IEEE"
    ],
    "correct": [
      0
    ],
    "multi": false
  },
  {
    "id": "osz-2022-3_2",
    "years": [
      2022
    ],
    "source": "exam",
    "topic": "IT alapok és biztonság",
    "prompt": "Melyik fizikai cím használatos, ha az adatot azonos IP hálózatba küldjük?",
    "options": [
      "Cél MAC cím",
      "Forrás IP cím",
      "Cél IP cím",
      "Forrás MAC cím"
    ],
    "correct": [
      0
    ],
    "multi": false
  },
  {
    "id": "osz-2022-4_2",
    "years": [
      2022
    ],
    "source": "exam",
    "topic": "IT alapok és biztonság",
    "prompt": "Melyek azok az alkalmazási rétegbeli protokollok, amelyek a szállítási rétegben az UDP protokollt használják?",
    "options": [
      "FTP",
      "IPTV",
      "VoIP",
      "POP3"
    ],
    "correct": [
      1,
      2
    ],
    "multi": true
  },
  {
    "id": "osz-2022-6",
    "years": [
      2022
    ],
    "source": "exam",
    "topic": "IT alapok és biztonság",
    "prompt": "Melyik OSI rétegben történik meg az adatok szegmentálása?",
    "options": [
      "a hálózati rétegben",
      "a fizikai rétegben",
      "szállítási rétegben",
      "az alkalmazási rétegben"
    ],
    "correct": [
      2
    ],
    "multi": false
  },
  {
    "id": "osz-2022-8_2",
    "years": [
      2022
    ],
    "source": "exam",
    "topic": "IT alapok és biztonság",
    "prompt": "Melyik a BA hexadecimális szám bináris megfelelője?",
    "options": [
      "11001010",
      "10111000",
      "10111010",
      "10101011"
    ],
    "correct": [
      2
    ],
    "multi": false
  },
  {
    "id": "osz-2022-9_2",
    "years": [
      2022
    ],
    "source": "exam",
    "topic": "IT alapok és biztonság",
    "prompt": "Egy 192.168.20.192/27 hálózatot hány egyforma méretű alhálózatra lehet felbontani, ha alhálózatonként 6 állomáscímre van szükség?",
    "options": [
      "2",
      "4",
      "8",
      "6"
    ],
    "correct": [
      1
    ],
    "multi": false
  },
  {
    "id": "osz-2022-10",
    "years": [
      2022
    ],
    "source": "exam",
    "topic": "IT alapok és biztonság",
    "prompt": "Melyik állítások igazak egy „A” osztályú IPv4-es címre?",
    "options": [
      "Az első oktet hálózati cím, a másik 3 állomások címzésére használható.",
      "Alapértelmezett alhálózati maszkja: 255.255.255.0.",
      "Alapértelmezett alhálózati maszkja: 255.0.0.0.",
      "Az első három oktet hálózati cím, az utolsó pedig állomások címzésére használható."
    ],
    "correct": [
      0,
      2
    ],
    "multi": true
  },
  {
    "id": "osz-2022-11_2",
    "years": [
      2022
    ],
    "source": "exam",
    "topic": "IT alapok és biztonság",
    "prompt": "Milyen IP-cím a 172.16.1.31/28?",
    "options": [
      "Csoportos cím",
      "Egyedi cím",
      "Szórási cím",
      "Hálózati cím"
    ],
    "correct": [
      2
    ],
    "multi": false
  },
  {
    "id": "osz-2022-13",
    "years": [
      2022
    ],
    "source": "exam",
    "topic": "IT alapok és biztonság",
    "prompt": "Melyik parancs segítségével lehet manuálisan lekérdezni egy PC hálózati adatait?",
    "options": [
      "Tracert",
      "Ping",
      "Ipconfig / all",
      "Nslookup"
    ],
    "correct": [
      2
    ],
    "multi": false
  },
  {
    "id": "osz-2022-14",
    "years": [
      2022
    ],
    "source": "exam",
    "topic": "IT alapok és biztonság",
    "prompt": "Melyek egy PoE kapcsoló jellemzői?",
    "options": [
      "Wi-Fi hozzáférési pontok, felügyeleti videóeszközök távoli tápellátását biztosítja.",
      "Az IP-cím alapján irányítja a csomagokat a hálózatok között.",
      "Nem szegmentálja a hálózati forgalmat.",
      "Az adatokkal együtt kis mennyiségű egyenáramot is továbbít az Ethernet kábelen."
    ],
    "correct": [
      0,
      3
    ],
    "multi": true
  },
  {
    "id": "osz-2022-15_2",
    "years": [
      2022
    ],
    "source": "exam",
    "topic": "IT alapok és biztonság",
    "prompt": "Melyik alhálózati maszk megfelelő egy olyan hálózat számára, amely legfeljebb 60 eszközt fog üzemeltetni?",
    "options": [
      "255.255.255.192",
      "255.255.255.0",
      "255.255.248.0",
      "255.255.255.128"
    ],
    "correct": [
      0
    ],
    "multi": false
  },
  {
    "id": "osz-2022-17_2",
    "years": [
      2022
    ],
    "source": "exam",
    "topic": "IT alapok és biztonság",
    "prompt": "Melyek a statikus forgalomirányítás előnyei?",
    "options": [
      "Biztonságosabb, mert a forgalomirányítók nem hirdetik az útvonalakat.",
      "A forgalomirányítók az adatbázisok cseréjéhez nagy sávszélességet igényelnek.",
      "Kisebb CPU kapacitást igényel.",
      "A forgalomirányítók automatikusan követik a hálózat változásait."
    ],
    "correct": [
      0,
      2
    ],
    "multi": true
  },
  {
    "id": "osz-2022-19_2",
    "years": [
      2022
    ],
    "source": "exam",
    "topic": "IT alapok és biztonság",
    "prompt": "Melyek a dinamikus NAT előnyei?",
    "options": [
      "Bizonyos fokú titkosságot és biztonságot ad a hálózathoz.",
      "Növeli a forgalomirányítás hatékonyságát.",
      "Megkönnyíti a forgalomirányítási problémák elhárítását.",
      "Nyilvános IP-címet takarít meg."
    ],
    "correct": [
      0,
      3
    ],
    "multi": true
  },
  {
    "id": "osz-2022-2.1",
    "years": [
      2022
    ],
    "source": "exam",
    "topic": "Váltakozóáramú hálózatok",
    "prompt": "Mekkora a 230 V-os hálózati feszültség amplitúdója?",
    "options": [
      "400 V",
      "325,2 V",
      "230 V",
      "180,4 V"
    ],
    "correct": [
      1
    ],
    "multi": false
  },
  {
    "id": "osz-2022-2.2",
    "years": [
      2022
    ],
    "source": "exam",
    "topic": "Váltakozóáramú hálózatok",
    "prompt": "Egy 230 V-os (50 Hz-es) szinuszos hálózati feszültség esetén: Mekkora a hálózat egyenirányított középértéke egyutas esetben?",
    "options": [
      "325,2 V",
      "207 V",
      "103,5 V",
      "73,2 V"
    ],
    "correct": [
      2
    ],
    "multi": false
  },
  {
    "id": "osz-2022-2.3",
    "years": [
      2022
    ],
    "source": "exam",
    "topic": "Váltakozóáramú hálózatok",
    "prompt": "Egy 230 V-os (50 Hz-es) szinuszos hálózati feszültség esetén: Mekkora a hálózat egyenirányított középértéke kétutas esetben?",
    "options": [
      "414 V",
      "207 V",
      "146,4 V",
      "73,2 V"
    ],
    "correct": [
      1
    ],
    "multi": false
  },
  {
    "id": "osz-2022-2.4",
    "years": [
      2022
    ],
    "source": "exam",
    "topic": "Váltakozóáramú hálózatok",
    "prompt": "Egy 230 V-os (50 Hz-es) szinuszos hálózati feszültség esetén: Mekkora a teljesítmény a hálózatra kötött ellenálláson, melynek értéke R = 4 kΩ?",
    "options": [
      "160 W",
      "57,5 W",
      "13,2 W",
      "0,1 W"
    ],
    "correct": [
      2
    ],
    "multi": false
  },
  {
    "id": "osz-2022-3.1",
    "years": [
      2022
    ],
    "source": "exam",
    "topic": "Váltakozóáramú hálózatok",
    "prompt": "Egy 20 μF-os kondenzátort sorba kötve egy 120 Ω-os ellenállással a 230 V-os (50 Hz-es) hálózatra kapcsolunk. Mekkora a kondenzátor reaktanciájának értéke (kerekítve)?",
    "options": [
      "1000 Ω",
      "628 Ω",
      "200 Ω",
      "159 Ω"
    ],
    "correct": [
      3
    ],
    "multi": false
  },
  {
    "id": "osz-2022-1_2",
    "years": [
      2022
    ],
    "source": "exam",
    "topic": "Távközlés és átviteltechnika",
    "prompt": "Mit neveznek duplex összeköttetésnek?",
    "options": [
      "A két szálon (kábelen) történő kommunikációt.",
      "A tartalékolással ellátott vonalat.",
      "A kétirányú adatforgalmat.",
      "A két szereplős kommunikációt."
    ],
    "correct": [
      2
    ],
    "multi": false
  },
  {
    "id": "osz-2022-2_3",
    "years": [
      2022
    ],
    "source": "exam",
    "topic": "Távközlés és átviteltechnika",
    "prompt": "Mit neveznek bipoláris jelnek?",
    "options": [
      "A kétállapotú (digitális) jelet.",
      "Melynek pozitív és negatív irányban is van összetevője.",
      "Mely két különböző frekvenciával rendelkezik.",
      "Mely alacsony és magas szinttel rendelkezik."
    ],
    "correct": [
      1
    ],
    "multi": false
  },
  {
    "id": "osz-2022-3_3",
    "years": [
      2022
    ],
    "source": "exam",
    "topic": "Távközlés és átviteltechnika",
    "prompt": "Mi jellemző a szövevényes hálózatra?",
    "options": [
      "Olcsó megoldást kínál.",
      "Könnyen vezérelhető.",
      "Tartalékolási megoldást kínál.",
      "A legrövidebb a kiépített átviteli szakasz benne.",
      "Redundáns hálózat."
    ],
    "correct": [
      2,
      4
    ],
    "multi": true
  },
  {
    "id": "osz-2022-4_3",
    "years": [
      2022
    ],
    "source": "exam",
    "topic": "Távközlés és átviteltechnika",
    "prompt": "Mit jelent a tandemközpont elnevezés?",
    "options": [
      "Tartalék központ, mely párhuzamosan üzemel az aktív központtal.",
      "Átjátszó központ a primer központ kiterjesztésére.",
      "Dupla központi megoldás a hibamentesebb hálózat kialakításáért.",
      "Főközpont, mely összegyűjti a kisebb központok jeleit."
    ],
    "correct": [
      1
    ],
    "multi": false
  },
  {
    "id": "osz-2022-5_2",
    "years": [
      2022
    ],
    "source": "exam",
    "topic": "Távközlés és átviteltechnika",
    "prompt": "Mi a nagyelosztó szerepe a hálózatban?",
    "options": [
      "A törzskábelek és az elosztó hálózatok között teremt kapcsolatot.",
      "Az épületen belüli elosztást végzi.",
      "A központ oldali elosztó, mely meghatározza a jelek továbbításának irányát.",
      "Az oszlopokra kihelyezett osztók, melyek az előfizetői végpontokat tartalmazzák."
    ],
    "correct": [
      0
    ],
    "multi": false
  },
  {
    "id": "osz-2022-6_2",
    "years": [
      2022
    ],
    "source": "exam",
    "topic": "Távközlés és átviteltechnika",
    "prompt": "Miről kapta a nevét a koszorús kábel?",
    "options": [
      "A kábel rögzítésénél használatos bilincsről kapta a nevét.",
      "A kábel belsejében található megfogató elemről kapta az elnevezését.",
      "A kábel érnégyeseinek elhelyezkedéséről nevezték el.",
      "A kábel központi eleme koszorút alkot, erről kapta a nevét."
    ],
    "correct": [
      2
    ],
    "multi": false
  },
  {
    "id": "osz-2022-7_2",
    "years": [
      2022
    ],
    "source": "exam",
    "topic": "Távközlés és átviteltechnika",
    "prompt": "Melyik sodrott érpár tartalmaz árnyékolást és fémfóliát is?",
    "options": [
      "UTP",
      "F-UTP",
      "FTP",
      "SFTP",
      "S-STP"
    ],
    "correct": [
      3,
      4
    ],
    "multi": true
  },
  {
    "id": "osz-2022-8_3",
    "years": [
      2022
    ],
    "source": "exam",
    "topic": "Távközlés és átviteltechnika",
    "prompt": "Melyik állítás igaz a monomódusú szálakra?",
    "options": [
      "Csak egy irányban terjedhet benne a fény.",
      "A kis magátmérő miatt csak a maggal párhuzamosan terjed benne a fény.",
      "A mag törésmutatója kisebb, mint a héj törésmutatója.",
      "A monomódusú szál csak LAN hálózatokban alkalmazható."
    ],
    "correct": [
      1
    ],
    "multi": false
  },
  {
    "id": "osz-2022-9_3",
    "years": [
      2022
    ],
    "source": "exam",
    "topic": "Távközlés és átviteltechnika",
    "prompt": "Mekkora a fény terjedési sebessége egy n = 1,5 törésmutatójú optikai szálban?",
    "options": [
      "200 000 km/s",
      "300 000 km/s",
      "1,5.108 m/s",
      "2,5.108 m/s"
    ],
    "correct": [
      0
    ],
    "multi": false
  },
  {
    "id": "osz-2022-11_3",
    "years": [
      2022
    ],
    "source": "exam",
    "topic": "Távközlés és átviteltechnika",
    "prompt": "Mekkora a kvarcüveg fajlagos csillapítása 1300 nm-en?",
    "options": [
      "0,15 dB/km",
      "0,24 dB/km",
      "0,36 dB/km",
      "0,52 dB/km"
    ],
    "correct": [
      2
    ],
    "multi": false
  },
  {
    "id": "osz-2022-12_2",
    "years": [
      2022
    ],
    "source": "exam",
    "topic": "Távközlés és átviteltechnika",
    "prompt": "Melyek a megszakító létesítmények egy földben vezetett hálózat esetén?",
    "options": [
      "Akna",
      "KPE cső",
      "Betonszekrény",
      "Béléscső",
      "Kaloda"
    ],
    "correct": [
      0,
      2
    ],
    "multi": true
  },
  {
    "id": "osz-2022-13_2",
    "years": [
      2022
    ],
    "source": "exam",
    "topic": "Távközlés és átviteltechnika",
    "prompt": "Milyen előírások vonatkoznak a munkaárok kiásásánál a nyomvonalas hálózatok esetén?",
    "options": [
      "Csak gépi módszerrel történhet a kiásás.",
      "Laza szerkezetű talaj esetén az árok oldalát dúcolni kell.",
      "A gödör aljára vízgyűjtő zsompot kell építeni.",
      "A gödör alját csövezés előtt le kell betonozni.",
      "Gondoskodni kell az árok víztelenítéséről."
    ],
    "correct": [
      1,
      4
    ],
    "multi": true
  },
  {
    "id": "osz-2022-14_2",
    "years": [
      2022
    ],
    "source": "exam",
    "topic": "Távközlés és átviteltechnika",
    "prompt": "Hogyan történik a kábel behúzása a kiépített alépítménybe?",
    "options": [
      "Az alépítmény építése közben már el van helyezve a kábel.",
      "Kézzel áttolják a kábelt a KPE csöveken keresztül.",
      "Behúzó szál segítségével gépi úton áthúzzák a kábelt.",
      "Levegő segítségével befújják a kábeleket az alépítménybe."
    ],
    "correct": [
      2,
      3
    ],
    "multi": true
  },
  {
    "id": "osz-2022-15_3",
    "years": [
      2022
    ],
    "source": "exam",
    "topic": "Távközlés és átviteltechnika",
    "prompt": "A távközlési oszlopokat mikor kell támasztékkal ellátni?",
    "options": [
      "Nem kötelező.",
      "Ha nem egyenes vonalban halad tovább a kábel.",
      "Az utolsó oszlopnál, ahonnan a kábel már a föld alatt folytatódik.",
      "Minden esetben, hogy a környezeti hatásoknak ellenálljon."
    ],
    "correct": [
      1
    ],
    "multi": false
  },
  {
    "id": "osz-2022-16",
    "years": [
      2022
    ],
    "source": "exam",
    "topic": "Távközlés és átviteltechnika",
    "prompt": "Mekkora lehet a hurokellenállás maximális megengedett mértéke 0,6 mm átmérő esetén?",
    "options": [
      "300 Ω/km",
      "130 Ω/km",
      "73,2 Ω/km",
      "54,4 Ω/km"
    ],
    "correct": [
      2
    ],
    "multi": false
  },
  {
    "id": "osz-2022-17_3",
    "years": [
      2022
    ],
    "source": "exam",
    "topic": "Távközlés és átviteltechnika",
    "prompt": "Mit jelent a reflexiós csillapítás?",
    "options": [
      "A reflektált jel szintcsökkenését a kábel mentén.",
      "A haladó jel veszteségét a kábel mentén.",
      "A kábel csillapítása a bemenet és a kimenet között.",
      "A reflektált jel szintcsökkenése a haladó jelhez képest."
    ],
    "correct": [
      3
    ],
    "multi": false
  },
  {
    "id": "osz-2022-18_2",
    "years": [
      2022
    ],
    "source": "exam",
    "topic": "Távközlés és átviteltechnika",
    "prompt": "Hogyan mérhetünk egy aktív szakaszon hibaarányt?",
    "options": [
      "A vonalon az összes átküldött bitből megvizsgáljuk hány bit hibás.",
      "A vonalra PRBS jelet adva, megvizsgáljuk a meghibásodott bitek számát.",
      "A tartalék vonalra PRBS jelet adva vizsgáljuk a hibás bitek számát.",
      "Az aktív vonalon egy ismert jelsorozatot (pl. szinkronszót) vizsgálva nézzük a hibás bitszámot."
    ],
    "correct": [
      2,
      3
    ],
    "multi": true
  },
  {
    "id": "osz-2022-19_3",
    "years": [
      2022
    ],
    "source": "exam",
    "topic": "Távközlés és átviteltechnika",
    "prompt": "Mekkora lehet a hibaarány megengedett mértéke NEM SÚLYOS HIBA esetén?",
    "options": [
      "< 10-3",
      "< 10-4",
      "< 10-6",
      "< 10-9"
    ],
    "correct": [
      0
    ],
    "multi": false
  },
  {
    "id": "osz-2020-2",
    "years": [
      2020
    ],
    "source": "exam",
    "topic": "IT alapok és biztonság",
    "prompt": "Milyen színrendszert használnak a nyomtatók?",
    "options": [
      "HSV.",
      "RGB.",
      "CMYK.",
      "CRY."
    ],
    "correct": [
      2
    ],
    "multi": false
  },
  {
    "id": "osz-2020-3",
    "years": [
      2020
    ],
    "source": "exam",
    "topic": "IT alapok és biztonság",
    "prompt": "Egy számítógép összetevőinek kiválasztásakor mely elemek formai tényezőjének kell megegyezni?",
    "options": [
      "Alaplap.",
      "Billentyűzet.",
      "Tápegység.",
      "Hálózati kártya."
    ],
    "correct": [
      0,
      2
    ],
    "multi": true
  },
  {
    "id": "osz-2020-4",
    "years": [
      2020
    ],
    "source": "exam",
    "topic": "IT alapok és biztonság",
    "prompt": "Milyen eszköz segítségével lehet több számítógépet egyetlen monitorhoz és billentyűzethez csatlakoztatni?",
    "options": [
      "UPS.",
      "PS/2.",
      "KVM kapcsoló.",
      "USB hub."
    ],
    "correct": [
      2
    ],
    "multi": false
  },
  {
    "id": "osz-2020-5",
    "years": [
      2020
    ],
    "source": "exam",
    "topic": "IT alapok és biztonság",
    "prompt": "Mi a neve annak a berendezésnek, amely folyamatos és egyenletes tápellátást biztosít a számítógép számára, megvédve azt a hirtelen feszültségingadozásoktól is?",
    "options": [
      "UPS.",
      "Túlfeszültség-védő.",
      "Transzformátor.",
      "BPS."
    ],
    "correct": [
      0
    ],
    "multi": false
  },
  {
    "id": "osz-2020-6",
    "years": [
      2020
    ],
    "source": "exam",
    "topic": "IT alapok és biztonság",
    "prompt": "Melyik adattároló eszköz működik mágneses elven?",
    "options": [
      "SSD.",
      "Merevlemez.",
      "CD lemezmeghajtó.",
      "Szalagos háttértároló."
    ],
    "correct": [
      1,
      3
    ],
    "multi": true
  },
  {
    "id": "osz-2020-7",
    "years": [
      2020
    ],
    "source": "exam",
    "topic": "IT alapok és biztonság",
    "prompt": "Melyik partíciót használja a Windows operációs rendszer egy számítógép indításához?",
    "options": [
      "A kiterjesztett partíciót.",
      "A logikai partíciót.",
      "A RAID partíciót.",
      "Az aktív partíciót."
    ],
    "correct": [
      3
    ],
    "multi": false
  },
  {
    "id": "osz-2020-8",
    "years": [
      2020
    ],
    "source": "exam",
    "topic": "IT alapok és biztonság",
    "prompt": "Melyik hálózati eszköz generálja újra a jeleket a hálózat szegmentálása nélkül?",
    "options": [
      "Modem.",
      "Forgalomirányító.",
      "Kapcsoló.",
      "Hub."
    ],
    "correct": [
      3
    ],
    "multi": false
  },
  {
    "id": "osz-2020-9",
    "years": [
      2020
    ],
    "source": "exam",
    "topic": "IT alapok és biztonság",
    "prompt": "Mi okozhatja azt a hibát ha észrevesszük, hogy egy számítógép IP címe 169.254.20.1?",
    "options": [
      "A környező eszközökkel történő ütközés.",
      "A DHCP kiszolgáló nem elérhető.",
      "Helytelen statikus IP címbeállítás.",
      "Elégtelen tápellátás."
    ],
    "correct": [
      1
    ],
    "multi": false
  },
  {
    "id": "osz-2020-10",
    "years": [
      2020
    ],
    "source": "exam",
    "topic": "IT alapok és biztonság",
    "prompt": "Melyik szabványügyi szervezet adta ki az Ethernet szabványokat?",
    "options": [
      "EIA/TIA.",
      "ANSI.",
      "IEEE.",
      "IANA."
    ],
    "correct": [
      2
    ],
    "multi": false
  },
  {
    "id": "osz-2020-11",
    "years": [
      2020
    ],
    "source": "exam",
    "topic": "IT alapok és biztonság",
    "prompt": "Melyik protokollok működnek az OSI modell szállítási rétegében?",
    "options": [
      "HTTPS.",
      "UDP.",
      "TCP.",
      "ICMP."
    ],
    "correct": [
      1,
      2
    ],
    "multi": true
  },
  {
    "id": "osz-2020-12",
    "years": [
      2020
    ],
    "source": "exam",
    "topic": "IT alapok és biztonság",
    "prompt": "Mekkora a Class 3 Bluetooth átvitel maximális hatótávolsága?",
    "options": [
      "1 m.",
      "100 m.",
      "10 m.",
      "1 km."
    ],
    "correct": [
      0
    ],
    "multi": false
  },
  {
    "id": "osz-2020-13",
    "years": [
      2020
    ],
    "source": "exam",
    "topic": "IT alapok és biztonság",
    "prompt": "Melyik belső csatlakozótípust használják laptopokban a vezeték nélküli hálózati kártyák?",
    "options": [
      "USB.",
      "Mini-PCIe.",
      "PCI.",
      "ExpressCard."
    ],
    "correct": [
      1,
      3
    ],
    "multi": true
  },
  {
    "id": "osz-2020-14",
    "years": [
      2020
    ],
    "source": "exam",
    "topic": "IT alapok és biztonság",
    "prompt": "Melyek a kapacitív érintőkijelző jellemzői?",
    "options": [
      "Több mint 3 vezető rétegből áll.",
      "Vezető réteggel bevont üvegfelület.",
      "Az emberi test vezetőkénti működését használja ki.",
      "A rétegek összeérintésekor lép működésbe."
    ],
    "correct": [
      1,
      2
    ],
    "multi": true
  },
  {
    "id": "osz-2020-15",
    "years": [
      2020
    ],
    "source": "exam",
    "topic": "IT alapok és biztonság",
    "prompt": "Mi annak a folyamatnak a neve, amikor két Bluetooth eszköz között kapcsolatot építünk ki?",
    "options": [
      "Egyeztetés.",
      "Párosítás.",
      "Hozzárendelés.",
      "Szinkronizálás."
    ],
    "correct": [
      1
    ],
    "multi": false
  },
  {
    "id": "osz-2020-16",
    "years": [
      2020
    ],
    "source": "exam",
    "topic": "IT alapok és biztonság",
    "prompt": "Melyik az a nyomtatótípus, amelyik a kép előállításához festékport szór a papírra?",
    "options": [
      "Mátrix.",
      "Tintasugaras.",
      "Lézer.",
      "Hő alapú, gőzbuborékos."
    ],
    "correct": [
      2
    ],
    "multi": false
  },
  {
    "id": "osz-2020-17",
    "years": [
      2020
    ],
    "source": "exam",
    "topic": "IT alapok és biztonság",
    "prompt": "Melyik módszer ajánlott ahhoz, hogy egy merevlemezről végleg töröljük a bizalmas információkat?",
    "options": [
      "Formázás.",
      "Átmágnesezés.",
      "Töredezettségmentesítés.",
      "Az operációs rendszer újratelepítése."
    ],
    "correct": [
      1
    ],
    "multi": false
  },
  {
    "id": "osz-2020-18",
    "years": [
      2020
    ],
    "source": "exam",
    "topic": "IT alapok és biztonság",
    "prompt": "Milyen típusú program okozza a reklámok és hirdetések megjelenését az asztalon, mindenféle felhasználói beavatkozás nélkül?",
    "options": [
      "Trójai faló.",
      "Lopakodó vírus.",
      "Kémprogram.",
      "Reklámprogram."
    ],
    "correct": [
      3
    ],
    "multi": false
  },
  {
    "id": "osz-2020-19",
    "years": [
      2020
    ],
    "source": "exam",
    "topic": "IT alapok és biztonság",
    "prompt": "Milyen típusú biztonsági fenyegetés használ e-mailt, ami úgy tűnik, mintha egy legitim feladótól származna, és arra kéri a címzettet, hogy látogasson meg egy honlapot bizalmas adatok megadásához?",
    "options": [
      "Féreg.",
      "Lopakodó vírus.",
      "Reklámprogram.",
      "Adathalászat."
    ],
    "correct": [
      3
    ],
    "multi": false
  },
  {
    "id": "osz-2020-20",
    "years": [
      2020
    ],
    "source": "exam",
    "topic": "IT alapok és biztonság",
    "prompt": "Mi a személyes tűzfal célja a számítógépen?",
    "options": [
      "Növelje az internetes kapcsolat sebességét.",
      "Megvédje a hardvert a tűzveszély ellen.",
      "Szűrje a számítógépről ki- és bejövő forgalmat.",
      "Megvédje a számítógépet a vírusok és rosszindulatú programok ellen."
    ],
    "correct": [
      2
    ],
    "multi": false
  },
  {
    "id": "osz-2020-1",
    "years": [
      2020
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Mit nevezünk wikinek?",
    "options": [
      "Online megbeszélés.",
      "Hang-alapú médium, amelyet nagyszámú közönség számára használnak.",
      "Olyan tudásbázis egy weboldalon, amelyet emberek csoportja tud szerkeszteni és lektorálni.",
      "Interneten közzétett személyes napló."
    ],
    "correct": [
      2
    ],
    "multi": false
  },
  {
    "id": "osz-2020-2_2",
    "years": [
      2020
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Hogyan nevezzük azt az IP címet, amely a csomagot az állomáshoz irányítja vissza?",
    "options": [
      "Visszahurkolási (loopback) cím.",
      "Alapértelmezett átjáró.",
      "Csoportos cím.",
      "Szórási cím."
    ],
    "correct": [
      0
    ],
    "multi": false
  },
  {
    "id": "osz-2020-3_2",
    "years": [
      2020
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Milyen információk adódnak a PDU-hoz a hálózatelérési rétegben?",
    "options": [
      "IP fejléc.",
      "TCP fejléc.",
      "Keret fejléc.",
      "Cél IP cím."
    ],
    "correct": [
      2
    ],
    "multi": false
  },
  {
    "id": "osz-2020-4_2",
    "years": [
      2020
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Melyik szervezet fejlesztette ki a hálózatoknál használt OSI referenciamodellt?",
    "options": [
      "ISOC.",
      "ISO.",
      "TIA.",
      "EIA."
    ],
    "correct": [
      1
    ],
    "multi": false
  },
  {
    "id": "osz-2020-5_2",
    "years": [
      2020
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Milyen típusú cím a 01-00-5E-0A-00-02?",
    "options": [
      "Olyan cím, amellyel az állomások egy bizonyos csoportját érhetjük el.",
      "Olyan cím, amivel egy helyi alhálózat minden állomását elérhetjük.",
      "Olyan cím, amellyel egy hálózat minden állomását elérhetjük.",
      "Egy állomás fizikai címe."
    ],
    "correct": [
      0
    ],
    "multi": false
  },
  {
    "id": "osz-2020-6_2",
    "years": [
      2020
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Milyen előnyei vannak az UDP-protokollnak a TCP-vel szemben?",
    "options": [
      "Az UDP nyugtázza a fogadott adatokat.",
      "Az UDP-kommunikáció hibamentes átvitelt biztosít.",
      "Az UDP helyreállítja a nem megfelelő sorrendben érkező szegmenseket.",
      "Az UDP-kommunikáció kisebb többletterheléssel jár."
    ],
    "correct": [
      3
    ],
    "multi": false
  },
  {
    "id": "osz-2020-7_2",
    "years": [
      2020
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Melyik állítás igaz egy „A” osztályú IPv4-es címre?",
    "options": [
      "Az első oktet hálózati cím, a másik három állomások címzésére használható.",
      "Alapértelmezett alhálózati maszkja: 255.255.255.0",
      "Alapértelmezett alhálózati maszkja: 255.0.0.0",
      "Az első három oktet hálózati cím, az utolsó pedig állomások címzésére használható."
    ],
    "correct": [
      0,
      2
    ],
    "multi": true
  },
  {
    "id": "osz-2020-8_2",
    "years": [
      2020
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Melyik lesz a 172.16.192.0/23 hálózat utolsó állomáscíme?",
    "options": [
      "172.16.192.254",
      "172.16.192.255",
      "172.16.193.254",
      "172.16.193.255"
    ],
    "correct": [
      2
    ],
    "multi": false
  },
  {
    "id": "osz-2020-9_2",
    "years": [
      2020
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Milyen típusú eszközökhöz rendelnek jellemzően statikus IP-címet?",
    "options": [
      "Laptopok.",
      "Hubok.",
      "Hálózati nyomtatók.",
      "Webszerverek."
    ],
    "correct": [
      2,
      3
    ],
    "multi": true
  },
  {
    "id": "osz-2020-10_2",
    "years": [
      2020
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Hány állomáscím osztható ki a 192.100.10.192/26 hálózatban?",
    "options": [
      "63.",
      "64.",
      "66.",
      "62."
    ],
    "correct": [
      3
    ],
    "multi": false
  },
  {
    "id": "osz-2020-11_2",
    "years": [
      2020
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Melyik feladatért felelős a helyi DNS-szerver?",
    "options": [
      "Név - IP cím hozzárendelés biztosítása belső állomások számára.",
      "A DNS-tábla frissítése minden helyi állomáson.",
      "Az ISP-szerver karbantartása.",
      "Névfeloldási kérések továbbítása a szerverek között."
    ],
    "correct": [
      0,
      3
    ],
    "multi": true
  },
  {
    "id": "osz-2020-12_2",
    "years": [
      2020
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Melyik protokoll biztosítja az e-mailek egyszerű, központi tárolását és biztonsági mentését?",
    "options": [
      "DHCP.",
      "SMTP.",
      "IMAP.",
      "POP."
    ],
    "correct": [
      2
    ],
    "multi": false
  },
  {
    "id": "osz-2020-13_2",
    "years": [
      2020
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Milyen típusú VLAN-t használhatunk a kapcsoló eléréséhez és konfigurálásához?",
    "options": [
      "Natív VLAN-t.",
      "Alapértelmezett VLAN-t.",
      "Adat VLAN-t.",
      "Felügyeleti VLAN-t."
    ],
    "correct": [
      3
    ],
    "multi": false
  },
  {
    "id": "osz-2020-14_2",
    "years": [
      2020
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Egy forgalomirányító egy adott célhálózathoz több útvonalat tanul meg ugyanazon forgalomirányító protokoll által. Melyik tényező alapján fogja kiválasztani a legjobb útvonalat a csomagok továbbításához?",
    "options": [
      "Az útvonalak sorrendje az irányítótáblában.",
      "A legalacsonyabb mérték.",
      "A legnagyobb sávszélességű kimenő interfész.",
      "A szomszéd forgalomirányítók megbízhatósága."
    ],
    "correct": [
      1
    ],
    "multi": false
  },
  {
    "id": "osz-2020-15_2",
    "years": [
      2020
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Milyen statikus útvonalat állítunk be, amikor következő ugrás IP-címet és kimenő interfészt is megadunk?",
    "options": [
      "Rekurzív statikus útvonal.",
      "Közvetlenül csatlakoztatott statikus útvonal.",
      "Teljesen meghatározott statikus útvonal.",
      "Lebegő statikus útvonal."
    ],
    "correct": [
      2
    ],
    "multi": false
  },
  {
    "id": "osz-2020-17_2",
    "years": [
      2020
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Mely állítás(ok) igaz(ak) a dinamikus RIPv1 forgalomirányító protokollra?",
    "options": [
      "Osztály nélküli protokoll.",
      "Rendszeres időközönként küldi szomszédainak a frissítéseket.",
      "A frissítések küldéséhez csoportos címzést használ.",
      "Távolságvektor alapú protokoll."
    ],
    "correct": [
      1,
      3
    ],
    "multi": true
  },
  {
    "id": "osz-2020-18_2",
    "years": [
      2020
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Melyik kulcsszó használható hozzáférési listákban a helyettesítő maszk, a cím vagy egy helyettesítő maszk pár helyett?",
    "options": [
      "Host.",
      "All.",
      "Some.",
      "Any."
    ],
    "correct": [
      0,
      3
    ],
    "multi": true
  },
  {
    "id": "osz-2020-19_2",
    "years": [
      2020
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Egy kapcsolónál melyik kapcsolási mód biztosít hibamentes adattovábbítást?",
    "options": [
      "Töredékmentes.",
      "Integritás-vizsgáló.",
      "Gyors-továbbítás.",
      "Tárol és továbbít."
    ],
    "correct": [
      3
    ],
    "multi": false
  },
  {
    "id": "osz-2020-20_2",
    "years": [
      2020
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Mi az előnye a dinamikus irányítóprotokolloknak a statikus forgalomirányítással szemben?",
    "options": [
      "Könnyebb megvalósítani.",
      "Kisebb az erőforrásigénye.",
      "Biztonságosabban kezeli az irányítási frissítéséket.",
      "Aktívan keres új útvonalakat, ha a jelenlegi elérhetetlen lesz."
    ],
    "correct": [
      3
    ],
    "multi": false
  },
  {
    "id": "osz-2020-III/1",
    "years": [
      2020
    ],
    "source": "exam",
    "topic": "Egyenáramú hálózatok",
    "prompt": "Mely állítások igazak az alábbiak közül?",
    "options": [
      "A fajlagos ellenállás értékét 20°C hőmérsékletű anyagon (méréssel) határozzák meg.",
      "A vezeték vezetőképessége a vezeték hosszával egyenesen, a vezeték keresztmetszetével fordítottan arányos.",
      "Az áramkör bármely két pontja között átfolyó áram erőssége egyenesen arányos a két pont között lévő feszültséggel.",
      "Az áramkör valamely két pontja közötti ellenálláson a két pont között mérhető feszültségnek és az átfolyó áramnak a szorzatát értjük."
    ],
    "correct": [
      0,
      2
    ],
    "multi": true
  },
  {
    "id": "osz-2020-3_3",
    "years": [
      2020
    ],
    "source": "exam",
    "topic": "Egyenáramú hálózatok",
    "prompt": "Mit nevezünk sönt ellenállásnak?",
    "options": [
      "A feszültségmérő műszerben az alapműszer védelmében alkalmazott ellenállást.",
      "A feszültségmérő műszerben a kívánt feszültségosztás elérésére alkalmazott ellenállást.",
      "Az árammérő műszerben az áram egy részének elterelésére, a műszerrel párhuzamosan bekötött ellenállást.",
      "Az árammérő műszerben az áram növelésére alkalmazott, a műszerrel sorosan bekötött ellenállást."
    ],
    "correct": [
      2
    ],
    "multi": false
  },
  {
    "id": "osz-2020-4_3",
    "years": [
      2020
    ],
    "source": "exam",
    "topic": "Egyenáramú hálózatok",
    "prompt": "Mekkora az ellenállás hálózat eredő ellenállása? 2 kΩ 2 kΩ 2 kΩ 2 kΩ",
    "options": [
      "2 kΩ",
      "1,5 kΩ",
      "1,2 kΩ",
      "1 kΩ"
    ],
    "correct": [
      2
    ],
    "multi": false
  },
  {
    "id": "osz-2020-5_3",
    "years": [
      2020
    ],
    "source": "exam",
    "topic": "Egyenáramú hálózatok",
    "prompt": "Mekkora az ellenállás hálózat eredő ellenállása? 2 kΩ 2 kΩ 2 kΩ 2 kΩ 2 kΩ 2 kΩ",
    "options": [
      "2 kΩ",
      "1 kΩ",
      "0,75 kΩ",
      "0,5 kΩ"
    ],
    "correct": [
      2
    ],
    "multi": false
  },
  {
    "id": "osz-2020-6_3",
    "years": [
      2020
    ],
    "source": "exam",
    "topic": "Egyenáramú hálózatok",
    "prompt": "Mekkora áram folyik a generátoron, ha U = 11 V, R1 = 3 kΩ, R2 = 2 kΩ, R3 = 1 kΩ. I U V",
    "options": [
      "1 mA",
      "2,5 mA",
      "3 mA",
      "6,6 mA"
    ],
    "correct": [
      2
    ],
    "multi": false
  },
  {
    "id": "osz-2020-7_3",
    "years": [
      2020
    ],
    "source": "exam",
    "topic": "Egyenáramú hálózatok",
    "prompt": "Egy 120 Ω-os, 0,5 W terhelhetőségű potenciométeren mekkora maximális áram engedhető meg?",
    "options": [
      "42 mA",
      "60 mA",
      "64,5 mA",
      "140 mA"
    ],
    "correct": [
      2
    ],
    "multi": false
  },
  {
    "id": "osz-2020-8_3",
    "years": [
      2020
    ],
    "source": "exam",
    "topic": "Egyenáramú hálózatok",
    "prompt": "Mekkora a keresztmetszete annak a rézvezetőnek, melynek hossza l = 120 m és ezen a szakaszon mért ellenállása R = 4 Ω? (ρ = 1,75 10-8Ωm)",
    "options": [
      "21 mm2",
      "3 mm2",
      "0,52 mm2",
      "0,3 mm2"
    ],
    "correct": [
      2
    ],
    "multi": false
  },
  {
    "id": "osz-2020-9_3",
    "years": [
      2020
    ],
    "source": "exam",
    "topic": "Egyenáramú hálózatok",
    "prompt": "Mekkora a távolság két pontszerű test között, ha közöttük 90 N taszítóerő lép fel és töltésük egyaránt 0,6 mAs?",
    "options": [
      "1 m",
      "3 m",
      "6 m",
      "9 m"
    ],
    "correct": [
      2
    ],
    "multi": false
  },
  {
    "id": "osz-2020-10_3",
    "years": [
      2020
    ],
    "source": "exam",
    "topic": "Egyenáramú hálózatok",
    "prompt": "Mely állítások igazak a mágneses indukcióra az alábbiak közül?",
    "options": [
      "A mágneses mező erősségére jellemző vektormennyiség.",
      "Nagysága egyenesen arányos a vezetőn átfolyó áram nagyságával.",
      "Iránya a mező irányával ellentétes.",
      "Nagysága az indukcióvonalak sűrűségével érzékeltethető."
    ],
    "correct": [
      0,
      3
    ],
    "multi": true
  },
  {
    "id": "osz-2020-14_3",
    "years": [
      2020
    ],
    "source": "exam",
    "topic": "Váltakozóáramú hálózatok",
    "prompt": "Mekkora az eredő impedanciája annak a Z1 = 40 Ω és a Z2 = 30 Ω impedanciáknak, melyek között 90 fokos fáziskülönbség van?",
    "options": [
      "70 Ω",
      "55 Ω",
      "50 Ω",
      "40 Ω"
    ],
    "correct": [
      2
    ],
    "multi": false
  },
  {
    "id": "osz-2020-15_3",
    "years": [
      2020
    ],
    "source": "exam",
    "topic": "Váltakozóáramú hálózatok",
    "prompt": "Egy 100 Ω-os, 30° jellemzőjű impedancián 0,5 A áram folyik. Mekkora a meddő teljesítmény?",
    "options": [
      "50 W",
      "25 W",
      "20 W",
      "12,5 W"
    ],
    "correct": [
      3
    ],
    "multi": false
  },
  {
    "id": "osz-2020-16_2",
    "years": [
      2020
    ],
    "source": "exam",
    "topic": "Váltakozóáramú hálózatok",
    "prompt": "Mekkora a határfrekvencia értéke egy soros RL kapcsolásban, ha az ellenállás 40 Ω, az induktivitás 3,2 mH?",
    "options": [
      "2 Hz",
      "400 Hz",
      "1 kHz",
      "2 kHz"
    ],
    "correct": [
      3
    ],
    "multi": false
  },
  {
    "id": "osz-2020-17_3",
    "years": [
      2020
    ],
    "source": "exam",
    "topic": "Váltakozóáramú hálózatok",
    "prompt": "Egy tekercs induktivitása 0,4 H, ohmos ellenállása 50 Hz-en 20 Ω (soros veszteség). Mekkora az impedancia értéke?",
    "options": [
      "25 Ω",
      "54 Ω",
      "124 Ω",
      "1,3 kΩ"
    ],
    "correct": [
      1
    ],
    "multi": false
  },
  {
    "id": "osz-2020-18_3",
    "years": [
      2020
    ],
    "source": "exam",
    "topic": "Egyenáramú hálózatok",
    "prompt": "Mekkora egy párhuzamos RL kapcsolás impedanciájának a szöge 50 Hz-en, ha R = 40 Ω és L = 32 mH?",
    "options": [
      "45°",
      "63,5°",
      "76°",
      "88°"
    ],
    "correct": [
      2
    ],
    "multi": false
  },
  {
    "id": "osz-2020-19_3",
    "years": [
      2020
    ],
    "source": "exam",
    "topic": "Váltakozóáramú hálózatok",
    "prompt": "Egy soros RC kapcsolásnak mekkora a határfrekvenciája, ha az 50 Ω-os ellenállással egy C = 32 µF-os kondenzátor van sorba kötve?",
    "options": [
      "50 Hz",
      "100 Hz",
      "120 Hz",
      "1,25 kHz"
    ],
    "correct": [
      1
    ],
    "multi": false
  },
  {
    "id": "osz-2020-20_3",
    "years": [
      2020
    ],
    "source": "exam",
    "topic": "Váltakozóáramú hálózatok",
    "prompt": "Mit neveznek rezonanciafrekvenciának egy RLC kapcsolás esetén?",
    "options": [
      "Ahol az impedancia értéke maximális.",
      "Ahol az impedancia értéke nulla.",
      "Ahol a kapacitív és az induktív impedancia értéke egyaránt egyenlő az ellenállás értékével.",
      "Ahol a kapacitív és az induktív ellenállások eredő hatása nulla."
    ],
    "correct": [
      3
    ],
    "multi": false
  },
  {
    "id": "osz-2020-III/1_2",
    "years": [
      2020
    ],
    "source": "exam",
    "topic": "Digitális technika",
    "prompt": "A Boole-algebra szabályai közül melyek igazak az alábbiak közül?",
    "options": [
      "0 = + A",
      "= + A A",
      "A A = +1",
      "1= A"
    ],
    "correct": [
      1,
      3
    ],
    "multi": true
  },
  {
    "id": "osz-2020-2_3",
    "years": [
      2020
    ],
    "source": "exam",
    "topic": "Digitális technika",
    "prompt": "Mely állítás igaz az EXNOR (ekvivalencia) kapu esetén?",
    "options": [
      "A bemenetekre azonos jelet adva a kimeneten „0” jelenik meg.",
      "A kimeneten „0” lesz, ha a bemeneti változók különbözőek.",
      "A bemenetekre „0”-át adva a kimenet „1” lesz.",
      "Ha bemeneti változók valamelyike „1”-es, a kimeneten is „1” jelenik meg."
    ],
    "correct": [
      1,
      2
    ],
    "multi": true
  },
  {
    "id": "osz-2020-8_4",
    "years": [
      2020,
      2016
    ],
    "source": "exam",
    "topic": "Egyenáramú hálózatok",
    "prompt": "Mit nevezünk a félvezetők esetében lavina effektusnak?",
    "options": [
      "A felgyorsult szabad elektronok által a kötésből kiszabadított újabb elektronok áramlását.",
      "A töltéshordozók hirtelen nagyarányú átáramlását a p-n átmenetben.",
      "Az elektromos erőtér hatására felszabaduló elektron többletet.",
      "Nagyarányú elektron kibocsátást a félvezetőkből."
    ],
    "correct": [
      0
    ],
    "multi": false
  },
  {
    "id": "osz-2020-9_4",
    "years": [
      2020
    ],
    "source": "exam",
    "topic": "Műveleti erősítők",
    "prompt": "Mi jellemzi a műveleti erősítőt az alábbiak közül?",
    "options": [
      "Nagy zaj.",
      "Nagy erősítési tényező.",
      "Nagy bemeneti ellenállás.",
      "Nagy kimeneti ellenállás."
    ],
    "correct": [
      1,
      2
    ],
    "multi": true
  },
  {
    "id": "osz-2020-10_4",
    "years": [
      2020,
      2019
    ],
    "source": "exam",
    "topic": "Elektronikai alapkapcsolások",
    "prompt": "Mi a különbség az npn és a pnp tranzisztor között?",
    "options": [
      "A pnp tranzisztor nem alkalmazható erősítőként.",
      "A kristályszerkezetében a szennyezettség fordított.",
      "Erősítőként történő alkalmazás esetén az emitter és a bázis közötti pn átmenetet fordított irányban kell bekötni.",
      "Nincs különbség a kettő között, csak elnevezésbeli az eltérés."
    ],
    "correct": [
      1
    ],
    "multi": false
  },
  {
    "id": "osz-2020-11_3",
    "years": [
      2020
    ],
    "source": "exam",
    "topic": "Elektronikai alapkapcsolások",
    "prompt": "Mire alkalmazhatók a tranzisztorok az alábbiak közül?",
    "options": [
      "Nagyfrekvenciás erősítésre.",
      "Impedancia átalakításra, illesztésre.",
      "Egyenáramok erősítésére.",
      "Feszültség stabilizálására."
    ],
    "correct": [
      0,
      1,
      2
    ],
    "multi": true
  },
  {
    "id": "osz-2020-12_3",
    "years": [
      2020,
      2016
    ],
    "source": "exam",
    "topic": "Elektronikai alapkapcsolások",
    "prompt": "Az erősítő alapkapcsolások közül melyik alkalmazható áramerősítésre?",
    "options": [
      "Közös bázisú alapkapcsolás.",
      "Közös kollektoros alapkapcsolás.",
      "Közös emitteres alapkapcsolás.",
      "Egyik sem, a tranzisztoros alapkapcsolásokkal kizárólag feszültséget lehet erősíteni."
    ],
    "correct": [
      1
    ],
    "multi": false
  },
  {
    "id": "osz-2019-1",
    "years": [
      2019
    ],
    "source": "exam",
    "topic": "IT alapok és biztonság",
    "prompt": "Mi jelent biztonsági veszélyt a lézernyomtatókkal kapcsolatban?",
    "options": [
      "Forró alkatrészek.",
      "Nehézfémek.",
      "Éles modulok.",
      "Veszélyes festékpor."
    ],
    "correct": [
      0
    ],
    "multi": false
  },
  {
    "id": "osz-2019-2",
    "years": [
      2019
    ],
    "source": "exam",
    "topic": "IT alapok és biztonság",
    "prompt": "A munkavállaló megemlíti, hogy egy nagy dokumentumfájl megnyitása a szokásosnál hosszabb időt vesz igénybe. A technikus gyanítja, hogy hiba lehet a merevlemezen. Mi a következő lépés a technikus számára?",
    "options": [
      "Vegye fel a kapcsolatot egy adatmentést végző céggel.",
      "Cserélje ki a merevlemezt egy másikra.",
      "Végezze el a lemez tisztítási eljárását.",
      "Mentse le a felhasználói adatokat a munkaállomásról."
    ],
    "correct": [
      3
    ],
    "multi": false
  },
  {
    "id": "osz-2019-3",
    "years": [
      2019
    ],
    "source": "exam",
    "topic": "IT alapok és biztonság",
    "prompt": "Melyik összetevő a leginkább gyanús, ha égő szagot érez?",
    "options": [
      "CPU.",
      "Tápegység.",
      "RAM.",
      "Merevlemez."
    ],
    "correct": [
      1
    ],
    "multi": false
  },
  {
    "id": "osz-2019-4",
    "years": [
      2019
    ],
    "source": "exam",
    "topic": "IT alapok és biztonság",
    "prompt": "Melyik tisztítóeszközt kell használni a por eltávolításához a számítógépház belsejéből?",
    "options": [
      "Nedves ruha.",
      "Poroló.",
      "Sűrített levegő.",
      "Pamutkendő."
    ],
    "correct": [
      2
    ],
    "multi": false
  },
  {
    "id": "osz-2019-5",
    "years": [
      2019
    ],
    "source": "exam",
    "topic": "IT alapok és biztonság",
    "prompt": "Egy felhasználó éppen cserélte a CPU-t egy PC-ben. Bekapcsolás után a számítógép elindul, de a rendszerindítás közben nem jeleníti meg az új CPU-ról szóló helyes információkat. Mi a probléma legvalószínűbb oka?",
    "options": [
      "Az alaplap hibás BIOS-beállításokkal rendelkezik.",
      "A CPU-t túl kell húzni ahhoz, hogy megfelelően jelenjen meg.",
      "A gyorsabb CPU támogatásához több RAM-ot kell hozzáadni.",
      "Az operációs rendszert frissíteni kell."
    ],
    "correct": [
      0
    ],
    "multi": false
  },
  {
    "id": "osz-2019-6",
    "years": [
      2019
    ],
    "source": "exam",
    "topic": "IT alapok és biztonság",
    "prompt": "Egy technikus most telepítette az új NIC-et egy laptopba. Amikor a kábel be van dugva, a technikus észreveszi, hogy a NIC LED-jei zöldek és egy LED villog. Mit jelent ez általában?",
    "options": [
      "A hálózati kártya működik, maximális adatsebesség mellett.",
      "A hálózati kártya POST funkciót végez a hibák észlelése érdekében.",
      "A hálózati kártya működik, és hálózati aktivitás van.",
      "A hálózati kártya a vezeték nélküli útválasztó rossz portjához csatlakozik."
    ],
    "correct": [
      2
    ],
    "multi": false
  },
  {
    "id": "osz-2019-7",
    "years": [
      2019
    ],
    "source": "exam",
    "topic": "IT alapok és biztonság",
    "prompt": "Mi a különbség az adatközpont és a cloud computing között?",
    "options": [
      "Az adatközpont több eszközt használ az adatok feldolgozásához.",
      "Az adatközpontok felhőalapú számítástechnikát igényelnek, de a cloud computing nem igényel adatközpontokat.",
      "A cloud computing hozzáférést biztosít a megosztott számítástechnikai erőforrásokhoz, míg egy adatközpont olyan létesítmény, amely tárolja és feldolgozza az adatokat.",
      "Nincs különbség. Ezek a kifejezések felcserélhetőek."
    ],
    "correct": [
      2
    ],
    "multi": false
  },
  {
    "id": "osz-2019-8",
    "years": [
      2019
    ],
    "source": "exam",
    "topic": "IT alapok és biztonság",
    "prompt": "Melyik speciális karaktert kell használni a mappa nevének végén, ami a mappát adminisztrátori megosztásként azonosítja?",
    "options": [
      "$.",
      "#.",
      "!.",
      "~."
    ],
    "correct": [
      0
    ],
    "multi": false
  },
  {
    "id": "osz-2019-9",
    "years": [
      2019
    ],
    "source": "exam",
    "topic": "IT alapok és biztonság",
    "prompt": "Mely biztonsági technológia használ passzív monitorozást a hálózati forgalomban azzal a céllal, hogy észleljen egy lehetséges támadást?",
    "options": [
      "IPS.",
      "Tűzfal.",
      "IDS.",
      "Proxy szerver."
    ],
    "correct": [
      2
    ],
    "multi": false
  },
  {
    "id": "osz-2019-10",
    "years": [
      2019
    ],
    "source": "exam",
    "topic": "IT alapok és biztonság",
    "prompt": "Milyen kifejezést használunk a kétoldalas nyomtatásra?",
    "options": [
      "Pufferelés.",
      "Várólista.",
      "IR nyomtatás.",
      "Duplex nyomtatás."
    ],
    "correct": [
      3
    ],
    "multi": false
  },
  {
    "id": "osz-2019-11",
    "years": [
      2019
    ],
    "source": "exam",
    "topic": "IT alapok és biztonság",
    "prompt": "Melyik megoldás biztosítja a biztonságos hozzáférést egy kisméretű irodában található kiszolgálóhoz DMZ használata vagy hardveres tűzfal megvásárlása nélkül?",
    "options": [
      "MAC cím szűrés.",
      "Port átirányítás.",
      "A vezetéknélküli hozzáférési pont biztonságos beállítása.",
      "Hash beállítása."
    ],
    "correct": [
      1
    ],
    "multi": false
  },
  {
    "id": "osz-2019-12",
    "years": [
      2019
    ],
    "source": "exam",
    "topic": "IT alapok és biztonság",
    "prompt": "A technikus észreveszi, hogy a munkavállaló egy illetéktelen vezeték nélküli útválasztót csatlakoztatott a vállalati hálózathoz, hogy a munkavállaló Wi-Fi lefedettséget kaphasson. A technikus azonnal jelentést tesz a főnökének. Mi a következő lépés?",
    "options": [
      "Kapcsolja ki az SSID szórást.",
      "Megnézi, hogy jól van-e beállítva az eszköz.",
      "Azonnal eltávolítja az eszközt a hálózatról.",
      "Csatlakoztat egy vállalati AP-t a munkavállaló részére."
    ],
    "correct": [
      2
    ],
    "multi": false
  },
  {
    "id": "osz-2019-13",
    "years": [
      2019
    ],
    "source": "exam",
    "topic": "IT alapok és biztonság",
    "prompt": "A TCP/IP-modell melyik rétegén fut az útválasztás?",
    "options": [
      "Szállítási.",
      "Hálózat elérési.",
      "Internet.",
      "Alkalmazási."
    ],
    "correct": [
      2
    ],
    "multi": false
  },
  {
    "id": "osz-2019-14",
    "years": [
      2019
    ],
    "source": "exam",
    "topic": "IT alapok és biztonság",
    "prompt": "Mi a következő IPv6-os cím helyes tömörített formátuma? 2001:0db8:eeff:000a:0000:0000: 0000:0001",
    "options": [
      "2001:db8:eeff:a:::1",
      "2001:db8:eeff:a::1",
      "2001:db8:eeff:a::0001",
      "2001:db8:eeff:a:1"
    ],
    "correct": [
      1
    ],
    "multi": false
  },
  {
    "id": "osz-2019-15",
    "years": [
      2019
    ],
    "source": "exam",
    "topic": "IT alapok és biztonság",
    "prompt": "Melyik hálózati eszköz regenerálja az adatjeleket a hálózat szegmentálása nélkül?",
    "options": [
      "HUB.",
      "Kapcsoló.",
      "Forgalomirányító.",
      "Modem."
    ],
    "correct": [
      0
    ],
    "multi": false
  },
  {
    "id": "osz-2019-16",
    "years": [
      2019
    ],
    "source": "exam",
    "topic": "IT alapok és biztonság",
    "prompt": "Egy diák segít egy barátjának az otthoni számítógépen, amely nem fér hozzá az internethez. A vizsgálat során a hallgató felfedezi, hogy a számítógép a 169.254.100.88 IP-címet kapta. Mi okozhatja az ilyen IP címet?",
    "options": [
      "Csökkent a számítógép energiaellátása.",
      "Interferencia.",
      "Hiányosan beállított statikus cím.",
      "Elérhetetlen DHCP szerver."
    ],
    "correct": [
      3
    ],
    "multi": false
  },
  {
    "id": "osz-2019-17",
    "years": [
      2019
    ],
    "source": "exam",
    "topic": "IT alapok és biztonság",
    "prompt": "Mely szabványügyi szervezet teszi közzé az aktuális Ethernet szabványokat?",
    "options": [
      "ANSI.",
      "IEEE.",
      "CCITT.",
      "ASCII."
    ],
    "correct": [
      1
    ],
    "multi": false
  },
  {
    "id": "osz-2019-18",
    "years": [
      2019
    ],
    "source": "exam",
    "topic": "IT alapok és biztonság",
    "prompt": "Mi az Android operációs rendszer jellemzője?",
    "options": [
      "Az Android-alkalmazások csak a Google Play-en tölthetők le.",
      "Az Android nyílt forráskódú és lehetővé teszi bárkinek, hogy hozzájáruljon fejlesztéséhez.",
      "Minden elérhető Android alkalmazást a Google tesztelt.",
      "Az Android minden implementációja megköveteli a Google számára fizetendő jogdíjat."
    ],
    "correct": [
      1
    ],
    "multi": false
  },
  {
    "id": "osz-2019-19",
    "years": [
      2019
    ],
    "source": "exam",
    "topic": "IT alapok és biztonság",
    "prompt": "Mi a megfelelő CIDR előtag-jelölés a 255.192.0.0 alhálózati maszkhoz?",
    "options": [
      "/16.",
      "/9.",
      "/13.",
      "/10."
    ],
    "correct": [
      3
    ],
    "multi": false
  },
  {
    "id": "osz-2019-20",
    "years": [
      2019
    ],
    "source": "exam",
    "topic": "IT alapok és biztonság",
    "prompt": "Melyik protokoll működik a TCP/IP modell szállítási rétegében?",
    "options": [
      "UDP.",
      "FTP.",
      "IP.",
      "ICMP."
    ],
    "correct": [
      0
    ],
    "multi": false
  },
  {
    "id": "osz-2019-21",
    "years": [
      2019
    ],
    "source": "exam",
    "topic": "IT alapok és biztonság",
    "prompt": "Milyen típusú hálózattal kapcsolhatunk össze nyomtatót, egeret és billentyűzetet egy adott számítógéppel vezeték nélkül és rövid hatótávval?",
    "options": [
      "MAN.",
      "WLAN.",
      "PAN.",
      "LAN."
    ],
    "correct": [
      2
    ],
    "multi": false
  },
  {
    "id": "osz-2019-22",
    "years": [
      2019
    ],
    "source": "exam",
    "topic": "IT alapok és biztonság",
    "prompt": "A felhasználó egy olyan netbookot használ, amelyben a maximálisan telepíthető 1 GB RAM van, de a teljesítmény gyenge. Milyen Windows rendszer segédprogramot lehet használni ebben a helyzetben?",
    "options": [
      "Műveletközpont.",
      "ReadyBoost.",
      "Eszközkezelő.",
      "Hálózati megosztás."
    ],
    "correct": [
      1
    ],
    "multi": false
  },
  {
    "id": "osz-2019-23",
    "years": [
      2019
    ],
    "source": "exam",
    "topic": "IT alapok és biztonság",
    "prompt": "Mely állítás igaz a visszaállítási pontokra?",
    "options": [
      "Biztonsági másolatot készítenek a személyes adatfájlokról.",
      "A technikus mindig az operációs rendszer frissítése után hozza létre őket.",
      "Ezek tartalmazzák a Windows operációs rendszer által használt rendszer- és rendszerleíróadatbázis-beállításokat.",
      "Visszaállítják a sérült vagy törölt személyes fájlokat."
    ],
    "correct": [
      2
    ],
    "multi": false
  },
  {
    "id": "osz-2019-24",
    "years": [
      2019
    ],
    "source": "exam",
    "topic": "IT alapok és biztonság",
    "prompt": "Mit jelent az \"overclocking\" kifejezés?",
    "options": [
      "A CPU sebességének növelését a gyártó ajánlásán túl.",
      "Az alaplap buszsebességének megváltoztatása a csatolt adapterek sebességének növelése érdekében.",
      "Gyorsabb memória használatát.",
      "Az alaplapi óra beállítását."
    ],
    "correct": [
      0
    ],
    "multi": false
  },
  {
    "id": "osz-2019-25",
    "years": [
      2019
    ],
    "source": "exam",
    "topic": "IT alapok és biztonság",
    "prompt": "Hol tárolják az elmentett BIOS konfigurációs adatokat?",
    "options": [
      "ROM.",
      "CMOS.",
      "HDD.",
      "Cache."
    ],
    "correct": [
      1
    ],
    "multi": false
  },
  {
    "id": "osz-2019-1_2",
    "years": [
      2019
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Mi az a rollover kábel?",
    "options": [
      "9 eres soros kábel trapéz alakú csatlakozóval.",
      "RJ-45 csatlakozós kábel, konfigurálásra használják.",
      "Széles csatlakozós sötétkék kábel, WAN kapcsolatokhoz.",
      "A keresztkötésű kábel másik neve."
    ],
    "correct": [
      1
    ],
    "multi": false
  },
  {
    "id": "osz-2019-2_2",
    "years": [
      2019
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Mit jelent a CSMA/CA rövidítés CA része?",
    "options": [
      "Szomszéd felderítés.",
      "Ütközés detektálás.",
      "Automatikus kábeltípus felismerés.",
      "Ütközés elkerülés."
    ],
    "correct": [
      3
    ],
    "multi": false
  },
  {
    "id": "osz-2019-3_2",
    "years": [
      2019
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Melyik az átviteli közegekre vonatkozó helyes állítás?",
    "options": [
      "Az optikai átvitel kevésbé érzékeny az EMI-re, mint a réz alapú.",
      "Az optikai átvitel egyik legnagyobb problémája az áthallás.",
      "A rézkábel végződtetéséhez drágább berendezések szükségesek.",
      "A rézkábel vékonyabb, mint az optikai, ezért egyszerre 16-osával fektetik le."
    ],
    "correct": [
      0
    ],
    "multi": false
  },
  {
    "id": "osz-2019-4_2",
    "years": [
      2019
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Melyik a legfelső TCP/IP modellbeli réteg?",
    "options": [
      "Megjelenítési.",
      "Viszony.",
      "Alkalmazási.",
      "Felhasználói."
    ],
    "correct": [
      2
    ],
    "multi": false
  },
  {
    "id": "osz-2019-5_2",
    "years": [
      2019
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Egy kapcsoló eltárolhat-e egy portjához több MAC-címet?",
    "options": [
      "Nem, mert a memóriájában nem fér el több.",
      "Nem, mert nem tudná, hogy merre kell továbbítani a keretet.",
      "Igen, ez normális működés.",
      "Igen, de azon a porton nem lehet másik kapcsoló, mert összezavarná."
    ],
    "correct": [
      2
    ],
    "multi": false
  },
  {
    "id": "osz-2019-6_2",
    "years": [
      2019
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "A rendszergazda egy munkaállomáson 255.255.255.0 helyett 255.255.0.0 alhálózati maszkot adott meg. Mi igaz erre az esetre?",
    "options": [
      "Hibaüzenetet nem kap, de előfordulhat, hogy távoli állomásokkal igen, saját alhálózatának bizonyos gépeivel pedig nem tud kommunikálni.",
      "Hibaüzenetet nem kap, az állomás DHCP-vel kér helyes maszkot az átjárótól.",
      "Nem lehet elrontani, a beállító felület figyelmeztetni fog a hibára.",
      "Figyelmeztetést kap, majd a maszkot az átjáróból és a saját IP-címéből kiszámolja az állomás és javítva ajánlja fel."
    ],
    "correct": [
      0
    ],
    "multi": false
  },
  {
    "id": "osz-2019-7_2",
    "years": [
      2019
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Melyik IP-cím osztályba tartozik a 130.46.98.55 cím?",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "correct": [
      1
    ],
    "multi": false
  },
  {
    "id": "osz-2019-8_2",
    "years": [
      2019
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Mi alapján végzi döntéseit a forgalomirányító?",
    "options": [
      "A kapcsolótáblája IP-címei és portjai alapján.",
      "Az ARP-táblája MAC-IP párosai alapján.",
      "A kapcsolótáblája alhálózat és port párosai alapján.",
      "Irányítótáblája alhálózatai és következő ugrásai alapján."
    ],
    "correct": [
      3
    ],
    "multi": false
  },
  {
    "id": "osz-2019-9_2",
    "years": [
      2019
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Mi az, amire a TCP képes, az UDP pedig nem?",
    "options": [
      "Portok alapján azonosítani az alkalmazást.",
      "Beépített titkosítása van.",
      "Dinamikusan változó ablakméretet használ.",
      "1500 byte-nál nagyobb IP-csomagokat átvinni."
    ],
    "correct": [
      2
    ],
    "multi": false
  },
  {
    "id": "osz-2019-10_2",
    "years": [
      2019
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Melyik protokoll-port páros helyes?",
    "options": [
      "DNS - 69",
      "DHCP - 80",
      "FTP - 21",
      "SMTP - 69"
    ],
    "correct": [
      2
    ],
    "multi": false
  },
  {
    "id": "osz-2019-11_2",
    "years": [
      2019
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Melyik lehet érvényes szórási cím egy /27 maszkkal rendelkező hálózatban?",
    "options": [
      "10.10.10.159",
      "154.92.81.192",
      "172.16.15.15",
      "192.168.130.128"
    ],
    "correct": [
      0
    ],
    "multi": false
  },
  {
    "id": "osz-2019-12_2",
    "years": [
      2019
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Mi igaz a CDP protokollra?",
    "options": [
      "Kapcsolók használják trönk kapcsolatok egyeztetésére.",
      "Kapcsolók használják VLAN információk cseréjére.",
      "Forgalomirányítók használják irányítási információk cseréjére.",
      "Cisco forgalomirányítók és kapcsolók használják egymás azonosítására."
    ],
    "correct": [
      3
    ],
    "multi": false
  },
  {
    "id": "osz-2019-13_2",
    "years": [
      2019
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Hogyan működik a töredékmentes (fragment free) kapcsolási mód?",
    "options": [
      "A beérkező rövid kereteket összefűzi 1500 byte-os teljes keretekké.",
      "A túl rövid kereteket eldobja.",
      "Teljes duplex módot használva megelőzi az ütközéseket.",
      "Akkor is figyeli a hálózatot, amikor nem kell forgalmaznia és kiszűri az ütközéstöredékeket."
    ],
    "correct": [
      1
    ],
    "multi": false
  },
  {
    "id": "osz-2019-14_2",
    "years": [
      2019
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Hány szórási tartományt képez egy kapcsolóból és a beledugott 4 PC-ből álló hálózat?",
    "options": [
      "0",
      "1",
      "4",
      "5"
    ],
    "correct": [
      1
    ],
    "multi": false
  },
  {
    "id": "osz-2019-15_2",
    "years": [
      2019
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Két forgalomirányító közti soros kapcsolat két végén különböző órajelet állítottunk be. Mi történik ilyenkor?",
    "options": [
      "A DCE oldalon beállított órajel lesz az érvényes.",
      "A kisebbik órajelet fogják használni, hiszen az a szigorúbb korlát.",
      "Mivel az órajelek nem egyeznek, automatikus egyeztetés fog lezajlani a routerek között.",
      "A beállítás érvényes, aszimmetrikus kommunikáció lesz közöttük (mint az ADSL)."
    ],
    "correct": [
      0
    ],
    "multi": false
  },
  {
    "id": "osz-2019-16_2",
    "years": [
      2019
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Mit nevezünk menedzsment VLAN-nak egy kapcsolón?",
    "options": [
      "Azt a VLAN-t, amelyen a voice forgalom zajlik.",
      "A trönk kapcsolatok alapértelmezett VLAN-ját.",
      "Az 1-es VLAN-t, amely gyárilag létrejön.",
      "Azt a VLAN-t, amelynek IP-címet adunk."
    ],
    "correct": [
      3
    ],
    "multi": false
  },
  {
    "id": "osz-2019-17_2",
    "years": [
      2019
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Milyen vírus- vagy támadásfajtát jellemzünk: általában más programokkal együtt telepítjük fel, a fő tevékenysége reklámablakok megjelenítése?",
    "options": [
      "Social engineering.",
      "Spyware.",
      "Adware.",
      "Féreg."
    ],
    "correct": [
      2
    ],
    "multi": false
  },
  {
    "id": "osz-2019-18_2",
    "years": [
      2019
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Mi az irányítási mérték kiszámításának alapja alapértelmezés szerint az OSPF protokoll esetén?",
    "options": [
      "Sávszélesség.",
      "Késleltetés.",
      "Ugrásszám.",
      "Megbízhatóság."
    ],
    "correct": [
      0
    ],
    "multi": false
  },
  {
    "id": "osz-2019-19_2",
    "years": [
      2019
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Milyen IPv6-cím az FF02::2?",
    "options": [
      "Érvénytelen cím (túl rövid).",
      "Localhost.",
      "Link-local.",
      "Multicast."
    ],
    "correct": [
      3
    ],
    "multi": false
  },
  {
    "id": "osz-2019-20_2",
    "years": [
      2019
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Mi az az adminisztratív távolság?",
    "options": [
      "Egy útvonal költségtényezője.",
      "Egy forgalomirányító prioritása.",
      "Egy útvonal forrásának megbízhatósági száma.",
      "Egy kapcsolat sebességéből számított mérték."
    ],
    "correct": [
      2
    ],
    "multi": false
  },
  {
    "id": "osz-2019-21_2",
    "years": [
      2019,
      2018
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Melyik az az üzenet, amelyet akkor küld egy állomás, ha ismert IP-címhez keres MAC- címet?",
    "options": [
      "ARP",
      "SNMP",
      "RARP",
      "BOOTP"
    ],
    "correct": [
      0
    ],
    "multi": false
  },
  {
    "id": "osz-2019-22_2",
    "years": [
      2019
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Mivel kapcsolatos egy hálózati eszköz tulajdonságai között a \"WDS\" szöveg?",
    "options": [
      "Több hozzáférési pont együttműködése.",
      "Titkosítás.",
      "Egygombos gyorskonfiguráció.",
      "Szülői felügyelet."
    ],
    "correct": [
      0
    ],
    "multi": false
  },
  {
    "id": "osz-2019-23_2",
    "years": [
      2019
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Melyik üzenettel kezdi egy állomás a DHCP címbérletének hosszabbítását?",
    "options": [
      "DHCPDISCOVER",
      "DHCPINFORM",
      "DHCPACK",
      "DHCPREQUEST"
    ],
    "correct": [
      3
    ],
    "multi": false
  },
  {
    "id": "osz-2019-24_2",
    "years": [
      2019,
      2018
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Mi az alapszabály az egyszerű (standard) hozzáférési listák alkalmazására, hol helyezzük el őket?",
    "options": [
      "A forráshoz legközelebb.",
      "A hálózat legszűkebb pontján.",
      "A célhoz legközelebb.",
      "Az internetkapcsolat megosztását végző forgalomirányítón."
    ],
    "correct": [
      2
    ],
    "multi": false
  },
  {
    "id": "osz-2019-b50",
    "years": [
      2019
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Magyarországon otthoni használatban nem terjedt el.",
    "options": [
      "ADSL.",
      "ISDN.",
      "Műholdas.",
      "3G."
    ],
    "correct": [
      1
    ],
    "multi": false
  },
  {
    "id": "osz-2019-1_3",
    "years": [
      2019
    ],
    "source": "exam",
    "topic": "Egyenáramú hálózatok",
    "prompt": "- Elektrotechnika-elektronika teszt Karikázza be a helyes válaszokat az alábbi kérdésre! Több helyes válasz is lehetséges! 1) Mit nevezünk áramerősségnek?",
    "options": [
      "A vezeték keresztmetszetén adott időtartam alatt átáramló töltés mennyiségét.",
      "A vezetéken a szétválasztott töltések nagyságát.",
      "A vezeték keresztmetszetén áthaladó összes elektron számát.",
      "A vezeték két tetszőleges pontja közötti elektron szám különbségét."
    ],
    "correct": [
      0
    ],
    "multi": false
  },
  {
    "id": "osz-2019-2_3",
    "years": [
      2019
    ],
    "source": "exam",
    "topic": "Egyenáramú hálózatok",
    "prompt": "Hány milliamper 100 µA?",
    "options": [
      "10-4 mA.",
      "0,1 mA.",
      "10-1 mA.",
      "10 mA."
    ],
    "correct": [
      1,
      2
    ],
    "multi": true
  },
  {
    "id": "osz-2019-3_3",
    "years": [
      2019
    ],
    "source": "exam",
    "topic": "Egyenáramú hálózatok",
    "prompt": "Hogyan változik egy rézvezetőjű hálózat ellenállása, ha a 0,4 mm átmérőjű vezetéket 0,6 mm átmérőjűre cserélik?",
    "options": [
      "1,5-szörösére növekszik.",
      "Nem változik.",
      "1,5-öd részére csökken.",
      "2,25-öd részére csökken."
    ],
    "correct": [
      3
    ],
    "multi": false
  },
  {
    "id": "osz-2019-4_3",
    "years": [
      2019
    ],
    "source": "exam",
    "topic": "Egyenáramú hálózatok",
    "prompt": "Hogyan függ a vezető ellenállása a frekvenciától?",
    "options": [
      "Nem függ tőle.",
      "Ha nő a frekvencia, csökken az ellenállás az áthallás miatt.",
      "A szkin hatás miatt nő az ellenállás.",
      "Az ellenállása megnő, mivel a vezeték felmelegszik."
    ],
    "correct": [
      2
    ],
    "multi": false
  },
  {
    "id": "osz-2019-5_3",
    "years": [
      2019
    ],
    "source": "exam",
    "topic": "Egyenáramú hálózatok",
    "prompt": "Mekkora az ellenállása egy 6 V-os 6 W-os izzónak?",
    "options": [
      "1 Ω",
      "6 Ω",
      "12 Ω",
      "36 Ω"
    ],
    "correct": [
      1
    ],
    "multi": false
  },
  {
    "id": "osz-2019-6_3",
    "years": [
      2019
    ],
    "source": "exam",
    "topic": "Egyenáramú hálózatok",
    "prompt": "Mitől függ a kondenzátor kapacitásának a nagysága?",
    "options": [
      "A hőmérséklettől.",
      "A kondenzátor lemezei között található dielektrikumtól.",
      "A fegyverzetek felületének nagyságától.",
      "A kondenzátor lemezeinek távolságától."
    ],
    "correct": [
      1,
      2,
      3
    ],
    "multi": true
  },
  {
    "id": "osz-2019-7_3",
    "years": [
      2019
    ],
    "source": "exam",
    "topic": "Egyenáramú hálózatok",
    "prompt": "Mi történik, ha két 1 µF-os kondenzátort párhuzamosan kötünk egymáshoz?",
    "options": [
      "Kapacitásuk összeadódik, az eredő kapacitásuk 2 µF lesz.",
      "Kapacitásuk lecsökken, az eredő kapacitásuk 0,5 µF lesz.",
      "A két kapacitás értéke összeszorzódik, így az eredő 1.10-6 F lesz.",
      "Az eredő kapacitás 2.10-6 F lesz."
    ],
    "correct": [
      0,
      3
    ],
    "multi": true
  },
  {
    "id": "osz-2019-8_3",
    "years": [
      2019
    ],
    "source": "exam",
    "topic": "Váltakozóáramú hálózatok",
    "prompt": "Hogyan változik egy tekercs induktivitása, ha a menetszámot a duplájára emeljük?",
    "options": [
      "Felére csökken.",
      "Nem változik.",
      "Duplájára nő.",
      "A menetszám négyzetével nő."
    ],
    "correct": [
      3
    ],
    "multi": false
  },
  {
    "id": "osz-2019-9_3",
    "years": [
      2019
    ],
    "source": "exam",
    "topic": "Egyenáramú hálózatok",
    "prompt": "Mit nevezünk félvezetőknek?",
    "options": [
      "Azt az anyagot, melynek vezetőképessége fele akkora a vezetőének.",
      "Azt az anyagot, mely energiaközlés hatására vezetővé válik.",
      "Azt az anyagot, melyben a külső vezetési sáv és az e fölött lévő sáv átlapolódik.",
      "Azt az anyagot, mely nagy tiltott sávval rendelkezik."
    ],
    "correct": [
      1
    ],
    "multi": false
  },
  {
    "id": "osz-2019-10_3",
    "years": [
      2019
    ],
    "source": "exam",
    "topic": "Elektronikai alapkapcsolások",
    "prompt": "Mit nevezünk a dióda letörési tartományának?",
    "options": [
      "Ahol záróirányú feszültség hatására az áram nagysága nagy meredekséggel megnövekszik.",
      "Ahol záróirányú feszültség hatására az áram a nyitóirányhoz képest nulla.",
      "Ahol a nyitóirányú áram hirtelen megnövekszik.",
      "Ahol a nyitóirányú áram nem növekszik tovább."
    ],
    "correct": [
      0
    ],
    "multi": false
  },
  {
    "id": "osz-2019-12_3",
    "years": [
      2019
    ],
    "source": "exam",
    "topic": "Elektronikai alapkapcsolások",
    "prompt": "Mire alkalmazhatók a tranzisztorok?",
    "options": [
      "Feszültség stabilizálására.",
      "Nagyfrekvenciás erősítésre.",
      "Impedancia átalakításra, illesztésre.",
      "Egyenáramok erősítésére."
    ],
    "correct": [
      1,
      2,
      3
    ],
    "multi": true
  },
  {
    "id": "osz-2019-13_3",
    "years": [
      2019
    ],
    "source": "exam",
    "topic": "Elektronikai alapkapcsolások",
    "prompt": "Mi az előnye a térvezérlésű tranzisztornak a bipolárissal szemben?",
    "options": [
      "Teljesítményerősítésre alkalmazható.",
      "Teljesítménymentesen vezérelhető.",
      "Kisebb bemeneti ellenállással működik.",
      "Nagyobb bemeneti ellenállással rendelkezik."
    ],
    "correct": [
      1,
      3
    ],
    "multi": true
  },
  {
    "id": "osz-2018-1",
    "years": [
      2018
    ],
    "source": "exam",
    "topic": "IT alapok és biztonság",
    "prompt": "A 802.11-es szabvány milyen közeghozzáférési technológiát használ?",
    "options": [
      "CSMA/CD",
      "CSMA/CA",
      "CSMA/DC",
      "CMSA/CD"
    ],
    "correct": [
      1
    ],
    "multi": false
  },
  {
    "id": "osz-2018-2",
    "years": [
      2018
    ],
    "source": "exam",
    "topic": "IT alapok és biztonság",
    "prompt": "Mi a merevlemez aktív partíciójának jellemzője?",
    "options": [
      "Az aktív partíció betűjele C:.",
      "Maximum négy aktív partíció lehet egy merevlemezen.",
      "Az aktív partíciónak elsődleges partíciónak kell lennie.",
      "Az aktív partíció tartalmazhatja a helyreállítási partíciót."
    ],
    "correct": [
      2
    ],
    "multi": false
  },
  {
    "id": "osz-2018-3",
    "years": [
      2018
    ],
    "source": "exam",
    "topic": "IT alapok és biztonság",
    "prompt": "Egy hálózati kártya MAC címe hexadecimálisan: 00-40-F4-43-04-F3. Melyik a bináris megfelelője?",
    "options": [
      "0100000011110100010000110000010011110011",
      "00100000011110100010000110000010011110011",
      "000100000011110100001000000010100000010011110011",
      "000000000100000011110100010000110000010011110011"
    ],
    "correct": [
      3
    ],
    "multi": false
  },
  {
    "id": "osz-2018-4",
    "years": [
      2018
    ],
    "source": "exam",
    "topic": "IT alapok és biztonság",
    "prompt": "Hogyan nevezzük az egyetlen hozzáférési pont által lefedett területet?",
    "options": [
      "Ad-hoc hálózat.",
      "Alap szolgáltatáskészlet.",
      "Független alap szolgáltatás.",
      "Kiterjesztett szolgáltatásrendszer.",
      "Privilégizált elosztórendszer."
    ],
    "correct": [
      1
    ],
    "multi": false
  },
  {
    "id": "osz-2018-5",
    "years": [
      2018
    ],
    "source": "exam",
    "topic": "IT alapok és biztonság",
    "prompt": "Az OSI modell melyik rétege felelős a végpontok közti megbízható hálózati kommunikációért, a virtuális áramkörök kialakításáért, karbantartásáért és lezárásáért, a szállítási hibák felismeréséért és kijavításáért, illetve az adatáramlás vezérléséért?",
    "options": [
      "Az adatkapcsolati réteg.",
      "A hálózati réteg.",
      "A fizikai réteg.",
      "A szállítási réteg."
    ],
    "correct": [
      3
    ],
    "multi": false
  },
  {
    "id": "osz-2018-6",
    "years": [
      2018,
      2017
    ],
    "source": "exam",
    "topic": "IT alapok és biztonság",
    "prompt": "Milyen olcsó fényforrást használnak a multimódusú optikai kábelekben?",
    "options": [
      "Lézer.",
      "LED.",
      "Fluoreszkáló.",
      "A fentiek bármelyikét."
    ],
    "correct": [
      1
    ],
    "multi": false
  },
  {
    "id": "osz-2018-7",
    "years": [
      2018,
      2017
    ],
    "source": "exam",
    "topic": "IT alapok és biztonság",
    "prompt": "Az alábbiak közül melyik NEM tartozik az operációs rendszerek alapfunkciói közé?",
    "options": [
      "Hardverhozzáférés vezérlés.",
      "Alkalmazások és folyamatok kezelése.",
      "Fájl és mappakezelés.",
      "Adatbázis-kezelés."
    ],
    "correct": [
      3
    ],
    "multi": false
  },
  {
    "id": "osz-2018-8",
    "years": [
      2018
    ],
    "source": "exam",
    "topic": "IT alapok és biztonság",
    "prompt": "Az alábbiak közül melyik állítás NEM igaz az ESD védelmi eszközök használatára?",
    "options": [
      "Antisztatikus csuklópántot és szőnyeget együtt is használhatunk.",
      "Tápegység és monitor szerelésekor kötelező az antisztatikus csuklópánt használata.",
      "Antisztatikus csuklópánt használata megnövelheti a szerelt alkatrészek élettartamát.",
      "Az antisztatikus csuklópánt fém részének érintkeznie kell a bőrünkkel."
    ],
    "correct": [
      1
    ],
    "multi": false
  },
  {
    "id": "osz-2018-9",
    "years": [
      2018
    ],
    "source": "exam",
    "topic": "IT alapok és biztonság",
    "prompt": "Melyik állítás igaz a 191.25.255.255 címre?",
    "options": [
      "C osztályú szórási cím.",
      "B osztályú szórási cím.",
      "C osztályú hálózat cím.",
      "B osztályú hálózat cím."
    ],
    "correct": [
      1
    ],
    "multi": false
  },
  {
    "id": "osz-2018-10",
    "years": [
      2018
    ],
    "source": "exam",
    "topic": "IT alapok és biztonság",
    "prompt": "Milyen eszközt használna egy otthoni internet szolgáltatás megosztására?",
    "options": [
      "Modem.",
      "Kapcsoló.",
      "Integrált szolgáltatású útválasztó.",
      "Vezetéknélküli hozzáférési pont."
    ],
    "correct": [
      2
    ],
    "multi": false
  },
  {
    "id": "osz-2018-11",
    "years": [
      2018
    ],
    "source": "exam",
    "topic": "IT alapok és biztonság",
    "prompt": "Mire használjuk a visszahurkoló (loopback) adaptert?",
    "options": [
      "Ellenőrizhetjük a hálózati aljzatok működőképességét.",
      "A hálózati kábel rögzítésére.",
      "Tápegység tesztelésére.",
      "A notebook rögzítésére."
    ],
    "correct": [
      0
    ],
    "multi": false
  },
  {
    "id": "osz-2018-12",
    "years": [
      2018
    ],
    "source": "exam",
    "topic": "IT alapok és biztonság",
    "prompt": "Melyik ISP kapcsolódás nem telefonvonalat használ?",
    "options": [
      "Analóg modem.",
      "DSL.",
      "ISDN.",
      "Kábel-net."
    ],
    "correct": [
      3
    ],
    "multi": false
  },
  {
    "id": "osz-2018-13",
    "years": [
      2018
    ],
    "source": "exam",
    "topic": "IT alapok és biztonság",
    "prompt": "Milyen kábellel csatlakoztathatunk nyomtatót a számítógéphez?",
    "options": [
      "Párhuzamos",
      "eSata",
      "PS2",
      "DVI"
    ],
    "correct": [
      0
    ],
    "multi": false
  },
  {
    "id": "osz-2018-14",
    "years": [
      2018
    ],
    "source": "exam",
    "topic": "IT alapok és biztonság",
    "prompt": "Milyen technológiával oszthatjuk meg a nyomtatót vezeték nélkül?",
    "options": [
      "Wimax",
      "GSM",
      "Bluetooth",
      "Mikrohullám"
    ],
    "correct": [
      2
    ],
    "multi": false
  },
  {
    "id": "osz-2018-15",
    "years": [
      2018
    ],
    "source": "exam",
    "topic": "IT alapok és biztonság",
    "prompt": "Mely hálózati átviteli közeg felépítésére igaz: rézvezető - műanyag szigetelés - rézfonatú árnyékolás - külső köpeny?",
    "options": [
      "STP",
      "UTP",
      "Koaxiális",
      "ScTP"
    ],
    "correct": [
      2
    ],
    "multi": false
  },
  {
    "id": "osz-2018-17",
    "years": [
      2018
    ],
    "source": "exam",
    "topic": "IT alapok és biztonság",
    "prompt": "Az OSI modell melyik rétegéhez tartoznak a repeaterek?",
    "options": [
      "A fizikai.",
      "Az adatkapcsolati.",
      "A hálózati.",
      "A szállítási."
    ],
    "correct": [
      0
    ],
    "multi": false
  },
  {
    "id": "osz-2018-18",
    "years": [
      2018
    ],
    "source": "exam",
    "topic": "IT alapok és biztonság",
    "prompt": "Az alábbi mobil szabványok közül melyik a 2.5G átmeneti szabvány?",
    "options": [
      "CDMA",
      "GPRS",
      "GSM",
      "LTE"
    ],
    "correct": [
      1
    ],
    "multi": false
  },
  {
    "id": "osz-2018-19",
    "years": [
      2018
    ],
    "source": "exam",
    "topic": "IT alapok és biztonság",
    "prompt": "Mennyi a Class 2 Bluetooth maximális hatótávolsága?",
    "options": [
      "2 m",
      "5 m",
      "10 m",
      "100 m"
    ],
    "correct": [
      2
    ],
    "multi": false
  },
  {
    "id": "osz-2018-20",
    "years": [
      2018
    ],
    "source": "exam",
    "topic": "IT alapok és biztonság",
    "prompt": "Melyik notebook RAM foglalat?",
    "options": [
      "DIMM",
      "RIMM",
      "SIMM",
      "SODIMM"
    ],
    "correct": [
      3
    ],
    "multi": false
  },
  {
    "id": "osz-2018-21",
    "years": [
      2018
    ],
    "source": "exam",
    "topic": "IT alapok és biztonság",
    "prompt": "A szakember egy nyomtatót szeretne megosztani a hálózaton, de a cég szabályzata szerint nem szabad számítógépre közvetlenül nyomtatót csatlakoztatni. Milyen eszközre van szüksége?",
    "options": [
      "Hardveres nyomtatószerver.",
      "Dokkoló.",
      "USB HUB.",
      "LAN kapcsoló."
    ],
    "correct": [
      0
    ],
    "multi": false
  },
  {
    "id": "osz-2018-22",
    "years": [
      2018
    ],
    "source": "exam",
    "topic": "IT alapok és biztonság",
    "prompt": "Hogy jelöljük a 32 bites architektúrát?",
    "options": [
      "x64",
      "x32",
      "32b",
      "x86"
    ],
    "correct": [
      3
    ],
    "multi": false
  },
  {
    "id": "osz-2018-23",
    "years": [
      2018
    ],
    "source": "exam",
    "topic": "IT alapok és biztonság",
    "prompt": "Melyik az a PDU, amelyik az OSI modell 2. rétegében működik?",
    "options": [
      "Csomag.",
      "Szegmen.",
      "Keret.",
      "Bitfolyam."
    ],
    "correct": [
      2
    ],
    "multi": false
  },
  {
    "id": "osz-2018-24",
    "years": [
      2018
    ],
    "source": "exam",
    "topic": "IT alapok és biztonság",
    "prompt": "Mi a klaszter (cluster)?",
    "options": [
      "Fájlallokációs egység.",
      "Számítógép osztály.",
      "Fájlrendszer.",
      "Merevlemez tömb."
    ],
    "correct": [
      0
    ],
    "multi": false
  },
  {
    "id": "osz-2018-25",
    "years": [
      2018
    ],
    "source": "exam",
    "topic": "IT alapok és biztonság",
    "prompt": "Melyik csatlakozót használjuk 3.5” floppymeghajtó tápellátásához?",
    "options": [
      "Berg",
      "Molex",
      "FDX",
      "ATX"
    ],
    "correct": [
      0
    ],
    "multi": false
  },
  {
    "id": "osz-2018-1_2",
    "years": [
      2018
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Mi történik, ha egy működő hálózati kapcsolat egyenes kábelét a rendszergazda keresztkötésűre cseréli és az eszközök egyike sem támogatja az AUTO MDIX módot?",
    "options": [
      "A kapcsolat működni fog, mert az AUTO MDIX nem ezzel kapcsolatos.",
      "A kapcsolat nem fog működni.",
      "A kapcsolat működni fog, de lassabb sebességen.",
      "A kapcsolat működni fog félduplex módban."
    ],
    "correct": [
      1
    ],
    "multi": false
  },
  {
    "id": "osz-2018-2_2",
    "years": [
      2018
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Mivel kapcsolatos rövidítés a CSMA?",
    "options": [
      "Közeghozzáférés.",
      "Titkosítás.",
      "WAN autentikáció.",
      "Csatlakozó fajta."
    ],
    "correct": [
      0
    ],
    "multi": false
  },
  {
    "id": "osz-2018-3_2",
    "years": [
      2018
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Mi igaz az optikai átvitelre?",
    "options": [
      "Érzékenyebb az RFI-re, mint a réz alapú.",
      "Érzékenyebb a fizikai hatásokra, mint a réz alapú.",
      "Érzékeny az EMI-re.",
      "Az elérhető sávszélesség kb. 10 Mbit/s."
    ],
    "correct": [
      1
    ],
    "multi": false
  },
  {
    "id": "osz-2018-4_2",
    "years": [
      2018
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Melyik nem OSI réteg?",
    "options": [
      "Fizikai.",
      "Hálózatelérési.",
      "Viszony.",
      "Adatkapcsolati."
    ],
    "correct": [
      1
    ],
    "multi": false
  },
  {
    "id": "osz-2018-5_2",
    "years": [
      2018,
      2017
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Mi alapján végzi döntéseit egy Ethernet kapcsoló?",
    "options": [
      "A csomag cél IP-címe.",
      "A keret cél portja.",
      "Portszám és IP-cím.",
      "A keret cél MAC-címe."
    ],
    "correct": [
      3
    ],
    "multi": false
  },
  {
    "id": "osz-2018-6_2",
    "years": [
      2018
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "A 192.168.1.10/24 című gép átjárójának a 192.168.1.0-t adtuk meg. Mi igaz erre az esetre?",
    "options": [
      "A beállítás helyes, az alhálózati maszkból is ez számolható ki.",
      "A beállítás helytelen, a szoftver várhatólag figyelmeztetést ad.",
      "A beállítás helytelen, mert az átjáró nem lehet az adott alhálózaton belül, különben nem tud továbbítani az internet felé.",
      "A beállítás helyes, mert az átjáró mindig a 0 végű cím."
    ],
    "correct": [
      1
    ],
    "multi": false
  },
  {
    "id": "osz-2018-7_2",
    "years": [
      2018
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Mik lehetnek egy forgalomirányító irányítótáblájában?",
    "options": [
      "IP-alhálózat és kimenő interfész párosok.",
      "IP-cím MAC-cím párosok.",
      "IPv4-cím IPv6-cím párosok.",
      "Process ID és portszám párosok."
    ],
    "correct": [
      0
    ],
    "multi": false
  },
  {
    "id": "osz-2018-8_2",
    "years": [
      2018
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Mikor választ egy hálózati alkalmazás programozója UDP-s kommunikációt TCP-s helyett?",
    "options": [
      "Titkosított átvitelt szeretne, amit a TCP nem támogat.",
      "Folyamszabályozást szeretne ablakozás használatával.",
      "Nyugtázásra van szüksége a biztos átvitelhez.",
      "Időkritikus átvitelt szeretne."
    ],
    "correct": [
      3
    ],
    "multi": false
  },
  {
    "id": "osz-2018-9_2",
    "years": [
      2018
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Melyik alkalmazás - port páros helyes?",
    "options": [
      "ssh - 22",
      "ftp - 69",
      "smtp - 23",
      "telnet - 20"
    ],
    "correct": [
      0
    ],
    "multi": false
  },
  {
    "id": "osz-2018-10_2",
    "years": [
      2018
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Melyik alhálózat szórási címe a 149.51.28.63 cím?",
    "options": [
      "149.51.28.16/28",
      "149.51.28.32/27",
      "149.51.28.0/24",
      "149.51.0.0/16"
    ],
    "correct": [
      1
    ],
    "multi": false
  },
  {
    "id": "osz-2018-11_2",
    "years": [
      2018
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Mikor vagy mire használunk VLAN-okat?",
    "options": [
      "Kapcsoló portjainak szórási tartományokra osztása.",
      "Otthoni vezeték nélküli hálózat kiterjesztése.",
      "Nyilvános vezeték nélküli elérés biztosítása.",
      "Frame Relay címeinek feloldása."
    ],
    "correct": [
      0
    ],
    "multi": false
  },
  {
    "id": "osz-2018-12_2",
    "years": [
      2018
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Mely protokollt használják a kapcsolók a szórási viharok megakadályozására?",
    "options": [
      "SFTP",
      "STP",
      "SSH",
      "SVP"
    ],
    "correct": [
      1
    ],
    "multi": false
  },
  {
    "id": "osz-2018-13_2",
    "years": [
      2018
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Melyik kapcsolási mód képes kiszűrni a hibás kereteket?",
    "options": [
      "Közvetlen kapcsolás.",
      "Töredékmentes kapcsolás.",
      "Hibamentes kapcsolás.",
      "Tárol és továbbít kapcsolás."
    ],
    "correct": [
      3
    ],
    "multi": false
  },
  {
    "id": "osz-2018-14_2",
    "years": [
      2018
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Hogyan változik az ütközési zónák darabszáma, ha egy hubot kapcsolóra cserélünk?",
    "options": [
      "Nem változik.",
      "Csökken, kevesebb ütközési zóna lesz.",
      "Növekszik, több ütközési zónát számolhatunk össze.",
      "Hubot nem cserélhetünk kapcsolóra, mert az IP-cím beállítások nem teszik lehetővé."
    ],
    "correct": [
      2
    ],
    "multi": false
  },
  {
    "id": "osz-2018-15_2",
    "years": [
      2018
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Melyik egy második rétegbeli WAN beágyazás?",
    "options": [
      "HDMI",
      "HDLC",
      "DMI",
      "MIDI"
    ],
    "correct": [
      1
    ],
    "multi": false
  },
  {
    "id": "osz-2018-16",
    "years": [
      2018
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Mit jellemzünk? 24 bitnyi adat, az Ethernet fizikai címének első fele.",
    "options": [
      "EUI",
      "OUI",
      "LLC",
      "MAC"
    ],
    "correct": [
      1
    ],
    "multi": false
  },
  {
    "id": "osz-2018-17_2",
    "years": [
      2018,
      2017
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Mit használ irányítási mértéknek a RIPv2 protokoll?",
    "options": [
      "Késleltetés és sávszélesség.",
      "Ugrásszám.",
      "Költség.",
      "Adminisztratív távolság."
    ],
    "correct": [
      1
    ],
    "multi": false
  },
  {
    "id": "osz-2018-18_2",
    "years": [
      2018
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Melyik érvényes IPv6 szórásos cím?",
    "options": [
      "ff02::1",
      "fe80::1",
      "ffff::1",
      "A fentiek közül egyik sem."
    ],
    "correct": [
      3
    ],
    "multi": false
  },
  {
    "id": "osz-2018-19_2",
    "years": [
      2018,
      2017
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Hogyan védekezhetünk konfigurálható kapcsolón a MAC-cím elárasztásos támadások ellen?",
    "options": [
      "Nem adunk IP-címet a kapcsolónak.",
      "Harmadik rétegbeli kapcsolót használunk.",
      "Lekorlátozzuk a portonkénti dinamikus MAC-címek számát.",
      "Lekorlátozzuk a portok sebességét."
    ],
    "correct": [
      2
    ],
    "multi": false
  },
  {
    "id": "osz-2018-20_2",
    "years": [
      2018
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Mi az a lebegő statikus útvonal?",
    "options": [
      "A szomszéd forgalomirányító által közölt statikus útvonal.",
      "Magas adminisztratív távolságú statikus útvonal.",
      "Alacsony költségű útvonal.",
      "A forgalomirányító firmware-jébe égetett kitörölhetetlen útvonal."
    ],
    "correct": [
      1
    ],
    "multi": false
  },
  {
    "id": "osz-2018-21_2",
    "years": [
      2018
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Egy rendszergazda úgy tette biztonságossá a vezeték nélküli hálózatot, hogy letiltotta az SSID szórást. Mi NEM igaz erre?",
    "options": [
      "A módszer egy előnye, hogy kevés többlet erőforrást igényel.",
      "Nehéz felderíteni a brute force támadást ellene.",
      "Továbbra is képes kapcsolódni a hálózathoz, aki tudja az SSID-t.",
      "A beállítás hosszú SSID használata esetén egyenértékű egy WPA2 jelszóval."
    ],
    "correct": [
      3
    ],
    "multi": false
  },
  {
    "id": "osz-2018-23_2",
    "years": [
      2018
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Mivel kapcsolatos egy hálózati eszköz tulajdonságai között a \"2U\" szöveg?",
    "options": [
      "Fizikai forma.",
      "Átviteli sebesség.",
      "Portok száma.",
      "Sebesség."
    ],
    "correct": [
      0
    ],
    "multi": false
  },
  {
    "id": "osz-2018-24_2",
    "years": [
      2018
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Melyik nem DHCP-üzenet?",
    "options": [
      "DHCPINFORM",
      "DHCPOFFER",
      "DHCPDISCOVER",
      "DHCPDENY"
    ],
    "correct": [
      3
    ],
    "multi": false
  },
  {
    "id": "osz-2018-b51",
    "years": [
      2018
    ],
    "source": "exam",
    "topic": "Egyenáramú hálózatok",
    "prompt": "Hogyan változik a vezető ellenállása, ha az átmérőjét a duplájára növeljük?",
    "options": [
      "Négyszeresére nő.",
      "Kétszeresére nő.",
      "Felére csökken.",
      "Negyedére csökken."
    ],
    "correct": [
      3
    ],
    "multi": false
  },
  {
    "id": "osz-2018-b53",
    "years": [
      2018
    ],
    "source": "exam",
    "topic": "Egyenáramú hálózatok",
    "prompt": "Mit neveznek a hídkapcsolás kiegyenlített állapotának?",
    "options": [
      "Amikor mind a négy ellenállás egyforma.",
      "Amikor a két osztólánc ugyanolyan arányban osztja le a feszültségeket.",
      "Amikor a szemben lévő ellenállások egyformák.",
      "Amikor a szomszédos ellenállások arányai megegyeznek."
    ],
    "correct": [
      1,
      3
    ],
    "multi": true
  },
  {
    "id": "osz-2018-b54",
    "years": [
      2018
    ],
    "source": "exam",
    "topic": "Egyenáramú hálózatok",
    "prompt": "Mekkora a taszítóerő egymástól 1 m távolságban lévő gömb között, ha töltésük egyenként 1 As?",
    "options": [
      "1 N",
      "10 N",
      "109 N",
      "9.109 N"
    ],
    "correct": [
      3
    ],
    "multi": false
  },
  {
    "id": "osz-2018-b57",
    "years": [
      2018
    ],
    "source": "exam",
    "topic": "Egyenáramú hálózatok",
    "prompt": "Mit neveznek admittanciának?",
    "options": [
      "Ohmos vezetőképességet.",
      "A reaktanciát.",
      "A váltakozó áramú vezetőképességet.",
      "Az induktív vezetőképességet."
    ],
    "correct": [
      2
    ],
    "multi": false
  },
  {
    "id": "osz-2018-b59",
    "years": [
      2018
    ],
    "source": "exam",
    "topic": "Váltakozóáramú hálózatok",
    "prompt": "Mekkora a határfrekvenciája annak a soros RC kapcsolásnak, melyben R = 3,2 kΩ és C = 100 nF?",
    "options": [
      "100 Hz",
      "500 Hz",
      "1 kHz",
      "2 kHz"
    ],
    "correct": [
      1
    ],
    "multi": false
  },
  {
    "id": "osz-2018-b60",
    "years": [
      2018
    ],
    "source": "exam",
    "topic": "Egyenáramú hálózatok",
    "prompt": "Mit neveznek jósági tényezőnek?",
    "options": [
      "A meddő és a veszteségi teljesítmény arányát.",
      "A tekercs fáziseltolásának tangensét.",
      "A tekercs veszteségét.",
      "A tekercs maximális induktivitását. Minden helyes válasz 2-2-pont!"
    ],
    "correct": [
      0,
      1
    ],
    "multi": true
  },
  {
    "id": "osz-2017-1",
    "years": [
      2017
    ],
    "source": "exam",
    "topic": "IT alapok és biztonság",
    "prompt": "Mekkora a maximális átviteli sebessége az USB 2.0 szabványnak?",
    "options": [
      "64 Gbit/s",
      "420 Mbit/s",
      "1 Gbit/s",
      "5 Gbit/s",
      "480 Mbit/s",
      "400 Mbit/s"
    ],
    "correct": [
      4
    ],
    "multi": false
  },
  {
    "id": "osz-2017-2",
    "years": [
      2017
    ],
    "source": "exam",
    "topic": "IT alapok és biztonság",
    "prompt": "Mi célt szolgál az informatikában a RAID 0+1 alkalmazása?",
    "options": [
      "PCI-Express bővítőhelyek alkalmazására.",
      "Hang-és grafikus képességek javítására.",
      "Nagyobb redundancia és sebesség elérése érdekében.",
      "A redundancia és az inkonzisztencia elkerülése érdekében.",
      "Teljesítmény javítása érdekében."
    ],
    "correct": [
      2
    ],
    "multi": false
  },
  {
    "id": "osz-2017-3",
    "years": [
      2017
    ],
    "source": "exam",
    "topic": "IT alapok és biztonság",
    "prompt": "A vállalat egyes munkatársait telefonon keresték meg a Nevenincs Kft. emberei, hogy a vállalat hálózati jelszavait elkérjék, mert távoli eléréssel szeretnék a beállításokat elvégezni? Melyik támadási technikát szenvedte el vállalatunk?",
    "options": [
      "SPAM",
      "DDos",
      "Social engineering",
      "PHISHING"
    ],
    "correct": [
      2
    ],
    "multi": false
  },
  {
    "id": "osz-2017-4",
    "years": [
      2017
    ],
    "source": "exam",
    "topic": "IT alapok és biztonság",
    "prompt": "A Windows 7 olyan biztonsági szolgáltatása, amely megakadályozza (figyelmezteti) a felhasználót, ha akaratán kívül rendszergazdai jogosultsággal szeretne futni egy alkalmazás.",
    "options": [
      "DDOS",
      "NAP",
      "UAC",
      "GDI",
      "WMI"
    ],
    "correct": [
      2
    ],
    "multi": false
  },
  {
    "id": "osz-2017-5",
    "years": [
      2017
    ],
    "source": "exam",
    "topic": "IT alapok és biztonság",
    "prompt": "Milyen cím a 169.254.10.01?",
    "options": [
      "B osztályú magán cím.",
      "C osztályú nyilvános cím.",
      "Publikus IP cím.",
      "APIPA cím."
    ],
    "correct": [
      3
    ],
    "multi": false
  },
  {
    "id": "osz-2017-6",
    "years": [
      2017
    ],
    "source": "exam",
    "topic": "IT alapok és biztonság",
    "prompt": "Az alábbiak közül mely csatlakozótípusokat használjuk külső eszközök csatlakoztatásához?",
    "options": [
      "Berg",
      "USB",
      "IDE",
      "Egyik sem."
    ],
    "correct": [
      1
    ],
    "multi": false
  },
  {
    "id": "osz-2017-7",
    "years": [
      2017
    ],
    "source": "exam",
    "topic": "IT alapok és biztonság",
    "prompt": "Hol állíthatjuk be egy számítógép BOOT sorrendjét?",
    "options": [
      "Vezérlőpult",
      "BIOS",
      "POST",
      "Eszközkezelő"
    ],
    "correct": [
      1
    ],
    "multi": false
  },
  {
    "id": "osz-2017-8",
    "years": [
      2017
    ],
    "source": "exam",
    "topic": "IT alapok és biztonság",
    "prompt": "Az alábbiak közül melyik károkozó program képes sebezhetőségeket kihasználva, felhasználói közreműködés nélkül terjedni?",
    "options": [
      "Vírus.",
      "Féreg.",
      "Trójai.",
      "Egyik sem."
    ],
    "correct": [
      1
    ],
    "multi": false
  },
  {
    "id": "osz-2017-9",
    "years": [
      2017
    ],
    "source": "exam",
    "topic": "IT alapok és biztonság",
    "prompt": "Hány aktív partíció lehet egy merevlemezen?",
    "options": [
      "1",
      "8",
      "64",
      "128"
    ],
    "correct": [
      0
    ],
    "multi": false
  },
  {
    "id": "osz-2017-10",
    "years": [
      2017
    ],
    "source": "exam",
    "topic": "IT alapok és biztonság",
    "prompt": "Az alábbiak közül mely állítás igaz a tintasugaras nyomtatásra?",
    "options": [
      "A tinta porlasztása történhet piezoelektromos úton is.",
      "A nyomtatás utolsó lépéseként egy égetőmű ráolvasztja a korábban felvitt tintát a papírra.",
      "Egyszerre több példány nyomtatására is képes.",
      "Egyik sem igaz."
    ],
    "correct": [
      0
    ],
    "multi": false
  },
  {
    "id": "osz-2017-11",
    "years": [
      2017
    ],
    "source": "exam",
    "topic": "IT alapok és biztonság",
    "prompt": "Melyik Windows segédprogramot használná egy régóta használatban lévő merevlemez teljesítményének javítására?",
    "options": [
      "Lemezjavító.",
      "Lemezkezelő.",
      "Formázás.",
      "Töredezettség mentesítő."
    ],
    "correct": [
      3
    ],
    "multi": false
  },
  {
    "id": "osz-2017-12",
    "years": [
      2017
    ],
    "source": "exam",
    "topic": "IT alapok és biztonság",
    "prompt": "Az alábbiak közül melyik a B2 hexadecimális szám 8 bites bináris alakja?",
    "options": [
      "10110010",
      "10010111",
      "00010000",
      "00111111"
    ],
    "correct": [
      0
    ],
    "multi": false
  },
  {
    "id": "osz-2017-13",
    "years": [
      2017
    ],
    "source": "exam",
    "topic": "IT alapok és biztonság",
    "prompt": "Az alábbiak közül melyik félvezető alapú adattároló?",
    "options": [
      "SSD",
      "DVD",
      "HDD",
      "FDD"
    ],
    "correct": [
      0
    ],
    "multi": false
  },
  {
    "id": "osz-2017-14",
    "years": [
      2017
    ],
    "source": "exam",
    "topic": "IT alapok és biztonság",
    "prompt": "Melyik mértékegységgel jellemezhető a processzor sebessége?",
    "options": [
      "FSB",
      "DPI",
      "Gbps",
      "GHz"
    ],
    "correct": [
      3
    ],
    "multi": false
  },
  {
    "id": "osz-2017-15",
    "years": [
      2017
    ],
    "source": "exam",
    "topic": "IT alapok és biztonság",
    "prompt": "A DDR3-1333 RAM-nak mekkora a maximális adatátviteli sebessége?",
    "options": [
      "2666 MB/s",
      "1667 MB/s",
      "1333 MB/s",
      "667 MB/s"
    ],
    "correct": [
      1
    ],
    "multi": false
  },
  {
    "id": "osz-2017-16",
    "years": [
      2017
    ],
    "source": "exam",
    "topic": "IT alapok és biztonság",
    "prompt": "Hogy nevezzük az újraírható Blu-ray lemezt?",
    "options": [
      "BD-R",
      "BD-RW",
      "BD-RE",
      "BD+RW",
      "BD+RE"
    ],
    "correct": [
      2
    ],
    "multi": false
  },
  {
    "id": "osz-2017-17",
    "years": [
      2017
    ],
    "source": "exam",
    "topic": "IT alapok és biztonság",
    "prompt": "Melyik rövidítés jelenti a következőt: olyan eszköz, melynél a fénykibocsátó réteg egy elektromos áram hatására világító szerves vegyület.",
    "options": [
      "Plazma",
      "OLED",
      "CRT",
      "DLP"
    ],
    "correct": [
      1
    ],
    "multi": false
  },
  {
    "id": "osz-2017-18",
    "years": [
      2017
    ],
    "source": "exam",
    "topic": "IT alapok és biztonság",
    "prompt": "Erős EMI szennyezettségű területen melyik adatátviteli eszközt alkalmazná a legnagyobb adatvesztés elkerülése érdekében?",
    "options": [
      "STP",
      "Koaxiális",
      "Optikai",
      "UTP"
    ],
    "correct": [
      2
    ],
    "multi": false
  },
  {
    "id": "osz-2017-19",
    "years": [
      2017
    ],
    "source": "exam",
    "topic": "IT alapok és biztonság",
    "prompt": "Melyik nyílt forráskódú az alábbi mobil operációs rendszerek közül?",
    "options": [
      "iOS",
      "Android",
      "Windows Phone",
      "Egyik sem."
    ],
    "correct": [
      1
    ],
    "multi": false
  },
  {
    "id": "osz-2017-20",
    "years": [
      2017
    ],
    "source": "exam",
    "topic": "IT alapok és biztonság",
    "prompt": "Az alábbiak közül melyik memóriamodul típust alkalmazzák leggyakrabban laptopokhoz?",
    "options": [
      "DIMM",
      "RIMM",
      "SODIMM",
      "SIMM"
    ],
    "correct": [
      2
    ],
    "multi": false
  },
  {
    "id": "osz-2017-21",
    "years": [
      2017
    ],
    "source": "exam",
    "topic": "IT alapok és biztonság",
    "prompt": "Játékok jobb minőségű futtatása miatt asztali számítógépébe új videokártya vásárlása mellett dönt. Az ár és a teljesítmény mellett az alábbiak közül mit venne figyelembe a kártya kiválasztásakor?",
    "options": [
      "A számítógépben lévő RAM mennyiségét.",
      "A CPU típusát.",
      "A beépített HDD méretét.",
      "Az alaplapi bővítőhely típusát."
    ],
    "correct": [
      3
    ],
    "multi": false
  },
  {
    "id": "osz-2017-23",
    "years": [
      2017
    ],
    "source": "exam",
    "topic": "IT alapok és biztonság",
    "prompt": "Melyik a Windows 7 alapértelmezett fájlrendszere?",
    "options": [
      "NTFS",
      "FAT32",
      "EXTFAT",
      "EXT4"
    ],
    "correct": [
      0
    ],
    "multi": false
  },
  {
    "id": "osz-2017-25",
    "years": [
      2017
    ],
    "source": "exam",
    "topic": "IT alapok és biztonság",
    "prompt": "Melyek az Ethernet 10Base-T technológia elemei?",
    "options": [
      "Csatlakozódugók, aljzatok, kábelek.",
      "Ismétlők, HUB-ok.",
      "Kábelrendezők.",
      "A fentiek közül mindegyik. ...... pont / 50 pont"
    ],
    "correct": [
      3
    ],
    "multi": false
  },
  {
    "id": "osz-2017-1_2",
    "years": [
      2017
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Feltéve, hogy az eszközeink nem támogatják az automatikus felismerést, mely esetben kell keresztkötésű kábelt használnunk?",
    "options": [
      "Számítógép-kapcsoló között.",
      "Két kapcsoló között.",
      "Számítógép és a forgalomirányító RS232 konzol bemenete között.",
      "Forgalomirányító és hub között."
    ],
    "correct": [
      1
    ],
    "multi": false
  },
  {
    "id": "osz-2017-2_2",
    "years": [
      2017
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Mit tesz a CSMA/CD-t használó állomás, ha azt észleli, hogy saját adása ütközést szenvedett?",
    "options": [
      "Tovább adja a tokent a szomszédjának.",
      "Vár a fogadó hibaüzenetére.",
      "Új adási kérést küld a hálózatba.",
      "Abbahagyja az adást, majd véletlen ideig vár."
    ],
    "correct": [
      3
    ],
    "multi": false
  },
  {
    "id": "osz-2017-3_2",
    "years": [
      2017
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Melyik érpárakat használja a full duplex 100BaseT átvitel?",
    "options": [
      "1-2 és 3-4",
      "1-2 és 3-6",
      "Mind a 4 párt.",
      "3-4 és 5-6"
    ],
    "correct": [
      1
    ],
    "multi": false
  },
  {
    "id": "osz-2017-4_2",
    "years": [
      2017
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Az OSI modell és a TCP/IP modell melyik rétegének egyezik meg a neve és a funkciója is?",
    "options": [
      "Alkalmazási réteg.",
      "Fizikai réteg.",
      "Szállítási réteg.",
      "Hálózati réteg."
    ],
    "correct": [
      2
    ],
    "multi": false
  },
  {
    "id": "osz-2017-6_2",
    "years": [
      2017
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Egy felhasználói operációs rendszert futtató munkaállomás IP-csomagot szeretne küldeni. Mikor van ehhez szüksége az alapértelmezett átjáróra?",
    "options": [
      "Minden esetben.",
      "Akkor, ha az IP-csomag célja az alhálózaton kívül van.",
      "Akkor, ha az IP-csomag célja az alhálózaton belül van.",
      "Akkor, ha a keret célja a szórási MAC-cím."
    ],
    "correct": [
      1
    ],
    "multi": false
  },
  {
    "id": "osz-2017-7_2",
    "years": [
      2017
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Melyik IP-cím osztályba tartoznak a csoportcímek (multicast)?",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "correct": [
      3
    ],
    "multi": false
  },
  {
    "id": "osz-2017-8_2",
    "years": [
      2017
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Mik vannak egy forgalomirányító irányítótáblájában?",
    "options": [
      "MAC-cím és IP-cím párosok.",
      "MAC-cím és port párosok.",
      "IP-alhálózatok és irányok.",
      "IP-alhálózatok és bejövő interfészeik."
    ],
    "correct": [
      2
    ],
    "multi": false
  },
  {
    "id": "osz-2017-9_2",
    "years": [
      2017
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Mely tulajdonság közös a TCP és UDP protokollokban?",
    "options": [
      "Ablakozás.",
      "Háromfázisú kézfogás.",
      "Portszámok használata.",
      "Elveszett csomagok újraküldése."
    ],
    "correct": [
      2
    ],
    "multi": false
  },
  {
    "id": "osz-2017-10_2",
    "years": [
      2017
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Melyik alkalmazási rétegbeli protokoll?",
    "options": [
      "TCP",
      "DNS",
      "HDLC",
      "ARP"
    ],
    "correct": [
      1
    ],
    "multi": false
  },
  {
    "id": "osz-2017-11_2",
    "years": [
      2017
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Mi a szórási címe a 192.168.127.90 állomás alhálózatának, ha /27-es az alhálózati maszkja?",
    "options": [
      "192.168.127.127",
      "192.168.127.64",
      "192.168.127.95",
      "192.168.127.255"
    ],
    "correct": [
      2
    ],
    "multi": false
  },
  {
    "id": "osz-2017-12_2",
    "years": [
      2017
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "A forgalomirányító melyik memóriájában tárolódik kikapcsolt állapotban az IOS képfájl?",
    "options": [
      "RAM",
      "ROM",
      "flash",
      "NVRAM"
    ],
    "correct": [
      2
    ],
    "multi": false
  },
  {
    "id": "osz-2017-13_2",
    "years": [
      2017,
      2016
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Mire használunk VLAN-okat?",
    "options": [
      "Vezeték nélküli kliensek csatlakoztatása.",
      "Kapcsoló szórási tartományokra darabolása.",
      "Forgalomirányítók egymás közötti információcseréje.",
      "Számítógépek összekötése kapcsoló nélkül."
    ],
    "correct": [
      1
    ],
    "multi": false
  },
  {
    "id": "osz-2017-14_2",
    "years": [
      2017
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Mely protokollt használják a kapcsolók a szórási viharok megakadályozására? 2 pont",
    "options": [
      "STP",
      "VTP",
      "SNMP",
      "CDP"
    ],
    "correct": [
      0
    ],
    "multi": false
  },
  {
    "id": "osz-2017-15_2",
    "years": [
      2017
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Melyik NEM kapcsolási mód?",
    "options": [
      "Tárol és továbbít kapcsolás.",
      "Prioritásos kapcsolás.",
      "Töredékmentes kapcsolás.",
      "Közvetlen kapcsolás."
    ],
    "correct": [
      1
    ],
    "multi": false
  },
  {
    "id": "osz-2017-16_2",
    "years": [
      2017
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Hogyan változik az ütközési zónák száma, ha egy hubot kapcsolóra cserélünk?",
    "options": [
      "Csökken.",
      "Nem változik.",
      "Egyetlen zónává válik az egész hálózat.",
      "Nő."
    ],
    "correct": [
      3
    ],
    "multi": false
  },
  {
    "id": "osz-2017-17_2",
    "years": [
      2017,
      2016
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Melyik hitelesítő protokoll biztonságos, mert a jelszóvisszajátszások ellen is van mechanizmusa?",
    "options": [
      "Csak a PAP.",
      "Csak a CHAP.",
      "Mindkettőre igaz.",
      "Egyik sem tud ilyet."
    ],
    "correct": [
      1
    ],
    "multi": false
  },
  {
    "id": "osz-2017-18_2",
    "years": [
      2017
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Melyik rövidítés kapcsolódik WLAN-ok biztonságához?",
    "options": [
      "WAP",
      "PAN",
      "VTP",
      "WPA"
    ],
    "correct": [
      3
    ],
    "multi": false
  },
  {
    "id": "osz-2017-19_2",
    "years": [
      2017
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Mi az az OUI?",
    "options": [
      "A MAC-cím szervezeti része.",
      "Az IPv4-cím hálózati része.",
      "A hálózati kártya rövidítése.",
      "Az IPv6-cím globális előtagja."
    ],
    "correct": [
      0
    ],
    "multi": false
  },
  {
    "id": "osz-2017-20_2",
    "years": [
      2017
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Mi igaz kapcsolók trönk kapcsolataira?",
    "options": [
      "Alapbeállítás szerint minden VLAN-t továbbítanak.",
      "A VTP protokoll trönk kapcsolatok egyeztetését végzi.",
      "A trönk kapcsolat legfeljebb egy felhasználói és egy hang VLAN-t továbbíthat.",
      "A trönk kapcsolat több natív VLAN továbbítására is képes, de biztonsági okokból nem ajánlott."
    ],
    "correct": [
      0
    ],
    "multi": false
  },
  {
    "id": "osz-2017-21_2",
    "years": [
      2017
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Milyen vírusfajta tipikus jellemzői: magát másnak álcázva érkezik, ezért saját magunk telepítjük fel?",
    "options": [
      "Trójai.",
      "Makró.",
      "Boot.",
      "Féreg."
    ],
    "correct": [
      0
    ],
    "multi": false
  },
  {
    "id": "osz-2017-22",
    "years": [
      2017
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Hogyan tud két különböző VLAN-ba tartozó PC kommunikálni egymással?",
    "options": [
      "Sehogy.",
      "Főkapcsolón keresztül.",
      "Harmadik rétegbeli eszközön keresztül.",
      "Hubon keresztül."
    ],
    "correct": [
      2
    ],
    "multi": false
  },
  {
    "id": "osz-2017-24",
    "years": [
      2017
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Milyen IPv6-cím az FE80::1?",
    "options": [
      "Szórásos cím.",
      "Csoportcím.",
      "Link-local cím.",
      "Localhost."
    ],
    "correct": [
      2
    ],
    "multi": false
  },
  {
    "id": "osz-2017-1_3",
    "years": [
      2017,
      2016
    ],
    "source": "exam",
    "topic": "Programozás és adatbázis-kezelés",
    "prompt": "Melyik állítás igaz a következő kettes, tízes és tizenhatos számrendszerbeli számokra?",
    "options": [
      "25510 = 10016",
      "20010 > 110010002",
      "10100002 < 7016",
      "22210 < DD16"
    ],
    "correct": [
      3
    ],
    "multi": false
  },
  {
    "id": "osz-2017-2_3",
    "years": [
      2017
    ],
    "source": "exam",
    "topic": "Programozás és adatbázis-kezelés",
    "prompt": "Mit jelent a FIRMWARE elnevezés?",
    "options": [
      "Egy vállalat környezetére, belső működésére és a vállalat - környezet tranzakcióira vonatkozó hardver- és szoftvereszközök összessége.",
      "Egy adott programozási nyelven írt forráskódot egy másik programozási nyelvre lefordító segédprogram.",
      "Olyan szoftvertípus, amely a hardvereszközbe van beépítve, és a hardver működtetéséhez szükséges legalapvetőbb feladatokat látja el.",
      "Hardvereszközöket nem érintő, internetről frissíthető rövid program."
    ],
    "correct": [
      2
    ],
    "multi": false
  },
  {
    "id": "osz-2017-3_3",
    "years": [
      2017
    ],
    "source": "exam",
    "topic": "Programozás és adatbázis-kezelés",
    "prompt": "Mi lesz a hexadecimális eredmény, ha a decimális 200-ból levonjuk a bináris 1010 számot?",
    "options": [
      "BB",
      "BC",
      "BD",
      "BE"
    ],
    "correct": [
      3
    ],
    "multi": false
  },
  {
    "id": "osz-2017-4_3",
    "years": [
      2017
    ],
    "source": "exam",
    "topic": "Programozás és adatbázis-kezelés",
    "prompt": "Melyik NEM algoritmus tulajdonság?",
    "options": [
      "Programozási nyelvtől független.",
      "Véges számú lépésből áll.",
      "A feladat legrövidebb, leghatékonyabb megoldása.",
      "Az adatok és a rajtuk végzett műveletek egy zárt rendszert alkotnak."
    ],
    "correct": [
      3
    ],
    "multi": false
  },
  {
    "id": "osz-2017-5_2",
    "years": [
      2017
    ],
    "source": "exam",
    "topic": "Programozás és adatbázis-kezelés",
    "prompt": "Melyik állítás igaz egy tömb elemeinek buborékos rendezésére?",
    "options": [
      "A rendezendő számok listáját két részre bontja, majd ezeket a részeket rekurzívan rendezi.",
      "A tömb elemei közül kiválasztjuk a legnagyobbat és az első helyre tesszük. Ezután a következő legkisebbet tesszük a második helyre, és így tovább.",
      "A tömb első elemét összehasonlítjuk az összes mögötte lévő tömb elemmel. Ha a következő tömb elem kisebb, akkor felcseréljük a két elemet, majd így haladunk a tömb végéig. Így növekvő sorrend alakul ki.",
      "A tömb elemei közül kiválasztjuk a legkisebbet és az első helyre tesszük. Ezután a következő legkisebbet tesszük a második helyre, és így tovább."
    ],
    "correct": [
      2
    ],
    "multi": false
  },
  {
    "id": "osz-2017-6_3",
    "years": [
      2017
    ],
    "source": "exam",
    "topic": "Programozás és adatbázis-kezelés",
    "prompt": "Mi lesz a következő logikai kifejezés eredménye? (D or (not (A xor C))) xor (A and (not (B or C))), ha: A=0, B=0, C=0, D=0",
    "options": [
      "1",
      "0",
      "Hamis.",
      "Nem értelmezhető."
    ],
    "correct": [
      0
    ],
    "multi": false
  },
  {
    "id": "osz-2017-7_3",
    "years": [
      2017
    ],
    "source": "exam",
    "topic": "Programozás és adatbázis-kezelés",
    "prompt": "Egy hálózati kártya MAC címe hexadecimálisan: 00-40-F4-43-04-F3. Melyik szám a bináris megfelelője?",
    "options": [
      "0100 0000 1111 0100 0100 0011 0000 0100 1111 0011 1111 0011",
      "0000 0000 0111 1010 0010 0001 1000 0010 0111 1001 1111 0011",
      "0001 0000 0011 1101 0000 1000 0000 1010 0000 0100 1111 0011",
      "0000 0000 0100 0000 1111 0100 0100 0011 0000 0100 1111 0011"
    ],
    "correct": [
      3
    ],
    "multi": false
  },
  {
    "id": "osz-2017-8_3",
    "years": [
      2017
    ],
    "source": "exam",
    "topic": "Programozás és adatbázis-kezelés",
    "prompt": "Milyen feladatot lát el a következő algoritmus? Eljárás Ker: E:=1 V:=N L:=Hamis Ciklus amíg (E<=V) és Nem(L) I:=(E+V) Div 2 Elágazás A[I]>K esetén E:=I+1 A[I]<K esetén V:=I-1 A[I]=K esetén L:=Igaz Ind:=I Elágazás vége Ciklus vége Eljárás vége",
    "options": [
      "Gyors rendezés.",
      "Logaritmikus keresés.",
      "Gyors keresés.",
      "Buborékos rendezés."
    ],
    "correct": [
      1
    ],
    "multi": false
  },
  {
    "id": "osz-2017-9_3",
    "years": [
      2017
    ],
    "source": "exam",
    "topic": "Programozás és adatbázis-kezelés",
    "prompt": "Melyik állítás IGAZ a tanult adatbázis-kezelő alkalmazásban?",
    "options": [
      "A rekordok mezői összetartozó adatokat tárolnak.",
      "A táblakészítő lekérdezés csak az aktuális adatbázisban hoz létre új táblát.",
      "A frissítő lekérdezés SQL parancsa a MODIFY.",
      "Az érvényességi szöveg hibás adatbevitelnél jelenik meg."
    ],
    "correct": [
      3
    ],
    "multi": false
  },
  {
    "id": "osz-2017-10_3",
    "years": [
      2017
    ],
    "source": "exam",
    "topic": "Programozás és adatbázis-kezelés",
    "prompt": "Melyik logikai művelettel kell kiegészíteni a következő mondatot? A logikai alapműveletek közül az elsőrendű művelet a logikai ………………. művelet. 2 pont",
    "options": [
      "AND",
      "NOT",
      "OR",
      "XOR"
    ],
    "correct": [
      1
    ],
    "multi": false
  },
  {
    "id": "osz-2017-11_3",
    "years": [
      2017
    ],
    "source": "exam",
    "topic": "Programozás és adatbázis-kezelés",
    "prompt": "Melyik állítás IGAZ az Ön által tanult SQL parancsokra?",
    "options": [
      "A WHERE záradékkal határozhatjuk meg, hogy mely sorok szerepeljenek a lekérdezésben.",
      "A SELECT a törlő lekérdezés SQL parancsa.",
      "Az ORDER BY záradék, csoportosítást jelent.",
      "A FRESS a frissítő lekérdezés SQL parancsa."
    ],
    "correct": [
      0
    ],
    "multi": false
  },
  {
    "id": "osz-2017-12_3",
    "years": [
      2017
    ],
    "source": "exam",
    "topic": "Programozás és adatbázis-kezelés",
    "prompt": "Mit végez el a következő SQL utasítássor? SELECT név, [cím város], áltag, ösztöndíj FROM diákok WHERE ([cím város]<>\"Győr\") AND (ösztöndíj<=3000) AND (fiú=Yes) ORDER BY ösztöndíj;",
    "options": [
      "A 3.000 Ft alatti ösztöndíjjal rendelkező, nem győri fúk nevét, címét, átlagát adja meg, ösztöndíj szerinti csökkenő sorrendben.",
      "A 3.000 Ft és az alatti ösztöndíjjal rendelkező, nem győri fúk nevét, címét, átlagát adja meg, ösztöndíj szerinti növekvő sorrendben.",
      "A 3.000 Ft alatti ösztöndíjjal rendelkező, nem győriek nevét, címét, átlagát adja meg, ösztöndíj szerinti növekvő sorrendben.",
      "A 3.000 Ft alatti ösztöndíjjal rendelkező, nem győri fúk nevét, címét, átlagát adja meg, ösztöndíj szerinti növekvő sorrendben."
    ],
    "correct": [
      1
    ],
    "multi": false
  },
  {
    "id": "osz-2017-13_3",
    "years": [
      2017
    ],
    "source": "exam",
    "topic": "Programozás és adatbázis-kezelés",
    "prompt": "Melyik programozási nyelv az alábbiak közül?",
    "options": [
      "Forcom",
      "C--",
      "C%",
      "C#"
    ],
    "correct": [
      3
    ],
    "multi": false
  },
  {
    "id": "osz-2017-14_3",
    "years": [
      2017
    ],
    "source": "exam",
    "topic": "Programozás és adatbázis-kezelés",
    "prompt": "Mit végez el a következő programkód? double r, A, V; do { Console.Write(\"r: \"); r = double.Parse(Console.ReadLine()); } while (r <= 0 || r>10); A = 4 * Math.Pow(r,2) * Math.PI; V = 4 * r * r * r * Math.PI / 3; Console.WriteLine(\"Felszín: \" + A); Console.WriteLine(\"Térfogat: \" + V); Console.ReadKey();",
    "options": [
      "Kiszámolja egy gömb felszínét és a térfogatát.",
      "Kiszámolja és kiírja egy gömb felszínét és a térfogatát.",
      "Egy minimum 10 sugarú gömbnek számolja és írja ki a felszínét és a térfogatát.",
      "Egy maximum 10 sugarú gömbnek számolja és írja ki a felszínét és a térfogatát."
    ],
    "correct": [
      3
    ],
    "multi": false
  },
  {
    "id": "osz-2017-15_3",
    "years": [
      2017
    ],
    "source": "exam",
    "topic": "Programozás és adatbázis-kezelés",
    "prompt": "Melyik állítás HAMIS az Ön által tanult adatbázis-kezelőben?",
    "options": [
      "Az adattáblák a kapcsolómezőikkel vannak összekötve.",
      "Két tábla között több kapcsolatot is ki lehet alakítani.",
      "Egy táblában lehet két azonos nevű mező is.",
      "A frissítő lekérdezés (UPDATE) megváltoztatja az adatbázist."
    ],
    "correct": [
      2
    ],
    "multi": false
  },
  {
    "id": "osz-2017-16_3",
    "years": [
      2017
    ],
    "source": "exam",
    "topic": "Programozás és adatbázis-kezelés",
    "prompt": "Melyik számrendszert NEM használja az informatikatudomány?",
    "options": [
      "Bináris.",
      "Pentális.",
      "Oktális.",
      "Hexadecimális."
    ],
    "correct": [
      1
    ],
    "multi": false
  },
  {
    "id": "osz-2017-18_3",
    "years": [
      2017
    ],
    "source": "exam",
    "topic": "Programozás és adatbázis-kezelés",
    "prompt": "Mit nem végez el a következő algoritmussal megadott program?",
    "options": [
      "Összeget számlál.",
      "Prímtényezőket keres.",
      "Minimum-maximumot keres és átlagot képez.",
      "A minimum és maximum értékeket keresi meg."
    ],
    "correct": [
      1
    ],
    "multi": false
  },
  {
    "id": "osz-2017-19_3",
    "years": [
      2017
    ],
    "source": "exam",
    "topic": "Programozás és adatbázis-kezelés",
    "prompt": "Mit nevezünk HTML-nek (HyperText Markup Language)?",
    "options": [
      "Egy leíró nyelv, melyet weboldalak készítéséhez fejlesztettek ki.",
      "Aktuális változata a v.7.2.",
      "Egy leíró nyelv, melyet szöveges formátumok weboldalra transzformálására fejlesztettek ki.",
      "Egy olyan leírónyelv, amelynek segítségével különböző stíluslapokat hozhatunk létre és ágyazhatunk be."
    ],
    "correct": [
      0
    ],
    "multi": false
  },
  {
    "id": "osz-2017-20_3",
    "years": [
      2017
    ],
    "source": "exam",
    "topic": "Programozás és adatbázis-kezelés",
    "prompt": "Mit jelent a Virtuális metódus?",
    "options": [
      "Olyan metódus, amelynek a címét a program szerkesztési időben oldja fel.",
      "Olyan metódus, amelynek a címét a program fordítási időben oldja fel.",
      "Olyan metódus, amelynek a címét a program később, a futási időben oldja fel.",
      "Olyan metódus, amelynek a címe a háttértárolóra hivatkozik."
    ],
    "correct": [
      2
    ],
    "multi": false
  },
  {
    "id": "osz-2017-21_3",
    "years": [
      2017
    ],
    "source": "exam",
    "topic": "Programozás és adatbázis-kezelés",
    "prompt": "Az alábbiak közül melyiket NEM tekintjük elemi adattípusnak?",
    "options": [
      "Lebegőpontos szám.",
      "Karakterlánc.",
      "Racionális szám.",
      "Logikai érték."
    ],
    "correct": [
      2
    ],
    "multi": false
  },
  {
    "id": "osz-2017-22_2",
    "years": [
      2017
    ],
    "source": "exam",
    "topic": "Programozás és adatbázis-kezelés",
    "prompt": "Mikor szükséges az alábbiak közül „kényszert” (constraint) alkalmazni?",
    "options": [
      "Egy rekord törlésekor, azért hogy egy másik tábla rekordjai is törlődjenek.",
      "Egy adatbázis függvény meghívásakor.",
      "Egy adatbázis teljes törlésekor.",
      "Egy adatbázis létrehozásakor."
    ],
    "correct": [
      0
    ],
    "multi": false
  },
  {
    "id": "osz-2017-23_2",
    "years": [
      2017
    ],
    "source": "exam",
    "topic": "Programozás és adatbázis-kezelés",
    "prompt": "Mire szolgálnak a táblákhoz kapcsolódó indexek?",
    "options": [
      "A redundancia csökkentésére.",
      "Kisebb tárolási méret elérésére.",
      "Gyorsabb keresésre.",
      "Mindhárom válasz (a, b, c) helyes."
    ],
    "correct": [
      2
    ],
    "multi": false
  },
  {
    "id": "osz-2017-24_2",
    "years": [
      2017,
      2016
    ],
    "source": "exam",
    "topic": "Programozás és adatbázis-kezelés",
    "prompt": "Mit lát el a következő SQL lekérdezés? SELECT Szállítókód, Avg(Egységár) AS [Átlagos egységár] FROM Termékek GROUP BY Szállítókód HAVING (Avg(Egységár)>5.000);",
    "options": [
      "Kikeresi azokat a termékeket, melyek átlagos egységára 5.000 forint fölött van.",
      "Kikeresi azokat a termékeket, ahol az átlagos egységárak 5.000 forint fölött vannak, és megadja a nevüket.",
      "Kikeresi azokat a szállítókat, akik által szállított termékek átlagos egységára 5.000 forint fölött van.",
      "Átlagos egységárakat ad meg a szállítókra."
    ],
    "correct": [
      2
    ],
    "multi": false
  },
  {
    "id": "osz-2017-25_2",
    "years": [
      2017
    ],
    "source": "exam",
    "topic": "Programozás és adatbázis-kezelés",
    "prompt": "Melyik állítás igaz a NULL mezőre?",
    "options": [
      "A NULL mező az a mező, amely nem tartalmaz karaktereket. Ugyanaz, mint a nulla hosszú karakterlánc, vagy a 0 értékű mező.",
      "A NULL mező az a mező, amely nem tartalmaz karaktereket. Nem ugyanaz, mint a nulla hosszú karakterlánc, vagy a 0 értékű mező.",
      "A NULL mező az a mező, amely nem tartalmaz karaktereket. Ugyanaz, mint a nulla hosszú karakterlánc, de nem ugyanaz, mint a 0 értékű mező.",
      "A NULL mező az a mező, amely nem tartalmaz karaktereket. Ugyanaz, mint a nulla hosszú mező, de nem ugyanaz, mint a 0 értékű karakterlánc. ...... pont / 50 pont"
    ],
    "correct": [
      1,
      3
    ],
    "multi": true
  },
  {
    "id": "osz-2017-1_4",
    "years": [
      2017
    ],
    "source": "exam",
    "topic": "Egyenáramú hálózatok",
    "prompt": "Karikázza be az alábbi kérdésekhez tartozó helyes válaszok betűjelét! Egy A., A hídkapcsolás akkor van kiegyenlített állapotban, ha",
    "options": [
      "a szemközti ágak ellenállásainak összege egymással megegyezik.",
      "a szemközti ágak ellenállásainak szorzata egymással megegyezik.",
      "a szomszédos ágak ellenállásainak összege egymással megegyezik.",
      "a szomszédos ágak ellenállásainak szorzata egymással megegyezik."
    ],
    "correct": [
      1
    ],
    "multi": false
  },
  {
    "id": "osz-2017-B",
    "years": [
      2017
    ],
    "source": "exam",
    "topic": "Egyenáramú hálózatok",
    "prompt": "Párhuzamosan kötött ellenállások esetén az eredő ellenállás értéke",
    "options": [
      "megegyezik a legkisebb ellenállás értékével.",
      "a legkisebb ellenállás értékénél kisebb lesz.",
      "az ellenállások összege lesz.",
      "a legnagyobb ellenállás értékénél nagyobb lesz."
    ],
    "correct": [
      1
    ],
    "multi": false
  },
  {
    "id": "osz-2017-C",
    "years": [
      2017
    ],
    "source": "exam",
    "topic": "Egyenáramú hálózatok",
    "prompt": "Mit nevezünk fajlagos ellenállásnak?",
    "options": [
      "Egységnyi hosszúságú és egységnyi keresztmetszetű anyag villamos ellenállását.",
      "A vezető anyagtól, hossztól és hőmérséklettől függő ellenállását.",
      "Több összekapcsolt ellenállás eredő ellenállását.",
      "Az ellenállás frekvenciafüggését."
    ],
    "correct": [
      0
    ],
    "multi": false
  },
  {
    "id": "osz-2017-D",
    "years": [
      2017
    ],
    "source": "exam",
    "topic": "Egyenáramú hálózatok",
    "prompt": "Mekkora a kapacitása három C=3nF-os sorosan kapcsolt kondenzátornak?",
    "options": [
      "9 nF",
      "3 nF",
      "2 nF",
      "1 nF"
    ],
    "correct": [
      3
    ],
    "multi": false
  },
  {
    "id": "osz-2017-E",
    "years": [
      2017
    ],
    "source": "exam",
    "topic": "Váltakozóáramú hálózatok",
    "prompt": "Hogyan változik a tekercs induktivitása, ha a menetszámot a kétszeresére növeljük?",
    "options": [
      "4-szeresére nő.",
      "2-szeresére nő.",
      "Nem változik.",
      "Felére csökken.",
      "Negyedére csökken."
    ],
    "correct": [
      0
    ],
    "multi": false
  },
  {
    "id": "osz-2017-F",
    "years": [
      2017
    ],
    "source": "exam",
    "topic": "Egyenáramú hálózatok",
    "prompt": "Impedanciának nevezzük",
    "options": [
      "az áramkör szakaszának áramkorlátozó hatását.",
      "az áramkör rezisztenciájának és reaktanciájának az együttesét.",
      "azt az áramkorlátozó hatást, mely nem jár energiafogyasztással.",
      "a vezetőképesség reciprokát."
    ],
    "correct": [
      0,
      1,
      3
    ],
    "multi": true
  },
  {
    "id": "osz-2017-G",
    "years": [
      2017
    ],
    "source": "exam",
    "topic": "Váltakozóáramú hálózatok",
    "prompt": "Mekkora egy soros RC tag határfrekvenciája?",
    "options": [
      "Az a frekvencia érték, melynél Z=R.",
      "Az a frekvencia érték, melynél XC=R.",
      "fh=2πRC.",
      "fh=1/(2πRC)."
    ],
    "correct": [
      1,
      3
    ],
    "multi": true
  },
  {
    "id": "osz-2017-H",
    "years": [
      2017
    ],
    "source": "exam",
    "topic": "Váltakozóáramú hálózatok",
    "prompt": "A párhuzamos RLC kapcsolás impedanciája a rezonanciafrekvencián",
    "options": [
      "nulla.",
      "egyenlő R értékével.",
      "a legkisebb értékű.",
      "a legnagyobb értékű. Minden helyes megoldás 2-2 pont."
    ],
    "correct": [
      1,
      3
    ],
    "multi": true
  },
  {
    "id": "osz-2016-3",
    "years": [
      2016
    ],
    "source": "exam",
    "topic": "IT alapok és biztonság",
    "prompt": "Virtuális gépek futtatására alkalmas munkaállomást akar az iskolai rendszergazda összeállítani. Ehhez mely hardver komponensek megfelelő megválasztása a legfontosabb?",
    "options": [
      "Grafikus kártya",
      "Operatív tár mérete",
      "Processzor típus és sebesség",
      "Háttértár típusa és mérete"
    ],
    "correct": [
      1,
      2
    ],
    "multi": true
  },
  {
    "id": "osz-2016-4",
    "years": [
      2016
    ],
    "source": "exam",
    "topic": "IT alapok és biztonság",
    "prompt": "Melyik meghatározások NEM igazak a szubsztraktív színkeverésre?",
    "options": [
      "Alapszínei a vörös, zöld, kék.",
      "Alapszínei a cián, bíbor, sárga, fekete.",
      "Monitoroknál használt színkeverési eljárás",
      "Alapszínei a türkizkék, bíbor, sárga, kék",
      "Nyomdaiparban, nyomtatóknál használt színkeverési eljárás",
      "Összeadó színkeverést jelent"
    ],
    "correct": [
      0,
      2,
      3,
      5
    ],
    "multi": true
  },
  {
    "id": "osz-2016-5",
    "years": [
      2016
    ],
    "source": "exam",
    "topic": "IT alapok és biztonság",
    "prompt": "Az alábbi RAID szintek közül, melyek NEM valós RAID szintek?",
    "options": [
      "RAID 0+1",
      "RAID 1+2",
      "RAID 1+0",
      "RAID 3+4"
    ],
    "correct": [
      1,
      3
    ],
    "multi": true
  },
  {
    "id": "osz-2016-6",
    "years": [
      2016
    ],
    "source": "exam",
    "topic": "IT alapok és biztonság",
    "prompt": "A következő Windows operációs rendszerek közül, melyek NEM támogatják a x64-es processzorokat?",
    "options": [
      "Windows 7 Starter Edition",
      "Windows 7 UltimateEdition",
      "Windows 8.1",
      "Egyik sem"
    ],
    "correct": [
      0
    ],
    "multi": false
  },
  {
    "id": "osz-2016-7",
    "years": [
      2016
    ],
    "source": "exam",
    "topic": "IT alapok és biztonság",
    "prompt": "Ön szerint mely hardver összetevők elvártak egy CAD/CAM munkaállomás kialakításánál!",
    "options": [
      "Csúcsminőségű hangkártya",
      "SSD vagy nagyméretű HDD",
      "Nagy méretű operatív tár",
      "Fejlett hűtéstechnika",
      "Dedikált videókártya",
      "HDMI/DVI kimenet"
    ],
    "correct": [
      2,
      4
    ],
    "multi": true
  },
  {
    "id": "osz-2016-8",
    "years": [
      2016
    ],
    "source": "exam",
    "topic": "IT alapok és biztonság",
    "prompt": "Telefonos ügyfélszolgálati munkatársként kell-e ügyelni a nem verbális kommunikációra?",
    "options": [
      "Nem, hiszen az ügyfél nem látja a nem verbális kommunikációt.",
      "Igen, mert telefonon keresztül történő kommunikáció esetén is árulkodó lehet a testbeszédünk.",
      "Nem, mert az ügyfél elsődleges célja, hogy a problémájára megoldást kapjon, és nem foglalkozik a nem verbális kommunikációval.",
      "Igen, mert az ügyfél elsődleges célja, hogy a problémájára megoldást kapjon, és nem foglalkozik a nem verbális kommunikációval."
    ],
    "correct": [
      1
    ],
    "multi": false
  },
  {
    "id": "osz-2016-9",
    "years": [
      2016
    ],
    "source": "exam",
    "topic": "IT alapok és biztonság",
    "prompt": "Az alábbi meghatározások közül, mely fontos elvárás kell, hogy teljesüljön egy első szintű ügyfélszolgálati technikus kiválasztásával kapcsolatban?",
    "options": [
      "Főiskolai/egyetemi végzettség, ipari minősítés hálózatos szakterületen.",
      "Alapszintű informatikai kompetencia, jó kommunikációs készség, egy vagy több nyelv megbízható szintű ismerete.",
      "CCNP minősítésű szakember, elegendő az A1 szintű nyelvismeret.",
      "Kiváló kommunikációs készség, több nyelv magas szintű ismerete."
    ],
    "correct": [
      1
    ],
    "multi": false
  },
  {
    "id": "osz-2016-11",
    "years": [
      2016
    ],
    "source": "exam",
    "topic": "IT alapok és biztonság",
    "prompt": "A POD támadás magyar megfelelőjét és módszerre jellemzőket válassza ki! Húzza alá a helyes válaszokat! Magyar megfelelő: 1. Túlterhelése támadás 2. Elosztott szolgáltatás megtagadással járó támadás 3. Halálos PING támadás 4. Teljes kipróbálás módszere Jellemző:",
    "options": [
      "Egy ilyen indokolatlanul nagy ping csomagot a legtöbb rendszer képtelen kezelni.",
      "Operációs rendszer ismert gyengeségeit, vagy valamilyen speciális protokoll tulajdonságait (gyengéit) támadja meg.",
      "Egy-az-egy ellen támadás, ahol egy nagyon erős „támadó” állomás és a célállomás van kapcsolatban, nincsenek közbeiktatott gépek.",
      "Egy automatizált eszköz (alkalmazás) felkutatja az internetrekapcsolódó, sebezhető számítógépeket"
    ],
    "correct": [
      0,
      3
    ],
    "multi": true
  },
  {
    "id": "osz-2016-12",
    "years": [
      2016
    ],
    "source": "exam",
    "topic": "IT alapok és biztonság",
    "prompt": "A rendszergazda számítógépe kb. 3-5 percenként lefagy. Mi okozhatja a problémát?",
    "options": [
      "Rossz RAM modul",
      "Nincs elegendő áramellátás",
      "A processzor túlmelegedett",
      "Rossz háttértár partíció"
    ],
    "correct": [
      2
    ],
    "multi": false
  },
  {
    "id": "osz-2016-13",
    "years": [
      2016
    ],
    "source": "exam",
    "topic": "IT alapok és biztonság",
    "prompt": "Mi az eseménynapló szerepe?",
    "options": [
      "A bejelentkezési jelszavakat tárolja",
      "A felhasználó látogatott weboldalait tárolja",
      "Valamilyen hiba történése esetén egy bejegyzés készül a hibakeresés elősegítésére",
      "A programletöltések regisztrálását segíti elő"
    ],
    "correct": [
      2
    ],
    "multi": false
  },
  {
    "id": "osz-2016-15",
    "years": [
      2016
    ],
    "source": "exam",
    "topic": "IT alapok és biztonság",
    "prompt": "Mit kell tenni a hűtőventillátorral, levegővel való tisztítás közben?",
    "options": [
      "Meg kell akadályozni a forgását, nehogy ellentétes irányba forogjon, vagy túlpörögjön",
      "Meg kell akadályozni a forgását, mert felkavarja a port",
      "Meg kell akadályozni a forgását, mert azzal áramot termel, és visszajuttatja a rendszerbe",
      "Segíteni kell a szabad forgását, mert a szennyeződés így hamarabb tud távozni …..pont / 50 pont"
    ],
    "correct": [
      0,
      3
    ],
    "multi": true
  },
  {
    "id": "osz-2016-1",
    "years": [
      2016
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Melyik rövidítés NEM kapcsolódik WLAN-ok biztonságához?",
    "options": [
      "WAP",
      "VLAN",
      "WEP",
      "VTP"
    ],
    "correct": [
      0,
      1,
      3
    ],
    "multi": true
  },
  {
    "id": "osz-2016-2",
    "years": [
      2016
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Melyik alhálózati maszk segítségével darabolhatunk C osztályú tartományt 8 egyenlő nagyságú alhálózatra?",
    "options": [
      "/27",
      "255.255.255.240",
      "255.255.252.0",
      "255.255.255.224"
    ],
    "correct": [
      0,
      3
    ],
    "multi": true
  },
  {
    "id": "osz-2016-3_2",
    "years": [
      2016
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Mi igaz arra, amikor Cisco forgalomirányítóhoz konzolkapcsolatot szeretnénk csatlakoztatni?",
    "options": [
      "Az ssh vagy a telnet protokollt engedélyeznünk kell a forgalomirányítón",
      "Helyesen kell kiválasztanom a csatlakozás paramétereit, legelőször is a bitsebességet",
      "Ez egy tipikus sávon belüli csatlakozási módszer",
      "A kapcsolat létrehozásakor a forgalomirányító IP-címét kell megadni"
    ],
    "correct": [
      1
    ],
    "multi": false
  },
  {
    "id": "osz-2016-4_2",
    "years": [
      2016
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Mi a hiba az alábbi IPv6-címmel: 2001:0DB8::ABCD::1234?",
    "options": [
      "0DB8 helyett DB8-at kell írni, így nem érvényes a cím",
      "Két helyen van benne dupla kettőspont",
      "Nem FE80-val kezdődik",
      "Mindenhol dupla kettőspontnak kellene szerepelnie"
    ],
    "correct": [
      1
    ],
    "multi": false
  },
  {
    "id": "osz-2016-5_2",
    "years": [
      2016
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Mi az EUI-64?",
    "options": [
      "Az IPv6 elődje 64 bites címekkel, amelyet nem vezettek be végül",
      "IPv6-címek interfész részének előállítása fizikai címből",
      "Az IPv6 fejlécének neve (címek nélkül 64 bit hosszú)",
      "Egy WAN-oknál használatos, 64 byte-os csomagokkal dolgozó pont-pont összeköttetés európai szabványa"
    ],
    "correct": [
      1
    ],
    "multi": false
  },
  {
    "id": "osz-2016-7_2",
    "years": [
      2016
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Mely protokollt használják a kapcsolók VLAN információk cseréjére?",
    "options": [
      "STP",
      "CDP",
      "VTP",
      "RIP"
    ],
    "correct": [
      2
    ],
    "multi": false
  },
  {
    "id": "osz-2016-9_2",
    "years": [
      2016
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Melyik NEM egy létező kapcsolási mód?",
    "options": [
      "Tárol és továbbít kapcsolás",
      "Töredékmentes kapcsolás",
      "Prioritásos kapcsolás",
      "Közvetlen kapcsolás"
    ],
    "correct": [
      2
    ],
    "multi": false
  },
  {
    "id": "osz-2016-10",
    "years": [
      2016
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Melyik állítás NEM igaz az ARP protokollra a felsoroltak közül?",
    "options": [
      "Ismert MAC címhez tartozó IP cím meghatározása",
      "Ismert IP címhez tartozó kapcsolóport meghatározása",
      "Ismert IP címhez tartozó MAC cím meghatározása",
      "Ismert hostnévhez IP cím meghatározása"
    ],
    "correct": [
      0,
      1,
      3
    ],
    "multi": true
  },
  {
    "id": "osz-2016-11_2",
    "years": [
      2016
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Mit csinál a kapcsoló, amikor beérkezik egy keret?",
    "options": [
      "Ha még nem ismeri, akkor eltárolja a forrás IP címét",
      "Kikeresi a táblájából a cél IP címét és továbbítja a keretet a megfelelő portra, ha nem ismeri még, akkor minden portjára (kivéve ahonnan érkezett)",
      "Ha még nem ismeri, akkor eltárolja a forrás MAC címét és az érkezési portot",
      "Ha még nem ismeri a forrást, akkor a keretet minden portjára kiküldi (kivéve ahonnan érkezett)"
    ],
    "correct": [
      2
    ],
    "multi": false
  },
  {
    "id": "osz-2016-12_2",
    "years": [
      2016
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Mit jelöl Cisco eszközök forgalomirányító táblájában az adminisztratív távolság?",
    "options": [
      "Hány ugrásnyira van a célhálózat",
      "Az útvonalról információt szerző protokollhoz rendelt számérték",
      "Protokollfüggő, de általában az útvonalat alkotó hálózati kapcsolatok sebességének összege",
      "Az útvonal költsége, a rendszergazda rendeli hozzá az útvonalakhoz"
    ],
    "correct": [
      1
    ],
    "multi": false
  },
  {
    "id": "osz-2016-13_2",
    "years": [
      2016
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Vállalati hálózatunkat egy új rack szekrénnyel szeretném bővíteni, a katalógusban azt látom a kiválasztott eszköznél, hogy egy bizonyos tulajdonsága „19 col”. Mit jelent ez?",
    "options": [
      "A szekrény magassága",
      "Legfeljebb ilyen hosszú lehet a kábel a fali csatornától a patch panelek elejéig",
      "A beszerelhető eszközök szélessége",
      "Ennyi 1U magasságú eszköz szerelhető be, ha nem hagyunk köztük helyet"
    ],
    "correct": [
      2
    ],
    "multi": false
  },
  {
    "id": "osz-2016-14",
    "years": [
      2016
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Az OSI modell és a TCP/IP modell melyik rétegének egyezik meg a neve, de a funkciója nem?",
    "options": [
      "Hálózati",
      "Adatkapcsolati",
      "Viszony",
      "Alkalmazási"
    ],
    "correct": [
      3
    ],
    "multi": false
  },
  {
    "id": "osz-2016-15_2",
    "years": [
      2016
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "A cég vendégek számára üzemeltetett hozzáférési pontján a vezeték nélküli biztonságot MAC-cím szűréssel szeretnénk megoldani: mindent letiltunk és felsoroljuk az engedélyezett eszközök címeit. Melyik állítás HELYTELEN? 2 pont",
    "options": [
      "Minden kliens eszközt egyesével fel kell vennem valamilyen konfigurációs felületen, ez nehézkes lehet",
      "Otthoni hálózaton elégséges biztonsági mód lenne, de titkosítási módszer használata is erősen ajánlott",
      "Számításigényesebb, mint a WEP, de nehezebben is törhető fel",
      "Előnyei a központi menedzselhetőség, valamint az, hogy a kliensekre nem hárít plusz terhet …..pont / 40 pont"
    ],
    "correct": [
      2,
      3
    ],
    "multi": true
  },
  {
    "id": "osz-2016-2_2",
    "years": [
      2016
    ],
    "source": "exam",
    "topic": "Programozás és adatbázis-kezelés",
    "prompt": "Mit végez el a következőkben megadott program lista? using System; class Program { staticpublicvoidMain() { intszam, oszto; do{ Console.Write(\"szám: \"); szam = int.Parse(Console.ReadLine()); } while (szam< 0); oszto = 2; while (szam> 1) { while (szam % oszto == 0) { Console.WriteLine(oszto); szam = szam / oszto; } oszto = oszto + 1; } Console.ReadKey(); } }",
    "options": [
      "A megadott számról megállapítja, hogy prímszám-e.",
      "Prímtényezős szorzatra bontja fel a megadott számot.",
      "A bekért számig kiírja a prímszámokat.",
      "Az adott tartományból kiírja a bekért számmal osztható számokat."
    ],
    "correct": [
      1
    ],
    "multi": false
  },
  {
    "id": "osz-2016-4_3",
    "years": [
      2016
    ],
    "source": "exam",
    "topic": "Programozás és adatbázis-kezelés",
    "prompt": "Mi a Compiler feladata?",
    "options": [
      "A szintaktikai és a szemantikai szabályok meghatározása.",
      "A magas szintű programozási nyelven írt programkódot lefordítja a számítógép számára értelmezhető formátumra.",
      "A szintaktikai és a szemantikai hibák kiszűrése.",
      "Magas szintű programozási nyelven írt programot értelmez a számítógép számára."
    ],
    "correct": [
      1
    ],
    "multi": false
  },
  {
    "id": "osz-2016-5_3",
    "years": [
      2016
    ],
    "source": "exam",
    "topic": "Programozás és adatbázis-kezelés",
    "prompt": "Melyik a helyes sorrend a magyarázatok és a fogalmak összerendelésénél? 1. Használat előtt inicializálni kell. 2. A szelektor felvehető értékétől (eredmény) függően, több különböző szekvencia végrehajtása között dönt a program. 3. A program futása során csak egyszer kap értéket. 4. A feltétel eredményétől függően, két különböző szekvencia végrehajtása között dönt a program.",
    "options": [
      "változó, többszörös szelekció, állandó, kétszeres szelekció",
      "változó, kétszeres szelekció, állandó, többszörös szelekció",
      "állandó, többszörös szelekció, változó, kétszeres szelekció",
      "állandó, kétszeres szelekció, változó, többszörös szelekció"
    ],
    "correct": [
      0
    ],
    "multi": false
  },
  {
    "id": "osz-2016-6_2",
    "years": [
      2016
    ],
    "source": "exam",
    "topic": "Programozás és adatbázis-kezelés",
    "prompt": "Mi lesz a decimális eredmény, ha bitenkénti AND műveletet végzünk 8 biten? 2 pont",
    "options": [
      "85",
      "170",
      "200",
      "0 10101010 AND 85 AND 01010101"
    ],
    "correct": [
      3
    ],
    "multi": false
  },
  {
    "id": "osz-2016-7_3",
    "years": [
      2016
    ],
    "source": "exam",
    "topic": "Programozás és adatbázis-kezelés",
    "prompt": "Válassza ki, hogy melyik az értékkészlete egy 1 bájtos előjeles számnak?",
    "options": [
      "0..255",
      "-128…127",
      "0..65535",
      "-37768..37767"
    ],
    "correct": [
      1
    ],
    "multi": false
  },
  {
    "id": "osz-2016-9_3",
    "years": [
      2016
    ],
    "source": "exam",
    "topic": "Programozás és adatbázis-kezelés",
    "prompt": "Melyik állítások NEM igazak a buborékos rendezésre?",
    "options": [
      "A tömb elemei közül kiválasztjuk a legkisebbet és az első helyre tesszük. Ezután a következő legkisebbet tesszük a második helyre, és így tovább.",
      "A tömb elemei közül kiválasztjuk a legkisebbet és a legnagyobbat. Ha az aktuális elemnél a legnagyobb elem kisebb, akkor felcseréljük a két elemet, majd haladunk tovább. Így növekvő csökkenő rendezünk.",
      "A rendezendő számok listáját két részre bontja, majd ezeket a részeket rekurzívan rendezi.",
      "Mindig 2 szomszédos elemet vizsgálunk meg, növekvő irányban. Ha az aktuális elemnél a következő elem kisebb, akkor felcseréljük a két elemet, majd haladunk tovább. Így növekvő sorrendben rendezünk."
    ],
    "correct": [
      0,
      1,
      2
    ],
    "multi": true
  },
  {
    "id": "osz-2016-10_2",
    "years": [
      2016
    ],
    "source": "exam",
    "topic": "Programozás és adatbázis-kezelés",
    "prompt": "Adja meg a verem adatszerkezet típusát?",
    "options": [
      "LIFO (LastInFirst Out)",
      "FIFO (FirstInFirst Out)",
      "HIFO (HighInFirst Out)",
      "LOFO (LowInFirst Out)"
    ],
    "correct": [
      0
    ],
    "multi": false
  },
  {
    "id": "osz-2016-11_3",
    "years": [
      2016
    ],
    "source": "exam",
    "topic": "Programozás és adatbázis-kezelés",
    "prompt": "Hányadik normálforma nem tartalmaz tranzitív függőséget?",
    "options": [
      "1. normálforma",
      "2. normálforma",
      "3. normálforma",
      "4. normálforma"
    ],
    "correct": [
      2
    ],
    "multi": false
  },
  {
    "id": "osz-2016-12_3",
    "years": [
      2016
    ],
    "source": "exam",
    "topic": "Programozás és adatbázis-kezelés",
    "prompt": "Hogyan listáztathatók a termékek bruttó árai, ha egy táblában csak a nettó árakat tároljuk? (Bruttó ár az Áfá-val növelt ár!)",
    "options": [
      "SELECT Brutto_Ar=Netto_Ar*AFA FROM Termekek;",
      "SELECT Netto_Ar * AFA AS Brutto_Ar FROM Termekek;",
      "UPDATE Termekek SET Netto_Ar*AFA AS Brutto_Ar;",
      "A termékek bruttó értékeit nem tudjuk lekérdezéssel megjelenítetni."
    ],
    "correct": [
      1
    ],
    "multi": false
  },
  {
    "id": "osz-2016-13_3",
    "years": [
      2016
    ],
    "source": "exam",
    "topic": "Programozás és adatbázis-kezelés",
    "prompt": "Melyik ciklustípus található meg az alábbi programlistában? { int db, szám, összeg; float átlag; összeg = 0; Console.Write(\"Hány szám legyen: \"); db = int.Parse(Console.ReadLine()); int i = 1; do { Console.Write(\"Kérem a {0}. számot: \", i); szám = int.Parse(Console.ReadLine()); összeg = összeg + szám; ++i; } while (i < db+1) ; átlag = összeg / db; Console.WriteLine(átlag); Console.ReadKey(); }",
    "options": [
      "Elől tesztelő növekményes.",
      "Elől tesztelő feltételes.",
      "Hátul tesztelő növekményes.",
      "Hátul tesztelő feltételes."
    ],
    "correct": [
      3
    ],
    "multi": false
  },
  {
    "id": "osz-2016-14_2",
    "years": [
      2016
    ],
    "source": "exam",
    "topic": "Programozás és adatbázis-kezelés",
    "prompt": "Melyik igaz állítás az alábbi objektum orientált programozási fogalmakra?",
    "options": [
      "Öröklésnek hívják az objektumoknak azt a tulajdonságát, amikor az adatmezőkön kívül az őt kezelő eljárások és függvények is az adattípus részét képezik.",
      "A destruktor metódus akkor fut le, amikor az objektum megszűnik.",
      "A destruktor metódus akkor fut le, amikor egy objektumot futás közben hozunk létre.",
      "Öröklésnek hívják az objektumoknak azt a tulajdonságát, amikor az adatmezőkön kívül az őt kezelő eljárások és függvények is az adattípus részét képezik."
    ],
    "correct": [
      1
    ],
    "multi": false
  },
  {
    "id": "osz-2016-15_3",
    "years": [
      2016
    ],
    "source": "exam",
    "topic": "Programozás és adatbázis-kezelés",
    "prompt": "Mit lát el a következő SQL parancs? INSERT INTO Alkalmazottak SELECT * FROM Gyakornokok WHERE [Kezdési dátum] <Now() - 60 AND Tanulók.Státusz = ’Próbaidő’",
    "options": [
      "Az Alkalmazottak táblából kiválaszt minden alkalmazottat, aki próbaidős, és az őket tartalmazó rekordokat hozzáadja a Gyakornokok táblához.",
      "A Gyakornokok táblából kiválaszt minden próbaidőst, aki kevesebb, mint 60 napja van a cégnél, és az őket tartalmazó rekordokat hozzáadja az Alkalmazottak táblához.",
      "A Gyakornokok táblából kiválasztja azokat, akik több mint 60 napja alkalmazottak.",
      "A Gyakornokok táblából kiválaszt minden próbaidőst, aki több mint 60 napja van a cégnél, és az őket tartalmazó rekordokat hozzáadja az Alkalmazottak táblához. …..pont / 50 pont"
    ],
    "correct": [
      3
    ],
    "multi": false
  },
  {
    "id": "osz-2016-1_2",
    "years": [
      2016
    ],
    "source": "exam",
    "topic": "Egyenáramú hálózatok",
    "prompt": "Mitől függ az alábbiak közül egy vezető ellenállása?",
    "options": [
      "A hőmérséklettől",
      "A vezető keresztmetszetétől",
      "A vezetőn átfolyó áram nagyságától",
      "A vezető fajlagos ellenállásától"
    ],
    "correct": [
      0,
      1,
      3
    ],
    "multi": true
  },
  {
    "id": "osz-2016-2_3",
    "years": [
      2016
    ],
    "source": "exam",
    "topic": "Egyenáramú hálózatok",
    "prompt": "Egy hálózat 15 V-os akkumulátorról üzemel. Mekkora lehet a legnagyobb fogyasztása az izzónak, ha a hálózatba kötött biztosíték 5 A-es?",
    "options": [
      "0,3 Ω",
      "3 Ω",
      "15 Ω",
      "45 Ω"
    ],
    "correct": [
      1
    ],
    "multi": false
  },
  {
    "id": "osz-2016-3_3",
    "years": [
      2016
    ],
    "source": "exam",
    "topic": "Egyenáramú hálózatok",
    "prompt": "Mi történik, ha egy ellenálláshuzalt kicserélünk egy kétszer akkora átmérőjű (ugyanolyan anyagú) huzalra?",
    "options": [
      "Az ellenállása 2-szeresére nő",
      "Az ellenállása 4-szeresére nő",
      "Az ellenállása felére csökken",
      "Az ellenállása negyedére csökken"
    ],
    "correct": [
      3
    ],
    "multi": false
  },
  {
    "id": "osz-2016-4_4",
    "years": [
      2016
    ],
    "source": "exam",
    "topic": "Egyenáramú hálózatok",
    "prompt": "Mit nevezünk átütési szilárdságnak?",
    "options": [
      "Az a térerősség, melynél a szigetelő viselkedése hirtelen megváltozik",
      "A szigetelőn maximálisan átfolyó áram erőssége",
      "A szigetelő abszolút dielektromos állandója",
      "A szigetelő dipólusainak az erőtér hatására történő rendeződése"
    ],
    "correct": [
      0
    ],
    "multi": false
  },
  {
    "id": "osz-2016-5_4",
    "years": [
      2016
    ],
    "source": "exam",
    "topic": "Váltakozóáramú hálózatok",
    "prompt": "Egy tisztán szinuszosan váltakozó áram esetén (az alábbiak közül) melyik a legnagyobb értékű?",
    "options": [
      "A középérték",
      "Az átlagáram értéke",
      "Az egyutasan egyenirányított középérték",
      "A kétutasan egyenirányított középérték"
    ],
    "correct": [
      3
    ],
    "multi": false
  },
  {
    "id": "osz-2016-6_3",
    "years": [
      2016
    ],
    "source": "exam",
    "topic": "Váltakozóáramú hálózatok",
    "prompt": "Mi a reaktancia?",
    "options": [
      "Olyan impedancia, mely nem jár energiafogyasztással",
      "Olyan impedancia, mely kizárólag fogyasztással jár",
      "Az ellenállás áramkorlátozó hatása",
      "Az induktivitás és a kapacitás áramkorlátozó hatása"
    ],
    "correct": [
      0,
      3
    ],
    "multi": true
  },
  {
    "id": "osz-2016-7_4",
    "years": [
      2016
    ],
    "source": "exam",
    "topic": "Váltakozóáramú hálózatok",
    "prompt": "Egy kétpólusú RLC hálózatban mit nevezünk rezonanciafrekvenciának?",
    "options": [
      "Ahol az áramkörben frekvenciasokszorozás megy végbe",
      "Ahol az impedancia értéke nulla",
      "Ahol az induktív és kapacitív ellenállások együttes hatása nulla",
      "Ahol a reaktancia a legnagyobb"
    ],
    "correct": [
      2
    ],
    "multi": false
  },
  {
    "id": "osz-2016-10_3",
    "years": [
      2016
    ],
    "source": "exam",
    "topic": "Műveleti erősítők",
    "prompt": "Mi jellemzi a műveleti erősítőt?",
    "options": [
      "Nagy erősítési tényező",
      "Nagy zaj",
      "Nagy kimeneti ellenállás",
      "Nagy bemeneti ellenállás"
    ],
    "correct": [
      0,
      3
    ],
    "multi": true
  },
  {
    "id": "osz-2024-12-rc",
    "years": [
      2024
    ],
    "source": "exam",
    "topic": "Váltakozóáramú hálózatok",
    "prompt": "Hogyan számítható ki egy párhuzamos RC kapcsolás eredő impedanciájának abszolút értéke (Z)?",
    "options": [
      "Z = (R · Xc) / √(R² + Xc²)",
      "Z = R + Xc",
      "Z = √(R² + Xc²)",
      "Z = R / Xc"
    ],
    "correct": [
      0
    ],
    "multi": false
  },
  {
    "id": "osz-2023-III/3",
    "years": [
      2023
    ],
    "source": "exam",
    "topic": "Váltakozóáramú hálózatok",
    "prompt": "Egy soros RC kapcsolásban hogyan számítható ki az impedancia fázisszöge (φ)?",
    "options": [
      "φ = arctg(R / Xc)",
      "φ = arctg(-R / Xc)",
      "φ = arctg(Xc / R)",
      "φ = arctg(-Xc / R)"
    ],
    "correct": [
      3
    ],
    "multi": false
  },
  {
    "id": "pred-01",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "Egyenáramú hálózatok",
    "prompt": "Mit mond ki Kirchhoff huroktörvénye (II. törvény)?",
    "options": [
      "Egy csomópontba befolyó áramok összege megegyezik a kifolyó áramok összegével.",
      "Egy zárt hurokban a feszültségek előjeles összege nulla.",
      "A párhuzamos ágak ellenállásainak összege megegyezik a forrás feszültségével.",
      "A teljesítmény mindig a legnagyobb ellenálláson a legnagyobb."
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "Zárt hurokban a forrásfeszültségek és feszültségesések előjeles összege 0 V."
  },
  {
    "id": "pred-02",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "Egyenáramú hálózatok",
    "prompt": "Mikor van kiegyenlített állapotban egy négy ellenállásból (R1, R2, R3, R4) álló Wheatstone-híd?",
    "options": [
      "Ha a szomszédos ellenállások összege egyenlő.",
      "Ha a hídátló ellenállása nulla.",
      "Ha a szemközti ágak ellenállásainak szorzata egyenlő (R1 · R4 = R2 · R3).",
      "Ha mind a négy ellenálláson ugyanakkora feszültség esik."
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "Egyensúlyban a két osztó kimeneti potenciálja azonos, ezért a keresztirányú áram nulla."
  },
  {
    "id": "pred-03",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "Egyenáramú hálózatok",
    "prompt": "Mely állítások igazak a Thévenin- és a Norton-helyettesítőkép egymásba alakítására?",
    "options": [
      "A belső ellenállás (Rb) értéke mindkét modellben megegyezik.",
      "A rövidzárási áram Iz = Uü / Rb képlettel számítható.",
      "A Thévenin-modell párhuzamos ellenállást használ.",
      "A Norton-modell ideális áramgenerátorból és vele párhuzamos belső ellenállásból áll."
    ],
    "correct": [
      0,
      1,
      3
    ],
    "multi": true,
    "explanation": "A két lineáris kétpólus egymásba alakítható: Rb változatlan, és Iz = Uü / Rb."
  },
  {
    "id": "pred-04",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "Egyenáramú hálózatok",
    "prompt": "Egy 1 mA végkitérésű, 99 Ω belső ellenállású alapműszert 100 mA méréshatárra szeretnénk bővíteni. Mekkora söntellenállás kell?",
    "options": [
      "0,99 Ω",
      "1 Ω",
      "10 Ω",
      "99 Ω"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "n = 100 / 1 = 100, ezért Rs = Rb / (n - 1) = 99 / 99 = 1 Ω."
  },
  {
    "id": "pred-05",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "Egyenáramú hálózatok",
    "prompt": "Hogyan változik egy tiszta rézvezető villamos ellenállása, ha a hőmérséklete növekszik?",
    "options": [
      "Nő, mert a réz hőmérsékleti ellenállási tényezője pozitív.",
      "Csökken, mert több szabad elektron képződik.",
      "Változatlan marad 100 °C alatt.",
      "Nullára esik."
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "A fémek fajlagos ellenállása a hőmérséklet emelkedésével nő (PTC jelleg)."
  },
  {
    "id": "pred-06",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "Egyenáramú hálózatok",
    "prompt": "Két azonos ellenállást azonos egyenfeszültségre kötünk először sorosan, majd párhuzamosan. Milyen arányban áll a párhuzamos kapcsolás összteljesítménye a soroséhoz képest?",
    "options": [
      "Kétszerese.",
      "Negyede.",
      "Négyszerese.",
      "Megegyezik vele."
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "Sorosan Re = 2R, párhuzamosan Re = R/2, így P = U² / Re értéke négyszeresére nő."
  },
  {
    "id": "pred-07",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "Egyenáramú hálózatok",
    "prompt": "Mely állítások igazak a valódi feszültséggenerátor teljesítményillesztésére?",
    "options": [
      "Maximális terhelési teljesítménynél Rt = Rb.",
      "A kapcsolás hatásfoka ilyenkor 50%.",
      "A terhelőellenálláson az üresjárási feszültség teljes egésze megjelenik.",
      "A belső ellenálláson ugyanakkora teljesítmény alakul hővé, mint a terhelésen."
    ],
    "correct": [
      0,
      1,
      3
    ],
    "multi": true,
    "explanation": "Rt = Rb esetén a feszültség megfeleződik, és az energia fele a belső ellenálláson disszipálódik."
  },
  {
    "id": "pred-08",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "Váltakozóáramú hálózatok",
    "prompt": "Mekkora a 230 V effektív értékű szinuszos hálózati feszültség csúcsértéke (amplitúdója)?",
    "options": [
      "162,6 V",
      "230 V",
      "325,3 V",
      "460 V"
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "Szinuszos jelnél Umax = √2 · Ueff = 1,4142 · 230 ≈ 325,3 V."
  },
  {
    "id": "pred-09",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "Váltakozóáramú hálózatok",
    "prompt": "Melyik összefüggés adja meg egy LC rezgőkör rezonanciafrekvenciáját (Thomson-képlet)?",
    "options": [
      "f0 = 2π · √(L · C)",
      "f0 = 1 / (2π · √(L · C))",
      "f0 = 1 / (2π · L · C)",
      "f0 = √(L / C) / 2π"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "Rezonancián XL = XC, azaz 2πfL = 1/(2πfC), ebből f0 = 1 / (2π√(LC))."
  },
  {
    "id": "pred-10",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "Váltakozóáramú hálózatok",
    "prompt": "Mely állítások igazak az ideális soros és párhuzamos RLC körök rezonanciafrekvenciáján?",
    "options": [
      "Soros RLC körben az eredő impedancia minimális (Z = R).",
      "Párhuzamos ideális LC körben az eredő impedancia elméletileg végtelen.",
      "Soros RLC körben a főáram nulla.",
      "Rezonancián az induktív és a kapacitív reaktancia nagysága megegyezik."
    ],
    "correct": [
      0,
      1,
      3
    ],
    "multi": true,
    "explanation": "Rezonancián XL = XC: soros körben kioltják egymást, párhuzamos körben áramminimális viselkedés lép fel."
  },
  {
    "id": "pred-11",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "Váltakozóáramú hálózatok",
    "prompt": "Hogyan végezhető fázisjavítás induktív jellegű váltakozóáramú fogyasztónál a cos φ javítására?",
    "options": [
      "Soros ellenállás beiktatásával.",
      "Párhuzamosan kötött kondenzátorral.",
      "Nagyobb keresztmetszetű tekercs bekötésével.",
      "Egyenirányító dióda beiktatásával."
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "A párhuzamos kondenzátor kapacitív meddő árama részben kompenzálja az induktív meddő áramot."
  },
  {
    "id": "pred-12",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "Váltakozóáramú hálózatok",
    "prompt": "Egy soros RC aluláteresztő szűrőben R = 1 kΩ és C = 159 nF. Körülbelül mekkora a -3 dB-es határfrekvencia?",
    "options": [
      "100 Hz",
      "500 Hz",
      "1 kHz",
      "10 kHz"
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "fc = 1 / (2π · 1000 · 159·10^-9) ≈ 1001 Hz ≈ 1 kHz."
  },
  {
    "id": "pred-13",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "Váltakozóáramú hálózatok",
    "prompt": "Egy ideális transzformátor primer menetszáma 1000, szekunder menetszáma 100. Ha U1 = 230 V, mekkora U2?",
    "options": [
      "2,3 V",
      "23 V",
      "230 V",
      "2300 V"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "U2 = U1 · (N2 / N1) = 230 · (100 / 1000) = 23 V."
  },
  {
    "id": "pred-14",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "Váltakozóáramú hálózatok",
    "prompt": "Mely jelenségek kapcsolódnak a szkin-hatáshoz (bőrhatáshoz) nagyfrekvenciás váltakozó áramnál?",
    "options": [
      "Az áramsűrűség a vezető külső felületére koncentrálódik.",
      "A vezető tényleges váltakozóáramú ellenállása nő.",
      "A jel csak egyenáramon tapasztalható.",
      "A frekvencia növekedésével a behatolási mélység csökken."
    ],
    "correct": [
      0,
      1,
      3
    ],
    "multi": true,
    "explanation": "Nagy frekvencián a belső mágneses tér miatt az áram a felületre szorul, csökkentve a hasznos keresztmetszetet."
  },
  {
    "id": "pred-15",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "Elektronikai alapkapcsolások",
    "prompt": "Melyik működési tartományban használják a Zener-diódát feszültségstabilizáló áramkörökben?",
    "options": [
      "Nyitóirányú telítési tartományban.",
      "Záróirányú letörési (Zener-) tartományban.",
      "Szakadási tartományban.",
      "Kizárólag váltakozóáramú áteresztésben."
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "A Zener-dióda záróirányú letörésben közel állandó feszültséget tart a széles áramtartományban."
  },
  {
    "id": "pred-16",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "Elektronikai alapkapcsolások",
    "prompt": "50 Hz-es szinuszos feszültséget négy diódás Graetz-híddal egyenirányítunk. Mekkora a lüktető egyenfeszültség alapfrekvenciája?",
    "options": [
      "25 Hz",
      "50 Hz",
      "100 Hz",
      "200 Hz"
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "Kétutas egyenirányításnál mindkét félperiódus megjelenik a kimeneten, így f = 2 · 50 Hz = 100 Hz."
  },
  {
    "id": "pred-17",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "Elektronikai alapkapcsolások",
    "prompt": "Mely állítások igazak a MOSFET tranzisztorokra a bipoláris tranzisztorhoz (BJT) képest?",
    "options": [
      "Feszültségvezérelt eszközök.",
      "Szigetelt gate elektródájuk miatt nagyon nagy a bemeneti ellenállásuk.",
      "Nyugalmi állapotban jelentős folyamatos gate-áramot igényelnek.",
      "Gyors kapcsolóüzemű tápegységekben gyakran alkalmazzák őket."
    ],
    "correct": [
      0,
      1,
      3
    ],
    "multi": true,
    "explanation": "A SiO2 szigetelés miatt a gate szinte árammentes, a MOSFET feszültségvezérelt."
  },
  {
    "id": "pred-18",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "Elektronikai alapkapcsolások",
    "prompt": "Mi a közös kollektoros (emitterkövető) tranzisztoros alapkapcsolás fő alkalmazási területe?",
    "options": [
      "Nagy feszültségerősítés elérése.",
      "Fázisfordítás 180 fokkal.",
      "Impedanciaillesztés nagy bemeneti és kis kimeneti ellenállással.",
      "Nagyfrekvenciás oszcillátor szűrése."
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "Az emitterkövető feszültségerősítése közel 1, miközben áramerősítése nagy."
  },
  {
    "id": "pred-19",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "Elektronikai alapkapcsolások",
    "prompt": "Mely tulajdonságok jellemzik a Schottky-diódát a hagyományos szilícium PN-diódához képest?",
    "options": [
      "Kisebb nyitóirányú feszültségesés (kb. 0,2 - 0,4 V).",
      "Nagyon rövid kapcsolási (helyreállási) idő.",
      "Fém-félvezető átmenettel készül.",
      "Általában sokkal nagyobb záróirányú letörési feszültség."
    ],
    "correct": [
      0,
      1,
      2
    ],
    "multi": true,
    "explanation": "Többségi töltéshordozós fém-félvezető átmenete gyors, nyitófeszültsége alacsony."
  },
  {
    "id": "pred-20",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "Elektronikai alapkapcsolások",
    "prompt": "Mi az optocsatoló legfőbb funkciója az elektronikai áramkörökben?",
    "options": [
      "A hálózati frekvencia megkétszerezése.",
      "Galvanikus leválasztás két áramkör között fényátvitellel.",
      "Nagyteljesítményű áram generálása külső táp nélkül.",
      "Digitális jelek analóggá alakítása."
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "A LED és fototranzisztor közötti optikai kapcsolat elektromosan elszigeteli a két oldalt."
  },
  {
    "id": "pred-21",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "Elektronikai alapkapcsolások",
    "prompt": "Milyen hatással van a negatív visszacsatolás egy erősítő alapvető paramétereire?",
    "options": [
      "Csökkenti és stabilizálja az erősítést.",
      "Növeli a sávszélességet.",
      "Csökkenti a nemlineáris torzítást.",
      "Instabil oszcillációt idéz elő minden frekvencián."
    ],
    "correct": [
      0,
      1,
      2
    ],
    "multi": true,
    "explanation": "A negatív visszacsatolás az erősítés csökkentésével cserébe lineárisabb, szélesebb sávú működést ad."
  },
  {
    "id": "pred-22",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "Műveleti erősítők",
    "prompt": "Egy ideális nem-invertáló műveleti erősítő bemeneti ellenállása R1 = 10 kΩ, visszacsatoló ellenállása Rf = 90 kΩ. Mekkora a feszültségerősítés?",
    "options": [
      "9",
      "10",
      "-9",
      "100"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "Nem-invertáló kapcsolásnál Au = 1 + Rf / R1 = 1 + 90 / 10 = 10."
  },
  {
    "id": "pred-23",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "Műveleti erősítők",
    "prompt": "Mekkora a feszültségerősítése az ideális műveleti erősítős feszültségkövetőnek?",
    "options": [
      "0",
      "0,5",
      "1",
      "Végtelen"
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "Közvetlen kimenet-bemenet visszacsatolással Uki = Ube, tehát Au = 1."
  },
  {
    "id": "pred-24",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "Műveleti erősítők",
    "prompt": "Mit fejez ki a műveleti erősítők CMRR paramétere?",
    "options": [
      "A maximális kimeneti áramot.",
      "A differenciális és a közös módusú erősítés hányadosát.",
      "A bemeneti ofszetfeszültség hőmérsékletfüggését.",
      "A tápfeszültség maximális értékét."
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "A nagy CMRR biztosítja, hogy a mindkét bemeneten egyformán megjelenő zavarjel erősen csillapodjon."
  },
  {
    "id": "pred-25",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "Műveleti erősítők",
    "prompt": "Mely állítások igazak a műveleti erősítővel épített Schmitt-triggerre?",
    "options": [
      "Pozitív visszacsatolást használ.",
      "Hiszterézissel rendelkezik (külön be- és kikapcsolási küszöbszint).",
      "Zajos jelek tiszta négyszögjellé formálására alkalmas.",
      "Lineáris analóg erősítőként működik."
    ],
    "correct": [
      0,
      1,
      2
    ],
    "multi": true,
    "explanation": "A hiszterézis megakadályozza a kimenet többszöri billegését lassan változó vagy zajos bemenetnél."
  },
  {
    "id": "pred-26",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "Műveleti erősítők",
    "prompt": "Mi a slew rate (kimeneti meredekség) tipikus mértékegysége műveleti erősítő adatlapokon?",
    "options": [
      "dB/dekád",
      "V/μs",
      "Hz/V",
      "mA/Ω"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "A slew rate megmutatja, hogy a kimeneti feszültség 1 mikroszekundum alatt hány voltot képes változni."
  },
  {
    "id": "pred-27",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "Műveleti erősítők",
    "prompt": "Egy műveleti erősítő erősítés-sávszélesség szorzata (GBW) 1 MHz. Mekkora a zárt hurkú felső határfrekvencia Au = 20 erősítésnél?",
    "options": [
      "20 kHz",
      "50 kHz",
      "500 kHz",
      "20 MHz"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "ff = GBW / Au = 1 000 000 Hz / 20 = 50 kHz."
  },
  {
    "id": "pred-28",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "Digitális technika",
    "prompt": "Milyen számtartomány ábrázolható 8 bites kettes komplemens előjeles egész számként?",
    "options": [
      "0 .. +255",
      "-127 .. +127",
      "-128 .. +127",
      "-256 .. +255"
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "8 biten 256 érték van: -2^7-től +(2^7 - 1)-ig, azaz -128 .. +127."
  },
  {
    "id": "pred-29",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "Digitális technika",
    "prompt": "Mely logikai kapuk tekinthetők önmagukban is univerzálisnak (funkcionálisan teljes rendszernek)?",
    "options": [
      "AND",
      "NAND",
      "NOR",
      "XOR"
    ],
    "correct": [
      1,
      2
    ],
    "multi": true,
    "explanation": "Csak NAND vagy csak NOR kapukból bármilyen logikai függvény felépíthető."
  },
  {
    "id": "pred-30",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "Digitális technika",
    "prompt": "Mely állítások igazak a Karnaugh-táblás (V_K táblás) logikai egyszerűsítésre?",
    "options": [
      "Csak 2 hatványának megfelelő (1, 2, 4, 8, ...) darab egyest szabad egy csoportba foglalni.",
      "A tábla szélső sorai és szélső oszlopai szomszédosnak számítanak.",
      "A sorok és oszlopok fejlécét Gray-kódos sorrendben írjuk fel.",
      "Három szomszédos egyest mindig egyetlen csoportba kell vonni."
    ],
    "correct": [
      0,
      1,
      2
    ],
    "multi": true,
    "explanation": "A szomszédos cellák csak 1 változóban térhetnek el; 3-as csoport nem érvényes."
  },
  {
    "id": "pred-31",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "Digitális technika",
    "prompt": "Hogyan működik egy felfutó élre vezérelt D-típusú flip-flop?",
    "options": [
      "Folyamatosan átengedi a bemenetet órajel nélkül.",
      "Az órajel felfutó élénél a D bemenet értékét veszi át a Q kimenetre.",
      "Minden órajelen invertálja az előző állapotát a D értéktől függetlenül.",
      "Két adatbemenete közül a nagyobbat tárolja."
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "A D flip-flop a legfontosabb alapegység szinkron tárolókhoz és regiszterekhez."
  },
  {
    "id": "pred-32",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "Digitális technika",
    "prompt": "Mekkora a modulusa (hány különböző állapota van) egy 4 bites bináris számlálónak?",
    "options": [
      "4",
      "8",
      "15",
      "16"
    ],
    "correct": [
      3
    ],
    "multi": false,
    "explanation": "4 biten 2^4 = 16 állapot jelenik meg (0000-tól 1111-ig)."
  },
  {
    "id": "pred-33",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "Digitális technika",
    "prompt": "Egy analóg hangjel legmagasabb frekvenciakomponense 4 kHz. A Nyquist-Shannon tétel szerint legalább mekkora mintavételi frekvencia szükséges?",
    "options": [
      "2 kHz",
      "4 kHz",
      "8 kHz",
      "16 kHz"
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "Torzítás (aliasing) elkerüléséhez fs >= 2 · fmax = 8 kHz kell."
  },
  {
    "id": "pred-34",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "Digitális technika",
    "prompt": "Mennyivel javul megközelítőleg egy ideális lineáris ADC elméleti jel-kvantálási zaj viszonya (SQNR) minden +1 bit felbontásnövekedésnél?",
    "options": [
      "1,5 dB",
      "3,0 dB",
      "6,02 dB",
      "12,0 dB"
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "Az SQNR ≈ 6,02 · N + 1,76 dB összefüggés szerint bitenként 6,02 dB a nyereség."
  },
  {
    "id": "pred-35",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "Digitális technika",
    "prompt": "Mely feladatokra használható egy shift (léptető) regiszter a digitális elektronikában?",
    "options": [
      "Soros adatfolyam párhuzamosítása (SIPO).",
      "Párhuzamos adat soros továbbítása (PISO).",
      "Analóg jelek frekvenciastabilizálása kvarckristállyal.",
      "Digitális jelek meghatározott órajelciklusú késleltetése."
    ],
    "correct": [
      0,
      1,
      3
    ],
    "multi": true,
    "explanation": "A léptető regiszter soros/párhuzamos konverzióra és időzített adateltolásra szolgál."
  },
  {
    "id": "pred-36",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "Távközlés és átviteltechnika",
    "prompt": "Hány milliwatt teljesítménynek felel meg a +20 dBm jelszint?",
    "options": [
      "2 mW",
      "20 mW",
      "100 mW",
      "1000 mW"
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "P(mW) = 10^(20/10) = 10^2 = 100 mW (0 dBm = 1 mW referencia)."
  },
  {
    "id": "pred-37",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "Távközlés és átviteltechnika",
    "prompt": "Melyik képlet adja meg a Shannon-Hartley elméleti maximális csatornakapacitást?",
    "options": [
      "C = B · log2(1 + S/N)",
      "C = 2 · B · log10(S/N)",
      "C = B / (S/N)",
      "C = √B · (1 + S/N)"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "B a sávszélesség (Hz), S/N a lineáris jel-zaj viszony."
  },
  {
    "id": "pred-38",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "Távközlés és átviteltechnika",
    "prompt": "Mely állítások igazak a 64-QAM digitális modulációra?",
    "options": [
      "Egyszerre módosítja a vivőhullám amplitúdóját és fázisát.",
      "Egy szimbólum 6 bitet hordoz (2^6 = 64 állapot).",
      "Zajérzékenyebb, mint a BPSK vagy a QPSK.",
      "Csak a vivő frekvenciáját változtatja."
    ],
    "correct": [
      0,
      1,
      2
    ],
    "multi": true,
    "explanation": "A több konstellációs pont növeli az átviteli sebességet, de kisebb zajtűrést eredményez."
  },
  {
    "id": "pred-39",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "Távközlés és átviteltechnika",
    "prompt": "Mely tulajdonságok jellemzik az OFDM átviteli eljárást?",
    "options": [
      "Egymásra merőleges (ortogonális) alvivőket alkalmaz, amelyek spektruma részben átfedheti egymást.",
      "A ciklikus prefixum csökkenti a többutas terjedés okozta szimbólumközi interferenciát.",
      "Széles körben használja a Wi-Fi (802.11ax), a DVB-T2 és az 5G NR.",
      "Kizárólag koaxiális kábelen alkalmazható."
    ],
    "correct": [
      0,
      1,
      2
    ],
    "multi": true,
    "explanation": "Az ortogonális alvivők és a védőintervallum hatékony védelmet adnak a szelektív fading ellen."
  },
  {
    "id": "pred-40",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "Távközlés és átviteltechnika",
    "prompt": "Mely állítások igazak az XGS-PON optikai hozzáférési szabványra?",
    "options": [
      "10 Gbps szimmetrikus letöltési és feltöltési sebességet kínál.",
      "Letöltésre 1577 nm, feltöltésre 1270 nm hullámhosszt használ.",
      "Az ODN hálózat passzív optikai osztókra épül.",
      "Csak 1 Gbps aszimmetrikus átvitelre képes."
    ],
    "correct": [
      0,
      1,
      2
    ],
    "multi": true,
    "explanation": "Az XGS-PON hullámhossz-allokációja lehetővé teszi a GPON-nal való együttélést is."
  },
  {
    "id": "pred-41",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "Távközlés és átviteltechnika",
    "prompt": "Mely állítások igazak az OTDR optikai mérőműszerre?",
    "options": [
      "Rayleigh-visszaszórás és Fresnel-reflexiók alapján térképezi fel a szálat.",
      "A mérés egyetlen szálvég felől is elvégezhető.",
      "Két fő holtzónája van: eseményholtzóna és csillapítási holtzóna.",
      "Kizárólag réz érpárak ellenállásának mérésére szolgál."
    ],
    "correct": [
      0,
      1,
      2
    ],
    "multi": true,
    "explanation": "Az OTDR az egyik végpontból kimutatja a kötések, hajlítások és törések távolságát és veszteségét."
  },
  {
    "id": "pred-42",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "Távközlés és átviteltechnika",
    "prompt": "Mely állítások igazak az egymódusú (SMF) és többmódusú (MMF) optikai szálak összehasonlításában?",
    "options": [
      "Egymódusú szálban nincs modális diszperzió.",
      "Az 1310 nm és az 1550 nm hullámhosszak az alacsony csillapítású optikai ablakok közé tartoznak.",
      "Az SMF magátmérője jellemzően 9 μm, az MMF magátmérője 50 μm vagy 62,5 μm.",
      "Az MMF jellemzően hosszabb távokra alkalmas, mint az SMF."
    ],
    "correct": [
      0,
      1,
      2
    ],
    "multi": true,
    "explanation": "Az egymódusú szál kisebb diszperziója miatt több tíz kilométeres átvitelre képes."
  },
  {
    "id": "pred-43",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "Távközlés és átviteltechnika",
    "prompt": "Az 5G NR három alapszolgáltatási kategóriája közül melyik célozza a kiemelkedően alacsony késleltetést és nagy megbízhatóságot?",
    "options": [
      "eMBB",
      "URLLC",
      "mMTC",
      "CSMA/CA"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "URLLC: Ultra-Reliable Low-Latency Communications, pl. ipari automatizáláshoz."
  },
  {
    "id": "pred-44",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "Távközlés és átviteltechnika",
    "prompt": "Mekkora az állóhullámarány (VSWR/SWR) és a reflexiós tényező abszolút értéke (|Γ|) ideálisan illesztett lezárás esetén?",
    "options": [
      "SWR = 0 és |Γ| = 1",
      "SWR = 1 és |Γ| = 0",
      "SWR = ∞ és |Γ| = 0",
      "SWR = 1 és |Γ| = 1"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "Rt = Z0 esetén nincs visszaverődés: |Γ| = 0 és SWR = (1 + 0) / (1 - 0) = 1."
  },
  {
    "id": "pred-45",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "Számítógép-hálózatok",
    "prompt": "Mely állítások igazak az IPv6 protokollra?",
    "options": [
      "A címek 128 bitesek.",
      "A link-local címek tartománya fe80::/10.",
      "Az IPv6 megszüntette a hagyományos broadcast címzést.",
      "Minden alhálózat csak 254 állomást tartalmazhat."
    ],
    "correct": [
      0,
      1,
      2
    ],
    "multi": true,
    "explanation": "IPv6-ban a broadcast szerepét multicast (pl. ff02::1) veszi át; a címhossz 128 bit."
  },
  {
    "id": "pred-46",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "Számítógép-hálózatok",
    "prompt": "Hány kiosztható (használható) állomáscím található egy /26-os IPv4 alhálózatban?",
    "options": [
      "30",
      "62",
      "64",
      "126"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "32 - 26 = 6 host bit, ezért 2^6 - 2 = 62 használható cím (hálózati és broadcast levonva)."
  },
  {
    "id": "pred-47",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "Számítógép-hálózatok",
    "prompt": "Mely állítások igazak az IEEE 802.1Q VLAN címkézésre?",
    "options": [
      "4 bájtos címkét helyez az Ethernet keret fejlécébe.",
      "A VLAN azonosító (VID) 12 bites mező.",
      "Azonos trönklinken több VLAN forgalma különíthető el.",
      "Kizárólag Wi-Fi kapcsolatokon működik."
    ],
    "correct": [
      0,
      1,
      2
    ],
    "multi": true,
    "explanation": "A 802.1Q címke TPID (0x8100), PCP, DEI és 12 bites VID mezőket tartalmaz."
  },
  {
    "id": "pred-48",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "Számítógép-hálózatok",
    "prompt": "Mely két új portszerepet vezetett be az RSTP (IEEE 802.1w) a klasszikus STP-hez képest a gyorsabb átállásért?",
    "options": [
      "Root és Designated",
      "Alternate és Backup",
      "Access és Trunk",
      "Active és Passive"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "Az Alternate a Root port, a Backup a Designated port azonnali tartaléka."
  },
  {
    "id": "pred-49",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "Számítógép-hálózatok",
    "prompt": "Mely állítások igazak az OSPF dinamikus útválasztó protokollra?",
    "options": [
      "Link-state protokoll, amely Dijkstra SPF algoritmusát használja.",
      "Több terület esetén minden nem-gerinc területnek az Area 0-hoz kell kapcsolódnia.",
      "Metrikája (cost) alapértelmezés szerint a link sávszélességéből számolódik.",
      "Maximális ugrásszáma (hop count) 15."
    ],
    "correct": [
      0,
      1,
      2
    ],
    "multi": true,
    "explanation": "A 15 ugrásos korlát a RIP sajátja; az OSPF link-state alapon dolgozik."
  },
  {
    "id": "pred-50",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "Számítógép-hálózatok",
    "prompt": "Mely újítások tartoznak a Wi-Fi 6 / 6E / 7 (IEEE 802.11ax / 802.11be) szabványcsaládhoz?",
    "options": [
      "OFDMA használata több kliens egyidejű kiszolgálásához.",
      "A 6 GHz-es sáv megnyitása a Wi-Fi 6E-től.",
      "Akár 320 MHz-es csatornaszélesség és MLO (Multi-Link Operation) a Wi-Fi 7-ben.",
      "A CSMA/CD közeghozzáférés kötelező visszahozatala."
    ],
    "correct": [
      0,
      1,
      2
    ],
    "multi": true,
    "explanation": "A vezeték nélküli hálózatok továbbra sem CSMA/CD-t használnak; az ax/be fő újdonsága az OFDMA, 6 GHz és MLO."
  },
  {
    "id": "pred-51",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "Számítógép-hálózatok",
    "prompt": "Mekkora maximális forrásoldali (PSE) teljesítményt képes portonként leadni a PoE++ (IEEE 802.3bt Type 4) szabvány?",
    "options": [
      "15,4 W",
      "30 W",
      "60 W",
      "90 W"
    ],
    "correct": [
      3
    ],
    "multi": false,
    "explanation": "802.3af = 15,4 W, 802.3at = 30 W, 802.3bt Type 3 = 60 W, Type 4 = 90 W (mind a 4 érpáron)."
  },
  {
    "id": "pred-52",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "Számítógép-hálózatok",
    "prompt": "Melyik technológia védi a DNS-válaszokat hamisítás ellen kriptográfiai digitális aláírással?",
    "options": [
      "DHCP Snooping",
      "DNSSEC",
      "ARP Inspection",
      "ICMPv6"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "A DNSSEC a rekordok hitelességét és sértetlenségét ellenőrzi, nem a titkosítást (azt a DoH/DoT végzi)."
  },
  {
    "id": "pred-53",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "Számítógép-hálózatok",
    "prompt": "Mi a PAT (Port Address Translation / NAPT) fő feladata IPv4-es hálózatokban?",
    "options": [
      "Minden belső eszköznek külön nyilvános IP-címet ad.",
      "Több belső privát IPv4 címet fordít le egyetlen nyilvános címre portszámok alapján.",
      "A kapcsoló MAC-tábláját törli.",
      "Statikus VLAN-okat hoz létre."
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "A PAT az IPv4-címek kimerülését enyhíti forrásport-leképezéssel."
  },
  {
    "id": "pred-54",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "Számítógép-hálózatok",
    "prompt": "Melyik szállítási rétegbeli protokollra épül a HTTP/3-at kiszolgáló QUIC protokoll?",
    "options": [
      "TCP",
      "UDP",
      "ICMP",
      "ARP"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "A QUIC az UDP-re építve integrálja a TLS 1.3-at és csökkenti a kapcsolódási késleltetést."
  },
  {
    "id": "pred-55",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "IT alapok és biztonság",
    "prompt": "Mely előnyöket biztosítja a WPA3-Personal (SAE) a WPA2-PSK szabványhoz képest?",
    "options": [
      "Védelmet nyújt az offline szótáralapú jelszótámadások ellen.",
      "Előrefelé irányuló titkosságot (forward secrecy) biztosít.",
      "Titkosítatlanul küldi a jelszót a gyorsabb csatlakozásért.",
      "Megerősített egyenértékű hitelesítést (Dragonfly kézfogást) használ."
    ],
    "correct": [
      0,
      1,
      3
    ],
    "multi": true,
    "explanation": "A Simultaneous Authentication of Equals (SAE) eljárás leváltotta a 4 utas PSK kézfogás gyengeségeit."
  },
  {
    "id": "pred-56",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "IT alapok és biztonság",
    "prompt": "Vállalati IEEE 802.1X port-alapú hálózati hozzáférés-vezérlésnél melyik szerverprotokoll kezeli tipikusan a központi hitelesítést?",
    "options": [
      "TFTP",
      "RADIUS",
      "SNMP",
      "Syslog"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "Az authenticator (switch/AP) EAP kéréseket továbbít a központi RADIUS szerver felé."
  },
  {
    "id": "pred-57",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "IT alapok és biztonság",
    "prompt": "Mi a TLS 1.3 kézfogásának legfontosabb változása a TLS 1.2-höz képest?",
    "options": [
      "A titkosítás opcionális lett.",
      "Kevesebb oda-vissza üzenetváltás (1-RTT) és a gyenge, elavult rejtjelek kivezetése.",
      "Visszatérés az SSL 3.0 kompatibilitáshoz.",
      "Statikus RSA kulcscsere kötelezővé tétele."
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "A TLS 1.3 gyorsabb kézfogást és kizárólag előrefelé irányuló titkosságot adó rejtjeleket enged."
  },
  {
    "id": "pred-58",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "IT alapok és biztonság",
    "prompt": "Mit biztosít az SNMPv3 authPriv biztonsági szintje?",
    "options": [
      "Csak közösségi jelszót (community string) titkosítás nélkül.",
      "Csak üzenet-hitelesítést titkosítás nélkül.",
      "Hitelesítést és teljes üzenet-titkosítást is.",
      "A hálózati eszközök firmware-jének automatikus frissítését."
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "authNoPriv = csak hitelesítés; authPriv = hitelesítés (SHA) és titkosítás (AES)."
  },
  {
    "id": "pred-59",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "IT alapok és biztonság",
    "prompt": "Mely állítások igazak a 3-2-1 biztonsági mentési stratégiára és a RAID-re?",
    "options": [
      "Legalább 3 példányban tároljuk az adatokat.",
      "Legalább 2 különböző típusú adathordozón tartjuk a mentéseket.",
      "Legalább 1 példány fizikailag külön helyszínen (off-site) található.",
      "A RAID 1 önmagában kiváltja a biztonsági mentést zsarolóvírus ellen."
    ],
    "correct": [
      0,
      1,
      2
    ],
    "multi": true,
    "explanation": "A RAID a lemezhiba ellen véd, de a véletlen törlést és zsarolóvírust azonnal tükrözi."
  },
  {
    "id": "pred-60",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "IT alapok és biztonság",
    "prompt": "Mely állítások igazak a Zero Trust elvre és a modern WireGuard VPN-re?",
    "options": [
      "Zero Trust: a belső hálózati elhelyezkedés önmagában nem ad bizalmat, minden kérést ellenőrizni kell.",
      "A WireGuard UDP-alapú, kisméretű kódbázisú, modern kriptográfiára épülő VPN.",
      "Zero Trust: egyszeri bejelentkezés után nincs jogosultság-ellenőrzés.",
      "A WireGuard alapértelmezett portja jellemzően UDP 51820."
    ],
    "correct": [
      0,
      1,
      3
    ],
    "multi": true,
    "explanation": "A Zero Trust folyamatos ellenőrzésre és legkisebb jogosultságra épít; a WireGuard UDP 51820-at használ."
  },
  {
    "id": "pred-61",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "Egyenáramú hálózatok",
    "prompt": "Mekkora az eredő ellenállás, ha 100 Ω és 100 Ω van párhuzamosan kötve?",
    "options": [
      "200 Ω",
      "100 Ω",
      "50 Ω",
      "25 Ω"
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "Azonos ellenállások párhuzamosan: R/2 = 50 Ω."
  },
  {
    "id": "pred-62",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "Egyenáramú hálózatok",
    "prompt": "Mekkora a teljesítmény egy 12 V-os forráson, ha 2 A folyik át az ellenálláson?",
    "options": [
      "6 W",
      "14 W",
      "24 W",
      "48 W"
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "P = U·I = 12 V · 2 A = 24 W."
  },
  {
    "id": "pred-63",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "Egyenáramú hálózatok",
    "prompt": "Feszültségosztóban R1 = 1 kΩ, R2 = 3 kΩ, Ube = 12 V. Mekkora a kimeneti feszültség R2-n?",
    "options": [
      "3 V",
      "4 V",
      "9 V",
      "12 V"
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "Uki = Ube·R2/(R1+R2) = 12·3/4 = 9 V."
  },
  {
    "id": "pred-64",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "Egyenáramú hálózatok",
    "prompt": "Mit mond ki Kirchhoff csomóponti törvénye?",
    "options": [
      "A csomópontba befolyó áramok előjeles összege nulla.",
      "A hurokban a feszültségek összege egyenlő az áramok összegével.",
      "A csomóponti feszültség mindig nulla.",
      "Az áram a legkisebb ellenállású ágon folyik."
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "Töltésmegmaradás: befolyó és kifolyó áramok összege egyenlő."
  },
  {
    "id": "pred-65",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "Egyenáramú hálózatok",
    "prompt": "Mekkora a 230 V-ra méretezett, 100 W-os izzó ellenállása?",
    "options": [
      "2,3 Ω",
      "230 Ω",
      "529 Ω",
      "23 000 Ω"
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "R = U²/P = 52900/100 = 529 Ω."
  },
  {
    "id": "pred-66",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "Egyenáramú hálózatok",
    "prompt": "Melyik állítás igaz a soros kapcsolásra?",
    "options": [
      "Minden elemen azonos az áram.",
      "Minden elemen azonos a feszültség.",
      "Az eredő ellenállás kisebb a legkisebb tagnál.",
      "Az áramok összeadódnak."
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "Soros körben egyetlen áramút van, ezért az áram azonos."
  },
  {
    "id": "pred-67",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "Egyenáramú hálózatok",
    "prompt": "Mi a Thevenin-helyettesítő kép?",
    "options": [
      "Feszültségforrás és soros ellenállás",
      "Áramforrás és soros kondenzátor",
      "Két párhuzamos feszültségforrás",
      "Csak egy ideális vezeték"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "Lineáris hálózat két pontra nézve Uth és Rth soros kapcsolásával helyettesíthető."
  },
  {
    "id": "pred-68",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "Egyenáramú hálózatok",
    "prompt": "Mikor ad le maximális teljesítményt a forrás a terhelésre?",
    "options": [
      "Ha Rterh = Rbelső",
      "Ha Rterh = 0",
      "Ha Rterh végtelen",
      "Ha Rterh = 2·Rbelső"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "Teljesítményillesztés: a terhelés egyenlő a forrás belső ellenállásával."
  },
  {
    "id": "pred-69",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "Egyenáramú hálózatok",
    "prompt": "Mekkora az eredő kapacitás, ha két 10 µF-os kondenzátort sorba kötünk?",
    "options": [
      "20 µF",
      "10 µF",
      "5 µF",
      "2,5 µF"
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "Soros kapacitás: C/2 = 5 µF."
  },
  {
    "id": "pred-70",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "Egyenáramú hálózatok",
    "prompt": "Mekkora a töltés Q, ha C = 100 µF és U = 5 V?",
    "options": [
      "20 µC",
      "50 µC",
      "500 µC",
      "5 mC"
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "Q = C·U = 100 µF · 5 V = 500 µC."
  },
  {
    "id": "pred-71",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "Váltakozóáramú hálózatok",
    "prompt": "Mekkora a hálózati 230 V effektív érték csúcsértéke?",
    "options": [
      "230 V",
      "325 V",
      "460 V",
      "163 V"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "Upeak = Ueff·√2 ≈ 325 V."
  },
  {
    "id": "pred-72",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "Váltakozóáramú hálózatok",
    "prompt": "Mekkora az 50 Hz-es jel periódusideje?",
    "options": [
      "2 ms",
      "20 ms",
      "50 ms",
      "200 ms"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "T = 1/f = 1/50 s = 20 ms."
  },
  {
    "id": "pred-73",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "Váltakozóáramú hálózatok",
    "prompt": "Mekkora az induktív reaktancia, ha L = 100 mH és f = 50 Hz?",
    "options": [
      "5 Ω",
      "31,4 Ω",
      "314 Ω",
      "3140 Ω"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "XL = 2πfL = 2π·50·0,1 ≈ 31,4 Ω."
  },
  {
    "id": "pred-74",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "Váltakozóáramú hálózatok",
    "prompt": "Mekkora a kapacitív reaktancia, ha C = 10 µF és f = 50 Hz?",
    "options": [
      "318 Ω",
      "31,8 Ω",
      "3,18 Ω",
      "3180 Ω"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "XC = 1/(2πfC) = 1/(2π·50·10⁻⁵) ≈ 318 Ω."
  },
  {
    "id": "pred-75",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "Váltakozóáramú hálózatok",
    "prompt": "Melyik a soros RLC kör rezonanciafrekvenciája?",
    "options": [
      "1/(2π√(LC))",
      "2π√(LC)",
      "1/(2πLC)",
      "√(L/C)"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "Rezonancián XL = XC, innen f0 = 1/(2π√(LC))."
  },
  {
    "id": "pred-76",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "Váltakozóáramú hálózatok",
    "prompt": "Mi a hatásos teljesítmény mértékegysége?",
    "options": [
      "W",
      "VA",
      "var",
      "Hz"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "Hatásos: W, látszólagos: VA, meddő: var."
  },
  {
    "id": "pred-77",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "Váltakozóáramú hálózatok",
    "prompt": "Mi a teljesítménytényező (cos φ) ohmos terhelésnél?",
    "options": [
      "0",
      "0,5",
      "1",
      "végtelen"
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "Ohmos terhelésnél a fázisszög 0, így cos φ = 1."
  },
  {
    "id": "pred-78",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "Váltakozóáramú hálózatok",
    "prompt": "Mekkora az RC aluláteresztő szűrő határfrekvenciája R = 1 kΩ, C = 159 nF esetén?",
    "options": [
      "100 Hz",
      "1 kHz",
      "10 kHz",
      "159 Hz"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "fh = 1/(2πRC) ≈ 1 kHz."
  },
  {
    "id": "pred-79",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "Váltakozóáramú hálózatok",
    "prompt": "Mekkora az áttétel ideális transzformátornál, ha N1 = 1000 és N2 = 100 menet?",
    "options": [
      "10:1",
      "1:10",
      "100:1",
      "1:1"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "Áttétel = N1/N2 = 10, a feszültség tizedére csökken."
  },
  {
    "id": "pred-80",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "Váltakozóáramú hálózatok",
    "prompt": "Hány fok a fáziskésés egy kondenzátoron az áramhoz képest?",
    "options": [
      "Az áram siet 90°-ot a feszültséghez képest",
      "A feszültség siet 90°-ot",
      "Nincs fáziseltolás",
      "Az áram késik 180°-ot"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "Kondenzátornál az áram 90°-ot siet a feszültséghez képest."
  },
  {
    "id": "pred-81",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "Elektronikai alapkapcsolások",
    "prompt": "Mekkora szilícium dióda nyitófeszültsége közelítőleg?",
    "options": [
      "0,2 V",
      "0,7 V",
      "1,5 V",
      "5 V"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "Si dióda küszöbfeszültsége kb. 0,6-0,7 V."
  },
  {
    "id": "pred-82",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "Elektronikai alapkapcsolások",
    "prompt": "Mire használják a Zener-diódát?",
    "options": [
      "Feszültségstabilizálás",
      "Jelerősítés",
      "Frekvenciaváltás",
      "Hőmérséklet-mérés"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "Záró irányban az átütési feszültségen stabil feszültséget ad."
  },
  {
    "id": "pred-83",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "Elektronikai alapkapcsolások",
    "prompt": "Mi a kétutas (Graetz) egyenirányító előnye az egyutashoz képest?",
    "options": [
      "Kisebb a hullámosság és jobb a kihasználtság",
      "Kevesebb dióda kell",
      "Nem kell transzformátor",
      "Nagyobb a kimeneti feszültség mindig kétszeres"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "Mindkét félperiódust hasznosítja, így kisebb szűrés kell."
  },
  {
    "id": "pred-84",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "Elektronikai alapkapcsolások",
    "prompt": "Mi igaz az npn bipoláris tranzisztor aktív tartományára?",
    "options": [
      "A bázis-emitter dióda nyitott, a bázis-kollektor záró",
      "Mindkét átmenet nyitott",
      "Mindkét átmenet zárt",
      "A bázis-kollektor nyitott, a bázis-emitter záró"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "Aktív tartományban erősít: UBE ≈ 0,7 V, a BC átmenet záróirányú."
  },
  {
    "id": "pred-85",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "Elektronikai alapkapcsolások",
    "prompt": "Mekkora a kollektoráram, ha IB = 20 µA és β = 100?",
    "options": [
      "0,2 mA",
      "2 mA",
      "20 mA",
      "200 mA"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "IC = β·IB = 100·20 µA = 2 mA."
  },
  {
    "id": "pred-86",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "Elektronikai alapkapcsolások",
    "prompt": "Mi a tranzisztor szerepe kapcsolóüzemben?",
    "options": [
      "Telítés és lezárás között vált",
      "Mindig aktív tartományban van",
      "Csak a letörési tartományban működik",
      "Mindig fél nyitva marad"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "Kapcsolóként telítésben (be) vagy zárásban (ki) használjuk."
  },
  {
    "id": "pred-87",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "Elektronikai alapkapcsolások",
    "prompt": "Melyik a közös emitteres alapkapcsolás jellemzője?",
    "options": [
      "Feszültség- és áramerősítés, fázisfordítás",
      "Csak áramerősítés, nincs fázisfordítás",
      "Nincs erősítés",
      "Csak feszültségerősítés fázisfordítás nélkül"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "Közös emitteres: nagy erősítés és 180°-os fázisfordítás."
  },
  {
    "id": "pred-88",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "Elektronikai alapkapcsolások",
    "prompt": "Mire való a LED soros előtét-ellenállása?",
    "options": [
      "Az áram korlátozása",
      "A színe módosítása",
      "A feszültség növelése",
      "A frekvencia beállítása"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "Az ellenállás korlátozza az áramot a megengedett értékre."
  },
  {
    "id": "pred-89",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "Elektronikai alapkapcsolások",
    "prompt": "Milyen a MOSFET vezérlése?",
    "options": [
      "Feszültségvezérelt, a gate gyakorlatilag nem vesz fel áramot",
      "Áramvezérelt, nagy bázisárammal",
      "Hővezérelt",
      "Fényvezérelt"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "MOSFET: a gate-source feszültség vezérli a csatornát."
  },
  {
    "id": "pred-90",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "Elektronikai alapkapcsolások",
    "prompt": "Mi a kondenzátoros simítószűrő feladata egyenirányító után?",
    "options": [
      "A hullámosság csökkentése",
      "A feszültség megfordítása",
      "A frekvencia duplázása",
      "Az áram korlátozása"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "A kondenzátor tölt a csúcsnál és kisüt a völgyben, így simít."
  },
  {
    "id": "pred-91",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "Műveleti erősítők",
    "prompt": "Mekkora a nem invertáló erősítő feszültségerősítése, ha Rf = 9 kΩ és R1 = 1 kΩ?",
    "options": [
      "9",
      "10",
      "-9",
      "-10"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "Au = 1 + Rf/R1 = 10."
  },
  {
    "id": "pred-92",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "Műveleti erősítők",
    "prompt": "Mekkora az invertáló erősítő erősítése, ha Rf = 10 kΩ és R1 = 2 kΩ?",
    "options": [
      "5",
      "-5",
      "6",
      "-6"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "Au = -Rf/R1 = -5."
  },
  {
    "id": "pred-93",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "Műveleti erősítők",
    "prompt": "Mi az ideális műveleti erősítő bemeneti ellenállása?",
    "options": [
      "Végtelen",
      "0 Ω",
      "1 kΩ",
      "Egyenlő a kimenetivel"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "Ideális esetben a bemeneti ellenállás végtelen, a kimeneti nulla."
  },
  {
    "id": "pred-94",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "Műveleti erősítők",
    "prompt": "Mit tesz a komparátor?",
    "options": [
      "Két feszültséget hasonlít össze és kétállapotú kimenetet ad",
      "Lineárisan erősít",
      "Frekvenciát oszt",
      "Egyenirányít"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "Visszacsatolás nélkül a kimenet telítésbe megy a bemenetek viszonya szerint."
  },
  {
    "id": "pred-95",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "Műveleti erősítők",
    "prompt": "Mekkora a feszültségkövető erősítése?",
    "options": [
      "0",
      "1",
      "10",
      "végtelen"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "A kimenet közvetlenül az invertáló bemenetre van kötve, Au = 1."
  },
  {
    "id": "pred-96",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "Műveleti erősítők",
    "prompt": "Melyik áramkör valósít meg összegzést műveleti erősítővel?",
    "options": [
      "Invertáló összegző erősítő",
      "Komparátor",
      "Feszültségkövető",
      "Differenciáló kapcsolás"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "Több bemeneti ellenálláson át az invertáló bemenetre kötött jelek összegződnek."
  },
  {
    "id": "pred-97",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "Műveleti erősítők",
    "prompt": "Mi a virtuális zérus az invertáló erősítőnél?",
    "options": [
      "Az invertáló bemenet potenciálja közel 0 V",
      "A kimenet mindig 0 V",
      "Az ellenállás értéke nulla",
      "A tápfeszültség nulla"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "Negatív visszacsatolásnál a két bemenet potenciálja azonos, itt a nem invertáló földön van."
  },
  {
    "id": "pred-98",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "Digitális technika",
    "prompt": "Mi a 1011 (kettes) decimális értéke?",
    "options": [
      "9",
      "10",
      "11",
      "13"
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "8 + 2 + 1 = 11."
  },
  {
    "id": "pred-99",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "Digitális technika",
    "prompt": "Mi a 0x2F (hexa) decimális értéke?",
    "options": [
      "31",
      "47",
      "63",
      "15"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "2·16 + 15 = 47."
  },
  {
    "id": "pred-100",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "Digitális technika",
    "prompt": "Mi az ÉS (AND) kapu kimenete, ha az egyik bemenet 0?",
    "options": [
      "0",
      "1",
      "Az másik bemenet",
      "Határozatlan"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "AND: csak akkor 1, ha minden bemenet 1."
  },
  {
    "id": "pred-101",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "Digitális technika",
    "prompt": "Mi a NAND kapu igazságtáblázata ismérve?",
    "options": [
      "Csak akkor 0, ha minden bemenet 1",
      "Csak akkor 1, ha minden bemenet 1",
      "Mindig 1",
      "Mindig 0"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "A NAND az AND negáltja."
  },
  {
    "id": "pred-102",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "Digitális technika",
    "prompt": "Melyik kapu univerzális?",
    "options": [
      "NAND",
      "AND",
      "OR",
      "XOR"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "NAND kapukból minden más logikai függvény megvalósítható."
  },
  {
    "id": "pred-103",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "Digitális technika",
    "prompt": "Mit mond ki a De Morgan azonosság?",
    "options": [
      "Nem(A ÉS B) = nemA VAGY nemB",
      "A ÉS B = A VAGY B",
      "Nem(A VAGY B) = A VAGY B",
      "A ÉS nemA = 1"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "De Morgan: a negált ÉS a negáltak VAGY kapcsolata."
  },
  {
    "id": "pred-104",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "Digitális technika",
    "prompt": "Mi a D flip-flop feladata?",
    "options": [
      "A bemenetet órajelre eltárolja",
      "Összead két számot",
      "A frekvenciát növeli",
      "Szűri a zajt"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "Az órajel élén átveszi a D bemenet értékét."
  },
  {
    "id": "pred-105",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "Digitális technika",
    "prompt": "Hány flip-flop kell egy 0-15 számlálóhoz?",
    "options": [
      "3",
      "4",
      "5",
      "8"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "16 állapothoz 4 bit kell."
  },
  {
    "id": "pred-106",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "Digitális technika",
    "prompt": "Mi a multiplexer feladata?",
    "options": [
      "Több bemenet közül választ egyet a kimenetre",
      "Egy bemenetet több kimenetre oszt",
      "Összead két bitet",
      "Tárol egy bitet"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "A címbemenetek választják ki, melyik adatbemenet kerül a kimenetre."
  },
  {
    "id": "pred-107",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "Digitális technika",
    "prompt": "Hány különböző értéket vehet fel egy 8 bites szám?",
    "options": [
      "128",
      "255",
      "256",
      "512"
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "2⁸ = 256."
  },
  {
    "id": "pred-108",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "Távközlés és átviteltechnika",
    "prompt": "Mi a decibel (dB) használatának lényege?",
    "options": [
      "Arányok logaritmikus kifejezése",
      "Frekvencia mérése",
      "Áram mérése",
      "Ellenállás mérése"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "A dB két érték arányát logaritmikus skálán adja meg."
  },
  {
    "id": "pred-109",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "Távközlés és átviteltechnika",
    "prompt": "Mennyi dB a teljesítmény megduplázódása?",
    "options": [
      "3 dB",
      "6 dB",
      "10 dB",
      "20 dB"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "10·log(2) ≈ 3 dB."
  },
  {
    "id": "pred-110",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "Távközlés és átviteltechnika",
    "prompt": "Mennyi dB a feszültség tízszeres növekedése?",
    "options": [
      "10 dB",
      "20 dB",
      "40 dB",
      "100 dB"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "20·log(10) = 20 dB."
  },
  {
    "id": "pred-111",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "Távközlés és átviteltechnika",
    "prompt": "Mi a multimódusú üvegszál jellemzője a monomódushoz képest?",
    "options": [
      "Nagyobb magátmérő, rövidebb távolság",
      "Kisebb magátmérő, nagyobb távolság",
      "Nem használ fényt",
      "Csak rézvezeték"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "Multimódusú szál: 50 vagy 62,5 µm mag, rövid hatótáv."
  },
  {
    "id": "pred-112",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "Távközlés és átviteltechnika",
    "prompt": "Melyik a Nyquist-Shannon mintavételi tétel lényege?",
    "options": [
      "A mintavételi frekvencia legalább a jel legnagyobb frekvenciájának kétszerese legyen",
      "A mintavételi frekvencia fele a jelfrekvenciának",
      "Tetszőleges mintavétel elég",
      "Csak 8 kHz használható"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "Alias-hiba elkerülése: fs ≥ 2·fmax."
  },
  {
    "id": "pred-113",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "Távközlés és átviteltechnika",
    "prompt": "Hány bit/s a hangátvitel PCM jele (8 kHz, 8 bit)?",
    "options": [
      "32 kbit/s",
      "64 kbit/s",
      "128 kbit/s",
      "256 kbit/s"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "8000 · 8 = 64 000 bit/s."
  },
  {
    "id": "pred-114",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "Távközlés és átviteltechnika",
    "prompt": "Mi az amplitúdómoduláció (AM) lényege?",
    "options": [
      "A vivő amplitúdóját a jel változtatja",
      "A vivő frekvenciáját a jel változtatja",
      "A vivő fázisát tolja el a jel",
      "Digitális kódolás"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "AM: az információ a vivő amplitúdójában van."
  },
  {
    "id": "pred-115",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "Távközlés és átviteltechnika",
    "prompt": "Melyik a TDM lényege?",
    "options": [
      "Időosztásos többszörözés",
      "Frekvenciaosztás",
      "Kódosztás",
      "Hullámhosszosztás"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "TDM: a csatornák időrésekben osztoznak a közegen."
  },
  {
    "id": "pred-116",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "Számítógép-hálózatok",
    "prompt": "Hány hoszt címezhető egy /24-es IPv4 hálózatban?",
    "options": [
      "254",
      "256",
      "255",
      "512"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "2⁸ - 2 = 254 (hálózat- és broadcast cím nélkül)."
  },
  {
    "id": "pred-117",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "Számítógép-hálózatok",
    "prompt": "Mi a 255.255.255.192 prefixe?",
    "options": [
      "/24",
      "/25",
      "/26",
      "/27"
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "192 = 11000000, így 24 + 2 = 26 bit."
  },
  {
    "id": "pred-118",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "Számítógép-hálózatok",
    "prompt": "Mi a 192.168.1.0/26 broadcast címe?",
    "options": [
      "192.168.1.31",
      "192.168.1.63",
      "192.168.1.127",
      "192.168.1.255"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "A /26 blokk mérete 64, a broadcast az utolsó cím: .63."
  },
  {
    "id": "pred-119",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "Számítógép-hálózatok",
    "prompt": "Melyik protokoll old fel domain neveket IP-címre?",
    "options": [
      "DNS",
      "DHCP",
      "ARP",
      "ICMP"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "A DNS a névfeloldásért felel."
  },
  {
    "id": "pred-120",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "Számítógép-hálózatok",
    "prompt": "Melyik TCP-port tartozik a HTTPS-hez?",
    "options": [
      "80",
      "443",
      "22",
      "25"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "HTTPS alapértelmezett portja a 443."
  },
  {
    "id": "pred-121",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "Számítógép-hálózatok",
    "prompt": "Mit végez az ARP?",
    "options": [
      "IP-címhez MAC-címet keres",
      "Domain névhez IP-t keres",
      "Címet oszt ki dinamikusan",
      "Útvonalat választ"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "ARP: IPv4-cím és MAC-cím összerendelése a helyi hálózaton."
  },
  {
    "id": "pred-122",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "Számítógép-hálózatok",
    "prompt": "Mi a VLAN lényege?",
    "options": [
      "Fizikai kapcsolón belüli logikai hálózati szegmentálás",
      "Vezeték nélküli titkosítás",
      "IP-cím fordítás",
      "Hibajavító kód"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "A VLAN külön broadcast tartományokat hoz létre ugyanazon a switchen."
  },
  {
    "id": "pred-123",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "Számítógép-hálózatok",
    "prompt": "Melyik STP feladata?",
    "options": [
      "Hurokmentes topológia kialakítása kapcsolt hálózatban",
      "Címfordítás",
      "Névfeloldás",
      "Forgalom titkosítása"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "A Spanning Tree Protocol a redundáns linkeket blokkolja a hurkok ellen."
  },
  {
    "id": "pred-124",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "Számítógép-hálózatok",
    "prompt": "Melyik az OSI modell harmadik rétege?",
    "options": [
      "Adatkapcsolati",
      "Hálózati",
      "Szállítási",
      "Viszony"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "3. réteg: hálózati (IP, útválasztás)."
  },
  {
    "id": "pred-125",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "Számítógép-hálózatok",
    "prompt": "Mi a NAT célja?",
    "options": [
      "Privát címek lefordítása nyilvános címre",
      "Hibás csomagok javítása",
      "Vezeték nélküli titkosítás",
      "Névfeloldás"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "A NAT lehetővé teszi, hogy privát címek osztozzanak nyilvános címen."
  },
  {
    "id": "pred-126",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "Számítógép-hálózatok",
    "prompt": "Melyik protokollok tartoznak a szállítási rétegbe?",
    "options": [
      "TCP",
      "UDP",
      "IP",
      "ICMP"
    ],
    "correct": [
      0,
      1
    ],
    "multi": true,
    "explanation": "TCP és UDP a szállítási réteg protokolljai; IP és ICMP hálózati."
  },
  {
    "id": "pred-127",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "Számítógép-hálózatok",
    "prompt": "Melyik dinamikus útválasztó protokoll használ költségként sávszélességet alapértelmezetten?",
    "options": [
      "OSPF",
      "RIP",
      "BGP",
      "STP"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "OSPF költsége a sávszélességből számolódik; a RIP ugrásszámot használ."
  },
  {
    "id": "pred-128",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "IT alapok és biztonság",
    "prompt": "Melyik az erős jelszó ismérve?",
    "options": [
      "Hosszú, vegyes karakterű, egyedi",
      "Név és születési év",
      "Mindenhol ugyanaz",
      "Csak számok"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "Hossz, egyediség és nem találgatható tartalom számít."
  },
  {
    "id": "pred-129",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "IT alapok és biztonság",
    "prompt": "Mi a kétfaktoros hitelesítés?",
    "options": [
      "Két különböző típusú bizonyíték a személyazonosságról",
      "Kétszer beírt jelszó",
      "Két jelszó ugyanabból a típusból",
      "Titkosítás kétszer"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "Például tudás (jelszó) és birtoklás (telefon)."
  },
  {
    "id": "pred-130",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "IT alapok és biztonság",
    "prompt": "Melyik RAID szint tükrözés?",
    "options": [
      "RAID 0",
      "RAID 1",
      "RAID 5",
      "RAID 6"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "RAID 1: két lemezen azonos adat."
  },
  {
    "id": "pred-131",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "IT alapok és biztonság",
    "prompt": "Melyik a phishing?",
    "options": [
      "Megtévesztő üzenet adatszerzés céljából",
      "Hálózati terheléses támadás",
      "Fizikai lopás",
      "Merevlemez-hiba"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "Adathalászat: hamis levéllel vagy oldallal csalnak ki adatot."
  },
  {
    "id": "pred-132",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "IT alapok és biztonság",
    "prompt": "Mit tesz a tűzfal?",
    "options": [
      "Szabályok alapján szűri a hálózati forgalmat",
      "Mentést készít",
      "Gyorsítja a lemezt",
      "Jelszavakat generál"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "A tűzfal engedélyezi vagy tiltja a forgalmat a szabályok szerint."
  },
  {
    "id": "pred-133",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "IT alapok és biztonság",
    "prompt": "Mit jelent a 3-2-1 mentési szabály?",
    "options": [
      "3 másolat, 2 különböző adathordozó, 1 külső helyen",
      "3 jelszó, 2 felhasználó, 1 admin",
      "3 szerver, 2 hálózat, 1 tűzfal",
      "3 óra, 2 nap, 1 hét"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "Több másolat, több médium és egy telephelyen kívüli példány."
  },
  {
    "id": "pred-134",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "Programozás és adatbázis-kezelés",
    "prompt": "Melyik SQL utasítás kér le adatot?",
    "options": [
      "SELECT",
      "INSERT",
      "UPDATE",
      "DELETE"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "A SELECT lekérdezi a táblák adatait."
  },
  {
    "id": "pred-135",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "Programozás és adatbázis-kezelés",
    "prompt": "Mire jó az SQL JOIN?",
    "options": [
      "Táblák összekapcsolására",
      "Tábla törlésére",
      "Jelszó titkosítására",
      "Index törlésére"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "A JOIN kapcsolódó sorokat kombinál két vagy több táblából."
  },
  {
    "id": "pred-136",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "Programozás és adatbázis-kezelés",
    "prompt": "Mi az elsődleges kulcs?",
    "options": [
      "Sorokat egyedileg azonosító mező",
      "Titkosított oszlop",
      "Idegen tábla neve",
      "Rendezett lista"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "Egyedi és nem NULL érték azonosítja a sort."
  },
  {
    "id": "pred-137",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "Programozás és adatbázis-kezelés",
    "prompt": "Mi a ciklus feladata programozásban?",
    "options": [
      "Utasítások ismétlése feltétel szerint",
      "Változó törlése",
      "Fájl titkosítása",
      "Hálózat konfigurálása"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "A ciklus ismétel egy utasításblokkot, amíg a feltétel teljesül."
  }
];
  if (typeof module !== "undefined" && module.exports) {
    module.exports = { SZAKMASZTAR_QUESTIONS };
  }
  if (root) {
    root.SZAKMASZTAR_QUESTIONS = SZAKMASZTAR_QUESTIONS;
  }
})(typeof window !== "undefined" ? window : globalThis);
