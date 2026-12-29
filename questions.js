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
    "multi": false,
    "explanation": "A feszültségosztó képlet alapján U₂ = U · R₂ / (R₁ + R₂) = 12 V · 1 kΩ / (3 kΩ + 1 kΩ) = 3 V. A maradék 9 V a nagyobb (3 kΩ-os) ellenálláson esik."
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
    "multi": true,
    "explanation": "Maximális teljesítményátadás (teljesítményillesztés) akkor valósul meg, ha Rt = Rb. Ilyenkor a feszültség fele a belső ellenálláson esik, ezért a hatásfok nem 100%, hanem pontosan 50%."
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
    "multi": false,
    "explanation": "Kirchhoff I. (csomóponti) törvénye szerint a befolyó és kifolyó áramok összege megegyezik: 5 A + 3 A = 2 A + I₂, amiből a másik ágon kifolyó áram I₂ = 8 A - 2 A = 6 A."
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
    "multi": true,
    "explanation": "A Thevenin-modell soros ellenállású feszültséggenerátor, és helyettesítő ellenállása megegyezik a Norton-modellével (RTh = RN). A Norton-modellben azonban az ellenállás párhuzamos, a két alak pedig UTh = IN·R alapján átváltható."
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
    "multi": false,
    "explanation": "A disszipált teljesítmény P = U² / R = 10² / 5 = 20 W, így 10 másodperc alatt W = P·t = 20 W · 10 s = 200 Ws (200 J) energia szabadul fel."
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
    "multi": true,
    "explanation": "Lineáris körökben a részhatások előjelesen összegezhetők: egyszerre egy független forrást hagyunk aktívan, a többi feszültségforrást rövidre zárjuk (U = 0), az áramforrásokat szakadással (I = 0) helyettesítjük. Vegyes és vezérelt források esetén is működik."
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
    "multi": false,
    "explanation": "A sorosan kötött ohmos ellenállás és ideális tekercs 90°-os fáziskülönbsége miatt a vektoros összeg Z = √(R² + XL²) = √(30² + 40²) = 50 Ω. A 70 Ω a hibás számtani összeadás lenne."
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
    "multi": true,
    "explanation": "A hatásos teljesítmény (W) tényleges munkát végez, a meddő (var) pedig az L és C elemek energiatárolásához kötődik. A látszólagos teljesítmény vektoriális összeg (S = √(P² + Q²)), a fázisjavítás pedig csökkenti a meddő teljesítményt."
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
    "multi": false,
    "explanation": "Soros RLC körben rezonancián XL és XC kioltja egymást (X = 0), így az impedancia kizárólag az ohmos ellenállásból áll: Z = R = 50 Ω."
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
    "multi": true,
    "explanation": "A rezonanciafrekvencia felett XL = 2πfL nő, míg XC = 1/(2πfC) csökken, így XL > XC és a soros kör induktív jellegű lesz. Induktív áramkörben az áram késik a feszültséghez képest."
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
    "multi": false,
    "explanation": "A teljesítményháromszögből P = √(S² − Q²) = √(100² − 60²) = 80 W, így a teljesítménytényező cos φ = P/S = 80/100 = 0,8. A 0,6-os érték a sin φ lenne."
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
    "multi": true,
    "explanation": "A dielektrikum szivárgását párhuzamos ellenállás modellezi, a veszteségeket pedig a tgδ veszteségi tényező jellemzi (egyenáramon a kondenzátor szakadás, nem rövidzár). A kulcs ezt a modellt fogadja el, bár nagy frekvencián a soros ESR modell is használatos."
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
    "multi": false,
    "explanation": "A „zárt” kapcsoló áramkörileg bekapcsolt, vezető állapotot jelent (nem tévesztendő össze a „lezárt” tranzisztorral!). Ekkor a tranzisztor telítéses (szaturációs) tartományban van, ahol UCE minimális (kb. 0,1-0,3 V) és IC maximális."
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
    "multi": true,
    "explanation": "Negatív visszacsatoláskor a kimeneti jel ellenfázisú részét visszavezetjük a bemenetre, ami csökkenti az erősítést, cserébe stabilizálja a munkapontot, növeli a sávszélességet és csökkenti a nemlineáris torzítást."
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
    "multi": false,
    "explanation": "Földelt (közös) bázisú kapcsolásban az emitteráram a bemenet és a kollektoráram a kimenet, így Ai = α = IC/IE < 1. Jellemzői továbbá a nagy (fázisban maradó) feszültségerősítés, a kicsi bemeneti és a nagy kimeneti ellenállás."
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
    "multi": false,
    "explanation": "A kondenzátor impedanciája XC = 1 / (2πfC), így egyenáramra (f = 0 Hz) szakadásként viselkedve elválasztja a fokozatok DC munkapontjait, míg a váltakozó áramú hasznos jelet kis veszteséggel átengedi."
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
    "multi": true,
    "explanation": "A Barkhausen-kritérium szerint önrezgéshez pozitív visszacsatolás kell: a hurok teljes fázistolása φ = k·2π (k·360°), a hurokerősítés abszolút értéke pedig |A·β| = 1 az állandósult rezgéshez (beinduláshoz gyakorlatban |A·β| ≥ 1)."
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
    "multi": true,
    "explanation": "A nagyfrekvenciás kapcsolóüzem miatt kisebb transzformátor és kevesebb hűtőborda kell (jobb hatásfok, kisebb méret és tömeg). Hátrányuk épp a meredek kapcsolási élekből eredő nagyobb EMI-zavar és nagyobb kimeneti hullámosság."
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
    "multi": false,
    "explanation": "Nem-invertáló műveleti erősítőnél a feszültségerősítés Au = 1 + Rf / R₁ = 1 + 40 kΩ / 10 kΩ = 5. A 4 és −4 értékekből hiányzik az 1-es tag, a negatív előjel pedig csak invertáló kapcsolásra jellemző."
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
    "multi": true,
    "explanation": "Nagy frekvencián a véges GBP csökkenti az elérhető sávszélességet, a véges Slew Rate (maximális feszültségváltozási sebesség) pedig nagy amplitúdójú jeleknél torzítást okoz. Az ofszetfeszültség egyenáramú hiba, a végtelen CMRR pedig ideális jellemző."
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
    "multi": true,
    "explanation": "A Schmitt-trigger pozitív visszacsatolással hiszterézist (két eltérő billenési küszöböt) hoz létre, ezért javítja a zajtűrést és megakadályozza a kimenet oszcillálását a küszöb környékén. Emiatt a fel- és lefutó jelekre nem azonos szintnél vált át."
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
    "multi": false,
    "explanation": "Az invertáló összeadó kimeneti feszültsége Uki = −Rf · (U₁/R₁ + U₂/R₂). Behelyettesítve: Uki = −10 kΩ · (1 V/10 kΩ + 1,5 V/10 kΩ) = −(1 + 1,5) V = −2,5 V; az invertáló bemenet miatt a kimenet negatív."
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
    "multi": false,
    "explanation": "A nagy nyílt hurkú erősítés és a negatív visszacsatolás közel 0 V-ra szabályozza a két bemenet közti feszültségkülönbséget. Mivel a nem-invertáló bemenet földelve van, az invertáló bemenet is közel 0 V-on marad, fizikai földelés nélkül."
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
    "multi": false,
    "explanation": "Állandó erősítés-sávszélesség szorzat mellett BW = GBP / Au. Behelyettesítve: BW = 1 000 000 Hz / 100 = 10 000 Hz, azaz 10 kHz sávszélesség marad 100-szoros erősítésnél."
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
    "multi": false,
    "explanation": "Hexadecimális számrendszerben A = 10₁₀, a helyiértékek pedig 16 hatványai. Így 2A₁₆ = 2·16¹ + 10·16⁰ = 32 + 10 = 42₁₀."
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
    "multi": false,
    "explanation": "A Gray-kód nem súlyozott, hanem egységnyi Hamming-távolságú kód: bármely két szomszédos értéke csak egyetlen bitben tér el. Pozícióérzékelőkben (enkóderekben) ezzel csökkenthető a hibás köztes állapotok beolvasásának esélye."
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
    "multi": true,
    "explanation": "A NAND és a NOR kapu egyaránt funkcionálisan teljes (univerzális): önmagukból előállítható a NOT, az AND és az OR művelet is. Az AND, XOR és NOT kapu önmagában nem teljes bázis."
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
    "multi": false,
    "explanation": "Egy bit 2 állapotot vehet fel, ezért n bittel 2ⁿ különböző állapot ábrázolható. Öt bit esetén ez 2⁵ = 32 megkülönböztethető kombinációt (például 0-tól 31-ig) jelent."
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
    "multi": true,
    "explanation": "Az aszinkron hálózatokban nincs közös órajel, a bemenetváltozás azonnal elindítja az állapotváltást, így akár gyorsabbak is lehetnek. A kapukésleltetések miatti versenyhelyzetek és hazárdok viszont megnehezítik a tervezésüket és rontják a megbízhatóságot."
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
    "multi": false,
    "explanation": "Egy n bites bináris számláló MSB kimenete 2ⁿ-nel osztja le az órajel frekvenciáját. Négy bit esetén f_MSB = f_clk / 2⁴ = 8 MHz / 16 = 0,5 MHz."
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
    "multi": true,
    "explanation": "A De Morgan-azonosságok a teljes bal oldal negálására vonatkoznak: ¬(A·B) = Ā + B̄ és ¬(A + B) = Ā·B̄. A többi kifejezés a disztributivitás és az egységelem-tulajdonság."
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
    "multi": true,
    "explanation": "A Karnaugh-tábla cellái Gray-kód szerint szomszédosak, így összevonáskor változók esnek ki. A 2ᵏ méretű csoportok adják a legegyszerűbb alakot, és a módszer akár 4–6 változóig is jól használható."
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
    "multi": true,
    "explanation": "A JK flip-flop megszünteti az SR tároló tiltott (1,1) állapotát: J = 1, K = 1 esetén minden aktív órajelélre billen (Q → Q̄). Ezzel szemben J = 0, K = 0 esetén változatlanul tárolja a korábbi értékét."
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
    "multi": true,
    "explanation": "A TTL bipoláris, a CMOS komplementer MOS tranzisztorokra épül, utóbbi nyugalomban elhanyagolható áramot vesz fel (sokkal kisebb statikus teljesítmény). Emellett a CMOS zajtűrése nagyobb, míg a hagyományos TTL jellemzően gyorsabb."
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
    "multi": true,
    "explanation": "A fél-összeadó csak két bitet (A, B), a teljes-összeadó az átvitelbemenettel (carry-in) együtt hármat ad össze, ezért fűzhető több bitessé. Mindkettőnek két kimenete (összeg, átvitel) van, és teljes-összeadóhoz két fél-összeadó mellett VAGY kapu kell, nem ÉS."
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
    "multi": true,
    "explanation": "A tri-state kapu a 0 és 1 mellett nagy impedanciájú (Hi-Z) állapottal bír, így több kimenet rövidzárlat nélkül köthető közös digitális buszra. A lebegő állapotot az engedélyező (OE) bemenet kapcsolja be, nem a táp elvétele."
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
    "multi": false,
    "explanation": "A 16-QAM moduláció szimbólumonként log₂(16) = 4 bitet továbbít. A bitsebesség: R = 2000 baud · 4 bit/szimbólum = 8000 bit/s = 8 kbps."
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
    "multi": true,
    "explanation": "A Nyquist-Shannon tétel szerint fₛ ≥ 2·fₘₐₓ kell; ennél lassabb mintavételezésnél a magasabb frekvenciájú összetevők hamis alacsony frekvenciákként jelentkeznek (aliasing). Ez megfelelő sávhatároló (anti-aliasing) aluláteresztő szűrővel előzhető meg."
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
    "multi": false,
    "explanation": "A szakasz csillapítása a = 10·lg(Pbe/Pki) = 10·lg(10 mW / 5 mW) = 10·lg(2) ≈ 3,01 dB, kerekítve 3 dB. A csillapítás definíció szerint pozitív érték; a -3 dB a teljesítmény feleződését mint erősítést (szintváltozást) jelölné."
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
    "multi": true,
    "explanation": "A HDB3 az AMI kiterjesztése: a 0000 szekvenciákat B00V vagy 000V mintával (bipoláris szabálysértéssel) helyettesíti, biztosítva az órajel-visszaállítást és a nulla DC-komponenst. A le/felfutó élkódolás és a dupla sávszélesség a Manchesterre igaz."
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
    "multi": false,
    "explanation": "A várható hibás bitek száma a bithibaarány és az átvitt bitszám szorzata: 10⁻⁶ · 10⁹ bit = 10³ = 1000 hibás bit."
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
    "multi": true,
    "explanation": "A TDM rövid időszeletekre bontja az átvitelt, így mindegyik csatorna a teljes sávszélességet használja a saját idejében (főleg digitális rendszerekben). Az FDM külön frekvenciasávokat ad, amelyeket a csatornák folyamatosan használnak."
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
    "multi": true,
    "explanation": "A kromatikus diszperzió az anyagi diszperzióból (a törésmutató hullámhossz-függése) és a hullámvezető-diszperzióból (a szálgeometriából eredő sebességeltérés) tevődik össze. A módusdiszperzió és a PMD külön diszperziótípusok."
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
    "multi": true,
    "explanation": "A C = B·log₂(1 + S/N) képlet szerint rögzített S/N mellett C arányos B-vel, és nő az S/N javításával. Végtelen sávszélességnél azonban a zajteljesítmény (N = N₀·B) is nő, ezért a kapacitás véges határértékhez (≈ 1,44·S/N₀) tart."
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
    "multi": true,
    "explanation": "Az ISI során a korlátozott sávszélesség miatt egy szimbólum időben belefolyik a következőbe, megnehezítve a detektálást. Emellett a közegből érkező késleltetett jelvisszaverődések is okoznak ISI-t; az áthallás és a nemlinearitás más hiba."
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
    "multi": true,
    "explanation": "A négypólus egy bemeneti és egy kimeneti kapupárból áll (4 csatlakozó), jellemzői pedig a bemeneti/kimeneti impedancia és a frekvenciafüggő átviteli függvények (pl. erősítés, csillapítás). Aktív elem (erősítő) is lehet, és AC-vel mérik."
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
    "multi": true,
    "explanation": "Szimmetrikus tápvonalnál a két ér a földhöz képest ellentétes, azonos nagyságú potenciálon van, így jobban elnyomja a közös módusú zavarokat. A koaxiális kábel aszimmetrikus, mivel külső árnyékolása földpotenciálon áll."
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
    "multi": false,
    "explanation": "A csatornakódolási redundancia ellenőrző bitek (pl. paritás, CRC, FEC) hozzáadásával teszi lehetővé a hibák észlelését és/vagy javítását. A tömörítés éppen a redundancia csökkentésére szolgál."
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
    "multi": false,
    "explanation": "Egy E1 keret 32 · 8 = 256 bit hosszú, ezért 8000 keret/s sebességgel R = 256 · 8000 = 2 048 000 bit/s = 2,048 Mbit/s. Az 1,920 Mbit/s csak a 30 hasznos csatorna rátája, az 1,544 Mbit/s pedig a T1 szabvány."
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
    "multi": true,
    "explanation": "Az OFDM sok keskeny, ortogonális segédvivőre osztja a sávot (nagy spektrális hatékonysággal), a hosszú szimbólumidő és a ciklikus prefixum révén pedig jól tűri a többutas terjedést és az ISI-t. Megvalósításához azonban FFT/IFFT szükséges."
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
    "multi": false,
    "explanation": "A teljes csillapítás a szál és a két csatlakozó veszteségének összege: a = 100 km · 0,2 dB/km + 2 · 0,5 dB = 20 dB + 1 dB = 21 dB."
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
    "multi": true,
    "explanation": "Az OSPF link-state alapú belső átjáró protokoll (IGP), amely sávszélességalapú költséggel irányít egy AS-en belül. A BGP útvonalvektor-alapú (path-vector) külső átjáró protokoll (EGP), amely autonóm rendszerek között működik."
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
    "multi": false,
    "explanation": "Minden VLAN külön szórási tartomány, így 5 VLAN esetén 5 szórási tartomány keletkezik. Egy switch minden portja külön ütközési tartomány, ezért az 5 · 24 = 120 foglalt port összesen 120 ütközési tartományt alkot."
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
    "multi": true,
    "explanation": "A VTP szerver-kliens módban automatikusan szinkronizálja a VLAN-információkat a switchek között, de egy téves, magasabb revíziószámú üzenet felülírhatja a hálózatot. Transzparens módban a switch csak továbbítja a hirdetést, a saját adatbázisát nem módosítja."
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
    "multi": true,
    "explanation": "Az SDH keret mutatója (pointer) kijelöli a hasznos teher (virtuális konténer) kezdőpozícióját a kereten belül. Ezzel rugalmasan illeszthetők be a pleziokron, enyhe órajel-eltérésű jelek újramultiplexelés nélkül."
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
    "multi": true,
    "explanation": "A DWDM a CWDM 20 nm-es kiosztásához képest jóval sűrűbb (tipikusan 0,4–0,8 nm) csatornakiosztást használ, így nagyobb kapacitást nyújt egy szálon. Hőmérséklet-stabilizált lézereket igényel, és főleg nagy távolságokra alkalmazzák."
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
    "multi": true,
    "explanation": "Az EDFA 980 vagy 1480 nm-es pumpalézerrel gerjesztett erbium-adalékolt szálban, O/E/O átalakítás nélkül erősíti közvetlenül a fényjelet. Erősítése az 1550 nm körüli C- (és L-) hullámhossztartományban a leghatékonyabb."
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
    "multi": true,
    "explanation": "A HFC hálózat aszimmetrikus: a downstream a fejállomástól az előfizető felé tartó nagyobb sávszélességű, magasabb frekvenciájú irány. Az upstream az ellenkező irányú, szűkebb sávú és a visszirányú összegződő zaj miatt zajosabb ág."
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
    "multi": true,
    "explanation": "Az OLT (Optical Line Terminal) a szolgáltató központjában levő aktív berendezés, amely vezérli és menedzseli a PON-t. Upstream irányban az OLT osztja ki a TDMA időszeleteket az ONT/ONU egységek között az ütközések elkerülésére."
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
    "multi": false,
    "explanation": "A handover (hívásátadás) során az aktív kapcsolat megszakítás nélkül átkerül az egyik cella bázisállomásáról a másikra. A roaming idegen szolgáltató hálózatában való működést jelenti."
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
    "multi": false,
    "explanation": "A műszer belső ellenállása Rb = Ub / Ib = 0,1 V / 100 µA = 1000 Ω, a söntáram pedig Is = 1 A - 0,0001 A = 0,9999 A. Így Rs = Ub / Is = 0,1 / 0,9999 ≈ 0,10001 Ω ≈ 100 mΩ (tehát nem 99 mΩ)."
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
    "multi": false,
    "explanation": "A vezetékpár teljes ellenállása (oda-vissza) Rvez = 2·1 Ω = 2 Ω, az eredő ellenállás 8 + 2 = 10 Ω. Soros körben a hatásfok η = Rf / (Rf + Rvez) = 8 / 10 = 0,8 = 80% (egyetlen vezetékkel számolva tévesen ~90% adódna)."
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
    "multi": false,
    "explanation": "Rövidzárban Uü = Irz·Rb = 10·Rb, terhelve pedig Uü = I·(Rt + Rb) = 2·(20 + Rb). Egyenlőségből 10·Rb = 40 + 2·Rb, így Rb = 5 Ω, amiből Uü = 10 A · 5 Ω = 50 V."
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
    "multi": false,
    "explanation": "Soros kapcsolásban a nagyobb (800 Ω-os) ellenállás melegszik jobban (P = I²·R), így ez éri el előbb a 2 W-ot: Imax = √(2 / 800) = 0,05 A. A teljes ellenálláson (1000 Ω) így Umax = 0,05 A · 1000 Ω = 50 V."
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
    "multi": false,
    "explanation": "A terhelés felől nézve (a feszültségforrást rövidzárral helyettesítve) a Thevenin-féle belső ellenállás Rb = 150 Ω || 75 Ω = (150·75) / (150+75) = 50 Ω. Teljesítményillesztéshez Rt = Rb = 50 Ω kell."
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
    "multi": false,
    "explanation": "Soros körben az eredő reaktancia X = XL + XC = 50 − 80 = −30 Ω; a negatív előjel kapacitív jelleget jelent. Az impedancia nagysága Z = √(R² + X²) = √(40² + (−30)²) = 50 Ω."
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
    "multi": false,
    "explanation": "Valóságos tekercs jósági tényezője a reaktancia és a soros veszteségi ellenállás mértékegység nélküli hányadosa: Q = XL / Rs = 200 Ω / 5 Ω = 40."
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
    "multi": false,
    "explanation": "Soros és párhuzamos veszteségi modell átszámításánál Rp = Rs·(1 + Q²). Behelyettesítve: Rp = 10 · (1 + 100²) = 100 010 Ω ≈ 100 kΩ (nagy Q esetén Rp ≈ Q²·Rs)."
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
    "multi": false,
    "explanation": "Rezonancián a párhuzamos rezgőkörben XL = XC = 1/(2πf₀C). Behelyettesítve: 1 / (2π · 4,5·10⁶ · 100·10⁻¹²) ≈ 353,7 Ω ≈ 354 Ω; az induktív reaktancia előjele pozitív."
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
    "multi": false,
    "explanation": "50 Hz-en XL = 2π·50·3 ≈ 942,5 Ω és XC = 1/(2π·50·15·10⁻⁶) ≈ 212,2 Ω, így Z = √(30² + (942,5 − 212,2)²) ≈ 730,9 Ω. Innen a kapcsolás feszültsége U = I·Z = 0,8 · 730,9 ≈ 584,7 V ≈ 585 V."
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
    "multi": false,
    "explanation": "A motor meddő teljesítménye Q₁ = P·tg(arccos 0,8) = 440·0,75 = 330 var, a 8 µF-os kondenzátoré QC = U²·2πfC = 220²·2π·50·8·10⁻⁶ ≈ 121,6 var. A maradék Q₂ ≈ 208,4 var, így cos φ₂ = 440 / √(440² + 208,4²) ≈ 0,904 ≈ 0,9."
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
    "multi": false,
    "explanation": "Párhuzamos RLC körben rezonancián az impedancia maximális (Z = R, veszteségmentes esetben ideális szakadás), nem rövidzár. A minimális impedancia és ideális rövidzár a soros RLC rezonanciájára jellemző."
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
    "multi": false,
    "explanation": "Adott P = U·I·cos φ átvitt teljesítménynél a feszültség feltranszformálása csökkenti a vezetékben folyó áramot (I). Mivel a vezeték Joule-vesztesége Pv = I²·Rv, az áram csökkenése négyzetesen mérsékli a szállítási veszteséget."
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
    "multi": true,
    "explanation": "A közös kollektoros kapcsolás másik neve emitterkövető, mert a kimenet az emitteren van, így feszültségerősítése kissé 1 alatti (20·lg(Au) < 0 dB). Aktív tartományban működik; a végtelen nyílt hurkú erősítés a műveleti erősítő sajátja."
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
    "multi": false,
    "explanation": "Közös bázisú kapcsolásban a földelt bázis miatt nem lép fel jelentős Miller-effektus (a bemenet és kimenet között nincs visszaható parazita kapacitás), ezért igen magas a felső határfrekvencia és nagy a sávszélesség."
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
    "multi": false,
    "explanation": "Az állítás hamis: a negatív visszacsatolás csökkenti és stabilizálja az erősítést (A / (1 + A·β)). A komparátor visszacsatolás nélkül vagy hiszterézishez pozitív visszacsatolással (Schmitt-trigger) működik."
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
    "multi": true,
    "explanation": "A Graetz-híd négy diódás, egyfázisú kétutas kétütemű (1F2U2Ü) egyenirányító, amely mindkét félperiódust azonos polaritással adja a terhelésre (középértéke 2·Ucs/π ≠ 0). A csúcsérték-csökkenést főként a két dióda nyitófeszültsége (≈ 1,4 V) okozza. (Az ábra hiányzik.)"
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
    "multi": false,
    "explanation": "Az állítás igaz: a kapcsolóüzemű tápokban a tranzisztor záró- vagy telítéses üzemben működik (kisebb hőveszteség, jellemzően 80-95% hatásfok), a nagyfrekvenciás (kHz-es) transzformátor pedig sokkal kisebb az 50 Hz-es vasmagosnál."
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
    "multi": true,
    "explanation": "Az ideális műveleti erősítő nyílt hurkú erősítése és bemeneti ellenállása végtelen (bemeneti árama zérus), kimeneti ellenállása pedig zérus. A zérus bemeneti ellenállás és a bemeneti áramok összegével egyenlő kimenet ellentmond az ideális modellnek."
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
    "multi": false,
    "explanation": "Negatív visszacsatolásnál a zárt hurkú erősítés Au = A₀ / (1 + A₀·β), ahol 1 + A₀·β > 1, így az erősítés mindig kisebb a nyílt hurkú A₀ értéknél. Cserébe nő a sávszélesség, valamint javul a stabilitás és a linearitás."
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
    "multi": false,
    "explanation": "Az erősítés-sávszélesség szorzat állandó: 100 dB = 10⁵, így GBW = 10⁵ · 10 Hz = 1 000 000 Hz. A 26 dB lineárisan 10^(26/20) ≈ 20-szoros erősítés, ezért az új határfrekvencia f_f = 1 000 000 / 20 = 50 000 Hz."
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
    "multi": false,
    "explanation": "Sávközépi frekvencián a csatoló- és söntkondenzátorok hatása elhanyagolható, így az R₂ / R₁ = 150 kΩ / 30 kΩ = 5 ellenállásarány adja az 5-szörös erősítést. A −5 invertáló fázist, az 1 + R₂ / R₁ = 6 pedig feszültségosztás nélküli nem-invertáló erősítést jelentene."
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
    "multi": false,
    "explanation": "A Boole-algebrában a VAGY disztributív az ÉS-re: A + (B·C) = (A + B)·(A + C), nem pedig (B + C)·(A + C). Ellenpéldával: A = 1, B = 0, C = 0 esetén a bal oldal 1, míg a jobb oldal 0."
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
    "multi": true,
    "explanation": "A De Morgan-azonosságok (a negálásjelet a teljes bal oldalra értve): ¬(A·B) = Ā + B̄ és ¬(A + B) = Ā·B̄. Negáláskor tehát az ÉS és a VAGY művelet felcserélődik, a tagok pedig külön-külön negálódnak."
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
    "multi": false,
    "explanation": "A 192₁₀ felbontható 128 + 64 = 2⁷ + 2⁶ összegre, ami binárisan 11000000₂, két vezető nullával (10 biten) 0011000000₂. A többi bitminta rendre 769₁₀, 48₁₀ és 81₁₀."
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
    "multi": false,
    "explanation": "A kettes komplemens ábrázolásban egyetlen nulla létezik, és a kivonás (A − B = A + (−B)) azonos összeadó áramkörrel, külön előjelkezelés nélkül elvégezhető. Az előjelbites és az egyes komplemens (inverziós) módnál két nulla (+0, −0) adódik."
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
    "multi": false,
    "explanation": "A Gray-kód szomszédos (és körbeforduló) kódszavai pontosan egyetlen bitben térnek el egymástól, így egységnyi a Hamming-távolsága. Ezzel az átmeneteknél elkerülhetők a több bit eltérő idejű váltásából adódó hibás állapotok."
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
    "multi": false,
    "explanation": "Minden logikai függvény egyértelműen felírható kanonikus diszjunktív (mintermek összege) és konjunktív (maxtermek szorzata) alakban is. De Morgan-törvényekkel és disztributivitással e két alak veszteség nélkül egymásba vihető."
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
    "multi": false,
    "explanation": "Az első négy tag minden (x, y) kombinációt lefed z̅ mellett, így z̅-re egyszerűsödik. Ezután az A + Ā·B = A + B azonossággal z̅ + x·y·z = x·y + z̅ adódik."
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
    "multi": true,
    "explanation": "Dinamikus hazárdhoz legalább három logikai szint (eltérő késleltetésű jelutak) kell, kritikus versenyhelyzet pedig csak visszacsatolt szekvenciális hálózatban lép fel. Kétszintű kombinációs hálózatban statikus és funkcionális hazárd azonban előfordulhat."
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
    "multi": true,
    "explanation": "A Veitch-Karnaugh-módszer (grafikus) és a Quine-McCluskey-algoritmus (táblázatos) kombinációs logikai függvények minimalizálására szolgál. A Paul-Unger- és a lépcsős tábla eljárás szekvenciális hálózatok állapotminimalizálásához tartozik."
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
    "multi": true,
    "explanation": "A Fourier-sorfejtés szerint a periodikus jelek spektruma diszkrét (vonalas), csak az alapfrekvencia többszörösein jelennek meg komponensek. A Fourier-transzformáció alapján az aperiodikus jelek spektruma folytonos."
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
    "multi": false,
    "explanation": "Bipoláris ±5 V négyszögjelnél a jel négyzete a teljes periódus alatt u²(t) = 25 V² függetlenül a kitöltési tényezőtől, így Ueff = √(0,75·25 + 0,25·25) = 5 V. A 4,33 V csak 0 és 5 V közötti unipoláris jelre lenne igaz."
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
    "multi": true,
    "explanation": "Az elsődleges vezetékparaméterek a fajlagos R, L, G, C jellemzők (pl. hurokellenállás, induktivitás). A belőlük származtatott másodlagos paraméterek a hullámimpedancia (Z₀ = √((R+jωL)/(G+jωC))) és a terjedési állandó (γ = √((R+jωL)(G+jωC)))."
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
    "multi": false,
    "explanation": "Reflexiómentes átvitel csak illesztett lezáráskor (Zₜ = Z₀) valósul meg, amikor r = (Zₜ - Z₀)/(Zₜ + Z₀) = 0. Szakadásnál és rövidzárnál teljes a visszaverődés, az 50 Ω pedig csak 50 Ω-os tápvonalon ad illesztést."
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
    "multi": false,
    "explanation": "Egy esemény öninformációja I = -log₂(p) = log₂(1/p). Behelyettesítve p = 0,1073 valószínűséget: I = -log₂(0,1073) = log₂(9,32) ≈ 3,22 bit."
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
    "multi": false,
    "explanation": "A 40-szeres teljesítményerősítés decibelben G = 10·lg(40) ≈ 16 dB. A szintek és csillapítások dB-ben összegezhetők, így a mért teljesítmény: 10 dBm + 16 dB - 6 dB = 20 dBm."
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
    "multi": true,
    "explanation": "A RAR és a ZIP veszteségmentes archívum-tömörítők, így a kibontott adat bitről bitre az eredetivel azonos. A JPEG és az MP3 veszteséges kodekek, amelyek észlelési szempontból elhanyagolható részleteket dobnak el."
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
    "multi": false,
    "explanation": "Veszteségmentes (ideális) távvezeték hullámimpedanciája Z₀ = √(L'/C'). Behelyettesítve: √(2,2·10⁻³ H/km / 6·10⁻⁹ F/km) = √366 667 ≈ 605,5 Ω, ami kerekítve 600 Ω."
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
    "multi": false,
    "explanation": "A dBu feszültségszint viszonyítási alapja (0 dBu) az a 775 mV effektív feszültség, amely 600 Ω-os ellenálláson 1 mW teljesítményt ad le: U₀ = √(0,001 W · 600 Ω) ≈ 0,775 V."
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
    "multi": true,
    "explanation": "A jitter (késleltetés-ingadozás) a valós idejű, interaktív alkalmazásokat sújtja leginkább, ahol nem alkalmazható nagy puffer. A VoIP és az online játék ezért különösen érzékeny rá, míg a videóstream puffereléssel tolerálja."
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
    "multi": false,
    "explanation": "A Reed-Solomon-kód egy előre mutató hibajavító (FEC) blokk-kód, amely hibák észlelésére és javítására egyaránt képes. A paritásbit csak páratlan számú bithibát jelez, a Gray- és Johnson-kód pedig nem hibajavító."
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
    "multi": true,
    "explanation": "Az IS-IS és az OSPF kapcsolatállapot-alapú (link-state) IGP protokollok, amelyek a teljes topológiát ismerve Dijkstra algoritmussal számítják a legrövidebb utat. A RIP és az IGRP távolságvektor-alapú (distance-vector) protokoll."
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
    "multi": true,
    "explanation": "IPv4-ben a 169.254.0.0/16 (RFC 3927, APIPA), IPv6-ban az fe80::/10 (RFC 4291) a link-local tartomány (a feladatban az fe80:20:2/10 helyesen fe80::20:2/10 lenne). A 10.0.5.10/8 privát IPv4-cím, a ::1/128 pedig IPv6 loopback."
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
    "multi": false,
    "explanation": "A CWDM a Coarse Wavelength Division Multiplexing (durva hullámhossz-osztásos multiplexelés) rövidítése. Az ITU-T G.694.2 szabvány 20 nm-es kiosztással legfeljebb 18 csatornát definiál a 1271–1611 nm tartományban."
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
    "multi": false,
    "explanation": "A Shannon-Hartley tétel szerint C = B·log₂(1 + S/N). A 30 dB jel-zaj viszony lineárisan S/N = 10³ = 1000, tehát C = 3000 Hz · log₂(1001) ≈ 3000 · 9,97 ≈ 30 kbit/s."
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
    "multi": true,
    "explanation": "Az európai PCM-30 (E1) keret 32 időréséből 30 hordoz beszéd- vagy adatcsatornát, kettő pedig speciális: a TS0 a keretszinkronizációs időrés, a TS16 pedig a jelzési időrés."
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
    "multi": true,
    "explanation": "A PPP (Point-to-Point Protocol) két szabványos hitelesítési eljárása a nyílt szövegű jelszót küldő PAP és a kihívás-válasz (challenge-response) elvű CHAP. A WPA2 vezeték nélküli biztonsági szabvány, az AES pedig blokktitkosító."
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
    "multi": true,
    "explanation": "A szövevényes (mesh) hálózatban több párhuzamos útvonal köti össze a csomópontokat, így redundáns és vonalhiba esetén tartalékolási lehetőséget ad. Hátránya a magasabb kiépítési költség és a bonyolultabb vezérlés."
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
    "multi": true,
    "explanation": "A lépcsős profilú optikai szál numerikus apertúrája NA = √(n₁² - n₂²), ahol n₁ a mag, n₂ a köpeny törésmutatója. A fénybefogadási képességet ezért kizárólag ez a két törésmutató határozza meg."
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
    "multi": false,
    "explanation": "A PROM (Programmable ROM) üresen készül, és speciális programozóval csak egyszer égethető be (általában belső biztosítékok átégetésével). A sima ROM gyárilag végleges, az EPROM UV-fénnyel, az EEPROM pedig elektromosan többször törölhető."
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
    "multi": false,
    "explanation": "Az üzem közbeni csere (hot-swap) lehetővé teszi a meghajtó csatlakoztatását vagy eltávolítását bekapcsolt állapotban, újraindítás nélkül (pl. USB, eSATA, szerverekben SATA/SAS keretek). Az ilyen meghajtó is igényel tápellátást és termel hőt."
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
    "multi": false,
    "explanation": "Windowsban a Lemezkezelés (diskmgmt.msc) szolgál új partíciók létrehozására, átméretezésére és törlésére. A Format csak meglévő partíciót formáz, a Chkdsk hibát ellenőriz, a Defrag pedig töredezettségmentesít."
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
    "multi": false,
    "explanation": "Az IEEE 1394 (FireWire) szabvány 6 bites fizikai azonosítót használ, amely 2⁶ = 64 címből a broadcast-cím fenntartása után legfeljebb 63 eszköz kezelését teszi lehetővé egy buszon (porton)."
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
    "multi": false,
    "explanation": "A SODIMM (Small Outline DIMM) a hagyományos asztali DIMM-nél jóval kompaktabb memóriamodul, kifejezetten laptopokhoz és mini PC-khez tervezve. Az SRAM gyorsítótárban használt memóriatípus, a SIMM pedig elavult egyoldalas modul."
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
    "multi": false,
    "explanation": "A modern Windows rendszerek a felhasználói és rendszerbeállításokat a rendszerleíró adatbázisban (Registry) tárolják kulcs-érték szerkezetben. A Vezérlőpult csak kezelőfelület, a boot.ini és a win.ini pedig régi, örökölt fájlok."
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
    "multi": false,
    "explanation": "A megadott opciók közül szabványos 100 m-es szakaszon a Cat6 kábel 1 Gbps (1000BASE-T) sebességet biztosít 250 MHz sávszélesség mellett. Rövidebb távon (legfeljebb 55 m) valójában 10 Gbps-re is képes, de ez nem szerepelt a válaszok között."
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
    "multi": false,
    "explanation": "A LAN (Local Area Network, helyi hálózat) egy épületen vagy telephelyen belül kapcsol össze eszközöket közös irányítás alatt. A PAN személyes, a MAN városi, a WAN pedig nagy földrajzi kiterjedésű hálózat."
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
    "multi": false,
    "explanation": "Teljes szövevényes (full mesh) topológiában minden csomópont közvetlenül kapcsolódik az összes többihez, ezért a linkek száma n·(n - 1)/2. Négy router esetén ez 4·3/2 = 6 közvetlen összeköttetés."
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
    "multi": true,
    "explanation": "Az SFTP (SSH fájlátvitel, TCP 22) és az IMAP (levelezés elérése, TCP 143/993) egyaránt az OSI 7., alkalmazási rétegében működnek. Az UDP szállítási (4.), az ICMP pedig hálózati (3.) rétegbeli protokoll."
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
    "multi": false,
    "explanation": "A Bluetooth teljesítményosztályok közül a legelterjedtebb Class 2 legfeljebb 2,5 mW-os adóteljesítménnyel nagyjából 10 m-es hatótávolságot biztosít. A Class 1 kb. 100 m-ig, a Class 3 pedig nagyjából 1 m-ig működik."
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
    "multi": false,
    "explanation": "Az üzleti laptopok moduláris bővítőhelyén lévő optikai meghajtó gyakran üzem közben is cserélhető (hot-swappable) megfelelő leválasztás után. A CPU, a RAM és az LCD-kijelző cseréjéhez mindenképp áramtalanítani és szétszerelni kell a gépet."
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
    "multi": false,
    "explanation": "A repülő mód letiltja a készülék rádiós adó-vevőit (mobilhálózat, Wi-Fi, Bluetooth), hogy ne zavarják a fedélzeti műszereket és ne keressenek bázisállomást. A biztonsági zároláshoz, a barangoláshoz és a némításhoz nincs köze."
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
    "multi": true,
    "explanation": "Az infravörös kapcsolat kis teljesítményű, rövid hatótávú, közvetlen rálátást igénylő (szilárd tárgyon át nem hatoló) vezeték nélküli átvitel, ahol LED küldi és fotodióda fogadja a jelet. A vizsgakulcs nem szabványosítottnak tekinti, bár a gyakorlatban létezik az IrDA szabvány."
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
    "multi": false,
    "explanation": "A dpi (dots per inch, képpont per hüvelyk) azt mutatja meg, hány festékpontot helyez el a nyomtató egy hüvelyk (2,54 cm) hosszon, így a felbontást és a nyomtatási minőséget méri. A sebességet ppm-ben (lap/perc) adják meg."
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
    "multi": true,
    "explanation": "Az operációs rendszer hidat képez a hardver és a programok között: szabályozza a hardvereszközök elérését, valamint ütemezi és vezérli a futó alkalmazásokat. A forráskód fordítása fordítóprogram, a folyamatábra-rajzolás pedig felhasználói alkalmazás feladata."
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
    "multi": true,
    "explanation": "A hardveres nyomtatószerver önálló hálózati eszközként osztja meg a nyomtatót a kliensek között, és sorban tárolja (puffereli) a nyomtatási feladatokat, amíg az eszköz fogadni tudja őket. Nem archivál másolatokat és nem nyújt szünetmentes tápellátást."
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
    "multi": false,
    "explanation": "A DDoS (Distributed Denial of Service) támadás során számos, földrajzilag szétszórt, gyakran botnetbe szervezett gép egyszerre árasztja el kérésekkel a célszervert a szolgáltatás megbénításáért. A féreg és a vírus kártevőtípus, az adathalászat megtévesztés."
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
    "multi": true,
    "explanation": "A DNS-mérgezés (cache poisoning) meghamisítja a gyorsítótárba mentett tartománynév-IP leképezéseket, így a gyanútlan felhasználó a valódi helyett hamis szerverre kerül. A forgalom lehallgatása MitM-támadás, a kérésekkel való túlterhelés pedig DoS/DDoS."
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
    "multi": false,
    "explanation": "Az IPv6 helyi kapcsolatú (link-local) egyedi címeinek tartománya az FE80::/10, ezért a fe80::3 ilyen cím. A ::1 a loopback cím, az FF02::1 és FF02::2 pedig link-local multicast címek (minden csomópont, illetve minden router)."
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
    "multi": false,
    "explanation": "A konvergens hálózat egységes IP-alapú infrastruktúraként hang-, videó- és adatforgalmat is szállít ugyanazon a csatornán (jellemzően QoS-szel). Az extranet partneri hálózat, a SAN pedig adattároló hálózat."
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
    "multi": false,
    "explanation": "A cél IP-cím logikai cím, amely változatlanul végigkíséri a csomagot a távoli hálózat célállomásáig, és ez alapján döntenek a routerek a továbbításról. A MAC-címek fizikai címek, amelyek minden ugráson lecserélődnek."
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
    "multi": false,
    "explanation": "A Cisco IOS copy parancsa mindig a forrástól a cél felé másol: a startup-config az NVRAM-ban mentett, a running-config pedig a RAM-ban futó konfiguráció, így a parancs az NVRAM-ból a RAM-ba másolja (beolvasztja) a mentést."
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
    "multi": false,
    "explanation": "ARP-kéréskor a küldő még nem ismeri a cél MAC-címét, ezért adatkapcsolati szórási (broadcast) keretet küld csupa 1-es bittel. Az Ethernet szórási MAC-cím valójában 48 bites (FF-FF-FF-FF-FF-FF), a kérdésben elírással 16 hex jegy szerepel."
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
    "multi": false,
    "explanation": "A socket az IP-cím és a portszám kettőse kettősponttal elválasztva; a 100.34.54.200:21 egy IPv4-címet és a 21-es (FTP) portot jelöl. A 8080 önmagában csak portszám, az AA-BB-CC-DD pedig MAC-cím."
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
    "multi": true,
    "explanation": "A sávon belüli (in-band) felügyelet működő hálózati kapcsolaton át zajlik, ide tartozik a Telnet (TCP 23, titkosítatlan) és az SSH (TCP 22, titkosított). A Console és az AUX port sávon kívüli (out-of-band) helyi hozzáférést ad."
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
    "multi": false,
    "explanation": "A /25-ös maszk (255.255.255.128) 128-as blokkméretet ad (2⁷ = 128), ezért a 192.168.192.128/25 alhálózat a .128 hálózati címtől a .255 szórási címig tart. Az utolsó kiosztható állomáscím a 192.168.192.254."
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
    "multi": true,
    "explanation": "A Cisco router indításkor a teljes IOS-képfájlt alapértelmezetten a Flash memóriából, vagy hálózaton át TFTP-szerverről tölti be. Az NVRAM a startup-configot, a ROM pedig a POST-ot és a bootstrap/ROMMON kódot tárolja."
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
    "multi": false,
    "explanation": "A 172.16.0.1 első cím és a 172.16.3.255 szórási cím 172.16.0.0/22 hálózatot jelent (10 állomásbit, 2¹⁰ = 1024 cím). A hálózati és a szórási cím levonásával 1024 - 2 = 1022 kiosztható állomáscím marad."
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
    "multi": true,
    "explanation": "Az osztályalapú címzésben a C osztályú IPv4-címek (192-223 első oktett) első három oktettje (24 bit) a hálózati rész, az utolsó az állomásrész. Alapértelmezett maszkjuk a 255.255.255.0 (/24); a 255.255.0.0 a B osztályé."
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
    "multi": false,
    "explanation": "A DHCP IPv4-címkiosztás négy lépése (DORA): a kliens szervert keres (DHCPDISCOVER), a szerver címet ajánl (DHCPOFFER), a kliens igényli azt (DHCPREQUEST), végül a szerver nyugtázza a bérletet (DHCPACK)."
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
    "multi": false,
    "explanation": "Az nslookup parancs manuális lekérdezést küld a DNS-szervernek egy állomásnév IP-címének feloldására. Az ipconfig /displaydns csak a helyi gyorsítótárat mutatja, a ping és a tracert elérhetőséget és útvonalat vizsgál."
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
    "multi": false,
    "explanation": "Az SMTP (TCP 25, 587 vagy 465 port) szolgál e-mailek elküldésére és szerverek közti továbbítására. A POP és az IMAP levelek letöltésére vagy szinkronizálására, az SNMP pedig hálózati eszközök felügyeletére való."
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
    "multi": false,
    "explanation": "Rekurzív statikus útvonalnál csak a következő ugrás IP-címét adjuk meg, ezért a routernek egy második kereséssel kell kikeresnie a kimenő interfészt. Csak interfésznél közvetlenül csatlakoztatott, mindkettőnél teljesen meghatározott útvonal."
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
    "multi": false,
    "explanation": "A szuperhálózat-képzés (supernetting, CIDR útvonalösszegzés) több szomszédos osztályalapú hálózatot von össze egyetlen rövidebb prefixű tartományba (pl. négy /24-est egy /22-esbe), csökkentve az irányítótábla méretét."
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
    "multi": true,
    "explanation": "Az OSPF osztály nélküli, link-state alapú protokoll, amely multicast címeken (224.0.0.5, 224.0.0.6) küldi a frissítéseket. A távolságvektor alapú, sűrűn periodikusan frissítő protokollokkal (pl. RIP) szemben változáskor küld LSA-t."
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
    "multi": true,
    "explanation": "A dinamikus forgalomirányító protokollok automatikusan felderítik a távoli hálózatokat, kiválasztják a legjobb utat és karbantartják az irányítótáblát. A kézi útvonalmegadás statikus, a dinamikus protokollok pedig extra erőforrást igényelnek."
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
    "multi": false,
    "explanation": "A PAT több belső állomást fordít egy nyilvános IP-címre egyedi külső portszámokkal. Visszaérkező csomagnál a router a TCP vagy UDP célportszám alapján keresi ki a fordítási táblából a megfelelő belső IP-címet és portot."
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
    "multi": false,
    "explanation": "A statikus irányítás nem futtat útválasztó algoritmust és nem cserél hálózati frissítőüzeneteket, ezért lényegesen kevesebb CPU-, RAM- és sávszélesség-erőforrást igényel. Hátránya, hogy kieséskor nem keres automatikusan új utat."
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
    "multi": false,
    "explanation": "Feszültségosztóként az 5 kΩ-os ág sorosan áll a 4 kΩ-os (szabályozható) és 1 kΩ-os taggal (összesen 10 kΩ). A teljes 4 kΩ + 1 kΩ = 5 kΩ-os szakaszon eső maximális feszültség U₂ = 48 V · 5 / (5+5) = 24 V. (Az ábra hiányzik.)"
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
    "multi": false,
    "explanation": "A méréshatár-szorzó n = U / Ub = 100 V / 0,1 V = 1000. A soros előtétellenállás Re = Rb·(n - 1) = 50 Ω · (1000 - 1) = 49 950 Ω ≈ 50 kΩ."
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
    "multi": false,
    "explanation": "A látszólagos teljesítmény S = U²/Z = 12² / 100 = 1,44 VA. A hatásos teljesítményhez a fázisszög koszinusza is kell: P = S·cos(60°) = 1,44 · 0,5 = 0,72 W."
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
    "multi": false,
    "explanation": "Kétutas egyenirányításnál a pillanatérték négyzete ugyanaz marad, mint a szinuszjelé, így Ieff = Imax/√2 = 40/√2 mA. Ezért P = Ieff²·R = (0,04² / 2) · 5000 = 4 W; a 8 W a csúcsérték hibás használata lenne."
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
    "multi": false,
    "explanation": "Az effektív (RMS) érték definíció szerint a hőhatás-egyenértékű egyenáramot jelenti (P = Ieff²·R). Az időben azonos töltésmennyiséget szállító egyenáram az egyenirányított középérték, nem az effektív érték."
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
    "multi": false,
    "explanation": "Párhuzamos rezonanciakor XL = XC (BL = BC), így az induktív és kapacitív meddő áramok kioltják egymást, ezért csak ohmos hatás marad. Ilyenkor az impedancia maximális, a nagyobb veszteség pedig csökkenti a Q jósági tényezőt."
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
    "multi": false,
    "explanation": "Félvezetőkben a vegyérték- és a vezetési sáv közötti tiltott sáv keskeny (pl. Si-nál kb. 1,1 eV), ezért hő vagy fény formájában közölt energiával elektronok jutnak a vezetési sávba, és az anyag vezetővé válik."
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
    "multi": false,
    "explanation": "A kifejezésből az OCR elhagyta a felülvonásokat és a „+” jeleket. A teljes diszjunktív normál alak tagjai az A = 1 melletti összes lehetséges B, C értékkombinációt lefedik, így B és C kiejtése után Y = A marad."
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
    "multi": true,
    "explanation": "A feladatból hiányzik a Veitch-Karnaugh tábla, az opciókból pedig az OCR elhagyta a felülvonásokat (és helyenként a „+” jeleket). Egy V-K tábla több ekvivalens egyszerűsített alakot (pl. különböző lefedéseket) is leírhat, ezért igaz mindkét megjelölt forma."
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
    "multi": false,
    "explanation": "Az OPGW (Optical Ground Wire) nagyfeszültségű távvezetékek oszlopain feszített, optikai szálakat tartalmazó villámvédő vezető. Egyszerre biztosít villámvédelmet és nagy megbízhatóságú távközlési adatátvitelt."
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
    "multi": true,
    "explanation": "Az OTDR visszaszórt és visszavert fényimpulzusokból méri az optikai szál jellemzőit, így a reflexiós csillapítást és a kötések veszteségét is. Réz (szimmetrikus vagy koax) hálózaton TDR kell, a diszperzió mérésére pedig külön műszer szolgál."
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
    "multi": false,
    "explanation": "Egyenletes 1:4 arányú osztásnál minden kimenetre a bemenő teljesítmény negyede jut. Az ideális osztási csillapítás a = 10·lg(4) ≈ 6,02 dB, azaz közelítőleg 6 dB (két egymás utáni 3 dB-es felezés összege)."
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
    "multi": false,
    "explanation": "A levágási hullámhossz (λc) az a legkisebb hullámhossz, amely felett az optikai szálban már csak az alapmódus (LP₀₁) terjedhet, vagyis a szál egymódusúan viselkedik. Alatta több módus is megjelenik."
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
    "multi": false,
    "explanation": "Illesztett lezárásnál a terhelés megegyezik a távvezeték hullámellenállásával (Zₜ = Z₀). Ekkor a reflexiós tényező r = (Zₜ - Z₀)/(Zₜ + Z₀) = 0, így nincs visszaverődés, és a jel teljes energiája a terhelésbe jut."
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
    "multi": false,
    "explanation": "A feszültség-reflexiós tényező r = (Rₜ - Z₀)/(Rₜ + Z₀). Behelyettesítve: r = (200 - 300)/(200 + 300) = -100/500 = -0,2; a negatív előjel 180°-os fázisfordulást jelez a visszavert hullámnál."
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
    "multi": true,
    "explanation": "A vonali kódolás elegendő szintváltást ad a vevőoldali órajel kinyeréséhez, és javítja a jel statisztikai, spektrális tulajdonságait (pl. egyensúlyban tartja az 1-esek és 0-sok arányát) a minél jobb átviteli minőségért. A regenerátorokat nem váltja ki."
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
    "multi": true,
    "explanation": "A CMI-ben a 0 félbites váltást, az 1 teljes bites váltakozó szintet ad, ezért kétfrekvenciás kód; a 2B1Q pedig két bitet négyállapotú bipoláris szimbólummá kódol. Az AMI háromszintű, a HDB3 négy nullát helyettesít, az RZ nem 100%-os kitöltésű."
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
    "multi": false,
    "explanation": "Az 1 előjelbit (1) és az első 1-es utáni 4 mantisszabit (0111) mellett 3 szegmensbit áll a kódban. Szabványos G.711 A-törvény szerint 1 001 0111 1001 kódja 1 101 0111 (XOR 0x55 után 1 000 0010), ám a válaszokból csak a 1 011 0111 őrzi meg az 1 előjelet és a 0111 mantisszát."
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
    "multi": false,
    "explanation": "A spektrum a jel frekvenciatartománybeli leírása, azaz a jel összetevőinek amplitúdó- és fáziseloszlása a frekvencia függvényében. A legkisebb és legnagyobb frekvencia különbsége a sávszélesség."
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
    "multi": false,
    "explanation": "Az emberi fül hallástartománya nagyjából 20–30 Hz-től 20 000 Hz-ig (20 kHz) terjed. A 300–3400 Hz csak a beszédátvitelre használt telefonos hangcsatorna sávszélessége."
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
    "multi": true,
    "explanation": "A hagyományos hierarchikus távközlési hálózatban a gerinchálózatot a primer és szekunder központok alkotják. A helyi központ, a tandemközpont és a kihelyezett fokozat az alsóbb (helyi/hozzáférési) szinthez tartoznak."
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
    "multi": false,
    "explanation": "Az FTTC (Fiber To The Curb) architektúrában az optikai szál az épület előtti járdaszegélyi elosztópontig tart, onnan pedig rövidebb réz- vagy koaxszakasz viszi tovább a jelet. A szekrényig tartó kiépítés az FTTCab."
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
    "multi": false,
    "explanation": "Az aktív optikai hálózatban (AON) a két végpont között tápellátást igénylő aktív eszközök (pl. Ethernet switchek, routerek) továbbítják a jelet. A passzív optikai hálózat (PON) ezzel szemben csak passzív osztókat (splittereket) használ."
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
    "multi": false,
    "explanation": "A DWDM rendszerek az alacsony csillapítású S-, C- és L-sávokban (1460–1625 nm, főleg a 1530–1625 nm-es C- és L-sávban) működnek, ahol az EDFA erősítők is használhatók. A 1260–1625 nm a teljes CWDM-tartományt fedi le."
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
    "multi": true,
    "explanation": "A G.654 eltolt levágási hullámhosszú egymódusú szál levágási értéke ~1530 nm, így 1300 nm-en még többmódusú és nem használható. A G.651 multimódusú szálat a vizsgakulcs a 850 nm-es ablakhoz köti (bár az ITU-T G.651.1 szerint 1300 nm-en is működik)."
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
    "multi": false,
    "explanation": "Szelektív erősítésnél az optikai erősítő a multiplexált csatornák közül minden átküldött jelet külön-külön erősít fel, nem egy közös sávként. Így csatornánként szabályozható a jelszint és kiegyenlíthető az eltérő csillapítás."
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
    "multi": false,
    "explanation": "A GPON egyetlen egymódusú optikai szálon működik hullámhossz-osztással (WDM): a letöltés 1490 nm-en, a feltöltés 1310 nm-en fut, és 1550 nm-en KTV-jel is átvihető rajta. Kétirányú kapcsolathoz ezért nem szükséges 2 szál."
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
    "multi": true,
    "explanation": "A monitor vizuális, a fejhallgató pedig hangkimenetet ad a számítógépből a felhasználó felé, ezért kimeneti (output) eszközök. Az ujjlenyomat-olvasó és a mikrofon adatot visznek be a rendszerbe, így bemeneti (input) perifériák."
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
    "multi": false,
    "explanation": "A DDR3 asztali DIMM modul 240 érintkezővel rendelkezik, és a népszerű DDR3-1600 változat I/O busz órajele 800 MHz (a duplázott adatátvitel miatt 1600 MT/s). A többi opció a DIP-tokozást, a régi 30/72 tűs SIMM-et, illetve a grafikus GDDR memóriát írja le."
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
    "multi": false,
    "explanation": "A HDMI (High-Definition Multimedia Interface) digitális csatlakozót kifejezetten a nagy felbontású televíziókhoz (HDTV) fejlesztették ki, mert egyetlen kábelen visz át tömörítetlen kép- és hangjelet. A VGA analóg, az USB és a FireWire pedig adatátviteli interfész."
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
    "multi": false,
    "explanation": "A törésgátló (strain relief boot) rugalmas perselyként megakadályozza, hogy az RJ-45 dugóból kilépő UTP-kábel éles szögben megtörjön és sérüljenek az erek vagy a préskötés. Bár egyes kialakítások a rögzítőfület is védik, alapfeladata a kábelhajlítás korlátozása."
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
    "multi": false,
    "explanation": "Az érpárok közötti áthallást (crosstalk) a mérés helyétől függően közelvégi (NEXT, Near-End Crosstalk) vagy távolvégi áthallásnak (FEXT, Far-End Crosstalk) nevezzük. Az EMI és RFI külső forrású zavarok, az MRI pedig orvosi képalkotó eljárás."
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
    "multi": false,
    "explanation": "A CR2032 alaplapi gombelem a kikapcsolt gépben is táplálja a valós idejű órát (RTC) és a BIOS beállításait megőrző CMOS-memóriát. A gyorsítótár (cache) és a DRAM csak működés közben kap tápot, a ROM pedig tápellátás nélkül is megőrzi tartalmát."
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
    "multi": false,
    "explanation": "A piezo (piezoelektromos) elem tintasugaras nyomtatókban feszültség hatására hajolva löki ki a tintacseppeket a fúvókából. A lézernyomtató fényérzékeny dobegységgel, tonerrel és száraz festékporral dolgozik."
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
    "multi": false,
    "explanation": "A Hyper-Threading (SMT) minden fizikai processzormagot 2 logikai szállá oszt, így 2 × 2 = 4 végrehajtási szál kezelhető párhuzamosan. Ezért az operációs rendszer 4 logikai processzort lát."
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
    "multi": false,
    "explanation": "A rögzített, egyforma utasításhossz a RISC architektúra sajátossága, ami egyszerűsíti a dekódolást és gyorsítja a végrehajtást. A CISC összetett, változó hosszúságú utasításkészletet használ, ami kényelmesebb programozást és kevesebb lépést ad, de több tárat igényel."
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
    "multi": false,
    "explanation": "Az egymódusú (SMF) optikai szál vékony (~9 µm-es) üvegmagja és lézerfényforrása minimalizálja a szóródást, így jelerősítő nélkül akár 100 km is áthidalható. A 62,5 µm-es magátmérő, a LED és a műanyag szál a többmódusú (MMF) vagy POF megoldások jellemzői."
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
    "multi": false,
    "explanation": "Indításkor a BIOS lefuttatja a POST (Power-On Self-Test) öntesztet, amellyel ellenőrzi a belső hardverkomponensek épségét, majd betölti az operációs rendszert. A hálózati kapcsolat a NIC, az átmeneti tárolás a RAM, a grafika a GPU feladata."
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
    "multi": false,
    "explanation": "A felsoroltak közül kizárólag az UDP működik a szállítási rétegben (a másik klasszikus szállítási protokoll a TCP, amely itt nem szerepel). A HTTP és az FTP alkalmazási rétegbeli, az ICMP pedig internet rétegbeli protokoll."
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
    "multi": false,
    "explanation": "A DHCP (Dynamic Host Configuration Protocol, UDP 67/68) automatikusan osztja ki a klienseknek az IP-címet, az alhálózati maszkot, az átjárót és a DNS-szervert. A DNS nevet old fel, az FTP fájlt visz át, az ICMP hibát és elérhetőséget jelez."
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
    "multi": true,
    "explanation": "A PoE (Power over Ethernet) kis fogyasztású végponti hálózati eszközök, főként Wi-Fi hozzáférési pontok (AP), IP-telefonok és IP-kamerák Ethernet-kábelen át történő táplálására szolgál. A moduláris kapcsolók és routerek saját hálózati tápellátást igényelnek."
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
    "multi": true,
    "explanation": "Az STP (Shielded Twisted Pair) kábel fémárnyékolása a sodráson felül extra védelmet nyújt a külső elektromágneses (EMI) és rádiófrekvenciás (RFI) zavarok ellen. A fehérzaj alapvető termikus zaj, az MDF pedig egy fő elosztókeret, nem zavartípus."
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
    "multi": false,
    "explanation": "A hagyományos telefonvonalakhoz és analóg modemekhez a keskenyebb, jellemzően 4 vagy 2 eres bekötésű RJ-11 (6P2C/6P4C) csatlakozót használják. Az RJ-45 Ethernethez, a BNC koaxhoz, az ST pedig optikai kábelhez való."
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
    "multi": true,
    "explanation": "Az ipconfig /all parancs Windows alatt részletesen kiírja a hálózati adapterek IP-beállításait, köztük az alhálózati maszkot és az alapértelmezett átjárót (emellett az állomásnevet és a MAC-címet is)."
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
    "multi": true,
    "explanation": "A nyomtatószerver megosztja a nyomtatót a hálózati kliensekkel, és puffereli (spool) a beérkező feladatokat, amíg az eszköz szabaddá nem válik. Dokumentumok tartós másolását vagy kliens-illesztőprogramok automatikus frissítését alapból nem végzi."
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
    "multi": false,
    "explanation": "Az IMT-2020 (5G) szabvány elméleti letöltési csúcssebessége eléri a 20 Gbps-ot, jóval meghaladva a 4G/LTE (~1 Gbps) képességeit. A Z-Wave és a Zigbee kis fogyasztású, rövid távú IoT-protokollok néhány száz kbps sebességgel."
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
    "multi": false,
    "explanation": "A 100BASE-T (IEEE 802.3u, 100BASE-TX) Fast Ethernet szabvány sodrott érpárú kábelen (legalább Cat5 UTP) legfeljebb 100 m távolságot enged meg két aktív eszköz között, a jelcsillapítás és az ütközéstartomány időkorlátja miatt."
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
    "multi": false,
    "explanation": "A 802.11g (Wi-Fi 3) kizárólag a 2,4 GHz-es sávban működik, a 802.11ac (Wi-Fi 5) viszont csak az 5 GHz-es sávot használja, ezért nem kompatibilis vele. A 802.11ax (Wi-Fi 6) a 2,4 és 5 GHz-es sávot is támogatja."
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
    "multi": false,
    "explanation": "A 12 bites bináris szám helyiértékeit összegezve: 100011100010₂ = 2¹¹ + 2⁷ + 2⁶ + 2⁵ + 2¹ = 2048 + 128 + 64 + 32 + 2 = 2274₁₀ (hexadecimálisan 8E2₁₆)."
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
    "multi": false,
    "explanation": "Az IS-IS egy autonóm rendszeren belüli, link-state alapú belső forgalomirányító protokoll (IGP). A BGP külső (EGP) protokoll, az ICMP hiba- és vezérlőüzeneteket küld, az „OSP” pedig elírás (a valós protokoll az OSPF)."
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
    "multi": false,
    "explanation": "A /27-es maszk (255.255.255.224) a negyedik oktettben 32-es blokkméretet ad (256 - 224 = 32). A 107 a 96-127 blokkba esik (3 × 32 = 96), így a hálózati cím a 126.82.10.96, a .97 pedig már az első állomáscím."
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
    "multi": false,
    "explanation": "A lehetőségek közül az AES (CCMP-vel) nyújtja a legerősebb titkosítást, ezt használja a WPA2 és a WPA3 is. A WEP és a TKIP elavult és törhető, a WPA2 pedig maga a biztonsági szabvány, nem önálló titkosító algoritmus."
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
    "multi": true,
    "explanation": "A router a célhálózat alapján dönt a továbbításról, ezért a táblázat a célhálózat IP-címét és alhálózati maszkját, valamint a következő ugrás IP-címét (és a kimenő interfészt) tárolja. A forráscím és a bejövő interfész nem szerepel benne."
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
    "multi": false,
    "explanation": "A négyrétegű TCP/IP modell hálózatelérési rétege az OSI modell alsó két rétegét, a fizikai (1.) és az adatkapcsolati (2.) réteget egyesíti. Az OSI felső három rétege az alkalmazási rétegbe olvad össze."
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
    "multi": false,
    "explanation": "A szegmentálás az OSI 4., szállítási rétegének feladata: a TCP és az UDP az alkalmazástól kapott adatokat kisebb szegmensekre bontja, és szállítási fejléccel (pl. forrás- és célportszámmal) látja el."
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
    "multi": true,
    "explanation": "Cisco kapcsolón az alapértelmezett VLAN a VLAN 1 (nem VLAN 0), és egy másik VLAN törlésekor a portjai nem kerülnek vissza automatikusan, hanem inaktívvá válnak. A másik két állítás igaz: a VLAN 1 nem törölhető, és alapértelmezésben natív VLAN."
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
    "multi": true,
    "explanation": "Az osztály nélküli (classless) protokollok továbbítják az alhálózati maszkot a frissítésekben, így támogatják a VLSM-et és a CIDR-t; ilyen az EIGRP és az IS-IS. A RIPv1 és az IGRP elavult, osztályalapú protokollok."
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
    "multi": true,
    "explanation": "A D osztályú IPv4 csoportos (multicast) címekhez nem tartozik alhálózati maszk (a 255.255.255.255 állomásmaszk), és nem mindenkinek, csak a csoporttagoknak szólnak. A 224.0.0.0-239.255.255.255 tartomány és a maszk hiánya igaz."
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
    "multi": false,
    "explanation": "A Cisco IOS show ip route bejegyzéseinek sorrendje: típuskód, célhálózat/maszk, [AD/metrika], következő ugrás IP-címe, útvonal kora, és legvégén a kimenő interfész azonosítója (pl. GigabitEthernet0/0 vagy Serial0/0/0)."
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
    "multi": true,
    "explanation": "A POP (POP3) az alkalmazási rétegben működik (TCP 110-es port), az ARP pedig az adatkapcsolati réteghez kapcsolódva old fel IPv4-címet MAC-címre. Az ICMP (IP 1) és az EIGRP (IP 88) hálózati rétegbeli protokollok."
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
    "multi": false,
    "explanation": "Mind a TCP, mind az UDP kisebb egységekre (szegmensekre/datagramokra) bontja az alkalmazási rétegtől kapott adatokat, és portszámokkal jelöli a végpontokat. A megbízhatóság, a sorszámozás és a sorrendezés csak a TCP jellemzője."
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
    "multi": false,
    "explanation": "Az IP kapcsolatmentes, legjobb szándékú (best-effort) kézbesítést nyújtó hálózati rétegbeli protokoll, vagyis nem garantálja a célba érést, a hibamentességet vagy a sorrendiséget. Ezt felsőbb rétegek (pl. TCP) biztosítják."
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
    "multi": false,
    "explanation": "Az alapértelmezett útvonal (0.0.0.0/0, illetve ::/0) az utolsó menedék átjárója: minden olyan csomag erre illeszkedik, amelynek célja nem szerepel pontosabban a táblában. A lebegő útvonal kiesés esetére szolgáló tartalék."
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
    "multi": false,
    "explanation": "A 255.255.254.0 maszk /23 prefixet jelent, így 32 - 23 = 9 állomásbit marad. A kiosztható címek száma 2⁹ - 2 = 512 - 2 = 510, mivel a hálózati (10.10.0.0) és a szórási cím (10.10.1.255) nem adható ki állomásoknak."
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
    "multi": false,
    "explanation": "A MAC-címek csak a helyi szegmensben érvényesek. Távoli cél esetén az IP-fejlécben a távoli állomás címe marad, de a 2. rétegbeli keret cél MAC-címe a helyi hálózaton lévő alapértelmezett átjáró (router) interfészének címe lesz."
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
    "multi": false,
    "explanation": "Az OSI modell rétegeinek adategységei (PDU): a fizikai rétegben bit, az adatkapcsolati rétegben keret (frame), a hálózati rétegben csomag (packet), a szállítási rétegben szegmens (TCP) vagy datagram (UDP)."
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
    "multi": true,
    "explanation": "A sorosan kötött előtétellenálláson feszültség esik, ezért feszültségcsökkentésre (kisebb feszültségű fogyasztó táplálására) és feszültségmérő méréshatár-kiterjesztésére használják. Árammérőnél párhuzamos söntellenállás kell."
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
    "multi": true,
    "explanation": "A váltakozó áram effektív értéke a négyzetes középérték (RMS), vagyis az az egyenáramú érték, amely ugyanazon ellenálláson azonos idő alatt ugyanannyi hőt fejleszt. A szállított töltésmennyiség a középértékhez kapcsolódik."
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
    "multi": false,
    "explanation": "Kétutasan egyenirányított szinuszjel számtani középértéke U_k = (2 / π)·U_max. Behelyettesítve: U_k = (2 / 3,1416)·10 V ≈ 6,37 V ≈ 6,4 V (egyutasnál U_max / π ≈ 3,2 V lenne)."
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
    "multi": false,
    "explanation": "Soros RL kör határfrekvenciája f_h = R / (2·π·L) = 3140 Ω / (2·3,1416·0,002 H) ≈ 249 873 Hz ≈ 250 kHz. A hivatalos kulcsban szereplő 250 Hz ezerszeres elírás (250 Hz csak R = 3,14 Ω vagy L = 2 H esetén adódna)."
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
    "multi": false,
    "explanation": "Rezonanciafrekvencián (f₀ = 1 / (2·π·√(L·C))) az induktív és kapacitív reaktancia nagysága megegyezik (X_L = X_C), ellentétes fázisuk miatt kioltják egymást, így eredő reaktáns hatásuk nulla."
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
    "multi": true,
    "explanation": "A váltakozó áramú impedancia komplex mennyiség (Z = |Z|·e^(jφ)), amelyet poláris alakban a nagysága (abszolút értéke, ohmban) és a fázisszöge (fokban vagy radiánban) ír le."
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
    "multi": true,
    "explanation": "Egy tekercs induktivitása L = μ₀·μᵣ·N²·A / l, így a vasmag permeabilitásától, a menetszám négyzetétől és a geometriától függ. A dielektromos állandó a kondenzátort jellemzi, a feszültség pedig nem befolyásolja L értékét."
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
    "multi": false,
    "explanation": "A kapacitív reaktancia X_C = 1 / (2·π·f·C) = 1 / (2·3,1416·50·3,2·10⁻⁶) ≈ 995 Ω ≈ 1 kΩ. A 1,4 kΩ a soros kör teljes impedanciája (|Z| = √(R² + X_C²) ≈ 1,41 kΩ), nem a reaktancia."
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
    "multi": false,
    "explanation": "A fa (hierarchikus) topológia egyszerű, olcsó és jól vezérelhető, viszont hurokmentes kialakítása miatt nincs benne alternatív útvonal. Emiatt a tartalékolás (redundancia) lehetősége erősen korlátozott, ami a struktúra fő hátránya."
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
    "multi": false,
    "explanation": "Az overlay (átfedő) hálózat egy már meglévő hálózat mellett vagy fölött párhuzamosan kialakított rendszer. Segítségével új technológia vagy szolgáltatás vezethető be a régi infrastruktúra teljes cseréje nélkül."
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
    "multi": true,
    "explanation": "A hierarchikus távközlési hálózat gerinchálózata a nagy kapacitású primer és szekunder hálózati síkokat foglalja magában. A helyi központok és az access (hozzáférési) sík az előfizetők felé eső alsóbb szintekhez tartoznak."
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
    "multi": false,
    "explanation": "A HFC (Hybrid Fiber-Coaxial) hálózat a gerinc- és elosztószakaszon optikai szálat, az előfizetői szakaszon pedig koaxiális rézkábelt használ. Ezért hibrid optikai-elektromos (jellemzően kábeltévés/DOCSIS) hálózatnak nevezzük."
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
    "multi": true,
    "explanation": "A GPON egyszálas, hullámhossz-osztású (1490 nm le, 1310 nm fel, videóhoz 1550 nm) működése miatt illeszthető meglévő kábeltévés optikai hálózatra, és a kevesebb szál miatt gyorsabb kiépítést tesz lehetővé."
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
    "multi": false,
    "explanation": "Az ITU-T G.651 grádiens törésmutatójú multimódusú szál (MM-GI), amelynek nagy módusdiszperziója és csillapítása korlátozza a hatótávot. A G.652, G.653 és G.654 mind nagytávolságú egymódusú szálak."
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
    "multi": false,
    "explanation": "Multimódusú szálakban a különböző módusok eltérő úthosszon és eltérő terjedési idővel haladnak, ezért a módusdiszperzió nagyságrendekkel nagyobb jelkiszélesedést okoz (akár ns/km), mint a kromatikus vagy a polarizációs módus diszperzió."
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
    "multi": false,
    "explanation": "A standard egymódusú (G.652) optikai szál csillapítása 1300/1310 nm-en kb. 0,35–0,36 dB/km. A 0,24 dB/km a 1550 nm-es tartományra, az 1,2–2,5 dB/km pedig inkább rövidebb hullámhosszokra (pl. 850 nm) jellemző."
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
    "multi": false,
    "explanation": "A „8”-as önhordó légkábel keresztmetszete nyolcas alakú, mivel egy közös műanyag köpeny fogja össze a felső acél tartósodronyt és az alatta futó optikai vagy réz kábelmagot."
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
    "multi": true,
    "explanation": "A multimódusú szálban a nagyobb magátmérő miatt több módus terjed, ami módusdiszperziót okoz és rövid szakaszokra (LAN) korlátozza az alkalmazását. Tipikusan a 850 nm-es első optikai ablakban használják (emellett 1300 nm is előfordul)."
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
    "multi": true,
    "explanation": "A numerikus apertúra az optikai szál fénybefogadó képességét jellemzi: NA = sin(θ_max) = √(n₁² − n₂²). A θ_max a maximális belépési (akceptancia) félkúpszög, amely alatt a fény teljes visszaverődéssel a magban marad, így mindkét megfogalmazás ugyanazt jelenti."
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
    "multi": false,
    "explanation": "A behúzó (alépítményi) kábel nem rendelkezik külső tartósodronnyal vagy páncélvédelemmel, ezért védőcsőben (alépítményben) kell elhelyezni. A „8”-as és az OPGW légkábel, a páncélos kábel pedig közvetlenül földbe fektethető."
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
    "multi": false,
    "explanation": "Az S/FTP kábel külső fonott árnyékolást (S) és érpáronkénti fémfólia-árnyékolást (F) is tartalmaz a jobb zavarvédelemért. Az UTP teljesen árnyékolatlan, az FTP és az F-UTP csak fóliaárnyékolással készül."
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
    "multi": false,
    "explanation": "A Jokari kés a kábelek külső műanyag köpenyének körkörös és hosszanti felmetszésére, eltávolítására szolgáló szerszám. Állítható pengehossza megvédi a belső ereket vagy optikai pászmákat a sérüléstől."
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
    "multi": true,
    "explanation": "A hőlégfúvót a hőre zsugorodó kötési és hegesztésvédő hüvelyek rázsugorítására, valamint a feltekert, merev optikai pászmák óvatos melegítésére és kiegyenesítésére használják a szerelés során."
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
    "multi": false,
    "explanation": "Az OTDR előtét szál (launch fiber) a műszer saját csatlakozójának holtzónáján kívülre viszi a mért szakasz kezdetét, és lecsengeti a csatoláskor gerjedő, köpenyben terjedő zavaró módusokat, hogy ne torzítsák a mérést."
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
    "multi": false,
    "explanation": "Az OTDR a Rayleigh-visszaszórásból és Fresnel-reflexióból szakasz- és kötéscsillapítást, reflexiót és hibahelyet mér. A diszperzió (CD, PMD) meghatározására nem alkalmas, ahhoz külön diszperziómérő műszer szükséges."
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
    "multi": false,
    "explanation": "Ideális, egyenlő arányú 1:4 optikai osztásnál minden kimenetre a bemenő teljesítmény negyede jut. Az osztási csillapítás a = 10·log₁₀(4) ≈ 6,02 dB ≈ 6 dB (két 1:2-es, egyenként 3 dB-es osztóval egyenértékű)."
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
    "multi": false,
    "explanation": "A GRIN (GRadient INdex) lencse törésmutatója a sugár irányában folyamatosan változik a középponttól a széléig. Ennek köszönhetően sík végfelületek mellett is képes a fénysugarak fókuszálására és kollimálására."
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
    "multi": false,
    "explanation": "A csupaszított, majd ívhegesztéssel egyesített optikai szál törékeny kötési pontjára merevítőtüskés zsugorhüvelyt húznak és rámelegítenek. Ez állítja helyre a primer védelmet és a mechanikai szilárdságot."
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
    "multi": false,
    "explanation": "Az UVEPROM (UV-törölhető EPROM) kvarcablakkal rendelkezik, és ultraibolya fénnyel törölve elektronikusan újraprogramozható. Ezzel szemben az EEPROM elektromos jellel törölhető, a PROM pedig csak egyszer írható."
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
    "multi": false,
    "explanation": "A processzor (CPU) tartalmazza az ALU-t (aritmetikai-logikai egység), amely az összes számítási és logikai műveletet végrehajtja. A RAM, a ROM és a merevlemez kizárólag adatok és programok tárolására szolgálnak."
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
    "multi": false,
    "explanation": "A hot-swappable (üzem közben cserélhető) meghajtók futó rendszer mellett, leállítás és áramtalanítás nélkül csatlakoztathatók vagy cserélhetők ki. Ez főként szervereknél és RAID-tömböknél csökkenti a kiesési időt."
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
    "multi": true,
    "explanation": "A 802.11b a 2,4 GHz-es sávban legfeljebb 11 Mbps sebességet tud, míg a 802.11a az 5 GHz-es sávot használja (max. 54 Mbps). A 802.11n akár 600 Mbps-re is képes, a WEP pedig gyenge, statikus kulcsot alkalmaz."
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
    "multi": false,
    "explanation": "A forgalomirányító (router) az OSI 3., hálózati rétegében működik, és az útválasztó táblája segítségével a cél IP-cím alapján dönt a továbbításról. A kapcsoló MAC-címeket vizsgál, a hub és a jelismétlő csak fizikai jeleket továbbít."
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
    "multi": false,
    "explanation": "A klasszikus MBR (Master Boot Record) partíciós tábla 64 bájtos területe legfeljebb 4 darab 16 bájtos bejegyzést tárol, így maximum 4 elsődleges partíció (vagy 3 elsődleges és 1 kiterjesztett) hozható létre. A modernebb GPT alapértelmezetten 128-at enged."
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
    "multi": false,
    "explanation": "A MAN (Metropolitan Area Network) városi vagy kampuszméretű területet fed le, jellemzően nagy sebességű optikai gerinccel egy szervezet kezelésében. A PAN személyes, a LAN helyi (épület), a WAN pedig országos vagy globális kiterjedésű."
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
    "multi": true,
    "explanation": "A TCP/IP szállítási rétegében a megbízható TCP és a gyors, kapcsolat nélküli UDP működik, amelyek portszámokkal azonosítják az alkalmazásokat. Az ICMP az Internet réteghez, a DNS pedig az alkalmazási réteghez tartozik."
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
    "multi": false,
    "explanation": "A tűzfal előre megadott szabályok alapján engedélyezi vagy tiltja a hálózati csomagokat, így a jogosulatlan forgalom ellen véd. A vírusirtó és az antimalware a kártékony fájlok és programok észlelésére szolgál."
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
    "multi": false,
    "explanation": "A négyszintű TCP/IP modell felülről lefelé az alkalmazási, szállítási, internet és hálózatelérési rétegekből áll. A hálózati, adatkapcsolati, fizikai és megjelenítési nevek a hétszintű OSI modellhez tartoznak."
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
    "multi": true,
    "explanation": "Az operációs rendszer a hardveres erőforrások elosztását és elérését, valamint az alkalmazások indítását, futtatását és ütemezését koordinálja. A kód fordítása fordítóprogram, a folyamatábra-készítés pedig felhasználói szoftver feladata."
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
    "multi": true,
    "explanation": "Az IMAP (TCP 143/993) és a POP3 (TCP 110/995) szolgálnak a beérkezett levelek lekérésére és olvasására a levelezőszerverről. Az SMTP (TCP 25/587) levelek küldésére, az SNMP (UDP 161/162) pedig hálózati eszközök felügyeletére való."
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
    "multi": false,
    "explanation": "A DoS (Denial of Service) támadás egyetlen forrásgépből árasztja el kérésekkel a célszervert, hogy kimerítse erőforrásait és elérhetetlenné tegye. Több elosztott gép (botnet) használata esetén már DDoS-támadásról beszélünk."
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
    "multi": true,
    "explanation": "A spam kéretlen tömeges e-mail, amely gyakran tartalmaz reklámot, adathalász vagy fertőzött oldalra mutató hivatkozást, illetve kártékony mellékletet. A fájlok törlése és a felhasználó nélküli önálló terjedés a vírusok és férgek jellemzője."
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
    "multi": false,
    "explanation": "Az intranet egy szervezet belső, zárt hálózata, amelyhez csak a jogosult dolgozók vagy tagok férhetnek hozzá. Az extranet külső partnerek számára is megnyit bizonyos részeket, a konvergens hálózat pedig többféle forgalmat egyesít."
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
    "multi": false,
    "explanation": "Az ITU-T (Nemzetközi Távközlési Egyesület szabványosítási szektora) dolgozta ki a VoIP egyik alapvető szabványcsaládját, a H.323-at és a kapcsolódó G.7xx audiokodekeket. Az IEEE a LAN/WLAN szabványokért, az IANA a címkiosztásért felel."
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
    "multi": false,
    "explanation": "Fizikai címnek a 48 bites MAC-címet nevezzük, és azonos IP-alhálózaton belüli küldéskor az adatkapcsolati keret fejlécébe a célállomás ARP-vel feloldott MAC-címe kerül. A forrás- és cél-IP logikai címek."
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
    "multi": true,
    "explanation": "A valós idejű hang- és videotovábbítás (VoIP, IPTV) a kis késleltetés érdekében a kapcsolatmentes UDP-t használja, mivel a késve újraküldött csomag már értéktelen. Az FTP és a POP3 adatvesztésre érzékenyek, ezért TCP-re épülnek."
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
    "multi": false,
    "explanation": "Az adatok szegmentálása és a fogadó oldali újraösszerakása az OSI 4., szállítási (Transport) rétegében történik, ahol a TCP szegmensekre bontja a folyamot. A hálózati réteg csomagokat, a fizikai biteket kezel."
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
    "multi": false,
    "explanation": "Hexadecimálisból binárisba minden számjegy külön 4 bitet ad: B₁₆ = 11₁₀ = 1011₂, A₁₆ = 10₁₀ = 1010₂. Összefűzve ezek a BA₁₆ = 10111010₂ értéket adják."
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
    "multi": false,
    "explanation": "Egy /27 hálózatnak 32 - 27 = 5 host bitje (32 címe) van. 6 használható állomáshoz 3 host bit kell (2³ - 2 = 6), ami /29 maszkot ad; a kölcsönzött 29 - 27 = 2 bitből pedig 2² = 4 egyforma alhálózat hozható létre."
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
    "multi": true,
    "explanation": "Az A osztályú IPv4-címeknél (1–126 első oktett) a 8 bites hálózati részt 24 bit állomásrész követi, így alapértelmezett maszkjuk 255.0.0.0 (/8). A másik két állítás a C osztályra (255.255.255.0) igaz."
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
    "multi": false,
    "explanation": "A /28 maszk 32−28 = 4 állomásbitet hagy, a blokkméret 2⁴ = 16 (maszk: 255.255.255.240). A 172.16.1.16/28 alhálózat tartománya 16–31: a .16 a hálózati, a .17–.30 a kiosztható, a .31 (csupa 1-es állomásbit) a szórási cím."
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
    "multi": false,
    "explanation": "Windowsban az ipconfig /all parancs kilistázza a hálózati adapterek részletes beállításait: IP-cím, alhálózati maszk, átjáró, DNS, DHCP és MAC-cím. A ping elérhetőséget, a tracert útvonalat, az nslookup névfeloldást ellenőriz."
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
    "multi": true,
    "explanation": "A Power over Ethernet (PoE, IEEE 802.3af/at/bt) az Ethernet adatkábelen egyenáramú tápellátást is küld, így külön tápegység nélkül lát el AP-ket vagy IP-kamerákat. A csomagok IP alapú irányítása a router feladata, a kapcsoló pedig szegmentálja az ütközési tartományt."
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
    "multi": false,
    "explanation": "60 állomáshoz 6 host bit kell, mert 2⁶ - 2 = 62 használható IP-cím (a hálózati és szórási cím levonva). Így a hálózati rész 32 - 6 = 26 bit (/26), amelynek maszkja 255.255.255.192; a .128 (126 cím) feleslegesen nagy lenne."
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
    "multi": true,
    "explanation": "Statikus routingnál a rendszergazda kézzel adja meg az útvonalakat, így nincs útvonalhirdetés (nagyobb biztonság), sem folyamatos számítási igény (alacsonyabb CPU-terhelés). A sávszélesség-igényes adatbáziscsere és az automatikus alkalmazkodás a dinamikus protokollok jellemzője."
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
    "multi": true,
    "explanation": "A dinamikus NAT több privát IP-címet fordít egy kisebb nyilvános címkészletre, amivel IPv4-címeket takarít meg és elrejti a belső topológiát. Hátránya épp a fordítási többletterhelés és a nehezebb hibaelhárítás."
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
    "multi": false,
    "explanation": "Szinuszos jel csúcsértéke (amplitúdója) Umax = Ueff·√2. A 230 V effektív hálózati feszültségre ez 230 · √2 ≈ 325,3 V (√2 ≈ 1,414-gyel számolva 325,2 V)."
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
    "multi": false,
    "explanation": "Egyutas egyenirányításnál csak a pozitív félperiódus jelenik meg, így a középérték Uk = Umax/π = (230·√2)/π ≈ 103,5 V."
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
    "multi": false,
    "explanation": "Kétutas egyenirányításnál mindkét félperiódus pozitív lesz, ezért a középérték az egyutas kétszerese: Uk = 2·Umax/π = 2·230·√2/π ≈ 207,1 V ≈ 207 V."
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
    "multi": false,
    "explanation": "Ohmos terhelésen a hatásos teljesítmény az effektív feszültségből adódik: P = Ueff²/R = 230² / 4000 = 52 900 / 4000 = 13,225 W ≈ 13,2 W."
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
    "multi": false,
    "explanation": "A kondenzátor reaktanciája csak C-től és f-től függ (R és U nem kell hozzá): XC = 1/(2πfC) = 1 / (2π · 50 · 20·10⁻⁶) ≈ 159,2 Ω, kerekítve 159 Ω."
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
    "multi": false,
    "explanation": "A duplex összeköttetés kétirányú adatforgalmat jelent: half-duplex esetén felváltva, full-duplex esetén egyidejűleg zajlik az adás és a vétel (szemben az egyirányú simplexszel). Ez nem igényel feltétlenül két külön kábelt."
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
    "multi": false,
    "explanation": "Bipoláris jelnek nevezzük azt a jelet, amely pozitív és negatív irányú polaritással is rendelkezik a nulla szinthez képest. Az unipoláris jel ezzel szemben csak egyetlen polaritást (pl. 0 és +U szintet) használ."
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
    "multi": true,
    "explanation": "A szövevényes (mesh) topológiában a csomópontok között több független útvonal áll rendelkezésre, ezért redundáns és tartalékolási megoldást kínál. Hátránya a nagy kábeligény, a magasabb költség és a bonyolultabb vezérlés."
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
    "multi": false,
    "explanation": "A tandemközpont átjátszó (tranzit) funkciót lát el: nem közvetlenül az előfizetőket szolgálja ki, hanem központok között kapcsolja át a forgalmat, kiterjesztve a primer központ hatókörét és kapacitását."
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
    "multi": false,
    "explanation": "A nagyelosztó (NE) az előfizetői hálózatban a nagy érszámú törzskábelek és az elosztó hálózat kábelei között teremt kapcsolatot. A központ oldali elosztási és rendezési pont neve főelosztó."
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
    "multi": false,
    "explanation": "A koszorús (réteges sodratú) távközlési kábel onnan kapta a nevét, hogy a kábel érnégyesei koncentrikus rétegekben, koszorúszerűen helyezkednek el a központi mag körül."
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
    "multi": true,
    "explanation": "Az ISO/IEC 11801 jelölésben az S a fonott árnyékolást, az F (vagy P) pedig a fémfólia-árnyékolást jelöli. Az S/FTP és az S-STP egyaránt tartalmaz fonott árnyékolást és fémfóliát is, míg az F-UTP és az FTP csak fóliás."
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
    "multi": false,
    "explanation": "A monomódusú (SMF) szál kis magátmérője (kb. 8–10 μm) miatt egyetlen alapmódus terjed benne a mag tengelyével párhuzamosan, így nincs módusdiszperzió. A teljes visszaverődéshez a mag törésmutatója nagyobb a héjénál, és nagy távolságra is alkalmas."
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
    "multi": false,
    "explanation": "A fény terjedési sebessége törésmutatójú közegben v = c / n. Behelyettesítve: v = 300 000 km/s / 1,5 = 200 000 km/s (azaz 2·10⁸ m/s)."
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
    "multi": false,
    "explanation": "A standard egymódusú kvarcüveg optikai szál fajlagos csillapítása a második optikai ablakban (1300–1310 nm) jellemzően 0,35–0,36 dB/km. A 0,24 dB/km körüli érték már a 1550 nm-es harmadik ablakra jellemző."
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
    "multi": true,
    "explanation": "Földben vezetett hálózatnál az akna és a betonszekrény megszakító létesítmény, mert lehetővé teszi a kábelek kötését, leágaztatását és karbantartását. A KPE cső, a béléscső és a kaloda folytonos védő- vagy vezetőszerkezetek."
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
    "multi": true,
    "explanation": "Nyomvonalas munkaárok ásásakor laza talajban dúcolással kell megelőzni a beomlást, és az árok víztelenítéséről is gondoskodni kell. Kézi ásás is megengedett, az aljzatot pedig általában homokágyazattal, nem betonozással készítik elő."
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
    "multi": true,
    "explanation": "A kész védőcsöves alépítménybe a kábelt behúzószál és csörlő segítségével húzzák be, optikai kábeleknél pedig gyakran sűrített levegős befúvást alkalmaznak. A csöveket üresen fektetik le, és nagy súrlódás miatt kézzel nem tolhatók át."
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
    "multi": false,
    "explanation": "Ha a nyomvonal irányt tör (szögoszlop), a légkábelek két irányból ható húzóereje nem egyenlíti ki egymást, így oldalirányú eredő erő lép fel. Ezt a terhelést támasztékkal (pl. dúc vagy horgony) kell felvenni."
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
    "multi": false,
    "explanation": "A 73,2 Ω/km valójában a 0,8 mm-es rézér szabványos hurokellenállás-határértéke (R = 2·ρ·l/(d²π/4) ≈ 70,8 Ω/km). 0,6 mm-es átmérőnél a számított érték ≈ 125,9 Ω/km, így a valódi szabványos maximum 130 Ω/km (a hivatalos kulcs itt téves)."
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
    "multi": false,
    "explanation": "A reflexiós csillapítás (return loss) megmutatja, hogy a visszavert jel szintje hány dB-lel kisebb a haladó jelhez képest: RL = 10·log₁₀(P_haladó / P_reflektált). Minél nagyobb az érték, annál jobb az impedancia- vagy optikai illesztés."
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
    "multi": true,
    "explanation": "Üzemelő szakaszon a hasznos forgalom zavarása nélkül nem adható tetszőleges PRBS mérőjel, ezért vagy az aktív adatfolyam ismert mintáit (pl. szinkronszót) vizsgálják, vagy a tartalék vonalon végeznek PRBS-alapú hibaarány-mérést."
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
    "multi": false,
    "explanation": "Az ITU-T G.821 ajánlás szerint a súlyosan hibás másodperc (SES) határértéke BER ≥ 10⁻³. Nem súlyos hiba esetén tehát a megengedett bithibaarány 10⁻³ alatt marad (< 10⁻³)."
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
    "multi": false,
    "explanation": "A nyomtatók a kivonó (szubtraktív) CMYK színrendszert (cián, bíbor, sárga, fekete) használják, mert a papíron a festékrétegek fényt nyelnek el. A monitorok ezzel szemben az összeadó RGB (vörös, zöld, kék) modellt alkalmazzák."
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
    "multi": true,
    "explanation": "A számítógépházhoz az alaplap (pl. ATX, microATX, Mini-ITX) és a tápegység (pl. ATX, SFX) formai tényezőjének kell illeszkednie a csavarhelyek, méretek és csatlakozók miatt. A billentyűzet és a hálózati kártya nem ház-formafaktorhoz kötött."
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
    "multi": false,
    "explanation": "A KVM (Keyboard, Video, Mouse) kapcsolóval több számítógép között osztható meg egyetlen monitor, billentyűzet és egér, gombnyomásra váltva. Az USB hub csak USB-portokat bővít, videójelet önmagában nem kapcsol."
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
    "multi": false,
    "explanation": "A szünetmentes tápegység (UPS) beépített akkumulátorral tartja üzemben a gépet áramszünetkor, és simítja a feszültségingadozásokat. A túlfeszültség-védő csak a kiugró túlfeszültséget fogja fel, áramkimaradáskor kikapcsol."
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
    "multi": true,
    "explanation": "A merevlemez (HDD) forgó mágnesezhető korongokon, a szalagos tároló pedig mágnesszalagon rögzíti az adatokat. Ezzel szemben az SSD félvezető flash memóriával, a CD pedig optikai (lézeres) elven működik."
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
    "multi": false,
    "explanation": "MBR particionálásnál a BIOS az aktívként megjelölt elsődleges partícióról olvassa be a rendszerindító betöltőt (boot manager). A kiterjesztett és logikai partíciók, illetve a RAID önmagukban nem jelölik az indítópartíciót."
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
    "multi": false,
    "explanation": "A hub fizikai rétegbeli ismétlőként működik: a bejövő jelet felerősítve továbbítja az összes többi portra anélkül, hogy szétválasztaná a hálózati szegmenseket. A kapcsoló és a forgalomirányító már szűr és szegmentál."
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
    "multi": false,
    "explanation": "A 169.254.0.0/16 tartományú címet (APIPA, RFC 3927) az operációs rendszer automatikusan rendeli hozzá, ha a gép nem éri el a DHCP-kiszolgálót. Ez helyi kapcsolatnál működhet, de átjáró híján nincs internet."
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
    "multi": false,
    "explanation": "Az Ethernet helyi hálózati szabványait az IEEE adja ki az IEEE 802.3 szabványcsaládban. Az EIA/TIA kábelezési szabványokkal, az ANSI nemzeti szabványokkal, az IANA pedig IP-címek és portok kiosztásával foglalkozik."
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
    "multi": true,
    "explanation": "Az OSI 4. (szállítási) rétegének két alapprotokollja a kapcsolat-orientált, megbízható TCP és a kapcsolat nélküli, gyors UDP. A HTTPS az alkalmazási rétegben, az ICMP pedig a hálózati rétegben működik."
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
    "multi": false,
    "explanation": "A Bluetooth teljesítményosztályai közül a Class 3 (max. 1 mW adóteljesítmény) hatótávolsága körülbelül 1 méter. Összehasonlításképp a Class 2 (2,5 mW) nagyjából 10 m, a Class 1 (100 mW) pedig 100 m hatótávot ad."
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
    "multi": true,
    "explanation": "Hagyományos laptopokban a beépített Wi-Fi modulok Mini-PCIe foglalaton csatlakoznak az alaplapra, bővítésre pedig gyakran ExpressCard kártyát használtak. A hagyományos PCI asztali gépekbe való, az USB pedig külső szabvány."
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
    "multi": true,
    "explanation": "A kapacitív kijelző vezető réteggel (pl. ITO) bevont üveglapból áll, és az ujj érintésekor megváltozó elektromos kapacitást érzékeli. A rétegek mechanikus összeérintése a rezisztív kijelzők működési elve."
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
    "multi": false,
    "explanation": "A párosítás (pairing) során a két Bluetooth eszköz kölcsönösen azonosítja egymást, titkosítási kulcsokat cserél és megbízható kapcsolatot hoz létre. A szinkronizálás már a meglévő kapcsolaton történő adatösszehangolást jelenti."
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
    "multi": false,
    "explanation": "A lézernyomtató elektrostatikus elven viszi fel a finom festékport (tonert) a fényhengerre majd a papírra, és hővel beégeti. A tintasugaras és a gőzbuborékos folyékony tintát, a mátrix festékszalagot használ."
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
    "multi": false,
    "explanation": "Az átmágnesezés (degaussing) erős mágneses térrel végleg megsemmisíti a mágneses lemeztányéron tárolt biteket. A sima formázás, a töredezettségmentesítés és az OS újratelepítése nem törli visszaállíthatatlanul az adatokat."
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
    "multi": false,
    "explanation": "A reklámprogram (adware) kéretlen hirdetéseket és felugró ablakokat jelenít meg a képernyőn. A kémprogram titokban adatokat gyűjt, a trójai hasznos programnak álcázza magát, a lopakodó vírus pedig rejtőzködik."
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
    "multi": false,
    "explanation": "Az adathalászat (phishing) megtévesztő, megbízható feladónak tűnő üzenettel csalja a felhasználót hamis oldalra jelszavak vagy banki adatok megszerzésére. A féreg önállóan terjed, az adware reklámokat jelenít meg."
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
    "multi": false,
    "explanation": "A személyes (szoftveres) tűzfal szabályok alapján szűri a gép ki- és bejövő hálózati forgalmát portok, protokollok vagy alkalmazások szerint. A vírusirtás külön feladat, a sávszélességet pedig nem növeli."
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
    "multi": false,
    "explanation": "A wiki (pl. Wikipédia) olyan együttműködésen alapuló webes tudásbázis, amelynek tartalmát a felhasználók közössége böngészőből közösen szerkesztheti és ellenőrizheti. A személyes napló a blog, a hangalapú sorozat a podcast."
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
    "multi": false,
    "explanation": "A visszahurkolási (loopback) cím (IPv4-ben a 127.0.0.0/8 tartomány, leggyakrabban 127.0.0.1; IPv6-ban ::1) saját magához irányítja vissza a csomagot a hálózati kártya érintése nélkül, így a helyi TCP/IP verem tesztelésére szolgál."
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
    "multi": false,
    "explanation": "A TCP/IP modell hálózatelérési rétege (az OSI 1. és 2. rétege) a csomagból keretet képez, ezért keretfejlécet és keretzáró részt (pl. FCS) ad a PDU-hoz. Az IP-fejléc és a cél IP-cím a hálózati, a TCP-fejléc a szállítási rétegben kerül rá."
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
    "multi": false,
    "explanation": "Az OSI hét rétegű referenciamodellt a Nemzetközi Szabványügyi Szervezet (ISO) dolgozta ki 1984-ben (ISO/IEC 7498). Az ISOC az internetes szabványokat, a TIA és az EIA pedig főként a kábelezési szabványokat gondozza."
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
    "multi": false,
    "explanation": "A 01-00-5E kezdetű MAC-címek az IPv4 csoportos (multicast) címzéshez vannak fenntartva, így az állomások adott csoportját érik el (a cím az IPv4-cím alsó 23 bitjét képezi le). A szórási (broadcast) MAC-cím az FF-FF-FF-FF-FF-FF."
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
    "multi": false,
    "explanation": "Az UDP kapcsolatmentes, minimális (8 bájtos) fejléccel dolgozik, ezért kisebb a többletterhelése és a késleltetése, mint a 20 bájtos fejlécű TCP-nek. A nyugtázás, a hibajavítás és a sorrendezés a TCP feladata."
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
    "multi": true,
    "explanation": "Az osztályalapú címzésben az A osztályú IPv4-címek (1-126 első oktett) első oktettje a hálózati rész, a másik három pedig az állomásrész. Alapértelmezett maszkjuk a 255.0.0.0 (/8); a 255.255.255.0 a C osztályhoz tartozik."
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
    "multi": false,
    "explanation": "A /23-as maszk (255.255.254.0) a harmadik oktettben 2-es blokkméretet ad, ezért a hálózat a 172.16.192.0 címtől a 172.16.193.255 szórási címig tart. Az utolsó kiosztható állomáscím a szórási cím előtti 172.16.193.254."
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
    "multi": true,
    "explanation": "A hálózati nyomtatóknak és a webszervereknek állandó, kiszámítható cím kell, hogy a kliensek és a DNS-rekordok mindig elérjék őket. A laptopok jellemzően DHCP-vel kapnak címet, a hub pedig 1. rétegbeli eszközként nem kap IP-címet."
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
    "multi": false,
    "explanation": "A /26-os előtag mellett 32-26 = 6 állomásbit marad, ami összesen 2⁶ = 64 címet ad. A hálózati (.192) és a szórási (.255) címet levonva 64-2 = 62 kiosztható állomáscím marad (.193 és .254 között)."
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
    "multi": true,
    "explanation": "A helyi DNS-szerver egyszerre biztosítja a belső név és IP-cím hozzárendelést a helyi állomásoknak, valamint továbbítja az ismeretlen kéréseket más DNS-szerverek felé. Nem frissít táblát a klienseken, és nem tartja karban a szolgáltató szerverét."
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
    "multi": false,
    "explanation": "Az IMAP (TCP 143/993) a leveleket központilag a kiszolgálón hagyja és szinkronizálja, így egyszerű a közös biztonsági mentés és a többeszközös elérés. A POP3 általában letölti és törli őket a szerverről, az SMTP pedig a küldésért felel."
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
    "multi": false,
    "explanation": "A felügyeleti (management) VLAN szolgál a kapcsoló távoli elérésére, monitorozására és konfigurálására (pl. SSH, HTTPS, SNMP) az SVI-n beállított IP-címen keresztül. Az adat VLAN a felhasználói forgalmat, a natív a címkézetlen trönkkereteket viszi."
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
    "multi": false,
    "explanation": "Azonos irányítóprotokoll esetén az adminisztratív távolság megegyezik, ezért a forgalomirányító a protokoll metrikája (pl. RIP-nél ugrásszám, OSPF-nél költség) alapján választ, és a legalacsonyabb értékű útvonalat részesíti előnyben."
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
    "multi": false,
    "explanation": "Teljesen meghatározott (fully specified) statikus útvonalnál a kimenő interfész és a következő ugrás IP-címe is szerepel, elkerülve a rekurzív táblakeresést. A rekurzív csak next-hop IP-t, a közvetlenül csatlakoztatott csak kimenő interfészt ad meg."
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
    "multi": true,
    "explanation": "A RIPv1 távolságvektor-alapú protokoll, amely 30 másodpercenként teljes táblázatát elküldi szomszédainak. Viszont osztályalapú (nem osztály nélküli) és szórásos (255.255.255.255) frissítést használ; a multicast (224.0.0.9) csak a RIPv2 újítása."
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
    "multi": true,
    "explanation": "A Cisco hozzáférési listákban a host kulcsszó egyetlen cím (0.0.0.0 helyettesítő maszk) megadását, az any pedig bármely IP-címet (0.0.0.0 255.255.255.255) rövidíti. Az all és some nem létező ACL-kulcsszavak."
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
    "multi": false,
    "explanation": "A tárol és továbbít (store-and-forward) mód a teljes keretet beolvassa, ellenőrzi a végén található FCS/CRC ellenőrzőösszeget, és a hibás kereteket eldobja. A gyors-továbbítás és a töredékmentes mód nem végez teljes CRC-vizsgálatot."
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
    "multi": false,
    "explanation": "A dinamikus irányítóprotokollok (pl. OSPF, EIGRP) kapcsolat-kieséskor automatikusan új útvonalat keresnek és újraszámolják a táblát. A statikus irányítás kisebb erőforrásigényű és egyszerűbb kis hálózaton, de nem alkalmazkodik magától a hibákhoz."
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
    "multi": true,
    "explanation": "A fajlagos ellenállást szabványosan 20 °C-on adják meg, Ohm törvénye szerint pedig I = U / R (egyenes arányosság). A másik két állítás hamis, mert G = A / (ρ·l) fordítottan függ l-től, az U·I szorzat pedig teljesítmény."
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
    "multi": false,
    "explanation": "A sönt az árammérő alapműszerrel párhuzamosan kötött, kis értékű ellenállás, amely méréshatár-kiterjesztéskor eltereli a többletáramot. Ezzel szemben a feszültségmérőben soros előtétellenállást használnak."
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
    "multi": false,
    "explanation": "Négy 2 kΩ-os ellenállásból 1,2 kΩ úgy adódik, hogy két párhuzamos tag (2 || 2 = 1 kΩ) sorban áll egy 2 kΩ-ossal (3 kΩ), és ez az ág párhuzamos a negyedik 2 kΩ-ossal: (3·2) / (3+2) = 1,2 kΩ. (Az ábra hiányzik a feladatból.)"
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
    "multi": false,
    "explanation": "A feladat ábrája hiányzik; 2 kΩ-os tagokból a 0,75 kΩ eredő például egy 3 kΩ-os (2 + 2 || 2) és egy 1 kΩ-os (2 || 2) párhuzamos ággal adódik: (3·1) / (3+1) = 0,75 kΩ (hatodik tagként árammentes, rövidrezárt vagy kieső ággal)."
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
    "multi": false,
    "explanation": "Az R₁ = 3 kΩ sorosan kapcsolódik a párhuzamos R₂ || R₃ = (2·1) / (2+1) = 2/3 kΩ taggal, így az eredő ellenállás Re = 3 + 2/3 = 11/3 kΩ (≈ 3,67 kΩ). Ohm törvénye alapján I = U / Re = 11 V / (11/3 kΩ) = 3 mA."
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
    "multi": false,
    "explanation": "A maximális áram a P = I²·R összefüggésből adódik: Imax = √(P / R) = √(0,5 W / 120 Ω) = √0,004167 ≈ 0,0645 A, azaz 64,5 mA. Ennél nagyobb áram esetén a hőteljesítmény meghaladná a 0,5 W-os határt."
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
    "multi": false,
    "explanation": "Az R = ρ·l / A képletet átrendezve A = ρ·l / R = (1,75·10⁻⁸ Ωm · 120 m) / 4 Ω = 5,25·10⁻⁷ m². Mivel 1 m² = 10⁶ mm², ez 0,525 mm² (kerekítve 0,52 mm²)."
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
    "multi": false,
    "explanation": "Coulomb törvényéből F = k·Q₁·Q₂ / r², ahol k ≈ 9·10⁹ N·m²/C² és Q = 0,6 mAs = 6·10⁻⁴ C. Átrendezve r = √(k·Q² / F) = √(9·10⁹ · 3,6·10⁻⁷ / 90) = √36 = 6 m."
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
    "multi": true,
    "explanation": "A mágneses indukció (B, egysége T = Wb/m²) a mezőt leíró vektormennyiség, nagyságát az indukcióvonalak sűrűsége (fluxussűrűség) szemlélteti. Iránya megegyezik a mező irányával, és állandómágnes körül áram nélkül is jelen van."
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
    "multi": false,
    "explanation": "A 90°-os fáziskülönbségű impedanciák derékszögben álló vektorokként összegződnek, így a Pitagorasz-tétel érvényes: Z = √(Z₁² + Z₂²) = √(40² + 30²) = √2500 = 50 Ω."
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
    "multi": false,
    "explanation": "A látszólagos teljesítmény S = I²·Z = 0,5² · 100 = 25 VA, innen a meddő teljesítmény Q = S·sin(φ) = 25 · sin(30°) = 25 · 0,5 = 12,5 var. A feladat opciója pontatlanul W mértékegységet tüntet fel var helyett."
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
    "multi": false,
    "explanation": "Soros RL tag határfrekvenciáján XL = R, így 2πfhL = R ⇒ fh = R/(2πL). Behelyettesítve: 40 / (2π · 3,2·10⁻³) ≈ 1989 Hz, ami kerekítve 2 kHz."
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
    "multi": false,
    "explanation": "Számítás szerint XL = 2π·50·0,4 ≈ 125,7 Ω és Z = √(20² + 125,7²) ≈ 127,2 Ω. A hivatalos kulcs 54 Ω-ot jelöl, ami valószínűleg hibás kulcs vagy elírt adat (például √(20² + 50²) ≈ 53,9 Ω lenne)."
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
    "multi": false,
    "explanation": "Az induktív reaktancia XL = 2π·f·L = 2π·50·0,032 ≈ 10,05 Ω. Párhuzamos RL kapcsolásban az impedancia fázisszöge φ = arctan(R / XL) = arctan(40 / 10,05) ≈ 75,9° ≈ 76° (szemben a soros kör arctan(XL / R) képletével)."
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
    "multi": false,
    "explanation": "A soros RC kör határfrekvenciája fh = 1/(2πRC). A számított érték: 1 / (2π · 50 Ω · 32·10⁻⁶ F) ≈ 99,5 Hz, vagyis kerekítve 100 Hz."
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
    "multi": false,
    "explanation": "RLC rezonanciafrekvencián XL és XC nagysága megegyezik, de ellentétes előjelű hatásuk kioltja egymást, így az eredő reaktancia nulla. Ezért a kör tisztán ohmosan viselkedik."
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
    "multi": true,
    "explanation": "Az OCR által torzított képletek alapján a Boole-algebra idempotencia-törvénye (A + A = A) és dominancia-törvénye (A + 1 = 1) igaz. A többi szabály hibás, mert A + 0 = A (nem 0), illetve A + A = A (nem 1)."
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
    "multi": true,
    "explanation": "Az EXNOR (ekvivalencia) kapu kimenete Y = Ā·B̄ + A·B, vagyis pontosan akkor ad 1-et, ha a bemenetek megegyeznek. Így 0,0 bemenetre 1-et, eltérő bemenetekre 0-t ad; a hamis állítások a XOR-, illetve VAGY-kapura jellemzőek."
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
    "multi": false,
    "explanation": "Lavinaeffektuskor a nagy térerősség által felgyorsított elektronok ütközéssel (ütközéses ionizációval) újabb kötött elektronokat szabadítanak ki, amelyek tovább gyorsulva láncreakciószerűen növelik az áramot."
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
    "multi": true,
    "explanation": "A műveleti erősítő alapvető jellemzői a nagy erősítési tényező (jellemzően 10⁵ nagyságrend) és a nagy bemeneti ellenállás, amely nem terheli a jelforrást. A nagy zaj és a nagy kimeneti ellenállás kedvezőtlen tulajdonság, nem jellemző rá."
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
    "multi": false,
    "explanation": "Az npn és pnp tranzisztor felépítése komplementer: a p- és n-típusú szennyezett rétegek fordított sorrendben helyezkednek el. Mindkettő használható erősítőként, csak a tápfeszültség polaritása és az áramirányok ellentétesek (a BE-átmenet mindkettőnél nyitott)."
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
    "multi": true,
    "explanation": "Fő feladata az áram-, feszültség- és teljesítményerősítés (egyen- és nagyfrekvencián is), továbbá az impedanciaillesztés emitterkövető kapcsolással. Önálló feszültségstabilizáló alapalkatrésznek a Zener-dióda számít."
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
    "multi": false,
    "explanation": "A közös kollektoros (emitterkövető) kapcsolás feszültségerősítése ≈ 1, áramerősítése viszont nagy (Ai ≈ β + 1), ezért kimondottan áramerősítésre és impedanciaillesztésre használják. (A közös bázisúnál Ai < 1; a közös emitteres áramot és feszültséget is erősít.)"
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
    "multi": false,
    "explanation": "A lézernyomtató beégető egysége (fuser) 180–200 °C körül működik a festékpor papírra rögzítéséhez, ami súlyos égési sérülést okozhat. Szerelés vagy papírelakadás-elhárítás előtt hagyni kell lehűlni."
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
    "multi": false,
    "explanation": "Sérült vagy romló állapotú merevlemez gyanújakor az adatok azonnali biztonsági mentése az elsődleges lépés, mielőtt a lemez teljesen meghibásodna. Csak ezután jöhet a tesztelés, a tisztítás vagy a csere."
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
    "multi": false,
    "explanation": "A tápegység (PSU) kezeli a legnagyobb elektromos teljesítményt és alakítja át a hálózati feszültséget, ezért túlterhelés vagy kondenzátorhiba esetén itt alakul ki leggyakrabban füst és égő szag. Ilyenkor azonnal áramtalanítani kell a gépet."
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
    "multi": false,
    "explanation": "A sűrített levegős palack érintésmentesen fújja ki a port a hűtőbordákból és az áramkörök közül, elektrosztatikus feltöltődés vagy nedvesség nélkül. A nedves ruha rövidzárlatot, a poroló és a pamutkendő ESD-kár kockázatát okozza."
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
    "multi": false,
    "explanation": "Új processzor beépítése után a régi vagy elavult BIOS-verzió, illetve a korábbi beállítások miatt a rendszer rosszul ismerheti fel a CPU típusát és órajelét. Általában BIOS-reset vagy firmware-frissítés oldja meg."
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
    "multi": false,
    "explanation": "A folyamatosan égő zöld link LED az élő fizikai kapcsolatot jelzi, míg a villogó aktivitás LED adatforgalom (keretek küldése vagy fogadása) jelenlétét mutatja. Nem hibára, hanem normál működésre utal."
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
    "multi": false,
    "explanation": "Az adatközpont a fizikai épület és szerverinfrastruktúra, míg a felhőalapú számítástechnika egy szolgáltatási modell, amely erre építve igény szerint biztosít megosztott erőforrásokat a hálózaton keresztül."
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
    "multi": false,
    "explanation": "Windowsban a megosztás neve után írt dollárjel ($) rejtett, adminisztrátori megosztást jelöl (pl. C$, ADMIN$, IPC$), amely nem látszik a hálózati tallózásban, és csak megfelelő jogosultsággal érhető el."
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
    "multi": false,
    "explanation": "Az IDS (Intrusion Detection System) passzívan figyeli a hálózati forgalom másolatát és riasztást küld gyanús tevékenységkor. Az IPS ezzel szemben aktívan, a forgalom útjában állva blokkolja is a támadásokat."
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
    "multi": false,
    "explanation": "A duplex nyomtatás a lap mindkét oldalára történő automatikus vagy kézi nyomtatást jelöli. A pufferelés és a várólista a nyomtatási feladatok átmeneti tárolásához és sorba állításához tartozik."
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
    "multi": false,
    "explanation": "A portátirányítás (port forwarding) csak a megadott szolgáltatás portjára érkező forgalmat engedi át a belső szerverre, míg a többi port rejtve marad a NAT mögött. Költséghatékony megoldás DMZ és külön tűzfal nélkül."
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
    "multi": false,
    "explanation": "A jogosulatlan (rogue) hozzáférési pont nyitott belépési pontot és biztonsági rést jelent a belső hálózaton, ezért azonnali leválasztása szükséges. Az SSID elrejtése vagy a beállítások vizsgálata nem szünteti meg a fenyegetést."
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
    "multi": false,
    "explanation": "A TCP/IP-modell Internet rétege (az OSI hálózati rétegének megfelelője) felel a logikai IP-címzésért és a csomagok útválasztásáért. A szállítási réteg végpontok közötti kommunikációt, a hálózatelérési réteg pedig helyi kerettovábbítást végez."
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
    "multi": false,
    "explanation": "IPv6-tömörítésnél (RFC 5952) először elhagyjuk a blokkok vezető nulláit (0db8→db8, 000a→a, 0001→1), majd a leghosszabb csupa nulla sorozatot egyszer :: jellel váltjuk ki. A :::1 érvénytelen, a ::0001 pedig hiányos tömörítés."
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
    "multi": false,
    "explanation": "A hub (elosztó) az OSI fizikai rétegében működik: a beérkező elektromos jelet felerősítve minden más portra kiküldi, így nem bontja fel az ütközési tartományt. A kapcsoló MAC-, a forgalomirányító IP-cím alapján szegmentál."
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
    "multi": false,
    "explanation": "A 169.254.0.0/16 tartomány az APIPA (RFC 3927) link-local címtartománya. Az operációs rendszer akkor oszt ki automatikusan ilyen címet, ha DHCP-kérésre nem kap választ, így a gép nem tud kikerülni a helyi hálózatról."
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
    "multi": false,
    "explanation": "Az IEEE (Institute of Electrical and Electronics Engineers) dolgozza ki és adja ki a vezetékes Ethernet szabványokat az IEEE 802.3 munkacsoport keretében. Az ASCII karakterkódolás, nem szabványügyi szervezet."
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
    "multi": false,
    "explanation": "Az Android alapja a nyílt forráskódú AOSP (Linux-kernelre épülve), így bárki módosíthatja és licencdíj nélkül használhatja. Alkalmazások külső forrásból (sideloading) is telepíthetők, nem kizárólag a Google Play Áruházból."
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
    "multi": false,
    "explanation": "Binárisan a 255 = 11111111 (8 egyes) és a 192 = 128+64 = 11000000 (2 egyes), a maradék két oktett pedig 0. Összesen 8 + 2 = 10 hálózati bit alkotja a maszkot, ezért a CIDR-jelölés /10."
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
    "multi": false,
    "explanation": "Az UDP (User Datagram Protocol) a szállítási rétegben működő, kapcsolat nélküli protokoll, amely alacsony késleltetésű adatátvitelt ad. Az FTP alkalmazási rétegbeli, míg az IP és az ICMP az Internet réteghez tartozik."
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
    "multi": false,
    "explanation": "A PAN (Personal Area Network) egyetlen felhasználó közvetlen környezetében (jellemzően néhány méteren belül) köt össze eszközöket, például Bluetoothon keresztül. A LAN, a WLAN és a MAN nagyobb területet fed le."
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
    "multi": false,
    "explanation": "A ReadyBoost gyors USB-pendrive-ot vagy SD-kártyát használ kiegészítő gyorsítótárként, így tehermentesíti a merevlemezt alacsony rendszermemória mellett. Az Eszközkezelő és a Műveletközpont nem gyorsítótárazási eszköz."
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
    "multi": false,
    "explanation": "A Windows Rendszer-visszaállítási pontok az operációs rendszer beállításait, a rendszerleíró adatbázist és a rendszerfájlokat rögzítik. A személyes dokumentumokról nem készítenek biztonsági másolatot, és nem állítják vissza a törölt fájlokat."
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
    "multi": false,
    "explanation": "Az overclocking (órajel-emelés) a processzor vagy más alkatrész működési frekvenciájának növelése a gyári specifikáció fölé. Nagyobb teljesítményt adhat, de megnöveli a hőtermelést és a stabilitási kockázatot."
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
    "multi": false,
    "explanation": "A módosítható BIOS-beállításokat az alaplapi elemmel (jellemzően CR2032) táplált, illékony CMOS memóriachip tárolja. Maga a BIOS/UEFI firmware külön, nem illékony ROM-ban vagy flash memóriában helyezkedik el."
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
    "multi": false,
    "explanation": "A rollover (konzol) kábel mind a 8 eret fordított sorrendben köti össze (1-8, 2-7 stb.), és jellemzően RJ-45 csatlakozóval hálózati eszközök (pl. Cisco routerek, kapcsolók) konzolportos konfigurálására szolgál."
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
    "multi": false,
    "explanation": "A CSMA/CA (Collision Avoidance, ütközéselkerülés) a vezeték nélküli hálózatokban (IEEE 802.11) használatos, mert az adók nem képesek adás közben ütközést észlelni. A vezetékes Ethernetnél a CSMA/CD (Collision Detection) működik."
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
    "multi": false,
    "explanation": "Az optikai szál elektromos áram helyett fényjelekkel továbbít adatot, így teljesen érzéketlen az elektromágneses zavarásra (EMI) és az áthallásra, míg a rézkábeleken ezek rontják a jelminőséget."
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
    "multi": false,
    "explanation": "A négyrétegű TCP/IP-modell legfelső rétege az alkalmazási réteg, amely egyesíti az OSI-modell viszony- (5.), megjelenítési (6.) és alkalmazási (7.) rétegének funkcióit. A felhasználói nem szabványos modellréteg."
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
    "multi": false,
    "explanation": "Teljesen normális, hogy egy kapcsolóporton több MAC-cím is szerepel a MAC-táblában: ez fordul elő például akkor, ha a portra egy másik kapcsoló, hub vagy vezeték nélküli hozzáférési pont csatlakozik."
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
    "multi": false,
    "explanation": "A túl rövid (/16-os) maszk érvényes, így nem okoz hibaüzenetet, viszont az állomás a más /24-es hálózatokban lévő /16-os szomszédokat helyinek hiszi, ezért az átjáró helyett ARP-vel próbálja elérni őket, sikertelenül; a valóban távoli gépek elérhetők maradnak."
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
    "multi": false,
    "explanation": "Az osztályalapú IPv4-címzésben a B osztály első oktettje 128 és 191 közé esik (binárisan 10 előtaggal). A 130.46.98.55 címnél a 130 = 10000010₂ ebbe a tartományba tartozik (A: 1-126, C: 192-223, D: 224-239)."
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
    "multi": false,
    "explanation": "A forgalomirányító a 3. rétegben a csomag cél IP-címe alapján a leghosszabb egyezéssel (longest prefix match) keresi ki a cél alhálózatot az irányítótáblájában, és a megadott következő ugrás felé továbbítja."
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
    "multi": false,
    "explanation": "A TCP folyamszabályozást és torlódáskezelést végez dinamikusan változó csúszóablakkal (sliding window), amire az UDP nem képes. Portszámot mindkettő használ, beépített titkosítása viszont egyiknek sincs (ezt a TLS adja)."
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
    "multi": false,
    "explanation": "Az FTP vezérlőkapcsolata a TCP 21-es portot használja (az adatátvitel a 20-ast). A többi hibás: a DNS az 53-as, a DHCP a 67/68-as, az SMTP a 25-ös, a 69-es a TFTP, a 80-as pedig a HTTP portja."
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
    "multi": false,
    "explanation": "A /27-es maszkhoz 32-27 = 5 állomásbit tartozik, így a blokkméret 2⁵ = 32 (255.255.255.224). A 10.10.10.128/27 alhálózat szórási címe 128+31 = 159; a 128 és 192 hálózati címek, a 15 pedig /28-as szórási cím lenne."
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
    "multi": false,
    "explanation": "A CDP (Cisco Discovery Protocol) Cisco-saját, 2. rétegbeli felderítő protokoll, amellyel a közvetlenül összekapcsolt Cisco eszközök információkat (név, IP, port, típus) cserélnek egymásról. A trönköt a DTP, a VLAN-okat a VTP kezeli."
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
    "multi": false,
    "explanation": "A töredékmentes (fragment-free) mód továbbítás előtt beolvassa a keret első 64 bájtját, mivel a legtöbb ütközéstöredék ennél rövidebb. Így a 64 bájtnál kisebb (runt) kereteket eldobja, de nem végez teljes CRC-ellenőrzést."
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
    "multi": false,
    "explanation": "Egy alapértelmezett (VLAN-okra nem bontott) kapcsoló minden portja külön ütközési tartományt alkot (itt 4-et), de a szórásos (broadcast) kereteket minden portra továbbítja, így az egész hálózat egyetlen (1) szórási tartomány marad."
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
    "multi": false,
    "explanation": "Soros kapcsolatnál kizárólag a DCE (Data Communications Equipment) oldal szolgáltatja az órajelet a szinkronizáláshoz, ezért a DCE interfészen beállított érték lesz érvényes; a DTE oldali clock rate beállításnak nincs hatása."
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
    "multi": false,
    "explanation": "A menedzsment (felügyeleti) VLAN az a VLAN, amelynek virtuális interfésze (SVI) IP-címet kap a kapcsolón, így ezen keresztül érhető el távolról az eszköz (pl. SSH, HTTPS vagy SNMP segítségével)."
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
    "multi": false,
    "explanation": "Az adware (reklámprogram) gyakran más, ingyenes szoftverek csomagjában települ, és elsődleges célja kéretlen hirdetések, felugró ablakok megjelenítése. Ezzel szemben a spyware titokban adatokat gyűjt, a féreg pedig önállóan terjed."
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
    "multi": false,
    "explanation": "Az OSPF költség (cost) alapú metrikája alapértelmezés szerint a sávszélességből számolódik: költség = referenciasebesség / interfész sávszélessége (alapértelmezetten 100 Mbit/s / sávszélesség). A kisebb költségű út nyer."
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
    "multi": false,
    "explanation": "Az FF00::/8 tartományba eső minden IPv6-cím csoportos (multicast) cím; konkrétan az FF02::2 a helyi hálózati szegmens összes forgalomirányítóját (all-routers) címezi. A link-local unicast címek a FE80::/10 tartományban találhatók."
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
    "multi": false,
    "explanation": "Az adminisztratív távolság (AD) egy útvonalforrás megbízhatóságát méri (kisebb érték = megbízhatóbb): pl. közvetlenül csatlakoztatott 0, statikus 1, EIGRP 90, OSPF 110, RIP 120. Különböző protokollok között ez dönt."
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
    "multi": false,
    "explanation": "Az ARP (Address Resolution Protocol) szórásos kéréssel deríti fel egy ismert IPv4-címhez tartozó 2. rétegbeli MAC-címet a helyi hálózaton. A fordított irányú feloldást (MAC-ből IP) a RARP végezte."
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
    "multi": false,
    "explanation": "A WDS (Wireless Distribution System) több vezeték nélküli hozzáférési pont (AP) vezeték nélküli összekapcsolását és együttműködését teszi lehetővé a lefedettség bővítésére. Az egygombos gyorsbeállítás neve WPS."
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
    "multi": false,
    "explanation": "A bérleti idő felénél (T1) a kliens közvetlenül a DHCP-szerverhez küldött unicast DHCPREQUEST üzenettel kéri a címbérlet meghosszabbítását, amit a szerver DHCPACK-kel hagy jóvá. A DHCPDISCOVER csak új cím kérésekor kell."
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
    "multi": false,
    "explanation": "A standard ACL csak a forrás IP-cím alapján szűr, ezért a forráshoz közel elhelyezve minden más célállomástól is elvágná a gépet. Emiatt a célhoz legközelebb tesszük; a kiterjesztett ACL kerül a forráshoz közel."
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
    "multi": false,
    "explanation": "Az ISDN (Integrated Services Digital Network, 64 vagy 128 kbit/s) magasabb díjai és korlátozott sávszélessége miatt Magyarországon inkább üzleti használatban terjedt el; a lakossági piac a modemből szinte azonnal ADSL-re és kábeles netre váltott."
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
    "multi": false,
    "explanation": "Az áramerősség (I = Q/t, egysége A = C/s) megadja, mekkora villamos töltésmennyiség halad át a vezető keresztmetszetén egységnyi idő alatt. Tehát az időtartamra vonatkoztatott töltésáramlás számít, nem a puszta elektronszám."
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
    "multi": true,
    "explanation": "Mivel 1 µA = 10⁻³ mA, ezért 100 µA = 100·10⁻³ mA = 0,1 mA, ami normálalakban 10⁻¹ mA (az opcióban 10-1 alakban kisimulva). A 10⁻⁴ érték amperben (nem milliamperben) lenne igaz."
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
    "multi": false,
    "explanation": "Az átmérő 0,6 / 0,4 = 1,5-szörösére nő, így a keresztmetszet (A = d²·π/4) 1,5² = 2,25-szörös lesz. Az R = ρ·l/A képlet miatt az ellenállás ezért a 2,25-öd részére csökken."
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
    "multi": false,
    "explanation": "Nagyobb frekvencián a szkin-hatás (bőrhatás) miatt az áram a vezető felszíne közelébe szorul, így csökken a ténylegesen átjárt keresztmetszet. Az R = ρ·l/A összefüggés szerint ettől a váltakozó áramú ellenállás megnő."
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
    "multi": false,
    "explanation": "A teljesítmény képletéből (P = U²/R) kifejezve: R = U²/P = 6²/6 = 36/6 = 6 Ω. Ellenőrzésként az áram I = P/U = 1 A, így R = U/I = 6 V / 1 A = 6 Ω."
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
    "multi": true,
    "explanation": "A síkkondenzátor kapacitása C = ε₀·εᵣ·A/d, tehát a dielektrikum anyagától (εᵣ), a fegyverzetek felületétől (A) és a lemezek távolságától (d) függ. Az ideális alapképletben a hőmérséklet nem szerepel."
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
    "multi": true,
    "explanation": "Párhuzamosan kötött kondenzátorok kapacitásai összeadódnak: C_e = C₁ + C₂ = 1 µF + 1 µF = 2 µF. Mivel 1 µF = 10⁻⁶ F, ez egyben 2·10⁻⁶ F is (az opcióban 2.10-6 F alakban)."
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
    "multi": false,
    "explanation": "Egy tekercs induktivitása L = μ₀·μr·N²·A / l, ezért a menetszám duplázásakor (2N) az induktivitás a menetszám négyzetével, vagyis 2² = 4-szeresére nő."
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
    "multi": false,
    "explanation": "A félvezetők keskeny tiltott sávval rendelkeznek, ezért alapállapotban rosszul vezetnek, de energiaközlés (pl. hő vagy fény) hatására töltéshordozók lépnek a vezetési sávba, és vezetővé válnak. A sávátlapolódás a fémekre, a nagy tiltott sáv a szigetelőkre jellemző."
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
    "multi": false,
    "explanation": "Letöréskor a záróirányban előfeszített diódán a kritikus feszültséget elérve (lavina- vagy Zener-hatás miatt) hirtelen, nagy meredekséggel megnő a záróáram; általános diódát ez áramkorlátozás nélkül károsíthat."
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
    "multi": true,
    "explanation": "A tranzisztor aktív erősítő- és kapcsolóelem, így egyen- és nagyfrekvenciás jelek erősítésére, valamint impedanciaillesztésre (pl. emitterkövetőként) használják. Feszültségstabilizálásra alapvetően Zener-diódát alkalmaznak."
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
    "multi": true,
    "explanation": "A FET feszültségvezérelt eszköz: a gate elszigetelt vagy záróirányú átmenete miatt elhanyagolható vezérlőáramot igényel (gyakorlatilag teljesítménymentesen vezérelhető), így bemeneti ellenállása nagyságrendekkel nagyobb a bipoláris tranzisztorénál."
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
    "multi": false,
    "explanation": "Az IEEE 802.11 (Wi-Fi) szabvány CSMA/CA (ütközéselkerülő) közeghozzáférést használ, mert rádiós közegben adás közben nem észlelhető megbízhatóan az ütközés. A CSMA/CD a vezetékes Ethernet (802.3) módszere."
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
    "multi": false,
    "explanation": "MBR-lemezen csak elsődleges (primary) partíció jelölhető meg aktívként, a kiterjesztett partíción belüli logikai meghajtó nem. Lemezegységenként legfeljebb egy aktív partíció engedélyezett, betűjele pedig bármi lehet."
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
    "multi": false,
    "explanation": "Minden hexadecimális jegy 4 bit: 00=00000000, 40=01000000, F4=11110100, 43=01000011, 04=00000100, F3=11110011. Összefűzve a 48 bites bináris alak: 000000000100000011110100010000110000010011110011."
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
    "multi": false,
    "explanation": "Az IEEE 802.11 szerint egyetlen hozzáférési pont és a hozzá kapcsolódó kliensek területe a BSS (Basic Service Set, alap szolgáltatáskészlet). Több összekapcsolt BSS alkotja az ESS-t, AP nélküli módban pedig IBSS (ad-hoc) jön létre."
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
    "multi": false,
    "explanation": "A szállítási (Transport, 4.) réteg (pl. TCP) felelős a végpontok közötti megbízható átvitelért, a kapcsolat kialakításáért/lezárásáért, a hibajavításért és az áramlásszabályozásért. A 3. réteg csak csomagot irányít."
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
    "multi": false,
    "explanation": "A multimódusú optikai szál (MMF) nagyobb magátmérőjű (50/62,5 µm), így rövid távon olcsó LED (vagy VCSEL) fényforrás is elég hozzá. A nagy távolságú egymódusú (SMF) szálhoz drágább lézer szükséges."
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
    "multi": false,
    "explanation": "Az operációs rendszer alapfeladata a hardver vezérlése, a folyamatok és a fájlrendszer kezelése. Az adatbázis-kezelés nem rendszermag-funkció, hanem külön alkalmazásszoftverek (DBMS) feladata."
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
    "multi": false,
    "explanation": "Tápegység és CRT monitor javításakor tilos földelt antisztatikus csuklópántot viselni, mert a nagyfeszültségű kondenzátorok miatt életveszélyes áramütést okozhat. A többi ESD-szabály viszont helyes."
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
    "multi": false,
    "explanation": "A B osztály első oktettje 128–191 közé esik (alapértelmezett maszk /16), így a 191.25.0.0 hálózathoz tartozik. Mivel az állomásrész mindkét oktettje 255 (csupa 1-es bit), ez a hálózat szórási címe, nem C osztályú."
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
    "multi": false,
    "explanation": "Az otthoni integrált szolgáltatású útválasztó (ISR / router) egyesíti az útválasztó, NAT, DHCP, tűzfal, switch és gyakran a Wi-Fi hozzáférési pont szerepét. Így osztja meg egyetlen publikus IP-címen az internetet a helyi eszközök között."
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
    "multi": false,
    "explanation": "A visszahurkoló (loopback) adapter az adó (TX) és vevő (RX) érintkezőket fizikailag összeköti. Segítségével tesztelhető, hogy a hálózati kártya vagy aljzat megfelelően képes-e jelet küldeni és visszafogadni."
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
    "multi": false,
    "explanation": "A kábelnet (DOCSIS) koaxiális/HFC kábeltévés hálózaton továbbítja az adatot, nem telefonvonalon. Az analóg modem, az ISDN és a DSL (ADSL/VDSL) mind a hagyományos csavart érpáras telefonvonalat használja."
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
    "multi": false,
    "explanation": "Régi és hagyományos nyomtatók párhuzamos (LPT / IEEE 1284 / Centronics) kábellel csatlakoztathatók a géphez (az USB és a hálózat mellett). Az eSATA tárolókhoz, a PS/2 billentyűzethez/egérhez, a DVI pedig kijelzőkhöz való."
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
    "multi": false,
    "explanation": "A megadott opciók közül a Bluetooth szolgál kis hatótávú, vezeték nélküli helyi kapcsolatra (pl. nyomtató közvetlen elérésére). A GSM és a WiMAX nagy kiterjedésű mobil- és átviteli hálózati szabványok."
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
    "multi": false,
    "explanation": "A koaxiális kábel közös tengelyű rétegekből áll: belső rézér, műanyag szigetelés (dielektrikum), rézfonatú árnyékolás és külső köpeny. Az UTP, STP és ScTP csavart érpárakat tartalmaz."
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
    "multi": false,
    "explanation": "Az ismétlő (repeater) az OSI 1., fizikai rétegében működik: csak felerősíti és regenerálja a nyers elektromos vagy optikai bitjeleket, MAC-címekkel (2. réteg) vagy IP-címekkel (3. réteg) nem foglalkozik."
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
    "multi": false,
    "explanation": "A GPRS (General Packet Radio Service) csomagkapcsolt adatátvitellel bővítette a 2G-s GSM hálózatokat, ezért 2.5G átmeneti szabványnak nevezzük. A GSM 2G, az LTE pedig 4G technológia."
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
    "multi": false,
    "explanation": "A Bluetooth teljesítményosztályai közül a Class 2 (2,5 mW, a legtöbb telefon és fülhallgató) jellemző maximális hatótávja 10 m. A Class 1 kb. 100 m, a Class 3 kb. 1 m távolságot fed le."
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
    "multi": false,
    "explanation": "A SODIMM (Small Outline DIMM) a laptopokhoz tervezett, kisméretű memóriamodul- és foglalat-szabvány. A DIMM asztali gépekben használt, a SIMM és a RIMM pedig elavult korábbi modulformátum."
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
    "multi": false,
    "explanation": "A hardveres nyomtatószerver önálló hálózati eszköz (USB/párhuzamos és LAN/Wi-Fi porttal), amely számítógép közbeiktatása nélkül osztja meg a nyomtatót a LAN-on lévő ügyfelek számára."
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
    "multi": false,
    "explanation": "A 32 bites PC-s processzorarchitektúrát történeti okokból (Intel 8086/386) x86-nak vagy IA-32-nek nevezzük. A 64 bites utasításkészlet-kiterjesztés jelölése ezzel szemben x64 (x86-64)."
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
    "multi": false,
    "explanation": "Az OSI modell protokoll-adategységei (PDU): 1. réteg bitfolyam, 2. (adatkapcsolati) réteg keret (frame), 3. (hálózati) réteg csomag (packet), 4. (szállítási) réteg szegmens (segment)."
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
    "multi": false,
    "explanation": "A klaszter (szektorcsoport) a fájlrendszer legkisebb logikai fájlallokációs egysége, amely egy vagy több egymást követő fizikai szektorból (pl. 4 KB = 8 × 512 B) áll."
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
    "multi": false,
    "explanation": "A 3,5 colos floppymeghajtók tápellátására a kisméretű, 4 tűs Berg (mini-Molex) csatlakozó szolgál (+5 V és +12 V). A normál Molex nagyobb meghajtókhoz, az ATX pedig az alaplaphoz használatos."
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
    "multi": false,
    "explanation": "Ha a működő kapcsolat egyenes kábelt igényelt (eltérő eszközök, pl. PC és switch) és nincs Auto-MDIX, keresztkötésű kábelre cserélve az adó (Tx) érpár az adóra, a vevő (Rx) a vevőre kerül, ezért a kapcsolat megszakad."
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
    "multi": false,
    "explanation": "A CSMA (Carrier Sense Multiple Access, vivőfigyeléses többszörös hozzáférés) közeghozzáférési módszer: az állomások adás előtt figyelik, szabad-e a csatorna. Változatai a CSMA/CD (Ethernet) és a CSMA/CA (Wi-Fi)."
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
    "multi": false,
    "explanation": "Az optikai szál vékony üveg- vagy műanyag magja miatt érzékenyebb a hajlításra és mechanikai sérülésre, mint a rézkábel. Fényalapú átvitele miatt viszont teljesen védett az EMI- és RFI-zavarokkal szemben, és jóval nagyobb sávszélességet nyújt."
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
    "multi": false,
    "explanation": "A hálózatelérési (Network Access) réteg a négyrétegű TCP/IP-modell legalsó rétege. A hétrétegű OSI-modell ehelyett külön fizikai (1.) és adatkapcsolati (2.) réteget tartalmaz, az 5. pedig a viszonyréteg."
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
    "multi": false,
    "explanation": "A 2. rétegbeli Ethernet kapcsoló a beérkező keret cél MAC-címét vizsgálja meg, és a MAC-címtáblája (CAM-tábla) alapján dönti el, melyik porton továbbítsa a keretet. Az IP-címeket a forgalomirányító dolgozza fel."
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
    "multi": false,
    "explanation": "A /24-es maszk (255.255.255.0) mellett a 192.168.1.0 maga a hálózati cím (minden állomásbit 0), így nem adható ki egyetlen interfésznek vagy átjárónak sem; az érvényes tartomány 192.168.1.1 és 192.168.1.254 között van."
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
    "multi": false,
    "explanation": "A forgalomirányító irányítótáblája a cél IP-alhálózatokat (előtag és maszk) rendeli a következő ugrás IP-címéhez és/vagy a kimenő interfészhez. Az IP- és MAC-cím párosokat az ARP-tábla tárolja."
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
    "multi": false,
    "explanation": "Az UDP kapcsolatmentes, nincs háromutas kézfogás, nyugtázás, újraküldés vagy ablakozás, így jóval kisebb a fejléc (8 bájt) és a késleltetés. Ezért időkritikus alkalmazásokhoz (pl. VoIP, élő videó, online játék) ideális."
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
    "multi": false,
    "explanation": "Az SSH alapértelmezett portja a TCP 22. A többi páros hibás: az FTP a 20-as (adat) és 21-es (vezérlés), az SMTP a 25-ös, a Telnet a 23-as, míg a 69-es UDP port a TFTP-hez tartozik."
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
    "multi": false,
    "explanation": "A /27-es maszknál 32 − 27 = 5 hostbit marad, így a blokkméret 2⁵ = 32. A 149.51.28.32/27 alhálózat tartománya .32-től .63-ig tart (a következő hálózat 32 + 32 = .64), tehát a szórási címe 149.51.28.63."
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
    "multi": false,
    "explanation": "A VLAN-ok logikai alhálózatokra, azaz különálló szórási tartományokra bontják a kapcsoló portjait, csökkentve a felesleges broadcast forgalmat. A Frame Relay címek feloldását nem VLAN, hanem az Inverse ARP végzi."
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
    "multi": false,
    "explanation": "Az STP (Spanning Tree Protocol, IEEE 802.1D) a redundáns kapcsolatok közül blokkolja a hurkot okozó portokat, így megakadályozza a szórási viharokat. Az SSH és az SFTP biztonságos távoli elérést, illetve fájlátvitelt nyújt."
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
    "multi": false,
    "explanation": "A tárol és továbbít (store-and-forward) mód a teljes keret beérkezése után FCS (CRC) ellenőrzéssel kiszűri és eldobja a hibás kereteket. A közvetlen mód nem ellenőriz, a töredékmentes csak az első 64 bájtot vizsgálja."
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
    "multi": false,
    "explanation": "Egy hub minden portja egyetlen közös ütközési zónába tartozik, míg a kapcsoló minden portja külön ütközési zónát alkot. A csere után tehát a korábbi 1 helyett portonként egy-egy, összesen több ütközési zóna lesz."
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
    "multi": false,
    "explanation": "A HDLC (High-Level Data Link Control) egy 2. rétegbeli, szinkron soros WAN beágyazási protokoll. A HDMI digitális videó-, a MIDI zenei adat-, a DMI pedig rendszer- vagy hardverinterfész-szabvány."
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
    "multi": false,
    "explanation": "A 48 bites Ethernet MAC-cím első 24 bitje (3 bájtja) az OUI (Organizationally Unique Identifier), amely a gyártót azonosítja az IEEE nyilvántartásában. A második 24 bit a gyártó által kiosztott egyedi azonosító."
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
    "multi": false,
    "explanation": "A RIPv2 távolságvektor-alapú protokollként kizárólag az ugrásszámot (hop count) használja metrikának, legfeljebb 15 ugrásig (16 már elérhetetlen). A sávszélességet és késleltetést a fejlettebb protokollok (pl. OSPF, EIGRP) figyelik."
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
    "multi": false,
    "explanation": "Az IPv6 protokollban nem létezik szórásos (broadcast) címzés, szerepét a csoportos (multicast) vette át. Az ff02::1 a helyi hálózat minden csomópontját elérő multicast, a fe80::1 pedig link-local unicast cím."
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
    "multi": false,
    "explanation": "A MAC-cím elárasztás (CAM table overflow) hamis forráscímekkel megtölti a kapcsoló MAC-tábláját, ezért a portbiztonság (port security) korlátozza a portonként megtanulható dinamikus MAC-címek maximális számát."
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
    "multi": false,
    "explanation": "A lebegő (floating) statikus útvonal tartalékútvonalként szolgál: az alapértelmezett 1 helyett az elsődleges útvonalnál nagyobb adminisztratív távolságot kap, így csak annak kiesésekor kerül be az irányítótáblába."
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
    "multi": false,
    "explanation": "Az SSID szórásának tiltása nem helyettesíti a titkosítást vagy a hitelesítést, mivel a hálózat neve a csatlakozási (probe, association) keretekben nyílt szövegként továbbra is lehallgatható, így nem egyenértékű a WPA2 védelemmel."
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
    "multi": false,
    "explanation": "Az U (rack unit) a szabványos 19 hüvelykes rackszekrényekbe szerelhető eszközök magasságának egysége (1U = 1,75 hüvelyk, azaz 44,45 mm). A 2U tehát az eszköz fizikai méretét, pontosan 88,9 mm-es magasságát jelzi."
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
    "multi": false,
    "explanation": "Az RFC 2131 szabvány szerinti DHCP-üzenetek között szerepel a DHCPDISCOVER, DHCPOFFER, DHCPREQUEST, DHCPACK, DHCPNAK, DHCPDECLINE, DHCPRELEASE és DHCPINFORM. DHCPDENY nevű üzenet nem létezik."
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
    "multi": false,
    "explanation": "Az R = ρ·l/A képletben a kör keresztmetszete A = d²·π/4, így kétszeres átmérő esetén A a 2² = 4-szeresére nő. Azonos anyag és hossz mellett az ellenállás ezért a negyedére (R/4) csökken."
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
    "multi": true,
    "explanation": "A Wheatstone-híd akkor kiegyenlített, ha a két ág közti feszültség nulla, vagyis mindkét feszültségosztó azonos arányban oszt (R₁/R₂ = R₃/R₄). Ez nem követeli meg, hogy az ellenállások egyformák legyenek."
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
    "multi": false,
    "explanation": "A Coulomb-törvény szerint F = k·Q₁·Q₂/r², ahol k ≈ 9·10⁹ N·m²/C² és 1 As = 1 C. Behelyettesítve F = 9·10⁹·(1·1)/1² = 9·10⁹ N (az opció 9.109 alakja a felső index kisimulása miatti 9·10⁹ N)."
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
    "multi": false,
    "explanation": "Az admittancia (Y = 1/Z = G + jB, egysége siemens, S) az impedancia reciproka, vagyis a váltakozó áramú komplex vezetőképesség. Nem azonos a tisztán ohmos vezetőképességgel (G, konduktancia)."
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
    "multi": false,
    "explanation": "A soros RC kapcsolás határfrekvenciája fh = 1/(2πRC). Behelyettesítve: 1/(2π · 3200 Ω · 100·10⁻⁹ F) ≈ 497,4 Hz, ami kerekítve 500 Hz."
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
    "multi": true,
    "explanation": "Tekercs jósági tényezője Q = ωL/R, amely egyenlő a meddő és a veszteségi teljesítmény arányával (I²X_L / I²R), valamint a fáziseltolás tangensével (tan φ = X_L/R)."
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
    "multi": false,
    "explanation": "Az USB 2.0 (Hi-Speed) szabvány elméleti maximális jelátviteli sebessége 480 Mbit/s (60 MB/s). Összehasonlításképp az USB 1.1 legfeljebb 12 Mbit/s, az USB 3.0 pedig 5 Gbit/s sebességre képes."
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
    "multi": false,
    "explanation": "A RAID 0+1 kombinálja a csíkozást (RAID 0) és a tükrözést (RAID 1), így egyszerre növeli a sebességet és biztosít hibatűrést (redundanciát). Megvalósításához legalább 4 merevlemez szükséges."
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
    "multi": false,
    "explanation": "A telefonon történő megtévesztés és jelszókicsalás a pszichológiai manipulációra épülő social engineering (társadalmi mérnökség, konkrétan vishing). A DDoS túlterhelés, a SPAM kéretlen levél, a phishing főként elektronikus üzenetes csalás."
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
    "multi": false,
    "explanation": "A UAC (User Account Control, felhasználói fiókok felügyelete) megakadályozza a programok észrevétlen emelt jogú futását: rendszergazdai jogosultság igénylésekor jóváhagyási ablakkal figyelmezteti a felhasználót."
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
    "multi": false,
    "explanation": "A 169.254.0.0/16 (RFC 3927) tartomány az APIPA (Automatic Private IP Addressing) helyi kapcsolatú címtartománya. Az ügyfél automatikusan innen oszt magának IP-címet, ha nem ér el DHCP-kiszolgálót."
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
    "multi": false,
    "explanation": "Az USB (Universal Serial Bus) üzem közben is csatlakoztatható, szabványos külső perifériacsatlakozó. Ezzel szemben az IDE adatkábel és a Berg tápcsatlakozó kizárólag a gépházon belüli belső csatlakozó."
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
    "multi": false,
    "explanation": "A rendszerindítási (boot) sorrendet az alaplap firmware-ének beállításaiban, vagyis a BIOS (illetve UEFI) menüjében adhatjuk meg. A POST csak az öntesztet végzi, a Vezérlőpult és az Eszközkezelő pedig már az operációs rendszer része."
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
    "multi": false,
    "explanation": "A féreg (worm) hálózati sebezhetőségeket kihasználva, gazdaprogram és felhasználói beavatkozás nélkül képes önállóan terjedni. A vírus futtatható gazdafájlhoz kötődik, a trójai pedig hasznos programnak álcázza magát."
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
    "multi": false,
    "explanation": "Hagyományos MBR partíciós táblán egyszerre legfeljebb 1 aktív partíció jelölhető ki egy fizikai lemezen. Így a BIOS indításkor egyértelműen tudja, melyik elsődleges partícióról kell betöltenie a rendszerindítót."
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
    "multi": false,
    "explanation": "A tintasugaras nyomtatók termikus vagy piezoelektromos fúvókákkal juttatják a tintacseppeket a papírra. Az égetőmű (fixáló) a lézernyomtatók eleme, több indigós példányt pedig a mátrixnyomtatók készítenek."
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
    "multi": false,
    "explanation": "Merevlemezen (HDD) az idővel szétszórt fájlrészek növelik a fej pozicionálási idejét. A töredezettségmentesítő összefüggő területekre rendezi a klasztereket, így adatvesztés nélkül gyorsítja az olvasást és az írást."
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
    "multi": false,
    "explanation": "Hexadecimálisból binárisba minden számjegy 4 bitre bontható: B₁₆ = 11₁₀ = 1011₂, 2₁₆ = 2₁₀ = 0010₂. Összefűzve a B2₁₆ érték 8 bites bináris alakja 10110010₂ (decimálisan 178₁₀)."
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
    "multi": false,
    "explanation": "Az SSD (Solid-State Drive) mozgó alkatrész nélküli, NAND flash félvezető memóriacellákra épülő háttértár. A HDD és az FDD mágneses, a DVD pedig optikai adathordozó."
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
    "multi": false,
    "explanation": "A processzor órajelét hertzben, jellemzően gigahertzben (GHz = 10⁹ ciklus/s) adjuk meg. A DPI a felbontás, a Gbps az adatátviteli sebesség mértékegysége, az FSB pedig egy síntípus."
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
    "multi": false,
    "explanation": "Egy 64 bites (8 B) DDR3-1333 modul valós elméleti sávszélessége 1333 MT/s × 8 B = 10 664 MB/s (≈ 10,67 GB/s, PC3-10600). Egyik opció sem helyes; a vizsgakulcs a 1667 MB/s értéket jelöli meg (feltehetően 1333 × 10 / 8 téves számításból)."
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
    "multi": false,
    "explanation": "A BD-RE (Blu-ray Disc Recordable Erasable) jelöli az újraírható Blu-ray lemezt. A BD-R csak egyszer írható, a DVD-nél megszokott -RW vagy +RW jelölést pedig a Blu-ray szabvány nem használja."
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
    "multi": false,
    "explanation": "Az OLED (Organic Light-Emitting Diode) kijelzőben szerves vegyület réteg bocsát ki fényt elektromos áram hatására, külön háttérvilágítás nélkül. A CRT elektronágyúval, a plazma gázkisüléssel, a DLP mikrotükrökkel működik."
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
    "multi": false,
    "explanation": "Az optikai kábel elektromos áram helyett fényimpulzusokkal továbbítja az adatokat üveg- vagy műanyagszálban. Ezért teljesen érzéketlen az elektromágneses zavarásra (EMI/RFI), ellentétben a réz alapú kábelekkel."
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
    "multi": false,
    "explanation": "Az Android nyílt forráskódú, Linux-kernelre és az AOSP projektre épülő mobil operációs rendszer. Ezzel szemben az Apple iOS és a Microsoft Windows Phone zárt forráskódú rendszerek."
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
    "multi": false,
    "explanation": "A SODIMM (Small Outline DIMM) az asztali DIMM moduloknál jóval rövidebb kivitelű memória, amelyet kifejezetten laptopok és kis méretű gépek helytakarékos foglalataiba terveztek."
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
    "multi": false,
    "explanation": "Videokártya vásárlásakor a fizikai és villamos kompatibilitás alapfeltétele a megfelelő alaplapi bővítőhely (pl. PCIe x16). Eltérő csatlakozó esetén a kártya egyáltalán nem szerelhető be a gépbe."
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
    "multi": false,
    "explanation": "A Windows 7 alapértelmezett fájlrendszere az NTFS, amely támogatja a 4 GB feletti fájlokat, a naplózást, a jogosultságokat (ACL) és a titkosítást. A FAT32/exFAT ezekből kevesebbet tud, az ext4 pedig Linux fájlrendszer."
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
    "multi": false,
    "explanation": "Az IEEE 802.3i (10Base-T) szabványú, 10 Mbit/s-os csavart érpáras Ethernet hálózat magában foglalja a passzív kábeleket és RJ-45 csatlakozókat, az aktív ismétlőket/hubokat, valamint a kábelrendező elemeket is."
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
    "multi": false,
    "explanation": "Auto-MDIX nélkül azonos típusú eszközök (például két kapcsoló vagy két PC) között keresztkötésű (crossover) kábel kell, hogy az adó (Tx) érpár a másik vevő (Rx) párjára csatlakozzon. A PC–switch és router–hub egyenes, a konzol fordított (rollover) kábelt kér."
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
    "multi": false,
    "explanation": "A CSMA/CD állomás ütközés észlelésekor azonnal abbahagyja az adást (zavaró jam jel küldésével), majd véletlenszerű időt (binary exponential backoff) vár az újrapróbálkozás előtt, hogy csökkentse az ismételt ütközés esélyét."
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
    "multi": false,
    "explanation": "A 100BASE-TX (Fast Ethernet) full duplex módban is két csavart érpárt használ az RJ-45 csatlakozón: az 1–2-es és a 3–6-os érintkezőket (egyik adásra, másik vételre). Mind a négy érpárra az 1000BASE-T (Gigabit Ethernet) esetén van szükség."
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
    "multi": false,
    "explanation": "A szállítási (Transport) réteg mind az OSI, mind a TCP/IP modellben ugyanazzal a névvel és szereppel bír: a végpontok közötti adatátvitelt és portszámokkal való azonosítást látja el (TCP, UDP). Az alkalmazási réteg csak névben egyezik."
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
    "multi": false,
    "explanation": "A munkaállomás a maszk alapján dönti el, hogy a cél IP-cím saját alhálózatban van-e: helyi célhoz közvetlenül, ARP segítségével küld keretet. Az alapértelmezett átjáróra (routerre) csak alhálózaton kívüli cél esetén van szükség."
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
    "multi": false,
    "explanation": "Az osztályalapú IPv4-címzésben a D osztály (224.0.0.0–239.255.255.255, első bitjei: 1110) szolgál csoportcímzésre (multicast). Az A, B és C osztály egyedi (unicast) címeket, az E osztály kísérleti tartományt tartalmaz."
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
    "multi": false,
    "explanation": "A router irányítótáblája a cél IP-alhálózatokat és a hozzájuk tartozó továbbítási irányt (következő ugrás IP-címe és/vagy kimenő interfész) tárolja. MAC–IP párok az ARP-táblában, MAC–port párok pedig a kapcsoló MAC-táblájában szerepelnek."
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
    "multi": false,
    "explanation": "Mind a TCP, mind az UDP a szállítási rétegben forrás- és célportszámokkal azonosítja az alkalmazásokat (multiplexelés). A háromfázisú kézfogás, az ablakozás és az újraküldés kizárólag a kapcsolat-orientált TCP jellemzői."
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
    "multi": false,
    "explanation": "A DNS (Domain Name System, UDP/TCP 53-as port) alkalmazási rétegbeli protokoll, amely domainneveket fordít IP-címekre. A TCP a szállítási (4.), a HDLC az adatkapcsolati (2.) réteg része, az ARP pedig a 2. és 3. réteg között működik."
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
    "multi": false,
    "explanation": "A /27-es maszknál 32 − 27 = 5 hostbit marad, így a blokkméret 2⁵ = 32. A 90 az 192.168.127.64-es alhálózatba esik (következő hálózat: .96), ezért a szórási cím 96 − 1 = 95, vagyis 192.168.127.95."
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
    "multi": false,
    "explanation": "A nemfelejtő flash memória őrzi kikapcsolt állapotban a Cisco IOS operációs rendszer képfájlját. Az NVRAM az indítókonfigurációt (startup-config), a RAM a futó konfigurációt, a ROM pedig az indítókódot (POST, ROMMON) tárolja."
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
    "multi": false,
    "explanation": "A VLAN (Virtual LAN) logikailag elkülönített szórási tartományokra (broadcast domain) bontja a kapcsoló portjait. Így a szórási forgalom csak az adott VLAN-on belül terjed, ami csökkenti a terhelést és javítja a biztonságot."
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
    "multi": false,
    "explanation": "Az STP (Spanning Tree Protocol, IEEE 802.1D) a redundáns linkek logikai blokkolásával megszünteti a 2. rétegbeli hurkokat, megakadályozva a szórási viharokat. A VTP VLAN-adatbázist szinkronizál, az SNMP felügyel, a CDP szomszédokat derít fel."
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
    "multi": false,
    "explanation": "A kapcsolók három szabványos továbbítási módja a tárol és továbbít (store-and-forward), a töredékmentes (fragment-free) és a közvetlen (cut-through) kapcsolás. Prioritásos kapcsolási mód nem létezik."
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
    "multi": false,
    "explanation": "A hub összes portja egyetlen közös ütközési zónába (collision domain) esik, míg a kapcsoló minden portja külön ütközési zónát képez. Ezért egy N portos hub cseréje kapcsolóra 1-ről N-re növeli az ütközési zónák számát."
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
    "multi": false,
    "explanation": "A CHAP háromlépéses kérdés-felelet eljárást és MD5 kivonatot használ véletlen kihívásértékkel, így nem küld nyílt jelszót és véd a visszajátszás ellen. A PAP ezzel szemben nyílt szövegként továbbítja a hitelesítő adatokat."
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
    "multi": false,
    "explanation": "A WPA (Wi-Fi Protected Access) a vezeték nélküli hálózatok hitelesítési és titkosítási biztonsági szabványa. A WAP hozzáférési pontot (vagy régi mobilprotokollt), a PAN személyi hálózatot, a VTP pedig VLAN-szinkronizációs protokollt jelent."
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
    "multi": false,
    "explanation": "Az OUI (Organizationally Unique Identifier) a 48 bites MAC-cím első 24 bitje (6 hexadecimális jegye), amelyet az IEEE oszt ki a gyártónak. A hátralévő 24 bit a gyártó által adott egyedi eszközazonosító."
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
    "multi": false,
    "explanation": "Egy Cisco 802.1Q trönkport alapbeállítás szerint minden VLAN (1–4094) forgalmát továbbítja. Trönköt a DTP egyeztet (nem a VTP), egy trönkön csak egy natív VLAN lehet, és az adat + hang VLAN páros az access port jellemzője."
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
    "multi": false,
    "explanation": "A trójai program hasznos vagy ártalmatlan alkalmazásnak álcázza magát, ezért a felhasználó maga futtatja vagy telepíti. A féreg ezzel szemben felhasználói közreműködés nélkül, hálózaton keresztül terjed."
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
    "multi": false,
    "explanation": "A különböző VLAN-ok külön szórási tartományok és általában külön IP-alhálózatok, így 2. rétegbeli eszközzel elkülönülnek. A köztük lévő adatátvitelhez 3. rétegbeli forgalomirányítás (router vagy Layer 3 switch) szükséges."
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
    "multi": false,
    "explanation": "Az FE80::/10 tartomány az IPv6 link-local címeié, amelyek csak az adott helyi szegmensen érvényesek és a router nem továbbítja őket. A localhost cím az ::1, a csoportcímek pedig az FF00::/8 tartományba esnek."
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
    "multi": false,
    "explanation": "Tízes számrendszerben: 255₁₀ = FF₁₆ (nem 100₁₆ = 256), 11001000₂ = 200₁₀, 1010000₂ = 80₁₀ < 70₁₆ = 112₁₀ (ez igaz!), míg DD₁₆ = 13·16 + 13 = 221₁₀, így 222₁₀ > DD₁₆. A megadott kulcs (222₁₀ < DD₁₆) hibás; matematikailag a 1010000₂ < 70₁₆ állítás igaz."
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
    "multi": false,
    "explanation": "A firmware a hardver nemfelejtő memóriájába (ROM, flash) beégetett alacsony szintű program, amely az eszköz alapvető működését vezérli (pl. BIOS/UEFI). A forráskódot fordító segédprogram a compiler."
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
    "multi": false,
    "explanation": "A 1010₂ bináris szám értéke 1×8 + 0×4 + 1×2 + 0×1 = 10₁₀, így a különbség 200 − 10 = 190₁₀. Hexadecimálisan 190 = 11×16 + 14, ahol 11 = B és 14 = E, tehát az eredmény BE₁₆."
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
    "multi": false,
    "explanation": "Az adatok és a rajtuk végzett műveletek zárt rendszere az adattípus (vagy objektumorientált osztály) fogalma, nem az algoritmusé. Az algoritmus nyelvtől független, véges lépéssorozat, amely egyértelmű utasításokkal ad eredményt."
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
    "multi": false,
    "explanation": "Az első elemet a mögötte lévőkkel összehasonlító módszer valójában cserés rendezés, amelyet régebbi tananyagok buborékrendezésként is említettek (a klasszikus változat szomszédos elemeket cserél). Az első opció rekurzív oszd meg és uralkodj, a negyedik minimumkiválasztás."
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
    "multi": false,
    "explanation": "Behelyettesítve: A xor C = 0, negáltja 1, így D or 1 = 0 or 1 = 1. A jobb oldalon B or C = 0, negáltja 1, ezért A and 1 = 0 and 1 = 0, a teljes kifejezés pedig 1 xor 0 = 1."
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
    "multi": false,
    "explanation": "Minden hexadecimális számjegy 4 bitet képvisel: 0 = 0000, 3 = 0011, 4 = 0100, F = 1111. Bájtonként átváltva: 00→0000 0000, 40→0100 0000, F4→1111 0100, 43→0100 0011, 04→0000 0100, F3→1111 0011."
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
    "multi": false,
    "explanation": "A ciklus minden lépésben megfelezi a [E, V] keresési tartományt az I = (E+V) div 2 középső indexszel, csökkenő sorrendben rendezett tömbben elvetve az egyik felet. Ez a bináris (logaritmikus) keresés, amelynek lépésszáma O(log n)."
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
    "multi": false,
    "explanation": "MS Accessben az érvényességi szöveg (Validation Text) akkor jelenik meg, ha a bevitt adat megsérti az érvényességi szabályt. A táblakészítő lekérdezés másik adatbázisba is hozhat létre táblát, a frissítés SQL parancsa pedig az UPDATE, nem a MODIFY."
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
    "multi": false,
    "explanation": "A logikai alapműveletek közül a NOT (tagadás) elsőrendű (unáris, egyoperandusú) művelet, mivel egyetlen logikai változót invertál. Az AND, OR és XOR másodrendű (kétoperandusú) műveletek."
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
    "multi": false,
    "explanation": "SQL-ben a WHERE záradék szűri ki a feltételnek megfelelő sorokat. A SELECT adatlekérdezésre való (törlésre a DELETE), az ORDER BY sorba rendez (csoportosításra a GROUP BY), frissítésre pedig az UPDATE szolgál (FRESS nem létezik)."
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
    "multi": false,
    "explanation": "A WHERE ágban a <= 3000 a 3000 Ft-ot is beleérti, a <> \"Győr\" kizárja Győrt, a fiú=Yes pedig a nemet szűri. Az ORDER BY ösztöndíj alapértelmezetten növekvő sorrendbe (ASC) rendezi a találatokat."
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
    "multi": false,
    "explanation": "A C# a Microsoft által fejlesztett, .NET alapú, széles körben használt objektumorientált programozási nyelv. A többi opció (Forcom, C% és a mínuszos C-változat) ebben a tananyagban nem elismert, illetve kitalált elnevezés."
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
    "multi": false,
    "explanation": "A while (r <= 0 || r > 10) feltétel miatt csak 0 < r ≤ 10 (maximum 10) sugarat fogad el a program. Ezután kiszámítja és kiírja a gömb felszínét (A = 4·r²·π) és térfogatát (V = 4·r³·π / 3)."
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
    "multi": false,
    "explanation": "Relációs adatbázisban egy táblán belül minden mező (oszlop) nevének egyedinek kell lennie az egyértelmű hivatkozás miatt. A kapcsolómezős összekötés, több kapcsolat és az UPDATE adatváltoztató hatása mind valós."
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
    "multi": false,
    "explanation": "Az informatika a 2-es (bináris), 8-as (oktális) és 16-os (hexadecimális) számrendszert használja, mivel alapjuk kettőhatvány és jól illeszkedik a bitekhez. Az 5-ös (pentális) számrendszert nem használja."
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
    "multi": false,
    "explanation": "Az összegzés, a minimum-maximum keresés és az átlagszámítás egyszerű sorozatfeldolgozási feladatok, míg a prímtényezős felbontás ettől eltérő oszthatósági algoritmust igényel (az eredeti algoritmusábra itt hiányzik)."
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
    "multi": false,
    "explanation": "A HTML (HyperText Markup Language) weboldalak szerkezetének és tartalmának leírására szolgáló jelölőnyelv. Stíluslapokat a CSS hoz létre, a v.7.2 pedig kitalált verziószám (a szabvány a HTML Living Standard / HTML5)."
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
    "multi": false,
    "explanation": "A virtuális metódus polimorfizmust és késői (dinamikus) kötést biztosít: tényleges címe futási időben dől el az objektum valós típusa alapján. A statikus kötésű metódusok címe már fordítási időben feloldódik."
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
    "multi": false,
    "explanation": "A lebegőpontos szám, a logikai érték és az iskolai tananyagban gyakran ide sorolt karakterlánc helyett a racionális szám (tört számláló-nevező pár) nem beépített elemi adattípus a szokásos programozási nyelvekben."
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
    "multi": false,
    "explanation": "A hivatkozási integritást biztosító idegenkulcs-kényszer (FOREIGN KEY constraint) ON DELETE CASCADE opcióval eléri, hogy egy szülőrekord törlésekor a másik tábla kapcsolódó rekordjai is automatikusan törlődjenek."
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
    "multi": false,
    "explanation": "Az index rendezett keresőstruktúrát (pl. B-fát) épít fel a kiválasztott oszlopokon, így gyorsítja a lekérdezések keresését és szűrését. A redundanciát nem csökkenti, és extra tárhelyet foglal, nem kisebb méretet ad."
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
    "multi": false,
    "explanation": "A GROUP BY Szállítókód szállítónként képez csoportot, az Avg(Egységár) kiszámítja az átlagot, a HAVING pedig az 5000 Ft feletti átlagú szállítókra szűr. A terméknevek nem is szerepelnek a SELECT listában."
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
    "multi": true,
    "explanation": "SQL-ben a NULL hiányzó vagy ismeretlen értéket jelöl: nem egyenlő sem a 0 számmal, sem az üres karakterlánccal, így a 2. állítás igaz. A 4. állítás tévesen azonosítja a NULL-t a nulla hosszú mezővel, ezért a kétválaszos kulcs ellentmondásos."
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
    "multi": false,
    "explanation": "Kiegyenlített Wheatstone-hídban a két osztólánc közti feszültség nulla, vagyis R₁/R₂ = R₃/R₄. Keresztbe szorozva R₁·R₄ = R₂·R₃ adódik, tehát a szemközti ágak ellenállásainak szorzata egyezik meg."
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
    "multi": false,
    "explanation": "Párhuzamos kapcsolásnál a vezetőképességek adódnak össze: 1/R_e = 1/R₁ + 1/R₂ + …, ami mindig nagyobb a legnagyobb tag reciprokánál. Így az eredő ellenállás kisebb a legkisebb résztvevő ellenállásnál."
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
    "multi": false,
    "explanation": "A fajlagos ellenállás (ρ = R·A/l, SI-egysége Ω·m) anyagi állandó: számszerűen egy egységnyi hosszúságú és egységnyi keresztmetszetű darab ellenállását adja meg."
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
    "multi": false,
    "explanation": "Sorosan kapcsolt kondenzátoroknál a reciprokok adódnak össze: 1/C_e = 1/3 + 1/3 + 1/3 = 1 nF⁻¹, ezért C_e = 1 nF. Egyforma értékeknél egyszerűen C_e = C / n = 3 nF / 3 = 1 nF."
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
    "multi": false,
    "explanation": "A tekercs induktivitása L = μ₀·μr·N²·A / l, tehát négyzetesen arányos a menetszámmal (N). Ha N a kétszeresére nő, L a 2² = 4-szeresére emelkedik."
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
    "multi": true,
    "explanation": "Az impedancia (Z = R + jX = 1/Y) a váltakozó áramú áramkör teljes áramkorlátozó hatása, amely a rezisztenciát (R) és a reaktanciát (X) együtt foglalja magában, és az admittancia reciproka. A veszteségmentes hatás önmagában a reaktancia."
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
    "multi": true,
    "explanation": "Soros RC tag határfrekvenciáján (−3 dB-es pont) a kapacitív reaktancia megegyezik az ellenállással: XC = R. Ebből 1/(2πfhC) = R, vagyis fh = 1/(2πRC), az impedancia nagysága pedig ekkor √2·R (nem R)."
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
    "multi": true,
    "explanation": "Párhuzamos RLC körben rezonancián az induktív és kapacitív ágak áramai kioltják egymást, így a meddő vezetés nulla. Ezért a kör impedanciája ekkor maximális értékű, és pontosan megegyezik az R ohmos ellenállással."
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
    "multi": true,
    "explanation": "Virtuális gépeknél minden vendégrendszer külön memóriát és processzoridőt igényel, ezért a nagy RAM-kapacitás és a megfelelő (virtualizációt támogató, többmagos) CPU a legfontosabb. A grafikus kártya jellemzően másodlagos szempont."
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
    "multi": true,
    "explanation": "A szubsztraktív (kivonó) színkeverést a nyomdaipar alkalmazza CMYK (cián, bíbor, sárga, fekete) alapszínekkel. A többi négy állítás az additív (RGB, monitoros) modellre utal, vagy hibás alapszíneket (türkizkék, kék) sorol fel."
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
    "multi": true,
    "explanation": "A RAID 0+1 (csíkozott tükrözés) és a RAID 1+0 (tükrözött csíkozás) szabványos, kombinált tömbszintek. A RAID 1+2 és a RAID 3+4 nem létező, mesterségesen kitalált kombinációk."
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
    "multi": false,
    "explanation": "A Windows 7 Starter Edition kizárólag 32 bites (x86) kiadásban jelent meg, így nem készült belőle natív 64 bites (x64) változat. A Windows 7 Ultimate és a Windows 8.1 már 64 bites kiadásban is támogatja az x64 architektúrát."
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
    "multi": true,
    "explanation": "A CAD/CAM tervezőszoftverek nagy 3D modellekkel és számításokkal dolgoznak, ezért elsősorban nagy méretű operatív tárra és dedikált grafikus kártyára van szükségük. A hangkártya vagy a konkrét kimenet típusa nem kritikus."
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
    "multi": false,
    "explanation": "Bár a hívó nem látja a munkatársat, a testtartás, a mosoly és a feszültség közvetlenül befolyásolja a hangszínt, a tempót és a légzést. Ezeket a paralingvisztikai jeleket telefonon keresztül is tisztán érzékeli az ügyfél."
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
    "multi": false,
    "explanation": "Az első szintű (Helpdesk / Tier 1) technikus az alapvető hibákat kezeli és továbbítja az összetettebb ügyeket. Nála a stabil informatikai alapok, a jó kommunikáció és a megbízható nyelvtudás a fő elvárás, nem a CCNP szintű minősítés."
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
    "multi": true,
    "explanation": "A Ping of Death (halálos ping) a 65 535 bájtos IPv4-korlátot meghaladó ICMP Echo Request csomaggal bénít le sebezhető rendszereket. A 4. opció viszont automatizált gépkeresést ír le; a kulcsban a „3.” alpontszám félreolvasása lehet."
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
    "multi": false,
    "explanation": "A rendszeres, 3-5 perc terhelés után jelentkező lefagyás tipikusan a CPU túlmelegedésére utal (pl. hibás hűtőventilátor, beszáradt hővezető paszta), amikor a termikus védelem leállítja vagy lefagyasztja a gépet."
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
    "multi": false,
    "explanation": "Az operációs rendszer eseménynaplója (Event Viewer) időbélyeggel és azonosítóval rögzíti a rendszer-, alkalmazás- és biztonsági hibákat, figyelmeztetéseket. Ezek a bejegyzések segítik a hibakeresést és az okok utólagos feltárását."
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
    "multi": true,
    "explanation": "Sűrített levegős tisztításkor rögzíteni kell a ventilátor lapátjait, hogy ne pörögjenek túl és ne sérüljön a csapágy (visszatermelt feszültség ellen is véd). A kulcs itt ellentmondásos, mert a szabad forgás segítését is megjelöli."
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
    "multi": true,
    "explanation": "A felsoroltak közül kizárólag a WEP vezeték nélküli biztonsági szabvány. A WAP csapda (hozzáférési pont vagy régi mobilprotokoll, nem a WPA biztonsági protokoll), a VLAN és a VTP pedig vezetékes kapcsolói, 2. rétegbeli fogalmak."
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
    "multi": true,
    "explanation": "Egy C osztályú /24-es hálózatból 8 = 2³ egyenlő alhálózathoz 3 hostbitet kell kölcsönkérni, így a prefix 24 + 3 = /27 lesz. Az utolsó oktett 11100000₂ = 128 + 64 + 32 = 224, tehát a /27 és a 255.255.255.224 azonos maszkot jelöl."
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
    "multi": false,
    "explanation": "A konzolkapcsolat sávon kívüli (out-of-band), soros vonalon történő elérés, ezért nem kell hozzá IP-cím, Telnet vagy SSH. A terminálprogramban a port mellett a helyes átviteli paramétereket (alapértelmezetten 9600 bit/s, 8N1) kell megadni."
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
    "multi": false,
    "explanation": "Egy IPv6-címben a dupla kettőspont (::) legfeljebb egyszer szerepelhet a csupa nulla blokkok rövidítésére, mert két helyen használva nem egyértelmű, hová hány 0000 csoport kerül. A blokkon belüli kezdő nullák elhagyása csak opcionális."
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
    "multi": false,
    "explanation": "Az EUI-64 eljárás a 48 bites MAC-címből hoz létre 64 bites IPv6 interfész-azonosítót: kettévágja a MAC-címet, közé szúrja az FFFE értéket, és invertálja a 7. (U/L) bitet."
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
    "multi": false,
    "explanation": "A VTP (VLAN Trunking Protocol) segítségével a Cisco kapcsolók automatikusan szinkronizálják a VLAN-információkat. Az STP hurkokat előz meg, a CDP szomszédos Cisco eszközöket derít fel, a RIP pedig útválasztó protokoll."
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
    "multi": false,
    "explanation": "Az Ethernet kapcsolók három szabványos továbbítási módja a tárol és továbbít (store-and-forward), a közvetlen (cut-through) és a töredékmentes (fragment-free, első 64 bájt ellenőrzése). Prioritásos kapcsolási mód nem létezik."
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
    "multi": true,
    "explanation": "Az ARP feladata kizárólag az ismert IPv4-címhez tartozó MAC-cím feloldása (3. opció). MAC-ből IP-t a RARP, hostnévből IP-t a DNS ad, a kapcsolóport-hozzárendelést pedig a switch saját MAC-táblája végzi."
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
    "multi": false,
    "explanation": "A 2. rétegbeli kapcsoló a beérkező keret forrás MAC-címét és érkezési portját tárolja el a MAC-táblában (tanulás), IP-címeket nem vizsgál. Elárasztani minden egyéb portra csak ismeretlen cél MAC-cím esetén szokott."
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
    "multi": false,
    "explanation": "Az adminisztratív távolság (AD) egy 0 és 255 közötti szám, amely az útvonaltanuló protokoll megbízhatóságát rangsorolja (pl. közvetlen: 0, statikus: 1, OSPF: 110, RIP: 120). A router a kisebb AD-értékű forrást részesíti előnyben; a sebesség és ugrásszám metrika."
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
    "multi": false,
    "explanation": "A szabványos 19 colos (482,6 mm) rackméret a szekrénybe építhető eszközök (szerverek, kapcsolók, patch panelek) szélességét adja meg. A magasságot nem colban, hanem rackegységben (U, ahol 1U = 44,45 mm) mérik."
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
    "multi": false,
    "explanation": "A TCP/IP modell alkalmazási rétege összevonja az OSI modell felső három rétegét (alkalmazási, megjelenítési, viszonyréteg), így a neve megegyezik, de a funkcióköre tágabb. A szállítási rétegnek a neve és feladata is azonos."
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
    "multi": true,
    "explanation": "A MAC-cím szűrés nem titkosít és nem számításigényes, ráadásul a lehallgatott MAC-cím könnyen hamisítható (spoofing). Emellett nem központilag menedzselhető (külön kell karbantartani az AP-n), ami vendéghálózaton nehezen kezelhető."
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
    "multi": false,
    "explanation": "A kód 2-től növekvő osztóval osztja el a számot mindaddig, amíg maradék nulla, és minden sikeres osztónál kiírja azt. Mivel a kisebb prímtényezőket előbb teljesen kimeríti, összetett osztót sosem ír ki, így prímtényezős felbontást végez."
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
    "multi": false,
    "explanation": "A compiler (fordítóprogram) a magas szintű forráskódot előre lefordítja gépi vagy köztes kódra. Ezzel szemben az interpreter futás közben értelmezi a kódot, a hibaszűrés pedig csak a fordítás mellékterméke."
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
    "multi": false,
    "explanation": "Használat előtt a változót inicializálni kell (1), az állandó (konstans) csak egyszer kap értéket (3). A szelektor értékétől függő többágú elágazás a többszörös szelekció (2), a kétágú feltételes elágazás a kétszeres szelekció (4)."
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
    "multi": false,
    "explanation": "A két operandus a 170 (10101010₂) és a 85 (01010101₂), amelyek bitenként pontosan egymás ellentétei. Egyetlen helyiértéken sem áll két 1-es bit egyszerre, így a bitenkénti AND eredménye 00000000₂ = 0."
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
    "multi": false,
    "explanation": "Egy bájt 8 bit, ami 2⁸ = 256 értéket kódol. Kettes komplemens előjeles ábrázolásban a tartomány −2⁷-től 2⁷ − 1-ig, azaz −128-tól 127-ig tart; a 0..255 az előjel nélküli értékkészlet."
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
    "multi": true,
    "explanation": "A buborékos rendezés mindig két szomszédos elemet hasonlít össze és cserél fel (4. opció). Az 1. állítás a minimumkiválasztásos, a 3. a rekurzív szétosztó rendezést (pl. összefésüléses), a 2. pedig hibás leírást ad, így ez a három nem igaz rá."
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
    "multi": false,
    "explanation": "A verem (stack) LIFO (Last In, First Out) elvű adatszerkezet, ahol mindig a legutoljára berakott elem vehető ki először. Ezzel szemben a FIFO (First In, First Out) a sor (queue) működési elve."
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
    "multi": false,
    "explanation": "A 3. normálforma (3NF) zárja ki a tranzitív függőségeket: egyetlen nem-kulcs oszlop sem függhet másik nem-kulcs oszloptól, csak közvetlenül a kulcstól. Az 1NF az atomi mezőket, a 2NF a részleges függőségek megszüntetését követeli meg."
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
    "multi": false,
    "explanation": "SQL-ben a származtatott mezőt a SELECT utasításban számoljuk ki és az AS kulcsszóval nevezzük el (ha az AFA oszlop a szorzószámot tárolja). Az UPDATE a tábla adatait módosítaná, nem listázna, a SELECT Brutto_Ar = alak pedig hibás szintaxis."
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
    "multi": false,
    "explanation": "A do { ... } while (feltétel); szerkezet hátul tesztelő feltételes ciklus: a törzs legalább egyszer lefut, és a program csak a végén ellenőrzi az i < db+1 feltételt. Növekményes (for) vagy elől tesztelő (while) ciklus nem szerepel a kódban."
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
    "multi": false,
    "explanation": "A destruktor az objektum élettartamának végén, megszűnésekor fut le (például erőforrások felszabadítására); létrehozáskor a konstruktor hívódik meg. A másik ismételt opció az egységbezárás fogalmát keveri össze az örökléssel."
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
    "multi": false,
    "explanation": "Az INSERT INTO Alkalmazottak SELECT * FROM Gyakornokok a forrástáblából másol rekordokat a céltáblába. A [Kezdési dátum] < Now() - 60 a 60 napnál régebbi belépést (több mint 60 napot), az AND pedig a próbaidős státuszt szűri."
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
    "multi": true,
    "explanation": "A vezető ellenállását az R = ρ·l/A összefüggés írja le, a fajlagos ellenállás (ρ) pedig hőmérsékletfüggő (ρ = ρ₀·(1 + α·ΔT)). Ohmos vezetőnél állandó hőmérsékleten az áram nagyságától nem függ."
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
    "multi": false,
    "explanation": "Ohm törvénye szerint 5 A maximális áramhoz R_min = U / I = 15 V / 5 A = 3 Ω minimális ellenállás tartozik. Ennél kisebb ellenállás már kiolvasztja a biztosítékot (a „fogyasztás” itt a legnagyobb áramigényhez tartozó R értékre utal)."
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
    "multi": false,
    "explanation": "A kör keresztmetszete az átmérő négyzetével arányos (A = d²·π/4), ezért kétszeres átmérőnél 2² = 4-szeresére nő. Az R = ρ·l/A képlet alapján így az ellenállás a negyedére csökken."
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
    "multi": false,
    "explanation": "Az átütési szilárdság (E_át, mértékegysége V/m vagy kV/mm) az a maximális villamos térerősség, amelyet a szigetelő károsodás nélkül kibír. Efelett viselkedése hirtelen megváltozik, és vezetővé válik."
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
    "multi": false,
    "explanation": "Tiszta szinuszjel teljes periódusra vett átlaga (középértéke) 0. Egyutas egyenirányításnál a középérték Imax/π ≈ 0,318·Imax, kétutasnál pedig a negatív félhullám átfordítása miatt kétszer akkora, 2·Imax/π ≈ 0,637·Imax."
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
    "multi": true,
    "explanation": "A reaktancia az induktivitás (XL = 2πfL) és a kapacitás (XC = 1/(2πfC)) váltakozóáramú áramkorlátozó hatása. Ideális reaktáns elemeknél az áram és feszültség 90°-os fáziskülönbsége miatt nincs valódi energiafogyasztás, csak energiatárolás és visszatáplálás."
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
    "multi": false,
    "explanation": "Rezonancián XL = XC, ezért az induktív és kapacitív reaktanciák egymás hatását kioltják, és a kétpólus tisztán ohmosan viselkedik. Az impedancia nem nulla (soros RLC-nél R értékű minimum, párhuzamosnál R értékű maximum)."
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
    "multi": true,
    "explanation": "A műveleti erősítőt nagy nyílt hurkú erősítési tényező és nagy bemeneti ellenállás (elhanyagolható bemeneti áram) jellemzi, ezek teszik alkalmassá pontos visszacsatolásra. Ideálisan kicsi a zaja és kicsi a kimeneti ellenállása, így a másik két opció hamis."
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
    "multi": false,
    "explanation": "Párhuzamos RC körben az admittanciák adódnak össze merőlegesen: 1/Z = √((1/R)² + (1/XC)²) = √(R² + XC²)/(R·XC). Ennek reciproka Z = (R·XC) / √(R² + XC²); a √(R² + XC²) a soros kapcsolásé."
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
    "multi": false,
    "explanation": "Soros RC körben a komplex impedancia Z = R − j·XC, mert a kapacitás −90°-os fázistolást okoz. Ezért a fázisszög φ = arctg(Im/Re) = arctg(−XC / R), amely negatív értékű."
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
    "explanation": "Állandó erősítés-sávszélesség szorzatnál a zárt hurkú felső határfrekvencia f_f = GBW / Au = 1 000 000 Hz / 20 = 50 kHz. A beállított erősítés növelésével a sávszélesség arányosan csökken."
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
    "explanation": "Egyenáramú körben a villamos teljesítmény a feszültség és az áram szorzata: P = U·I = 12 V · 2 A = 24 W."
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
    "explanation": "Terheletlen feszültségosztóban a kimeneti feszültség az ellenállások arányában oszlik meg: Uki = Ube·R₂ / (R₁ + R₂) = 12 V · 3 / (1 + 3) = 9 V."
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
    "explanation": "A P = U² / R összefüggésből átrendezve az izzó üzemi ellenállása R = U² / P = 230² / 100 = 52 900 / 100 = 529 Ω."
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
    "explanation": "Soros kapcsolásban a kondenzátorok eredő kapacitásának reciproka összegződik: 1/Ce = 1/C₁ + 1/C₂, két egyforma tagnál Ce = C / 2 = 10 µF / 2 = 5 µF (ellentétben az ellenállásokkal)."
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
    "explanation": "Kondenzátoron tárolt töltés a kapacitás és a feszültség szorzata: Q = C·U = 100 µF · 5 V = 500 µC (azaz 0,5 mC, nem 5 mC)."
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
    "explanation": "Szinuszos váltakozófeszültség csúcsértéke Umax = Ueff·√2. Behelyettesítve: 230 V · √2 ≈ 325,3 V, kerekítve 325 V."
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
    "explanation": "A periódusidő a frekvencia reciproka: T = 1/f = 1/50 s = 0,02 s = 20 ms."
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
    "explanation": "Az induktív reaktancia XL = 2πfL. Behelyettesítve: 2π · 50 Hz · 0,1 H = 10π ≈ 31,4 Ω."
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
    "explanation": "A kapacitív reaktancia XC = 1/(2πfC). Behelyettesítve: 1 / (2π · 50 Hz · 10·10⁻⁶ F) ≈ 318,3 Ω, kerekítve 318 Ω."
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
    "explanation": "Soros RLC körben rezonancián XL = XC, vagyis 2πf₀L = 1/(2πf₀C). Innen f₀² = 1/(4π²LC), vagyis f₀ = 1/(2π√(LC))."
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
    "explanation": "A hatásos teljesítmény (P) mértékegysége a watt (W). A VA a látszólagos (S), a var a meddő (Q) teljesítmény, a Hz pedig a frekvencia mértékegysége."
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
    "explanation": "Az RC szűrő −3 dB-es határfrekvenciája fh = 1/(2πRC). Behelyettesítve: 1 / (2π · 1000 Ω · 159·10⁻⁹ F) ≈ 1001 Hz ≈ 1 kHz."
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
    "explanation": "A szilícium p-n átmenet nyitóirányú küszöbfeszültsége szobahőmérsékleten közelítőleg 0,6-0,7 V. Összehasonlításként a germánium és Schottky-diódáké kb. 0,2-0,3 V, a LED-eké pedig típustól függően 1,5-3,5 V."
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
    "explanation": "Aktív tartományban a bipoláris tranzisztor kollektorárama a bázisáram β-szorosa: IC = β·IB = 100 · 20 µA = 2000 µA = 2 mA."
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
    "explanation": "Nem-invertáló alapkapcsolásban a feszültségerősítés pozitív, képlete Au = 1 + Rf / R₁. Behelyettesítve: Au = 1 + 9 kΩ / 1 kΩ = 10; a −9 és −10 értékek invertáló fázist feltételeznének."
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
    "explanation": "Invertáló alapkapcsolásban 180°-os fázisfordítás történik, így az erősítés Au = −Rf / R₁. Behelyettesítve: Au = −10 kΩ / 2 kΩ = −5."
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
    "explanation": "A kettes számrendszerben a helyiértékek jobbról balra 2 hatványai. Így 1011₂ = 1·2³ + 0·2² + 1·2¹ + 1·2⁰ = 8 + 0 + 2 + 1 = 11₁₀."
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
    "explanation": "Hexadecimális számrendszerben az F számjegy értéke 15₁₀. Ezért 2F₁₆ = 2·16¹ + 15·16⁰ = 32 + 15 = 47₁₀."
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
    "explanation": "Az ÉS (AND) kapu a logikai szorzást (Y = A·B) valósítja meg, így csak akkor ad 1-et, ha minden bemenete 1. Ha akár egyetlen bemenet is 0, a kimenet biztosan 0."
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
    "explanation": "A NAND kapu az AND negáltja (Y = ¬(A·B)), ezért pontosan ellentétesen működik. Kimenete kizárólag akkor 0, ha minden bemenete 1; bármely 0 bemenet esetén 1-et ad."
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
    "explanation": "A D (data/delay) flip-flop 1 bites szinkron tárolóelem: az órajel aktív élén átveszi és a következő él-érkezésig megőrzi a D bemenet értékét (Qₙ₊₁ = D)."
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
    "explanation": "A 0-tól 15-ig számoló számláló összesen 16 különböző állapotot jár be. Mivel n flip-flop 2ⁿ állapotot tárol, a 2⁴ = 16 összefüggés miatt pontosan 4 flip-flop kell."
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
    "explanation": "Minden bit 2 értéket vehet fel, ezért egy 8 bites (1 bájtos) szám összesen 2⁸ = 256 különböző kombinációt ábrázolhat. Előjel nélkül ez a 0–255 tartomány (a 255 csak a maximális érték)."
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
    "explanation": "A teljesítmény decibelben vett aránya 10·lg(P₂/P₁), így kétszeres teljesítménynél 10·lg(2) ≈ 3,01 dB ≈ 3 dB. A 6 dB a feszültség megduplázódására vonatkozik, mert ott 20-as szorzó szerepel."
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
    "explanation": "Mivel P ∝ U², a feszültségarány decibelben 20·lg(U₂/U₁), ezért tízszeres feszültségnövekedésnél 20·lg(10) = 20 dB. Teljesítményre a tízszeres növekedés 10·lg(10) = 10 dB lenne."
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
    "explanation": "A Nyquist-Shannon-tétel szerint a sávhatárolt jel torzításmentes visszaállításához a mintavételi frekvenciának el kell érnie (sávhatárnál meg kell haladnia) a jel legmagasabb frekvenciájának kétszeresét (fs ≥ 2·fmax), különben átlapolódás (aliasing) lép fel."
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
    "explanation": "PCM hangkódolásnál a bitráta a mintavételi frekvencia és a felbontás szorzata: 8000 minta/s · 8 bit/minta = 64 000 bit/s = 64 kbit/s. Ez a hagyományos G.711 telefonos hangátvitel szabványos sávszélessége."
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
    "explanation": "Amplitúdómodulációnál (AM) az átviendő jel a nagyfrekvenciás vivőhullám amplitúdóját módosítja a frekvencia és a fázis rögzítése mellett. A frekvencia- és fáziseltolás az FM, illetve a PM jellemzője."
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
    "explanation": "Az első három 255-ös oktett 3 × 8 = 24 bit, a negyedik oktettben pedig 192 = 128 + 64 = 11000000₂, ami további 2 egyes bit. Összesen 24 + 2 = 26 bit, tehát a maszk CIDR-prefixe /26 (64 cím, ebből 62 kiosztható)."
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
    "explanation": "A DNS (Domain Name System, UDP/TCP 53-as port) oldja fel a tartományneveket IP-címre. A DHCP IP-beállításokat oszt ki, az ARP IPv4-címből keres MAC-címet, az ICMP pedig vezérlő- és hibaüzeneteket továbbít."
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
    "explanation": "A HTTPS (TLS-sel titkosított HTTP) alapértelmezett TCP-portja a 443-as. A 80-as a titkosítatlan HTTP, a 22-es az SSH, a 25-ös pedig az SMTP szabványos portja."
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
    "explanation": "Alulról számolva az OSI modell 3. rétege a hálózati réteg, amely a logikai címzésért (IPv4/IPv6) és az útválasztásért felel. Az adatkapcsolati a 2., a szállítási a 4., a viszonyréteg az 5. réteg."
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
    "explanation": "A RAID 1 (tükrözés, mirroring) azonos adatokat ír két vagy több lemezre, így egy meghajtó kiesésekor sem vész el adat. Ezzel szemben a RAID 0 csak csíkozás redundancia nélkül, a RAID 5 és 6 pedig paritásalapú hibatűrést alkalmaz."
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
    "explanation": "A SELECT az SQL adatkérdező (DQL) utasítása, amely sorokat olvas ki egy vagy több táblából. Az INSERT új rekordot szúr be, az UPDATE meglévő adatokat módosít, a DELETE pedig sorokat töröl."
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
    "explanation": "Az elsődleges kulcs (PRIMARY KEY) olyan mező vagy mezők kombinációja, amely egyedi és nem NULL értékkel azonosítja a tábla minden rekordját. Ez biztosítja a táblák közötti megbízható kapcsolatokat (idegen kulcsok)."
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
