// Szakma Sztar (OSZTV) - Informatikai rendszer- es alkalmazas-uzemelteto technikus kerdesbank
// Forras: https://szakmasztar.hu/szakmai-versenyek/feladatok (2016-2026, 2018 es 2021 kiveve) + 2027+ elorejelzes
(function (root) {
  const SZAKMASZTAR_RENDSZER_QUESTIONS = [
  {
    "id": "ru-2026-1",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Melyik alkatrész tárol elektromos töltést?",
    "options": [
      "Ellenállás",
      "Tekercs",
      "Dióda",
      "Kondenzátor"
    ],
    "correct": [
      3
    ],
    "multi": false,
    "explanation": "A kondenzátor két fegyverzete közötti szigetelőben tárol elektromos töltést. Az ellenállás hőt termel, a tekercs mágneses térben tárol, a dióda pedig egyirányúsítja az áramot."
  },
  {
    "id": "ru-2026-2",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Mi az Ohm törvény helyes képlete?",
    "options": [
      "U = R * I",
      "I = P * U",
      "R = U * P",
      "U = I / R"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "Ohm törvénye szerint a feszültség (U) egyenlő az ellenállás (R) és az áramerősség (I) szorzatával, azaz U = R * I. A többi képlet hibásan keveri a teljesítményt (P) vagy az arányt."
  },
  {
    "id": "ru-2026-3",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Melyik nyílt forráskódú operációs rendszer?",
    "options": [
      "Windows",
      "Linux",
      "macOS",
      "iOS"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "A Linux kernel és a legtöbb disztribúció nyílt forráskódú, szabadon vizsgálható és módosítható. A Windows, a macOS és az iOS zárt forráskódú, tulajdonosi operációs rendszerek."
  },
  {
    "id": "ru-2026-4",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Melyik paranccsal listázható egy könyvtár tartalma Windows parancssorban?",
    "options": [
      "dir",
      "ls",
      "list",
      "show"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "Windows parancssorban (CMD) a dir parancs listázza a könyvtár tartalmát. Az ls a Linux/Unix rendszerek parancsa, míg a list és a show nem létező beépített CMD-utasítások."
  },
  {
    "id": "ru-2026-5",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Melyik parancs töröl egy fájlt Linuxban?",
    "options": [
      "cp",
      "rm",
      "mv",
      "del"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "Linuxban az rm (remove) parancs töröl fájlokat (könyvtárakat -r kapcsolóval). A cp másol, az mv áthelyez vagy átnevez, a del pedig Windows parancssori parancs."
  },
  {
    "id": "ru-2026-6",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Mi a BIOS/UEFI fő feladata?",
    "options": [
      "Hardver inicializálása és rendszerindítás",
      "Grafikus felület biztosítása",
      "Hálózati kapcsolatok kezelése",
      "Vírusvédelem futtatása"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "A BIOS/UEFI a bekapcsoláskor futó firmware, amely elvégzi a hardver tesztelését és inicializálását (POST), majd átadja a vezérlést az operációs rendszer indítójának."
  },
  {
    "id": "ru-2026-7",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Melyik alkatrész képes adatokat tárolni kikapcsolás után is?",
    "options": [
      "RAM",
      "SSD",
      "Cache memória",
      "Regiszter"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "Az SSD nem felejtő flashmemóriát használ, ezért áramtalanítás után is megőrzi az adatokat. A RAM, a cache memória és a regiszterek felejtő (volatilis) tárolók."
  },
  {
    "id": "ru-2026-8",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Melyik protokoll felelős az IP-cím kiosztásért?",
    "options": [
      "HTTP",
      "FTP",
      "DHCP",
      "DNS"
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "A DHCP automatikusan oszt ki IP-címeket és alapvető hálózati beállításokat a klienseknek. A DNS névfeloldást, a HTTP weboldalak, az FTP pedig fájlok átvitelét szolgálja."
  },
  {
    "id": "ru-2026-9",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Az alábbiak közül melyik a legutolsó WiFi szabvány?",
    "options": [
      "802.11g",
      "802.11n",
      "802.11ax",
      "802.11ac"
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "A felsoroltak közül az IEEE 802.11ax (Wi-Fi 6) a legújabb szabvány; időrendben a 802.11g (Wi-Fi 3), a 802.11n (Wi-Fi 4) és a 802.11ac (Wi-Fi 5) előzi meg."
  },
  {
    "id": "ru-2026-10",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Melyik paranccsal lehet új Git repositoryt létrehozni?",
    "options": [
      "git start",
      "git init",
      "git new",
      "git create"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "A git init parancs hoz létre új, üres Git tárolót az aktuális mappában a .git könyvtár létrehozásával. A git start, git new és git create nem létező alparancsok."
  },
  {
    "id": "ru-2026-11",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Melyik eszköz NEM csoportmunka támogatására szolgál?",
    "options": [
      "Slack",
      "Trello",
      "Photoshop",
      "Microsoft Teams"
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "A Photoshop rasztergrafikai képszerkesztő program, nem csoportmunka-eszköz. A Slack és a Microsoft Teams kommunikációs platform, a Trello pedig projektmenedzsment-eszköz."
  },
  {
    "id": "ru-2026-12",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Mi történik, ha a LED-et fordított polaritással kötjük be?",
    "options": [
      "Erősebben világít",
      "Nem világít",
      "Hangot ad ki",
      "Meghosszabbodik az élettartama"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "A LED dióda, ezért csak nyitóirányban engedi át az áramot és bocsát ki fényt. Fordított polaritással záróirányba kerül, így nem folyik rajta áram és nem világít."
  },
  {
    "id": "ru-2026-13",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Melyik mérőeszköz szükséges egy ellenállás értékének méréséhez?",
    "options": [
      "Multiméter",
      "Oszcilloszkóp",
      "Spektrumanalizátor",
      "Logikai analizátor"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "Az ellenállás értékét ohmmérő üzemmódban multiméterrel mérjük közvetlenül. Az oszcilloszkóp időbeli jelalakot, a spektrumanalizátor frekvenciaspektrumot vizsgál."
  },
  {
    "id": "ru-2026-14",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Mi a kernel szerepe?",
    "options": [
      "A hardver és a szoftver közötti kapcsolat biztosítása",
      "A felhasználói felület megjelenítése",
      "Az internetkapcsolat létrehozása",
      "A vírusok elleni védekezés"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "A kernel az operációs rendszer magja: kezeli a hardvererőforrásokat (CPU, memória, eszközök), és rendszerhívásokon keresztül közvetít a szoftverek és a hardver között."
  },
  {
    "id": "ru-2026-15",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Hol találhatók a konfigurációs fájlok Linuxban?",
    "options": [
      "/bin",
      "/etc",
      "/usr",
      "/var"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "Linuxban a rendszerszintű konfigurációs fájlok az /etc könyvtárban találhatók. A /bin alapvető programokat, a /usr felhasználói szoftvereket, a /var változó adatokat (pl. naplókat) tárol."
  },
  {
    "id": "ru-2026-16",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Mi a SATA csatlakozó szerepe?",
    "options": [
      "Monitor csatlakoztatása",
      "Hangszóró csatlakoztatása",
      "Billentyűzet csatlakoztatása",
      "Merevlemezek és SSD-k csatlakoztatása"
    ],
    "correct": [
      3
    ],
    "multi": false,
    "explanation": "A SATA soros adattároló-interfész, amellyel merevlemezeket, SSD-ket és optikai meghajtókat csatlakoztatnak az alaplaphoz. Kép-, hang- vagy billentyűzetjelre nem szolgál."
  },
  {
    "id": "ru-2026-17",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Hány bites az IPv6 cím?",
    "options": [
      "32 bit",
      "128 bit",
      "64 bit",
      "256 bit"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "Az IPv6-cím 128 bit hosszú (nyolc darab 16 bites hexadecimális csoportként írva), szemben a 32 bites IPv4-címmel, ami hatalmas címtartományt tesz elérhetővé."
  },
  {
    "id": "ru-2026-18",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Melyik DoS támadás jellemzője?",
    "options": [
      "Adatok titkosítása váltságdíjért",
      "Fájlok törlése",
      "A szolgáltatás megbénítása túlterheléssel",
      "Felhasználói azonosítók lopása"
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "A DoS (Denial of Service) támadás célja a szolgáltatás elérhetetlenné tétele erőforrások kimerítésével vagy túlterheléssel. A váltságdíjas titkosítás a ransomware jellemzője."
  },
  {
    "id": "ru-2026-19",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Melyik HTML elem jelöli a legnagyobb címsort?",
    "options": [
      "<h6>",
      "<p>",
      "<h1>",
      "<title>"
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "HTML-ben a címsorok <h1>-től <h6>-ig csökkenő szintet alkotnak, így a <h1> a legnagyobb és legfontosabb címsor. A <p> bekezdést, a <title> a böngészőfül címét adja meg."
  },
  {
    "id": "ru-2026-20",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Mi a Bootstrap?",
    "options": [
      "Reszponzív webfejlesztési keretrendszer",
      "Vírusirtó program",
      "Szövegszerkesztő",
      "Grafikai fájl kiterjesztése"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "A Bootstrap nyílt forráskódú webfejlesztési keretrendszer, amely rácsrendszerével és előre elkészített komponenseivel reszponzív felhasználói felületek építését gyorsítja."
  },
  {
    "id": "ru-2026-21",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Mit jelent a phishing?",
    "options": [
      "Jelszó titkosítása",
      "Tűzfal konfigurálása",
      "Hálózat virtualizálása",
      "Adathalász csalás"
    ],
    "correct": [
      3
    ],
    "multi": false,
    "explanation": "A phishing (adathalászat) megtévesztő üzenetekkel vagy hamis weboldalakkal próbál bizalmas adatokat (jelszót, bankkártyaadatot) kicsalni a gyanútlan felhasználóktól."
  },
  {
    "id": "ru-2026-22",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Egy 2 kΩ-os ellenálláson 12 V feszültség esik. Mennyi az átfolyó áram?",
    "options": [
      "6 mA",
      "24 mA",
      "6 A",
      "24 A"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "Ohm törvénye alapján I = U / R = 12 V / 2000 Ω = 0,006 A, azaz 6 mA. A 2 kΩ-ot ohmra kell váltani, különben a téves egység miatt 6 A adódna."
  },
  {
    "id": "ru-2026-23",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Melyik IP cím jelöli a loopback címet?",
    "options": [
      "127.0.0.1",
      "255.255.255.255",
      "0.0.0.0",
      "192.168.1.1"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "IPv4-ben a 127.0.0.1 a loopback (visszacsatolási) cím, amellyel a gép saját hálózati vermét éri el. A 255.255.255.255 broadcast, a 0.0.0.0 meghatározatlan, a 192.168.1.1 magáncím."
  },
  {
    "id": "ru-2026-24",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Mi az alapértelmezett port a HTTPS protokoll esetén?",
    "options": [
      "80",
      "443",
      "22",
      "21"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "A HTTPS (TLS/SSL-lel titkosított HTTP) alapértelmezett TCP-portja a 443. A 80 a titkosítatlan HTTP, a 22 az SSH, a 21 pedig az FTP vezérlőportja."
  },
  {
    "id": "ru-2026-25",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Mit jelent a kétfaktoros hitelesítés (2FA)?",
    "options": [
      "Két jelszó használata",
      "Jelszó és felhasználónév ismétlése",
      "Két PIN-kód használata",
      "Két, egymástól független azonosítási tényező használata"
    ],
    "correct": [
      3
    ],
    "multi": false,
    "explanation": "A 2FA két eltérő kategóriájú tényezőt kombinál: amit tudsz (jelszó), amid van (telefon, token) vagy ami vagy (biometria). Két jelszó ugyanabba a faktorba tartozik."
  },
  {
    "id": "ru-2026-26",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Mi az SQL injection?",
    "options": [
      "Hálózati csomagok túlterhelése",
      "Adatbázis titkosítása",
      "Felhasználói adatok titkosítása",
      "Hackelési technika"
    ],
    "correct": [
      3
    ],
    "multi": false,
    "explanation": "Az SQL injection olyan támadási (hackelési) technika, amelyben a támadó nem megfelelően szűrt bemeneten keresztül rosszindulatú SQL-utasításokat juttat az adatbázis-lekérdezésbe."
  },
  {
    "id": "ru-2026-27",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Melyik parancs mutatja meg Linuxban az aktív folyamatokat?",
    "options": [
      "ls",
      "ps",
      "df",
      "du"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "Linuxban a ps (process status) parancs listázza az aktív folyamatokat. Az ls fájlokat sorol fel, a df a szabad lemezterületet, a du pedig a könyvtárak méretét mutatja."
  },
  {
    "id": "ru-2026-28",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Melyik IaaS szolgáltatás?",
    "options": [
      "Google Docs",
      "Dropbox",
      "Microsoft Azure VM",
      "Slack"
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "A Microsoft Azure VM infrastruktúra-szolgáltatás (IaaS), mert virtuális gépeket és alap erőforrásokat biztosít. A Google Docs, a Dropbox és a Slack kész SaaS-alkalmazások."
  },
  {
    "id": "ru-2026-29",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Mi a hypervisor?",
    "options": [
      "Operációs rendszer kernelje",
      "Egy BIOS modul",
      "Olyan szoftver, amely kezeli a virtuális gépeket",
      "Grafikus felület"
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "A hypervisor olyan virtualizációs szoftver, amely létrehozza, kezeli és egymástól elszigeteli a virtuális gépeket, miközben elosztja köztük a fizikai hardver erőforrásait."
  },
  {
    "id": "ru-2026-30",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Mi a Gantt-diagram fő szerepe?",
    "options": [
      "Költségek kiszámítása",
      "Kód optimalizálás",
      "Adatbázis tervezés",
      "Projekt ütemezés vizualizálása"
    ],
    "correct": [
      3
    ],
    "multi": false,
    "explanation": "A Gantt-diagram időtengelyen, vízszintes sávokkal ábrázolja a projektfeladatok kezdési és befejezési idejét, időtartamát és függőségeit, segítve az ütemezést."
  },
  {
    "id": "ru-2026-31",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Melyik technológia támogatja a konténereket?",
    "options": [
      "Docker",
      "Excel",
      "Word",
      "Wireshark"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "A Docker konténerizációs platform, amely az alkalmazásokat függőségeikkel együtt könnyűsúlyú konténerekben futtatja. A Wireshark csomagelemző, az Excel és Word irodai program."
  },
  {
    "id": "ru-2026-32",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Mit jelent a brute force támadás?",
    "options": [
      "Felhasználók megtévesztése",
      "Vírus rejtése e-mailben",
      "Jelszó kitalálása minden lehetséges variáció kipróbálásával",
      "Szerver leállítása"
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "A brute force (nyers erejű) támadás szisztematikusan végigpróbálja az összes lehetséges karakterkombinációt a jelszó feltöréséhez. A megtévesztés a social engineering része."
  },
  {
    "id": "ru-2026-33",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Milyen kimeneti feszültség NINCS egy ATX tápegység esetén?",
    "options": [
      "+24 V",
      "+12 V",
      "+5 V",
      "+3,3 V"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "A szabványos ATX tápegység +12 V, +5 V és +3,3 V fő tápfeszültségeket ad le (a készenléti +5 VSB és a -12 V mellett). A +24 V nem szabványos ATX-kimenet."
  },
  {
    "id": "ru-2026-34",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Némely videókártya esetén miért szükséges plusz tápellátás csatlakoztatása?",
    "options": [
      "A videókártya csak így tud egynél a több monitort kezelni",
      "A plusz tápcsatlakozó a memória bővítéséhez szükséges",
      "Csak a hűtőventilátor működtetéséhez kell",
      "A PCI Express foglalat önmagában nem tud elegendő teljesítményt biztosítani számára"
    ],
    "correct": [
      3
    ],
    "multi": false,
    "explanation": "A PCI Express x16 foglalat szabvány szerint legfeljebb 75 W teljesítményt biztosít, így a nagyobb fogyasztású videókártyák közvetlen kiegészítő tápcsatlakozót igényelnek."
  },
  {
    "id": "ru-2026-35",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Melyik a legújabb USB generáció?",
    "options": [
      "USB4",
      "USB 3.0",
      "USB 3.2",
      "USB 2.0"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "A felsorolt opciók közül az USB4 a legújabb szabványgeneráció (20 és 40 Gbps-os alapsávszélességgel), amely az USB 2.0, USB 3.0 és USB 3.2 verziókat követi."
  },
  {
    "id": "ru-2026-36",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Számítógépek szerelése során milyen csavarhúzóra van szükségünk a legtöbb esetben?",
    "options": [
      "Laposfejű csavarhúzó",
      "Torx csavarhúzó",
      "Imbuszkulcs",
      "Keresztfejű csavarhúzó (Phillips)"
    ],
    "correct": [
      3
    ],
    "multi": false,
    "explanation": "A PC-házakban, alaplapoknál, tápegységeknél és meghajtóknál szinte minden csavar Phillips keresztfejű. Laposfejű, Torx vagy imbuszkulcs csak ritkán szükséges."
  },
  {
    "id": "ru-2026-37",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Hány érpár található az UTP kábelben?",
    "options": [
      "2",
      "4",
      "6",
      "8"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "A szabványos UTP (pl. Cat5e, Cat6) hálózati kábel 4 sodrott érpárt, összesen 8 vezetéket tartalmaz az áthallás és a külső elektromágneses zavarok csökkentése érdekében."
  },
  {
    "id": "ru-2026-38",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Mi a T568B bekötés helyes sorrendje?",
    "options": [
      "Fehér-zöld, Zöld, Fehér-narancs, Kék, Fehér-kék, Narancs, Fehér-barna, Barna",
      "Fehér-narancs, Narancs, Fehér-zöld, Kék, Fehér-kék, Zöld, Fehér-barna, Barna",
      "Fehér-kék, Kék, Fehér-zöld, Narancs, Fehér-narancs, Zöld, Fehér-barna, Barna",
      "Fehér-barna, Barna, Fehér-zöld, Kék, Fehér-kék, Zöld, Fehér-narancs, Narancs"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "A T568B bekötésben az 1-2-es lábon a narancs, a 3-6-os lábon a zöld, a 4-5-ösön a kék, a 7-8-ason a barna pár van. Az első opció a T568A szabvány sorrendje."
  },
  {
    "id": "ru-2026-39",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Melyik szabvány használható VLAN trönk kapcsolatokhoz?",
    "options": [
      "802.1Q",
      "802.3",
      "STP",
      "802.11"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "Az IEEE 802.1Q szabvány 4 bájtos VLAN-címkét helyez az Ethernet-keretbe, így egy trönkvonalon több VLAN forgalma átvihető. A 802.3 Ethernet, a 802.11 Wi-Fi, az STP hurokmentesít."
  },
  {
    "id": "ru-2026-40",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Mi az STP feladata?",
    "options": [
      "MAC-címek kiosztása",
      "IP címek kiosztása",
      "Titkosítás biztosítása",
      "Hurokmentes topológia fenntartása"
    ],
    "correct": [
      3
    ],
    "multi": false,
    "explanation": "Az STP (Spanning Tree Protocol) redundáns kapcsolt hálózatokban blokkolja a felesleges portokat, ezzel hurokmentes topológiát tart fenn és megelőzi a szórási viharokat."
  },
  {
    "id": "ru-2026-41",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Melyik paranccsal konfigurálhatunk statikus útvonalat Cisco routeren?",
    "options": [
      "route add",
      "ip route",
      "set route",
      "interface route"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "Cisco routeren globális konfigurációs módban az ip route paranccsal adható meg statikus útvonal (cél, maszk, következő ugrás vagy interfész). A route add operációs rendszerekben él."
  },
  {
    "id": "ru-2026-42",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Milyen metrikát használ az OSPF?",
    "options": [
      "Költség",
      "Ugrásszám",
      "Késleltetés",
      "Időbélyeg"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "Az OSPF metrikája a költség (cost), amelyet a hivatkozási sávszélesség és a link sávszélességének arányából számít. Az ugrásszám a RIP metrikája."
  },
  {
    "id": "ru-2026-43",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Mi a PAT lényege?",
    "options": [
      "Több belső IP egy külső IP-re fordítása",
      "Egy belső IP több külső IP-re fordítása",
      "IP címek automatikus kiosztása",
      "MAC címek cseréje"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "A PAT (Port Address Translation) több belső magán IP-címet fordít egyetlen (vagy kevés) külső IP-címre, a munkameneteket egyedi forrásportszámokkal különböztetve meg."
  },
  {
    "id": "ru-2026-44",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Melyik paranccsal állíthatunk be DHCP-t Cisco routeren?",
    "options": [
      "set dhcp",
      "dhcp assign",
      "ip dhcp pool",
      "ip pool dhcp"
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "Cisco routeren DHCP-kiszolgálót a globális ip dhcp pool <név> paranccsal hozunk létre; ezen belül állítható be a hálózat, az alapértelmezett átjáró és a DNS-szerver."
  },
  {
    "id": "ru-2026-45",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Melyik cím IPv6 loopback cím?",
    "options": [
      "::0",
      "::1",
      "FE80::1",
      "FF02::1"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "IPv6-ban a ::1 a loopback cím (127.0.0.1 megfelelője). A ::0 meghatározatlan cím, az FE80::1 link-local, az FF02::1 pedig az összes csomópont lokális multicast címe."
  },
  {
    "id": "ru-2026-46",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Mi a fő hátránya a Telnetnek az SSH-hoz képest?",
    "options": [
      "Nem támogat IPv6-ot",
      "Csak Windows alatt működik",
      "Lassabb",
      "Nincs titkosítás"
    ],
    "correct": [
      3
    ],
    "multi": false,
    "explanation": "A Telnet minden adatot (felhasználónevet, jelszót és parancsokat) titkosítatlan szövegként továbbít, így könnyen lehallgatható. Az SSH titkosított kapcsolattal véd ellene."
  },
  {
    "id": "ru-2026-47",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Mi a Syslog feladata?",
    "options": [
      "IP cím kiosztása",
      "MAC cím feloldás",
      "Hálózati eszközök naplóüzeneteinek gyűjtése",
      "Titkosítás"
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "A Syslog szabványos protokoll a hálózati eszközök és szerverek naplóüzeneteinek központi szerverre gyűjtéséhez, megkönnyítve a hibakeresést és a biztonsági elemzést."
  },
  {
    "id": "ru-2026-48",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Mit jeleníthetünk meg a CDP használatával?",
    "options": [
      "Az eszköz IP címei",
      "VLAN listát",
      "Szomszédos Cisco eszközök adatait",
      "Az STP státuszát"
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "A CDP (Cisco Discovery Protocol) 2. rétegű Cisco-saját protokoll, amely megjeleníti a közvetlenül szomszédos Cisco eszközök nevét, platformját, portját és IP-címét."
  },
  {
    "id": "ru-2026-49",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Mi a HSRP fő szerepe?",
    "options": [
      "WiFi titkosítás",
      "Portbiztonság",
      "Átjáró redundancia biztosítása",
      "ACL kezelés"
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "A HSRP átjáró-redundanciát biztosít: több router közös virtuális IP-címet szolgáltat, így az aktív eszköz kiesésekor a standby router átveszi a forgalom továbbítását."
  },
  {
    "id": "ru-2026-50",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Melyik cím multicast?",
    "options": [
      "192.168.0.1",
      "224.0.0.1",
      "127.0.0.1",
      "10.0.0.1"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "IPv4-ben a 224.0.0.0/4 tartomány multicast (a 224.0.0.1 minden hosztot elérő lokális multicast cím). A 192.168.0.1 és a 10.0.0.1 magáncím, a 127.0.0.1 loopback."
  },
  {
    "id": "ru-2026-51",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Melyik cím broadcast?",
    "options": [
      "255.255.255.255",
      "192.168.1.1",
      "224.0.0.1",
      "0.0.0.0"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "A 255.255.255.255 a helyi szegmens minden eszközét megszólító korlátozott broadcast cím. A 224.0.0.1 multicast, a 0.0.0.0 meghatározatlan, a 192.168.1.1 unicast magáncím."
  },
  {
    "id": "ru-2026-52",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Mit jelent az \"overload\" kulcsszó a NAT konfigurációban?",
    "options": [
      "Statikus NAT-ot",
      "Dinamikus NAT-ot",
      "ACL engedélyezést",
      "PAT használatát"
    ],
    "correct": [
      3
    ],
    "multi": false,
    "explanation": "Cisco NAT konfigurációban az overload kulcsszó aktiválja a PAT-ot (portcímfordítást), amellyel több belső cím egyidejűleg megoszthat egyetlen külső IP-címet."
  },
  {
    "id": "ru-2026-53",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Melyik a Backbone OSPF terület?",
    "options": [
      "0",
      "1",
      "10",
      "100"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "OSPF-ben a 0-s terület (area 0) a gerincterület (backbone area). Többterületes kialakításnál minden más területnek közvetlenül vagy virtuális linkkel hozzá kell csatlakoznia."
  },
  {
    "id": "ru-2026-54",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Mi az OSPF hello időzítő alapértelmezett értéke Etherneten?",
    "options": [
      "5 másodperc",
      "30 másodperc",
      "60 másodperc",
      "10 másodperc"
    ],
    "correct": [
      3
    ],
    "multi": false,
    "explanation": "Ethernet (broadcast) hálózatokon az OSPF alapértelmezett hello időzítője 10 másodperc, a dead időzítő pedig 40 másodperc. Nem broadcast hálózatokon a hello 30 másodperc."
  },
  {
    "id": "ru-2026-55",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Melyik parancs mutatja a jelenlegi konfigurációt?",
    "options": [
      "show running-config",
      "show startup-config",
      "show ip interface brief",
      "show flash"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "A show running-config a RAM-ban lévő, éppen aktív konfigurációt listázza. A show startup-config az NVRAM-ba mentett, következő induláskor betöltődő beállításokat mutatja."
  },
  {
    "id": "ru-2026-56",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Hány hosztcímet biztosít a 255.255.255.192 maszk?",
    "options": [
      "30",
      "64",
      "62",
      "126"
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "A 255.255.255.192 (/26) maszk 6 hosztbitet hagy (32 - 26 = 6), ami 64 címet jelent. A hálózati és a broadcast cím levonása után 62 használható hosztcím marad."
  },
  {
    "id": "ru-2026-57",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Mi történik, ha egy switchporton a következő beállítás van:\"switchport mode trunk\" és nincs megadva allowed VLAN lista?",
    "options": [
      "Minden ismert VLAN forgalmat továbbít a törnkön",
      "Csak VLAN 1-et engedi át",
      "Nem enged át semmit",
      "Csak a natív VLAN-t engedi át"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "Ha Cisco kapcsolón nincs megadva switchport trunk allowed vlan korlátozás, a switchport mode trunk alapértelmezés szerint minden VLAN (1-4094) forgalmát továbbítja."
  },
  {
    "id": "ru-2026-58",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Egy switch root bridge lett. Melyik portállapot NEM fordulhat elő rajta?",
    "options": [
      "Forwarding",
      "Blocking",
      "Listening",
      "Learning"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "Az STP-ben a gyökérhíd (root bridge) minden portja kijelölt (designated) port, ezért stabil állapotban Forwarding módban van. Blocking állapotú port nem fordul elő rajta."
  },
  {
    "id": "ru-2026-59",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Mit jelent a következő parancs? \"standby 1 priority 120\"",
    "options": [
      "A router IP címe 192.168.0.120 lesz",
      "A HSRP csoport száma 120",
      "A router ID-je 120",
      "A HSRP csoportban az adott router prioritása 120"
    ],
    "correct": [
      3
    ],
    "multi": false,
    "explanation": "A standby 1 priority 120 parancs az 1-es HSRP csoportban 120-ra állítja a router prioritását. Mivel ez nagyobb az alapértelmezett 100-nál, előnyt élvez az aktív szerepért."
  },
  {
    "id": "ru-2026-60",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Mit jelent a \"router ospf 1\" parancs?",
    "options": [
      "Elindítja az OSPF folyamatot az 1-es process ID-val",
      "Beállítja a router OSPF azonosítóját 1-re",
      "Csak area 1-ben fut OSPF",
      "Az 1-es interfészen indul el OSPF"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "A router ospf 1 elindítja az OSPF folyamatot 1-es lokális process ID-val. Ez a szám csak az adott routeren értelmezett, nem állít be router-ID-t vagy területazonosítót."
  },
  {
    "id": "ru-2026-61",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Mit jelent, ha egy extended ACL szabályban szerepel a \"host\" kulcsszó?",
    "options": [
      "Bármely IP címre vonatkozik",
      "Csak a hálózati címre vonatkozik",
      "Egyetlen IP címre vonatkozik",
      "Csak a broadcast címre vonatkozik"
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "Extended ACL-ben a host kulcsszó pontosan egyetlen IP-címre szűr (megfelel a 0.0.0.0 wildcard maszknak). Bármely IP-címre az any kulcsszó vonatkozik."
  },
  {
    "id": "ru-2026-62",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Mi a syslog 0 szint?",
    "options": [
      "Alert",
      "Critical",
      "Emergency",
      "Debug"
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "A Syslog 0-7 skáláján a 0 a legsúlyosabb szint, az Emergency (használhatatlan rendszer). Az Alert 1-es, a Critical 2-es, a Debug pedig a legrészletesebb, 7-es szint."
  },
  {
    "id": "ru-2026-63",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Mit jelent, ha a \"show ip interface brief\" kimenetben az állapot \"administratively down\"?",
    "options": [
      "Az interfész le van tiltva shutdown paranccsal",
      "A kábel hibás, vagy nincs csatlakoztatva",
      "Nincs IP cím beállítva",
      "Az interfész hardveresen hibás"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "Az administratively down státusz azt jelenti, hogy a rendszergazda shutdown paranccsal manuálisan letiltotta az interfészt. Kábelhiba esetén egyszerűen down/down látszik."
  },
  {
    "id": "ru-2026-64",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Melyik maszk jelenti a /30-at?",
    "options": [
      "255.255.255.248",
      "255.255.255.240",
      "255.255.255.252",
      "255.255.255.254"
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "A /30 prefix az utolsó oktettben 6 hálózati bitet (11111100 = 252) hagy, így a maszk 255.255.255.252. A .248 a /29, a .240 a /28, a .254 pedig a /31 maszkja."
  },
  {
    "id": "ru-2026-65",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Hány hoszt használható egy /29 hálózatban?",
    "options": [
      "6",
      "8",
      "14",
      "30"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "Egy /29-es alhálózatban 3 hosztbit marad (32 - 29 = 3), ami 8 címet ad. A hálózati és a broadcast cím levonása után 6 kiosztható hosztcím használható."
  },
  {
    "id": "ru-2026-66",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Hány darab /26-os alhálózat hozható létre egy /24-ből?",
    "options": [
      "2",
      "4",
      "6",
      "8"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "Egy /24-es hálózatból /26-os alhálózatok készítésekor 2 bitet veszünk kölcsön (26 - 24 = 2), így 2^2 = 4 azonos méretű /26-os alhálózat hozható létre."
  },
  {
    "id": "ru-2026-67",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Melyik protokoll felelős az IPv6 szomszéd felfedezésért?",
    "options": [
      "ARP",
      "NDP",
      "ICMPv6",
      "STP"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "IPv6-ban az ARP helyett az NDP (Neighbor Discovery Protocol) végzi a szomszédok felfedezését és a címfeloldást, működéséhez pedig ICMPv6 üzeneteket használ."
  },
  {
    "id": "ru-2026-68",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Mit eredményez a \"standby 1 preempt\" parancs?",
    "options": [
      "A router átveszi az aktív szerepet, ha magasabb prioritása van",
      "A router mindig standby marad",
      "A router soha nem lesz aktív",
      "A router új csoportot hoz létre"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "HSRP-ben alapból a jelenlegi aktív router marad aktív. A standby 1 preempt engedélyezi, hogy egy magasabb prioritású router visszavegye az aktív szerepet, ha újra elérhető."
  },
  {
    "id": "ru-2026-69",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Melyik parancs állítja be manuálisan az OSPF router ID-t?",
    "options": [
      "ospf id",
      "set routerid",
      "ip router-id",
      "router-id"
    ],
    "correct": [
      3
    ],
    "multi": false,
    "explanation": "OSPF konfigurációs módban a router-id paranccsal állítható be kézzel a 32 bites router-ID. Ennek hiányában a router a legmagasabb loopback vagy aktív IP-címet választja."
  },
  {
    "id": "ru-2026-70",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Hová célszerű standard ACL-t alkalmazni?",
    "options": [
      "Lehetőleg a célhoz közel",
      "Lehetőleg a forráshoz közel",
      "Mindig a trönk portra",
      "Mindig a határ routerre"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "A standard ACL csak forrás IP-cím alapján szűr. Ha a forráshoz közel helyeznénk el, más célok felé is tiltaná a forgalmat, ezért célszerű a célhálózathoz közel alkalmazni."
  },
  {
    "id": "ru-2026-71",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Melyik parancs mutatja a NAT táblát Cisco routeren?",
    "options": [
      "show ip nat config",
      "show ip nat translations",
      "show access-lists",
      "show ip route"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "Cisco routeren a show ip nat translations jeleníti meg az aktív NAT-tábla bejegyzéseit a belső és külső címekkel. A show ip route az útválasztási táblát mutatja."
  },
  {
    "id": "ru-2026-72",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Mi a PPPoE fő felhasználási területe?",
    "options": [
      "DSL internetkapcsolatok",
      "Mobil adatátvitel",
      "LAN redundancia",
      "DNS kiszolgálás"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "A PPPoE Ethernet-keretbe ágyazza a PPP protokollt (hitelesítés, címkiosztás), ezért leginkább DSL internetkapcsolatoknál és egyes szolgáltatói hálózatokban használják."
  },
  {
    "id": "ru-2026-73",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Mi a különbség a site-to-site és a remote access VPN között?",
    "options": [
      "Site-to-site titkosított, míg a remote nem",
      "Remote access csak IPv6-ot használ",
      "Site-to-site két hálózatot köt össze, remote access egyéni felhasználót kapcsol",
      "Nincs különbség"
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "A site-to-site VPN két telephely teljes hálózatát köti össze átjárók között, míg a remote access VPN egyedi, távoli felhasználót csatlakoztat biztonságosan a belső hálózathoz."
  },
  {
    "id": "ru-2026-74",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Melyik SNMP verzió támogat titkosítást és hitelesítést?",
    "options": [
      "SNMPv3",
      "SNMPv1",
      "SNMPv2",
      "SNMPv2c"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "Az SNMPv1 és SNMPv2c titkosítatlan közösségi karakterláncokkal dolgozik. Egyedül az SNMPv3 támogat valódi felhasználó-hitelesítést és üzenettitkosítást."
  },
  {
    "id": "ru-2026-75",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Mi az alapértelmezett adminisztratív távolsága a statikus route-nak?",
    "options": [
      "1",
      "0",
      "90",
      "110"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "Cisco IOS-ben a statikus útvonal alapértelmezett adminisztratív távolsága 1. A közvetlenül kapcsolódó útvonalé 0, a belső EIGRP-é 90, az OSPF-é pedig 110."
  },
  {
    "id": "ru-2026-76",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Mit eredményez az \"ipv6 unicast-routing\" hiánya a konfigurációban?",
    "options": [
      "Csak statikus a forgalomirányítás működik",
      "Nem lehet IPv6 címeket beállítani",
      "Az IPv6 címek törlődnek",
      "Nem történik IPv6 forgalomirányítás"
    ],
    "correct": [
      3
    ],
    "multi": false,
    "explanation": "Cisco routeren az ipv6 unicast-routing alapértelmezés szerint ki van kapcsolva. Hiányában ugyan beállíthatók IPv6-címek, de nem történik IPv6 csomagtovábbítás (routing)."
  },
  {
    "id": "ru-2026-77",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Mit jelent a \"ipv6 ospf 1 area 0\" interfész parancs?",
    "options": [
      "Engedélyezi az OSPFv3-at az adott interfészen area 0-ban",
      "IPv4 OSPF deaktiválása",
      "RIPng aktiválása",
      "Statikus route beállítása"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "IPv6 esetén OSPFv3-at használunk, amelyet interfészszinten kapcsolunk be az ipv6 ospf <process-id> area <area-id> paranccsal; ez itt az area 0-ban aktiválja."
  },
  {
    "id": "ru-2026-78",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Melyik parancs mutatja a HSRP státuszt?",
    "options": [
      "show standby",
      "show vrrp",
      "show ip route",
      "show arp"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "Cisco eszközön a show standby parancs írja ki a HSRP csoportok állapotát, az aktív/standby routert és a virtuális IP-t. A show vrrp a VRRP protokoll adatait mutatja."
  },
  {
    "id": "ru-2026-79",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Mit jelent a \"port-security maximum 2\" parancs?",
    "options": [
      "Legfeljebb 2 VLAN konfigurálható a porton",
      "Legfeljebb 2 IP cím engedélyezett a porton",
      "Legfeljebb 2 MAC cím tanulható meg a porton",
      "Legfeljebb 2 felhasználó csatlakozhat a VPN-hez"
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "A port-security maximum 2 legfeljebb 2 egyidejű forrás MAC-cím megtanulását és engedélyezését szabja meg a porton, védve a hálózatot a jogosulatlan eszközök ellen."
  },
  {
    "id": "ru-2026-80",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Mit jelent a \"port-security violation shutdown\" beállítás?",
    "options": [
      "A port csak warningot ad",
      "A port törli a MAC táblát",
      "A port újraindul",
      "A port letiltódik szabályszegés esetén"
    ],
    "correct": [
      3
    ],
    "multi": false,
    "explanation": "A violation shutdown az alapértelmezett portbiztonsági válasz: szabályszegéskor a port err-disabled állapotba kerülve letiltódik, és helyreállítása manuális beavatkozást kér."
  },
  {
    "id": "ru-2026-81",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Melyik parancs kapcsolja ki a Cisco HTTP szervert?",
    "options": [
      "disable http",
      "ip http shutdown",
      "no service http",
      "no ip http server"
    ],
    "correct": [
      3
    ],
    "multi": false,
    "explanation": "Cisco IOS-ben a beépített, titkosítatlan HTTP szerver a globális no ip http server paranccsal kapcsolható ki. A többi megadott parancs szintaktikailag érvénytelen."
  },
  {
    "id": "ru-2026-82",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Mi a wildcard maszk a 255.255.255.240 maszkhoz?",
    "options": [
      "0.0.0.31",
      "0.0.0.7",
      "0.0.0.15",
      "0.0.0.63"
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "A wildcard maszk az alhálózati maszk bitenkénti inverze. A 255.255.255.240 esetében 255 - 240 = 15 az utolsó oktettben, így a wildcard maszk 0.0.0.15."
  },
  {
    "id": "ru-2026-83",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Mi történik Cisco forgalomirányítón, ha NAT esetén egy IP cím nincs megadva a hozzáférési listán?",
    "options": [
      "A forgalom nem kerül lefordításra, az eredeti (belső) IP címmel próbál kimenni",
      "A router automatikusan hozzárendel egy szabad külső IP címet",
      "A forgalom azonnal eldobódik a NAT szabály miatt",
      "A router mindig a saját külső IP címére fordítja"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "NAT esetén az ACL csak a fordítandó forgalmat jelöli ki. Amelyik IP nem illeszkedik rá, azt a router nem dobja el, hanem fordítás nélkül, eredeti forráscímmel továbbítja."
  },
  {
    "id": "ru-2026-84",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Mi a broadcast címe a 192.168.10.64/26 hálózatnak?",
    "options": [
      "192.168.10.127",
      "192.168.10.63",
      "192.168.10.255",
      "192.168.10.65"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "A /26-os alhálózatok lépésköze 64 (256 - 192 = 64). Így a 192.168.10.64/26 tartománya .64-től .127-ig tart, amelyből a 192.168.10.127 a broadcast cím."
  },
  {
    "id": "ru-2026-85",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Melyik parancs állítja be a link-local címet manuálisan egy interfészen?",
    "options": [
      "ipv6 address FE80::1 link-local",
      "ipv6 local FE80::1",
      "ipv6 enable FE80::1",
      "ip address FE80::1/64"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "Cisco IOS-ben a manuális link-local cím megadásához kötelező a link-local kulcsszó az ipv6 address FE80::1 link-local parancsban, prefixhossz megadása nélkül."
  },
  {
    "id": "ru-2026-86",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Mi a BPDU Guard funkciója?",
    "options": [
      "Megakadályozza a VLAN trönk létrejöttét",
      "Tiltja a BPDU üzeneteket",
      "Ha BPDU érkezik PortFast porton, az letiltódik",
      "Megakadályozza a hurkok létrejöttét"
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "A BPDU Guard a PortFast-tal ellátott végponti portokat védi: ha mégis BPDU üzenet érkezik rájuk (pl. idegen switch), a portot automatikusan letiltja (err-disabled)."
  },
  {
    "id": "ru-2026-87",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Mi a HSRP alapértelmezett priority értéke?",
    "options": [
      "0",
      "1",
      "100",
      "255"
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "A HSRP alapértelmezett prioritása 100 (0 és 255 közötti tartományban). Azonos prioritásnál a magasabb IPv4-című router nyeri el az aktív szerepet."
  },
  {
    "id": "ru-2026-88",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Melyik extended ACL engedi a HTTPS forgalmat?",
    "options": [
      "access-list 101 permit tcp any any eq 443",
      "access-list 101 permit udp any any eq 443",
      "access-list 101 deny tcp any any eq 80",
      "access-list 101 permit tcp any any eq 80"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "A HTTPS TCP-protokollt és a 443-as portot használja, ezért a helyes szabály az access-list 101 permit tcp any any eq 443. Az UDP hibás, a 80 pedig a HTTP portja."
  },
  {
    "id": "ru-2026-89",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Mi történik, ha egy ACL végén nincs explicit permit?",
    "options": [
      "Minden forgalom implicit permit",
      "Minden forgalom implicit deny",
      "Csak ICMP forgalom tiltott",
      "Csak TCP forgalom tiltott"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "Minden Cisco ACL végén egy rejtett implicit deny (deny any) szerepel. Explicit permit szabály hiányában az ACL minden vizsgált forgalmat elutasít és eldob."
  },
  {
    "id": "ru-2026-90",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Melyik cím típus NEM létezik IPv6-ban?",
    "options": [
      "Unicast",
      "Multicast",
      "Broadcast",
      "Anycast"
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "Az IPv6 megszüntette a broadcast címtípust a felesleges szórás csökkentésére, feladatát multicast címek (pl. FF02::1) vették át. Unicast, multicast és anycast létezik."
  },
  {
    "id": "ru-2026-91",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Mi a legrövidebb összefoglaló prefix a következő hálózatokra: 192.168.8.0/24, 192.168.9.0/24, 192.168.10.0/24, 192.168.11.0/24?",
    "options": [
      "192.168.8.0/22",
      "192.168.8.0/23",
      "192.168.0.0/16",
      "192.168.8.0/21"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "A 8, 9, 10 és 11 számok (binárisan 00001000-00001011) első 6 bitje egyezik a harmadik oktettben, így a legrövidebb összefoglaló prefix 8 + 8 + 6 = 22 bites: 192.168.8.0/22."
  },
  {
    "id": "ru-2026-92",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Miért nem biztonságos a GRE önmagában?",
    "options": [
      "Csak IPv4-et támogat",
      "Nincs titkosítás",
      "Csak TCP-t támogat",
      "Teljesen biztonságos"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "A GRE csupán beágyazza és alagutazza a csomagokat, de önmagában nem titkosít és nem hitelesít. Bizalmas átvitelhez ezért általában IPsec-kel együtt alkalmazzák."
  },
  {
    "id": "ru-2026-93",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Melyik parancs mutatja a kiosztott DHCP IP címeket?",
    "options": [
      "show ip dhcp binding",
      "show ip dhcp server",
      "show running-config",
      "show arp"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "Cisco routeren a show ip dhcp binding listázza az aktívan kiosztott IP-címeket, a kliensek MAC-címét vagy azonosítóját és a bérleti időt."
  },
  {
    "id": "ru-2026-94",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Mit konfigurál az \"ip helper-address\" parancs?",
    "options": [
      "A DHCP pool-t",
      "A DNS szerver címét",
      "Az alapértelmezett átjáró címét",
      "DHCP relay szolgáltatást"
    ],
    "correct": [
      3
    ],
    "multi": false,
    "explanation": "A DHCP-kérések broadcast üzenetek, ezért nem jutnak át a routeren. Az ip helper-address DHCP relayként unicast csomagként továbbítja ezeket a DHCP-szerver címére."
  },
  {
    "id": "ru-2026-95",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Mit eredményez a \"spanning-tree portfast default\" parancs?",
    "options": [
      "Minden access porton alapból engedélyezett a PortFast",
      "Minden trönk portot blokkol",
      "Az STP-t teljesen kikapcsolja",
      "Csak a VLAN 1-ben engedélyezezi az STP-t"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "A spanning-tree portfast default globális parancs minden access (nem trönk) porton bekapcsolja a PortFast funkciót, így a végpontok STP-késleltetés nélkül azonnal aktívak lesznek."
  },
  {
    "id": "ru-2026-96",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Mi történik, ha a két oldal különböző protokollt, PAgP-t és LACP-t használ?",
    "options": [
      "Automatikusan LACP lesz",
      "Automatikusan PAgP lesz",
      "Az EtherChannel nem jön létre",
      "A magasabb prioritással rendelkező eszköz határozza meg"
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "A PAgP Cisco-saját, az LACP pedig IEEE szabványos (802.3ad/802.1AX) protokoll. Eltérő protokollokkal a két végpont nem tud megegyezni, így az EtherChannel nem jön létre."
  },
  {
    "id": "ru-2026-97",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Melyik titkosítás NEM biztonságos WiFi hálózatban?",
    "options": [
      "WEP",
      "WPA2",
      "WPA3",
      "802.1X"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "A WEP gyenge kulcskezelése és RC4-sebezhetőségei miatt könnyen és gyorsan feltörhető, elavult szabvány. A WPA2, a WPA3 és a 802.1X biztonságosabb megoldások."
  },
  {
    "id": "ru-2026-98",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Hálózati operációs rendszerek",
    "prompt": "Melyik parancs segítségével ellenőrizhető a rendszerfájlok épsége?",
    "options": [
      "chkdsk /f",
      "diskpart",
      "sfc /scannow",
      "dism /cleanup"
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "Windowsban az sfc /scannow (System File Checker) ellenőrzi és javítja a védett rendszerfájlokat. A chkdsk a fájlrendszert, a diskpart pedig a lemezek partícióit kezeli."
  },
  {
    "id": "ru-2026-99",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Hálózati operációs rendszerek",
    "prompt": "Melyik felelős Windowsban a lemezek titkosításért?",
    "options": [
      "EFS",
      "TPM",
      "Defender",
      "BitLocker"
    ],
    "correct": [
      3
    ],
    "multi": false,
    "explanation": "A BitLocker a Windows teljes meghajtótitkosítási megoldása. Az EFS egyes fájlokat titkosít, a TPM a kulcsok hardveres tárolója, a Defender pedig kártevővédelmi eszköz."
  },
  {
    "id": "ru-2026-100",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Hálózati operációs rendszerek",
    "prompt": "Melyik eszközzel hozható létre felhasználói fiók az Active Directory-ban?",
    "options": [
      "Active Directory Users and Computers",
      "Local Users and Groups",
      "Computer Management",
      "DHCP Manager"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "Az Active Directory felhasználói fiókjait, csoportjait és szervezeti egységeit az Active Directory Users and Computers konzollal hozzuk létre. A Local Users and Groups csak helyi fiókokhoz való."
  },
  {
    "id": "ru-2026-101",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Hálózati operációs rendszerek",
    "prompt": "Melyik Windows Server szerepkör szükséges weboldal hosztolásához?",
    "options": [
      "IIS",
      "DHCP",
      "Apache",
      "Hyper-V"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "A Windows Server beépített webszerver szerepköre az IIS (Internet Information Services). Az Apache külső szoftver, a DHCP címeket oszt, a Hyper-V virtualizációt ad."
  },
  {
    "id": "ru-2026-102",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Hálózati operációs rendszerek",
    "prompt": "Mi a SYSVOL mappa szerepe a domain controlleren?",
    "options": [
      "A rendszer biztonsági mentésének tárolása",
      "Felhasználói profilok tárolása",
      "DNS zónák tárolása",
      "A csoportházirendek és logon script-ek tárolása"
    ],
    "correct": [
      3
    ],
    "multi": false,
    "explanation": "A tartományvezérlőkön megosztott és replikált SYSVOL mappa tárolja a csoportházirendek (GPO) fájljait és a bejelentkezési (logon) szkripteket a kliensek számára."
  },
  {
    "id": "ru-2026-103",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Hálózati operációs rendszerek",
    "prompt": "Melyik PowerShell parancs hoz létre új Acitve Directory felhasználót?",
    "options": [
      "Add-User",
      "Set-ADUser",
      "New-ADUser",
      "Create-User"
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "A PowerShell ActiveDirectory moduljában a New-ADUser parancsmag hoz létre új fiókot. A Set-ADUser meglévő felhasználót módosít, az Add-User és Create-User nem létezik."
  },
  {
    "id": "ru-2026-104",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Hálózati operációs rendszerek",
    "prompt": "Melyik parancs állítja le a Windows-t futtató számítógépet azonnal?",
    "options": [
      "shutdown /s /t 0",
      "halt",
      "poweroff",
      "init 0"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "Windowsban a shutdown /s /t 0 azonnal leállítja a gépet (/s: leállítás, /t 0: 0 mp késleltetés). A halt, a poweroff és az init 0 Linux/Unix rendszerek parancsai."
  },
  {
    "id": "ru-2026-105",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Hálózati operációs rendszerek",
    "prompt": "Melyik szolgáltatás biztosítja a központi frissítések kezelését?",
    "options": [
      "Windows Update",
      "WDS",
      "WSUS",
      "ADFS"
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "A WSUS (Windows Server Update Services) segítségével a rendszergazda központilag hagyhatja jóvá és oszthatja szét a Microsoft-frissítéseket a hálózat gépeire."
  },
  {
    "id": "ru-2026-106",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Hálózati operációs rendszerek",
    "prompt": "Melyik szolgáltatás használható felügyelet nélküli telepítésekhez?",
    "options": [
      "WDS",
      "WSUS",
      "FSRM",
      "ADFS"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "A WDS (Windows Deployment Services) hálózaton (PXE) keresztül támogatja az operációs rendszerek központi, akár felügyelet nélküli telepítését. A WSUS frissítésekre való."
  },
  {
    "id": "ru-2026-107",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Hálózati operációs rendszerek",
    "prompt": "Miért fontos a DNS az Active Directory működésében?",
    "options": [
      "Nem fontos hozzá",
      "Mert ott tárolja a jelszavakat",
      "Mert az AD teljes mértékben a DNS-re támaszkodik",
      "Mert a DHCP helyett használja"
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "Az Active Directory szerkezetileg és működésileg a DNS-re épül: DNS SRV rekordokon keresztül találják meg a kliensek a tartományvezérlőket és hitelesítési szolgáltatásaikat."
  },
  {
    "id": "ru-2026-108",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Hálózati operációs rendszerek",
    "prompt": "Mi a GPO célja?",
    "options": [
      "Hálózati jelszavak kezelése",
      "Felhasználók és számítógépek beállításainak központi kezelése",
      "Kizárólag szoftverek automatikus telepítése",
      "Központi címtár megvalósítása"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "A GPO (Group Policy Object) a tartománybeli felhasználók és számítógépek biztonsági, rendszer- és szoftverbeállításainak központi kiosztását és érvényesítését teszi lehetővé."
  },
  {
    "id": "ru-2026-109",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Hálózati operációs rendszerek",
    "prompt": "Mi a különbség a munkacsoport és a tartomány között?",
    "options": [
      "A tartományban nem kell jelszavakat használni",
      "A munkacsoportban mindig van egy Domian Controller",
      "A munkacsoport decentralizált, a tartomány központilag menedzselt",
      "A munkacsoport nagy rendszerek esetén ajánlott"
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "Munkacsoportban minden számítógép saját helyi fiókokkal és szabályokkal működik (decentralizált), míg a tartományban a tartományvezérlő központilag kezeli a hitelesítést és a házirendeket."
  },
  {
    "id": "ru-2026-110",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Hálózati operációs rendszerek",
    "prompt": "Mi a Hyper-V?",
    "options": [
      "Párhuzamosságot támogató technológia Intel processzorokban",
      "Virtualizációs technológia Windows Server alatt",
      "Titkosítási szolgáltatás",
      "Nyomtatómegosztó szolgáltatás"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "A Hyper-V a Microsoft virtualizációs technológiája (1-es típusú hypervisor), amellyel Windows Server alatt virtuális gépek hozhatók létre és üzemeltethetők."
  },
  {
    "id": "ru-2026-111",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Hálózati operációs rendszerek",
    "prompt": "Mi a Windows Server Core előnye?",
    "options": [
      "Csak grafikus felületet tartalmaz",
      "Nem futtatható fizikai gépen, csak virtuálisan",
      "Kevesebb erőforrást használ, kisebb támadási felület",
      "Több RAM-ot képes kezelni"
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "A Windows Server Core a teljes grafikus felület nélküli kiadás, így kevesebb erőforrást igényel, kevesebb frissítést kér és kisebb a támadási felülete."
  },
  {
    "id": "ru-2026-112",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Hálózati operációs rendszerek",
    "prompt": "Az alábbiak közül melyik parancs jeleníti meg a fájl tartalmát oldalanként?",
    "options": [
      "less",
      "cat",
      "head",
      "nano"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "Linuxban a less parancs oldalanként jeleníti meg a fájl tartalmát, és előre-hátra görgetést is kínál. A cat a teljes fájlt kiírja, a head csak az elejét, a nano pedig szerkesztő."
  },
  {
    "id": "ru-2026-113",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Hálózati operációs rendszerek",
    "prompt": "Melyik szolgáltatás futtatja az Apache webszervert?",
    "options": [
      "httpd",
      "nginx",
      "apache",
      "www"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "RHEL-alapú Linux-disztribúciókon (pl. CentOS, Fedora) az Apache webszerver szolgáltatásneve httpd (Debian/Ubuntu alatt apache2). Az nginx egy különálló webszerver."
  },
  {
    "id": "ru-2026-114",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Hálózati operációs rendszerek",
    "prompt": "Melyik konfigurációs fájl tartalmazza az Apache fő beállításait?",
    "options": [
      "/etc/httpd.conf",
      "/etc/apache/main.conf",
      "/etc/apache2/apache2.conf",
      "/etc/nginx/nginx.conf"
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "Debian és Ubuntu rendszereken az Apache fő konfigurációs fájlja az /etc/apache2/apache2.conf. RHEL alatt /etc/httpd/conf/httpd.conf található; az /etc/httpd.conf hibás útvonal."
  },
  {
    "id": "ru-2026-115",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Hálózati operációs rendszerek",
    "prompt": "Melyik szolgáltatás felelős fájlmegosztásért Windows felé Linuxon?",
    "options": [
      "Samba",
      "NFS",
      "DNS",
      "SSH"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "A Samba az SMB/CIFS protokollt megvalósító Linux-szolgáltatás, amellyel fájlok és nyomtatók oszthatók meg Windows-kliensekkel. Az NFS főként Unix/Linux rendszerek között használatos."
  },
  {
    "id": "ru-2026-116",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Hálózati operációs rendszerek",
    "prompt": "Melyik parancs listázza a cron feladatokat?",
    "options": [
      "cron -list",
      "crontab -l",
      "list-cron",
      "systemctl cron"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "Linuxban a crontab -l (-l: list) parancs listázza az aktuális felhasználó időzített cron feladatait. A cron -list, list-cron és systemctl cron hibás szintaxisú."
  },
  {
    "id": "ru-2026-117",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Hálózati operációs rendszerek",
    "prompt": "Melyik kulcsszó biztosít root jogosultságot ideiglenesen az aktuális parancshoz?",
    "options": [
      "su",
      "admin",
      "sudo",
      "doasroot"
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "A sudo egyetlen parancs erejéig, ideiglenesen biztosít root jogosultságot a szabályzat alapján, míg a su új felhasználói munkamenetet vált."
  },
  {
    "id": "ru-2026-118",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Hálózati operációs rendszerek",
    "prompt": "Melyik virtualizációs technológia telepíthető Linux operációs rendszerre?",
    "options": [
      "VMware ESXi",
      "KVM",
      "Hyper-V",
      "Virtual PC"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "A KVM (Kernel-based Virtual Machine) közvetlenül a Linux kernelbe integrált hipervizor; az ESXi bare-metal, a Hyper-V és a Virtual PC pedig windowsos megoldás."
  },
  {
    "id": "ru-2026-119",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Hálózati operációs rendszerek",
    "prompt": "Melyik parancs frissíti az összes csomagot?",
    "options": [
      "apt upgrade",
      "apt install",
      "apt refresh",
      "apt update"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "Az apt upgrade ténylegesen frissíti a telepített csomagokat az elérhető újabb verziókra; az apt update csak a csomaglistát tölti le, az apt install pedig telepít."
  },
  {
    "id": "ru-2026-120",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Hálózati operációs rendszerek",
    "prompt": "Melyik parancs kapcsolja be az ufw tűzfalat?",
    "options": [
      "ufw start",
      "ufw enable",
      "ufw up",
      "systemctl ufw"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "Az ufw tűzfalat az ufw enable parancs kapcsolja be és engedélyezi automatikus indulásra; az ufw start és az ufw up nem érvényes alparancs."
  },
  {
    "id": "ru-2026-121",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Hálózati operációs rendszerek",
    "prompt": "Melyik parancs tiltja le a 80-as portot ufw alatt?",
    "options": [
      "ufw block 80",
      "iptables -D 80",
      "ufw deny 80/tcp",
      "firewall-cmd - remove-port80"
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "Az ufw deny 80/tcp szabály tiltja a 80-as TCP port forgalmát (HTTP). Az ufw block szintaxis hibás, a firewall-cmd pedig más tűzfalhoz (firewalld) tartozik."
  },
  {
    "id": "ru-2026-122",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Hálózati operációs rendszerek",
    "prompt": "Melyik parancs mutatja az összes betöltött környezeti változót?",
    "options": [
      "echo $PATH",
      "printenv PATH",
      "set PATH",
      "env"
    ],
    "correct": [
      3
    ],
    "multi": false,
    "explanation": "Az env parancs paraméter nélkül listázza az összes exportált környezeti változót, míg az echo $PATH és a printenv PATH csak a PATH értékét mutatja."
  },
  {
    "id": "ru-2026-123",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Hálózati operációs rendszerek",
    "prompt": "Melyik fájl állítja be a felhasználó környezeti változóit belépéskor?",
    "options": [
      "~/.bashrc",
      "/etc/profile",
      "/etc/environment",
      "/etc/shells"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "A ~/.bashrc a felhasználó saját shell-beállításait és változóit tölti be; az /etc/profile és az /etc/environment rendszerszintű fájlok, az /etc/shells pedig a héjakat sorolja fel."
  },
  {
    "id": "ru-2026-124",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Hálózati operációs rendszerek",
    "prompt": "Melyik paranccsal rögzíthető a hálózati forgalom?",
    "options": [
      "tcpdump",
      "ping -v",
      "netcat",
      "dig"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "A tcpdump parancssori csomagelemző, amely valós időben rögzíti a hálózati forgalmat. A ping csak elérhetőséget tesztel, a dig DNS-lekérdezésre, a netcat adatkapcsolatra való."
  },
  {
    "id": "ru-2026-125",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Hálózati operációs rendszerek",
    "prompt": "Melyik parancs mutatja meg a rendszer által tárolt időt Linux alatt?",
    "options": [
      "time",
      "date",
      "uptime",
      "clock"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "A date parancs jeleníti meg a rendszer dátumát és pontos idejét; az uptime csak a működési időt mutatja, a time pedig egy parancs futási idejét méri."
  },
  {
    "id": "ru-2026-126",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Hálózati operációs rendszerek",
    "prompt": "Melyik parancs másolja a nyilvános kulcsot egy távoli szerverre?",
    "options": [
      "ssh-copy-id user@host",
      "scp id_rsa.pub user@host:/etc/ssh/",
      "cat id_rsa.pub >> ~/.ssh/authorized_keys",
      "ssh -i id_rsa.pub"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "Az ssh-copy-id biztonságosan hozzáfűzi a helyi nyilvános kulcsot a távoli ~/.ssh/authorized_keys fájlhoz, és beállítja a megfelelő jogosultságokat is."
  },
  {
    "id": "ru-2026-127",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Felhőszolgáltatások",
    "prompt": "Mi a felhőszolgáltatások egyik legfontosabb előnye?",
    "options": [
      "Rugalmasság és skálázhatóság",
      "Csak helyileg telepíthető, használható",
      "Mindig olcsóbb",
      "Nincs szükség internetre"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "A felhőszolgáltatások fő előnye, hogy az erőforrások igény szerint gyorsan skálázhatók és rugalmasan alakíthatók; nem mindig olcsóbbak, és jellemzően internetkapcsolatot igényelnek."
  },
  {
    "id": "ru-2026-128",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Felhőszolgáltatások",
    "prompt": "Melyik NEM felhőszolgáltatási modell?",
    "options": [
      "IaaS",
      "PaaS",
      "LaaS",
      "SaaS"
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "A három alapvető felhőszolgáltatási modell az IaaS, a PaaS és a SaaS. A LaaS nem számít elfogadott, szabványos felhőszolgáltatási modellnek."
  },
  {
    "id": "ru-2026-129",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Felhőszolgáltatások",
    "prompt": "Mi a PaaS lényege?",
    "options": [
      "Teljes operációs rendszert ad",
      "Csak fájltárolást nyújt",
      "Csak virtualizációt ad",
      "Fejlesztési és futtatási környezet biztosítása"
    ],
    "correct": [
      3
    ],
    "multi": false,
    "explanation": "A PaaS (Platform as a Service) kész fejlesztési, tesztelési és futtatási környezetet ad a szolgáltató által kezelt infrastruktúrán, így a fejlesztő csak a kódra koncentrálhat."
  },
  {
    "id": "ru-2026-130",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Felhőszolgáltatások",
    "prompt": "Melyik NEM felhő telepítési modell?",
    "options": [
      "Public Cloud",
      "Desktop Cloud",
      "Private Cloud",
      "Hybrid Cloud"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "A klasszikus felhő telepítési modellek a Public, a Private és a Hybrid Cloud (valamint a Community Cloud); a Desktop Cloud nem hivatalos telepítési modell."
  },
  {
    "id": "ru-2026-131",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Felhőszolgáltatások",
    "prompt": "Mit jelent a „pay-as-you-go” modell?",
    "options": [
      "Csak a ténylegesen használt erőforrásokért fizetünk",
      "Havi fix díjat kell fizetni",
      "Egyszeri licencdíj van",
      "Ingyenes minden szolgáltatás"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "A pay-as-you-go (használatalapú) árazásban nincs előre lekötött fix kapacitási díj: pontosan a ténylegesen elfogyasztott számítási, tárolási és hálózati erőforrásokért fizetünk."
  },
  {
    "id": "ru-2026-132",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Felhőszolgáltatások",
    "prompt": "Mi a georedundancia?",
    "options": [
      "Adatok több különálló szerveren való tárolása ugyanabban a datacenterben",
      "Az adatok titkosítása földrajzi metaadatokkal",
      "Adatok több földrajzi helyen való tárolása",
      "Különböző felhőszolgáltatók közötti terheléselosztás"
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "A georedundancia során az adatok másolatait egymástól távoli földrajzi régiókban tárolják, hogy helyi katasztrófa vagy adatközpont-kiesés esetén se vesszenek el."
  },
  {
    "id": "ru-2026-133",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Felhőszolgáltatások",
    "prompt": "Mit jelent a CI/CD?",
    "options": [
      "Konténerizációs infrastruktúra és cloud deployment",
      "Continuous Inspection / Continuous Debugging",
      "Folyamatos integráció és folyamatos szállítás",
      "Felhőszolgáltatások közötti dinamikus konfiguráció"
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "A CI/CD a Continuous Integration és Continuous Delivery/Deployment rövidítése: a kód automatikus integrációját, tesztelését és folyamatos szállítását jelenti."
  },
  {
    "id": "ru-2026-134",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Felhőszolgáltatások",
    "prompt": "Mi a Kubernetes fő feladata?",
    "options": [
      "Virtuális gépek erőforrásainak központi allokálása",
      "Mikroszervizek közötti hálózati titkosítás biztosítása",
      "Alkalmazások verziókövetése és kódrepository kezelése",
      "Konténerek ütemezése és menedzselése"
    ],
    "correct": [
      3
    ],
    "multi": false,
    "explanation": "A Kubernetes konténerorchestrációs platform, amely automatizálja a konténerek ütemezését, skálázását, hálózatát és öngyógyítását klaszterben; nem VM-hipervizor vagy verziókövető."
  },
  {
    "id": "ru-2026-135",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Felhőszolgáltatások",
    "prompt": "Mi a Zero Trust modell lényege?",
    "options": [
      "Senki sem megbízható alapértelmezésben",
      "Csak a belső hálózat felhasználói kapnak automatikus bizalmat",
      "Minden erőforráshoz egyszeri hitelesítés elegendő",
      "A titkosítás megléte garantálja a teljes biztonságot"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "A Zero Trust modell alapelve, hogy sem belső, sem külső hálózati szereplő nem kap automatikus bizalmat: minden kérést folyamatosan hitelesíteni és jogosultság szerint ellenőrizni kell."
  },
  {
    "id": "ru-2026-136",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Felhőszolgáltatások",
    "prompt": "Mi a Microsoft Azure Virtual Machines fő szerepe?",
    "options": [
      "Tárhely szolgáltatás",
      "DNS szolgáltatás",
      "Virtuális gépek futtatása",
      "CDN szolgáltatás"
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "Az Azure Virtual Machines egy IaaS szolgáltatás, amely skálázható virtuális gépek létrehozását és futtatását biztosítja a felhőben, nem DNS-, CDN- vagy egyszerű fájltárhely."
  },
  {
    "id": "ru-2026-137",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Felhőszolgáltatások",
    "prompt": "Mi a Google App Engine funkciója?",
    "options": [
      "Webalkalmazások futtatása",
      "Tárhely szolgáltatás",
      "DNS szolgáltatás",
      "VPN szolgáltatás"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "A Google App Engine menedzselt PaaS platform, amely webalkalmazások és API-k futtatására, valamint automatikus skálázására szolgál infrastruktúra-kezelés nélkül."
  },
  {
    "id": "ru-2026-138",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Felhőszolgáltatások",
    "prompt": "Mire használhatóak a konténerek?",
    "options": [
      "VPN működtetésére",
      "Fájlok titkosítására",
      "DNS szolgáltatásra",
      "Alkalmazások könnyű csomagolására és hordozására"
    ],
    "correct": [
      3
    ],
    "multi": false,
    "explanation": "A konténerek az alkalmazást és függőségeit egységes, könnyűsúlyú csomagba zárják, így az különböző környezetekben (fejlesztés, teszt, éles) kiszámíthatóan hordozható és futtatható."
  },
  {
    "id": "ru-2026-139",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Felhőszolgáltatások",
    "prompt": "Mit jelent a vertical scaling?",
    "options": [
      "Újabb szerverek hozzáadása a rendszerhez azonos feladatokra",
      "Alkalmazások elosztása különböző földrajzi régiók között a teljesítmény javítására",
      "Erőforrások növelése egyetlen szerveren",
      "Külön hálózati szegmensek létrehozása a terhelés csökkentése érdekében"
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "A vertical scaling (vertikális skálázás, scale up) egyetlen meglévő szerver erőforrásainak (CPU, RAM, tárhely) növelése; új példányok hozzáadása a horizontális skálázás."
  },
  {
    "id": "ru-2026-140",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Felhőszolgáltatások",
    "prompt": "Mi a multi-region deployment előnye?",
    "options": [
      "Felhasználói adatok automatikus titkosítása minden régióban",
      "Minden alkalmazás teljesítményének garantált növekedése automatikusan",
      "Az alkalmazások frissítéseinek ritkábbá tétele",
      "Jobb rendelkezésre állás és hibatűrés"
    ],
    "correct": [
      3
    ],
    "multi": false,
    "explanation": "A több régiós telepítés (multi-region deployment) növeli a rendelkezésre állást és a hibatűrést, hiszen egy régió kiesésekor egy másik régió átveheti a kiszolgálást."
  },
  {
    "id": "ru-2026-141",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Felhőszolgáltatások",
    "prompt": "Mit jelent a felhőalapú költségoptimalizálás?",
    "options": [
      "Erőforrások túlméretezése a jövőbeni igények biztosítására",
      "Erőforrások méretezése a valós használathoz",
      "Szolgáltatások előfizetésének növelése a redundancia érdekében",
      "Alkalmazások automatikus migrálása drágább régiókba a teljesítmény érdekében"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "A felhős költségoptimalizálás célja az erőforrások (méret, példányszám, futásidő) valós terheléshez igazítása, elkerülve a felesleges túlméretezést és az üresjáratban fizetett kapacitást."
  },
  {
    "id": "ru-2026-142",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Felhőszolgáltatások",
    "prompt": "Mi az Azure SQL Database?",
    "options": [
      "Virtuális gépen futtatott önálló SQL Server példány",
      "Felhőben elérhető NoSQL alapú adatbázis",
      "Felhőben elérhető relációs adatbázis-szolgáltatás",
      "Adattárház megoldás kifejezetten analitikai feldolgozásra"
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "Az Azure SQL Database teljesen menedzselt, felhőalapú PaaS relációs adatbázis-szolgáltatás (SQL Server motorral), szemben az önálló VM-példánnyal vagy a NoSQL tárolókkal."
  },
  {
    "id": "ru-2026-143",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Felhőszolgáltatások",
    "prompt": "Mit jelent az IoT (Internet of Things)?",
    "options": [
      "Kizárólag szenzoradatok gyűjtését és tárolását helyi adatbázisban",
      "Felhőalapú alkalmazások fejlesztési platformját webes környezetben",
      "Eszközök hálózatba kapcsolását és adatcseréjét az interneten keresztül",
      "Hagyományos számítógépek és szerverek közötti internetes kommunikációt"
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "Az IoT (Dolgok Internete) fizikai eszközök (szenzorok, vezérlők, okoseszközök) hálózatba kapcsolását és automatizált internetes adatcseréjét jelenti."
  },
  {
    "id": "ru-2026-144",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Felhőszolgáltatások",
    "prompt": "Melyik protokollt használják gyakran IoT üzenetküldésre?",
    "options": [
      "IMAP",
      "SNMP",
      "MQTT",
      "FTP"
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "Az MQTT pehelykönnyű, publish/subscribe alapú protokoll, amelyet kis sávszélesség- és energiaigénye miatt elterjedten használnak IoT üzenetküldésre; az IMAP levelező, az FTP fájlküldő protokoll."
  },
  {
    "id": "ru-2026-145",
    "years": [
      2026
    ],
    "source": "exam",
    "topic": "Felhőszolgáltatások",
    "prompt": "Mire használják az IoT-ban a felhőszolgáltatásokat?",
    "options": [
      "Kizárólag eszközök firmware-frissítésére",
      "Valós idejű hálózati forgalom útvonalválasztására az eszközök között",
      "Eszközök közötti közvetlen Bluetooth kommunikáció biztosítására",
      "Adatok tárolására és feldolgozására"
    ],
    "correct": [
      3
    ],
    "multi": false,
    "explanation": "Az IoT eszközök gyakran korlátozott memóriájúak és számítási kapacitásúak, ezért a felhőszolgáltatások végzik a nagy mennyiségű szenzoradat központi tárolását, elemzését és feldolgozását."
  },
  {
    "id": "ru-2025-1",
    "years": [
      2025
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Mi az első teendő, ha a PC nem indul el az összeszerelés után?",
    "options": [
      "Azonnal ki kell cserélni az alaplapot",
      "A processzor cseréje lehet a megoldás",
      "Ellenőrizzük az összes csatlakozót, a tápegység működését, és végezzünk CMOS- resetet",
      "Tisztítsuk meg a ventilátorokat",
      "Távolítsuk el az összes RAM modult"
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "Összeszerelés utáni indulási hiba esetén az alapvető hibakeresés a táp- és kábelcsatlakozások ellenőrzésével, a tápegység tesztelésével és CMOS-resettel indul, nem azonnali alkatrészcserével."
  },
  {
    "id": "ru-2025-2",
    "years": [
      2025
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Miért fontos az ESD-védelem a PC szét- és összeszerelése során?",
    "options": [
      "Megakadályozza, hogy a PC túlmelegedjen",
      "Megvédi az alkatrészeket a statikus elektromosság okozta károktól",
      "Csökkenti a zajszintet működés közben",
      "Megnöveli az alkatrészek élettartamát",
      "Biztosítja, hogy az összeszerelés gyorsabb legyen"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "Az ESD (elektrosztatikus kisülés) nagy feszültségimpulzussal tönkreteheti az érzékeny félvezetőket, ezért az ESD-védelem a statikus elektromosság okozta károsodást előzi meg."
  },
  {
    "id": "ru-2025-3",
    "years": [
      2025
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Milyen problémát jelezhetnek a BIOS hibaüzenetei vagy sípoló hangok a PC indításakor?",
    "options": [
      "Az operációs rendszer hiányzik vagy sérült",
      "Az alaplap meghibásodását",
      "Hardverproblémák, például RAM, GPU vagy CPU hibák",
      "A BIOS verziója elavult",
      "Az USB-eszközök inkompatibilitását"
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "A BIOS/UEFI POST (Power-On Self-Test) sípolókódjai és hibaüzenetei az operációs rendszer betöltése előtti alapvető hardverhibákat (például RAM, GPU vagy CPU) jelzik."
  },
  {
    "id": "ru-2025-4",
    "years": [
      2025
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Mi a feladata a CMOS akkumulátornak az alaplapon?",
    "options": [
      "Biztosítja a teljes alaplap tápellátását a kikapcsolt állapotban",
      "Megőrzi a BIOS beállításait és az időt, amikor a számítógép nincs feszültség alatt",
      "Feszültséget biztosít a processzornak indításkor",
      "Tárolja az operációs rendszer indítási konfigurációját",
      "Segíti a hőmérséklet-érzékelők működését"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "A CMOS-elem (jellemzően CR2032) táplálja a valós idejű órát (RTC) és tartja meg a BIOS/UEFI beállításokat, amikor a gép le van választva a hálózati feszültségről."
  },
  {
    "id": "ru-2025-5",
    "years": [
      2025
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Miért fontos a megfelelő kábelkezelés a PC összeszerelésekor?",
    "options": [
      "Esztétikai okokból van rá szükség",
      "Javítja a légáramlást, csökkenti a komponensek hőmérsékletét, és megkönnyíti a karbantartást",
      "Növeli az alaplapon található csatlakozások számát",
      "Csökkenti a tápegység fogyasztását"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "A rendezett kábelkezelés nem akadályozza a gépházon belüli légáramlást, így javul a hűtés, alacsonyabb marad a hőmérséklet, és a későbbi szerelés, karbantartás is átláthatóbb."
  },
  {
    "id": "ru-2025-6",
    "years": [
      2025
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Mi az IoT (Internet of Things) alapvető célja?",
    "options": [
      "Az internethasználat hatékonyságának növelése",
      "Mobiltelefonok és számítógépek összekapcsolása",
      "Az eszközök közötti kommunikáció és adatmegosztás automatizálása az interneten keresztül",
      "Emberi beavatkozás nélküli adattárolás",
      "Adatbiztonság növelése"
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "Az IoT alapcélja, hogy a hálózatba kötött fizikai eszközök emberi beavatkozás nélkül, automatizáltan kommunikáljanak és osszanak meg adatokat az interneten keresztül."
  },
  {
    "id": "ru-2025-7",
    "years": [
      2025
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Mit jelent a duplex nyomtatás?",
    "options": [
      "Monokróm nyomtatást",
      "Kétoldalas nyomtatást",
      "Gyorsított nyomtatási módot",
      "Nagy méretű dokumentumok nyomtatását",
      "Színes nyomtatási módot"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "A duplex nyomtatás kétoldalas nyomtatást jelent, vagyis a nyomtató automatikusan a lap mindkét oldalára nyomtat, amivel papír takarítható meg."
  },
  {
    "id": "ru-2025-8",
    "years": [
      2025
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Miért fontos az ergonomikus kialakítás a perifériáknál?",
    "options": [
      "Csökkenti a kényelmetlenséget és megelőzi a hosszan tartó használat okozta egészségügyi problémákat",
      "Esztétikai szempontok miatt",
      "Csökkenti az energiafogyasztást",
      "Csak a költségek csökkentése érdekében",
      "Meghosszabbítja az eszköz élettartamát"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "Az ergonomikus perifériák (például billentyűzet, egér) a természetes test- és kéztartást támogatják, csökkentve a kényelmetlenséget és a tartós használatból eredő terheléses panaszokat."
  },
  {
    "id": "ru-2025-9",
    "years": [
      2025
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Mit jelent a monitorokon az IPS paneltechnológia?",
    "options": [
      "Nagyobb felbontást biztosít",
      "A monitor gyorsabb válaszidejét",
      "Kiváló színvisszaadást és széles betekintési szöget kínál",
      "A monitor méretét befolyásolja"
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "Az IPS (In-Plane Switching) panelek előnye a pontos színvisszaadás és a széles betekintési szög, még oldalról nézve sem torzulnak jelentősen a színek."
  },
  {
    "id": "ru-2025-10",
    "years": [
      2025
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Mire használják a dokkoló állomásokat laptopoknál?",
    "options": [
      "A laptop hűtésének javítására",
      "Az internetkapcsolat biztosítására",
      "Különböző perifériák, például monitorok, egerek és billentyűzetek stb. csatlakoztatására egyetlen helyen",
      "A laptop energiatakarékos üzemmódjának aktiválására",
      "A laptop képernyőjének felnagyítására"
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "A dokkolóállomás egyetlen csatlakozáson (például USB-C vagy Thunderbolt) keresztül köt össze több perifériát (monitorok, egér, billentyűzet, hálózat) a laptoppal."
  },
  {
    "id": "ru-2025-11",
    "years": [
      2025
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "A MBR partíciós séma legfeljebb hány elsődleges partíciót támogat merevlemezenként?",
    "options": [
      "1",
      "2",
      "4",
      "16",
      "32"
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "Az MBR (Master Boot Record) partíciós táblában 4 darab 16 bájtos bejegyzés van, ezért legfeljebb 4 elsődleges partíció hozható létre lemezenként (több logikaihoz kiterjesztett kell)."
  },
  {
    "id": "ru-2025-12",
    "years": [
      2025
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Egy négymagos, Hyper Threading-et támogató processzor hány utasítást tud egyidejűleg elvégezni optimális esetben?",
    "options": [
      "1",
      "2",
      "4",
      "8",
      "16",
      "32"
    ],
    "correct": [
      3
    ],
    "multi": false,
    "explanation": "A Hyper-Threading magonként 2 logikai szál párhuzamos kezelését teszi lehetővé, így 4 fizikai mag optimális esetben 4×2 = 8 utasításszálat tud egyidejűleg feldolgozni."
  },
  {
    "id": "ru-2025-13",
    "years": [
      2025
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "RAID 6 esetén mennyi a lemezek minimális száma?",
    "options": [
      "1",
      "2",
      "3",
      "4",
      "5",
      "6",
      "7"
    ],
    "correct": [
      3
    ],
    "multi": false,
    "explanation": "A RAID 6 csíkozást és kettős elosztott paritást alkalmaz, így legfeljebb 2 lemez kiesését is túléli. Ezért az értelmes működéshez minimum 4 merevlemez szükséges."
  },
  {
    "id": "ru-2025-14",
    "years": [
      2025
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Milyen színű vezetékpárok cserélődnek meg az 568A és az 568B szabványok sorrendjében?",
    "options": [
      "Zöld és kék",
      "Zöld és narancs",
      "Zöld és barna",
      "Kék és zöld",
      "Kék és narancs"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "A T568A és T568B bekötésben csak a zöld (1-2 vagy 3-6) és a narancs érpár cserél helyet; a kék (4-5) és a barna (7-8) pár azonos pozícióban marad."
  },
  {
    "id": "ru-2025-15",
    "years": [
      2025
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Milyen színekből épül fel a CMYK színmodell?",
    "options": [
      "Cián, Vörös, Sárga, Fekete",
      "Cián, Bíbor, Sárga, Fekete",
      "Cián, Vörös, Zöld, Sárga",
      "Cián, Fekete, Zöld, Sárga"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "A nyomtatásban használt szubtraktív CMYK modell alapszínei a cián (Cyan), a bíbor (Magenta), a sárga (Yellow) és a kulcsszínként szolgáló fekete (Key/Black)."
  },
  {
    "id": "ru-2025-16",
    "years": [
      2025
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Az alábbiak közül melyik károkozó program képes sebezhetőségeket kihasználva, felhasználói közreműködés nélkül terjedni?",
    "options": [
      "Féreg",
      "Vírus",
      "Egyik sem",
      "Trójai"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "A féreg (worm) önállóan, hálózati sebezhetőségeken keresztül terjed felhasználói beavatkozás nélkül; a vírus gazdaprogramot igényel, a trójai pedig megtévesztéssel veteti rá magát a felhasználóra."
  },
  {
    "id": "ru-2025-17",
    "years": [
      2025
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Az alábbiak közül melyik félvezető alapú adattároló?",
    "options": [
      "CD",
      "Floppy",
      "HDD",
      "SSD",
      "Mágnes szalag",
      "DVD"
    ],
    "correct": [
      3
    ],
    "multi": false,
    "explanation": "Az SSD (Solid State Drive) mozgó alkatrész nélküli, NAND flash félvezető memóriára épül. A CD/DVD optikai, a floppy, a HDD és a mágnesszalag mágneses tároló."
  },
  {
    "id": "ru-2025-18",
    "years": [
      2025
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Az ATX tápegység hány tűs csatlakozóval kapcsolódik az alaplaphoz?",
    "options": [
      "20 vagy 24",
      "16 vagy 18",
      "20 vagy 22",
      "18 vagy 22",
      "24 vagy 26"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "A régi ATX alaplapok 20 tűs, a modernebbek 24 tűs fő tápcsatlakozót használnak; ezért a tápegységek jellemzően 20 vagy 20+4 (24) tűs főcsatlakozóval rendelkeznek."
  },
  {
    "id": "ru-2025-19",
    "years": [
      2025
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Mit jelent a RISC rövidítés?",
    "options": [
      "Csökkentett utasításkészletű architektúra",
      "Többszálú utasítás végrehajtást támogató architektúra",
      "Veszélyes kódot tartalmazó program",
      "Szabványos biztonsági előírások"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "A RISC (Reduced Instruction Set Computer) csökkentett, egyszerű utasításkészletű processzorarchitektúra, ahol az utasítások gyorsan, gyakran egyetlen órajelciklus alatt futnak le."
  },
  {
    "id": "ru-2025-20",
    "years": [
      2025
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Mi NEM igaz az interpretált nyelvekre?",
    "options": [
      "Az interpretált nyelvek nem igényelnek fordítást futás előtt",
      "Az interpretált nyelvek kódját közvetlenül végrehajtja egy futtatókörnyezet",
      "Az interpretált nyelvek általában gyorsabbak, mint a lefordított nyelvek",
      "Az interpretált nyelvek nem generálnak köztes fájlokat, mint a lefordított nyelvek",
      "Az interpretált nyelvek futás közben soronként hajtják végre a kódot"
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "Ez az állítás hamis: az interpretált nyelvek futás közben értelmezik a kódot, ezért az előre gépi kódra lefordított nyelvekhez képest jellemzően lassabbak, nem gyorsabbak."
  },
  {
    "id": "ru-2025-21",
    "years": [
      2025
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Egy elektromos berendezés 110 V-os feszültséget igényel és 22 W teljesítményű. Mennyi lesz az áramfelvétel?",
    "options": [
      "200 mA",
      "100 μA",
      "10 mA",
      "1 mA",
      "1 A"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "A teljesítmény képletéből (P = U×I) az áramerősség I = P / U = 22 W / 110 V = 0,2 A, ami pontosan 200 mA."
  },
  {
    "id": "ru-2025-22",
    "years": [
      2025
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Melyik alkatrész szolgál egy áramkörben az elektromos energia tárolására?",
    "options": [
      "kondenzátor",
      "tranzisztor",
      "tekercs",
      "dióda",
      "izzó"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "A kondenzátor elektromos töltés, illetve energia tárolására szolgál a fegyverzetei között kialakuló elektromos mezőben; a dióda egyenirányít, a tranzisztor kapcsol vagy erősít."
  },
  {
    "id": "ru-2025-23",
    "years": [
      2025
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Egy 32 bites architektúra esetén mekkora a legnagyobb megcímezhető memória mérete?",
    "options": [
      "32 GB",
      "4 GB",
      "8 GB",
      "2 GB",
      "16 MB"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "Egy 32 bites címbusz 2^32 különböző bájtcímet képes megcímezni, ami 4 294 967 296 bájt, azaz pontosan 4 GiB (gyakorlatban 4 GB) memóriaterület."
  },
  {
    "id": "ru-2025-24",
    "years": [
      2025
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Hogy nevezzük a grafikai számításokra kifejlesztett műveletvégző egységet?",
    "options": [
      "CPU",
      "VRAM",
      "Core",
      "GPU",
      "Socket"
    ],
    "correct": [
      3
    ],
    "multi": false,
    "explanation": "A GPU (Graphics Processing Unit) párhuzamos grafikai és mátrixszámításokra optimalizált processzor. A CPU általános célú, a VRAM pedig a videómemória."
  },
  {
    "id": "ru-2025-25",
    "years": [
      2025
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Mely típusú csatlakozó NEM alkalmas videójel átvitelére az alábbiakban felsoroltak közül?",
    "options": [
      "PS/2",
      "HDMI",
      "BNC",
      "RCA"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "A PS/2 port billentyűzet és egér csatlakoztatására szolgáló soros interfész, videójelet nem továbbít. A HDMI, a BNC és a sárga RCA mind alkalmas videójel átvitelére."
  },
  {
    "id": "ru-2025-26",
    "years": [
      2025
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Mit jelent a partícionálás egy SSD típusú meghajtó esetében?",
    "options": [
      "A partícionálás során egy vagy több különálló logikai tárolóegységet hozunk létre a meghajtón",
      "A partícionálás során egy vagy több különálló fizikai tárolóegységet hozunk létre a meghajtón",
      "A partícionálás során új szilárdtest tárolókat alakítunk ki a meghajtón",
      "A partícionálás az SSD meghajtók fizikai szektorainak manuális átrendezése",
      "A partícionálás az SSD meghajtók esetében nem engedélyezett"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "A partícionálás SSD-n ugyanúgy működik, mint HDD-n: a fizikai meghajtót egy vagy több logikailag elkülönített egységre osztjuk a fájlrendszerek számára."
  },
  {
    "id": "ru-2025-27",
    "years": [
      2025
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Mi történik, ha elmaradnak a szoftverfrissítések?",
    "options": [
      "Csökken a rendszer védettsége",
      "Növekszik az eszköz élettartama",
      "Csökken az eszköz fogyasztása",
      "Felgyorsul a hálózati kapcsolat",
      "Csökken a rendszer sebezhetősége"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "A szoftverfrissítések biztonsági javításokat is tartalmaznak; elmaradásuk esetén az ismert sebezhetőségek nyitva maradnak, így csökken a rendszer védettsége."
  },
  {
    "id": "ru-2025-28",
    "years": [
      2025
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Mit jelent az informatikai eszközök hardveres karbantartása?",
    "options": [
      "Az eszközök újratelepítése",
      "Az összes szoftver frissítése",
      "A felhasználók továbbképzése",
      "Az eszközök rendszeres tisztítása",
      "Az eszközök gyakori cseréje"
    ],
    "correct": [
      3
    ],
    "multi": false,
    "explanation": "A hardveres karbantartás a fizikai eszközök állapotmegóvását, így főként rendszeres portalanításukat, tisztításukat és a hűtés ellenőrzését jelenti; a frissítés szoftveres feladat."
  },
  {
    "id": "ru-2025-29",
    "years": [
      2025
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Egy 1Mbps átviteli sebességű hálózati kapcsolat 2 perc alatt (maximum) hány bit átvitelére képes?",
    "options": [
      "960.000",
      "480.000.000",
      "180.000.000",
      "60.000.000",
      "120.000.000"
    ],
    "correct": [
      4
    ],
    "multi": false,
    "explanation": "Az 1 Mbps sávszélesség 1 000 000 bit/s, 2 perc pedig 120 másodperc. A maximálisan átvihető adatmennyiség így 1 000 000×120 = 120 000 000 bit."
  },
  {
    "id": "ru-2025-30",
    "years": [
      2025
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Hány bájtos egy IPv6-os cím?",
    "options": [
      "16",
      "128",
      "48",
      "32",
      "4",
      "6"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "Egy IPv6-cím 128 bit hosszú. Mivel 1 bájt = 8 bit, a cím hossza bájtban 128 / 8 = 16 bájt (szemben az IPv4 4 bájtos hosszával)."
  },
  {
    "id": "ru-2025-31",
    "years": [
      2025
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Hogy nevezzük az olyan hálózatokat, ahol nincs kitüntetett szerver-kliens szerepkör?",
    "options": [
      "Peer-to-Peer",
      "Point-to-Point",
      "Peer-to-Point",
      "Point-to-Peer",
      "Single-to-Single"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "A Peer-to-Peer (P2P, egyenrangú) hálózatban minden csomópont kliensként és szerverként is működhet, nincs központi kitüntetett szerver szerepkör."
  },
  {
    "id": "ru-2025-32",
    "years": [
      2025
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Mit csinál a switch, ha olyan keretet kap, amiben a célállomás MAC címe nem szerepel a MAC-cím táblájában?",
    "options": [
      "Kiküldi a kapott keretet minden portjára, kivéve azt, amin az bejött",
      "Automatikusan hozzáadja a MAC címet a táblához, és továbbítja a keretet",
      "Eldobja a kapott keretet, mert nem tud vele mit kezdeni",
      "Egy ARP kérést intéz a MAC cím kiderítésére.",
      "Kiküldi a kapott keretet minden portján"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "Ismeretlen cél-MAC esetén a switch elárasztja (flooding) a keretet: minden aktív portjára kiküldi ugyanabban a VLAN-ban, kivéve azt a portot, amelyen beérkezett."
  },
  {
    "id": "ru-2025-33",
    "years": [
      2025
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Melyik biztonsági eszköz figyeli és riasztja a hálózati rendszergazdát az esetleges támadásokról?",
    "options": [
      "IDS",
      "DHCP",
      "VPN",
      "DNS",
      "SSL"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "Az IDS (Intrusion Detection System, behatolásérzékelő rendszer) elemzi a hálózati forgalmat, felismeri a gyanús mintázatokat és riasztja a rendszergazdát."
  },
  {
    "id": "ru-2025-34",
    "years": [
      2025
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Melyik támadás célja, hogy túlterhelje a hálózatot, és elérhetetlenné tegye a szolgáltatásokat?",
    "options": [
      "Man-in-the-Middle",
      "Denial of Service",
      "Social Engineering",
      "Adathalászat",
      "SQL injection"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "A DoS (Denial of Service, szolgáltatásmegtagadás) támadás célja a célrendszer erőforrásainak vagy sávszélességének kimerítése, hogy az elérhetetlenné váljon."
  },
  {
    "id": "ru-2025-35",
    "years": [
      2025
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Milyen típusú támadás során küld a támadó nagyszámú kérést a szervernek több számítógépről, amelyek különböző földrajzi helyeken találhatók? (2025)",
    "options": [
      "DDoS támadás",
      "Ping of Death",
      "SYN elárasztás",
      "DNS mérgezés",
      "DOS támadás"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "A DDoS (Distributed Denial of Service) elosztott túlterheléses támadás, amelynél a kérések több, földrajzilag szétszórt gépről (gyakran botnetről) egyszerre érkeznek."
  },
  {
    "id": "ru-2025-36",
    "years": [
      2025
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Az alábbiak közül melyik Git utasítás szolgál a helyi repository távoli helyre másolására?",
    "options": [
      "push",
      "commit",
      "merge",
      "fetch",
      "pull"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "A git push feltölti a helyi commitokat a távoli tárolóba. A commit helyileg ment, a merge ágakat egyesít, a fetch és a pull pedig a távoli változásokat hozza le."
  },
  {
    "id": "ru-2025-37",
    "years": [
      2025
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Kik regisztrálhatnak felhasználói fiókot a GitHub rendszerébe?",
    "options": [
      "Bárki regisztrálhat, aki rendelkezik e-mail címmel",
      "Csak a Microsoft alkalmazottainak érhető el a szolgáltatás",
      "Csak a nyílt forráskódú programokat fejlesztők számára érhető el a regisztráció",
      "Csak céges e-mail címmel rendelkező fejlesztők regisztrálhatnak"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "A GitHub nyílt platform, ahol bárki ingyenesen létrehozhat fiókot egy érvényes e-mail címmel, nem korlátozódik cégekre vagy csak Microsoft-dolgozókra."
  },
  {
    "id": "ru-2025-38",
    "years": [
      2025
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Melyik állítás NEM igaz a Near Field Communication-nel (NFC) kapcsolatosan? (2025)",
    "options": [
      "Az NFC különféle szabványok összessége",
      "Kis hatótávolságú, két irányú kommunikációt tesz lehetővé",
      "Optikai kábelen valósul meg a kommunikáció",
      "Az NFC egy vezeték nélküli technológia"
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "Ez az állítás hamis: az NFC vezeték nélküli, mágneses indukción alapuló rövid hatótávú rádiós technológia, nem optikai kábelen keresztül kommunikál."
  },
  {
    "id": "ru-2025-39",
    "years": [
      2025
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Melyik három fogalom jellemzi egy projekt „hármas sikerkritériumát”, melyet projektháromszögnek is neveznek?",
    "options": [
      "Idő - Költség - Terjedelem",
      "Idő - Költség - Minőség",
      "Kockázat - Kommunikáció - Motiváció",
      "Kockázat - Kommunikáció - Költség",
      "Idő - Minőség - Erőforrás",
      "Idő - Minőség - Kockázat"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "A vizsgaanyag klasszikus projektháromszögében az idő, a költség és a minőség alkotja a három fő sikerkritériumot: az egyik megváltoztatása kihat a másik kettőre is."
  },
  {
    "id": "ru-2025-40",
    "years": [
      2025
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Egy projekt tervezése-ellenőrzése-végrehajtása során melyik diagram használata ajánlott?",
    "options": [
      "Gantt diagram",
      "Oszlop diagram",
      "Torta diagram",
      "Idő - vonal diagram"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "A Gantt-diagram időtengelyen ábrázolja a feladatok kezdését, időtartamát és egymásra épülését, ezért kiválóan alkalmas a projekt ütemtervének tervezésére és követésére."
  },
  {
    "id": "ru-2025-41",
    "years": [
      2025
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Az alábbiak közül milyen előnye van az IPv6 címzésnek az IPv4 címzéssel szemben?",
    "options": [
      "Korlátozások nélkül megoldható a végponttól végpontig való címzés",
      "Rövidebb címekkel dolgozik",
      "Nem bontja a címet hálózat és állomás azonosító részre",
      "Régebbi eszközökön is elérhető"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "Az IPv6 128 bites óriási címtere miatt nincs szükség címfordításra (NAT), így natívan megvalósítható a közvetlen végponttól végpontig tartó címzés."
  },
  {
    "id": "ru-2025-42",
    "years": [
      2025
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Melyik a legmodernebb IEEE 802.11 szabvány, mely jelenleg a kereskedelemben kapható?",
    "options": [
      "5",
      "6",
      "7",
      "8"
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "A felsoroltak közül a kereskedelmi forgalomban elérhető legújabb szabvány a Wi-Fi 7 (IEEE 802.11be), amely nagyobb sávszélességet és alacsonyabb késleltetést kínál."
  },
  {
    "id": "ru-2025-43",
    "years": [
      2025
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Az alábbiak közül milyen frekvencián NEM működik WiFi szabvány?",
    "options": [
      "2,4 GHz",
      "5 GHz",
      "6 GHz",
      "7 GHz"
    ],
    "correct": [
      3
    ],
    "multi": false,
    "explanation": "A Wi-Fi szabványok a 2,4 GHz-es, az 5 GHz-es és a Wi-Fi 6E/7 óta a 6 GHz-es sávban működnek; a 7 GHz-es tartományt nem használja Wi-Fi szabvány."
  },
  {
    "id": "ru-2025-44",
    "years": [
      2025
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Cisco forgalomirányítók milyen adminisztratív távolsággal veszik fel a statikus útvonalakat (amennyiben azt külön nem állítottuk be)?",
    "options": [
      "0",
      "1",
      "10",
      "Mindenképpen be kell állítani"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "Cisco routereken a statikus útvonal alapértelmezett adminisztratív távolsága (AD) 1. A 0 a közvetlenül kapcsolt hálózatokhoz tartozik."
  },
  {
    "id": "ru-2025-45",
    "years": [
      2025
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Melyik DHCP opció adja a DNS szerverek címeit a kliensek számára?",
    "options": [
      "4",
      "5",
      "6",
      "7"
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "A DHCP 6-os opciója adja át a DNS-kiszolgálók IP-címeit a klienseknek. A 4-es idő-, az 5-ös IEN-116 névszerver-, a 7-es pedig naplószerver-opció."
  },
  {
    "id": "ru-2025-46",
    "years": [
      2025
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Az alábbiak közül melyik állítás igaz az SNMP protokollra?",
    "options": [
      "Adott eszközről állapot információkat lehet lekérni a protokoll használatával egy monitorozó program által",
      "Segítségével az eszközök folyamatosan állapotinformációkat küldenek egy központi tárolóba",
      "Hálózati hitelesítésre szolgál",
      "Csak hálózati nyomtatókon elérhető"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "Az SNMP segítségével a menedzsment- vagy monitorozó program (NMS) szabványos MIB-adatokat kérdezhet le hálózati eszközök állapotáról és teljesítményéről."
  },
  {
    "id": "ru-2025-47",
    "years": [
      2025
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Melyik elem NEM része a második rétegbeli redundancia megvalósításának?",
    "options": [
      "Kapcsoló",
      "STP protokoll",
      "Forgalomirányító",
      "Hálózati kábelek"
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "A 2. rétegbeli (L2) redundanciát kapcsolók, redundáns kábelek és a hurkokat megelőző STP alkotja; a forgalomirányító a 3. rétegben (L3) működik."
  },
  {
    "id": "ru-2025-48",
    "years": [
      2025
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Milyen üzeneteket küld az STP protokoll?",
    "options": [
      "BPDU",
      "ARP",
      "ICMP",
      "HTTP",
      "IP"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "Az STP (Spanning Tree Protocol) a hurokmentes topológia kialakításához BPDU (Bridge Protocol Data Unit) üzeneteket cserél a kapcsolók között."
  },
  {
    "id": "ru-2025-49",
    "years": [
      2025
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Melyik eszköz rendelkezik a legkisebb Bridge ID-vel az STP-ben?",
    "options": [
      "Backup Bridge",
      "Root Bridge",
      "Master Bridge",
      "Central Bridge"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "Az STP gyökérhíd-választása során az a switch válik Root Bridge-dzsé, amelynek a legkisebb a Bridge ID-ja (prioritás és MAC-cím kombinációja)."
  },
  {
    "id": "ru-2025-50",
    "years": [
      2025
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Mi történik egy porttal az STP-ben, ha blokkolt állapotba kerül?",
    "options": [
      "Semmilyen forgalmat nem enged át",
      "Minden forgalmat átenged",
      "Csak a natív VLAN forgalmát engedi át",
      "Csak STP üzeneteket enged át"
    ],
    "correct": [
      3
    ],
    "multi": false,
    "explanation": "Blokkolt (blocking) állapotban az STP-port eldobja a felhasználói adatkereteket és nem tanul MAC-címeket, de a topológia figyeléséhez továbbra is fogadja a BPDU-kat."
  },
  {
    "id": "ru-2025-51",
    "years": [
      2025
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Mi a „deny” művelet eredménye egy hozzáférési listában?",
    "options": [
      "Az adott forgalom engedélyezése",
      "Az adott forgalom elutasítása",
      "A hozzáférési lista letiltása",
      "Az összes forgalom engedélyezése"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "Egy ACL (hozzáférési lista) bejegyzésben a deny művelet eldobja (elutasítja) a szabály feltételeire illeszkedő csomagokat; az engedélyezés a permit kulcsszó."
  },
  {
    "id": "ru-2025-52",
    "years": [
      2025
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Egy IPv4-es cím első oktettje 10000000. Milyen osztályú ez a cím?",
    "options": [
      "A",
      "B",
      "C",
      "D",
      "E"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "A bináris 10000000 decimálisan 128. Az osztályos IPv4-címzésben a 10 előtagú (128 és 191 közötti) első oktett a B osztályú címeket azonosítja."
  },
  {
    "id": "ru-2025-53",
    "years": [
      2025
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Mi a honeypot hálózat?",
    "options": [
      "Egy modern eszközökből álló hálózat a hálózati forgalom gyorsítása érdekében",
      "Egy szándékosan sebezhetőre létrehozott hálózat, hogy támadókat vonzzon és tanulmányozzon",
      "A hálózati forgalom titkosításírásra kifejlesztett megoldás",
      "A teszt jelleggel létrehozott hálózatokat nevezik így"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "A honeypot szándékosan sebezhetőnek tűnő, elkülönített csapdahálózat vagy rendszer, amelynek célja a támadók elcsábítása és módszereik megfigyelése."
  },
  {
    "id": "ru-2025-54",
    "years": [
      2025
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Milyen algoritmust használ az OSPF protokoll?",
    "options": [
      "Csillag topológia algoritmus",
      "Dijkstra algoritmus",
      "Bellman-Ford algoritmus",
      "Token-ring algoritmus"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "Az OSPF link-state protokoll a Dijkstra-féle legrövidebb út (SPF) algoritmussal számolja ki a költségalapú optimális útvonalakat; a Bellman-Fordot a RIP használja."
  },
  {
    "id": "ru-2025-55",
    "years": [
      2025
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Melyik támadás használja ki az elavult operációs rendszereket vagy alkalmazásokat?",
    "options": [
      "Adathalászat",
      "Exploit",
      "DDoS támadás",
      "Man-in-the-middle támadás"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "Az exploit olyan kód vagy technika, amely egy szoftver vagy operációs rendszer kijavítatlan sérülékenységét használja ki illetéktelen hozzáféréshez vagy támadáshoz."
  },
  {
    "id": "ru-2025-56",
    "years": [
      2025
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Mi a célja a BGP (Border Gateway Protocol) protokollnak?",
    "options": [
      "Helyi hálózatokon belüli útvonalak konfigurálása",
      "Autonóm rendszerek közötti útvonalak irányítása az interneten",
      "Switch-ek beállítása",
      "Wi-Fi hálózatok biztonságának növelése"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "A BGP (Border Gateway Protocol) külső útválasztó protokoll (EGP), amely az internet gerincén autonóm rendszerek (AS) között cserél útvonalinformációkat."
  },
  {
    "id": "ru-2025-57",
    "years": [
      2025
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Nagy hálózatok hierarchikus felosztására melyik protokoll támogatja az \"area\"-kat?",
    "options": [
      "RIP",
      "ARP",
      "EIGRP",
      "OSPF"
    ],
    "correct": [
      3
    ],
    "multi": false,
    "explanation": "Az OSPF területekkel (area) teszi lehetővé nagy hálózatok hierarchikus felosztását a 0-s backbone köré, így csökkentve a routerenkénti LSDB-méretet és CPU-terhelést."
  },
  {
    "id": "ru-2025-58",
    "years": [
      2025
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Dinamikus útválasztás esetén mit jelent a konvergencia?",
    "options": [
      "Azt az esetet, amikor a routerek leállnak",
      "Amikor minden router rendelkezik a hálózat legfrissebb útválasztási információival",
      "Amikor a hálózati forgalom megduplázódik",
      "Az az eset, amikor az összes útvonal eltávolításra kerül"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "Konvergencia akkor áll be, amikor minden router azonos, friss és ellentmondásmentes útválasztási információval rendelkezik a hálózat teljes topológiájáról."
  },
  {
    "id": "ru-2025-59",
    "years": [
      2025
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Melyik esetben előnyös a statikus NAT használata?",
    "options": [
      "Amikor kívülről egy fix IP-címről egy szerver állandóan elérhető kell, hogy legyen",
      "Amikor a hálózat nagy forgalmat generál",
      "Amikor egy router több hálózatot kezel",
      "Amikor osztályos címeket kell használni"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "A statikus NAT állandó 1:1 leképezést ad egy belső és egy publikus IP-cím között, ezért ideális kívülről mindig azonos címen elérendő belső szerverekhez."
  },
  {
    "id": "ru-2025-60",
    "years": [
      2025
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Mi jelent a VLAN fogalma?",
    "options": [
      "Egyszerű lokális hálózat",
      "Vezeték nélküli hálózat",
      "Logikailag elkülönített hálózat egy fizikai hálózaton",
      "Videóhívásra használt hálózat"
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "A VLAN (Virtual LAN) ugyanazon a fizikai kapcsolóinfrastruktúrán hoz létre egymástól logikailag elszigetelt szórási tartományokat (virtuális helyi hálózatokat)."
  },
  {
    "id": "ru-2025-61",
    "years": [
      2025
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Melyik hálózati eszköz szükséges a VLAN-ok közti forgalomirányításhoz?",
    "options": [
      "Második rétegbeli kapcsoló",
      "Access Point",
      "Forgalomirányító vagy harmadik rétegbeli kapcsoló",
      "HUB"
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "Mivel a VLAN-ok külön alhálózatok és szórási tartományok, a köztük lévő adatátvitelhez 3. rétegbeli eszköz (router vagy L3 switch) szükséges."
  },
  {
    "id": "ru-2025-62",
    "years": [
      2025
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Egy kapcsoló milyen VLAN ID-t fog rendelni a natív VLAN keretei számára 802.1Q beágyazás használata esetén?",
    "options": [
      "0",
      "1",
      "99",
      "Amit megadunk",
      "Nem rendel hozzá semmit ebben az esetben"
    ],
    "correct": [
      4
    ],
    "multi": false,
    "explanation": "Az IEEE 802.1Q szabvány szerint a natív VLAN keretei címkézetlenül (untagged) haladnak át a trunk vonalon, így nem kapnak külön VLAN ID címkét."
  },
  {
    "id": "ru-2025-63",
    "years": [
      2025
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "VLAN környezet esetén mi a szerepe a „trunk” portnak?",
    "options": [
      "A forgalom titkosítása",
      "Több VLAN forgalmát továbbítja egy porton keresztül",
      "A forgalom szűrése",
      "A sebesség növelése"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "A trunk (trönk) port egyetlen fizikai kapcsolaton képes több VLAN forgalmát továbbítani, a kereteket 802.1Q címkével megkülönböztetve."
  },
  {
    "id": "ru-2025-64",
    "years": [
      2025
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Mi a „VLAN hopping”?",
    "options": [
      "Egy olyan támadás, amelynek során a támadó hozzáférhet egy másik VLAN forgalmához",
      "A VLAN-ok közti adatcsere gyorsítása",
      "Egy módszer a VLAN-ok eltávolítására",
      "Egy technika a VLAN-ok összekapcsolására"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "A VLAN hopping olyan 2. rétegbeli támadás (például switch spoofing vagy double tagging), amellyel a támadó egy jogosulatlan, másik VLAN forgalmát is elérheti."
  },
  {
    "id": "ru-2025-65",
    "years": [
      2025
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Hogyan lehet megakadályozni, hogy egy eszköz hozzáférjen egy másik VLAN-hoz?",
    "options": [
      "Az IP-címek manuális kiosztásával",
      "A VLAN-ok közti forgalomirányítás korlátozásával",
      "Trunk portok használatával",
      "A switch beállításainak megváltoztatásával"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "Alapból a VLAN-ok elszigeteltek; a köztük zajló elérést a 3. rétegbeli forgalomirányítás (inter-VLAN routing) szabályozásával, például ACL-ekkel lehet tiltani."
  },
  {
    "id": "ru-2025-66",
    "years": [
      2025
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Melyik parancsot kell kiadni Cisco forgalomirányító interfészén, hogy a beérkező DHCP üzeneteket továbbítsa a DHCP szerver felé?",
    "options": [
      "ip dhcp-server",
      "ip helper-address",
      "ip dhcp-relay",
      "ip dhcp"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "Cisco router interfészén az ip helper-address parancs irányítja tovább a helyi DHCP broadcast kéréseket unicastként a megadott távoli DHCP-szerverhez."
  },
  {
    "id": "ru-2025-67",
    "years": [
      2025
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Mi a VTP szerepe?",
    "options": [
      "IP-címek kiosztása a VLAN-ban",
      "VLAN-ok titkosítása",
      "A forgalom gyorsítása a VLAN-ok között",
      "Trunk portok automatikus konfigurációja",
      "A VLAN konfigurációk automatikus terjesztése a kapcsolók között"
    ],
    "correct": [
      4
    ],
    "multi": false,
    "explanation": "A VTP (VLAN Trunking Protocol) a VLAN-létrehozások, törlések és átnevezések automatikus központi szinkronizálására szolgál egy adott tartomány kapcsolói között."
  },
  {
    "id": "ru-2025-68",
    "years": [
      2025
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Milyen szolgáltatás a GRE protokoll? (2025)",
    "options": [
      "VPN",
      "Menedzsment",
      "Fájlcserélő",
      "Idő szinkronizáló"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "A GRE (Generic Routing Encapsulation) alagutazási (tunneling) protokoll, amely különféle protokollcsomagokat ágyaz be pont-pont VPN-alagút létrehozásához."
  },
  {
    "id": "ru-2025-69",
    "years": [
      2025
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Mi történik Cisco kapcsoló használata esetén, ha egy portot olyan VLAN-hoz rendelünk, amely az adatbázisban nem létezik?",
    "options": [
      "Nem lesz hatása, hibaüzenetet kapunk",
      "A VLAN automatikusan létrejön",
      "Letiltja a portot",
      "Hozzárendeli, de az nem fog működni"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "Cisco IOS kapcsolón, ha egy access portot még nem létező VLAN-hoz rendelünk (pl. switchport access vlan 20), a rendszer automatikusan létrehozza a VLAN-t."
  },
  {
    "id": "ru-2025-70",
    "years": [
      2025
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Hány darab kiosztható IPv4 cím van egy 255.255.128.0 alhálózati maszkkal rendelkező hálózaton?",
    "options": [
      "217 - 2",
      "217",
      "215 - 2",
      "215"
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "A 255.255.128.0 maszk (/17) mellett 32 - 17 = 15 állomásbit marad. A hálózati és szórási cím levonásával 2^15 - 2 (32 766) kiosztható cím adódik (a szövegben 215 - 2)."
  },
  {
    "id": "ru-2025-71",
    "years": [
      2025
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Az alábbiak közül melyik NEM lehet alhálózati maszk?",
    "options": [
      "255.128.0.0",
      "255.255.192.0",
      "255.255.0.0",
      "255.255.254.0",
      "255.255.168.0",
      "255.240.0.0"
    ],
    "correct": [
      4
    ],
    "multi": false,
    "explanation": "A maszkban az 1-es biteknek folytonosan kell követniük egymást. A 168 binárisan 10101000, megszakított 1-esekkel, ezért a 255.255.168.0 érvénytelen maszk."
  },
  {
    "id": "ru-2025-72",
    "years": [
      2025
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Mi történik, ha egy ACL végén nem szerepel engedélyezési szabály?",
    "options": [
      "A lista nem fog működni, minden forgalom tiltva lesz",
      "Minden más forgalom tiltva lesz",
      "Minden más forgalom engedélyezve lesz",
      "Ilyen eset nem fordulhat elő, ez magától ott van mindig a lista végén"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "Minden ACL végén egy rejtett implicit deny any szabály áll. Ha nincs előtte engedélyezés, minden, korábbi szabályra nem illeszkedő forgalom tiltásra kerül."
  },
  {
    "id": "ru-2025-73",
    "years": [
      2025
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Miért fontos az ACL bejegyzések sorrendje?",
    "options": [
      "Hatékonyabban lehessen kezelni az IP-címeket",
      "Mert az ACL szabályai sorrendben kerülnek feldolgozásra, és az első megfelelő szabály érvényesül",
      "Azért, hogy gyorsuljon a hálózati forgalom",
      "Mert ez eredményezi az ACL feldolgozások sebességének optimalizálását, optimalizálás nélkül nincs feldolgozás"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "Az ACL bejegyzések felülről lefelé sorrendben értékelődnek ki, és az első egyezésnél a feldolgozás megáll; ezért a specifikusabb szabályokat kell előre tenni."
  },
  {
    "id": "ru-2025-74",
    "years": [
      2025
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Windows operációs rendszerben melyik parancs szolgál az adapterek IP cím bérletének visszaadására?",
    "options": [
      "ipconfig /release",
      "ipconfig /stop",
      "ipconfig /renew",
      "ipconfig /giveback"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "Windows alatt az ipconfig /release felszabadítja és visszaadja a DHCP-től kapott IPv4-címbérletet, míg a /renew új bérletet kér vagy hosszabbít."
  },
  {
    "id": "ru-2025-75",
    "years": [
      2025
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "PAT használata esetén melyik megoldás használatos arra, hogy egy adott belső eszköz szolgáltatása (de csak az) elérhető legyen „kívülről”?",
    "options": [
      "DMZ",
      "Statikus NAT",
      "Nincs erre lehetőség",
      "Port átirányítás",
      "DHCP"
    ],
    "correct": [
      3
    ],
    "multi": false,
    "explanation": "PAT (portcím-fordítás) esetén egy publikus IP-cím mögött több belső eszköz osztozik; egy konkrét belső szolgáltatás eléréséhez portátirányítás (port forwarding) kell."
  },
  {
    "id": "ru-2025-76",
    "years": [
      2025
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Melyik IPv4-es címosztályban találhatóak a csoportos címzésre használatos címek?",
    "options": [
      "A",
      "B",
      "C",
      "D",
      "E",
      "F",
      "Nem csak egy, hanem több osztályban is."
    ],
    "correct": [
      3
    ],
    "multi": false,
    "explanation": "A csoportos (multicast) IPv4-címek a D osztályba (224.0.0.0 és 239.255.255.255 között, 1110 előtaggal) tartoznak; az E osztály kísérleti célokra fenntartott."
  },
  {
    "id": "ru-2025-77",
    "years": [
      2025
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Az alábbiak közül melyik funkció NEM található meg az SSH protokollban?",
    "options": [
      "Távoli konzol hozzáférés",
      "Titkosított kommunikáció",
      "Távoli grafikus hozzáférés",
      "Fájlátvitel",
      "Tunneling"
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "Az SSH natívan titkosított parancssori hozzáférést, fájlátvitelt (SFTP/SCP) és alagutazást nyújt; önálló távoli grafikus asztali protokollt viszont nem tartalmaz."
  },
  {
    "id": "ru-2025-78",
    "years": [
      2025
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Mit rövidít a VLSM?",
    "options": [
      "Variable Length Standard Mask",
      "Virtual Local Subnet Management",
      "Variable Logical Subnet Method",
      "Variable Length Subnet Mask"
    ],
    "correct": [
      3
    ],
    "multi": false,
    "explanation": "A VLSM a Variable Length Subnet Mask (változó hosszúságú alhálózati maszk) rövidítése, amellyel az alhálózatok pontosan a szükséges állomásszámhoz méretezhetők."
  },
  {
    "id": "ru-2025-79",
    "years": [
      2025
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Melyik üzenettel kezdi egy állomás a DHCP címbérletének hosszabbítását? (2025)",
    "options": [
      "DHCPDISCOVER",
      "DHCPINFORM",
      "DHCPACK",
      "DHCPREQUEST",
      "DHCPRENEW"
    ],
    "correct": [
      3
    ],
    "multi": false,
    "explanation": "A bérleti idő felénél (T1) a DHCP-kliens közvetlen DHCPREQUEST üzenettel kéri a címbérlet meghosszabbítását; a DHCPDISCOVER csak új cím keresésekor indul."
  },
  {
    "id": "ru-2025-80",
    "years": [
      2025
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Melyik VLAN-ok engedélyezettek Cisco kapcsolón egy trönk kapcsolaton alapértelmezés szerint?",
    "options": [
      "Csak a VLAN 1 engedélyezett",
      "Bármilyen VLAN engedélyezett",
      "Az összes adatbázisban szereplő VLAN engedélyezett",
      "Csak a natív VLAN engedélyezett",
      "Egyik VLAN sem engedélyezett"
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "Cisco kapcsolón a trönk alapértelmezés szerint minden, a VLAN-adatbázisban létező VLAN forgalmát átengedi, hacsak nem szűkítjük azt allowed vlan szabállyal."
  },
  {
    "id": "ru-2025-81",
    "years": [
      2025
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Hány szórási tartományt képez egy kapcsolóból és a hozzá csatlakoztatott 4 darab PC- ből álló hálózat?",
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
    "explanation": "Egyetlen alapbeállítású kapcsoló (azonos VLAN-ban lévő portokkal) 1 közös szórási (broadcast) tartományt és 4 különálló ütközési tartományt alkot."
  },
  {
    "id": "ru-2025-82",
    "years": [
      2025
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Milyen hálózattípus esetén alakít ki az OSPF szomszédsági viszonyt, anélkül, hogy DR-t, illetve BDR-t választana?",
    "options": [
      "Pont-pont hálózat esetén",
      "Szórásos többeshozzáférésű hálózat esetén",
      "A backbone területen",
      "Virtuális hálózat esetén"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "Pont-pont (point-to-point) kapcsolaton csak két router kommunikál egymással, ezért az OSPF közvetlenül szomszédságot épít DR és BDR választása nélkül."
  },
  {
    "id": "ru-2025-83",
    "years": [
      2025
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Miért fontos a hálózat konfigurálásának automatizációja?",
    "options": [
      "A hálózati eszközök biztonságának növelése érdekében",
      "Csak a forgalom titkosítása miatt",
      "A hálózati adminisztráció és karbantartás egyszerűsítése, valamint a hibák csökkentése miatt",
      "Az IP-címek dinamikus kiosztása érdekében"
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "A konfiguráció-automatizálás felgyorsítja a rendszergazdai feladatokat, egységesíti a beállításokat, és jelentősen csökkenti a kézi gépelésből fakadó hibákat."
  },
  {
    "id": "ru-2025-84",
    "years": [
      2025
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Mi az API-k szerepe a hálózat automatizációban?",
    "options": [
      "A forgalom vezérlését végzik el",
      "Lehetővé teszik az eszközök közötti kommunikációt és automatizált vezérlést szoftveres megoldásokkal",
      "Csak a VLAN-ok konfigurálására szolgálnak",
      "Az IP-címek automatikus kiosztására használatosak"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "Az API-k szabványos, programozható felületet biztosítanak, így külső szoftverek és szkriptek képesek automatizáltan lekérdezni és vezérelni a hálózati eszközöket."
  },
  {
    "id": "ru-2025-85",
    "years": [
      2025
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Mi a VRRP szerepe?",
    "options": [
      "Redundáns forgalomirányítók konfigurálása, hogy a hálózat ne legyen kiesésükre érzékeny",
      "Az IP-címek gyors kiosztása",
      "Virtuális forgalomirányítás megvalósítása",
      "Eszközök automatikus konfigurációjának létrehozására szolgál"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "A VRRP (Virtual Router Redundancy Protocol) virtuális átjáró-IP-címmel biztosít redundanciát több router között, így az aktív eszköz kiesésekor a tartalék átveszi a szerepét."
  },
  {
    "id": "ru-2025-86",
    "years": [
      2025
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Az alábbiakban szereplő protokollok közül melyik képes két kapcsoló közötti EtherChannel kapcsolat kialakítására?",
    "options": [
      "LACP",
      "NTP",
      "LADP",
      "NFS"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "Az LACP (Link Aggregation Control Protocol) szabványos protokoll több fizikai link egyetlen logikai EtherChannel csatornába fogására két kapcsoló között."
  },
  {
    "id": "ru-2025-87",
    "years": [
      2025
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "OSPFv3 konfigurálása esetén melyik esetben kell mindenképpen router ID-t beállítani?",
    "options": [
      "Minden esetben be kell állítani",
      "Amennyiben csak IPv6-ot használunk, és IPv4-et egyáltalán nem",
      "Manuálisan be sem állítható, mindig automatikusan kerül kiválasztásra",
      "Többes hozzáférésű hálózatok esetén"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "Az OSPFv3-nak is 32 bites router ID kell. Ha a routeren csak IPv6-címek vannak és nincs IPv4-cím, nem tudja automatikusan kiválasztani, ezért kötelező kézzel megadni."
  },
  {
    "id": "ru-2025-88",
    "years": [
      2025
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Kiterjesztett hozzáférési listák létrehozása-alkalmazása esetén az általános szabályt figyelembevéve, hol kell elhelyezni a megfelelő utasításokat?",
    "options": [
      "A forráshoz legközelebb",
      "A hálózat legszűkebb pontján",
      "A célhoz legközelebb",
      "Az internetkapcsolat megosztását végző forgalomirányítón"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "A kiterjesztett ACL a forrás-, célcím, protokoll és port alapján is szűr, ezért a forráshoz közel érdemes elhelyezni, hogy a tiltott forgalom ne terhelje feleslegesen a hálózatot."
  },
  {
    "id": "ru-2025-89",
    "years": [
      2025
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Egy hálózati kártya MAC címe hexadecimálisan: 49:82:3c:fe:87:1e. Az alábbiak közül melyik a bináris megfelelője?",
    "options": [
      "0100 1001 1000 0010 0010 1100 1111 1110 1000 0111 0001 1110",
      "0100 1001 1000 0010 0011 1100 1111 1110 1000 0111 0001 1110",
      "0100 1001 1000 0010 0011 1100 1111 1110 1000 0111 0001 1111",
      "1100 1001 1000 0010 0011 1100 1111 1110 1000 0111 0001 1110"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "Hexából 4 bites csoportokra bontva 4=0100, 9=1001, 8=1000, 2=0010, 3=0011, c=1100, f=1111, e=1110, 8=1000, 7=0111, 1=0001, e=1110; a többi opcióban egy-egy számjegy hibás."
  },
  {
    "id": "ru-2025-90",
    "years": [
      2025
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Az alábbi MAC című hálózati interfészek közül melyiket NEM ugyanaz a gyártó gyártotta, mint a többit?",
    "options": [
      "06:c8:13:71:b3:a4",
      "06:c8:13:cb:17:53",
      "af:39:f3:cb:17:53",
      "Mindegyiket ugyanaz gyártotta",
      "Ezen információk alapján, ezt nem lehet eldönteni"
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "A MAC-cím első 3 bájtja (OUI) azonosítja a gyártót. Az első két címnél ez 06:c8:13, míg az af:39:f3:cb:17:53 eltérő előtaggal (af:39:f3) kezdődik."
  },
  {
    "id": "ru-2025-91",
    "years": [
      2025
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Mi a szerepe a rétegezett hálózati architektúrának egy komplex hálózat tervezésekor?",
    "options": [
      "A sebesség növelése",
      "Az eszközök fizikai elhelyezésének tervezése",
      "A hálózat különböző funkcionális rétegekbe szervezése a skálázhatóság, a teljesítmény és a hibamentesség érdekében",
      "A hálózati forgalom többrétű titkosításának alkalmazása"
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "A rétegezett (pl. mag, elosztási, hozzáférési) felépítés jól elkülöníthető funkciókra bontja a hálózatot, ami megkönnyíti a bővítést, a hibakeresést és a nagy teljesítmény fenntartását."
  },
  {
    "id": "ru-2025-92",
    "years": [
      2025
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Az alábbiak közül melyik 2,4 GHz-es WiFi csatornák használata ajánlott, ha egy területen több access point-ot is kihelyeztek?",
    "options": [
      "1, 6, 10",
      "1, 5, 11",
      "1, 6, 11",
      "1, 5, 10"
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "A 2,4 GHz-es sávban a csatornák átfedik egymást, ezért több AP esetén az egymást nem zavaró 1., 6. és 11. csatorna használata javasolt."
  },
  {
    "id": "ru-2025-93",
    "years": [
      2025
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Milyen kábelt kell használni egy forgalomirányító „sávon kívüli” konfigurálásához?",
    "options": [
      "Egyenes kötésű kábel",
      "Keresztkötésű kábel",
      "Konzolkábel",
      "Optikai kábel"
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "A sávon kívüli (out-of-band) elérés nem igényel működő hálózati kapcsolatot: közvetlenül az eszköz konzolportjára csatlakozva, konzolkábellel történik a konfigurálás."
  },
  {
    "id": "ru-2025-94",
    "years": [
      2025
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Egy forgalomirányító újraindítása esetén mely információk törlődnek az eszközről?",
    "options": [
      "Az interfészek címei",
      "A globális konfigurációk",
      "Az irányítótábla",
      "Az OSPF konfigurációja"
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "Az irányítótábla a felejtő RAM-ban tárolódik, ezért újraindításkor törlődik és utána újra felépül; a mentett interfész-, globális és OSPF-beállítások az NVRAM-ban megmaradnak."
  },
  {
    "id": "ru-2025-95",
    "years": [
      2025
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Hány alhálózatot tudunk létrehozni, ha az alhálózati maszkot /24-ről /27-re növeljük?",
    "options": [
      "1",
      "2",
      "4",
      "8",
      "16"
    ],
    "correct": [
      3
    ],
    "multi": false,
    "explanation": "A /24-ről /27-re növelt maszkkal 3 bitet veszünk el a hoszt részből alhálózatok képzéséhez, így 2^3 = 8 új alhálózat hozható létre."
  },
  {
    "id": "ru-2025-96",
    "years": [
      2025
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Melyik fogalom köthető az alábbiak közül az EUI-64-hez?",
    "options": [
      "IPv4 cím",
      "Fizikai cím",
      "A szolgáltatótól kapott IPv6 prefix",
      "SSID"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "Az EUI-64 eljárás a hálózati kártya 48 bites fizikai (MAC) címéből állít elő 64 bites IPv6 interfész-azonosítót az FF:FE beszúrásával és a 7. bit megfordításával."
  },
  {
    "id": "ru-2025-97",
    "years": [
      2025,
      2020
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "A TCP protokoll melyik tulajdonsága valósít meg adatfolyamvezérlést?",
    "options": [
      "Ablakozás",
      "Háromfázisú kézfogás",
      "Ütközésdetektálás",
      "Portszámok használata"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "A TCP ablakozása (sliding window) szabályozza, mennyi adat küldhető el nyugtázás nélkül, így igazodva a vevő feldolgozó- és pufferkapacitásához."
  },
  {
    "id": "ru-2025-98",
    "years": [
      2025,
      2020,
      2017
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Melyik TCP/IP modell réteg felel meg az OSI felső három rétegének?",
    "options": [
      "Alkalmazási",
      "Megjelenítési",
      "Viszony",
      "Internet"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "A TCP/IP modell alkalmazási rétege fogja össze az OSI modell felső három rétegének (alkalmazási, megjelenítési, viszony) feladatait."
  },
  {
    "id": "ru-2025-99",
    "years": [
      2025
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Milyen üzenet segítségével hirdeti magát egy WiFi AP?",
    "options": [
      "beacon",
      "signal",
      "ping",
      "hello"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "A WiFi hozzáférési pontok periodikusan sugárzott beacon (irányfény) keretekkel hirdetik az SSID-t és az alapvető csatlakozási paramétereket."
  },
  {
    "id": "ru-2025-100",
    "years": [
      2025
    ],
    "source": "exam",
    "topic": "Hálózati operációs rendszerek",
    "prompt": "Milyen nevű csoporthoz tartoznak a rendszergazda jogosultsággal rendelkező felhasználók Windows-on?",
    "options": [
      "roots",
      "Admins",
      "Administrators",
      "Nincs erre külön csoport"
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "Windows rendszereken a teljes rendszergazdai jogosultságot biztosító beépített csoport neve Administrators (Linuxon a root felhasználó lát el hasonló szerepet)."
  },
  {
    "id": "ru-2025-101",
    "years": [
      2025
    ],
    "source": "exam",
    "topic": "Hálózati operációs rendszerek",
    "prompt": "Milyen RAID megoldás NEM valósítható meg a Windows Lemezkezelő segítségével?",
    "options": [
      "RAID 0",
      "RAID 1",
      "RAID 5",
      "RAID 6"
    ],
    "correct": [
      3
    ],
    "multi": false,
    "explanation": "A Windows Lemezkezelő dinamikus lemezeken támogatja a RAID 0 (csíkozás), RAID 1 (tükrözés) és szerverkiadáson a RAID 5 köteteket, a kettős paritású RAID 6-ot azonban nem."
  },
  {
    "id": "ru-2025-102",
    "years": [
      2025
    ],
    "source": "exam",
    "topic": "Hálózati operációs rendszerek",
    "prompt": "Mi a Microsoft legújabb fájlrendszerének neve?",
    "options": [
      "FAT64",
      "NTFS",
      "ReFS",
      "NTFS+",
      "exFAT"
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "A Microsoft legújabb fájlrendszere a ReFS (Resilient File System), amelyet az NTFS utódjaként nagyobb adatintegritásra, hibatűrésre és nagy kötetek kezelésére terveztek."
  },
  {
    "id": "ru-2025-103",
    "years": [
      2025
    ],
    "source": "exam",
    "topic": "Hálózati operációs rendszerek",
    "prompt": "Windows Server DHCP szolgáltatásában milyen tartományból foglalható le cím egy kliens számára?",
    "options": [
      "A scope által kezelt címek közül",
      "A scope által kezelt, de kizárt címek közül",
      "A scope által nem kezelt címek közül",
      "Mind a három válasznál említett tartományból foglalható cím"
    ],
    "correct": [
      3
    ],
    "multi": false,
    "explanation": "A Windows Server DHCP-szolgáltatása az alhálózaton belül a scope által kezelt, a kizárt (exclusion) és a scope dinamikus tartományán kívül eső IP-címekből is engedhet foglalást."
  },
  {
    "id": "ru-2025-104",
    "years": [
      2025
    ],
    "source": "exam",
    "topic": "Hálózati operációs rendszerek",
    "prompt": "Windows operációs rendszer esetén melyik parancs alkalmazása szükséges a hálózati adapterek beállításához?",
    "options": [
      "ncpa.cpl",
      "interfaces.cpl",
      "netconf.cpl",
      "nsc.cpl"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "Az ncpa.cpl parancs közvetlenül megnyitja a Vezérlőpult Hálózati kapcsolatok ablakát, ahol a hálózati adapterek konfigurálhatók."
  },
  {
    "id": "ru-2025-105",
    "years": [
      2025
    ],
    "source": "exam",
    "topic": "Hálózati operációs rendszerek",
    "prompt": "Windows Server esetén mi az RODC?",
    "options": [
      "Csak olvasható tartományvezérlő",
      "Olyan tartományvezérlő, amely offline másolatként szolgál",
      "Az elsődleges tartományvezérlőt nevezik így",
      "A visszafelé kompatibilitásért felelős tartományvezérlő"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "Az RODC (Read-Only Domain Controller) egy csak olvasható Active Directory-adatbázist tároló tartományvezérlő, amelyet főként fiókirodákban használnak a biztonság növelésére."
  },
  {
    "id": "ru-2025-106",
    "years": [
      2025
    ],
    "source": "exam",
    "topic": "Hálózati operációs rendszerek",
    "prompt": "Windows Server esetén csoportházirenddel az alábbiak közül melyik feladat nem valósítható meg?",
    "options": [
      "A felhasználó háttérképének megváltoztatása",
      "Registry beállítások módosítása",
      "Hálózati meghajtók csatolása",
      "BIOS beállítások módosítása"
    ],
    "correct": [
      3
    ],
    "multi": false,
    "explanation": "A csoportházirend (GPO) operációs rendszer- és felhasználói szintű beállításokat (háttérkép, Registry, meghajtócsatolás) kezel; a hardveres BIOS-beállítások nem érhetők el belőle."
  },
  {
    "id": "ru-2025-107",
    "years": [
      2025
    ],
    "source": "exam",
    "topic": "Hálózati operációs rendszerek",
    "prompt": "Windows Server esetén mi a PowerShell szkriptek kiterjesztése?",
    "options": [
      ".ps",
      ".power2",
      ".ps1",
      ".sh"
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "A PowerShell-szkriptek szabványos kiterjesztése a .ps1; a .sh a Linux shell-szkripteké, a .ps pedig PostScript állományokat jelöl."
  },
  {
    "id": "ru-2025-108",
    "years": [
      2025
    ],
    "source": "exam",
    "topic": "Hálózati operációs rendszerek",
    "prompt": "Melyik állítás NEM igaz az MMC-re Windows Server esetén?",
    "options": [
      "Külön kell telepíteni",
      "Tetszőleges módon hozzáadhatunk modulokat, saját nézetet alakíthatunk ki",
      "Fa struktúrát használ",
      "Csak a helyi rendszert lehet vele menedzselni"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "Az állítás hamis, mert a Microsoft Management Console (MMC) beépítve megtalálható a Windows Serverben, nem kell külön telepíteni; moduljai testreszabhatók és fa struktúrában jelennek meg."
  },
  {
    "id": "ru-2025-109",
    "years": [
      2025
    ],
    "source": "exam",
    "topic": "Hálózati operációs rendszerek",
    "prompt": "Melyik parancs szolgál a Csoportházirend Objektumok szerverről való frissítésre? (Windows Server esetén)",
    "options": [
      "gpoupdate",
      "gpupdate",
      "gpup",
      "gpoup"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "A gpupdate parancs (gyakran a /force kapcsolóval) frissíti a gépre és a felhasználóra vonatkozó Csoportházirend Objektumokat (GPO) a tartományvezérlőről."
  },
  {
    "id": "ru-2025-110",
    "years": [
      2025
    ],
    "source": "exam",
    "topic": "Hálózati operációs rendszerek",
    "prompt": "Alapértelmezés szerint az IIS hol tárolja a „Default Website” gyökérmappáját? (Windows Server esetén)",
    "options": [
      "C:\\inetpub\\wwwroot",
      "C:\\inetpub\\www",
      "C:\\inetpub\\public_html",
      "C:\\inetpub\\html"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "Windows Serveren az IIS webszerver alapértelmezés szerint a C:\\inetpub\\wwwroot mappából szolgálja ki a Default Website állományait."
  },
  {
    "id": "ru-2025-111",
    "years": [
      2025
    ],
    "source": "exam",
    "topic": "Hálózati operációs rendszerek",
    "prompt": "Milyen objektumokat NEM kezel az Active Directory Windows Server esetén?",
    "options": [
      "Felhasználó fiókok",
      "Számítógépek",
      "Csoportok",
      "Hálózati adapterek"
    ],
    "correct": [
      3
    ],
    "multi": false,
    "explanation": "Az Active Directory felhasználói fiókokat, számítógép-objektumokat és csoportokat kezel címtárában; az egyes hálózati adaptereket nem tartja nyilván külön objektumként."
  },
  {
    "id": "ru-2025-112",
    "years": [
      2025
    ],
    "source": "exam",
    "topic": "Hálózati operációs rendszerek",
    "prompt": "Melyik funkció NEM része a Windows Server Backup-nak?",
    "options": [
      "Teljes rendszerkép mentése",
      "Fájlok egyesével való visszaállítása",
      "Automatikus frissítések letöltése",
      "Ütemezett mentések beállítása"
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "A Windows Server Backup teljes rendszerkép mentésére, fájlszintű visszaállításra és ütemezett mentésre szolgál; a frissítések letöltése a Windows Update feladata."
  },
  {
    "id": "ru-2025-113",
    "years": [
      2025
    ],
    "source": "exam",
    "topic": "Hálózati operációs rendszerek",
    "prompt": "Melyik PowerShell parancsot használhatjuk egy új felhasználói fiók létrehozására Windows Server esetén?",
    "options": [
      "New-User",
      "Add-User",
      "New-ADUser",
      "Create-User Linux"
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "Az Active Directory modulban a New-ADUser parancsmaggal hozható létre új tartományi felhasználói fiók (helyi fiókokhoz a New-LocalUser használatos)."
  },
  {
    "id": "ru-2025-114",
    "years": [
      2025
    ],
    "source": "exam",
    "topic": "Hálózati operációs rendszerek",
    "prompt": "Linux esetén az alábbiakban felsoroltak közül melyik tűzfal program? (2 helyes megoldás)",
    "options": [
      "ufw",
      "ZoneAlarmX",
      "ClearOS",
      "UltimateFW"
    ],
    "correct": [
      0,
      2
    ],
    "multi": true,
    "explanation": "A felsoroltak közül az ufw (Uncomplicated Firewall) népszerű Linux tűzfal-kezelő eszköz, a ClearOS pedig tűzfalként is használt Linux alapú disztribúció; a másik két név kitalált."
  },
  {
    "id": "ru-2025-115",
    "years": [
      2025
    ],
    "source": "exam",
    "topic": "Hálózati operációs rendszerek",
    "prompt": "Linux esetén mi a neve a bash (futtatható) állományok bevezető, első sorának?",
    "options": [
      "shebang",
      "sebing",
      "bashshell",
      "shellbash"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "A bash-szkriptek #! karakterpárral kezdődő első sorát shebangnak nevezzük; ez mondja meg a rendszernek, melyik értelmezővel kell futtatni a fájlt."
  },
  {
    "id": "ru-2025-116",
    "years": [
      2025
    ],
    "source": "exam",
    "topic": "Hálózati operációs rendszerek",
    "prompt": "Linux esetén milyen konzolparancsot használna, hogy egy fájlt mindenki számára elérhetővé tegyen?",
    "options": [
      "sudo chmod 777",
      "sudo chmod -r",
      "chmod 770",
      "sodo chmod 704"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "A chmod 777 parancs olvasási, írási és futtatási jogot (4+2+1=7) ad a tulajdonosnak, a csoportnak és mindenki másnak (éles környezetben viszont biztonsági kockázatot jelent)."
  },
  {
    "id": "ru-2025-117",
    "years": [
      2025
    ],
    "source": "exam",
    "topic": "Hálózati operációs rendszerek",
    "prompt": "Linux esetén milyen konzolparancsot használna, hogy futtatási jogot adjon egy fájlnak?",
    "options": [
      "sudo chmod +x",
      "sudo chnmod xxx",
      "sudo chmod x-x",
      "sudo chmod +++"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "A chmod +x parancs hozzáadja a futtatási (execute) jogosultságot az állományhoz; a többi lehetőség elgépelést vagy érvénytelen szintaxist tartalmaz."
  },
  {
    "id": "ru-2025-118",
    "years": [
      2025
    ],
    "source": "exam",
    "topic": "Hálózati operációs rendszerek",
    "prompt": "Milyen konzolparancsot kell használni, hogy a csomaglisták frissüljenek? (2 helyes válasz)",
    "options": [
      "sudo apt update",
      "sudo apt upgrade",
      "sudo apt_get update && upgrade",
      "sudo apt update && upgrade"
    ],
    "correct": [
      0,
      3
    ],
    "multi": true,
    "explanation": "Debian/Ubuntu rendszereken a sudo apt update frissíti a csomaglistákat (a sudo apt update && upgrade is ezt végzi első lépésben, bár helyesebb lenne a második sudo apt kiírása; az apt upgrade önmagában csak frissített csomagokat telepít)."
  },
  {
    "id": "ru-2025-119",
    "years": [
      2025
    ],
    "source": "exam",
    "topic": "Hálózati operációs rendszerek",
    "prompt": "Linux esetén az Apache telepítése után melyik mappába kerül alapértelmezetten az index.html fájl?",
    "options": [
      "/var/www/html/",
      "/bin/html/",
      "/var/html",
      "/etc/www/html"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "Debian és Ubuntu alapú Linux rendszereken az Apache webszerver alapértelmezett dokumentumgyökere a /var/www/html/ mappa, ide kerül az index.html."
  },
  {
    "id": "ru-2025-120",
    "years": [
      2025
    ],
    "source": "exam",
    "topic": "Hálózati operációs rendszerek",
    "prompt": "Linux esetén az Apache telepítése után - alapértelmezetten - melyik porton szolgáltat a szerver?",
    "options": [
      "80",
      "25",
      "8080",
      "110"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "Az Apache alapértelmezett HTTP portja a TCP 80; a 25 az SMTP, a 110 a POP3 portja, a 8080 pedig csak alternatív webszerverport."
  },
  {
    "id": "ru-2025-121",
    "years": [
      2025
    ],
    "source": "exam",
    "topic": "Hálózati operációs rendszerek",
    "prompt": "Linux rendszerben általában melyik mappában találjuk meg egy csatlakoztatott pendrive tartalmát?",
    "options": [
      "/mnt/",
      "/bin/",
      "/etc/",
      "/var/"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "Linuxon a manuálisan csatolt (mountolt) külső tárolókat hagyományosan a /mnt/ könyvtár alá csatolják (modern asztali környezetekben a /media/ is gyakori)."
  },
  {
    "id": "ru-2025-122",
    "years": [
      2025
    ],
    "source": "exam",
    "topic": "Hálózati operációs rendszerek",
    "prompt": "Milyen beépített rendszereszközzel lehet időzíteni egy.sh fájl futását Linux esetén?",
    "options": [
      "cron",
      "timestart",
      "run_start",
      "cronX"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "A cron beépített Linux időzítő szolgáltatás, amellyel a crontab fájlban megadott időpontokban automatikusan futtathatók parancsok és .sh szkriptek."
  },
  {
    "id": "ru-2025-123",
    "years": [
      2025
    ],
    "source": "exam",
    "topic": "Hálózati operációs rendszerek",
    "prompt": "Linux esetén milyen kiegészítő csomag telepítése után képes az apache szerver oldali programok futtatására?",
    "options": [
      "PHP",
      "Java",
      "JS",
      "JS runtime"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "A PHP csomag és Apache-modul (libapache2-mod-php vagy PHP-FPM) telepítésével az Apache képes szerveroldali PHP-programok feldolgozására és futtatására."
  },
  {
    "id": "ru-2025-124",
    "years": [
      2025
    ],
    "source": "exam",
    "topic": "Hálózati operációs rendszerek",
    "prompt": "A felsoroltak közül melyik egy karakteres üzemmódú fájlkezelő program?",
    "options": [
      "midnight commander (mc)",
      "Norton commander (nc)",
      "D Navigator (dn)",
      "L commander (lc)"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "A Midnight Commander (mc) a népszerű Linuxos karakteres (TUI) kétpaneles fájlkezelő; a Norton Commander eredetileg DOS-os program volt."
  },
  {
    "id": "ru-2025-125",
    "years": [
      2025
    ],
    "source": "exam",
    "topic": "Felhőszolgáltatások",
    "prompt": "Melyik felhőszolgáltatás példája a Google Drive?",
    "options": [
      "IaaS",
      "PaaS",
      "SaaS",
      "DaaS"
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "A Google Drive egy végfelhasználók számára azonnal használható felhős alkalmazás, ezért a SaaS (Software as a Service) szolgáltatási modellbe tartozik."
  },
  {
    "id": "ru-2025-126",
    "years": [
      2025
    ],
    "source": "exam",
    "topic": "Felhőszolgáltatások",
    "prompt": "Mi az OpenStack?",
    "options": [
      "Egy felhőszolgáltató",
      "Egy nyílt forráskódú felhő platform",
      "Egy adatbázis-kezelő rendszer",
      "Egy adatmentési szolgáltatás"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "Az OpenStack egy nyílt forráskódú felhőplatform, amelynek segítségével vállalatok és szolgáltatók saját IaaS magán- vagy nyilvános felhőt építhetnek ki."
  },
  {
    "id": "ru-2025-127",
    "years": [
      2025
    ],
    "source": "exam",
    "topic": "Felhőszolgáltatások",
    "prompt": "Mit jelent a \"pay-as-you-go\" modell?",
    "options": [
      "Egy fix díjas szolgáltatás",
      "Az igények szerint történő fizetés",
      "Előre kifizetett rendszer",
      "Hosszú távú szerződéses modell"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "A pay-as-you-go modell használatalapú elszámolást jelent: az ügyfél fix csomagdíj helyett csak a ténylegesen igénybe vett erőforrásokért fizet."
  },
  {
    "id": "ru-2025-128",
    "years": [
      2025
    ],
    "source": "exam",
    "topic": "Felhőszolgáltatások",
    "prompt": "Mi a konténerek szerepe a felhőszolgáltatásokban?",
    "options": [
      "Virtuális gépek logikai csoportosítása",
      "Az alkalmazások izolálása és hordozhatóságának növelése",
      "Biztonsági mentés",
      "Adatok tömörítése"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "A konténerek (pl. Docker) az alkalmazást és függőségeit együtt csomagolják és izolálják a gazda OS kerneljén, így könnyen és egységesen hordozhatók bármely környezetbe."
  },
  {
    "id": "ru-2025-129",
    "years": [
      2025
    ],
    "source": "exam",
    "topic": "Felhőszolgáltatások",
    "prompt": "Mi az alapszintű szolgáltatás egy IaaS rendszernél?",
    "options": [
      "Operációs rendszer biztosítása",
      "Virtuális gépek biztosítása",
      "Szoftverfejlesztői eszközök biztosítása",
      "Adattárolás"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "Az IaaS (Infrastructure as a Service) modell alapja a virtualizált infrastruktúra, főként virtuális gépek, tárhely és hálózat biztosítása."
  },
  {
    "id": "ru-2025-130",
    "years": [
      2025
    ],
    "source": "exam",
    "topic": "Felhőszolgáltatások",
    "prompt": "Melyik az Amazon felhőalapú tárolási szolgáltatása?",
    "options": [
      "Amazon EC2",
      "Amazon S3",
      "Amazon Lambda",
      "Amazon SNS"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "Az Amazon S3 (Simple Storage Service) az AWS objektumalapú felhős tárolási szolgáltatása; az EC2 számítási kapacitást, a Lambda szervermentes futtatást, az SNS értesítéseket nyújt."
  },
  {
    "id": "ru-2025-131",
    "years": [
      2025
    ],
    "source": "exam",
    "topic": "Felhőszolgáltatások",
    "prompt": "Miért előnyös a skálázhatóság a felhőben?",
    "options": [
      "Csak kis cégek számára elérhető",
      "A szolgáltatás díja hosszú távra állandóvá válik",
      "Költséghatékonyan növelhető kapacitás",
      "Lehetővé teszti több virtuális gép futtatását"
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "A skálázhatóság révén a kapacitás az aktuális terheléshez igazítva gyorsan és költséghatékonyan bővíthető vagy csökkenthető, elkerülve a felesleges hardverberuházást."
  },
  {
    "id": "ru-2025-132",
    "years": [
      2025
    ],
    "source": "exam",
    "topic": "Felhőszolgáltatások",
    "prompt": "Melyik szolgáltatás biztosít gépi tanulási képességeket a Google Cloud Platformon?",
    "options": [
      "Google Drive",
      "Google AI Platform",
      "Google Search",
      "Google Maps"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "A Google AI Platform (ma a Vertex AI elődje/része) kifejezetten gépi tanulási modellek tanításához, kezeléséhez és üzemeltetéséhez nyújt szolgáltatásokat a GCP-n."
  },
  {
    "id": "ru-2025-133",
    "years": [
      2025
    ],
    "source": "exam",
    "topic": "Felhőszolgáltatások",
    "prompt": "Mi a DevOps szerepe a felhőszolgáltatásokban?",
    "options": [
      "Hardverek karbantartása",
      "Szoftverek gyors és folyamatos szállítása",
      "Biztonsági mentés",
      "Hálózati konfigurációk beállítása"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "A DevOps célja a fejlesztés és az üzemeltetés szoros együttműködésével, valamint automatizált CI/CD folyamatokkal a szoftverek gyors, megbízható és folyamatos szállítása."
  },
  {
    "id": "ru-2025-134",
    "years": [
      2025
    ],
    "source": "exam",
    "topic": "Felhőszolgáltatások",
    "prompt": "Melyik jellemző az alábbiak közül a privát felhőre?",
    "options": [
      "Alacsonyabb adatbiztonság",
      "Csak internetkapcsolaton keresztül elérhető",
      "Nagyobb ellenőrzés az adatok felett",
      "Csak adattárolásra alkalmas"
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "A privát felhő dedikált infrastruktúrán működik egyetlen szervezet számára, ezért szigorúbb kontrollt ad az adatok, a hozzáférések és a megfelelőség felett."
  },
  {
    "id": "ru-2025-135",
    "years": [
      2025
    ],
    "source": "exam",
    "topic": "Felhőszolgáltatások",
    "prompt": "Mi az \"on-premises\" környezet?",
    "options": [
      "Nyilvános adatközpont",
      "A vállalat saját adatközpontja",
      "Felhőalapú infrastruktúra",
      "Hálózatok teljes hiánya"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "Az on-premises környezet a vállalat saját telephelyén és saját tulajdonú adatközpontjában üzemeltetett fizikai hardver- és szerverinfrastruktúrát jelenti."
  },
  {
    "id": "ru-2025-136",
    "years": [
      2025
    ],
    "source": "exam",
    "topic": "Felhőszolgáltatások",
    "prompt": "Mi az Azure Active Directory (AAD)?",
    "options": [
      "Az Azure biztonsági mentési szolgáltatása",
      "Az Azure felhasználó- és identitáskezelő szolgáltatása",
      "Az Azure adattárolási szolgáltatása",
      "Az Azure hálózatkezelési szolgáltatása"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "Az Azure Active Directory (újabb nevén Microsoft Entra ID) a Microsoft felhőalapú identitás- és hozzáférés-kezelő szolgáltatása hitelesítéshez és jogosultságkezeléshez."
  },
  {
    "id": "ru-2025-137",
    "years": [
      2025
    ],
    "source": "exam",
    "topic": "Felhőszolgáltatások",
    "prompt": "Melyik operációs rendszert használhatjuk Azure virtuális gépeken?",
    "options": [
      "Windows",
      "Linux",
      "Mindkettőt",
      "Egyiket sem"
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "A Microsoft Azure virtuális gépein hivatalosan támogatott mind a Windows Server, mind számos Linux disztribúció (pl. Ubuntu, Red Hat, SUSE) futtatása."
  },
  {
    "id": "ru-2025-138",
    "years": [
      2025
    ],
    "source": "exam",
    "topic": "Felhőszolgáltatások",
    "prompt": "Melyik régióban NEM érdemes VM-et létrehozni, ha alacsony késleltetés a cél?",
    "options": [
      "A felhasználóhoz közel eső régióban",
      "Egy másik kontinensen lévő régióban",
      "Ugyanazon az országon belül",
      "Ugyanazon az adatközponton belül"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "A hálózati késleltetés a fizikai távolsággal nő, ezért alacsony válaszidő eléréséhez kerülendő a felhasználóktól eltérő kontinensen lévő régió választása."
  },
  {
    "id": "ru-2025-139",
    "years": [
      2025
    ],
    "source": "exam",
    "topic": "Felhőszolgáltatások",
    "prompt": "Melyik szintű lemezt válasszuk, ha kiemelten fontos a teljesítmény az Azure VM-ek esetén?",
    "options": [
      "Standard HDD",
      "Standard SSD",
      "Premium SSD",
      "Archív tároló"
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "Az Azure felügyelt lemezei közül a Premium SSD kínál alacsony késleltetést és nagy IOPS-teljesítményt az igényes VM-terhelésekhez, míg a HDD és az archív tároló lassabb."
  },
  {
    "id": "ru-2025-140",
    "years": [
      2025
    ],
    "source": "exam",
    "topic": "Felhőszolgáltatások",
    "prompt": "Mi történik, ha leállítunk egy Azure VM-et, de nem töröljük?",
    "options": [
      "Teljesen ingyenessé válik",
      "Csak a tárolási költségek maradnak meg",
      "Nem lesz elérhető, de továbbra is fizetni kell a futásért",
      "Az összes adat elveszik"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "Egy Azure VM leállításakor (deallocated állapotban) a számítási erőforrások számlázása megáll, de a megmaradó lemezek és lefoglalt tárolóeszközök díját továbbra is fizetni kell."
  },
  {
    "id": "ru-2025-141",
    "years": [
      2025
    ],
    "source": "exam",
    "topic": "Felhőszolgáltatások",
    "prompt": "Válassza ki az alábbiak közül, melyik felhőalapú adattároló szolgáltatás?",
    "options": [
      "SQL Server",
      "Dropbox",
      "SAP ERP",
      "Microsoft Word"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "A Dropbox kifejezetten felhőalapú fájltároló és szinkronizáló szolgáltatás; az SQL Server adatbázis-kezelő, az SAP vállalatirányítási rendszer, a Word pedig szövegszerkesztő."
  },
  {
    "id": "ru-2025-142",
    "years": [
      2025
    ],
    "source": "exam",
    "topic": "Felhőszolgáltatások",
    "prompt": "Melyik cég kínálja az Azure felhőszolgáltatást?",
    "options": [
      "Amazon",
      "Google",
      "Microsoft",
      "IBM"
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "Az Azure a Microsoft felhőplatformja; az Amazon az AWS-t, a Google a GCP-t, az IBM pedig az IBM Cloudot üzemelteti."
  },
  {
    "id": "ru-2025-143",
    "years": [
      2025
    ],
    "source": "exam",
    "topic": "Felhőszolgáltatások",
    "prompt": "Melyik szolgáltatás típusa az Office 365?",
    "options": [
      "IaaS",
      "PaaS",
      "SaaS",
      "DaaS"
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "A Microsoft Office 365 (Microsoft 365) előfizetéses, böngészőből vagy telepítve azonnal használható felhős irodai csomag, így SaaS modellbe sorolható."
  },
  {
    "id": "ru-2025-144",
    "years": [
      2025
    ],
    "source": "exam",
    "topic": "Felhőszolgáltatások",
    "prompt": "Mi a felhőszolgáltatások egyik fő hátránya?",
    "options": [
      "Nincs biztonsági mentés az adatokról",
      "Biztonsági és adatvédelmi kockázatok",
      "Nem skálázható",
      "Nem érthető el mindig"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "A felhőszolgáltatásoknál az adatok külső szolgáltató infrastruktúrájára kerülnek, ami adatvédelmi, hozzáférési és biztonsági kockázatokat vethet fel."
  },
  {
    "id": "ru-2024-1",
    "years": [
      2024,
      2023,
      2017
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Hogyan védhetjük meg vezeték nélküli hálózati eszközeinket az RFI hatásaitól?",
    "options": [
      "Páratartalom csökkentésével.",
      "A hálózati eszközöknél antisztatikus alátét alkalmazásával.",
      "Túlfeszültség-védő alkalmazásával.",
      "Ne használjunk vezeték nélküli telefonokat az érintett területen."
    ],
    "correct": [
      3
    ],
    "multi": false,
    "explanation": "A rádiófrekvenciás interferencia (RFI) például azonos vagy közeli sávban működő vezeték nélküli telefonoktól eredhet, ezért ezek mellőzése csökkenti a zavart; a többi mód ESD vagy túlfeszültség ellen véd."
  },
  {
    "id": "ru-2024-2",
    "years": [
      2024,
      2023,
      2017
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Mire igaz a következő állítás: elektromos úton törölhető, újraírható, csak olvasható memória?",
    "options": [
      "PROM",
      "CMOS-ROM",
      "EPROM",
      "EEPROM",
      "ROM"
    ],
    "correct": [
      3
    ],
    "multi": false,
    "explanation": "Az EEPROM (Electrically Erasable Programmable Read-Only Memory) elektromos jellel törölhető és újraírható nem felejtő memória; az EPROM UV-fénnyel törölhető, a PROM egyszer írható."
  },
  {
    "id": "ru-2024-3",
    "years": [
      2024,
      2023
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Operációs rendszer telepítése előtt milyen előzetes beállítást szükséges elvégezni a BIOS-ban? (2024, 2023)",
    "options": [
      "Boot sorrend beállítása",
      "Rendszer idő- és dátum beállítása",
      "Power management beállítások",
      "A processzor hőmérsékletének ellenőrzése"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "Telepítés előtt a BIOS-ban/UEFI-ben a boot sorrendet kell úgy beállítani, hogy a gép a telepítő adathordozóról (pl. USB vagy DVD) induljon el."
  },
  {
    "id": "ru-2024-4",
    "years": [
      2024,
      2023,
      2017
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Minimálisan hány lemez szükséges a RAID-5 megvalósításához?",
    "options": [
      "2",
      "3",
      "4",
      "5"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "A RAID-5 elosztott paritásinformációval biztosít hibatűrést egy lemez meghibásodása ellen, amihez matematikailag legalább 3 azonos méretű lemez kell."
  },
  {
    "id": "ru-2024-5",
    "years": [
      2024,
      2023
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Milyen színrendszert használnak a nyomtatók?",
    "options": [
      "HSV",
      "RGB",
      "CMYK",
      "CRY"
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "A nyomtatók kivonó (szubtraktív) CMYK színrendszert (cián, bíbor, sárga, fekete) használnak papíron; a kijelzők összeadó RGB modellt alkalmaznak."
  },
  {
    "id": "ru-2024-6",
    "years": [
      2024,
      2023,
      2022
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Melyik állítás nem igaz a Near Field Communication-nel (NFC) kapcsolatosan? (2024, 2023, 2022)",
    "options": [
      "Az NFC különféle szabványok összessége.",
      "Kis hatótávolságú, két irányú kommunikációt tesz lehetővé.",
      "Optikai kábelen valósul meg a kommunikáció.",
      "Rádiófrekvenciás azonosítást (RFID) leíró szabványokra épül."
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "Ez az állítás hamis, mert az NFC kis hatótávolságú, RFID-alapú rádiófrekvenciás (vezeték nélküli) kommunikációt használ, nem optikai kábelt."
  },
  {
    "id": "ru-2024-7",
    "years": [
      2024,
      2023,
      2019
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Milyen típusú memória van közvetlenül a CPU chipbe integrálva, hogy gyors hozzáférést biztosítson az adatokhoz?",
    "options": [
      "DRAM.",
      "ROM.",
      "SRAM.",
      "RAM."
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "A statikus RAM (SRAM) nem igényel folyamatos frissítést, rendkívül gyors, ezért közvetlenül a processzorba integrált gyorsítótárként (cache) alkalmazzák; a DRAM a rendszermemória."
  },
  {
    "id": "ru-2024-8",
    "years": [
      2024,
      2023,
      2022
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "A következő állítások közül válassza ki azt, amelyik érvényes a vírusirtókra!",
    "options": [
      "A vírusirtó programok indulásukkor a RAM memória tartalmát is ellenőrzik.",
      "A vírusok elleni védelem kizárólagos módja a víruskereső programok gyakori lefuttatása.",
      "A memóriarezidens vírusirtó csak a memóriát ellenőrzi folyamatosan.",
      "A vírusirtó programok a háttértárak boot szektorát nem ellenőrzik."
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "A víruskeresők induláskor a RAM-ban futó folyamatokat is átvizsgálják a memóriarezidens kártevők kiszűrésére; emellett a boot szektort is ellenőrzik, és önmagukban nem jelentik az egyetlen védelmet."
  },
  {
    "id": "ru-2024-9",
    "years": [
      2024
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Melyik állítás igaz a Bluetooth technológiával kapcsolatosan?",
    "options": [
      "802.11b szabványt használ.",
      "2,5 Ghz-es frekvenciasávban működik.",
      "Csak hang átvitelére használják.",
      "Alacsony energiafogyasztása miatt különösen alkalmas hordozható eszközök számára."
    ],
    "correct": [
      3
    ],
    "multi": false,
    "explanation": "A Bluetooth kis energiafogyasztása miatt ideális hordozható eszközökhöz; a 2,4 GHz-es sávban és az IEEE 802.15.1 szabvány szerint működik, hangot és egyéb adatot is továbbít."
  },
  {
    "id": "ru-2024-10",
    "years": [
      2024
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Az alábbi felsorolás közül melyik nem tartozik a projektmenedzsment lépései közé?",
    "options": [
      "kezdeményezés",
      "végrehajtás",
      "ellenőrzés",
      "dokumentáció",
      "zárás",
      "programozási nyelvek használata"
    ],
    "correct": [
      5
    ],
    "multi": false,
    "explanation": "A projektmenedzsment klasszikus fázisai a kezdeményezés, tervezés, végrehajtás, ellenőrzés, dokumentálás és zárás; a programozási nyelvek használata konkrét kivitelezési eszköz, nem projektfázis."
  },
  {
    "id": "ru-2024-11",
    "years": [
      2024
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Melyik szoftvert valósítja meg a verziókezelő rendszer feladatait?",
    "options": [
      "GitHub",
      "Office",
      "Microsoft Teams",
      "Webex Teams"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "A GitHub a Git verziókezelő rendszerre épülő platform, amely forráskód-tárolást és verziókövetést biztosít; a többi program irodai vagy kommunikációs eszköz."
  },
  {
    "id": "ru-2024-12",
    "years": [
      2024
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Mekkora a teljesítménye annak az eszköznek, amelynek áramfelvétele 1250 mA, feszültsége pedig 12 V?",
    "options": [
      "15 W",
      "9,6 W",
      "1250 W",
      "12 W"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "Az elektromos teljesítmény P = U * I. Mivel 1250 mA = 1,25 A, a teljesítmény 12 V * 1,25 A = 15 W."
  },
  {
    "id": "ru-2024-13",
    "years": [
      2024
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Melyik állítás igaz az alábbiak közül?",
    "options": [
      "A dinamikus RAM gyorsabb, mint a statikus RAM.",
      "Nagyobb mennyiségű RAM nem növeli a rendszer teljesítményét",
      "A DDR3 memória nem kompatibilis a DDR2 memóriával.",
      "A ROM-ban tárolt információk a gép kikapcsolásakor elvesznek."
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "A DDR2 és DDR3 memóriamodulok eltérő csatlakozókialakításúak, feszültségűek és jelzési szabványúak, ezért nem kompatibilisek egymással; a SRAM gyorsabb a DRAM-nál, a ROM pedig megőrzi tartalmát."
  },
  {
    "id": "ru-2024-14",
    "years": [
      2024
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Melyik állítás igaz az ECC memória használatának előnyeként?",
    "options": [
      "Kisebb az energiafogyasztásuk, ezért mobileszközökben széles körben alkalmazott.",
      "Lehetővé teszik 64 bites operációs rendszerek futtatását.",
      "Alacsonyabb feszültségszintet használnak.",
      "Hibajavítási funkciót biztosítanak."
    ],
    "correct": [
      3
    ],
    "multi": false,
    "explanation": "Az ECC (Error-Correcting Code) memória többletbitekkel képes észlelni és javítani az egybites memóriahibákat, ezért főként szerverekben használják a stabilitás növelésére."
  },
  {
    "id": "ru-2024-15",
    "years": [
      2024
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Melyik hardverelemre jellemző az LGA illetve PGA mozaikszó?",
    "options": [
      "ROM",
      "RAM",
      "processzor foglalat",
      "SSD"
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "Az LGA (Land Grid Array) és a PGA (Pin Grid Array) processzorfoglalat-típusok: az előbbinél az alaplapi foglalatban, az utóbbinál a processzor alján találhatók a tüskék."
  },
  {
    "id": "ru-2024-16",
    "years": [
      2024
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Milyen módon adhatja ki a felhasználó az utasításait egy CLI kezelőfelületen?",
    "options": [
      "Grafikus menük és ikonok használatával",
      "Érintőképernyő használatával.",
      "Parancssorba begépelt utasításokkal.",
      "Egy hardverkártya előre felprogramozásával."
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "A CLI (Command-Line Interface) szöveges parancssori felület, ahol a felhasználó billentyűzetről begépelt utasításokkal irányítja a rendszert, nem ikonokkal vagy menükkel."
  },
  {
    "id": "ru-2024-17",
    "years": [
      2024
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Milyen adatok tárolódnak a merevlemez boot szektorában?",
    "options": [
      "Az operációs rendszer rendszerfájljai",
      "Felhasználói fiókok adatai",
      "Rendszerbetöltő program",
      "BIOS beállítások"
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "A merevlemez boot szektorában (pl. MBR) tárolódik a rendszerbetöltő kód (boot loader), amely elindítja az operációs rendszer betöltését."
  },
  {
    "id": "ru-2024-18",
    "years": [
      2024
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Melyik megelőző karbantartási feladatot ajánlott rendszeres időközönként elvégezni egy számítógépes munkahely állomásain?",
    "options": [
      "A felhasználói programok forráskódjának aktualizálása.",
      "Az SSD meghajtók töredezettségmentesítésének elvégzése.",
      "Az operációs rendszer frissítéseinek telepítése.",
      "A merevlemezek particionálása."
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "A rendszeres operációs rendszer-frissítés kijavítja a biztonsági réseket és hibákat; az SSD-ket viszont nem szabad töredezettségmentesíteni, mert az csak feleslegesen koptatja őket."
  },
  {
    "id": "ru-2024-19",
    "years": [
      2024
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Hogyan lehet több nyomtatásra várakozó dokumentum közül csak egy adott dokumentum nyomtatását megszakítani még a nyomtatás megkezdése előtt?",
    "options": [
      "A számítógép újraindításával.",
      "A nyomtató ki-, és bekapcsolásával.",
      "A dokumentum nyomtatási sorból történő eltávolításával.",
      "A számítógép és a nyomtató közötti kapcsolat megszakításával."
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "Egyetlen függő dokumentum törlése a nyomtatási sorból (spooler) csak azt az adott feladatot szakítja meg, miközben a többi dokumentum zavartalanul kinyomtatható."
  },
  {
    "id": "ru-2024-20",
    "years": [
      2024
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Milyen hatással van a nyomtatás paramétereire, ha egy kép nyomtatása során magas dpi értéket állítunk be?",
    "options": [
      "Kevesebb tinta használódik el a nyomtatás során.",
      "Gyengébb minőségű nyomat keletkezik.",
      "Vékonyabb papír szükséges a nyomtatáshoz.",
      "Megnő a kép nyomtatási ideje."
    ],
    "correct": [
      3
    ],
    "multi": false,
    "explanation": "A magasabb dpi (dots per inch) sűrűbb pontrácsot jelent, ami jobb minőséget és több festéket, ugyanakkor hosszabb feldolgozási és nyomtatási időt eredményez."
  },
  {
    "id": "ru-2024-21",
    "years": [
      2024
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Melyik eszköz csatlakoztatható SATA vagy PATA illesztéssel?",
    "options": [
      "Billentyűzet",
      "Szkenner",
      "Processzor",
      "Winchester"
    ],
    "correct": [
      3
    ],
    "multi": false,
    "explanation": "A SATA és a régebbi PATA (IDE) csatolófelületek hagyományosan merevlemezek (winchesterek) és optikai meghajtók alaplapra csatlakoztatására szolgálnak."
  },
  {
    "id": "ru-2024-22",
    "years": [
      2024
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Az alábbiak közül melyik Windows parancssori utasítással tudjuk leellenőrizni, hogy egy számítógépen megfelelő-e az alapértelmezett átjáró beállítása?",
    "options": [
      "NSLOOKUP",
      "DEFGATELOOKUP",
      "PING",
      "IPCONFIG"
    ],
    "correct": [
      3
    ],
    "multi": false,
    "explanation": "Windows parancssorban az ipconfig mutatja meg a hálózati adapter IP-címét, alhálózati maszkját és a beállított alapértelmezett átjárót; a ping csak az elérhetőséget teszteli."
  },
  {
    "id": "ru-2024-23",
    "years": [
      2024
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Az alábbiak közül melyik programtípus alkalmas egy számítógépen a kimenő és bejövő hálózati forgalom korlátozására?",
    "options": [
      "Port szkenner.",
      "Személyes tűzfal.",
      "Antivírus alkalmazása.",
      "Protokollanalizátor alkalmazása."
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "A személyes tűzfal szabályok alapján szűri és korlátozza a bejövő és kimenő hálózati forgalmat; a portszkenner felderít, a protokollanalizátor pedig csak figyel."
  },
  {
    "id": "ru-2024-24",
    "years": [
      2024
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Egy asztali számítógéphez kell tápegységet választania. Az alábbiak közül melyik szempontot venné figyelembe a tápegység meghatározásakor?",
    "options": [
      "A telepíteni kívánt alkalmazások száma",
      "A beépíteni kívánt hardverelemek összteljesítménye",
      "A használni kívánt operációs rendszer erőforrásigénye",
      "A felhasználói adatok, profilok mérete"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "A tápegység teljesítményét (wattban) a beépített hardverelemek (processzor, videokártya, meghajtók stb.) együttes maximális áramfelvétele és némi tartalék alapján kell megválasztani."
  },
  {
    "id": "ru-2024-25",
    "years": [
      2024
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Melyik állítás helyes az NTFS fájlrendszerre? (2024)",
    "options": [
      "Az NTFS észleli a hibás szektorokat.",
      "Könnyebb konfigurálni.",
      "4 GB-nál nagyobb fájlokat is kezel.",
      "Gyorsabb formázás."
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "A FAT32 fájlrendszer 4 GB-os egyedi fájlméret-korlátjával szemben az NTFS a 4 GB-nál lényegesen nagyobb fájlokat is gond nélkül támogatja."
  },
  {
    "id": "ru-2024-26",
    "years": [
      2024
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Milyen kábellel csatlakoztathatunk monitort a számítógéphez? (2024)",
    "options": [
      "HDMI",
      "Firewire",
      "PS2",
      "RS-232"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "A HDMI digitális kép- és hangátviteli csatlakozó monitorokhoz; a FireWire perifériákhoz, a PS/2 billentyűzethez és egérhez, az RS-232 pedig soros kommunikációhoz való."
  },
  {
    "id": "ru-2024-27",
    "years": [
      2024
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Melyik összetevő gyártójának weblapját keresse fel a szakember a számítógép BIOS frissítésével kapcsolatban?",
    "options": [
      "Processzor",
      "Lapkakészlet",
      "Alaplap",
      "Operációs rendszer"
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "A BIOS/UEFI firmware az alaplap adott típusához készül, ezért frissítést mindig az alaplap gyártójának hivatalos weboldaláról kell letölteni."
  },
  {
    "id": "ru-2024-28",
    "years": [
      2024
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Milyen típusú támadás során küld a támadó nagyszámú kérést a szervernek több számítógépről, amelyek különböző földrajzi helyeken találhatók? (2024)",
    "options": [
      "Halálos ping",
      "DoS",
      "DDoS",
      "Féreg"
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "A DDoS (Distributed Denial of Service) támadás során számos, földrajzilag szétszórt, gyakran feltört gépből (botnetből) árasztják el kérésekkel a célkiszolgálót."
  },
  {
    "id": "ru-2024-29",
    "years": [
      2024,
      2023,
      2019
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Melyik állítás jellemző a különbségi mentésre?",
    "options": [
      "Átmásolja az összes kiválasztott fájlt és mindet megjelöli elmentettként.",
      "Átmásolja azokat a fájlokat, amelyek megváltoztak a legutolsó növekményes mentés óta.",
      "Átmásol minden kiválasztott fájlt, ami módosításra került azon a napon, amikor a napi mentést végezték.",
      "Átmásolja az összes fájlt, amely megváltozott a legutóbbi teljes biztonsági mentés óta."
    ],
    "correct": [
      3
    ],
    "multi": false,
    "explanation": "A különbségi (differenciális) mentés mindig a legutóbbi teljes mentés óta megváltozott összes fájlt lemásolja (a növekményessel szemben, amely csak az előző bármely mentés óta változottakat)."
  },
  {
    "id": "ru-2024-30",
    "years": [
      2024
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Mivel tisztítja a CPU hűtőborda alját visszaszerelés előtt?",
    "options": [
      "Izopropil alkohol",
      "Desztillált víz",
      "Sósav",
      "Hővezető paszta"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "A magas tisztaságú izopropil-alkohol maradék nélkül elpárolog, biztonságosan eltávolítja a régi hővezető pasztát, míg a víz vagy sav károsítaná a hardvert."
  },
  {
    "id": "ru-2024-31",
    "years": [
      2024
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Melyik protokoll felelős a weboldalak tartalmának letöltéséért böngészők számára?",
    "options": [
      "HTTP",
      "DNS",
      "FTP",
      "SMTP"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "A HTTP (Hypertext Transfer Protocol) szolgál a weboldalak lekérésére; a DNS névfeloldásra, az FTP fájlátvitelre, az SMTP pedig e-mail küldésére való."
  },
  {
    "id": "ru-2024-32",
    "years": [
      2024
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Mi a jelentése az \"ISP\" rövidítésnek egy hálózati összefüggésben?",
    "options": [
      "Internet Security Protocol",
      "Internet Service Provider",
      "Internal Server Program",
      "Internet Sharing Protocol"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "Az ISP (Internet Service Provider) az internetszolgáltató angol rövidítése, amely a hálózati hozzáférést biztosítja az előfizetőknek."
  },
  {
    "id": "ru-2024-33",
    "years": [
      2024
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Mi a különbség a TCP és az UDP között a hálózati kommunikációban?",
    "options": [
      "A TCP kapcsolatorientált, míg az UDP kapcsolatnélküli.",
      "A TCP gyorsabb, mint az UDP.",
      "A TCP csak fájlok átvitelére használható, míg az UDP webböngészésre.",
      "Nincs lényegi különbség."
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "A TCP kapcsolatorientált (háromlépéses kézfogás, hibajavítás, sorrendhelyesség), míg az UDP kapcsolatnélküli, így kisebb rezsijű és gyorsabb, de nem garantálja a kézbesítést."
  },
  {
    "id": "ru-2024-34",
    "years": [
      2024
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Melyik réteg felelős az adatok címzéséért és az útvonalválasztásért az OSI modellben?",
    "options": [
      "Fizikai réteg",
      "Hálózati réteg",
      "Adatkapcsolati réteg",
      "Szállítási réteg"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "Az OSI modell 3., hálózati rétege felel a logikai (IP) címzésért és a csomagok útvonalválasztásáért (routing); az adatkapcsolati réteg MAC-cím alapján kapcsol."
  },
  {
    "id": "ru-2024-35",
    "years": [
      2024
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Melyik hálózati topológia jellemzi azt a hálózati elrendezést, ahol minden eszköz közvetlenül egy központi ponttal van összekötve?",
    "options": [
      "Csillag topológia",
      "Gyűrű topológia",
      "Párhuzamos topológia",
      "Hierarchikus topológia"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "A csillag topológiában minden végpont közvetlen kapcsolattal csatlakozik egy központi eszközhöz (például switchhez)."
  },
  {
    "id": "ru-2024-36",
    "years": [
      2024
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Melyik OSI réteg felelős a fájlok és adatok valós idejű továbbításáért a hálózatban?",
    "options": [
      "Alkalmazási réteg",
      "Szállítási réteg",
      "Hálózati réteg",
      "Adatkapcsolati réteg"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "A hivatalos kulcs szerint a szállítási (4.) réteg felel a végpontok közötti megbízható vagy gyors adatátvitelért, szegmentálásért és forgalomszabályozásért (TCP/UDP)."
  },
  {
    "id": "ru-2024-37",
    "years": [
      2024
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Mi a DHCP szerepe egy hálózatban?",
    "options": [
      "Biztonsági eszköz a hálózat védelméhez",
      "IP-címek dinamikus kiosztásának protokollja",
      "Adatok titkosítására szolgáló protokoll",
      "Hálózati sebességmérési protokoll"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "A DHCP (Dynamic Host Configuration Protocol) automatikusan oszt ki IP-címeket és hálózati paramétereket (maszk, átjáró, DNS) a csatlakozó klienseknek."
  },
  {
    "id": "ru-2024-38",
    "years": [
      2024
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Mi a jelentése a \"LAN\" rövidítésnek?",
    "options": [
      "Local Area Network",
      "Large Area Network",
      "Link Access Node",
      "Longitudinal Access Node"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "A LAN a Local Area Network rövidítése, amely egy kisebb földrajzi területet (például irodát, épületet) lefedő helyi hálózatot jelöl."
  },
  {
    "id": "ru-2024-39",
    "years": [
      2024
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Melyik protokollt kell használni a hálózati eszközök fájlok megosztására és nyomtatási feladatok kezelésére a hálózaton?",
    "options": [
      "HTTP",
      "FTP",
      "SMTP",
      "SMB"
    ],
    "correct": [
      3
    ],
    "multi": false,
    "explanation": "Az SMB (Server Message Block) protokollt használják elsősorban helyi hálózatban (Windows/Samba környezetben) fájlok és nyomtatók megosztására."
  },
  {
    "id": "ru-2024-40",
    "years": [
      2024
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Mi az alhálózati maszk szerepe egy IP-cím beállításában?",
    "options": [
      "Az IP-cím hosszát határozza meg.",
      "Az IP-cím hálózati és hoszt részét választja el.",
      "Az IP-cím szöveges formáját definiálja.",
      "Az IP-cím használatát korlátozza."
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "Az alhálózati maszk bináris 1-es és 0-s bitjei határozzák meg, hol végződik az IP-cím hálózati előtagja és hol kezdődik az állomás (hoszt) azonosítója."
  },
  {
    "id": "ru-2024-41",
    "years": [
      2024
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Milyen hálózati támadás célja az adatforgalom áradat létrehozása annak érdekében, hogy a hálózat elérhetetlenné váljon?",
    "options": [
      "Phishing támadás",
      "Man-in-the-Middle támadás",
      "Denial of Service támadás",
      "Brute force támadás"
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "A DoS (Denial of Service) szolgáltatásmegtagadásos támadás célja a célrendszer vagy hálózat túlterhelése adatforgalommal, amíg az elérhetetlenné nem válik."
  },
  {
    "id": "ru-2024-42",
    "years": [
      2024
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Mi a „subnetting” (alhálózatok kialakításának szerepe) a hálózati tervezésben?",
    "options": [
      "Biztonsági intézkedés a hálózaton belül",
      "Az IP-címek rejtésére szolgál",
      "Az IP-címek hatótávolságának meghatározása",
      "IP-címek hatékonyabb kezelése és hálózati tervezés"
    ],
    "correct": [
      3
    ],
    "multi": false,
    "explanation": "A subnetting egy nagyobb hálózatot kisebb alhálózatokra oszt, javítva az IP-címek kihasználtságát, csökkentve a szórási tartományokat és rendszerezve a hálózattervezést."
  },
  {
    "id": "ru-2024-43",
    "years": [
      2024
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Mit rövidít a „MAC”?",
    "options": [
      "Media Access Control",
      "Mainframe Access Code",
      "Maximum Available Connection",
      "Multi-Area Configuration"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "A MAC (Media Access Control) egy 48 bites, az adatkapcsolati rétegben használt fizikai cím, amely a hálózati interfészeket azonosítja."
  },
  {
    "id": "ru-2024-44",
    "years": [
      2024
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Melyik hálózati eszköz felelős a hálózati forgalom továbbításáért egyik hálózatról egy másik hálózatra?",
    "options": [
      "Modem",
      "Firewall",
      "Router",
      "Switch"
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "A router (forgalomirányító) a 3. rétegben működik, és az irányítótáblája alapján továbbítja a csomagokat különböző IP-hálózatok között (a switch egy hálózaton belül kapcsol)."
  },
  {
    "id": "ru-2024-45",
    "years": [
      2024
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Mi a „WEP” és a „WPA” az informatikai hálózatokban?",
    "options": [
      "Internet szolgáltatók",
      "Hálózati topológiák",
      "WiFi biztonsági protokollok",
      "Szabványos hálózati eszközök"
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "A WEP és a WPA vezeték nélküli hálózati biztonsági és titkosítási protokollok (a WEP ma már elavult és könnyen törhető, a modernebb változat a WPA2/WPA3)."
  },
  {
    "id": "ru-2024-46",
    "years": [
      2024
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Melyik OSI réteg felelős az e-mail üzenetek elküldéséért és fogadásáért?",
    "options": [
      "Alkalmazási réteg",
      "Hálózati réteg",
      "Szállítási réteg",
      "Adatkapcsolati réteg"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "Az e-mail küldésére és fogadására szolgáló protokollok (SMTP, IMAP, POP3) az OSI modell legfelső, alkalmazási rétegében működnek."
  },
  {
    "id": "ru-2024-47",
    "years": [
      2024
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Mi a „VLAN” szerepe egy hálózatban?",
    "options": [
      "Hardveres tűzfal szolgáltatás",
      "Virtuális hálózati szegmensek létrehozása egy fizikai hálózaton belül",
      "Virtuális privát hálózat létrehozása a VPN-en keresztül",
      "VoIP (Voice over IP) telefonhálózat"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "A VLAN (Virtual LAN) lehetővé teszi, hogy ugyanazon a fizikai switch-infrastruktúrán logikailag elkülönített szórási tartományokat, virtuális hálózatokat alakítsunk ki."
  },
  {
    "id": "ru-2024-48",
    "years": [
      2024
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Mi a „Trunk port” egy kapcsolón, és mi a szerepe a VLAN-ok kezelésében?",
    "options": [
      "Egy olyan port, amelyen csak a VLAN-ok adminisztrátorai csatlakozhatnak.",
      "Egy olyan port, amely kizárólag az internetes böngészésre szolgál.",
      "Egy olyan port, amelyen több különböző VLAN is áthalad, és lehetővé teszi azok közötti kommunikációt.",
      "Egy olyan port, amely csak vezetékes eszközöket támogat, és nem képes vezeték nélküli kapcsolatot létesíteni."
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "A trunk port (pl. 802.1Q címkézéssel) több VLAN forgalmát is képes egyetlen fizikai linken továbbítani switchek és forgalomirányítók között."
  },
  {
    "id": "ru-2024-49",
    "years": [
      2024
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Mi a célja a „VTP” (VLAN Trunking Protocol) protokollnak?",
    "options": [
      "Az internetes böngészés sebességének növelése",
      "A VLAN-ok közötti kommunikáció biztonságának javítása",
      "Az összes switch közötti VLAN konfiguráció automatikus szinkronizálása",
      "Az összes VLAN leállítása"
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "A Cisco VTP (VLAN Trunking Protocol) automatikusan terjeszti és szinkronizálja a VLAN-definíciókat (létrehozás, törlés, átnevezés) az azonos VTP-tartományban lévő switchek között."
  },
  {
    "id": "ru-2024-50",
    "years": [
      2024
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Mi a „Native VLAN” egy Trunk porton, és mi a szerepe?",
    "options": [
      "Egy olyan VLAN, amelyen csak a hálózat adminisztrátorai kommunikálhatnak",
      "VLAN ID-val nem ellátott keretek alapértelmezett VLAN-ja egy Trunk porton",
      "Az összes VLAN konfigurációja egyetlen porton",
      "VoIP kommunikációhoz szükséges VLAN"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "A 802.1Q trunk porton a natív VLAN-hoz rendeli a kapcsoló azokat a kereteket, amelyek nem tartalmaznak VLAN-címkét (alapértelmezetten ez a VLAN 1)."
  },
  {
    "id": "ru-2024-51",
    "years": [
      2024
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Egy hálózati rendszergazda különböző méretű alhálózatokat hoz létre. A legkisebb alhálózat maszkja 255.255.255.252. Hány darab érvényes állomáscím lesz ebben az alhálózatban?",
    "options": [
      "2",
      "4",
      "6",
      "8"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "A 255.255.255.252 (/30) maszk mellett 2 hosztbit marad (2^2 = 4 cím); a hálózati és a szórási cím levonása után 2 kiosztható állomáscím lesz."
  },
  {
    "id": "ru-2024-52",
    "years": [
      2024
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Hány host kaphat IP-címet összesen a 172.31.0.0/26-os hálózatban?",
    "options": [
      "30",
      "62",
      "126",
      "254"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "A /26-os maszkban 32 - 26 = 6 hosztbit marad, így 2^6 - 2 = 64 - 2 = 62 kiosztható állomáscím található a hálózatban."
  },
  {
    "id": "ru-2024-53",
    "years": [
      2024
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Melyik IPv6 cím a loopback cím?",
    "options": [
      "::1",
      "0.0.0.0",
      "127.0.0.1",
      "::FFFF:FFFF"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "Az IPv6 visszacsatolási (loopback) címe a ::1, amely az IPv4-es 127.0.0.1 megfelelője (a 0.0.0.0 a meghatározatlan IPv4-cím)."
  },
  {
    "id": "ru-2024-54",
    "years": [
      2024
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Hány különböző egyedi IPv6 cím létezik összesen?",
    "options": [
      "322",
      "232",
      "1282",
      "2128"
    ],
    "correct": [
      3
    ],
    "multi": false,
    "explanation": "Az IPv6-címek 128 bitesek, ezért összesen 2^128 különböző cím létezik (a válaszlehetőségekben a felső index elveszése miatt 2128 alakban jelenik meg)."
  },
  {
    "id": "ru-2024-55",
    "years": [
      2024
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Melyik IPv6 cím formátum szolgál a hálózati interfészek azonosítására a hálózati eszközök között egy hálózaton?",
    "options": [
      "Link-local cím",
      "Site-local cím",
      "Global unicast cím",
      "Anycast cím"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "A link-local IPv6-címek (fe80::/10) automatikusan jönnek létre, és kizárólag ugyanazon a helyi hálózati linken belüli interfész-azonosításra és kommunikációra szolgálnak."
  },
  {
    "id": "ru-2024-56",
    "years": [
      2024
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Mi a célja az IPv6 címek rövidítésének a két kettőspont (::) segítségével?",
    "options": [
      "Az IPv6 címek teljes elrejtése",
      "Az IPv6 címek biztonságosabbá tétele",
      "Az IPv6 címek könnyebb és rövidebb megjelenítése",
      "Az IPv6 címek felesleges redundanciájának eltávolítása"
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "A dupla kettőspont (::) egy összefüggő csupa nulla 16 bites blokksorozatot helyettesít (címenként egyszer), kizárólag az olvashatóbb és rövidebb írásmód érdekében."
  },
  {
    "id": "ru-2024-57",
    "years": [
      2024
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Mi az alapértelmezett útvonal a forgalomirányítón? (2024)",
    "options": [
      "Az ismeretlen célcímekre küldött csomagokat erre továbbítja",
      "Olyan útvonal, ami az irányítótáblában nem jelenik meg (mert alapértelmezett)",
      "Az egyetlen útvonal, amelyik adminisztratív távolsága 1"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "Az alapértelmezett útvonal (0.0.0.0/0 vagy ::/0) megjelenik az irányítótáblában, és erre továbbítja a router azokat a csomagokat, amelyek céljához nincs pontosabb egyezés."
  },
  {
    "id": "ru-2024-58",
    "years": [
      2024
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Hogyan lehet a jelenlegi munkakönyvtárat megjeleníteni a Linux parancssorban?",
    "options": [
      "show",
      "pwd",
      "dir",
      "ls"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "Linuxon a pwd (print working directory) parancs írja ki az aktuális munkakönyvtár teljes elérési útját; az ls és a dir a tartalmat listázza."
  },
  {
    "id": "ru-2024-59",
    "years": [
      2024
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Linux rendszeren melyik parancsot kell használni fájlok másolására egyik helyről a másikra?",
    "options": [
      "cp",
      "mv",
      "rm",
      "mkdir"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "Linuxon a cp (copy) parancs másolja a fájlokat; az mv áthelyez vagy átnevez, az rm töröl, az mkdir pedig könyvtárat hoz létre."
  },
  {
    "id": "ru-2024-60",
    "years": [
      2024
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Hogyan lehet egy fájlt átnevezni Linux parancssorban?",
    "options": [
      "rename",
      "move",
      "rn",
      "mv"
    ],
    "correct": [
      3
    ],
    "multi": false,
    "explanation": "Linuxban az mv parancs fájlok áthelyezésére és ugyanabban a könyvtárban történő átnevezésére is szolgál. A move és az rn nem szabványos Linux parancsok, a rename pedig csoportos mintaalapú átnevezésre való."
  },
  {
    "id": "ru-2024-61",
    "years": [
      2024,
      2023,
      2017
    ],
    "source": "exam",
    "topic": "Programozás és adatbázis-kezelés",
    "prompt": "Melyik adatszerkezetben nem lehet két egyforma adat?",
    "options": [
      "Tömb",
      "Szöveg",
      "Halmaz",
      "Rekord"
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "A halmaz (set) olyan adatszerkezet, amelyben minden elem csak egyszer szerepelhet, nem enged meg duplikátumokat. A tömb, a szöveg és a rekord több azonos értéket is tartalmazhat."
  },
  {
    "id": "ru-2024-62",
    "years": [
      2024
    ],
    "source": "exam",
    "topic": "Programozás és adatbázis-kezelés",
    "prompt": "Melyik nem adatszerkezet?",
    "options": [
      "Sor",
      "Bool vagy Boolean",
      "Halmaz",
      "Lista"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "A Bool (Boolean) egy elemi (primitív) logikai adattípus, amely igaz vagy hamis értéket vehet fel. A sor, a halmaz és a lista több elem tárolására szolgáló összetett adatszerkezet."
  },
  {
    "id": "ru-2024-63",
    "years": [
      2024,
      2023
    ],
    "source": "exam",
    "topic": "Programozás és adatbázis-kezelés",
    "prompt": "Melyik HAMIS állítás az UTF-8 (8-bit Unicode Transformation Format) kódolásra vonatkozóan?",
    "options": [
      "Visszafelé kompatibilis a 7 bites ASCII szabvánnyal.",
      "Veszteségmentes Unicode karakterkódolási eljárás.",
      "Fix hosszúságú Unicode karakterkódolási eljárás.",
      "Alapértelmezett kódolásként elterjedt a Linux rendszereken."
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "Az állítás azért hamis, mert az UTF-8 változó hosszúságú kódolás: karakterenként 1 és 4 bájt közötti helyet foglal (az ASCII karakterek 1 bájtosak, a többi több bájtos)."
  },
  {
    "id": "ru-2024-64",
    "years": [
      2024,
      2023,
      2019,
      2017
    ],
    "source": "exam",
    "topic": "Programozás és adatbázis-kezelés",
    "prompt": "Melyik nem algoritmus leíró eszköz?",
    "options": [
      "Folyamatábra",
      "Struktogram",
      "Vertikális-Gráf",
      "Bekezdésekbe szedett mondatok"
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "A folyamatábra, a struktogram (Nassi-Shneiderman diagram) és a bekezdésekbe szedett szöveg (pszeudókód/mondatszerű leírás) ismert algoritmusleíró eszköz. A \"Vertikális-Gráf\" nem létező módszer."
  },
  {
    "id": "ru-2024-65",
    "years": [
      2024,
      2023,
      2017
    ],
    "source": "exam",
    "topic": "Programozás és adatbázis-kezelés",
    "prompt": "Melyik a HAMIS állítás a negyedik generációs nyelvekre (4GL) vonatkozóan?",
    "options": [
      "Vizuális kezelőfelülettel is rendelkeznek.",
      "Mnemonikokat tartalmaznak.",
      "Eseményvezéreltség jellemző rájuk.",
      "Objektumorientáltság jellemző rájuk."
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "A mnemonikok (pl. MOV, ADD) a második generációs assembly nyelvekre jellemzők, nem a 4GL nyelvekre. A 4GL nyelvek magas szintűek, gyakran vizuálisak, eseményvezéreltek és objektumorientáltak."
  },
  {
    "id": "ru-2024-66",
    "years": [
      2024,
      2023,
      2017
    ],
    "source": "exam",
    "topic": "Programozás és adatbázis-kezelés",
    "prompt": "Egy hálózati kártya MAC címe hexadecimálisan: 0040F44304F3. Melyik a bináris megfelelője?",
    "options": [
      "0100 0000 1111 0100 0100 0011 0000 0100 1111 0011",
      "0000 0000 0111 1010 0010 0001 1000 0010 0111 1001",
      "0001 0000 0011 1101 0000 1000 0000 1010 0000 0100 1111 0011",
      "0000 0000 0100 0000 1111 0100 0100 0011 0000 0100 1111 0011"
    ],
    "correct": [
      3
    ],
    "multi": false,
    "explanation": "Minden hexadecimális jegyet 4 bitre váltva: 0=0000, 4=0100, F=1111, 3=0011. Így a 0040F44304F3 teljes 48 bites bináris alakja: 0000 0000 0100 0000 1111 0100 0100 0011 0000 0100 1111 0011."
  },
  {
    "id": "ru-2024-67",
    "years": [
      2024
    ],
    "source": "exam",
    "topic": "Programozás és adatbázis-kezelés",
    "prompt": "Mi lesz a decimális eredmény, ha bitenkénti AND műveletet végzünk 8 biten a következő két számon? 190 AND 10",
    "options": [
      "10",
      "190",
      "200",
      "180"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "8 biten 190 = 10111110, 10 = 00001010. A bitenkénti ÉS (AND) csak ott ad 1-et, ahol mindkét számban 1 áll, így az eredmény 00001010, ami decimálisan 10."
  },
  {
    "id": "ru-2024-68",
    "years": [
      2024
    ],
    "source": "exam",
    "topic": "Programozás és adatbázis-kezelés",
    "prompt": "Melyik vezérlési szerkezet általános alakja a következő? while (feltétel) {ciklusmag utasításai;}",
    "options": [
      "kétirányú elágazás",
      "növekményes ciklus",
      "hátultesztelős ciklus",
      "elöltesztelős ciklus"
    ],
    "correct": [
      3
    ],
    "multi": false,
    "explanation": "A while ciklus először kiértékeli a feltételt, és csak igaz érték esetén hajtja végre a ciklusmagot (akár nullaszor is lefuthat), ezért elöltesztelős ciklusnak nevezzük."
  },
  {
    "id": "ru-2024-69",
    "years": [
      2024,
      2023
    ],
    "source": "exam",
    "topic": "Programozás és adatbázis-kezelés",
    "prompt": "OOP (objektumorientált programozás) estén melyik az a hozzáférési (láthatósági) szint, amelyben az adott taghoz csak az adott osztály és leszármazottai férhetnek hozzá?",
    "options": [
      "public",
      "protected",
      "internal",
      "private"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "OOP-ban a protected láthatóságú tagok csak magából az osztályból és a leszármazott (öröklő) osztályokból érhetők el. A private csak az osztályon belül, a public bárhonnan látható."
  },
  {
    "id": "ru-2024-70",
    "years": [
      2024,
      2023
    ],
    "source": "exam",
    "topic": "Programozás és adatbázis-kezelés",
    "prompt": "Hogyan hozható létre egy weboldalon belül a „fejezet1” nevű könyvjelzőre mutató hivatkozás?",
    "options": [
      "<a name=\"#fejezet1\">Első fejezet</a>",
      "<a id=\"fejezet1\">Első fejezet</a>",
      "<a href=\"#fejezet1\">Első fejezet</a>",
      "<a href=\"fejezet1.html\">Első fejezet</a>"
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "Oldalon belüli könyvjelzőre (fragment identifier) a <a href=\"#fejezet1\"> hivatkozással ugrunk, ahol a # jelzi az azonosítót. A name és id a célpontot jelöli, nem a kattintható linket."
  },
  {
    "id": "ru-2024-71",
    "years": [
      2024,
      2023
    ],
    "source": "exam",
    "topic": "Programozás és adatbázis-kezelés",
    "prompt": "Melyik tag eredményez egyszerű (egysoros) szöveges beviteli mezőt?",
    "options": [
      "<text type = ”input” name = \"cím\" value = \"\">",
      "<select type = \"text\" name = \"cím\" value = \"\">",
      "<option type = \"text\" name = \"cím\" value = \"\">",
      "<input type = \"text\" name = \"cím\" value = \"\">"
    ],
    "correct": [
      3
    ],
    "multi": false,
    "explanation": "Egysoros szöveges beviteli mezőt az <input type=\"text\"> HTML elem hoz létre. A <select> és <option> legördülő listát készít, a <text> pedig nem érvényes űrlapelem."
  },
  {
    "id": "ru-2024-72",
    "years": [
      2024,
      2023
    ],
    "source": "exam",
    "topic": "Programozás és adatbázis-kezelés",
    "prompt": "Melyik HTML utasítással csatolható a weblaphoz külső CSS fájl?",
    "options": [
      "<stylesheet> rel=\"stylesheet\" mystyle.css type=\"text/css\"</stylesheet>",
      "<link rel=\"stylesheet\" type=\"text/css\" href=\"mystyle.css\">",
      "<style src=\"mystyle.css\" rel=\"stylesheet\" type=\"text/css\">",
      "<a href=\"mystyle.css\" rel=\"stylesheet\" type=\"text/css\"></a>"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "Külső CSS stíluslapot a <head> részben a <link rel=\"stylesheet\" type=\"text/css\" href=\"mystyle.css\"> elemmel csatolunk. A <style> beágyazott stílusra, az <a> hivatkozásra való."
  },
  {
    "id": "ru-2024-73",
    "years": [
      2024
    ],
    "source": "exam",
    "topic": "Programozás és adatbázis-kezelés",
    "prompt": "Az alábbiak közül melyik nem része a HTML5 szemantikus szerkezetének? (2024)",
    "options": [
      "header",
      "main",
      "nav",
      "table"
    ],
    "correct": [
      3
    ],
    "multi": false,
    "explanation": "A header, main és nav kifejezetten a HTML5 oldalstruktúrát leíró szemantikus elemei. A table táblázatos adatok megjelenítésére szolgál, nem az oldal szerkezetének jelölésére."
  },
  {
    "id": "ru-2024-74",
    "years": [
      2024,
      2023
    ],
    "source": "exam",
    "topic": "Programozás és adatbázis-kezelés",
    "prompt": "Mit eredményez egy weboldalon a meta tagben elhelyezett viewport tulajdonság beállítása?",
    "options": [
      "nincs hatása a megjelenítésre",
      "segítségével az eszköz méretéhez igazíthatjuk a tartalmak méretét",
      "beállíthatjuk vele az oldalak legfelső szintjét",
      "különféle nézőpontokat definiálhatunk vele"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "A <meta name=\"viewport\"> beállítása lehetővé teszi, hogy a böngésző a megjelenítési szélességet és nagyítást az adott eszköz (pl. mobil, tablet) kijelzőjéhez igazítsa."
  },
  {
    "id": "ru-2024-75",
    "years": [
      2024,
      2023
    ],
    "source": "exam",
    "topic": "Programozás és adatbázis-kezelés",
    "prompt": "Melyik tag tartalma futtatható JavaScript kód?",
    "options": [
      "<javascript>",
      "<script>",
      "<scripting>",
      "<js>"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "Weboldalon futtatható JavaScript kódot kizárólag a <script> tagbe írva vagy annak src attribútumával hivatkozva ágyazhatunk be. A többi felsorolt elem nem létezik a HTML szabványban."
  },
  {
    "id": "ru-2024-76",
    "years": [
      2024
    ],
    "source": "exam",
    "topic": "Programozás és adatbázis-kezelés",
    "prompt": "Milyen osztályok alkalmazásával lehet tárolóegységet létrehozni Bootstrap használata esetén? (2024)",
    "options": [
      ".area és.area fluid",
      ".container és.container-fluid",
      ".field és.field-liquid",
      ".style és.style-liquid"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "A Bootstrap két alapvető elrendezéstárolója a fix maximális szélességű, reszponzív .container és a teljes képernyőszélességet kitöltő .container-fluid osztály."
  },
  {
    "id": "ru-2024-77",
    "years": [
      2024,
      2023
    ],
    "source": "exam",
    "topic": "Programozás és adatbázis-kezelés",
    "prompt": "Melyik HTML-kód eredményez két oszlopos elrendezést, közepes méretű eszközön, a Bootstrap rácsrendszere alkalmazásával?",
    "options": [
      "<div class=\"col-xs-12 col-md-4 col-lg-3 \"> 1. </div>",
      "<div class=\"col-xs-12 col-md-2 col-lg-3 \"> 2. </div>",
      "<div class=\"col-xs-12 col-md-6 col-lg-4 \"> 3. </div>",
      "<div class=\"col-xs-6 col-md-8 col-lg-3 \"> 4. </div>"
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "A Bootstrap rácsrendszere 12 oszlopos, így közepes (md) kijelzőn a col-md-6 osztály 6 egységet (fél szélességet) foglal el, amivel kétoszlopos elrendezés hozható létre."
  },
  {
    "id": "ru-2024-78",
    "years": [
      2024
    ],
    "source": "exam",
    "topic": "Programozás és adatbázis-kezelés",
    "prompt": "Melyik paranccsal lehet gitben távoli repositoryba felölteni a ’verseny’ branchet?",
    "options": [
      "git push verseny",
      "git pull verseny origin",
      "git pull verseny",
      "git push origin verseny"
    ],
    "correct": [
      3
    ],
    "multi": false,
    "explanation": "Gitben egy adott ág távoli tárolóba történő feltöltéséhez a git push <távoli> <ág> szintaxis szükséges, azaz git push origin verseny. A pull letöltést, nem feltöltést végez."
  },
  {
    "id": "ru-2024-79",
    "years": [
      2024
    ],
    "source": "exam",
    "topic": "Programozás és adatbázis-kezelés",
    "prompt": "Melyik attribútum alkalmazható egy <meta> tagben?",
    "options": [
      "http-equiv",
      "charset",
      "egyik sem",
      "mindkettő"
    ],
    "correct": [
      3
    ],
    "multi": false,
    "explanation": "A <meta> elemben mindkét attribútum szabványos: a charset a karakterkódolást adja meg (pl. UTF-8), a http-equiv pedig HTTP fejlécértékeket helyettesít."
  },
  {
    "id": "ru-2024-80",
    "years": [
      2024
    ],
    "source": "exam",
    "topic": "Programozás és adatbázis-kezelés",
    "prompt": "Melyik HTML attribútum használható egy kép leírására, amely akkor jelenik meg, ha a kép nem töltődik be?",
    "options": [
      "<alt>",
      "<figcaption>",
      "<placeholder>",
      "<fallback>"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "A kép helyettesítő szövegét az alt attribútum adja meg (a feladatsorban <alt> formában szerepel), amely akkor jelenik meg, ha a kép nem tölthető be, illetve segíti a felolvasókat."
  },
  {
    "id": "ru-2024-81",
    "years": [
      2024,
      2023,
      2017
    ],
    "source": "exam",
    "topic": "Programozás és adatbázis-kezelés",
    "prompt": "Miért kell a funkcionális függőségek okozta redundanciát csökkenteni? (2024, 2023, 2017)",
    "options": [
      "Mert törlési anomáliát okozhatnak.",
      "Mert bővítési anomáliát okozhatnak.",
      "Mert módosítási anomáliát okozhatnak.",
      "Mindhárom válasz (a, b, c) helyes."
    ],
    "correct": [
      3
    ],
    "multi": false,
    "explanation": "A funkcionális függőségekből fakadó redundancia adatbázis-anomáliákhoz vezet: új adat nem vihető fel (bővítési), törléskor adat veszhet el (törlési), módosításkor inkonzisztencia alakulhat ki."
  },
  {
    "id": "ru-2024-82",
    "years": [
      2024
    ],
    "source": "exam",
    "topic": "Programozás és adatbázis-kezelés",
    "prompt": "Adott egy GAME nevű tábla, amely a következő mezőket tartalmazza: game_id, game_genre, game_price, studio. Melyik SQL lekérdezéssel csökkenthető 20%-al az ára azoknak a játékoknak, amelyek a TPS műfajba tartoznak? (Két helyes válasz)",
    "options": [
      "UPDATE game SET game_price = game_price*0.8 WHERE game_genre LIKE ’%TPS%’;",
      "UPDATE game MODIFY game_price = game_price*0.8 WHERE game_genre = ’TPS’;",
      "UPDATE game WHERE game_price = game_price*0.8 IF game_genre = ’TPS’;",
      "UPDATE game SET game_price = game_price*0.8 WHERE game_genre = ’TPS’;"
    ],
    "correct": [
      0,
      3
    ],
    "multi": true,
    "explanation": "Az SQL adatfrissítés helyes alakja UPDATE tábla SET oszlop = új_érték WHERE feltétel;. A 20%-os csökkentés szorzás 0,8-cal, a = pontos egyezést, a LIKE '%TPS%' részszöveges illeszkedést ad."
  },
  {
    "id": "ru-2024-83",
    "years": [
      2024
    ],
    "source": "exam",
    "topic": "Programozás és adatbázis-kezelés",
    "prompt": "Adott egy GAME nevű tábla, (game_id, game_genre, game_price, studio ) Melyik SQL parancs ad hozzá egy achievement nevű mezőt a táblához?",
    "options": [
      "ADD TABLE game IN achievement INT;",
      "CREATE TABLE game ADD achievement INT;",
      "ALTER TABLE game ADD achievement INT;",
      "UPDATE TABLE game ADD achievement INT;"
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "Meglévő tábla szerkezetének módosítására és új mező felvételére az ALTER TABLE tábla ADD oszlop típus; DDL utasítás szolgál. A CREATE TABLE új táblát hoz létre, a többi szintaktikailag hibás."
  },
  {
    "id": "ru-2024-84",
    "years": [
      2024
    ],
    "source": "exam",
    "topic": "Programozás és adatbázis-kezelés",
    "prompt": "Mit eredményez a következő SQL utasítás? SELECT studio, AVG(price) AS [Átlagos ár] FROM game GROUP BY studio HAVING (Avg(price)>80);",
    "options": [
      "Megmutatja az összes studió átlagos pontszámait",
      "Kikeresi azokat a játékokat, amelyek ára 80 fölött van, és megadja a hozzá kapcsolódó studiókat.",
      "Kiírja azon studiók számát, ahol az átlagos ár 80 felett volt.",
      "Kiírja azon studiók nevét és a számolt átlagárat, amelyek esetén az átlagos ár 80 feletti."
    ],
    "correct": [
      3
    ],
    "multi": false,
    "explanation": "A GROUP BY studio stúdiónként csoportosít, a HAVING Avg(price)>80 csak a 80 feletti átlagárú csoportokat tartja meg, így a stúdió neve és átlagára kerül a találati halmazba."
  },
  {
    "id": "ru-2024-85",
    "years": [
      2024
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Mi a célja az OSPF (Open Shortest Path First) protokollnak?",
    "options": [
      "Internetes hozzáférés biztosítása",
      "Útvonalak kialakítása a hálózatban",
      "Adatátvitel titkosítása",
      "E-mail szolgáltatás működtetése"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "Az OSPF (Open Shortest Path First) belső, állapotfüggő dinamikus forgalomirányító protokoll, amely a legrövidebb útvonalakat számítja ki a hálózatban (Dijkstra SPF algoritmussal)."
  },
  {
    "id": "ru-2024-86",
    "years": [
      2024
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "NAT esetén, az alábbiak közül melyik teszi lehetővé, hogy a hálózat eszközei egy közös publikus címet használjanak?",
    "options": [
      "Statikus NAT",
      "Dinamikus NAT",
      "PAT",
      "Port forwarding",
      "DMZ",
      "Nincs erre lehetőség."
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "A PAT (Port Address Translation, vagyis túlterheléses NAT) egyedi portszámokkal különbözteti meg a belső kapcsolatokat, így több privát gép osztozhat egyetlen publikus IP-címen."
  },
  {
    "id": "ru-2024-87",
    "years": [
      2024
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Milyen osztályú a 11000000 első oktettel rendelkező IPv4-es cím?",
    "options": [
      "A",
      "B",
      "C",
      "D",
      "E"
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "A 11000000 bináris oktett decimálisan 192. Az osztályos címzésben a 110 kezdetű (192 és 223 közötti) első oktett a C osztályba tartozik."
  },
  {
    "id": "ru-2024-88",
    "years": [
      2024
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Hány cím áll rendelkezésre az alábbi konfiguráció alapján címfordításra? R3(config)# ip nat pool XYZ 100.100.18.21 100.100.18.30 netmask 255.255.255.240",
    "options": [
      "16",
      "15",
      "11",
      "10",
      "8"
    ],
    "correct": [
      3
    ],
    "multi": false,
    "explanation": "A 100.100.18.21 és 100.100.18.30 közötti tartomány mindkét végpontot beleértve 30 - 21 + 1 = 10 használható címet ad; mindegyik belefér a /28 (.16 és .31 közötti) alhálózatba."
  },
  {
    "id": "ru-2024-89",
    "years": [
      2024
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Mi a dinamikus forgalomirányítás fő különbsége a statikus forgalomirányításhoz képest?",
    "options": [
      "A dinamikus forgalomirányítás gyorsabb.",
      "A dinamikus forgalomirányítás kevesebb hálózati erőforrást igényel.",
      "A dinamikus forgalomirányítás automatikusan reagál a hálózati változásokra.",
      "A dinamikus forgalomirányítás manuális konfigurációt igényel."
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "A dinamikus forgalomirányítás fő előnye, hogy a routerek protokollok segítségével automatikusan felismerik és lekezelik a topológiaváltozásokat, míg a statikus útvonalakat kézzel kell módosítani."
  },
  {
    "id": "ru-2024-90",
    "years": [
      2024
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Melyik a távolságvektor-alapú belső dinamikus forgalomirányító protokoll? (Két helyes válasz!)",
    "options": [
      "OSPF",
      "BGP",
      "RIP",
      "EIGRP"
    ],
    "correct": [
      2,
      3
    ],
    "multi": true,
    "explanation": "A RIP és az EIGRP távolságvektor-alapú (az EIGRP fejlett/hibrid távolságvektor) belső protokollok. Az OSPF állapotfüggő (link-state), a BGP pedig útvonalvektor-alapú külső protokoll."
  },
  {
    "id": "ru-2024-91",
    "years": [
      2024
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Mi a DR (Designated Router) és a BDR (Backup Designated Router) szerepe az OSPF hálózatokban?",
    "options": [
      "A DR és a BDR felelnek a hálózati forgalom irányításáért.",
      "A DR és a BDR megválasztják a leggyorsabb útvonalat.",
      "A DR és a BDR felelnek az OSPF hálózat topológiájának karbantartásáért.",
      "A DR és a BDR koordinálják az OSPF üzenetek továbbítását a többi router között."
    ],
    "correct": [
      3
    ],
    "multi": false,
    "explanation": "Többes hozzáférésű hálózatban a DR és a BDR központi csomópontként koordinálja az OSPF frissítések (LSA) cseréjét, csökkentve a szomszédsági kapcsolatok és a hálózati forgalom számát."
  },
  {
    "id": "ru-2024-92",
    "years": [
      2024
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Mi a router ID szerepe az OSPF konfigurációban?",
    "options": [
      "A router ID határozza meg az OSPF hálózati területét.",
      "A router ID egyedileg azonosítja a forgalomirányítót az OSPF hálózaton belül.",
      "A router ID meghatározza, hogy melyik router lesz a terület alapértelmezett átjárója.",
      "A router ID meghatározza a hálózat alapértelmezett útvonalát."
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "Az OSPF router ID egy 32 bites érték (IPv4-formátumban), amely egyedileg azonosítja az adott forgalomirányítót az OSPF doménen belül a szomszédságok és az adatbázis nyilvántartásához."
  },
  {
    "id": "ru-2024-93",
    "years": [
      2024
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Mi a passzív interfész szerepe az OSPF konfigurációban?",
    "options": [
      "A passzív interfész blokkolja az összes forgalmat.",
      "A passzív interfész nem küld OSPF üzeneteket.",
      "A passzív interfész megakadályozza a router működését.",
      "A passzív interfész nincs hatással az OSPF konfigurációra."
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "A passzív interfész (passive-interface) nem küld és nem dolgoz fel OSPF Hello üzeneteket, így nem épít szomszédságot a végfelhasználói alhálózaton, de az ottani címtartományt meghirdeti."
  },
  {
    "id": "ru-2024-94",
    "years": [
      2024
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Melyik üzenettípust használja az OSPF a szomszédság kialakításához és karbantartásához?",
    "options": [
      "Hello",
      "ACK",
      "Update",
      "Request"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "Az OSPF Hello csomagokkal fedezi fel a szomszédokat, egyezteti a kapcsolat feltételeit, választja ki a DR/BDR eszközöket, és tartja fenn a szomszédsági állapotot."
  },
  {
    "id": "ru-2024-95",
    "years": [
      2024
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Melyik OSPF hálózattípus esetén nincs szükség Designated Router (DR) és Backup Designated Router (BDR) pozíciókra?",
    "options": [
      "Pont-pont",
      "Szórásos többes hozzáférés",
      "Nem szórásos többes hozzáférés",
      "Pont-többpont"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "Pont-pont összeköttetésen kizárólag két router csatlakozik egymáshoz, ezért nincs szükség DR és BDR kijelölésére; ez csak többes hozzáférésű hálózatokban indokolt."
  },
  {
    "id": "ru-2024-96",
    "years": [
      2024
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Mi a RADIUS szerepe a hálózatbiztonságban?",
    "options": [
      "Adatbázisrendszer",
      "Hálózati tűzfal",
      "Központi hitelesítés és hozzáférés-kezelés",
      "Titkosított kommunikáció"
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "A RADIUS egy központi AAA protokoll, amely távoli és hálózati felhasználók hitelesítését, jogosultság-ellenőrzését és naplózását (elszámoltatását) végzi."
  },
  {
    "id": "ru-2024-97",
    "years": [
      2024
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Minek a rövidítése az AAA?",
    "options": [
      "Access, Authorization, Action",
      "Authentication, Access, Accounting",
      "Authorization, Authentication, Accounting",
      "Access, Authentication, Authorization"
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "Az AAA modell három pillére a hitelesítés (Authentication), a jogosultságkezelés (Authorization) és a naplózás/elszámoltatás (Accounting). A megadott opciók közül egyedül ez tartalmazza mindhárom fogalmat."
  },
  {
    "id": "ru-2024-98",
    "years": [
      2024
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Melyik egy hálózati támadás típus?",
    "options": [
      "ICMP-injekció",
      "TCP-szivárgás",
      "UDP-eltérések",
      "ARP-spoofing"
    ],
    "correct": [
      3
    ],
    "multi": false,
    "explanation": "Az ARP-spoofing (ARP-mérgezés) valós hálózati támadás, amelyben a támadó hamis ARP-válaszokkal saját MAC-címéhez társít más IP-címet (pl. átjáró), lehallgatáshoz vagy eltérítéshez."
  },
  {
    "id": "ru-2024-99",
    "years": [
      2024
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Melyik számít úgynevezett „etikus hackernek”?",
    "options": [
      "Valaki, aki illegális módon tör be mások számítógépeibe",
      "Valaki, aki jelszavakat szerez és visszaél velük",
      "Valaki, aki törvényes módon próbálja feltörni egy rendszer biztonságát annak javítása érdekében",
      "Valaki, aki kriptovalutával foglalkozik"
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "Az etikus (white-hat) hacker a tulajdonos engedélyével, törvényesen vizsgálja és teszteli a rendszer sebezhetőségeit, hogy azok kijavításával javítsa a biztonságot."
  },
  {
    "id": "ru-2024-100",
    "years": [
      2024
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Mit jelent az \"Intrusion Detection System\" (IDS)?",
    "options": [
      "Egy olyan rendszer, amely letiltja a hálózatot a támadások idején.",
      "Egy olyan rendszer, amely folyamatosan figyeli a hálózatot és észleli a potenciális támadásokat.",
      "Egy olyan rendszer, amely titkosítja az adatokat a hálózaton.",
      "Egy olyan rendszer, amely gyorsan helyreállítja a hálózati hibákat."
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "Az IDS (behatolásészlelő rendszer) folyamatosan figyeli a hálózati forgalmat vagy naplókat, és riaszt gyanús tevékenység esetén. Az aktív blokkolás már az IPS (megelőző rendszer) feladata."
  },
  {
    "id": "ru-2024-101",
    "years": [
      2024
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Mi a hozzáférési listák (ACL) fő célja a hálózatokban?",
    "options": [
      "Az adatok titkosítása",
      "Az adatforgalom sebességének növelése",
      "Az adatforgalom szűrése és ellenőrzése",
      "Az adatforgalom gyorsítása"
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "Az ACL (hozzáférés-vezérlési lista) csomagszűrő szabályokkal ellenőrzi, engedélyezi vagy elutasítja az áthaladó hálózati forgalmat. Nem titkosításra és nem sebességnövelésre szolgál."
  },
  {
    "id": "ru-2024-102",
    "years": [
      2024
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Mit jelent a „helyettesítő maszk” (wildcard mask) az ACL-ekben?",
    "options": [
      "Egy titkosítási algoritmust",
      "Egy olyan maszkot, amely titkosítja az adatokat",
      "Egy olyan maszkot, amely meghatározza, mely IP-címeket érinti az ACL",
      "Egy olyan maszkot, amely véd a malware ellen"
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "A wildcard maszk (az alhálózati maszk bitenkénti inverze) határozza meg az ACL-ben, hogy az IP-cím mely bitjeit kell pontosan egyeztetni (0) és melyeket lehet figyelmen kívül hagyni (1)."
  },
  {
    "id": "ru-2024-103",
    "years": [
      2024
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Melyik típusú hozzáférési lista teszi lehetővé a forrás és a célcím szűrését is?",
    "options": [
      "Normál hozzáférési lista",
      "Kiterjesztett hozzáférési lista",
      "VTY-vonal hozzáférési lista",
      "DHCP-hozzáférési lista"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "A kiterjesztett (extended) ACL lehetővé teszi a forrás- és cél-IP-cím, a protokoll és a portszámok szűrését is. A normál (standard) ACL csak a forrás-IP-cím alapján szűr."
  },
  {
    "id": "ru-2024-104",
    "years": [
      2024
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Melyik parancs használható egy nevesített normál hozzáférési lista létrehozásához?",
    "options": [
      "access-list",
      "ip access-list standard",
      "access-group",
      "ip access-group"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "Nevesített normál ACL az ip access-list standard <név> globális paranccsal hozható létre. Az access-list számozott listákhoz, az ip access-group az interfészre alkalmazáshoz kell."
  },
  {
    "id": "ru-2024-105",
    "years": [
      2024
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Mi a „permit” művelet eredménye egy hozzáférési listában?",
    "options": [
      "Az adott forgalom engedélyezése",
      "Az adott forgalom elutasítása",
      "A hozzáférési lista letiltása",
      "Az összes forgalom engedélyezése"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "A permit művelet átengedi az adott szabály feltételeinek megfelelő csomagokat; ellentéte a deny, amely eldobja a hozzá illeszkedő forgalmat."
  },
  {
    "id": "ru-2024-106",
    "years": [
      2024
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Mi a szokásos eljárás, ha egy adott hozzáférési lista végén minden egyéb forgalmat meg akarunk engedni?",
    "options": [
      "„permit any” parancs hozzáadása",
      "„deny all” parancs hozzáadása",
      "A hozzáférési lista törlése",
      "A hozzáférési lista kikapcsolása"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "Minden ACL végén egy rejtett deny any szabály áll. Ha a korábbi szűrések után minden más forgalmat engedni akarunk, a lista végére kifejezetten fel kell venni a permit any sort."
  },
  {
    "id": "ru-2024-107",
    "years": [
      2024
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Mire szolgál az „established” opció a kiterjesztett hozzáférési listákban?",
    "options": [
      "Az összes forgalom engedélyezése",
      "Csak a már létrejött kapcsolatok engedélyezése",
      "A forgalom elutasítása",
      "A hozzáférési lista letiltása"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "Az established opció kiterjesztett ACL-ben csak azokat a visszatérő TCP-csomagokat engedi át, amelyekben az ACK vagy RST bit aktív, azaz már létrejött kapcsolat válaszai."
  },
  {
    "id": "ru-2024-108",
    "years": [
      2024
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Mi a fő különbség a normál és a kiterjesztett hozzáférési listák között?",
    "options": [
      "A normál hozzáférési listák csak forrás címekre vonatkoznak, míg a kiterjesztett hozzáférési listák forrás, célcím és portszámok szűrésére is alkalmasak.",
      "A normál hozzáférési listák csak célcímekre vonatkoznak, míg a kiterjesztett hozzáférési listák forrás, célcím és portszámok szűrésére is alkalmasak.",
      "A normál hozzáférési listák csak egy adott hálózatnál alkalmazhatók, míg a kiterjesztett hozzáférési listák bármilyen hálózatra alkalmazhatók.",
      "A normál hozzáférési listák csak egy adott interfészre alkalmazhatók, míg a kiterjesztett hozzáférési listák bármelyik interfészre alkalmazhatók."
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "A normál hozzáférési lista kizárólag a forrás-IP-címre szűr, míg a kiterjesztett lista a forrás- és cél-IP-cím, a felsőbb szintű protokoll és a portszámok ellenőrzésére is képes."
  },
  {
    "id": "ru-2024-109",
    "years": [
      2024
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Melyik parancsot használjuk a belső és külső interfészek megadásához egy NAT konfigurációban a Cisco IOS rendszerben?",
    "options": [
      "nat inside és nat outside",
      "ip nat inside és ip nat outside",
      "configure nat inside és configure nat outside",
      "set nat inside és set nat outside"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "Cisco IOS interfészbeállításnál az ip nat inside jelöli ki a belső (privát), az ip nat outside pedig a külső (publikus) hálózat felé néző interfészeket."
  },
  {
    "id": "ru-2024-110",
    "years": [
      2024
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Hogyan hozható létre egy statikus NAT bejegyzés egy Cisco routeren?",
    "options": [
      "ip nat inside source static [belső IP] [külső IP]",
      "static nat [belső IP] [külső IP]",
      "ip nat static [belső IP] [külső IP]",
      "configure static nat [belső IP] [külső IP]"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "Statikus egy-az-egyhez címfordítás globális konfigurációs módban az ip nat inside source static [belső IP] [külső IP] paranccsal állítható be."
  },
  {
    "id": "ru-2024-111",
    "years": [
      2024
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Melyik az a WAN-technológia, amely soros kapcsolatot használ pont-pont összeköttetés létrehozásához?",
    "options": [
      "Ethernet",
      "Frame Relay",
      "PPP (Point-to-Point Protocol)",
      "MPLS (Multiprotocol Label Switching)"
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "A PPP (Point-to-Point Protocol) második rétegbeli WAN-protokoll, amelyet soros vonali, közvetlen pont-pont kapcsolatok létesítésére és hitelesítésére használnak."
  },
  {
    "id": "ru-2024-112",
    "years": [
      2024
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Mi a PAP szerepe a PPP kapcsolatokban?",
    "options": [
      "Adatok titkosítását végzi el",
      "Felhasználói hitelesítést biztosít egy jelszóval",
      "Csomagokat továbbít a hálózaton",
      "Csomagokat fogad és küld egy központi szerverrel"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "A PAP (Password Authentication Protocol) egyszerű, kétlépéses felhasználónév- és jelszóalapú hitelesítést végez a PPP kapcsolaton (titkosítás nélkül, nyílt szöveggel küldve)."
  },
  {
    "id": "ru-2024-113",
    "years": [
      2024
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Hogyan lehet beállítani a CHAP (Challenge Handshake Authentication Protocol) autentikációt egy PPP kapcsolaton a Cisco IOS rendszerben?",
    "options": [
      "ppp authentication pap",
      "ppp authentication chap",
      "ppp chap hostname <felhasználónév>",
      "ppp chap password <jelszó>",
      "ppp pap sent-username <felhasználónév> password <jelszó>"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "Cisco IOS interfészen a CHAP hitelesítés engedélyezése a ppp authentication chap paranccsal történik. A hostname és password parancsok csak a hitelesítő adatokat adják meg."
  },
  {
    "id": "ru-2024-114",
    "years": [
      2024
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Mi a VPN (Virtuális Magánhálózat) célja, és milyen előnyökkel jár?",
    "options": [
      "A VPN célja a vírusok és malwareek terjedésének megakadályozása.",
      "A VPN a hálózatok közötti biztonságos adatátvitelt teszi lehetővé az interneten keresztül.",
      "A VPN a hálózati sebesség növelését szolgálja.",
      "A VPN célja a mobilalkalmazások fejlesztése."
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "A VPN (virtuális magánhálózat) titkosított alagutat képez nyilvános hálózaton (pl. interneten) keresztül, biztonságos kommunikációt biztosítva telephelyek vagy távoli felhasználók között."
  },
  {
    "id": "ru-2024-115",
    "years": [
      2024
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Mi a különbség a Site-to-Site VPN és a Remote-Access VPN között?",
    "options": [
      "A Site-to-Site VPN csak mobil eszközökön működik, míg a Remote-Access VPN asztali gépeken.",
      "A Site-to-Site VPN vállalati hálózatok közötti kapcsolatot hoz létre, míg a Remote-Access VPN távoli felhasználók bejelentkezését teszi lehetővé.",
      "A Site-to-Site VPN nem használ titkosítást, a Remote-Access VPN pedig igen.",
      "A Site-to-Site VPN csak VoIP hálózatokhoz használható, a Remote-Access VPN pedig webes böngészéshez."
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "A Site-to-Site VPN két hálózat (telephely) átjáróit köti össze állandóan, míg a Remote-Access VPN egyéni, távoli felhasználók biztonságos csatlakozását teszi lehetővé."
  },
  {
    "id": "ru-2024-116",
    "years": [
      2024
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Mi az IPSec célja a VPN-kapcsolatokban?",
    "options": [
      "Az IPSec az Internet Primary Security Control-t jelenti, és a hálózati sebességet növeli.",
      "Az IPSec a biztonságos adatátvitelt szolgálja a VPN-kapcsolatokban.",
      "Az IPSec a DNS-szerverek működését javítja a hálózatokban.",
      "Az IPSec az Internet Privacy and Security Consortium nevű szervezetet takarja, aki felügyeli a VPN kapcsolatokat."
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "Az IPsec (Internet Protocol Security) protokollkészlet hálózati rétegben biztosít titkosítást, adatintegritást és hitelesítést a VPN-kapcsolatok biztonságos adatátviteléhez."
  },
  {
    "id": "ru-2024-117",
    "years": [
      2024
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Milyen célból használja a GRE alagutat egy Cisco forgalomirányító?",
    "options": [
      "Hálózati forgalom elemzéséhez.",
      "Virtuális, biztonságos kapcsolat létrehozásához más hálózatok között.",
      "Adatbázisok tárolásához.",
      "Videokonferenciákhoz."
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "A GRE virtuális pont-pont alagutat épít két hálózat között más protokollok becsomagolásával; önmagában nem titkosít, ezért biztonságos átvitelhez rendszerint IPsec-kel kombinálják."
  },
  {
    "id": "ru-2024-118",
    "years": [
      2024
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Milyen típusú adatokat lehet továbbítani egy GRE alagúton?",
    "options": [
      "IPv4 és IPv6 adatokat.",
      "Csak IPv4 adatokat.",
      "Csak IPv6 adatokat.",
      "Csak szöveges adatokat."
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "A GRE (Generic Routing Encapsulation) számos harmadik rétegbeli protokollt képes becsomagolni, köztük az IPv4 és az IPv6 forgalmat (valamint multicast frissítéseket) is."
  },
  {
    "id": "ru-2024-119",
    "years": [
      2024
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Milyen típusú információkat lehet elküldeni a Syslog-protokoll segítségével?",
    "options": [
      "Naplóbejegyzéseket és hibajelentéseket.",
      "Videófolyamokat.",
      "Adatbázisokat.",
      "Tömörített fájlokat."
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "A Syslog protokoll hálózati eszközök és rendszerek naplóbejegyzéseinek, állapot- és hibajelentéseinek központi naplószerverre történő továbbítására szolgál (alapesetben UDP 514)."
  },
  {
    "id": "ru-2024-120",
    "years": [
      2024
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Mi az NTP célja?",
    "options": [
      "Hálózati elemek titkosítása.",
      "Adatforgalom ellenőrzése.",
      "Az idő szinkronizációja a hálózati eszközök között.",
      "Hálózati sebesség növelése."
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "Az NTP (Network Time Protocol) szinkronizálja a hálózati eszközök rendszeróráját, ami elengedhetetlen a naplók összefésüléséhez, a tanúsítványokhoz és a hibakereséshez."
  },
  {
    "id": "ru-2024-121",
    "years": [
      2024
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Mi a konvergált hálózat?",
    "options": [
      "Egyfajta hibaelhárítási módszer a hálózati problémákra.",
      "Olyan hálózat, amely csak egyféle forgalmat továbbít.",
      "Olyan hálózat, amelyen többféle szolgáltatás és adattípus is fut, és központi vezérléssel működik.",
      "Egyféle hálózati protokoll."
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "A konvergált hálózat egyetlen közös IP-infrastruktúrán továbbítja az adat-, hang- és videóforgalmat egységes felügyelet és forgalompriorizálás (QoS) mellett."
  },
  {
    "id": "ru-2024-122",
    "years": [
      2024
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Milyen szempontokat kell első sorban figyelembe venni a megfelelő kapcsoló kiválasztásakor egy hálózattervezés során?",
    "options": [
      "Színét és alakját.",
      "Áramfogyasztását.",
      "A hálózat követelményeit, a kapacitást és a moduláris vagy fix kivitelt.",
      "Az elérhető legmagasabb sebességét."
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "Kapcsoló választásakor elsősorban a hálózat igényei, a portkapacitás, a bővíthetőség (moduláris vagy fix kivitel) és a funkcionalitás számítanak, nem a külső megjelenés vagy a puszta csúcssebesség."
  },
  {
    "id": "ru-2024-123",
    "years": [
      2024
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Mi a viszonyítási alap a hibaelhárításban?",
    "options": [
      "A hálózati hibák hibáinak azonosítása.",
      "Egy hibamentes állapot, amellyel összehasonlítható a jelenlegi állapot, hogy megtaláljuk a hibát.",
      "Az OSI-modell magyarázata.",
      "A hálózati dokumentáció tárolási helye."
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "A viszonyítási alap (baseline) a hálózat normál, hibamentes működésének dokumentált mérési eredménye, amelyhez a jelenlegi állapotot hasonlítva gyorsan kiszűrhetők az eltérések."
  },
  {
    "id": "ru-2024-124",
    "years": [
      2024
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Melyik a hálózatautomatizáció eszköze, amely a rendszerállapotot deklaratív módon írja le és automatizálja a konfigurációt?",
    "options": [
      "Ping.",
      "Telnet.",
      "DNS.",
      "Ansible."
    ],
    "correct": [
      3
    ],
    "multi": false,
    "explanation": "Az Ansible ügynökmentes automatizálási eszköz, amely YAML alapú leírásokban deklaratív módon rögzíti a kívánt rendszer- és hálózati konfigurációs állapotot."
  },
  {
    "id": "ru-2024-125",
    "years": [
      2024
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Milyen típusú hálózati eszközök léteznek a szoftveralapú hálózati megoldásokban?",
    "options": [
      "Csak kapcsolók.",
      "Csak szerverek.",
      "Mindenféle hálózati eszköz, például tűzfalak, forgalomirányítók, DNS-szerverek, DHCP-szerverek stb.",
      "Csak tűzfalak."
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "A szoftveralapú hálózatokban (SDN/NFV) gyakorlatilag minden hálózati funkció megvalósítható szoftveresen vagy virtualizálva, így kapcsolók, routerek, tűzfalak, DNS- és DHCP-szerverek is."
  },
  {
    "id": "ru-2024-126",
    "years": [
      2024
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Ha egy EIGRP-hálózaton vonalhiba történik, hogyan határozza meg a DUAL a célhoz vezető helyettesítő útvonalat?",
    "options": [
      "A DUAL megvizsgálja a szomszédsági táblát és kikeresi a legközelebbi szomszédot.",
      "A DUAL megvizsgálja az irányítótáblát és keres egy tartalék útvonalat.",
      "A DUAL megvizsgálja a topológia táblát és keres benne egy tartalék útvonalat.",
      "A DUAL azonnal kéréssel fordul a szomszéd forgalomirányítókhoz, hogy létrehozzon egy új irányítótáblát."
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "Vonalhiba esetén az EIGRP DUAL algoritmusa először a topológiai táblát ellenőrzi hurokmentes tartalék útvonal (Feasible Successor) után kutatva, mielőtt lekérdezést indítana a szomszédoknak."
  },
  {
    "id": "ru-2024-127",
    "years": [
      2024
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Melyik cím összegzi legjobban a következő IPv6-címeket? 2001:DB8:ACAD::/48, 2001:DB8:9001::/48, 2001:DB8:8752::/49",
    "options": [
      "2001:DB8:8000::/34",
      "2001:DB8:8000::/36",
      "2001:DB8:8000::/47",
      "2001:DB8:8000::/48"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "Az első 32 bit (2001:DB8) azonos. A 3. blokk eleje binárisan: ACAD=1010, 9001=1001, 8752=1000, tehát csak az első 2 bit (10) egyezik; így a legszűkebb összegzés a 2001:DB8:8000::/34."
  },
  {
    "id": "ru-2024-128",
    "years": [
      2024
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Melyik cím összegzi legjobban a következő IPv4-címeket? 192.168.1.0/24, 192.168.2.0/24, 192.168.3.0/24",
    "options": [
      "192.168.0.0/16",
      "192.168.0.0/22",
      "192.168.0.0/24",
      "192.168.0.0/25"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "A harmadik oktett binárisan: 1=00000001, 2=00000010, 3=00000011. Az első 6 bit azonos (000000), így 16+6=22 bites prefix adja a legszűkebb összegzést: 192.168.0.0/22 (.0.0 és .3.255 között)."
  },
  {
    "id": "ru-2024-129",
    "years": [
      2024
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Mi a Spanning Tree Protocol (STP) célja a hálózatokban?",
    "options": [
      "Csökkenti a hálózati sávszélességet.",
      "Megakadályozza a hálózati hurkokat.",
      "Növeli a hálózati forgalmat.",
      "Biztosítja a dinamikus útvonalválasztást."
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "Az STP (Spanning Tree Protocol) redundáns kapcsolói hálózatokban logikailag blokkolja a hurokképző linkeket, megakadályozva a szórási viharokat és a MAC-tábla instabilitását."
  },
  {
    "id": "ru-2024-130",
    "years": [
      2024
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Mi az a \"PortFast\" vagy \"Edge Port\" a Spanning Tree Protocolban, és mi a célja az ilyen portoknak?",
    "options": [
      "PortFast egy olyan funkció, amely megszünteti a hurkokat a hálózatban.",
      "PortFast egy olyan port, amely gyorsabban veszi fel a kapcsolatot a hálózati eszközökkel.",
      "PortFast egy olyan port, amely csak a hálózati szegmensen belüli forgalmat engedi át.",
      "PortFast egy olyan port, amely a hálózat prioritásának beállítását szolgálja."
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "A PortFast (Edge Port) végberendezésekre csatlakozó portokon átugorja az STP figyelési és tanulási fázisait, így az interfész azonnal továbbítási állapotba kerül és gyorsabban kapcsolódik."
  },
  {
    "id": "ru-2024-131",
    "years": [
      2024
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Melyek a legelterjedtebb FHRP-protokollok?",
    "options": [
      "OSPF és RIP",
      "HSRP, VRRP és GLBP",
      "BGP és EIGRP",
      "MPLS és GRE"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "A HSRP, VRRP és GLBP az első ugrás redundanciáját biztosító (FHRP) protokollok, amelyek virtuális alapértelmezett átjáróval adnak hibatűrést. A többi felsorolt elem irányító vagy alagútprotokoll."
  },
  {
    "id": "ru-2024-132",
    "years": [
      2024
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Melyik típusú címeket használunk OSPFv3 esetén?",
    "options": [
      "IPv4 címek",
      "MAC címek",
      "IPv6 címek",
      "Hostnevek"
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "Az OSPFv3 az OSPF IPv6-hoz fejlesztett változata: IPv6 link-local címekkel alakít ki szomszédságot és terjeszt IPv6 útvonalakat (a router ID ettől még 32 bites marad)."
  },
  {
    "id": "ru-2024-133",
    "years": [
      2024
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Milyen típusú autentikációt támogat az OSPFv3 a Cisco IOS rendszerben?",
    "options": [
      "MD5 autentikáció",
      "RADIUS autentikáció",
      "TACACS+ autentikáció",
      "Kerberos autentikáció"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "A felsoroltak közül a RADIUS, TACACS+ és Kerberos központi AAA rendszerek, míg az MD5 kriptográfiai hash-alapú hitelesítés (megjegyzés: modern OSPFv3-ban a gyakorlatban IPsec/HMAC-SHA használatos)."
  },
  {
    "id": "ru-2024-134",
    "years": [
      2024
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Mi történik, ha egy interfész hibás vagy inaktív a link aggregációban?",
    "options": [
      "Az összes többi interfész automatikusan inaktív lesz.",
      "A többi interfész továbbra is működik normálisan.",
      "Az egész port csatorna (port channel) inaktív lesz.",
      "Az interfész hibája nem befolyásolja a működést, minden ugyan úgy működik tovább."
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "Link aggregációban (EtherChannel/LAG) egy taginterfész kiesése nem bontja le a csatornát: a forgalom automatikusan átterhelődik a megmaradt aktív interfészekre."
  },
  {
    "id": "ru-2024-135",
    "years": [
      2024
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Milyen típusú interfészeket lehet kombinálni egy port csatornában?",
    "options": [
      "Csak azonos sebességűeket és duplex beállításúakat",
      "Bármilyen típusú interfészt",
      "Csak Serial interfészeket",
      "Csak FastEthernet interfészeket"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "Port csatornába (EtherChannel) csak azonos paraméterekkel, így megegyező sebességgel és duplex beállítással (valamint azonos VLAN/trunk móddal) rendelkező interfészek vonhatók össze."
  },
  {
    "id": "ru-2024-136",
    "years": [
      2024
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Mi a célja a DHCP-relay ügynöknek a hálózaton?",
    "options": [
      "IP-címeket kiosztani a klienseknek",
      "DHCP-kéréseket továbbítani a kliensek és a szerverek között",
      "Titkosítani a DHCP-kereteket",
      "A hálózati forgalmat szegmentálni"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "A DHCP-relay ügynök (ip helper-address) továbbítja a kliensek szórásos DHCP-kéréseit a routereken keresztül egy másik alhálózatban lévő DHCP-szerverhez, majd visszaküldi a választ."
  },
  {
    "id": "ru-2024-137",
    "years": [
      2024
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Melyik porton kommunikálnak a DHCP-szerverek és kliensek DHCP-üzeneteikkel?",
    "options": [
      "Port 80",
      "Port 53",
      "Port 67 és 68",
      "Port 22"
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "A DHCP üzenetváltás UDP 67-es (szerver) és UDP 68-as (kliens) porton zajlik. A 80 a HTTP, az 53 a DNS, a 22 pedig az SSH alapértelmezett portja."
  },
  {
    "id": "ru-2024-138",
    "years": [
      2024
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Mi a DHCPv6 prefix delegation célja?",
    "options": [
      "Az IPv6 címek lekérdezése",
      "Az alhálózati beállítások terjesztése az alhálózati routereknek",
      "Az IPv6-támogatás inaktív beállítása",
      "Az IPv6-címek hálózati topológiája"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "A DHCPv6 Prefix Delegation (PD) lehetővé teszi, hogy egy központi vagy szolgáltatói router automatikusan IPv6 prefixeket osszon ki az alárendelt routereknek saját alhálózataikhoz."
  },
  {
    "id": "ru-2024-139",
    "years": [
      2024
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Az IPv6 melyik változata használja alapértelmezés szerint a DHCPv6-t a hálózati beállításokhoz?",
    "options": [
      "IPv6-LL (Link-Local)",
      "IPv6-ULA (Unique Local Address)",
      "IPv6-GUA (Global Unicast Address)",
      "IPv6-SLAAC (Stateless Address Autoconfiguration)"
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "A megadott típusok közül a globális egyedi címek (GUA) kioszthatók és konfigurálhatók DHCPv6 segítségével (míg a link-local automatikusan képződik, a SLAAC pedig állapotmentes)."
  },
  {
    "id": "ru-2024-140",
    "years": [
      2024
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Melyik OSPF terület fogadja be az összes többi terület útvonalait?",
    "options": [
      "Backbone terület",
      "Transit terület",
      "Stub terület",
      "Elosztott terület"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "Többterületes OSPF hálózatban minden további terület a gerinchálózati (Backbone, Area 0) területhez csatlakozik, amely fogadja és közvetíti a területek közötti útvonalakat."
  },
  {
    "id": "ru-2024-141",
    "years": [
      2024
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Melyik SNMP közösségnevet használják az eszközök a kommunikációhoz?",
    "options": [
      "Privilege",
      "Community",
      "Encryption",
      "Authentication"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "Az SNMPv1 és v2c verziókban a felügyeleti állomás és az ügynök egy közös karakterlánccal, a Community (közösségi) névvel azonosítja a hozzáférést (csak olvasható vagy írható jogosultsággal)."
  },
  {
    "id": "ru-2023-1",
    "years": [
      2023,
      2017
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Mi lehet az elektromágneses interferencia (EMI) jelentős forrása?",
    "options": [
      "Infravörös egerek.",
      "RAM modulok.",
      "LCD monitorok.",
      "Nagyfeszültségű vezetékek."
    ],
    "correct": [
      3
    ],
    "multi": false,
    "explanation": "A nagyfeszültségű vezetékek erős elektromágneses teret keltenek, amely jelentős EMI-zavart okozhat a közeli rézkábelekben. Az LCD monitor, a RAM és az infravörös egér nem jelentős EMI-forrás."
  },
  {
    "id": "ru-2023-2",
    "years": [
      2023,
      2017
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Hogyan jelzi bekapcsoláskor a POST a hibát?",
    "options": [
      "A számítógép elején a LED villog.",
      "Rövid sípjelekkel.",
      "A BIOS hibaüzenettel.",
      "Kikapcsolja a számítógépet."
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "Bekapcsoláskor a POST még a videovezérlő teljes inicializálása előtt lefut, ezért súlyos hardverhiba (pl. RAM, videokártya) esetén szabványosított rövid/hosszú sípjelekkel jelez."
  },
  {
    "id": "ru-2023-3",
    "years": [
      2023,
      2017
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "A BIOS a háttértár mely területét használja a betölthető operációs rendszerekkel kapcsolatos utasításokért?",
    "options": [
      "Logikai meghajtó.",
      "Aktív partíció.",
      "Windows partíció.",
      "Kiterjesztett partíció."
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "Hagyományos BIOS-alapú indításnál a rendszer a merevlemez MBR-jéből kiolvassa, melyik partíció van aktívnak jelölve, és annak rendszerbetöltő kódjával indítja az operációs rendszert."
  },
  {
    "id": "ru-2023-4",
    "years": [
      2023
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Melyik a virtualizáció lehetséges felhasználási területe?",
    "options": [
      "Lehetőség a számítógép hardver összetevőinek tesztelésére.",
      "A számítógép hardver fejlesztésének előzetes tesztelése.",
      "Az internet böngészése úgy, hogy rosszindulatú szoftverek ne okozhassanak kárt a fő rendszerünkben.",
      "Lehetőség a BIOS frissítésének tesztelésére."
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "A virtualizáció elszigetelt virtuális gépet (sandbox környezetet) biztosít, így gyanús weboldalak böngészésekor a kártevők nem jutnak ki közvetlenül a gazda operációs rendszerbe."
  },
  {
    "id": "ru-2023-5",
    "years": [
      2023,
      2020,
      2019
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Melyik szoftver védi a számítógépet az oda-vissza irányú jogosulatlan forgalomtól?",
    "options": [
      "Biztonsági központ.",
      "Vírusirtó program.",
      "Rosszindulatú szoftver eltávolító.",
      "Tűzfal."
    ],
    "correct": [
      3
    ],
    "multi": false,
    "explanation": "A tűzfal (firewall) szabályrendszer alapján szűri a bejövő és kimenő hálózati forgalmat, védve a gépet a jogosulatlan kapcsolatoktól. A vírusirtó a kártevő fájlokat vizsgálja."
  },
  {
    "id": "ru-2023-6",
    "years": [
      2023,
      2017
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Melyik Windows eszköz teszi lehetővé a lemezpartícó átméretezését?",
    "options": [
      "Formázás",
      "Lemezkezelő",
      "ChkDsk",
      "Töredezettségmentesítő"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "Windowsban a Lemezkezelő (Disk Management) szolgál partíciók zsugorítására, bővítésére és létrehozására. A formázás adatot töröl, a ChkDsk hibát keres, a töredezettségmentesítő fájlokat rendez."
  },
  {
    "id": "ru-2023-7",
    "years": [
      2023
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Mi okozhatta azt, hogy a lézer nyomtató „csíkosan” nyomtatott a papírra?",
    "options": [
      "A nyomtatószoftver gazdaságos üzemmódra van állítva.",
      "A nyomtató szalagja elkopott.",
      "A tonerben kevés a festék.",
      "A nyomtatót fotópapír helyett más típusú papírral töltötték fel."
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "Lézernyomtatónál a csíkos vagy halvány nyomat leggyakoribb oka a kifogyóban lévő vagy egyenetlenül eloszló festékpor (toner). A festékszalag mátrixnyomtatóra jellemző."
  },
  {
    "id": "ru-2023-8",
    "years": [
      2023,
      2020,
      2019
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Az alábbiak közül melyik egy nyílt forráskódú operációs rendszer mobil eszközökre?",
    "options": [
      "Windows Mobile",
      "BlackBerry OS",
      "iOS",
      "Android"
    ],
    "correct": [
      3
    ],
    "multi": false,
    "explanation": "Az Android nyílt forráskódú Linux-magra és AOSP alapokra épül. A Windows Mobile, a BlackBerry OS és az iOS zárt forráskódú, tulajdonosi mobil operációs rendszer."
  },
  {
    "id": "ru-2023-9",
    "years": [
      2023
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Melyik meghajtó technológia nyújtja a legnagyobb megbízhatóságot és legjobb adatvédelmet?",
    "options": [
      "SCSI",
      "CD",
      "Blu-ray",
      "RAID",
      "Sata"
    ],
    "correct": [
      3
    ],
    "multi": false,
    "explanation": "A RAID tömbök több meghajtót kombinálnak redundanciával (tükrözés, paritás), így nagy megbízhatóságot és adatbiztonságot adnak. A SCSI és SATA csak csatolófelület, a CD/Blu-ray optikai lemez."
  },
  {
    "id": "ru-2023-10",
    "years": [
      2023
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Ugyanolyan képarányt tekintve hányszor több képpontot jelenít meg egy 4K UHD monitor a Full HD felbontású monitorhoz képest?",
    "options": [
      "kétszer",
      "háromszor",
      "négyszer",
      "nyolcszor"
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "A 4K UHD (3840x2160) vízszintesen és függőlegesen is kétszer annyi képpontot tartalmaz, mint a Full HD (1920x1080), így összesen négyszer több (8,29 millió vs. 2,07 millió) pixelt jelenít meg."
  },
  {
    "id": "ru-2023-11",
    "years": [
      2023
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Melyik állítás helyes?",
    "options": [
      "Az operációs rendszer nem program.",
      "Az operációs rendszer kezeli a csatlakoztatott perifériákat.",
      "Az operációs rendszer a gép bekapcsolásakor automatikusan a RAM-ba töltődik, mégpedig mindig valamelyik merevlemezről.",
      "Operációs rendszer nélkül nem minden program futtatható, csak a kisebb erőforrásokat igénylő alkalmazások."
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "Az operációs rendszer programként kezeli a hardvereket és illesztőprogramokon át a perifériákat. Nem csak HDD-ről indulhat (hanem SSD-ről, USB-ről, hálózatról is)."
  },
  {
    "id": "ru-2023-12",
    "years": [
      2023,
      2022
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Melyik videó fájlformátum az alábbiak közül?",
    "options": [
      "JPEG",
      "WMF",
      "CDR",
      "AVI"
    ],
    "correct": [
      3
    ],
    "multi": false,
    "explanation": "Az AVI (Audio Video Interleave) multimédiás videófájlformátum (konténer). A JPEG raszterképes, a WMF és a CDR pedig vektorgrafikus formátum."
  },
  {
    "id": "ru-2023-13",
    "years": [
      2023,
      2022
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Mit jelent a szoftver frissítése?",
    "options": [
      "A frissítés, vagy más néven upgrade, csak a hardver elemekre értelmezhető.",
      "A hibás program ingyenes becserélése.",
      "Egy program magyarítása (upgrade).",
      "Egy program lecserélése, illetve kibővítése új verziójával."
    ],
    "correct": [
      3
    ],
    "multi": false,
    "explanation": "Szoftverfrissítésnek (update/upgrade) egy meglévő program újabb verzióra való lecserélését vagy kibővítését nevezzük (hibajavítás, biztonsági foltok, új funkciók céljából)."
  },
  {
    "id": "ru-2023-14",
    "years": [
      2023
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Egy videokártyának 640x200 képpont felbontásában 2 szín használható (fekete és fehér). Mekkora memóriára van szüksége, ennek megjelenítéséhez?",
    "options": [
      "16000 Byte",
      "32000 B",
      "0,2 MB",
      "128000 Bájt"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "2 szín ábrázolásához pixelenként 1 bit kell. Összesen 640 * 200 * 1 = 128 000 bit, amit 8-cal osztva pontosan 16 000 bájt memóriaszükségletet kapunk."
  },
  {
    "id": "ru-2023-15",
    "years": [
      2023,
      2020
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Minek a segítségével lehet biztosítani hálózat kimaradás esetén a számítógépen végzett munka mentését és a gép megfelelő leállítását?",
    "options": [
      "ESD",
      "UPS",
      "RFI",
      "SPU"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "Az UPS (Uninterruptible Power Supply, szünetmentes tápegység) áramszünet esetén akkumulátorról biztosít időt a munka elmentésére és a gép szabályos leállítására."
  },
  {
    "id": "ru-2023-16",
    "years": [
      2023,
      2022
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Egy hálózati kártya MAC címe hexadecimálisan: 02-40-F4-43-04-F3. Melyik a bináris megfelelője?",
    "options": [
      "0100000011110100010000110000010011110011",
      "00100000011110100010000110000010011110011",
      "000100000011110100001000000010100000010011110011",
      "000000100100000011110100010000110000010011110011"
    ],
    "correct": [
      3
    ],
    "multi": false,
    "explanation": "Hexa-bináris váltás bájtcsoportonként: 02=00000010, 40=01000000, F4=11110100, 43=01000011, 04=00000100, F3=11110011. Összefűzve a 48 bites alak: 000000100100000011110100010000110000010011110011."
  },
  {
    "id": "ru-2023-17",
    "years": [
      2023
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Melyik elemre igaz a következő állítás? UV fénnyel törölhető, újraírható, módosítani nem lehet, csak a teljes tartalom törölhető?",
    "options": [
      "PROM",
      "CMOS-ROM",
      "EPROM",
      "EEPROM",
      "ROM"
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "Az EPROM (Erasable PROM) tartalma ablakon át UV fénnyel teljes egészében törölhető, majd újraírható. Az EEPROM elektromosan törölhető, a PROM egyszer írható, a ROM gyárilag égetett."
  },
  {
    "id": "ru-2023-18",
    "years": [
      2023
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Melyik pixelgrafikus fájlformátum az alábbiak közül?",
    "options": [
      "WMF",
      "CDR",
      "BMP",
      "SWF"
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "A BMP (Bitmap) képpontokat tároló pixelgrafikus (raszteres) képformátum. A WMF, a CDR és az SWF vektorgrafikus leírást alkalmaz."
  },
  {
    "id": "ru-2023-19",
    "years": [
      2023
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Mit jelent az EULA?",
    "options": [
      "elolvasása után lesz jogunk használni egy programot",
      "végfelhasználói licencszerződés",
      "szabad szoftverek használatát szabályozó szerződés",
      "csak az EULA jogköre alá tartozó szoftverek létezhetnek"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "Az EULA (End-User License Agreement) a végfelhasználói licencszerződés, amely rögzíti, hogy milyen feltételek mellett használható egy adott szoftver."
  },
  {
    "id": "ru-2023-20",
    "years": [
      2023
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Melyik állítások igazak a Bluetooth technológiára?",
    "options": [
      "802.11b szabványt használ.",
      "2,5 Ghz-es frekvenciasávban működik.",
      "2,4 Ghz-es frekvenciasávban működik.",
      "Csak hang átvitelére használják.",
      "Alacsony energiafogyasztása miatt különösen alkalmas hordozható eszközök számára."
    ],
    "correct": [
      2,
      4
    ],
    "multi": true,
    "explanation": "A Bluetooth a 2,4 GHz-es ISM sávban működik, és alacsony energiafogyasztása ideálissá teszi hordozható eszközökhöz. Nem 802.11b (az Wi-Fi), és adatátvitelre is használják."
  },
  {
    "id": "ru-2023-21",
    "years": [
      2023
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Melyik parancs segítségével törölhető Linuxos rendszeren egy könyvtárból az összes, csak „archiv” karakterekkel kezdődő állomány?",
    "options": [
      "rm a*",
      "del archiv*",
      "rm archiv",
      "rm archiv*"
    ],
    "correct": [
      3
    ],
    "multi": false,
    "explanation": "Linuxon az rm töröl fájlt, a * helyettesítő karakter pedig bármilyen folytatást jelent, így az rm archiv* minden archiv kezdetű állományt töröl. A del Windows parancs."
  },
  {
    "id": "ru-2023-22",
    "years": [
      2023
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Két Windows operációs rendszert futtató számítógépet összekötünk egy megfelelő UTP kábellel. Milyen beállításra van még szükség, hogy a két gép lássa egymást?",
    "options": [
      "Megfelelő IP cím.",
      "Azonos verziójú Windows.",
      "Megegyező számítógép név.",
      "Átjáró IP címe.",
      "DNS szerver IP címe."
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "Két közvetlenül összekötött gépnek egymás eléréséhez azonos alhálózatba tartozó, egyedi IP-címre van szüksége. Átjáró és DNS csak külső hálózathoz vagy névfeloldáshoz kell."
  },
  {
    "id": "ru-2023-23",
    "years": [
      2023,
      2017
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Mi az, amire a TCP képes, az UDP pedig nem?",
    "options": [
      "Alkalmazások megkülönböztetése portszámok használatával",
      "Vezeték nélküli és vezetékes hálózat összekapcsolása",
      "Videofolyam késleltetésmentes átvitele",
      "Elveszett csomagok újraküldése"
    ],
    "correct": [
      3
    ],
    "multi": false,
    "explanation": "A TCP sorszámozással és nyugtázással megbízható átvitelt ad, így képes az elveszett csomagok újraküldésére. Az UDP erre nem képes; portszámokat viszont mindkettő használ."
  },
  {
    "id": "ru-2023-24",
    "years": [
      2023,
      2020,
      2017
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Melyik szállítási rétegbeli protokoll?",
    "options": [
      "UDP",
      "DNS",
      "CDP",
      "ICMP"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "Az UDP az OSI/TCP-IP szállítási (4.) rétegbeli protokollja. A DNS alkalmazási (7.), a CDP adatkapcsolati (2.), az ICMP pedig hálózati (3.) rétegben működik."
  },
  {
    "id": "ru-2023-25",
    "years": [
      2023,
      2017
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Melyik alhálózati maszkkal egyezik meg a /19 alakú maszk?",
    "options": [
      "255.255.192.0",
      "255.255.128.0",
      "255.255.224.0",
      "255.255.240.0"
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "A /19 maszk 19 darab egyes bitből áll: 8 + 8 + 3. A harmadik oktett legfelső 3 bitjének értéke 128 + 64 + 32 = 224, így a maszk 255.255.224.0."
  },
  {
    "id": "ru-2023-26",
    "years": [
      2023
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Melyik IP-cím-maszk páros adható ki interfész beállításnak?",
    "options": [
      "192.168.10.0 /24",
      "172.25.215.255 /24",
      "221.265.42.13 /24",
      "152.25.143.165 /24"
    ],
    "correct": [
      3
    ],
    "multi": false,
    "explanation": "A 152.25.143.165/24 érvényes állomáscím. A .0 hálózati cím, a .255 szórási cím, a 221.265.42.13 pedig érvénytelen oktettet (265 > 255) tartalmaz."
  },
  {
    "id": "ru-2023-27",
    "years": [
      2023
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Egy rendszergazda egy munkaállomás beállításakor elírta az alapértelmezett átjáró IP-címét. Mi igaz ebben az esetben?",
    "options": [
      "Az állomás semelyik másik gépet nem éri el.",
      "Az állomás bizonyos gépeket elér a hálózatán.",
      "Ilyen eset nem lehetséges.",
      "Az állomás az alhálózati maszkból kiszámítja."
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "Hibás átjáró esetén csak más alhálózatok válnak elérhetetlenné; a saját helyi alhálózat gépei továbbra is elérhetők maradnak közvetlen 2. rétegbeli kommunikációval (ARP)."
  },
  {
    "id": "ru-2023-28",
    "years": [
      2023,
      2019
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Mely tulajdonság közös a TCP és UDP protokollokban?",
    "options": [
      "Portok használata.",
      "Nyugtázás.",
      "Az alapértelmezett ablakméret.",
      "CHAP titkosítás."
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "Mind a TCP, mind az UDP portszámokkal különbözteti meg az egyes alkalmazásokat és kapcsolatokat. Nyugtázást és ablakozást csak a TCP végez, a CHAP pedig PPP hitelesítés."
  },
  {
    "id": "ru-2023-29",
    "years": [
      2023,
      2019
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Melyik lehet érvényes szórási cím egy /26 maszkkal rendelkező hálózatban?",
    "options": [
      "192.168.42.31",
      "172.16.16.0",
      "192.168.0.128",
      "172.16.16.191"
    ],
    "correct": [
      3
    ],
    "multi": false,
    "explanation": "A /26 maszk blokkmérete 64, ezért a szórási cím utolsó oktettje 63, 127, 191 vagy 255 lehet. A 172.16.16.191 pontosan a 172.16.16.128/26 alhálózat broadcast címe."
  },
  {
    "id": "ru-2023-30",
    "years": [
      2023,
      2020
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Melyik protokoll-port páros helytelen?",
    "options": [
      "DNS - 69",
      "POP3 - 110",
      "FTP - 20",
      "SMTP - 25"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "A DNS az 53-as portot használja, míg a 69-es UDP port a TFTP szolgáltatásé. A POP3 (110), az FTP adatcsatorna (20) és az SMTP (25) párosítások helyesek."
  },
  {
    "id": "ru-2023-31",
    "years": [
      2023,
      2022,
      2017
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Mi a MAC-cím első 24 bitjének rövidített neve?",
    "options": [
      "NIC",
      "OUI",
      "LLC",
      "MAC"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "A 48 bites MAC-cím első 24 bitje az OUI (Organizationally Unique Identifier), amely egyedileg azonosítja a hálózati eszköz gyártóját."
  },
  {
    "id": "ru-2023-32",
    "years": [
      2023
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Ha az eszközeink nem támogatják az automatikus felismerést, mely esetben kell egyenes kötésű kábelt használnunk?",
    "options": [
      "Kapcsoló konzol bemenete és a PC soros portja között.",
      "Két kapcsoló között.",
      "Két PC között.",
      "Kapcsoló és forgalomirányító között."
    ],
    "correct": [
      3
    ],
    "multi": false,
    "explanation": "Automatikus felismerés (Auto-MDIX) nélkül eltérő típusú eszközök közé kell egyenes kötésű kábel, így kapcsoló és forgalomirányító közé. Két PC vagy két kapcsoló közé keresztkötésű, konzolhoz rollover kell."
  },
  {
    "id": "ru-2023-33",
    "years": [
      2023
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Hány host kaphat IP címet összesen a 10.200.54.0/24-es hálózatban?",
    "options": [
      "64",
      "128",
      "256",
      "254"
    ],
    "correct": [
      3
    ],
    "multi": false,
    "explanation": "A /24 prefix 8 állomásbitet hagy, azaz 2^8 = 256 címet. Ebből levonva a hálózati (.0) és a szórási (.255) címet, összesen 254 kiosztható hostcím marad."
  },
  {
    "id": "ru-2023-34",
    "years": [
      2023
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Az alábbiak közül a 168.100.100.20/27-es című állomás melyiknek nem küld közvetlen ARP kérést, ha kommunikálni szeretne vele?",
    "options": [
      "168.100.100.10",
      "168.100.100.40",
      "168.100.100.30",
      "168.100.100.24"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "A /27 blokkmérete 32, így a .20 cím a 168.100.100.0 és .31 közötti alhálózatban van. A .40 már másik alhálózatba (.32/27) esik, oda az átjáró MAC-címére küld ARP kérést."
  },
  {
    "id": "ru-2023-35",
    "years": [
      2023,
      2017
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Mit jelent a CSMA/CD rövidítés CD része? (2023, 2017)",
    "options": [
      "Ütközésérzékelés",
      "Vivőjel-érzékelés",
      "Ütközés elkerülés",
      "Token átadás"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "A CSMA/CD (Carrier Sense Multiple Access with Collision Detection) rövidítésben a CD az ütközésérzékelést jelenti. A vivőjel-érzékelés a CS, az ütközéselkerülés a CA (Wi-Fi esetén), a tokenátadás pedig a Token Ring módszere."
  },
  {
    "id": "ru-2023-36",
    "years": [
      2023,
      2017
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Mi alapján végzi döntéseit a forgalomirányító?",
    "options": [
      "Irányítótábla és cél MAC-címek",
      "Cél IP-címek és irányítótábla",
      "ARP-tábla és forrás MAC-címek",
      "Forrás IP-címek és célportok"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "A forgalomirányító a 3. rétegben működik, ezért a csomag továbbítását a cél IP-cím és az irányítótábla alapján dönti el. A MAC-címeket és az ARP-táblát csak a helyi szegmensen való kézbesítéshez használja."
  },
  {
    "id": "ru-2023-37",
    "years": [
      2023
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Milyen IPv6-cím a 2001:db8:a0b:12f0::1?",
    "options": [
      "Csoportcím",
      "Egyedi cím",
      "Szórásos cím",
      "Érvénytelen cím"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "A 2001:db8:a0b:12f0::1 egyedi (unicast), pontosabban globális egyedi tartományba tartozó (RFC 3849 dokumentációs előtagú) IPv6-cím. A csoportcímek ff00::/8 előtaggal kezdődnek, szórásos cím pedig nincs IPv6-ban."
  },
  {
    "id": "ru-2023-38",
    "years": [
      2023
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Melyik fogalom kapcsolódik WLAN-ok biztonságához? (2023)",
    "options": [
      "WAP",
      "VLAN",
      "WPA2",
      "VTP"
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "A WPA2 (Wi-Fi Protected Access 2) a vezeték nélküli helyi hálózatok titkosítási és hitelesítési szabványa. A VLAN és a VTP kapcsolói szegmentálási fogalmak, a WAP pedig vezeték nélküli hozzáférési pontra utal."
  },
  {
    "id": "ru-2023-39",
    "years": [
      2023
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Melyik protokoll segítségével juthatnak IP címhez és hálózati információkhoz a hálózati eszközök?",
    "options": [
      "SNMP",
      "IRC",
      "DHCP",
      "IMAP"
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "A DHCP automatikusan oszt ki IP-címet, alhálózati maszkot, alapértelmezett átjárót és DNS-címeket a hálózati eszközöknek. Az SNMP hálózatfelügyeleti, az IRC csevegő, az IMAP pedig levelezési protokoll."
  },
  {
    "id": "ru-2023-40",
    "years": [
      2023
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Melyik alkalmazás - protokoll - port hármas helyes?",
    "options": [
      "Böngésző - http - 69",
      "Levelezés - snmp - 25",
      "Névszolgáltatás - dns - 53",
      "Fájl átvitel - tftp - 21"
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "A DNS névszolgáltatás szabványos portszáma valóban az 53 (UDP/TCP). A HTTP a 80-as portot használja (a 69-es a TFTP), az SMTP levelezőprotokoll a 25-öst (az SNMP 161/162), az FTP pedig a 21-est."
  },
  {
    "id": "ru-2023-41",
    "years": [
      2023,
      2022
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Melyik az az üzenet, amelyet akkor küld egy állomás, ha ismert MAC-címhez keres IP-címet? (2023, 2022)",
    "options": [
      "ARP",
      "BOOTP",
      "DNS",
      "RARP"
    ],
    "correct": [
      3
    ],
    "multi": false,
    "explanation": "A RARP (Reverse ARP) segítségével kérdezhető le egy ismert MAC-címhez tartozó IP-cím. Az ARP pontosan fordítva (IP-ről MAC-re) old fel, a DNS névfeloldásra szolgál, a BOOTP pedig a DHCP elődje."
  },
  {
    "id": "ru-2023-42",
    "years": [
      2023
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Melyik érvényes IPv6 link-local cím?",
    "options": [
      "fe80::89eb:e0c8:1e42:95",
      "ff02:: 89eb:e0c8:1e42:95",
      "ffff::89eb:e0c8:1e42:95",
      "A fentiek közül egyik sem"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "Az IPv6 link-local címek az fe80::/10 előtaggal kezdődnek, ezért a fe80::89eb:e0c8:1e42:95 érvényes cím. Az ff02:: csoportcím (ráadásul szóközt is tartalmaz), az ffff:: pedig nem tartozik a link-local tartományba."
  },
  {
    "id": "ru-2023-43",
    "years": [
      2023
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Hogyan védekezhetünk konfigurálható kapcsolón a DHCP-kiéheztetéses támadások ellen? (2023)",
    "options": [
      "Megbízható portok beállítása dhcp snooping opcióval",
      "Titkosított jelszavak használata a DHCP-kiszolgálón",
      "A kapcsoló beépített DHCP-kiszolgálójának kikapcsolása",
      "SSH használatával telnet helyett"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "Konfigurálható kapcsolón a DHCP snooping megbízható és nem megbízható portokra osztja a felületeket, valamint forgalomkorlátozással szűri a DHCP-üzeneteket. A jelszavak, a beépített szerver tiltása vagy az SSH nem védenek a DHCP-támadások ellen."
  },
  {
    "id": "ru-2023-44",
    "years": [
      2023
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Mi az alapértelmezett útvonal a forgalomirányítón? (2023)",
    "options": [
      "Az ismeretlen célcímekre küldött csomagokat erre továbbítja",
      "Olyan útvonal, ami az irányítótáblában nem jelenik meg (mert alapértelmezett)",
      "Az egyetlen útvonal, amelyik adminisztratív távolsága 1",
      "A legkisebb költségű útvonal"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "Az alapértelmezett útvonal (0.0.0.0/0, illetve ::/0) szerepel az irányítótáblában, és erre továbbítja a router a pontosabb egyezéssel nem rendelkező célcímekre szánt csomagokat. Nem feltétlenül 1-es adminisztratív távolságú vagy legkisebb költségű."
  },
  {
    "id": "ru-2023-45",
    "years": [
      2023,
      2020
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Mit tárol el egy kapcsoló a MAC-címekhez? (2023, 2020)",
    "options": [
      "IP-címet",
      "A szomszéd kapcsoló MAC-címét",
      "Portot",
      "Alhálózati maszkot"
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "A kapcsoló a MAC-címtáblában (CAM-táblában) a tanult forrás MAC-címekhez a beérkezés szerinti fizikai portot tárolja el (VLAN-azonosítóval). IP-címmel és alhálózati maszkkal a 3. rétegbeli eszközök dolgoznak."
  },
  {
    "id": "ru-2023-46",
    "years": [
      2023
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Hogy hívjuk az IPv6-címek első részét?",
    "options": [
      "Interfész rész",
      "Alhálózat rész",
      "Globális előtag",
      "Szórási rész"
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "Az IPv6 egyedi globális címek első része (jellemzően az első 48 bit) a globális előtag, amelyet a szolgáltató oszt ki. Ezt követi az alhálózati azonosító, majd az interfész-azonosító; szórási rész IPv6-ban nincs."
  },
  {
    "id": "ru-2023-47",
    "years": [
      2023,
      2019
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Hogyan használjuk egy forgalomirányító soros kapcsolatain az órajelet?",
    "options": [
      "A kapcsolat mindkét végén ugyanazt az órajelet kell megadni",
      "A kapcsolat DCE végén kell csak órajelet megadni",
      "Az órajelet automatikusan egyeztetik a forgalomirányítók",
      "Az órajelet a beállított sávszélességből („bandwidth” parancs) számolják ki a forgalomirányítók"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "Soros vonali kapcsolatnál az órajelet (clock rate paranccsal) kizárólag a DCE oldalon kell beállítani, mert az szinkronizálja a DTE végpontot. A bandwidth parancs csak az irányító protokollok metrikaszámítását befolyásolja."
  },
  {
    "id": "ru-2023-48",
    "years": [
      2023
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Egy hálózati rendszergazda különböző méretű alhálózatokat hoz létre. A legkisebb alhálózat maszkja 255.255.255.248. Hány darab állomáscím lesz ebben az alhálózatban?",
    "options": [
      "4",
      "6",
      "8",
      "10"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "A 255.255.255.248 (/29) maszk esetén 32 - 29 = 3 állomásbit marad. Ez 2^3 = 8 összes címet ad, amelyekből a hálózati és a szórási cím levonása után 6 kiosztható állomáscím marad."
  },
  {
    "id": "ru-2023-49",
    "years": [
      2023,
      2020
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Melyik protokoll biztosítja a folyamatos multimédia adatok gyors továbbítását?",
    "options": [
      "RTP",
      "PoE",
      "SNMP",
      "TCP"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "Az RTP (Real-time Transport Protocol) az UDP felett biztosítja a valós idejű hang- és videófolyamok alacsony késleltetésű továbbítását. A TCP újraküldései akadozást okoznának, az SNMP felügyeleti, a PoE pedig tápellátási szabvány."
  },
  {
    "id": "ru-2023-50",
    "years": [
      2023
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Melyik az a címzési mód, amely létezik az IPv4-ben, de az IPv6-ban nem? (2023)",
    "options": [
      "Unicast",
      "Anycast",
      "Multicast",
      "Broadcast"
    ],
    "correct": [
      3
    ],
    "multi": false,
    "explanation": "A szórásos (broadcast) címzési mód az IPv6-ból kikerült, szerepét a csoportcímzés (multicast) vette át. Az unicast, multicast és anycast címzési módok az IPv4-ben és az IPv6-ban egyaránt léteznek."
  },
  {
    "id": "ru-2023-51",
    "years": [
      2023,
      2017
    ],
    "source": "exam",
    "topic": "Programozás és adatbázis-kezelés",
    "prompt": "Mit nevezünk egyedtípusnak?",
    "options": [
      "Azokat az egyedeket, melyek típussal vannak ellátva.",
      "Az ismeretekkel leírandó jelenségek absztrakt osztályait.",
      "Azt az eszközt, amivel leírjuk a bennünket érdeklő jelenségeket.",
      "Az adatmodell az adatok vizuális megjelenési formája."
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "Az egyedtípus a modellezett valóság hasonló tulajdonságú egyedeinek absztrakt osztályát írja le (például Dolgozó vagy Termék). A konkrét példány az egyed, a vizuális ábrázolás pedig az ER-diagram."
  },
  {
    "id": "ru-2023-52",
    "years": [
      2023
    ],
    "source": "exam",
    "topic": "Programozás és adatbázis-kezelés",
    "prompt": "Melyik állítás igaz a következő kettes, tízes és tizenhatos számrendszerbeli számokra? (2023)",
    "options": [
      "133 10 > 86 16",
      "10110100 2 < 180 10",
      "188 10 < BB 16",
      "11001100 2 = CC 16"
    ],
    "correct": [
      3
    ],
    "multi": false,
    "explanation": "A 11001100 kettes szám négybites csoportjai (1100 = 12 = C) pontosan a CC hexadecimális értéket adják (tízesben 204). A többi hamis: 86(16) = 134 > 133, 10110100(2) = 180 (egyenlő), BB(16) = 187 < 188."
  },
  {
    "id": "ru-2023-53",
    "years": [
      2023
    ],
    "source": "exam",
    "topic": "Programozás és adatbázis-kezelés",
    "prompt": "Mi lesz a decimális eredmény, ha bitenkénti AND műveletet végzünk 8 biten a következő két számon? 124 AND 31",
    "options": [
      "28",
      "30",
      "31",
      "60"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "A 124 binárisan 01111100, a 31 pedig 00011111. Bitenkénti ÉS művelettel csak ott marad 1-es, ahol mindkettőben az van: 00011100, ami tízes számrendszerben 16 + 8 + 4 = 28."
  },
  {
    "id": "ru-2023-54",
    "years": [
      2023
    ],
    "source": "exam",
    "topic": "Programozás és adatbázis-kezelés",
    "prompt": "Melyik állítás IGAZ a tanult adatbázis-kezelő alkalmazásban? (2023)",
    "options": [
      "A BETWEEN utasítással két logikai feltételt kapcsolhatunk össze.",
      "Az INSERT INTO a frissítő lekérdezés SQL utasítása.",
      "Az elsődleges kulcs bizonyos esetekben tartalmazhat azonos értékeket.",
      "Feltétel szerkesztésénél, tartományt a BETWEEN utasítással i s megadhatunk."
    ],
    "correct": [
      3
    ],
    "multi": false,
    "explanation": "SQL-ben a BETWEEN operátorral zárt értéktartományt adhatunk meg feltételként (például WHERE ar BETWEEN 100 AND 500). Logikai feltételek AND/OR-ral kapcsolhatók, frissítésre az UPDATE szolgál, az elsődleges kulcs pedig mindig egyedi."
  },
  {
    "id": "ru-2023-55",
    "years": [
      2023
    ],
    "source": "exam",
    "topic": "Programozás és adatbázis-kezelés",
    "prompt": "Melyik állítás NEM algoritmus tulajdonság?",
    "options": [
      "Az adatok és a rajtuk végzett műveletek egy zárt rendszert alkotnak.",
      "Véges sok lépésből áll.",
      "Ugyanarra a bemenetre mindig ugyanazt az eredményt adja.",
      "Programozási nyelvtől független."
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "Az, hogy az adatok és a rajtuk végzett műveletek zárt rendszert alkotnak, az objektumorientált egységbezárás vagy az adattípusok jellemzője, nem algoritmustulajdonság. A végesség, az egyértelmű végrehajtás és a nyelvfüggetlenség viszont alapkövetelmények."
  },
  {
    "id": "ru-2023-56",
    "years": [
      2023
    ],
    "source": "exam",
    "topic": "Programozás és adatbázis-kezelés",
    "prompt": "Adott egy növekedés szerint rendezett tömb, amelyben benne van a keresett elem. Mely állítás IGAZ?",
    "options": [
      "A tömb végéig kell keresni.",
      "Abbahagyhatjuk a keresést, ha találtunk az elemnél kisebb elemet.",
      "Abbahagyhatjuk a keresést, ha találtunk az elemnél nagyobb elemet.",
      "Ha az elemek objektumok, akkor azok osztályában kötelezően szerepelnie kell egy olyan metódusnak, amely eldönti, melyik objektum van előbb a rendezettségben."
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "Növekvő rendezettség miatt, ha elölről keresve egy nagyobb elemhez érünk, biztosan nem lehet már hátrébb a keresett érték, így a keresés megállítható. Kisebb elem esetén még tovább kell menni, és objektumoknál külső összehasonlító is használható."
  },
  {
    "id": "ru-2023-57",
    "years": [
      2023
    ],
    "source": "exam",
    "topic": "Programozás és adatbázis-kezelés",
    "prompt": "Határozza meg a keretezett rész eredményét!",
    "options": [
      "N=2 X=0 K=4",
      "N=3 X=1 K=4 X = 0 Y = 1",
      "N=4 X=10 K=1 Z = 3",
      "N=4 X=10 K=2 N = Y K = N + 2 Ciklus X = X * N + 1 N = N + 1 Ha N > 2 akkor K = K - 1 amíg N <= Z Ki: N, X, K"
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "Kezdetben X=0, Y=1, Z=3, N=1, K=3. A ciklus N <= 3 feltétellel háromszor fut le: (N=1) X=1, N=2; (N=2) X=3, N=3, K=2; (N=3) X=10, N=4, K=1. A ciklus végén a kiírt eredmény N=4, X=10, K=1."
  },
  {
    "id": "ru-2023-58",
    "years": [
      2023
    ],
    "source": "exam",
    "topic": "Programozás és adatbázis-kezelés",
    "prompt": "Mit valósít meg a keretezett rész algoritmusa? Ciklus I:=0-tól N-1-ig",
    "options": [
      "Minimum-kiválasztásos Ind:=I rendezés Ciklus J:=I+1-től N-ig Ha A[J]<A[Ind]",
      "Közvetlen kiválasztásos rendezés Akkor Ind:=J",
      "Buborékos rendezés Elágazás vége",
      "Beillesztéses rendezés Ciklus vége Csere (A[I], A[Ind]) Ciklus vége"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "A külső ciklus minden I pozícióra megkeresi az utána lévő szakasz legkisebb elemének indexét (Ind), majd a belső ciklus végén megcseréli A[I]-t és A[Ind]-et. Ez a minimum-kiválasztásos rendezés klasszikus algoritmusa."
  },
  {
    "id": "ru-2023-59",
    "years": [
      2023
    ],
    "source": "exam",
    "topic": "Programozás és adatbázis-kezelés",
    "prompt": "Az alábbiak közül melyik nem része egy HTML oldal szerkezetének?",
    "options": [
      "header",
      "body",
      "caption",
      "head"
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "A caption elem HTML táblázatok feliratát adja meg, nem az egész oldal vázát. A head és a body az alapvető HTML dokumentumszerkezet részei, a header pedig az oldal vagy egy szekció fejléceleme."
  },
  {
    "id": "ru-2023-60",
    "years": [
      2023
    ],
    "source": "exam",
    "topic": "Programozás és adatbázis-kezelés",
    "prompt": "Az alábbiak közül melyik nem része a HTML5 szemantikus szerkezetének? (2023)",
    "options": [
      "header",
      "main",
      "nav",
      "table",
      "section"
    ],
    "correct": [
      3
    ],
    "multi": false,
    "explanation": "A table elem táblázatos adatok megjelenítésére szolgál, nem a HTML5 oldalszerkezeti szemantikus eleme. A header, main, nav és section mind az oldal logikai felépítését leíró szemantikus címkék."
  },
  {
    "id": "ru-2023-61",
    "years": [
      2023
    ],
    "source": "exam",
    "topic": "Programozás és adatbázis-kezelés",
    "prompt": "Melyik CSS utasítás igazítja jobbra a picture azonosítójú képet?",
    "options": [
      ".picture {text-align: right}",
      "#picture {float: right}",
      "#picture {text-align: right}",
      ".picture {float: right}"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "CSS-ben az id attribútumot a # jellel választjuk ki (a pont osztályra vonatkozik), a kép jobbra rendezését pedig a float: right tulajdonság végzi. A text-align a szöveges vagy inline tartalom igazítását állítja a szülőelemen belül."
  },
  {
    "id": "ru-2023-62",
    "years": [
      2023
    ],
    "source": "exam",
    "topic": "Programozás és adatbázis-kezelés",
    "prompt": "Alapértelmezés szerint hány oszlopból áll a Bootstrap grid system-e?",
    "options": [
      "1",
      "2",
      "6",
      "12"
    ],
    "correct": [
      3
    ],
    "multi": false,
    "explanation": "A Bootstrap rácsozata (grid system) alapértelmezésben 12 oszlopra osztható, mert a 12 maradék nélkül osztható 1, 2, 3, 4 és 6 egyenlő részre is, rugalmas elrendezést adva."
  },
  {
    "id": "ru-2023-63",
    "years": [
      2023
    ],
    "source": "exam",
    "topic": "Programozás és adatbázis-kezelés",
    "prompt": "Jelölje be az alábbiak közül az igaz állításokat! Többen dolgoznak egy közös projekten. Az elkészült kód központi repository-ja a https://github.com/user/projekt1 címen érhető el. Jelenleg három branch van, vez, dev és release néven.",
    "options": [
      "A repository helyi másolata a git copy https://github.com/user/projekt paranccsal készíthető el.",
      "A release branchre a git checkout release paranccsal lehet átváltani.",
      "A git commit paranccsal lehet a helyi változásokat a központi repositoryba feltölteni.",
      "A git pull paranccsal lehet a központi repositoryban levő változásokat letölteni."
    ],
    "correct": [
      1,
      3
    ],
    "multi": true,
    "explanation": "A git checkout release átvált a meglévő release ágra, a git pull pedig letölti és összefésüli a távoli repository változásait. Klónozáshoz a git clone (nem git copy) való, a távoli feltöltéshez pedig git push kell a helyi git commit után."
  },
  {
    "id": "ru-2023-64",
    "years": [
      2023
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "EtherChannel esetén minimum hány fizikai összeköttetésre van szükség?",
    "options": [
      "1",
      "2",
      "3",
      "4"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "Az EtherChannel (linkaggregáció) több fizikai kapcsolatot fog össze egyetlen logikai csatornává, így legalább 2 fizikai összeköttetés szükséges hozzá. Egyetlen kábellel nem valósítható meg sávszélesség-összevonás vagy redundancia."
  },
  {
    "id": "ru-2023-65",
    "years": [
      2023
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Az alábbiak közül melyik protokoll segít elkerülni a kapcsolási hurkok létrejöttét?",
    "options": [
      "SFP",
      "SSH",
      "STP",
      "SFTP"
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "Az STP (Spanning Tree Protocol) a redundáns kapcsolói utak logikai blokkolásával akadályozza meg a 2. rétegbeli kapcsolási hurkokat. Az SFP optikai modul, az SSH és az SFTP pedig titkosított távoli elérésre, illetve fájlátvitelre szolgál."
  },
  {
    "id": "ru-2023-66",
    "years": [
      2023
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Mi az SNMP felügyeleti ügynök?",
    "options": [
      "Egy számítógépen futó felügyeleti szoftver, amellyel a rendszergazda figyeli a hálózatot.",
      "Egy adatbázis, amelybe az eszköz a hálózati teljesítmény-adatokat gyűjti.",
      "Az SNMP által felügyelt eszközökre telepített szoftver.",
      "Az SNMP által használt kommunikációs protokoll."
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "Az SNMP ügynök (agent) a felügyelt hálózati eszközökön futó szoftver, amely összegyűjti a működési adatokat és válaszol a felügyeleti kérésekre. A rendszergazdai szoftver az SNMP-menedzser, az adatbázis pedig a MIB."
  },
  {
    "id": "ru-2023-67",
    "years": [
      2023
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Az alábbiak közül melyik STP prioritás értéket nem lehet rendelni egy kapcsolóhoz?",
    "options": [
      "0",
      "2048",
      "4096",
      "8192"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "Az STP hídprioritás kiterjesztett rendszerazonosító használatakor csak 4096 egész számú többszöröse lehet (0, 4096, 8192 stb.). Ezért a 2048 nem állítható be érvényes prioritásértékként."
  },
  {
    "id": "ru-2023-68",
    "years": [
      2023
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Milyen szolgáltatás a GRE protokoll? (2023)",
    "options": [
      "Web",
      "Fájlmegosztó",
      "Felügyeleti",
      "VPN"
    ],
    "correct": [
      3
    ],
    "multi": false,
    "explanation": "A GRE (Generic Routing Encapsulation) egy alagutazási protokoll, amely VPN-kapcsolatok kialakításához csomagol be tetszőleges 3. rétegbeli csomagokat IP-fejlécbe. Önmagában nem titkosít, ezért gyakran IPsec-kel együtt alkalmazzák."
  },
  {
    "id": "ru-2023-69",
    "years": [
      2023
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Ha három 802.11ac szabványú hozzáférési pontot egymáshoz közel kell elhelyezni, akkor melyik három frekvenciacsatornát tanácsos használni 2,4 GHz-en?",
    "options": [
      "1, 6, 10",
      "1, 5, 11",
      "1, 6, 11",
      "1, 5, 10"
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "A 2,4 GHz-es sávban az 1, 6 és 11 az a három csatorna, amelyek nem fedik át egymást, így közeli hozzáférési pontoknál minimális az interferencia. A többi kombinációban (5 vagy 10) a szomszédos sávok átfednének."
  },
  {
    "id": "ru-2023-70",
    "years": [
      2023,
      2019
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "HSRPv1 esetén hány másodperc a hello időzítő alapértelmezett értéke? (2023, 2019)",
    "options": [
      "2",
      "3",
      "5",
      "10"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "HSRPv1 esetén a Hello csomagok alapértelmezett küldési időköze 3 másodperc. A tartási idő (hold timer) alapértelmezett értéke 10 másodperc."
  },
  {
    "id": "ru-2023-71",
    "years": [
      2023
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Melyik belső forgalomirányító protokoll esetén a legkisebb az adminisztratív távolság?",
    "options": [
      "OSPFv2",
      "OSPFv3",
      "RIP",
      "EIGRP"
    ],
    "correct": [
      3
    ],
    "multi": false,
    "explanation": "A felsorolt belső irányító protokollok közül az EIGRP (belső) adminisztratív távolsága a legkisebb (90), így a router elsősorban ebben bízik meg. Az OSPFv2 és OSPFv3 értéke 110, a RIP-é pedig 120."
  },
  {
    "id": "ru-2023-72",
    "years": [
      2023
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Az alábbiak közül, mely protokoll képes két kapcsoló között EtherChannel kapcsolat kialakítására?",
    "options": [
      "CDP",
      "DTP",
      "STP",
      "LACP"
    ],
    "correct": [
      3
    ],
    "multi": false,
    "explanation": "Az LACP (802.3ad / 802.1AX) a szabványos protokoll két kapcsoló közötti dinamikus EtherChannel-kötegelés létrehozására. A CDP szomszédfelderítésre, a DTP trönkegyeztetésre, az STP pedig hurokmegelőzésre való."
  },
  {
    "id": "ru-2023-73",
    "years": [
      2023,
      2019
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Milyen irányítótábla bejegyzés típus jelöl egy többterületű OSPF folyamatba terjesztett külső útvonalat?",
    "options": [
      "O",
      "O IA",
      "O E1",
      "S",
      "C"
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "Az O E1 (External Type 1) bejegyzés olyan külső útvonalat jelöl, amelyet újraelosztással terjesztettek be a többterületű OSPF tartományba. Az O belső területbeli, az O IA területek közötti, az S statikus, a C közvetlenül kapcsolódó útvonal."
  },
  {
    "id": "ru-2023-74",
    "years": [
      2023
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Mely protokollt használják a kapcsolók VLAN információk cseréjére?",
    "options": [
      "STP",
      "VTP",
      "CDP",
      "RIP"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "A VTP (VLAN Trunking Protocol) a VLAN-adatbázis szinkronizálására és VLAN-információk cseréjére szolgál kapcsolók között. Az STP hurkot gátol, a CDP szomszédokat derít fel, a RIP pedig 3. rétegbeli irányítóprotokoll."
  },
  {
    "id": "ru-2023-75",
    "years": [
      2023
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Milyen hatása lesz a switchport access vlan 20 parancs kiadásának a Fa0/8 porton egy olyan kapcsolón, amelynek nincs ilyen vlanja?",
    "options": [
      "Hibaüzenetet kapunk.",
      "A parancsnak nem lesz hatása a kapcsolón.",
      "Az Fa0/8 port le fog állni.",
      "A 20-as vlan automatikusan létrejön."
    ],
    "correct": [
      3
    ],
    "multi": false,
    "explanation": "Ha egy hozzáférési porthoz nem létező VLAN-t rendelünk a switchport access vlan 20 paranccsal, a Cisco IOS automatikusan létrehozza a 20-as VLAN-t, és áthelyezi bele a Fa0/8 portot."
  },
  {
    "id": "ru-2023-76",
    "years": [
      2023
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Hány darab kiosztható állomáscím van a 172.16.123.0 hálózatban, ha a maszk 255.255.252.0?",
    "options": [
      "512",
      "1024",
      "2048",
      "1022",
      "2046"
    ],
    "correct": [
      3
    ],
    "multi": false,
    "explanation": "A 255.255.252.0 (/22) maszk esetén 32 - 22 = 10 állomásbit jut a címzésre. Ez összesen 2^10 = 1024 címet ad, amelyből a hálózati és a szórási cím levonása után 1022 kiosztható állomáscím marad."
  },
  {
    "id": "ru-2023-77",
    "years": [
      2023
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Melyik protokoll biztosítja a folyamatos multimédia (videó és hang) adatok gyors továbbítását? (2023)",
    "options": [
      "RSTP",
      "SNMP",
      "TCP",
      "RTP"
    ],
    "correct": [
      3
    ],
    "multi": false,
    "explanation": "Az RTP (Real-time Transport Protocol) kifejezetten folyamatos hang- és videóadatok gyors, UDP-alapú továbbítására készült. Az RSTP hurokmegelőző, az SNMP felügyeleti protokoll, a TCP pedig lassabb az újraküldési mechanizmusai miatt."
  },
  {
    "id": "ru-2023-78",
    "years": [
      2023
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Mely protokollok működnek az OSI modell alkalmazási rétegében? (Két jó válasz van.)",
    "options": [
      "ARP",
      "HTTP",
      "UDP",
      "PPP",
      "SMB"
    ],
    "correct": [
      1,
      4
    ],
    "multi": true,
    "explanation": "Az OSI alkalmazási rétegében a HTTP (web) és az SMB (fájlmegosztás) működik. Az UDP a szállítási (4.), a PPP az adatkapcsolati (2.) rétegbe tartozik, az ARP pedig a 2. és 3. réteg között old fel IP-t MAC-re."
  },
  {
    "id": "ru-2023-79",
    "years": [
      2023
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Melyik VLAN-ok engedélyezettek egy trönk kapcsolaton alapértelmezés szerint? (2023)",
    "options": [
      "Csak a VLAN 1 engedélyezett a trönkön.",
      "Az összes VLAN engedélyezett a trönkön.",
      "Egyik sem, nekünk kell engedélyezni őket.",
      "Csak a natív VLAN engedélyezett a trönkön."
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "Alapértelmezés szerint egy 802.1Q trönkkapcsolaton az összes VLAN forgalma engedélyezett. Ezt a rendszergazda később a switchport trunk allowed vlan paranccsal szűkítheti."
  },
  {
    "id": "ru-2023-80",
    "years": [
      2023
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Milyen előnye van a NAT-nak biztonság szempontjából egy hálózatban?",
    "options": [
      "Elrejti a belső IP-címeket a külső felhasználók elől.",
      "Eldobja a privát IP-címről érkező csomagokat.",
      "Elrejti a külső IP-címeket a belső felhasználók elől.",
      "Megtiltja az összes belső állomás kommunikációját a sajátján kívüli hálózatokkal."
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "A NAT biztonsági előnye, hogy a belső privát IP-címeket kifelé egy vagy kevés nyilvános cím mögé rejti el. Így külső támadók nem tudnak közvetlenül belső állomásokat megszólítani kifejezett porttovábbítás nélkül."
  },
  {
    "id": "ru-2023-81",
    "years": [
      2023
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Melyik paranccsal menthető le az NVRAM-ban tárolt konfiguráció egy TFTP-szerverre?",
    "options": [
      "copy tftp running-config",
      "copy startup-config tftp",
      "copy tftp startup-config",
      "copy running-config tftp"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "Az NVRAM-ban tárolt indítási konfiguráció a startup-config, amelyet a copy startup-config tftp parancs ment le TFTP-kiszolgálóra. A running-config a RAM-ban van, a copy tftp kezdetű parancsok pedig letöltenek a szerverről."
  },
  {
    "id": "ru-2023-82",
    "years": [
      2023,
      2020
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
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
    "explanation": "Az IPv6 tömörítési szabályai szerint a vezető nullák elhagyhatók minden csoportból (0db8 helyett db8, 000a helyett a, 0001 helyett 1), és az összefüggő nulla csoportok egyszeri :: jelöléssel vonhatók össze: 2001:db8:eeff:a::1. A ::: érvénytelen."
  },
  {
    "id": "ru-2023-83",
    "years": [
      2023
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "A 802.1Q szabvány hány bájtos mezőt szúr be az Ethernet keretbe?",
    "options": [
      "2",
      "4",
      "8",
      "16"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "Az IEEE 802.1Q szabvány egy 4 bájtos VLAN-címkét szúr be az Ethernet keret fejlécébe (a forrás MAC-cím és az EtherType mező közé), amely a VLAN-azonosítót és a prioritási biteket is tartalmazza."
  },
  {
    "id": "ru-2023-84",
    "years": [
      2023
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Melyik alhálózati maszk segítségével darabolhatunk C osztályú tartományt 4 egyenlő nagyságú alhálózatra? (2023)",
    "options": [
      "255.255.255.0",
      "255.255.255.128",
      "255.255.255.192",
      "255.255.255.224"
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "Egy C osztályú (/24) hálózat 4 egyenlő részre bontásához 2 bitet kell kölcsönvenni az állomásrészből (2^2 = 4). Így a maszk /26 lesz, ami pontozott tízes alakban 255.255.255.192 (128 + 64)."
  },
  {
    "id": "ru-2023-85",
    "years": [
      2023
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Milyen időközönként küldenek az OSPF forgalomirányítók egymásnak \"Hello\" üzeneteket? (2023)",
    "options": [
      "5 másodperc",
      "10 másodperc",
      "20 másodperc",
      "30 másodperc"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "Az OSPF alapértelmezett Hello időzítője szórásos (például Ethernet) és pont-pont hálózatokon 10 másodperc. A dead interval ennek négyszerese (40 mp), míg NBMA hálózaton 30 mp a Hello időzítő."
  },
  {
    "id": "ru-2023-86",
    "years": [
      2023,
      2022
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Milyen adatstruktúrában tartja nyilván egy OSPF területen belüli router az LSA-kból begyűjtött információkat?",
    "options": [
      "Szomszédtábla (Neighboor table)",
      "Kapcsolótábla (Connection table)",
      "Irányítótábla (Routing table)",
      "Topológia tábla (Topology table)"
    ],
    "correct": [
      3
    ],
    "multi": false,
    "explanation": "Az OSPF router az LSA-kból összegyűjtött hálózati állapotinformációkat a topológia táblában (LSDB, link-state database) tárolja. Ebből számítja ki az SPF algoritmussal az irányítótáblát; a szomszédtábla csak a közvetlen szomszédokat tartja nyilván."
  },
  {
    "id": "ru-2023-87",
    "years": [
      2023,
      2022
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Melyik belső forgalomirányító protokoll esetén 120 az adminisztratív távolság értéke?",
    "options": [
      "OSPFv2",
      "OSPFv3",
      "RIP",
      "EIGRP"
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "A RIP protokoll alapértelmezett adminisztratív távolsága 120. Összehasonlításképp az OSPFv2 és OSPFv3 értéke 110, a belső EIGRP pedig 90-es adminisztratív távolsággal dolgozik."
  },
  {
    "id": "ru-2023-88",
    "years": [
      2023
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Windows operációs rendszerben melyik parancs szolgál az adapterek IP cím bérleteinek megújítására?",
    "options": [
      "ipconfig /all",
      "ipconfig /release",
      "ipconfig /renew",
      "ipconfig"
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "Windows alatt az ipconfig /renew kéri meg a DHCP-szervertől az IP-cím bérletének megújítását vagy új cím kiosztását. A /release elengedi a címet, a /all pedig részletes hálózati paramétereket jelenít meg."
  },
  {
    "id": "ru-2023-89",
    "years": [
      2023
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Melyik két hálózat része a 192.168.32.0/22 összevont útvonalnak? (Két jó válasz van.)",
    "options": [
      "192.168.35.0/24",
      "192.168.36.0/24",
      "192.168.33.0/24",
      "192.168.31.0/24",
      "192.168.37.0/24",
      "192.168.38.0/24"
    ],
    "correct": [
      0,
      2
    ],
    "multi": true,
    "explanation": "A 192.168.32.0/22 összevont útvonal blokkmérete a harmadik oktettben 4, így a 192.168.32.0 és 192.168.35.255 közötti tartományt fedi le. Ezért a 192.168.33.0/24 és a 192.168.35.0/24 tartozik bele, a 31-es és 36-38-as hálózatok nem."
  },
  {
    "id": "ru-2023-90",
    "years": [
      2023
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "A hálózati rendszergazda azt a feladatot kapta, hogy készítsen egy összevont útvonalat az alábbi alhálózatokra: 10.0.128.0, 10.0.129.0, 10.0.130.0, 10.0.131.0, 10.0.132.0, 10.0.133.0, 10.0.134.0, 10.0.135.0. Mi lesz az összevont hálózat azonosítója és netmaszkja? (Két jó válasz van.)",
    "options": [
      "hálózat azonosító: 10.0.128.0",
      "hálózat azonosító: 10.0.132.0",
      "hálózat azonosító: 10.0.0.0",
      "netmaszk: 255.255.0.0",
      "netmaszk: 255.255.192.0",
      "netmaszk: 255.255.248"
    ],
    "correct": [
      0,
      4
    ],
    "multi": true,
    "explanation": "Az összevont hálózati azonosító a tartomány kezdőcíme: 10.0.128.0. A hivatalos kulcs netmaszknak a 255.255.192.0 (/18) opciót adja meg (ez lefedi a 10.0.128.0-10.0.191.255 sávot; megjegyzendő, hogy a 128-135 közötti nyolc /24-es hálózat legszűkebb maszkja a 255.255.248.0 lenne, a másik opcióban hiányzik a .0)."
  },
  {
    "id": "ru-2023-91",
    "years": [
      2023,
      2017
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "A hálózati rendszergazda most változtatta meg a router ID-t egy olyan forgalomirányítón, amin az OSPFv2 előtte már működött. Mit kell tennie a rendszergazdának, hogy a forgalomirányító újra kezdeményezze a szomszédsági kapcsolat kialakítását az új router ID-t használva?",
    "options": [
      "A clear ip ospf process privilegizált módú parancsot kell kiadnia.",
      "Újra kell konfigurálnia az OSPFv2-t a network paranccsal.",
      "Meg kell változtatnia az OSPFv2 folyamatazonosítót.",
      "Be kell állítania az interfészek prioritását.",
      "A többi forgalomirányítón is be kell állítani a router ID-t."
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "A futó OSPFv2 folyamat nem alkalmazza azonnal az új router ID-t a szomszédságokra. A clear ip ospf process privilegizált módú paranccsal újraindítva a folyamatot a router az új azonosítóval építi fel a szomszédságokat."
  },
  {
    "id": "ru-2023-92",
    "years": [
      2023
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Az alábbiak közül melyiket kell használnunk, ha egy 2 címből álló hálózatra szeretnénk érvényesíteni egy normál ACL utasítást?",
    "options": [
      "0.0.0.0",
      "255.255.255.255",
      "0.0.0.3",
      "0.0.0.2"
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "Két kiosztható állomáscímhez egy /30-as alhálózat (255.255.255.252) tartozik, amelynek ACL-ben használt inverz (wildcard) maszkja 0.0.0.3. A 0.0.0.0 egyetlen gépet jelöl, a 255.255.255.255 minden címet, a 0.0.0.2 pedig nem összefüggő maszk."
  },
  {
    "id": "ru-2023-93",
    "years": [
      2023
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "NAT esetén, az alábbiak közül melyik teszi lehetővé, hogy egy adott gép adott szolgáltatása - de kizárólag csak az - elérhető legyen a külső hálózatból?",
    "options": [
      "Statikus NAT",
      "Dinamikus NAT",
      "PAT",
      "Port forwarding",
      "DMZ",
      "Nincs erre lehetőség."
    ],
    "correct": [
      3
    ],
    "multi": false,
    "explanation": "A port forwarding (porttovábbítás) kizárólag a kijelölt külső port forgalmát irányítja át a belső gép adott szolgáltatására. A statikus NAT és a DMZ szélesebb körben elérhetővé teszi a gépet, a dinamikus NAT és a PAT pedig jellemzően kifelé irányuló kapcsolatokhoz való."
  },
  {
    "id": "ru-2023-94",
    "years": [
      2023
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Az alábbiak közül mit tudunk vizsgálni egy kiterjesztett ACL esetén? (Két jó válasz van.)",
    "options": [
      "A protokollt",
      "A célállomás IP címét",
      "A küldő MAC címét",
      "A küldés időpontját",
      "A kapcsolat sebességét"
    ],
    "correct": [
      0,
      1
    ],
    "multi": true,
    "explanation": "A kiterjesztett ACL a forráscímen túl képes vizsgálni a protokollt, a cél IP-címet és a portszámokat is. A MAC-cím 2. rétegbeli adat, és a kapcsolat sebessége vagy a csomag küldési időpontja sem része a csomagfejléc szerinti ACL-feltételeknek."
  },
  {
    "id": "ru-2023-95",
    "years": [
      2023
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Az alábbiak közül melyik multicast cím?",
    "options": [
      "111.111.111.111",
      "123.123.123.123",
      "195.196.197.198",
      "233.233.233.233.233",
      "Egyik sem.",
      "Mindegyik."
    ],
    "correct": [
      3
    ],
    "multi": false,
    "explanation": "Az IPv4 multicast (D osztályú) tartomány a 224.0.0.0 és 239.255.255.255 közötti címeket öleli fel. Bár a forrásopcióban elgépelés miatt öt oktett szerepel (233.233.233.233.233), csak a 233-mal kezdődő opció esik a D osztályba (111, 123, 195 unicast)."
  },
  {
    "id": "ru-2023-96",
    "years": [
      2023
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Hány hoszt címezhető még meg a 192.168.25.130/27-es IP-című gép hálózatában önmagán kívül?",
    "options": [
      "1",
      "5",
      "29",
      "30",
      "61",
      "64",
      "126"
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "A /27 maszk esetén 32 - 27 = 5 állomásbit marad, így 2^5 - 2 = 30 kiosztható állomáscím van a hálózatban (192.168.25.128/27). Magát a 192.168.25.130-as gépet levonva további 29 hoszt címezhető meg."
  },
  {
    "id": "ru-2023-97",
    "years": [
      2023
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Milyen osztályú a 00000001 első oktettel rendelkező IPv4-es cím?",
    "options": [
      "A",
      "B",
      "C",
      "D",
      "E"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "A 00000001 kettes szám tízes számrendszerben 1 (az első bitje 0). Az osztályos címzés szerint a 0-127 közötti (gyakorlatban 1-126) első oktettű címek az A osztályba tartoznak."
  },
  {
    "id": "ru-2023-98",
    "years": [
      2023
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Az alábbiak közül melyik protokoll használata javasolt Telnet helyett?",
    "options": [
      "SSL",
      "SSH",
      "SNMP",
      "SFTP"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "Az SSH (Secure Shell) a Telnet biztonságos, titkosított megfelelője távoli parancssori eszközkezeléshez. Az SFTP fájlátvitelre, az SNMP felügyeletre szolgál, az SSL pedig átviteli rétegbeli titkosítási protokoll."
  },
  {
    "id": "ru-2023-99",
    "years": [
      2023,
      2019
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Melyik hálózat összegzi legjobban a következő IPv6 hálózatokat? 2001:DB8:ACAD:90::/64 2001:DB8:ACAD:A0::/64 2001:DB8:ACAD:B0::/64 2001:DB8:ACAD:C0::/64 2001:DB8:ACAD:D0::/64",
    "options": [
      "2001:DB8:ACAD:80::/64",
      "2001:DB8:ACAD:80::/60",
      "2001:DB8:ACAD:80::/57",
      "2001:DB8:ACAD:90::/60",
      "2001:DB8:ACAD:90::/58"
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "A 4. hextett alsó nyolc bitje 90 (10010000) és D0 (11010000) között változik, ahol csak az első bit (1) közös. Az előző három hextett (48 bit), a vezető 00 (8 bit) és az 1 közös bit együtt /57 előtagot ad: 2001:DB8:ACAD:80::/57."
  },
  {
    "id": "ru-2023-100",
    "years": [
      2023,
      2019
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Melyik LACP-mód kombináció hoz létre sikeresen EtherChannel kapcsolatot?",
    "options": [
      "switch 1 - active; switch 2 - passive",
      "switch 1 - passive; switch 2 - passive",
      "switch 1 - on; switch 2 - passive",
      "switch 1 - on; switch 2 - active"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "LACP esetén legalább az egyik kapcsolónak active módban kell lennie, hogy elinduljon az egyeztetés; az active és passive pár így sikeresen létrehozza az EtherChannelt. Két passive nem kezdeményez, az on mód pedig nem használ LACP-t."
  },
  {
    "id": "ru-2023-101",
    "years": [
      2023,
      2019
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Melyik hálózat összegzi legjobban a következő IPv4 alhálózatokat? 172.168.168.0/21 172.168.176.0/20 172.168.192.0/19 172.168.224.0/22",
    "options": [
      "172.168.128.0/20",
      "172.168.128.0/17",
      "172.168.0.0/16",
      "172.168.0.0/20",
      "172.168.168.0/18"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "A felsorolt tartományok a 3. oktettben 168-tól (10101000) 227-ig (11100011) terjednek. Mindössze az első bit (1) közös a 3. oktettben, így a legszűkebb összegzés 16 + 1 = /17, vagyis 172.168.128.0/17."
  },
  {
    "id": "ru-2023-102",
    "years": [
      2023,
      2019
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "EIGRP esetén melyik parancs használható arra, hogy megjelenítsük a forgalomirányító által ismert összes útvonalat, beleértve a legjobb útvonalakat, valamint a tartalék és nem tartalék útvonalakat is?",
    "options": [
      "show ip eigrp topology",
      "show ip eigrp topology all-links",
      "show ip route",
      "show ip route all-links"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "A show ip eigrp topology all-links parancs a legjobb útvonalak (successor) és a tartalék útvonalak (feasible successor) mellett a feltételeknek nem megfelelő, nem tartalék utakat is listázza. Az all-links nélküli változat és a show ip route ezeket elhagyja."
  },
  {
    "id": "ru-2023-103",
    "years": [
      2023,
      2019
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Mi az oka az ip ospf priority parancs használatának OSPF irányító protokoll használata esetén?",
    "options": [
      "Az OSPF szomszédsági folyamatának aktiválása",
      "A DR/BDR választás befolyásolása",
      "A konvergencia folyamat során tartalék összeköttetés biztosítása",
      "A konvergencia folyamat akadály mentesítése és gyorsítása"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "Az ip ospf priority interfészparancs a DR és BDR választásban határozza meg a router elsőbbségét (a magasabb érték nyer, a 0 kizárja a részvételből). Nem aktivál szomszédságot és nem gyorsítja magát az SPF-konvergenciát."
  },
  {
    "id": "ru-2023-104",
    "years": [
      2023,
      2019
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Milyen második rétegbeli támadás ellen nyújt védelmet a DTP leállítása a kapcsoló portjain?",
    "options": [
      "DHCP spoofing",
      "ARP spoofing",
      "VLAN hopping",
      "ARP poisoning"
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "A DTP (Dynamic Trunking Protocol) leállítása megakadályozza, hogy egy támadó jogosulatlanul trönkporttá tárgyalja a hozzáférési portot. Ez elsődlegesen a VLAN hopping (switch spoofing) támadás ellen véd."
  },
  {
    "id": "ru-2023-105",
    "years": [
      2023,
      2019
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Milyen hálózattípus esetén alakít ki az OSPF szomszédsági viszonyt anélkül, hogy DR-t, illetve BDR-t választana?",
    "options": [
      "Pont-pont hálózat",
      "Szórásos többeshozzáférésű hálózat",
      "Area 0 hálózat",
      "Virtuális hálózat"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "Pont-pont (point-to-point) hálózaton csak két router kapcsolódik össze közvetlenül, ezért nincs szükség DR/BDR kijelölésére, az OSPF anélkül alakít ki teljes szomszédságot. Szórásos többeshozzáférésű hálózaton viszont kötelező a választás."
  },
  {
    "id": "ru-2023-106",
    "years": [
      2023,
      2020
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Melyik kapcsolási módszer biztosítja a lehető legkisebb késleltetést?",
    "options": [
      "Közvetlen kapcsolás",
      "Töredékmentes kapcsolás",
      "Gyorstovábbítás",
      "Tárol és továbbít módszer"
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "A gyorstovábbítás (cut-through) kapcsolásnál a kapcsoló már a cél MAC-cím beolvasása után megkezdi a keret továbbítását, nem várja meg a teljes keret megérkezését és CRC-ellenőrzését. Ez adja a legkisebb késleltetést."
  },
  {
    "id": "ru-2023-107",
    "years": [
      2023,
      2020
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Mennyi az Ethernet keret minimális és maximális mérete?",
    "options": [
      "48 bájt és 1024 bájt",
      "64 bájt és 1518 bájt",
      "68 bájt és 1524 bájt",
      "20 bájt és 576 bájt"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "Egy szabványos Ethernet II (802.1Q címke nélküli) keret minimális mérete 64 bájt, maximális mérete pedig 1518 bájt (fejléccel és 4 bájtos FCS-sel együtt). A kisebb kereteket kitöltéssel egészítik ki."
  },
  {
    "id": "ru-2023-108",
    "years": [
      2023
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Melyek azok az értékek, melyeket az EIGRP alapértelmezés szerint használ a legjobb útvonalak meghatározásánál alkalmazott összetett mértékben? (Két jó válasz van.)",
    "options": [
      "Sávszélesség",
      "Terhelés",
      "Késleltetés",
      "Megbízhatóság",
      "Fizikai média típusa"
    ],
    "correct": [
      0,
      2
    ],
    "multi": true,
    "explanation": "Az EIGRP összetett metrikája alapértelmezés szerint csak a sávszélességet (K1=1) és a késleltetést (K3=1) veszi figyelembe. A terhelés (K2) és a megbízhatóság (K4, K5) súlya alapértelmezetten 0."
  },
  {
    "id": "ru-2023-109",
    "years": [
      2023
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Melyik állítás jellemzi a dinamikusan tanult útvonalakat?",
    "options": [
      "A hálózat topológia változásai nincsenek hatással rá.",
      "Adminisztratív távolsága 1.",
      "A forgalomirányító protokoll automatikusan frissíti és karbantartja."
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "A dinamikusan tanult útvonalakat egy irányító protokoll (például OSPF, EIGRP, RIP) automatikusan karbantartja és frissíti a topológiaváltozások alapján. Az 1-es adminisztratív távolság a statikus útvonalakra jellemző."
  },
  {
    "id": "ru-2023-110",
    "years": [
      2023,
      2020,
      2019
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Melyik szám jelzi a syslog naplózás legsúlyosabb szintjét?",
    "options": [
      "0",
      "1",
      "7",
      "10"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "A syslog súlyossági skálája 0-tól 7-ig tart, és a kisebb szám jelent súlyosabb eseményt. A 0-s szint az Emergency (vészhelyzet), a 7-es pedig a legkevésbé súlyos Debugging szint."
  },
  {
    "id": "ru-2023-111",
    "years": [
      2023,
      2020
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Miért szükséges VLSM-et használni?",
    "options": [
      "Kevés IP címet pazarol el.",
      "Megoldja a nem folytonos hálózatok problémáját.",
      "Így elegendő ugyanazt az alhálózati maszkot használni az egész hálózatban.",
      "A csapkodó útvonalak csupán a VLSM felhasználásának köszönhetően nem okozzák az irányítótáblák gyakori megváltozását."
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "A VLSM (változó hosszúságú alhálózati maszk) lehetővé teszi, hogy az alhálózatok méretét az adott igényhez igazítsuk, így sokkal kevesebb IP-cím vész kárba, mint azonos méretű alhálózatok használatakor."
  },
  {
    "id": "ru-2023-112",
    "years": [
      2023
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Milyen típusú cím szükséges legalább egy IPv6-interface-en? (2023)",
    "options": [
      "Globális egyedi (global unicast)",
      "Egyedi hely (unique local)",
      "Link-local",
      "Statikus"
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "Minden IPv6-engedélyezett interfésznek rendelkeznie kell legalább egy link-local címmel (fe80::/10), amely a helyi kapcsolaton zajló kommunikációhoz és a szomszédfelderítéshez szükséges. Globális egyedi cím csak külső irányításhoz kell."
  },
  {
    "id": "ru-2023-113",
    "years": [
      2023,
      2020
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Melyik állítás jellemző a DHCP Discover üzenetre?",
    "options": [
      "Az üzenet egy IP-címet kereső ügyféltől származik.",
      "Csak a DHCP-szerver fogadja az üzeneteket.",
      "Az üzenet egy IP-címet felajánló DHCP-szervertől származik."
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "A DHCP Discover a DORA folyamat első lépése, amelyet az IP-címet kereső kliens küld szórásos üzenetként a hálózaton. A címet felajánló szerver a DHCP Offer üzenettel válaszol."
  },
  {
    "id": "ru-2023-114",
    "years": [
      2023
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Melyik hozzáférési lista engedélyezi a 10.1.17.18-nak a 195.199.1.18-as IP című WEB kiszolgáló elérését? (2023)",
    "options": [
      "access-list 10 permit 10.1.17.18 0.0.0.17 any eq www",
      "access-list 100 permit tcp host 10.1.17.18 195.199.1.18 0.0.0.0 eq 80",
      "access-list 100 permit udp 10.1.17.18 0.0.0.0 195.199.1.18 0.0.0.0 eq 80",
      "access-list 100 permit ip host 10.1.17.18 195.199.1.18 eq 80"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "Webkiszolgáló (80-as TCP port) elérését kiterjesztett ACL-ben (száma 100-199) kell szabályozni tcp protokollal: access-list 100 permit tcp host 10.1.17.18 195.199.1.18 0.0.0.0 eq 80. A 10-es lista normál ACL, a HTTP nem UDP, és az ip kulcsszónál nem adható meg port."
  },
  {
    "id": "ru-2023-115",
    "years": [
      2023
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Melyik azonosító nem része a feszítőfa protokoll által használt hídazonosítónak (bridge ID)?",
    "options": [
      "MAC-cím",
      "IP-cím",
      "Kiterjesztett rendszerazonosító",
      "Hídprioritás"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "Az STP hídazonosító (Bridge ID) 8 bájtos, és a hídprioritásból, a kiterjesztett rendszerazonosítóból (VLAN ID), valamint a kapcsoló MAC-címéből áll. Az IP-cím nem része, hiszen az STP a 2. rétegben működik."
  },
  {
    "id": "ru-2022-1",
    "years": [
      2022
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "A felsorolt eszközök közül melyik periféria?",
    "options": [
      "Pendrive",
      "ROM",
      "RAM",
      "Cache memória"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "A pendrive a számítógéphez csatlakoztatott külső adattároló periféria. A ROM, a RAM és a gyorsítótár (cache) a központi egység belső memóriaelemei, nem perifériák."
  },
  {
    "id": "ru-2022-2",
    "years": [
      2022
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Melyik jellemző befolyásolja a monitoron megjeleníthető színek számát?",
    "options": [
      "A RAM órajelének frissítési frekvenciája.",
      "A monitoron megjelenített képpontok száma.",
      "A videómemória mérete.",
      "A processzor órajelének frekvenciája."
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "A megjeleníthető színek száma (színmélység) a felbontás mellett a grafikus memóriában (videómemória) tárolható bitmennyiségtől függ. A RAM és a CPU órajele a számítási sebességre van hatással, nem a színkészletre."
  },
  {
    "id": "ru-2022-3",
    "years": [
      2022
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Az alábbiak közül melyik paraméter jellemzi a processzort?",
    "options": [
      "Elérési idő",
      "Sávszélesség",
      "Órajel-frekvencia",
      "Kapacitás"
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "A processzor működési ütemét az órajel-frekvencia (Hz, GHz) jellemzi. Az elérési idő és a kapacitás inkább memóriák és háttértárak, a sávszélesség pedig buszok vagy hálózatok paramétere."
  },
  {
    "id": "ru-2022-4",
    "years": [
      2022
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Mit jelent az elérési (hozzáférési) idő?",
    "options": [
      "Azt az időt, amennyi ahhoz szükséges, hogy a tárolóeszköz bekapcsolása után a rajta lévő adatok elérhetők legyenek.",
      "Azt az időt, amíg elérhető az adat a memóriában.",
      "Azt az időt, amennyi egy tárolóeszközön a tartalomjegyzék beolvasásához szükséges.",
      "Egy tárolóeszközön a keresett adatok megtalálásához szükséges időt."
    ],
    "correct": [
      3
    ],
    "multi": false,
    "explanation": "Az elérési (hozzáférési) idő azt az időtartamot jelenti, amely egy tárolóeszközön vagy memóriában a kérés kiadásától a keresett adat megtalálásáig és elérhetővé válásáig eltelik."
  },
  {
    "id": "ru-2022-5",
    "years": [
      2022
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Melyik állítás helyes?",
    "options": [
      "Az operációs rendszer nem program.",
      "Az operációs rendszer a gép bekapcsolásakor automatikusan a RAM-ba töltődik, mégpedig mindig valamelyik merevlemezről.",
      "Az operációs rendszer kezeli a csatlakoztatott perifériákat.",
      "Operációs rendszer nélkül nem minden program futtatható, csak a kisebb erőforrásokat igénylő alkalmazások."
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "Az operációs rendszer alapvető feladata a hardvererőforrások és a csatlakoztatott perifériák kezelése eszközvezérlők segítségével. Az OS maga is program, nem csak merevlemezről töltődhet be, és nélküle alkalmazások sem futtathatók."
  },
  {
    "id": "ru-2022-6",
    "years": [
      2022
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Az alábbi állítások közül válassza ki azt, amelyik a legjobban illik a vírusokra!",
    "options": [
      "A vírusok elsősorban a RAM-ban lévő adatokra specializálták magukat, a merevlemezen lévő adatok védve vannak.",
      "Tönkretehetnek adatbázis-állományokat, programokat, leveleket is, sőt esetenként a merevlemezen lévő összes adat elveszhet.",
      "Egy gépen egyszerre csak egy vírus lehet jelen.",
      "A vírusok kártékony programok, a programfájlokat, boot szektort, sőt szövegszerkesztő dokumentumokat is tönkretehetnek, csak az operációs rendszer van védve ellenük."
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "A számítógépes vírusok kártékony programok, amelyek fájlokat, programokat, leveleket és adatbázisokat is megfertőzhetnek vagy megsemmisíthetnek, akár teljes adatvesztést okozva. Nem korlátozódnak a RAM-ra, több is jelen lehet egyszerre, és az OS sem védett alapból."
  },
  {
    "id": "ru-2022-7",
    "years": [
      2022
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Melyik állítás igaz a lézernyomtatóra?",
    "options": [
      "Leporellóra is tud nyomtatni.",
      "Festékport tartalmaz.",
      "Sebességét CPI-ben adják meg.",
      "Sűrűn kell festékpatront cserélni."
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "A lézernyomtató por alakú festékanyagot (tonert) éget rá a papírra. Leporellóra a mátrixnyomtatók nyomtatnak, a CPI karakter/hüvelyk mértékegység, a toner pedig ritkábban igényel cserét a tintapatronnál."
  },
  {
    "id": "ru-2022-8",
    "years": [
      2022
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Mit jelent az, hogy egy processzor 32 bites?",
    "options": [
      "A benne található ALU 32 bites lebegőpontos számokkal végez műveleteket.",
      "Azt, hogy 32 bit tárolására alkalmas, a többi adat az operatív tárban található.",
      "32 biten tárolt adatokkal dolgozik.",
      "Csak 32 bites operációs rendszer telepíthető rá."
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "A 32 bites processzor belső regiszterei, adatútja és alapműveletei 32 bites adategységekkel dolgoznak egyszerre. Ez nem jelenti azt, hogy összesen csak 32 bitet tárolna, vagy csak lebegőpontos műveleteket végezne."
  },
  {
    "id": "ru-2022-9",
    "years": [
      2022
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Melyik válaszban van a mondat helyes befejezése? A biztonság érdekében rögzítésre kijelölt fontosabb rendszeradatokat…",
    "options": [
      "bármelyik felhasználó megnézheti.",
      "nem lehet kinyomtatni.",
      "a rendszer-adminisztrátornak joga van lekérdezni.",
      "mindenki elől titkosítva tárolják."
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "A biztonság érdekében naplózott rendszeradatokhoz ellenőrzés, hibakeresés és biztonsági elemzés céljából a rendszer-adminisztrátornak hozzá kell férnie. Átlagos felhasználók nem láthatják őket, de nem is titkosítják előlük vagy tiltják a nyomtatásukat kivétel nélkül."
  },
  {
    "id": "ru-2022-10",
    "years": [
      2022
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Melyik meghatározások igazak a szubtraktív színkeverésre?",
    "options": [
      "Alapszínei a vörös, a zöld és a kék.",
      "Monitoroknál használt színkeverési eljárás.",
      "Alapszínei a türkizkék, a bíbor, a sárga és a kék.",
      "Nyomdaiparban, nyomtatóknál használt színkeverési eljárás.",
      "Összeadó színkeverést jelent.",
      "Kivonó színkeverést jelent."
    ],
    "correct": [
      3,
      5
    ],
    "multi": true,
    "explanation": "A szubtraktív (kivonó) színkeverést a nyomdaiparban és a nyomtatóknál alkalmazzák (CMYK: cián, bíbor, sárga, fekete). Az RGB az additív (összeadó) színkeverés, amelyet monitorok használnak, a 3. opcióban pedig fekete helyett tévesen kék szerepel."
  },
  {
    "id": "ru-2022-11",
    "years": [
      2022
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Virtuális gépek használata esetén az alábbi hardvereszközök mely jellemzőinek megfelelő megválasztása a két legfontosabb?",
    "options": [
      "Grafikus kártya típusa és memóriájának kapacitása.",
      "Operatív tár mérete.",
      "Processzor órajelének frekvenciája.",
      "Háttértár típusa.",
      "A monitor felbontása."
    ],
    "correct": [
      1,
      2
    ],
    "multi": true,
    "explanation": "Virtuális gépek futtatásakor a gazdagép erőforrásait több rendszer osztja meg, ezért klasszikusan az operatív tár (RAM) mérete és a processzor órajel-frekvenciája (teljesítménye) a két meghatározó szűk keresztmetszet."
  },
  {
    "id": "ru-2022-12",
    "years": [
      2022
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Melyik állítások igazak a Bluetooth technológiára?",
    "options": [
      "Alacsony energiafogyasztása miatt különösen alkalmas hordozható eszközök számára.",
      "2,5 Ghz-es frekvenciasávban működik.",
      "2,4 Ghz-es frekvenciasávban működik.",
      "Csak hang átvitelére használják.",
      "802.11b szabványt használ."
    ],
    "correct": [
      0,
      2
    ],
    "multi": true,
    "explanation": "A Bluetooth kis energiafogyasztása miatt ideális hordozható eszközökhöz, és az engedélymentes 2,4 GHz-es ISM sávban működik. Adat- és hangátvitelre egyaránt alkalmas, és nem a Wi-Fi 802.11b, hanem az IEEE 802.15.1 szabványra épül."
  },
  {
    "id": "ru-2022-13",
    "years": [
      2022
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Melyik adatátviteli technológiát célszerű használni elektromágneses vagy rádiófrekvenciás zavarok esetén?",
    "options": [
      "STP",
      "vezetéknélküli",
      "optikai",
      "UTP"
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "Az optikai szál fényjelekkel továbbítja az adatokat, így teljesen érzéketlen az elektromágneses (EMI) és rádiófrekvenciás (RFI) zavarokra. Az UTP, az STP és a vezeték nélküli kapcsolat ezekre részben vagy erősen érzékeny."
  },
  {
    "id": "ru-2022-14",
    "years": [
      2022
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Az alábbiak közül melyik mágneses alapú adattároló?",
    "options": [
      "SSD",
      "DVD",
      "HDD",
      "CD"
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "A HDD (merevlemez) mágnesezhető korongokon tárolja az adatokat. Az SSD félvezető alapú flash memóriát használ, a CD és a DVD pedig optikai adathordozók."
  },
  {
    "id": "ru-2022-15",
    "years": [
      2022
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Melyik mértékegységgel jellemezhető a nyomtatók felbontása?",
    "options": [
      "FSB",
      "DPI",
      "Gbps",
      "GHz"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "A nyomtatók felbontását a DPI (dots per inch, pont per hüvelyk) mértékegységgel adják meg. Az FSB rendszersín-rövidítés, a Gbps adatátviteli sebesség, a GHz pedig órajel-frekvencia."
  },
  {
    "id": "ru-2022-16",
    "years": [
      2022
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Melyik állítás igaz az M2M technológiára?",
    "options": [
      "Az M2M technológia olyan adatáramlást jelent, mely emberi közreműködés nélkül, gépek között zajlik.",
      "Az M2M technológia a csoportmunka legújabb, ugyanakkor legfontosabb kommunikációs eszköze.",
      "Az M2M technológia az emberek közötti biztonságos kommunikációt teremti meg.",
      "Az M2M technológia minimum 20 Gbit/s-os vonalon valósítható csak meg."
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "Az M2M (Machine-to-Machine) technológia gépek, szenzorok és eszközök közötti automatikus, emberi beavatkozás nélküli adatcserét jelent. Nem igényel nagy sávszélességet, és nem emberek közötti kommunikációra szolgál."
  },
  {
    "id": "ru-2022-17",
    "years": [
      2022
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "A felsorolt eszközök közül melyek perifériák?",
    "options": [
      "Mikrofon",
      "CPU (Central Processing Unit)",
      "RAM",
      "Hangkártya"
    ],
    "correct": [
      0,
      3
    ],
    "multi": true,
    "explanation": "A mikrofon (beviteli) és a hangkártya (hangki- és bemeneti) perifériának számítanak. A CPU és a RAM a számítógép központi rendszerének alapvető belső egységei."
  },
  {
    "id": "ru-2022-18",
    "years": [
      2022
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Mely állítások igazak a ROM-ra?",
    "options": [
      "Tartalmát a gép kikapcsolásakor is megőrzi.",
      "Bármelyik része közvetlenül megcímezhető, írható, olvasható.",
      "Működése félvezető technikán alapul.",
      "Mérete nagyban befolyásolja a gép sebességét."
    ],
    "correct": [
      0,
      2
    ],
    "multi": true,
    "explanation": "A ROM (csak olvasható memória) félvezető alapú és nem felejtő, tehát áramtalanítás után is megőrzi a tartalmát. Hagyományosan nem szabadon írható, mint a RAM, és a gép sebességét sem a ROM mérete határozza meg."
  },
  {
    "id": "ru-2022-19",
    "years": [
      2022
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Melyik rövidítés port az alábbiak közül?",
    "options": [
      "RFI",
      "UTP",
      "UPS",
      "USB"
    ],
    "correct": [
      3
    ],
    "multi": false,
    "explanation": "Az USB (Universal Serial Bus) egy univerzális soros csatlakozóport és kommunikációs interfész. Az RFI rádiófrekvenciás zavar, az UTP csavart érpáras kábel, az UPS pedig szünetmentes tápegység."
  },
  {
    "id": "ru-2022-20",
    "years": [
      2022
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Melyik fogalom kapcsolódik WLAN-ok biztonságához? (2022)",
    "options": [
      "WAP",
      "VLAN",
      "WEP",
      "VTP"
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "A WEP (Wired Equivalent Privacy) a WLAN-hálózatok egy régebbi (ma már elavultnak számító) biztonsági és titkosítási eljárása. A WAP hozzáférési pont, a VLAN és a VTP pedig vezetékes kapcsolói fogalmak."
  },
  {
    "id": "ru-2022-21",
    "years": [
      2022
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Mi az ARP protokoll elsődleges feladata?",
    "options": [
      "Ismert MAC címhez tartozó IP cím meghatározása.",
      "Ismert IP címhez tartozó kapcsolóport meghatározása.",
      "Ismert IP címhez tartozó MAC cím meghatározása.",
      "Ismert hostnévhez tartozó IP cím meghatározása."
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "Az ARP (Address Resolution Protocol) egy ismert IPv4-címhez keresi meg a helyi hálózaton érvényes MAC-címet. A MAC-ből IP-re feloldás a RARP, a névfeloldás a DNS, a port-MAC párosítás pedig a kapcsoló feladata."
  },
  {
    "id": "ru-2022-22",
    "years": [
      2022
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Mi a VLAN-ok elsődleges funkciója?",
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
    "explanation": "A VLAN-ok lehetővé teszik egy fizikai kapcsoló több logikai szórási (broadcast) tartományra osztását. Ez javítja a hálózat biztonságát és csökkenti a felesleges szórásos forgalmat."
  },
  {
    "id": "ru-2022-23",
    "years": [
      2022
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Melyek szállítási rétegbeli protokollok a felsoroltak közül?",
    "options": [
      "HTTP",
      "ICMP",
      "UDP",
      "FTP",
      "TCP"
    ],
    "correct": [
      2,
      4
    ],
    "multi": true,
    "explanation": "Az OSI modell (illetve TCP/IP) szállítási rétegében a TCP és az UDP működik, amelyek a végpontok közötti adatátvitelért felelnek. A HTTP és az FTP alkalmazási rétegbeli, az ICMP pedig hálózati rétegbeli protokoll."
  },
  {
    "id": "ru-2022-24",
    "years": [
      2022
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Mekkora a maximális szegmenshossz 1000BaseT átvitel esetén?",
    "options": [
      "50 m",
      "100 m",
      "500 m",
      "5000 m"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "Az 1000BaseT (rézalapú Gigabit Ethernet csavart érpáron) szabványos maximális szegmenshossza 100 méter. Nagyobb távolsághoz jelismétlőre, kapcsolóra vagy optikai átvitelre van szükség."
  },
  {
    "id": "ru-2022-25",
    "years": [
      2022
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Melyik IP-cím osztályba tartozik a 188.80.112.2 cím?",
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
    "explanation": "A 188.80.112.2 cím első oktettje 188, amely a 128 és 191 közötti tartományba esik, így B osztályú IPv4-cím. Az A osztály 1-126, a C 192-223, a D pedig 224-239 között helyezkedik el."
  },
  {
    "id": "ru-2022-26",
    "years": [
      2022
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Melyik alhálózati maszkkal egyezik meg a /18 alakú maszk?",
    "options": [
      "255.255.192.0",
      "255.255.128.0",
      "255.255.224.0",
      "255.255.240.0"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "A /18 maszk két teljes 255-ös oktettet (16 bit) és a harmadik oktettben további 2 egyes bitet (11000000 = 128 + 64 = 192) jelent, így pontozott tízes alakja 255.255.192.0."
  },
  {
    "id": "ru-2022-27",
    "years": [
      2022
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Mi a szórási címe a 188.168.120.90 állomás alhálózatának, ha /27-es az alhálózati maszkja?",
    "options": [
      "188.168.120.127",
      "188.168.120.64",
      "188.168.120.95",
      "188.168.120.255"
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "A /27 maszk esetén az utolsó oktett blokkmérete 32 (0, 32, 64, 96...). A 90 a 64-95 tartományba esik, ezért a hálózati cím .64, a szórási cím pedig a blokk utolsó címe: 188.168.120.95."
  },
  {
    "id": "ru-2022-28",
    "years": [
      2022
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Melyik IPv6 cím kezdődik FE80-al?",
    "options": [
      "Szórásos cím",
      "Csoportcím",
      "Link-local cím",
      "Localhost"
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "Az fe80-nal kezdődő (fe80::/10) IPv6-címek a link-local (helyi kapcsolati) címek, amelyek csak az adott alhálózati szegmensen érvényesek. A localhost a ::1, a csoportcímek ff00::/8 előtagúak, szórásos cím pedig nincs."
  },
  {
    "id": "ru-2022-29",
    "years": [
      2022
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "A forgalomirányító melyik memóriájában található az aktív konfiguráció?",
    "options": [
      "ROM",
      "FLASH",
      "NVRAM",
      "RAM"
    ],
    "correct": [
      3
    ],
    "multi": false,
    "explanation": "A router aktív, éppen futó konfigurációja (running-config) a RAM-ban tárolódik, így áramtalanításkor elvész, ha nem mentjük. Az NVRAM a startup-configot, a Flash az operációs rendszert, a ROM pedig a rendszerindítót őrzi."
  },
  {
    "id": "ru-2022-30",
    "years": [
      2022
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Melyik alkalmazás - port páros helyes?",
    "options": [
      "ssh - 69",
      "ftp - 80",
      "smtp - 25",
      "http - 20"
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "Az SMTP levelezőküldő protokoll szabványos portszáma valóban a 25. Az SSH a 22-es (nem a 69-es, az TFTP), az FTP a 20/21-es, a HTTP pedig a 80-as portot használja."
  },
  {
    "id": "ru-2022-31",
    "years": [
      2022
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Melyik alhálózat szórási címe a 156.60.28.31 cím?",
    "options": [
      "156.60.28.16/28",
      "156.60.28.32/27",
      "156.60.28.0/24",
      "156.60.0.0/16"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "A 156.60.28.16/28 alhálózat blokkmérete 16, így címtartománya .16-tól .31-ig tart, tehát a 156.60.28.31 valóban ennek a szórási címe. A .32/27 a .32-.63 tartomány, a /24 szórása .255, a /16-é pedig .255.255."
  },
  {
    "id": "ru-2022-32",
    "years": [
      2022
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Hány host kaphat IP címet a 200.20.20.128/27-es hálózatban?",
    "options": [
      "30",
      "32",
      "164",
      "128"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "A /27 maszk 32 - 27 = 5 állomásbitet hagy, amiből 2^5 = 32 összes cím adódik. A hálózati (.128) és a szórási (.159) cím levonása után 30 host kaphat IP-címet."
  },
  {
    "id": "ru-2022-33",
    "years": [
      2022
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Az alábbiak közül a 168.100.100.20/26-os című állomás melyiknek nem küld közvetlen ARP kérést, ha kommunikálni szeretne vele?",
    "options": [
      "168.100.100.1",
      "168.100.100.32",
      "168.100.100.60",
      "168.100.100.68"
    ],
    "correct": [
      3
    ],
    "multi": false,
    "explanation": "A 168.100.100.20/26 állomás a 0-63 tartományú alhálózatban van (blokkméret 64). A .1, .32 és .60 ugyanebben a szegmensben található, ezért közvetlen ARP-t kapnak; a .68 már másik alhálózatban van, oda az alapértelmezett átjárón át küld csomagot."
  },
  {
    "id": "ru-2022-34",
    "years": [
      2022
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Mik jellemzők a normál hozzáférési listákra?",
    "options": [
      "Csak az irányítandó IP csomagok forráscímét képesek ellenőrizni.",
      "Forrás, célcím, protokoll és port egyeztetésére egyaránt képesek.",
      "Célhoz minél közelebbi router interfészhez célszerű rendelni.",
      "Forráshoz minél közelebbi interfészhez célszerű rendelni.",
      "Csak nevesített módon használhatóak."
    ],
    "correct": [
      0,
      2
    ],
    "multi": true,
    "explanation": "A normál (standard) ACL csak a csomagok forrás IP-címét képes vizsgálni, ezért a célhoz minél közelebbi interfészhez célszerű rendelni, hogy ne blokkoljon más irányú forgalmat. Célcím/port szűréshez kiterjesztett ACL kell, és számozva is használhatók."
  },
  {
    "id": "ru-2022-35",
    "years": [
      2022
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Melyik az a PDU, amelyik az OSI modell 1. rétegében található?",
    "options": [
      "csomag",
      "szegmens",
      "keret",
      "bitfolyam"
    ],
    "correct": [
      3
    ],
    "multi": false,
    "explanation": "Az OSI modell 1. (fizikai) rétegének adategysége (PDU) a bitfolyam. A 2. rétegé a keret, a 3. rétegé a csomag, a 4. rétegé pedig a szegmens (illetve UDP-nél datagram)."
  },
  {
    "id": "ru-2022-36",
    "years": [
      2022
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Melyik állítások igazak az optikai átvitelre vonatkozóan?",
    "options": [
      "Ugyanakkora távolság áthidalásakor általában drágább, mint a réz alapú átvitel.",
      "Érzékenyebb az RFI-re, mint a réz alapú átvitel.",
      "Érzékenyebb az EMI-re, mint a réz alapú átvitel.",
      "Nagyobb a maximális sávszélessége, mint a réz alapú átvitelé.",
      "Kisebb távolságokon használható jelerősítés nélkül, mint a réz alapú átvitel."
    ],
    "correct": [
      0,
      3
    ],
    "multi": true,
    "explanation": "Az optikai kábel fényjelekkel továbbít, így nagyobb a sávszélessége, nagyobb távolságot hidal át jelerősítés nélkül és immunis az EMI/RFI zavarokra, viszont ugyanazon a távolságon általában drágább a réznél."
  },
  {
    "id": "ru-2022-37",
    "years": [
      2022
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Melyik az a címzési mód, amely létezik az IPv4-ben, de az IPv6-ban nem? (2022)",
    "options": [
      "Unicast",
      "Anicast",
      "Multicast",
      "Broadcast"
    ],
    "correct": [
      3
    ],
    "multi": false,
    "explanation": "Az IPv6-ban megszűnt a broadcast (szórás) címzés a felesleges hálózati terhelés csökkentése érdekében; szerepét a célzottabb multicast vette át, míg az unicast és multicast mindkét verzióban létezik."
  },
  {
    "id": "ru-2022-38",
    "years": [
      2022
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Melyik fogalomhoz tartozik a következő meghatározás? Az Ethernet hálózatokban előforduló esemény, hogy két állomás egy időben ad. A különböző eszközöktől származó keretek találkoznak a fizikai közegen, és megsérülnek.",
    "options": [
      "torlódás",
      "hurok",
      "ütközés",
      "versenyhelyzet"
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "Ha megosztott Ethernet közegen két állomás egyszerre küld, a jelek összeadódnak és a keretek sérülnek: ezt nevezzük ütközésnek (collision), míg a torlódás sávszélesség- vagy puffertelítettséget jelent."
  },
  {
    "id": "ru-2022-39",
    "years": [
      2022
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Melyik fogalomhoz tartozik a következő meghatározás? Ebben az esetben a támadó a DNS -t használja az IP cím cseréjére, hamisítására.",
    "options": [
      "Denial of Service (DoS)",
      "DNS spoofing",
      "Address spoofing",
      "DNS Portscan"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "DNS spoofing (hamisítás) során a támadó meghamisított DNS-válaszokkal vagy gyorsítótár-mérgezéssel téves IP-címre irányítja a klienst; a DoS túlterhelés, a portscan nyitott portok keresése."
  },
  {
    "id": "ru-2022-40",
    "years": [
      2022
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Mik okozhatják az interfész következő állapotát? Serial0/0/0 is down, line protocol is down (disabled)",
    "options": [
      "rossz minőségű kábel",
      "lekapcsolt interfész a kapcsolat túloldalán",
      "eltérő beágyazási mód a kapcsolat két végén",
      "aktív shutdown parancs az interfészen"
    ],
    "correct": [
      0,
      1
    ],
    "multi": true,
    "explanation": "A hivatalos kulcs szerint a hibás kábel vagy a túloldali interfész lekapcsolása okozhatja, mert eltérő beágyazásnál maga az interfész up maradna (csak a line protocol esne le), a shutdown pedig administratively down állapotot adna. Megjegyzés: Cisco IOS-ban a disabled jelző jellemzően err-disabled állapotra utal."
  },
  {
    "id": "ru-2022-41",
    "years": [
      2022
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Milyen alrétegekre lehet osztani az adatkapcsolati réteget?",
    "options": [
      "DAT alréteg",
      "MAC alréteg",
      "LLC alréteg",
      "PHZ alréteg"
    ],
    "correct": [
      1,
      2
    ],
    "multi": true,
    "explanation": "Az IEEE 802 szabvány az adatkapcsolati (2.) réteget két alrétegre bontja: az LLC (Logical Link Control) a hálózati réteggel kommunikál, a MAC (Media Access Control) pedig a közeg-hozzáférést és a fizikai címzést végzi."
  },
  {
    "id": "ru-2022-42",
    "years": [
      2022
    ],
    "source": "exam",
    "topic": "Programozás és adatbázis-kezelés",
    "prompt": "Melyik SQL parancs készít egy book nevű táblát, a következő mezőkkel? (konyv_ID, szerzo, cim, kategoria, kiado, kiadev, ar)",
    "options": [
      "MAKE TABLE book ( konyv_ID TEXT, szerzo TEXT, cím TEXT, kategoria TEXT, kiado TEXT, kiadev INT, ar INT);",
      "CREATE TABLE book ( konyv_ID, szerzo, cím, kategoria, kiado, kiadev, ar);",
      "CREATE TABLE book ( konyv_ID TEXT, szerzo TEXT, cím TEXT, kategoria TEXT, kiado TEXT, kiadev INT, ar INT);",
      "CREATE TABLE konyv ( konyv_ID TEXT, szerzo TEXT, cím TEXT, kategoria TEXT, kiado TEXT, kiadev INT, ar INT);"
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "SQL-ben a táblalétrehozás parancsa a CREATE TABLE, és minden oszlopnál meg kell adni az adattípust is (TEXT, INT); a MAKE TABLE hibás kulcsszó, a konyv pedig nem a kért book táblanév."
  },
  {
    "id": "ru-2022-43",
    "years": [
      2022
    ],
    "source": "exam",
    "topic": "Programozás és adatbázis-kezelés",
    "prompt": "Melyik SQL parancs csökkenti az összes könyv árát 20% -al? Tábla: BOOK (konyv_ID, szerzo, cim, kategoria, kiado, kiadev, ar)",
    "options": [
      "UPDATE book SET ar=ar*0.8;",
      "UPDATE book SET ar=ar*0.2;",
      "ALTER TABLE book SET ar=ar*0.8;",
      "UPDATE book SET ar=ar*0.8 WHERE ar>1000;"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "A 20%-os csökkentés az eredeti ár 80%-át hagyja meg (ar*0.8), és WHERE feltétel nélkül az összes sorra lefut. A *0.2 80%-os árcsökkentést adna, az ALTER TABLE pedig szerkezetet, nem adatot módosít."
  },
  {
    "id": "ru-2022-44",
    "years": [
      2022
    ],
    "source": "exam",
    "topic": "Programozás és adatbázis-kezelés",
    "prompt": "Melyik SQL parancs törli a táblából az 1970 és 1975 között kiadott könyveket? tábla: BOOK (konyv_ID, szerzo, cim, kategoria, kiado, kiadev, ar)",
    "options": [
      "DELETE WHERE kiadev BETWEEN 1970 AND 1975;",
      "DELETE FROM book WHERE kiadev BETWEEN 1970 AND 1975;",
      "DROP * FROM book WHERE kiadev BETWEEN 1970 AND 1975;",
      "DROP book WHERE kiadev BETWEEN 1970 AND 1975;"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "Sorok törlésére a DELETE FROM táblanév WHERE feltétel parancs való, a BETWEEN pedig mindkét végpontot (1970, 1975) tartalmazza. A FROM nem hagyható el, a DROP pedig teljes táblát vagy objektumot töröl."
  },
  {
    "id": "ru-2022-45",
    "years": [
      2022
    ],
    "source": "exam",
    "topic": "Programozás és adatbázis-kezelés",
    "prompt": "Hogyan kérdezhetőek le a dolgozók nettó bérei, ha egy táblában csak a bruttó béreket és a levonások %-os értékét (pl.:33,5) tároljuk? (A nettó bért a bruttó bérből kapjuk meg a levonások után.)",
    "options": [
      "SELECT brutto-levonasok AS nettó FROM berek;",
      "SELECT brutto-brutto*levonasok AS nettó FROM berek;",
      "SELECT brutto-brutto*levonasok/100 AS nettó FROM berek;",
      "UPDATE berek SET brutto-brutto*levonasok/100 AS nettó;"
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "Mivel a levonasok oszlop százalékértéket tárol (pl. 33,5), a levonandó összeg brutto*levonasok/100, ezt a bruttóból kivonva kapjuk a nettót. Az UPDATE adatot módosít, nem lekérdez."
  },
  {
    "id": "ru-2022-46",
    "years": [
      2022
    ],
    "source": "exam",
    "topic": "Programozás és adatbázis-kezelés",
    "prompt": "Melyik vezérlési szerkezet általános alakja a következő? do { ciklusmag; } while (feltétel);",
    "options": [
      "számlálós ciklus",
      "növekményes ciklus",
      "hátultesztelős ciklus",
      "elöltesztelős ciklus"
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "A do { ... } while (feltétel); alakban a ciklusmag előbb végrehajtódik, és csak utána ellenőrződik a feltétel (hátultesztelős ciklus), így legalább egyszer biztosan lefut, szemben az elöltesztelős ciklussal."
  },
  {
    "id": "ru-2022-47",
    "years": [
      2022
    ],
    "source": "exam",
    "topic": "Programozás és adatbázis-kezelés",
    "prompt": "Melyik fogalomhoz tartozik a következő meghatározás? A magas szintű programozási nyelven írt programkódot lefordítja a számítógép számára értelmezhető formátumra.",
    "options": [
      "Assembler",
      "Compiler",
      "Linker",
      "Debugger"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "A compiler (fordítóprogram) a magas szintű forráskódot fordítja gépi kódra vagy tárgykódra. Az assembler assembly nyelvet fordít, a linker tárgykódokat szerkeszt össze, a debugger hibakereső eszköz."
  },
  {
    "id": "ru-2022-48",
    "years": [
      2022
    ],
    "source": "exam",
    "topic": "Programozás és adatbázis-kezelés",
    "prompt": "Mely kifejezések igazak az alábbiak közül?",
    "options": [
      "10101111B < 174D",
      "165D > A4H",
      "10111011B = BAH",
      "156D = 10011100B"
    ],
    "correct": [
      1,
      3
    ],
    "multi": true,
    "explanation": "Átváltva: 10101111B = 175 (nem kisebb 174-nél), A4H = 164 (165 > 164 igaz), 10111011B = 187 = BBH (nem BAH = 186), 10011100B = 128+16+8+4 = 156 (igaz)."
  },
  {
    "id": "ru-2022-49",
    "years": [
      2022
    ],
    "source": "exam",
    "topic": "Programozás és adatbázis-kezelés",
    "prompt": "Mi lesz a decimális eredmény, ha bitenkénti AND műveletet végzünk 8 biten a következő két számon? 145 AND 67",
    "options": [
      "1",
      "67",
      "145",
      "211"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "8 biten a 145 = 10010001, a 67 = 01000011. Bitenkénti AND művelettel csak a legalsó bit mindkettőben 1, így az eredmény 00000001 = 1 (a 211 az OR eredménye lenne)."
  },
  {
    "id": "ru-2022-50",
    "years": [
      2022
    ],
    "source": "exam",
    "topic": "Programozás és adatbázis-kezelés",
    "prompt": "Melyik adattípus biztosítja a leggazdaságosabb tárhelyfoglalást C# vagy Java programozási nyelv esetén egy magyarországi munkavállaló Ft-ban számított fizetésének eltárolására?",
    "options": [
      "short",
      "int",
      "long",
      "float"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "C#-ban és Javában a short (max. 32 767) túl kicsi a forintos fizetéshez, a long feleslegesen 64 bites, a float pedig kerekítési hibát okozhat. A 32 bites egész int pontos és gazdaságos."
  },
  {
    "id": "ru-2022-51",
    "years": [
      2022
    ],
    "source": "exam",
    "topic": "Programozás és adatbázis-kezelés",
    "prompt": "Melyik nem algoritmusjellemző az alábbiak közül?",
    "options": [
      "Végesség",
      "Meghatározottság",
      "Elvégezhetőség",
      "Egyszerűség"
    ],
    "correct": [
      3
    ],
    "multi": false,
    "explanation": "Az algoritmus klasszikus alapkövetelményei a végesség, a meghatározottság (egyértelműség) és az elvégezhetőség. Az egyszerűség kívánatos lehet, de nem formális algoritmusjellemző."
  },
  {
    "id": "ru-2022-52",
    "years": [
      2022
    ],
    "source": "exam",
    "topic": "Programozás és adatbázis-kezelés",
    "prompt": "Melyik nem OOP (objektum-orientált programozás) alapelv?",
    "options": [
      "Polimorfizmus",
      "Modularitás",
      "Egységbezárás",
      "Öröklés"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "Az OOP klasszikus alapelvei az egységbezárás, az öröklés és a polimorfizmus (kiegészítve az absztrakcióval). A modularitás általános programozási elv, nem kizárólag objektum-orientált sajátosság."
  },
  {
    "id": "ru-2022-53",
    "years": [
      2022
    ],
    "source": "exam",
    "topic": "Programozás és adatbázis-kezelés",
    "prompt": "Mit valósít meg a következő algoritmus? Ciklus I:=0-tól N-1-ig Ind:=I Ciklus J:=I+1-től N-ig Ha A[J]<A[Ind] Akkor Ind:=J Elágazás vége Ciklus vége Csere(A[I], A[Ind]) Ciklus vége",
    "options": [
      "Minimum-kiválasztásos rendezés",
      "Közvetlen kiválasztásos rendezés",
      "Buborékos rendezés",
      "Beillesztéses rendezés"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "A külső ciklus minden pozícióhoz megkeresi a hátralévő rész legkisebb elemének indexét (Ind), majd a belső ciklus végén egyszer cseréli A[I]-vel: ez a minimum-kiválasztásos rendezés."
  },
  {
    "id": "ru-2022-54",
    "years": [
      2022
    ],
    "source": "exam",
    "topic": "Programozás és adatbázis-kezelés",
    "prompt": "Mennyi lesz x és y értéke az alábbi programrészlet lefutásakor? int x=1, y=0; if (x > 2) { x = 2 * x; } else { y = 1; while (y<3) { x=x+1; y=y+1; } }",
    "options": [
      "x=4 és y=3",
      "x=3 és y=3",
      "x=2 és y=0",
      "x=3 és y=1"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "Mivel x=1 nem nagyobb 2-nél, az else ág fut le: y=1 lesz, majd a while (y<3) ciklus kétszer fut (először x=2, y=2, másodszor x=3, y=3), végül kilépéskor x=3 és y=3."
  },
  {
    "id": "ru-2022-55",
    "years": [
      2022
    ],
    "source": "exam",
    "topic": "Programozás és adatbázis-kezelés",
    "prompt": "Határozza meg az alábbi algoritmus eredményét! X:= 0 Y:= 1 Z:= 3 N:= Y K:= N + 2 Ciklus X:= X * N + 1 N:= N + 1 Ha N > 2 akkor K:= K - 1 amíg N <= Z Ciklus vége Ki: N, X, K",
    "options": [
      "N=2 X=0 K=4",
      "N=3 X=1 K=4",
      "N=4 X=10 K=1",
      "N=4 X=10 K=2"
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "Induláskor X=0, N=1, K=3, Z=3. Az 1. lépésben X=1, N=2, K=3; a 2.-ban X=3, N=3, K=2 (N>2 igaz); a 3.-ban X=10, N=4, K=1. Ekkor N<=3 hamis, így kilép: N=4, X=10, K=1."
  },
  {
    "id": "ru-2022-56",
    "years": [
      2022
    ],
    "source": "exam",
    "topic": "Programozás és adatbázis-kezelés",
    "prompt": "Melyik HTML taggel készíthetünk számozott listát?",
    "options": [
      "<ol>",
      "<list>",
      "<ul>",
      "<dl>"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "HTML-ben az <ol> (ordered list) hoz létre számozott, rendezett listát. Az <ul> számozatlan felsorolás, a <dl> definíciós lista, a <list> pedig nem szabványos HTML tag."
  },
  {
    "id": "ru-2022-57",
    "years": [
      2022
    ],
    "source": "exam",
    "topic": "Programozás és adatbázis-kezelés",
    "prompt": "Mire szolgál az űrlapoknál az <input type=\"reset\"> tag?",
    "options": [
      "Az űrlap elküldése gomb elhelyezésére.",
      "Az \"űrlap adatainak visszaállítása\" gomb elhelyezésére.",
      "A kiválasztó lista elhelyezésére.",
      "A weboldal elhagyására."
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "Az <input type=\"reset\"> egy olyan gombot jelenít meg, amely az űrlap összes mezőjét visszaállítja az alapértelmezett kezdőértékére. Az elküldést a type=\"submit\" végzi."
  },
  {
    "id": "ru-2022-58",
    "years": [
      2022
    ],
    "source": "exam",
    "topic": "Programozás és adatbázis-kezelés",
    "prompt": "Hogyan kell megadni a weboldal címét egy HTML állományban?",
    "options": [
      "<head> tag használatával, amelynek a <title> részen belül kell elhelyezkedni.",
      "<title> tag használatával, amelynek a <body> részen belül kell elhelyezkedni.",
      "<title> tag használatával, amelynek a <head> részen belül kell elhelyezkedni.",
      "<address> tag használatával, amelynek a <head> részen belül kell elhelyezkedni."
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "A dokumentum címét (amely a böngésző fülén jelenik meg) a <head> fejrészen belüli <title> elemmel kell megadni. A <body> a látható oldaltest, az <address> pedig elérhetőségekhez való."
  },
  {
    "id": "ru-2022-59",
    "years": [
      2022
    ],
    "source": "exam",
    "topic": "Programozás és adatbázis-kezelés",
    "prompt": "Mit végez el a következő CSS utasítás?.kiemel{text-decoration:underline;}",
    "options": [
      "A kiemel azonosítójú szöveget aláhúzza.",
      "A kiemel osztályú szöveget aláhúzza.",
      "Az összes szöveget aláhúzza.",
      "Hibás utasítás."
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "CSS-ben a pont (.) előtag osztály-szelektort (class=\"kiemel\") jelöl, az azonosítóhoz # kell. A text-decoration: underline szabály az érintett szövegeket aláhúzza."
  },
  {
    "id": "ru-2022-60",
    "years": [
      2022
    ],
    "source": "exam",
    "topic": "Programozás és adatbázis-kezelés",
    "prompt": "Melyik CSS utasítással állítható a teljes weboldal szövegszíne zöldre?",
    "options": [
      "body {text-color:green;}",
      "text {color:green;}",
      "body {color:green;}",
      "body {background-color:green;}"
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "A color öröklődő tulajdonság, így a body {color:green;} a teljes oldal szövegszínét zöldre állítja. A text-color érvénytelen, a text nem HTML-elem, a background-color pedig a háttérszínt módosítja."
  },
  {
    "id": "ru-2022-61",
    "years": [
      2022
    ],
    "source": "exam",
    "topic": "Programozás és adatbázis-kezelés",
    "prompt": "A HTML dokumentum melyik részében kell elhelyezni a külső CSS fájlra való hivatkozást?",
    "options": [
      "title",
      "head",
      "body",
      "style"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "A külső stíluslapot bekötő <link rel=\"stylesheet\" ...> elemet a HTML dokumentum <head> szakaszába kell tenni, hogy a böngésző a tartalom kirajzolása előtt betöltse a formázást."
  },
  {
    "id": "ru-2022-62",
    "years": [
      2022
    ],
    "source": "exam",
    "topic": "Programozás és adatbázis-kezelés",
    "prompt": "Milyen osztályok alkalmazásával lehet tárolóegységet létrehozni Bootstrap használata esetén? (2022)",
    "options": [
      ".area és.area fluid",
      ".container és.container-fluid",
      ".field és.field-liquid",
      ".style és.style-liguid"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "Bootstrapben a .container töréspontonként fix szélességű, reszponzív tárolót ad, a .container-fluid pedig mindig 100%-os szélességű. A többi megadott osztálynév nem létezik."
  },
  {
    "id": "ru-2022-63",
    "years": [
      2022
    ],
    "source": "exam",
    "topic": "Programozás és adatbázis-kezelés",
    "prompt": "Melyik két HTML-kód eredményez két oszlopos elrendezést, közepes méretű eszközön, a Bootstrap rácsrendszere alkalmazásával?",
    "options": [
      "<div class=\"col-xs-12 col-md-4 col-lg-3 \"> 1. </div>",
      "<div class=\"col-xs-12 col-md-2 col-lg-3 \"> 2. </div>",
      "<div class=\"col-xs-12 col-md-6 col-lg-4 \"> 3. </div>",
      "<div class=\"col-xs-12 col-md-6 col-lg-3 \"> 4. </div>"
    ],
    "correct": [
      2,
      3
    ],
    "multi": true,
    "explanation": "A Bootstrap 12 egységes rácsrendszerében két egyenlő oszlophoz közepes (md) képernyőn két col-md-6 osztály kell (6+6=12). A col-md-4 és col-md-2 együtt csak 6 egységet töltene ki."
  },
  {
    "id": "ru-2022-64",
    "years": [
      2022
    ],
    "source": "exam",
    "topic": "Programozás és adatbázis-kezelés",
    "prompt": "Hogyan lehet a proba.js nevű külső JavaScript fájlra hivatkozni HTML-ben?",
    "options": [
      "<script href=\"proba.js\">",
      "<script name=\"proba.js\">",
      "<script src=\"proba.js\">",
      "<javascript src=\"proba.js\">"
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "Külső JavaScript állományt a <script src=\"proba.js\"></script> szerkezettel csatolunk HTML-hez. A href és name attribútumok itt hibásak, a <javascript> pedig nem létező elem."
  },
  {
    "id": "ru-2022-65",
    "years": [
      2022
    ],
    "source": "exam",
    "topic": "Programozás és adatbázis-kezelés",
    "prompt": "Hogyan hívható meg egy függvény JavaScriptben?",
    "options": [
      "call myFunction()",
      "myFunction()",
      "call function myFunction()",
      "return myFunction()"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "JavaScriptben a függvény meghívásához elég a neve és a kerek zárójelpár (myFunction()), call kulcsszó nem kell. A return kulcsszó a függvényből való visszatérésre szolgál."
  },
  {
    "id": "ru-2022-66",
    "years": [
      2022
    ],
    "source": "exam",
    "topic": "Programozás és adatbázis-kezelés",
    "prompt": "Többen dolgoznak egy közös projekten. Az elkészült kód központi repository-ja a https://github.com/user/projekt1 címen érhető el. Jelenleg három branch van, vez, dev és release néven. Jelölje be az alábbiak közül az igaz állításokat!",
    "options": [
      "A repository helyi másolata a git copy https://github.com/user/projekt paranccsal készíthető el.",
      "A release branchre a git checkout release paranccsal lehet átváltani.",
      "A git commit paranccsal lehet a helyi változásokat a központi repositoryba feltölteni.",
      "A git pull paranccsal lehet a központi repositoryban levő változásokat letölteni."
    ],
    "correct": [
      1,
      3
    ],
    "multi": true,
    "explanation": "A git checkout release átvált a release ágra, a git pull pedig letölti a távoli tároló változásait. Klónozásra git clone való (nem git copy), feltöltésre pedig git push (a git commit csak helyben rögzít)."
  },
  {
    "id": "ru-2022-67",
    "years": [
      2022
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Jelölje az igaz állításokat a kapcsolatállapot alapú forgalomirányításra!",
    "options": [
      "A kezdeti elárasztás az LSA-kal csökkenti a hálózat teljesítményét.",
      "Nem támogatja a CIDR-t és a VLSM-et.",
      "A metrika alapjául sávszélességet használ.",
      "Kicsi a memória és processzorigénye.",
      "Megvalósítása olcsó és egyszerű."
    ],
    "correct": [
      0,
      2
    ],
    "multi": true,
    "explanation": "A kapcsolatállapot alapú protokollok (pl. OSPF) sávszélességen alapuló metrikát használnak, és kezdeti LSA-elárasztásuk terheli a hálózatot. Támogatják a VLSM/CIDR-t, de nagyobb a CPU- és memóriaigényük."
  },
  {
    "id": "ru-2022-68",
    "years": [
      2022
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Mit eredményez a következő parancs? Router(config-router)# no auto-summary",
    "options": [
      "Letiltja az összes útvonalat.",
      "Hibás parancs.",
      "Letiltja az automatikus útvonalösszegzést.",
      "Letiltja az összevont útvonalakat."
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "A no auto-summary parancs letiltja az osztályhatáron történő automatikus útvonalösszegzést (pl. RIPv2 és EIGRP esetén), így a nem összefüggő alhálózatok pontos maszkjukkal hirdetődnek."
  },
  {
    "id": "ru-2022-69",
    "years": [
      2022
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "OSPFv2 esetén milyen paranccsal konfigurálhat összevont útvonalat a hálózati rendszergazda, ha az area 100-ba tartozó 174.18.16.0/21, 174.18.24.0/22 és 174.18.28.0/22 hálózatokat összevontan szeretné hirdetni az area 0 irányába?",
    "options": [
      "R3(config-if)# ip ospf summary-address 174.18.8.0 0.0.7.255 area 100",
      "R3(config-rtr)# area 100 range 174.18.16.0 255.255.240.0",
      "R3(config-rtr)# area 100 summary 174.18.8.0 0.0.15.255",
      "R3(config-rtr)# area 0 range 174.18.16.0 255.255.240.0"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "A 174.18.16.0/21 (16-23), 174.18.24.0/22 (24-27) és 174.18.28.0/22 (28-31) hálózatok a 174.18.16.0/20 (maszk: 255.255.240.0) tartományban vonhatók össze; OSPFv2-ben ezt az area 100 range paranccsal adjuk meg a forrásterülethez."
  },
  {
    "id": "ru-2022-70",
    "years": [
      2022
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Mit eredményez a következő parancs az R4 forgalomirányítón? R4(config)#login block-for 300 attempts 3 within 60",
    "options": [
      "R4-re történő távoli bejelentkezéskor, ha egy felhasználó egy percen belül 3-szor hibásan jelentkezik be, akkor a távoli bejelentkezés mindenki számára 5 percig zárolva lesz.",
      "R4-re történő távoli bejelentkezéskor, ha egy felhasználó egy percen belül 3-szor hibásan jelentkezik be, akkor az ő távoli bejelentkezése 5 percig zárolva lesz.",
      "R4-re történő konzol vonali bejelentkezéskor, ha egy felhasználó egy percen belül 3- szor hibásan jelentkezik be, akkor az ő konzol vonali bejelentkezése 5 percig zárolva lesz.",
      "R4-re történő konzol vonali bejelentkezéskor, ha egy felhasználó egy percen belül 3- szor hibásan jelentkezik be, akkor a konzol vonali bejelentkezés mindenki számára 5 percig zárolva lesz."
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "A login block-for 300 attempts 3 within 60 parancs a távoli bejelentkezéseket (VTY) védi: 60 másodpercen belüli 3 hibás kísérlet esetén 300 másodpercre (5 percre) minden távoli bejelentkezést blokkol."
  },
  {
    "id": "ru-2022-71",
    "years": [
      2022
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Jelölje meg a távolságvektor alapú irányító protokollokat!",
    "options": [
      "RIP",
      "IS-IS",
      "OSPF",
      "OSPFv2",
      "RIPv2"
    ],
    "correct": [
      0,
      4
    ],
    "multi": true,
    "explanation": "A RIP és a RIPv2 klasszikus távolságvektor alapú irányító protokollok (ugrásszám metrikával). Az OSPF, az OSPFv2 és az IS-IS kapcsolatállapot alapú (link-state) protokollok."
  },
  {
    "id": "ru-2022-72",
    "years": [
      2022
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Mit eredményez a következő parancs? (config-if)#ip ospf cost 80",
    "options": [
      "Az interfész adminisztratív távolságát 80-ra állítja.",
      "Hibás parancs.",
      "Az interfész költségértékét 80-ra állítja.",
      "Az interfész prioritását 80-ra állítja."
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "Az interfész módban kiadott ip ospf cost 80 közvetlenül 80-ra állítja az adott interfész OSPF költségét (metrikáját), felülírva a sávszélességből számított alapértéket."
  },
  {
    "id": "ru-2022-73",
    "years": [
      2022
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Melyik parancs szolgál a routeren nevesített hozzáférési lista készítésére?",
    "options": [
      "ip access-list",
      "name access-list",
      "host access-list",
      "config ip access-list"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "Cisco IOS-ban a nevesített hozzáférési listák globális konfigurációs módban az ip access-list (standard vagy extended) paranccsal hozhatók létre; a többi alak érvénytelen."
  },
  {
    "id": "ru-2022-74",
    "years": [
      2022
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Melyik paranccsal engedélyezhető a Frame Relay beágyazás a routeren?",
    "options": [
      "enable frame-relay",
      "start frame-relay",
      "router frame-relay",
      "encapsulation frame-relay"
    ],
    "correct": [
      3
    ],
    "multi": false,
    "explanation": "Soros interfészen az encapsulation frame-relay parancs állítja át a 2. rétegbeli beágyazást Frame Relay-re (az alapértelmezett HDLC helyett)."
  },
  {
    "id": "ru-2022-75",
    "years": [
      2022
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Windows operációs rendszerben mit jelenít meg az ipconfig /all parancs?",
    "options": [
      "Csak a TCP/IP protokollhoz kötött adapterek IP-címét, alhálózati maszkját és alapértelmezett átjáróját jeleníti meg.",
      "Megjeleníti a TCP/IP protokoll valamennyi aktuális konfigurációs értékét, így az IP-címet, az alhálózati maszkot, az alapértelmezett átjárót, valamint a WINS és a DNS szolgáltatás beállításait.",
      "Megjeleníti a parancshoz tartozó teljes súgóüzenetet.",
      "A TCP/IP protokollhoz kötött adapterek IP-címét, alhálózati maszkját."
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "Windows alatt az ipconfig /all a teljes hálózati konfigurációt megjeleníti: az IP-cím, maszk és átjáró mellett a MAC-címet, a DHCP-, DNS- és WINS-beállításokat is."
  },
  {
    "id": "ru-2022-76",
    "years": [
      2022
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Windows operációs rendszerben melyik parancs szolgál az adapter IP címének felszabadítására?",
    "options": [
      "ipconfig/all",
      "ipconfig/release",
      "ipconfig/new",
      "ipconfig/renew"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "Az ipconfig /release felszabadítja (visszaadja) a DHCP-kiszolgálótól kapott IP-címet. A /renew új címet kér vagy hosszabbít, az /all kiírja a részleteket, a /new pedig nem létező kapcsoló."
  },
  {
    "id": "ru-2022-77",
    "years": [
      2022
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Melyik parancs szolgál a routeren a hozzáférési lista törlésére?",
    "options": [
      "no access-list",
      "disable access-list",
      "reset access-list",
      "delete acces-list"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "Cisco routeren egy számozott hozzáférési lista a no access-list <szám> paranccsal törölhető; a disable, reset és elírt delete acces-list alakok nem működnek."
  },
  {
    "id": "ru-2022-78",
    "years": [
      2022
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Melyik paranccsal ellenőrizhető, hogy az OSPFv3 hello és dead intervallumok azonosak- e a routerek között?",
    "options": [
      "show ipv6 ospf",
      "show ipv6 ospf neighbor",
      "show ipv6 protocols",
      "show ipv6 ospf interface"
    ],
    "correct": [
      3
    ],
    "multi": false,
    "explanation": "OSPFv3 esetén az interfészhez tartozó Hello és Dead időzítők a show ipv6 ospf interface paranccsal ellenőrizhetők. A neighbor csak a szomszédállapotokat, a protocols pedig a folyamatokat listázza."
  },
  {
    "id": "ru-2022-79",
    "years": [
      2022
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Melyik DHCP IPv4 üzenet tartalmazza a következő információkat? Destination address: 255.255.255.255 Client IPv4 address: 0.0.0.0 Default gateway address: 0.0.0.0 Subnet mask: 0.0.0.0",
    "options": [
      "DHCPACK",
      "DHCPDISCOVER",
      "DHCPOFFER",
      "DHCPREQUEST"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "A kliens még nem rendelkezik IP-címmel (0.0.0.0), ezért 255.255.255.255 szórási címre küldött DHCPDISCOVER üzenettel keres DHCP-kiszolgálót a helyi hálózaton."
  },
  {
    "id": "ru-2022-80",
    "years": [
      2022
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Az SW1 és az SW2 kapcsolók közötti EtherChannel kapcsolat konfigurálásakor az SW1 (config-if-range) # channel-group 1 mode auto parancs után melyik parancsot kell használni az SW2-n az EtherChannel engedélyezéséhez?",
    "options": [
      "SW2(config-if-range)# channel-group 1 mode passive",
      "SW2(config-if-range)# channel-group 1 mode desirable",
      "SW2(config-if-range)# channel-group 1 mode active on",
      "SW2(config-if-range)# channel-group 1 mode active"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "A channel-group 1 mode auto a Cisco PAgP protokollt kapcsolja be passzív állapotban; az EtherChannel létrejöttéhez a másik végnek aktívan kezdeményeznie kell (mode desirable). Az active/passive LACP módok, így nem kompatibilisek."
  },
  {
    "id": "ru-2022-81",
    "years": [
      2022
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Egy 000B.5182.7E52 fizikai című kliens PC EUI-64 módszer használatával generál magának IPv6 link-local címet. Mi lesz a generált link-local cím?",
    "options": [
      "FE80::020A:51FF:FE82:7E52",
      "FE80::020B:51FF:FE82:7E52",
      "FE80::020B:51EF:FE82:7E52",
      "FE80::020B:51FF:EE82:7E52"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "EUI-64 módszernél a 000B.5182.7E52 MAC-cím közepére FFFE kerül (000B:51FF:FE82:7E52), majd a 7. (U/L) bit invertálásával az első bájt 00-ból 02 lesz: FE80::020B:51FF:FE82:7E52."
  },
  {
    "id": "ru-2022-82",
    "years": [
      2022
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Mely állítások igazak az EIGRP protokollra?",
    "options": [
      "Összetett mértéket használ, mely elsősorban a sávszélességen és a késleltetésen alapszik.",
      "Az útvonalak adminisztratív távolsága nagyobb, mint RIP esetén.",
      "Ha egy forgalomirányító ugyanahhoz a célhálózathoz EIGRP és RIP útvonalat is ismer, akkor az EIGRP-től származót fogja választani.",
      "Maximális ugrásszáma 15.",
      "A többi távolságvektor alapú irányító protokollhoz hasonlóan az EIGRP is elküldi a teljes irányítótáblájának tartalmát a frissítésekben.",
      "Az EIGRP több táblát tart fenn a frissítési információk tárolására és a gyors konvergencia biztosításához."
    ],
    "correct": [
      0,
      2,
      5
    ],
    "multi": true,
    "explanation": "Az EIGRP sávszélességen és késleltetésen alapuló összetett metrikát használ, kisebb az AD-je (90/170), mint a RIP-nek (120), így azt preferálja, és három táblát tart fenn (szomszéd, topológiai, irányító). Csak részleges frissítéseket küld, alapértelmezett max. ugrásszáma 100."
  },
  {
    "id": "ru-2022-84",
    "years": [
      2022
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Melyik állítások igazak a WAN-ok hitelesítési protokolljaival kapcsolatban?",
    "options": [
      "A PAP biztonságosabb hitelesítési folyamat, mint a CHAP.",
      "A CHAP a kihívó üzenetek értékének megváltoztatásával biztosít védelmet a visszajátszásos támadásokkal szemben.",
      "A PAP nyílt szöveges formátumban egymás után ismételve mindaddig elküldi a hálózaton a felhasználónév/jelszó párt, míg nyugta nem érkezik a hitelesítésről vagy le nem zárul a kapcsolat.",
      "A CHAP kétfázisú (kétutas, két üzenetből álló) kézfogást használ a felhasználói név és a jelszó elküldéséhez.",
      "CHAP esetén a hívott eszköz felel a hitelesítés gyakoriságának szabályozásáért és ütemezéséért.",
      "CHAP esetén, ha a távoli állomás hitelesítése megtörtént, az a továbbiakban nem lesz újra ellenőrizve."
    ],
    "correct": [
      1,
      2,
      4
    ],
    "multi": true,
    "explanation": "A CHAP változó kihívóüzenetekkel véd a visszajátszás ellen, és a hívott fél ütemezi az ismételt hitelesítést háromutas kézfogással. A PAP ezzel szemben nyílt szövegben ismételten küldi a jelszót."
  },
  {
    "id": "ru-2022-85",
    "years": [
      2022
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Melyik belső forgalomirányító protokoll használatos IPv6 esetén?",
    "options": [
      "OSPFv2",
      "OSPFv3",
      "RIP",
      "RIP2"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "Az IPv6 hálózatok belső forgalomirányítására az OSPFv3 szolgál (RIP esetén a RIPng lenne). Az OSPFv2, a RIP és a RIPv2 csak IPv4-et támogat."
  },
  {
    "id": "ru-2022-86",
    "years": [
      2022
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Mit eredményeznek a következő parancsok? Switch(config)#int vlan 1 Switch(config-if)#ip address 10.0.0.1 255.0.0.0 Switch(config-if)#no shut",
    "options": [
      "Felügyeleti IP-címet ad a kapcsolónak.",
      "VLAN-t állít be a kapcsolón.",
      "IP címet ad a kapcsoló soros interfészének.",
      "Portot rendel adott VLAN-hoz."
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "A 2. rétegbeli kapcsolón a VLAN 1 virtuális interfész (SVI) IP-címének megadása és engedélyezése felügyeleti IP-címet biztosít a kapcsoló távoli eléréséhez (pl. SSH vagy Telnet)."
  },
  {
    "id": "ru-2022-87",
    "years": [
      2022
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Mit eredményeznek a következő parancsok? (config)#interface Serial 0 (config-if)#ip access-group 1 out",
    "options": [
      "Kikapcsolja a kimenő interfészt.",
      "Az ACL-t kimenő interfészhez rendeli.",
      "Az ACL-t bemenő interfészhez rendeli.",
      "Az ACL-t nevesíti."
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "Az interfészen kiadott ip access-group 1 out parancs az 1-es hozzáférési listát a kimenő forgalom szűrésére rendeli hozzá a Serial 0 interfészhez (bejövőhöz in kell)."
  },
  {
    "id": "ru-2022-88",
    "years": [
      2022
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Általában milyen szolgáltatásokat nyújtanak a hálózati forgalomfigyelő programok? (pl.: Wireshark)",
    "options": [
      "Segítenek a hálózati problémák felderítésében.",
      "Megakadályozzák a külső behatolást.",
      "Segítenek a biztonsági rések felderítésében.",
      "Alkalmasak a hálózatok konfigurálására.",
      "Figyelmeztetnek a külső behatolásra.",
      "A forgalmi adatok elmenthetők és betölthetők."
    ],
    "correct": [
      0,
      2,
      5
    ],
    "multi": true,
    "explanation": "A forgalomfigyelő (sniffer) programok, mint a Wireshark, segítik a hálózati hibák és biztonsági rések feltárását, és a rögzített forgalom menthető/visszatölthető. Passzív eszközként nem tiltanak behatolást és nem konfigurálnak hálózatot."
  },
  {
    "id": "ru-2022-89",
    "years": [
      2022
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Melyik állítások igazak a NAT-ra (hálózati címfordítás) vonatkozóan?",
    "options": [
      "Egy hálózati címeket cserélő/fordító/virtualizáló protokoll.",
      "Több privát cím nem kaphatja ugyanazt a globális címet.",
      "Fordítás miatt lassul a forgalom.",
      "Nem befolyásolja az IPv4 címtér bővíthetőségét.",
      "Védhet a külső elérés ellen.",
      "Mindig egyetlen belső helyi címhez rendel egyetlen globális vagy nyilvános címet."
    ],
    "correct": [
      0,
      2,
      4
    ],
    "multi": true,
    "explanation": "A NAT hálózati címeket fordít le, ami némi feldolgozási többletköltség (lassulás) mellett elrejti a belső címeket, csökkentve a közvetlen külső elérhetőséget. PAT használatakor több privát cím osztozhat egy globális címen."
  },
  {
    "id": "ru-2022-90",
    "years": [
      2022
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Mi lesz a hatása a következő ACL-nek? (config)#access-list 100 deny tcp 196.210.0.0 0.0.255.255 0.0.0.0 0.0.0.0 eq 80 (config) #access-list 100 permit ip any any",
    "options": [
      "Engedélyezi a 196.210.0.0/16 hálózat felől a HTTP (80-as port) kéréseket bármilyen célhálózat felé.",
      "Engedélyezi a 196.210.0.0/16 hálózat felé a HTTP (80-as port) kéréseket bármilyen célhálózat felől.",
      "Tiltja a 196.210.0.0/16 hálózat felől a HTTP (80-as port) kéréseket bármilyen célhálózat felé.",
      "Tiltja a 196.210.0.0/16 hálózat felé a HTTP (80-as port) kéréseket bármilyen célhálózat felől."
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "A deny tcp sor a 196.210.0.0/16 (wildcard 0.0.255.255) felől tiltja a 80-as (HTTP) portú TCP-kéréseket, a permit ip any any pedig minden mást engedélyez. Megjegyzés: Cisco IOS-ban a 0.0.0.0 0.0.0.0 pontos egyezést jelent, de a feladat készítője célként bármilyen hálózatot (any) értett."
  },
  {
    "id": "ru-2022-91",
    "years": [
      2022
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Milyen parancsokat kell kiadni az R10 routeren OSPFv3 protokoll konfigurálása esetén ahhoz, hogy a forgalomirányító a Gi0/0 interfészéhez csatlakozó hálózatot hirdesse?",
    "options": [
      "R10(config)# interface GigabitEthernet 0/0 R10(config-if)# ipv6 ospf network area 0",
      "R10(config)# interface GigabitEthernet 0/0 R10(config-if)# ipv6 ospf 3 area 0",
      "R10(config)# router ospf 3 R10(config-if)# ipv4 ospf 3 area 0",
      "R10(config)# interface GigabitEthernet 0/0 R10(config-if)# ipv4 ospf 3 area 0"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "OSPFv3-ban a hálózatokat közvetlenül az interfészen engedélyezzük az ipv6 ospf <process-id> area <area-id> paranccsal (itt: ipv6 ospf 3 area 0)."
  },
  {
    "id": "ru-2022-92",
    "years": [
      2022
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Egy kapcsoló trönk módúra állított portján VLAN-okat szeretnénk átengedni. Az alábbi parancsok beírása után melyek lesznek az átengedett VLAN-ok? Switch(config-if)#switchport trunk allowed vlan 1 Switch(config-if)#switchport trunk allowed vlan 2 Switch(config-if)#switchport trunk allowed vlan 3,4 Switch(config-if)#switchport trunk allowed vlan 5 Switch(config-if)#switchport trunk allowed vlan add 6",
    "options": [
      "vlan1,2,3,4,5,6",
      "vlan 5",
      "vlan 3,4",
      "vlan 6",
      "vlan 5,6"
    ],
    "correct": [
      4
    ],
    "multi": false,
    "explanation": "Az add kulcsszó nélküli switchport trunk allowed vlan parancsok minden alkalommal felülírják a korábbi listát, így az 5-ös beállítás után csak az 5 maradt; az add 6 ezt egészíti ki vlan 5,6-ra."
  },
  {
    "id": "ru-2022-93",
    "years": [
      2022
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Mit eredményeznek a következő parancsok? (config)#interface serial 0 (config-if)#ip nat outside",
    "options": [
      "NAT szabály megadása az interfészen.",
      "A külső oldalhoz tartozó interfész megjelölése NAT-oláshoz.",
      "A belső oldalhoz tartozó interfész megjelölése NAT-oláshoz.",
      "ACL szabály az engedélyezni kívánt külső hálózatok NAT-olásához."
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "Az ip nat outside parancs jelöli ki a külső (nyilvános, pl. internet felőli) hálózatra néző interfészt a NAT-fordításhoz; a belső oldalon az ip nat inside kell."
  },
  {
    "id": "ru-2022-94",
    "years": [
      2022
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Melyik esetben ajánlott a statikus NAT használata?",
    "options": [
      "Ha nem szeretnénk foglalkozni a belső és külső interfészek beállításával.",
      "Ha azt szeretnénk elérni, hogy az egyes hostok ne legyenek közvetlenül elérhetőek a külső hálózatból.",
      "Ha azt szeretnénk elérni, hogy a nyilvános hálózaton levő állomások egy magánhálózaton levő kiválasztott állomásokhoz csatlakozzanak.",
      "Ha statikus IP-címzést szeretnénk használni."
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "Statikus NAT akkor ajánlott, ha egy belső magánhálózati állomásnak (pl. webszervernek) állandó 1:1 leképezéssel kívülről is elérhetőnek kell lennie egy rögzített nyilvános IP-címen."
  },
  {
    "id": "ru-2022-95",
    "years": [
      2022
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Hány másodperccel ezelőtt került kiküldésre a „hello” üzenet az alábbi beállítás mellett az adott interfészen? Internet address is 10.10.10.6/30, Area 0 Process ID 4, Router ID 7.7.7.7, Network Type POINT-TO- POINT, Cost: 64 Transmit Delay is 1 sec, State POINT-TO-POINT, Priority 0 No designated router on this network No backup designated router on this network Timer intervals configured, Hello 10, Dead 40, Wait 40, Retransmit 5 Hello due in 00:00:05 Index 1/1, flood queue length 0 Next Ox0(0)/0x0(0) Last flood scan length is 1, maximum is 1 Last flood scan time is 0 msec, maximum is 0 msec Suppress hello for 0 neighbor(s) Simple password authentication enabled",
    "options": [
      "4",
      "5",
      "10",
      "40"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "A kimenet szerint a Hello időzítő 10 másodperc, a következő csomag pedig 5 másodperc múlva esedékes (Hello due in 00:00:05), így az előző 10 - 5 = 5 másodperce került elküldésre."
  },
  {
    "id": "ru-2022-96",
    "years": [
      2022
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Melyik fogalomhoz tartozik a következő meghatározás? Továbbfejlesztett belső átjáró forgalomirányítási protokoll. Kitűnő konvergenciát és hatékony működést biztosít, valamint kombinálja a távolságvektor alapú és a kapcsolatállapot alapú protokollok előnyeit.",
    "options": [
      "EIGRP",
      "IGRP",
      "RIP",
      "OSPF"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "Az EIGRP (Enhanced Interior Gateway Routing Protocol) gyors DUAL-alapú konvergenciával ötvözi a távolságvektor- és kapcsolatállapot-protokollok előnyeit."
  },
  {
    "id": "ru-2022-97",
    "years": [
      2022
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Melyik fogalomhoz tartozik a következő meghatározás? Hálózati eszközök egy olyan csoportja, aminek tagjai úgy kommunikálnak, mintha ugyanabba a szórási tartományba tartoznának, fizikai elhelyezkedésüktől függetlenül.",
    "options": [
      "WLAN",
      "VNN",
      "VPN",
      "VLAN"
    ],
    "correct": [
      3
    ],
    "multi": false,
    "explanation": "A VLAN (virtuális helyi hálózat) egyetlen szórási tartományba csoportosítja a hálózati eszközöket fizikai elhelyezkedésüktől függetlenül, logikai szegmentációt valósítva meg."
  },
  {
    "id": "ru-2022-98",
    "years": [
      2022
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Az alábbi állítások közül melyik igaz a link aggregációra?",
    "options": [
      "Különböző sebességű portok is részt vehetnek benne.",
      "Maximum két port vehet részt benne.",
      "Mindkét kapcsolón ugyanazon számú (jelölésű) portokat kell alkalmazni.",
      "Harmadik rétegű kapcsolókon is alkalmazható."
    ],
    "correct": [
      3
    ],
    "multi": false,
    "explanation": "Link aggregáció (EtherChannel) harmadik rétegű (L3) kapcsolókon is létrehozható. A tagportoknak azonos sebességűnek kell lenniük, kettőnél több port is összefogható, és a portszámoknak nem kell egyezniük a két végén."
  },
  {
    "id": "ru-2022-99",
    "years": [
      2022
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Az alábbiak közül mely hitelesítéseket támogatja a PPP protokoll?",
    "options": [
      "WPA",
      "PAP",
      "CHAP",
      "MD5"
    ],
    "correct": [
      1,
      2
    ],
    "multi": true,
    "explanation": "A PPP két szabványos hitelesítési protokollt támogat: a nyílt szövegű PAP-ot és a biztonságosabb, kihívásalapú CHAP-ot. A WPA Wi-Fi biztonság, az MD5 pedig hash algoritmus."
  },
  {
    "id": "ru-2022-100",
    "years": [
      2022
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Milyen két esetben adhat megoldást egy VPN?",
    "options": [
      "Egy dolgozó külföldről szeretne csatlakozni a vállalat hálózatához.",
      "Egy dolgozó interneteléréshez szeretne jutni a munkahelyén.",
      "Két telephely közötti biztonságos kapcsolat kiépítése az interneten keresztül.",
      "Otthoni hálózat kialakítása esetén."
    ],
    "correct": [
      0,
      2
    ],
    "multi": true,
    "explanation": "A VPN biztonságos, titkosított alagutat nyújt távoli dolgozóknak (remote-access VPN) és telephelyek közötti internetes összekötésre (site-to-site VPN). Egyszerű interneteléréshez vagy otthoni LAN-hoz nem szükséges."
  },
  {
    "id": "ru-2020-1",
    "years": [
      2020
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Mire igaz a következő állítás: UV fénnyel törölhető, újraírható, módosítani nem lehet, csak a teljes tartalom törölhető?",
    "options": [
      "PROM",
      "CMOS-ROM",
      "EPROM",
      "EEPROM",
      "ROM"
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "Az EPROM (Erasable Programmable ROM) kvarcüveg ablakon keresztül UV-fénnyel csak teljes egészében törölhető, majd újraírható. A PROM csak egyszer írható, az EEPROM viszont elektromosan, akár bájtonként törölhető."
  },
  {
    "id": "ru-2020-2",
    "years": [
      2020
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Milyen szerepet lát el a BIOS a számítógép működésében?",
    "options": [
      "Lehetővé teszi a számítógép számára a hálózathoz való csatlakozást",
      "Ideiglenes adattárolást biztosít a CPU számára",
      "Ellenőrzi az összes belső összetevőt",
      "Grafikus képességeit kínálja játékok és alkalmazások számára"
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "A BIOS bekapcsoláskor a POST önteszttel ellenőrzi és inicializálja a belső hardverelemeket, mielőtt elindítaná a rendszerbetöltőt. Nem hálózati, tároló- vagy grafikus alrendszer."
  },
  {
    "id": "ru-2020-3",
    "years": [
      2020
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Mekkora az USB 3.1-es szabvány maximális átviteli sebessége?",
    "options": [
      "5 Gbit/s",
      "10 Gbit/s",
      "20 Gbit/s",
      "40 Gbit/s"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "Az USB 3.1 (Gen 2, SuperSpeed+) maximális átviteli sebessége 10 Gbit/s. Az 5 Gbit/s az USB 3.0 (3.1 Gen 1), a 20 Gbit/s az USB 3.2 Gen 2x2, a 40 Gbit/s az USB4 szabványé."
  },
  {
    "id": "ru-2020-4",
    "years": [
      2020
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "A TCP/IP modell mely rétegében működik az UDP protokoll?",
    "options": [
      "Hálózat elérési réteg",
      "Alkalmazási réteg",
      "Szállítási réteg",
      "Hálózati réteg"
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "Az UDP (a TCP-hez hasonlóan) a TCP/IP modell szállítási (transport) rétegében működik; összeköttetés nélküli, alacsony késleltetésű protokollt ad portszámos címzéssel."
  },
  {
    "id": "ru-2020-5",
    "years": [
      2020
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Melyik archiválási stratégiára jellemző, hogy csak a legutóbbi teljes mentés óta megváltozott adatok kerülnek mentésre?",
    "options": [
      "Pillanatkép/visszaállítási pont készítése",
      "Növekményes biztonsági mentés",
      "Különbségi biztonsági mentés",
      "Normál biztonsági mentés"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "A hivatalos kulcs a növekményes mentést jelöli, de fontos pontosítás, hogy a tankönyvi fogalomrendszerben a legutóbbi teljes mentés óta történt változásokat a különbségi (differenciális) mentés menti, míg a növekményes az utolsó bármilyen mentés óta bekövetkezetteket."
  },
  {
    "id": "ru-2020-6",
    "years": [
      2020
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Mi jellemzi a vékony klienseket? (2020)",
    "options": [
      "Egyidejűleg több operációs rendszert futtathatnak",
      "Nagy méretű háttértároló szükséges a működésükhöz",
      "Hálózati kapcsolatot igényelnek a tároló- és processzorforrások eléréséhez",
      "Minden feladatot helyileg végeznek"
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "A vékony kliens minimális helyi hardverrel rendelkezik, ezért folyamatos hálózati kapcsolatot igényel, hogy a szerveren lévő processzor-, alkalmazás- és tárolóerőforrásokat elérje."
  },
  {
    "id": "ru-2020-7",
    "years": [
      2020
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Mit jelent a következő mozaikszó: GUI?",
    "options": [
      "Parancssoros felhasználói felület",
      "Ikonvezérelt grafikus felhasználói felület",
      "Grafikus felhasználói felület"
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "A GUI a Graphical User Interface (grafikus felhasználói felület) mozaikszava, amely ablakos, vizuális kezelőfelületet jelöl a parancssoros (CLI) helyett."
  },
  {
    "id": "ru-2020-8",
    "years": [
      2020
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Milyen kábellel csatlakoztathatunk monitort a számítógéphez? (2020)",
    "options": [
      "HDMI",
      "Firewire",
      "PS2",
      "USB"
    ],
    "correct": [
      0,
      3
    ],
    "multi": true,
    "explanation": "A HDMI közvetlen digitális kép- és hangcsatlakozó, az USB pedig (főleg USB-C DisplayPort Alt Mode vagy videoadapter útján) szintén használható monitor csatlakoztatására; a PS/2 és a FireWire nem videocsatoló."
  },
  {
    "id": "ru-2020-9",
    "years": [
      2020
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Windows operációs rendszerben milyen szolgáltatás segítségével tudjuk a partíció méretét, illetve a meghajtó betűjel hozzárendelés megváltoztatni?",
    "options": [
      "Lemezkezelés",
      "Eszközkezelő",
      "Alkalmazások és szolgáltatások",
      "Számítógép-kezelés"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "Windowsban a Lemezkezelés (diskmgmt.msc) eszközzel módosítható a partíciók mérete és a meghajtóbetűjel; az Eszközkezelő hardverillesztők kezelésére való."
  },
  {
    "id": "ru-2020-10",
    "years": [
      2020
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Melyik Cloud computing lehetőség biztosítja a hálózati hardverek használatát adott vállalat számára?",
    "options": [
      "IaaS",
      "SaaS",
      "WaaS",
      "BaaS"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "Az IaaS (Infrastructure as a Service) felhőmodell virtuális hardvert, szervereket és hálózati infrastruktúrát bocsát a vállalat rendelkezésére; a SaaS kész alkalmazást ad."
  },
  {
    "id": "ru-2020-11",
    "years": [
      2020
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Melyik RAID kialakításnál nem tárolódik a teljes hibajavító kód csak egy lemeznyi paritásinformáció?",
    "options": [
      "RAID1",
      "RAID2",
      "RAID3",
      "RAID5"
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "A RAID 3 dedikált paritáslemezen csupán egy lemeznyi paritásinformációt tárol (a RAID 2 Hamming-kóddal több hibajavító lemezt igényel, a RAID 1 tükröz, a RAID 5 pedig elosztott paritást alkalmaz)."
  },
  {
    "id": "ru-2020-12",
    "years": [
      2020
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Hogyan lehet elsődlegesen megakadályozni, hogy illetéktelenek hozzáférjenek a számítógépen tárolt adatainkhoz?",
    "options": [
      "Vírusírtó program használatával",
      "Megfelelő tűzfal beállításokkal",
      "Biztonsági központ beállításaival",
      "Egyéb biztonsági szoftver telepítésével"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "Az illetéktelen hálózati hozzáférést elsődlegesen szabályalapú tűzfallal lehet megakadályozni. A vírusirtó kártevők ellen véd, de nem szűri a hálózati porteléréseket."
  },
  {
    "id": "ru-2020-13",
    "years": [
      2020
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Virtuális gépek futtatásához az alábbiak közül, mely hardver komponens megfelelő megválasztása a legfontosabb?",
    "options": [
      "HDD típusa",
      "Videókártya típusa",
      "CPU típusa",
      "Alaplap"
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "Virtuális gépek futtatásánál a CPU a legmeghatározóbb komponens, mert támogatnia kell a hardveres virtualizációt (pl. Intel VT-x, AMD-V) és elegendő magszámmal kell rendelkeznie."
  },
  {
    "id": "ru-2020-14",
    "years": [
      2020
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Melyik billentyű vagy billentyűkombináció lenyomásával léphetünk be a BIOS-ba leggyakrabban? (2020)",
    "options": [
      "Shift-Del",
      "F8",
      "F6",
      "F2"
    ],
    "correct": [
      3
    ],
    "multi": false,
    "explanation": "A BIOS/UEFI beállításaiba a legelterjedtebben az F2 (valamint sok asztali gépnél a Del) billentyűvel léphetünk be. Az F8 hagyományosan a Windows speciális indítási menüjét hívja elő."
  },
  {
    "id": "ru-2020-15",
    "years": [
      2020
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Operációs rendszer telepítése előtt milyen előzetes beállítást szükséges elvégezni a BIOS-ban? (2020)",
    "options": [
      "Boot sorrend beállítása",
      "Rendszer idő- és dátum beállítása",
      "Power management beállítások"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "Operációs rendszer telepítése előtt a BIOS-ban a boot (rendszerindítási) sorrendet kell beállítani, hogy a gép a telepítőmédiáról (pl. USB vagy optikai meghajtó) induljon el."
  },
  {
    "id": "ru-2020-16",
    "years": [
      2020
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Az operációs rendszer lassú indulása, valamint a programok lassú betöltése esetén milyen karbantartó tevékenységet célszerű elvégezni?",
    "options": [
      "Lemezellenőrzés és töredezettség mentesítés",
      "Memória ellenőrzés",
      "Perifériák ellenőrzése",
      "A processzor hőmérsékletének ellenőrzése"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "Hagyományos merevlemez esetén a lassú indulás és betöltés gyakori oka a fájlrendszeri hiba vagy a töredezettség, ezért lemezellenőrzést és töredezettségmentesítést érdemes végezni (SSD-nél nem javasolt a töredezettségmentesítés)."
  },
  {
    "id": "ru-2020-17",
    "years": [
      2020
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Melyik állítás igaz a Firewire kommunikációs szabványra?",
    "options": [
      "200-400-800 Mbit/s sebességű változata létezik",
      "Párhuzamos kommunikációs szabvány",
      "Soros kommunikációs szabvány",
      "A leggyorsabb adatátvitelt megvalósító szabvány"
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "A FireWire (IEEE 1394) soros kommunikációs szabvány. Nem párhuzamos, és ma már az USB/Thunderbolt újabb verzióinál lassabb; az alapváltozat 100/200/400 Mbit/s sebességeket támogatott."
  },
  {
    "id": "ru-2020-18",
    "years": [
      2020
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Hogyan nevezzük azokat a szoftvereket amelyek a hardvereszközzel egybeépített valamilyen ROM típusú memóriában tárolódnak?",
    "options": [
      "Shareware",
      "Compiler",
      "Driver",
      "Firmware"
    ],
    "correct": [
      3
    ],
    "multi": false,
    "explanation": "A firmware a hardvereszköz saját nemfelejtő memóriájába (ROM/Flash) írt alacsony szintű vezérlőszoftver. A driver az operációs rendszerhez kapcsolódik, a compiler fordítóprogram."
  },
  {
    "id": "ru-2020-19",
    "years": [
      2020
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Windows 10 operációs rendszerben milyen szolgáltatás segítségével tudjuk megóvni adatinkat másoktól?",
    "options": [
      "Biztonsági mentés",
      "Bitlocker",
      "Felügyeleti eszközök"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "Windows 10-ben a BitLocker meghajtótitkosítás védi a tárolt adatokat attól, hogy illetéktelenek fizikailag vagy másik rendszerből elolvassák őket. A biztonsági mentés adatvesztés ellen óv."
  },
  {
    "id": "ru-2020-20",
    "years": [
      2020
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Miért célszerű a számítógép merevlemezén több partíciót létrehozni?",
    "options": [
      "Legyen egy külön helyreállítási partíció, a rendszer meghibásodásának esetére",
      "Az operációs rendszer működéséhez több partíció szükséges",
      "Adott háttértár méret felett több partíciót kell létrehozni"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "A külön helyreállítási (vagy adat-) partíció lehetővé teszi az operációs rendszer helyreállítását és újratelepítését a felhasználói adatok károsodása nélkül. Egy partíción is működhet az OS."
  },
  {
    "id": "ru-2020-21",
    "years": [
      2020
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Melyik hálózati támadási formára jellemző a szolgáltatásmegtagadással járó, túlterheléses támadás?",
    "options": [
      "SYN flood",
      "DDOS",
      "Blind spoofing",
      "IP adress spoofing"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "A DDoS (elosztott szolgáltatásmegtagadásos támadás) több gépből érkező túlterheléssel teszi elérhetetlenné a célpontot. (A SYN flood egy konkrét DoS-technika, a spoofing pedig címhamisítás.)"
  },
  {
    "id": "ru-2020-22",
    "years": [
      2020
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Az alábbiak közül mi a forgalomirányító funkciója?",
    "options": [
      "Összeköt több ip-hálózatot",
      "Vezérli az adatáramlást a 2. rétegbeli címek használatával",
      "Megnöveli a szórási tartomány méretét"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "A forgalomirányító (router) 3. rétegbeli eszközként több IP-hálózatot köt össze és szétválasztja a szórási tartományokat; a 2. rétegbeli továbbítás a kapcsoló feladata."
  },
  {
    "id": "ru-2020-23",
    "years": [
      2020,
      2017
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Milyen vírusfajtára a legjellemzőbb: dokumentumokat fertőz, sokszor e-mailhez csatolva érkezik?",
    "options": [
      "Makróvírus",
      "Trójai vírus",
      "Bootvírus",
      "Rootkit"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "A makróvírus irodai dokumentumok (pl. Word, Excel) beágyazott makróit használja fertőzésre, és gyakran e-mail csatolmányként terjed. A bootvírus a rendszerindító szektort fertőzi."
  },
  {
    "id": "ru-2020-24",
    "years": [
      2020
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Milyen eltérés van az egyenes- és a keresztkötésű hálózati kábel között?",
    "options": [
      "A maximális hossza a keresztkötésűnek rövidebb",
      "A keresztkötésű kábel a küldő és fogadó érpárakat megcseréli",
      "Az egyenes és a keresztkötésű kábel mindkét végét más szabvány szerint kell bekötni",
      "Egyenes kábelt csak Cisco forgalomirányítók konzoljához használunk"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "A keresztkötésű kábel a két végén eltérő szabvány (T568A/T568B) szerinti bekötéssel megcseréli a küldő és fogadó érpárokat. A maximális hossza megegyezik az egyenes kábelével (100 m)."
  },
  {
    "id": "ru-2020-25",
    "years": [
      2020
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
    "explanation": "A kapcsoló (switch) a beérkező keret forrás MAC-címét és az érkezési portot tanulja meg a MAC-táblájába, ha még nem ismeri. Továbbításkor a cél MAC-címet használja, nem az IP-címet."
  },
  {
    "id": "ru-2020-26",
    "years": [
      2020
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Melyik hálózati topológiára jellemző a központosított működés?",
    "options": [
      "Fa topológia",
      "Csillag topológia",
      "Gyűrű topológia",
      "Busz topológia"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "Csillag topológiában minden eszköz egy központi aktív elemhez (pl. kapcsolóhoz) kapcsolódik, így a hálózat működése központosított. A busz és a gyűrű nem ilyen szerkezetű."
  },
  {
    "id": "ru-2020-27",
    "years": [
      2020
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Mit jelent a CSMA/CD rövidítés CD része? (2020)",
    "options": [
      "Szomszéd felderítés",
      "Ütközés detektálás",
      "A használt token típusára utal",
      "Automatikus kábeltípus felismerés"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "A CSMA/CD (Carrier Sense Multiple Access with Collision Detection) rövidítésben a CD az ütközésdetektálást jelenti, amellyel a fél-duplex állomások észlelik az egyidejű adást."
  },
  {
    "id": "ru-2020-28",
    "years": [
      2020
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Milyen szerepet tölt be a hálózati címzésben az alhálózati maszk?",
    "options": [
      "Meghatározza a hálózat típusát",
      "Meghatározza, hogy az IP cím melyik része a hálózatcím és melyik az állomáscím",
      "Meghatározza a kommunikáció típusát",
      "Meghatározza a legnagyobb kiosztható ip címet"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "Az alhálózati maszk bitjei választják szét az IPv4-címet hálózati azonosító részre (1-es bitek) és állomásazonosító részre (0-s bitek)."
  },
  {
    "id": "ru-2020-29",
    "years": [
      2020,
      2016
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Mit tesz a CSMA/CD-t használó állomás, ha azt észleli, hogy saját adása ütközést szenvedett?",
    "options": [
      "Azonnal megismétli az adást",
      "Véletlen ideig vár",
      "Új adási kérelmet küld a hozzáférési pontnak",
      "Értesíti az ütközésben részt vevő másik állomást"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "Ütközés észlelésekor a CSMA/CD állomás megszakítja az adást és véletlenszerű ideig vár (exponenciális visszalépés), hogy az újrapróbálkozás ne ütközzön ismét."
  },
  {
    "id": "ru-2020-30",
    "years": [
      2020
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Feltéve, hogy az eszközeink nem támogatják az automatikus felismerést, mely esetben kell keresztkötésű kábelt használnunk?",
    "options": [
      "Számítógép-kapcsoló között",
      "Két kapcsoló között",
      "Számítógép és a forgalomirányító RS232 konzol bemenete között",
      "Forgalomirányító és hub között"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "Auto MDI/MDI-X nélkül azonos típusú eszközök (például két kapcsoló) közé keresztkötésű kábel kell. Eltérő eszközök (PC-switch, router-hub) közé egyenes kábel szükséges."
  },
  {
    "id": "ru-2020-31",
    "years": [
      2020
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "IPv6 használata esetén van-e lehetőség üzenetszórásra?",
    "options": [
      "Nincs, egyedi címzéses üzeneteket használ helyette",
      "Van, ugyanúgy működik, mint IPv4-ben, csak más a cím, mert az IPv6-cím hosszabb",
      "Nincs, csoportos címzéses üzeneteket használ helyette",
      "Van, de ritkán használják"
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "IPv6-ban nincs hagyományos üzenetszórás (broadcast); helyette hatékonyabb csoportos címzés (multicast, pl. FF02::1) értesíti a csomópontokat."
  },
  {
    "id": "ru-2020-32",
    "years": [
      2020
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Mi az EUI-64? (2020)",
    "options": [
      "Az IPv6 elődje 64 bites címekkel",
      "Egy WAN-oknál használatos, 64 byte-os csomagokkal dolgozó pont-pont",
      "Összeköttetés európai szabványa",
      "IPv6-címek interfész részének előállítása fizikai címből",
      "Az IPv6 fejlécének neve"
    ],
    "correct": [
      3
    ],
    "multi": false,
    "explanation": "Az EUI-64 eljárás a 48 bites MAC-címből (az FFFE beszúrásával és a 7. bit invertálásával) képez 64 bites IPv6 interfész-azonosítót."
  },
  {
    "id": "ru-2020-33",
    "years": [
      2020
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Melyik kapcsolási mód képes kiszűrni a hibás kereteket?",
    "options": [
      "Közvetlen kapcsolás",
      "Töredékmentes kapcsolás",
      "Tárol és továbbít kapcsolás",
      "Prioritásos kapcsolás"
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "A tárol és továbbít (store-and-forward) kapcsolás a teljes keret vétele után ellenőrzi az FCS/CRC összeget, így kiszűri a hibás kereteket. A közvetlen és a töredékmentes mód nem vizsgálja végig a keretet."
  },
  {
    "id": "ru-2020-34",
    "years": [
      2020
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
    "explanation": "Osztályos IPv4-címzésnél a B osztály az első oktettben 128 és 191 közé esik (binárisan 10 bitekkel kezdődik), így a 130.46.98.55 a B osztályba tartozik."
  },
  {
    "id": "ru-2020-35",
    "years": [
      2020
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Melyik lehet érvényes szórási cím egy /27 maszkkal rendelkező hálózatban?",
    "options": [
      "10.10.10.159",
      "172.16.15.15",
      "154.92.81.192",
      "192.168.130.128"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "A /27 maszknál 32-es a blokkméret, így a szórási címek 32*k - 1 alakúak (31, 63, 95, 127, 159, ...). A 10.10.10.159 a 10.10.10.128/27 szórási címe; a 192 és 128 hálózatcímek, a 15 nem /27 határ."
  },
  {
    "id": "ru-2020-36",
    "years": [
      2020
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Két forgalomirányító közti soros kapcsolat két végén különböző órajelet állítottunk be. Mi történik ilyenkor?",
    "options": [
      "A DCE oldalon beállított órajel lesz az érvényes",
      "A nagyobbik óra jelet fogják használni",
      "Mivel az órajelek nem egyeznek, egyeztetés fog lezajlani a routerek között",
      "A beállítás érvényes, aszimmetrikus kommunikáció lesz közöttük (mint az ADSL)"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "Soros linken mindig a DCE (Data Communications Equipment) végpont szolgáltatja a szinkronórajelet, így az ottani clock rate értéke lesz az érvényes a kapcsolatban."
  },
  {
    "id": "ru-2020-37",
    "years": [
      2020
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Mit nevezünk adminisztratív távolságnak?",
    "options": [
      "Egy útvonal költségtényezője",
      "Egy forgalomirányító prioritása",
      "Egy útvonal forrásának megbízhatósági száma",
      "Egy kapcsolat sebességéből meghatározott érték mérték"
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "Az adminisztratív távolság (AD) egy útvonalforrás megbízhatóságát jelölő szám (kisebb érték = megbízhatóbb, pl. statikus 1, OSPF 110, RIP 120). Nem keverendő a metrikával."
  },
  {
    "id": "ru-2020-38",
    "years": [
      2020
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Melyik üzenettel kezdi egy állomás a DHCP címbérletének hosszabbítását? (2020)",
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
    "explanation": "A címbérlet megújítását a kliens közvetlenül egy DHCPREQUEST üzenettel indítja a kiszolgáló felé (általában a bérleti idő 50%-ánál), új DHCPDISCOVER nélkül."
  },
  {
    "id": "ru-2020-39",
    "years": [
      2020
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Mi az alapszabály az egyszerű (standard) hozzáférési listák alkalmazására, hol helyezzük el őket?",
    "options": [
      "A forráshoz legközelebb",
      "A célhoz legközelebb",
      "A hálózat legszűkebb pontján",
      "Az internetkapcsolat megosztását végző forgalomirányítón"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "Az egyszerű (standard) ACL csak forrás IP-cím alapján szűr, ezért a célhoz legközelebb kell elhelyezni, hogy ne tiltson le más célokra irányuló jogos forgalmat is."
  },
  {
    "id": "ru-2020-40",
    "years": [
      2020
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Mi igaz kapcsolók trönk kapcsolataira?",
    "options": [
      "A VTP protokoll trönk kapcsolatok egyeztetését végzi",
      "Alapbeállítás szerint minden VLAN-t továbbítanak",
      "A trönk kapcsolat legfeljebb maximum 2 VLAN-t továbbíthat",
      "A trönk kapcsolat több natív VLAN továbbítására is képes"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "Alapértelmezésben egy trönk kapcsolat az összes VLAN-t továbbítja, amíg azt nem szűkítjük. A trönk-egyeztetést a DTP (nem a VTP) végzi, és egy trönkön csak egy natív VLAN lehet."
  },
  {
    "id": "ru-2020-41",
    "years": [
      2020
    ],
    "source": "exam",
    "topic": "Programozás és adatbázis-kezelés",
    "prompt": "Jelölje meg az összes igaz állítást a következők közül! (2020, 41. feladat)",
    "options": [
      "a gépi kódú program a hardver szerves része",
      "a natív kód az ember számára könnyen értelmezhető programkód",
      "az assembler fordítóprogram",
      "az alacsony szintű nyelv a számítógéphez közelebb álló nyelv, míg a magas szintű nyelv emberközeli nyelv"
    ],
    "correct": [
      2,
      3
    ],
    "multi": true,
    "explanation": "Az assembler az assembly nyelvet gépi kódra fordító program, és az alacsony szintű nyelv gépközeli, míg a magas szintű emberközeli. A gépi kód szoftver, a natív kód pedig nem emberközeli."
  },
  {
    "id": "ru-2020-42",
    "years": [
      2020
    ],
    "source": "exam",
    "topic": "Programozás és adatbázis-kezelés",
    "prompt": "Jelölje meg az összes igaz állítást a következők közül! (2020, 42. feladat)",
    "options": [
      "az algoritmus olyan instrukciók sorozata, amely egy feladat megoldásához vezet",
      "az algoritmus akárhány részből állhat",
      "a pszeudokód programozási nyelv",
      "a pszeudokód strukturálása a programozóra nézve kötelező"
    ],
    "correct": [
      0,
      3
    ],
    "multi": true,
    "explanation": "Az algoritmus feladatmegoldó utasítássorozat (véges számú lépéssel), a pszeudokód pedig nem futtatható programozási nyelv, viszont a strukturálása (behúzás, szabványos vezérlések) a kulcs szerint kötelező elvárás."
  },
  {
    "id": "ru-2020-43",
    "years": [
      2020
    ],
    "source": "exam",
    "topic": "Programozás és adatbázis-kezelés",
    "prompt": "Jelölje meg az összes igaz állítást a következők közül! (2020, 43. feladat)",
    "options": [
      "Szekvencia esetén feltételtől függően egy vagy több tevékenység közül választhatunk",
      "a léptető ciklus hátul tesztel",
      "a hátul tesztelős ciklus megengedi, hogy a ciklusmag egyszer se hajtódjék végre",
      "azt a ciklust, amelynek nincs magja, üres ciklusnak nevezzük"
    ],
    "correct": [
      3
    ],
    "multi": false,
    "explanation": "Az üres ciklushoz nem tartozik ciklusmag. A többi hamis: a feltételes választás a szelekció, a léptető (for) ciklus elöl tesztel, a hátultesztelős pedig legalább egyszer lefut."
  },
  {
    "id": "ru-2020-44",
    "years": [
      2020
    ],
    "source": "exam",
    "topic": "Programozás és adatbázis-kezelés",
    "prompt": "Jelölje meg az összes igaz állítást a következők közül! (2020, 44. feladat)",
    "options": [
      "10101100112 = 69110",
      "39A16> 92210",
      "4510 = 1011012",
      "CB3A16=1100 1011 0011 10102"
    ],
    "correct": [
      0,
      2,
      3
    ],
    "multi": true,
    "explanation": "Ellenőrizve (az összevont indexszámjegyekkel): 1010110011(2) = 691(10) igaz; 39A(16) = 922(10), tehát nem nagyobb 922-nél; 45(10) = 101101(2) igaz; CB3A(16) = 1100 1011 0011 1010(2) igaz."
  },
  {
    "id": "ru-2020-45",
    "years": [
      2020
    ],
    "source": "exam",
    "topic": "Programozás és adatbázis-kezelés",
    "prompt": "Jelölje meg az összes igaz állítást a következők közül! (2020, 45. feladat)",
    "options": [
      "a változó olyan memóriaterület, amely a program futása során változhat",
      "egy változónak többféle típusa is lehet",
      "a szelekció egymás utáni tevékenységek sorozata",
      "az eljárásnak nincs visszatérési értéke"
    ],
    "correct": [
      0,
      3
    ],
    "multi": true,
    "explanation": "A változó egy futás közben módosítható memóriaterület, az eljárásnak pedig nincs visszatérési értéke (ellentétben a függvénnyel). A szekvencia az egymás utáni tevékenység, és statikusan típusos nyelvben egy változó egy típusú."
  },
  {
    "id": "ru-2020-46",
    "years": [
      2020
    ],
    "source": "exam",
    "topic": "Programozás és adatbázis-kezelés",
    "prompt": "Melyik szám a bináris megfelelője a következő MAC című: 00-09-6B-26-ED-37 hálózati kártyának?",
    "options": [
      "0000 0000 0010 0111 1010 1110 1010 1101 10111 1000 1011 0011",
      "0000 1000 1101 1010 1010 1110 1010 1101 10111 1000 1011 0011",
      "0000 00000000 1001 0110 1011 0010 0110 1110 1101 0011 0111",
      "1011 0000 0010 0111 1010 1110 1010 1101 10111 1000 0000 0000"
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "Hexa-bináris váltás bájtcsoportonként: 00=0000 0000, 09=0000 1001, 6B=0110 1011, 26=0010 0110, ED=1110 1101, 37=0011 0111, azaz 0000 0000 0000 1001 0110 1011 0010 0110 1110 1101 0011 0111."
  },
  {
    "id": "ru-2020-47",
    "years": [
      2020
    ],
    "source": "exam",
    "topic": "Programozás és adatbázis-kezelés",
    "prompt": "Mi lesz a hexadecimális eredmény, ha a decimális 220-hoz hozzáadjuk a bináris 101 számot?",
    "options": [
      "E1",
      "E6",
      "F1",
      "E2"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "A bináris 101 decimálisan 5. Összeadva: 220 + 5 = 225. Hexadecimálisan 225 = 14*16 + 1, ahol 14 = E, így az eredmény E1."
  },
  {
    "id": "ru-2020-48",
    "years": [
      2020
    ],
    "source": "exam",
    "topic": "Programozás és adatbázis-kezelés",
    "prompt": "Mit ad meg a következő SQL lekérdezés? SELECT név, [cím város], áltag, ösztöndíj FROM diákok WHERE ([cím város]<>\"Pécs\") AND (ösztöndíj <=10000) AND (lány=Yes) ORDER BY ösztöndíj;",
    "options": [
      "A 10.000 Ft alatti ösztöndíjjal rendelkező, nem pécsi lányok, címét, átlagát adja meg, ösztöndíj szerinti csökkenősorrendben.",
      "A 10.000 Ft és az alatti ösztöndíjjal rendelkező, nem pécsi lányok nevét, címét, átlagát adja meg, ösztöndíj szerinti növekvő sorrendben.",
      "A 10.000 Ft alatti ösztöndíjjal rendelkező, nem pécsiek nevét, címét, átlagát adja meg, ösztöndíj szerinti növekvő sorrendben.",
      "A 10.000 Ft alatti ösztöndíjjal rendelkező, nem pécsi lányok nevét, címét,átlagát adja meg, ösztöndíj szerinti növekvő sorrendben."
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "A WHERE szűr a nem pécsi (<>\"Pécs\"), 10 000 Ft vagy az alatti (<=10000) ösztöndíjú lányokra (lány=Yes), az ORDER BY ösztöndíj pedig alapértelmezetten növekvő sorrendbe rendez."
  },
  {
    "id": "ru-2020-49",
    "years": [
      2020
    ],
    "source": "exam",
    "topic": "Programozás és adatbázis-kezelés",
    "prompt": "Hexadecimális értékkel végzünk vagy műveletet. Mi lesz az eredmény? 0001 0100 0110 0101 | 0010 0100 0001 0010 =",
    "options": [
      "0010 0100 0111 0110",
      "0011 0100 0111 0111",
      "1111 0100 0111 0111",
      "1100 1011 1000 1000"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "Bitenkénti VAGY (OR) csoportonként: 0001|0010=0011, 0100|0100=0100, 0110|0001=0111, 0101|0010=0111; végeredmény: 0011 0100 0111 0111."
  },
  {
    "id": "ru-2020-50",
    "years": [
      2020
    ],
    "source": "exam",
    "topic": "Programozás és adatbázis-kezelés",
    "prompt": "Adva van egy növekedés szerint rendezett tömb, amelyben benne van a keresett elem. Mely állítások igazak? Jelölje be az összes jó választ!",
    "options": [
      "A tömb végéig kell keresni.",
      "Abbahagyhatjuk a keresést, ha találtunk az elemnél kisebb elemet.",
      "Abbahagyhatjuk a keresést, ha találtunk az elemnél nagyobb elemet.",
      "Ha az elemek objektumok, akkor azok osztályában kötelezően szerepelnie kell egy olyan metódusnak, amely eldönti, melyik objektum van előbb a rendezettségben."
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "Növekvően rendezett tömbben a keresett elemnél nagyobb elemhez érve biztos, hogy hátrébb sem szerepelhet, így a keresés megállítható. Objektumok összehasonlítása külső komparátorral is megoldható, nem kötelező osztálymetódus."
  },
  {
    "id": "ru-2020-51",
    "years": [
      2020
    ],
    "source": "exam",
    "topic": "Programozás és adatbázis-kezelés",
    "prompt": "Mit ad meg a következő SQL lekérdezés? SELECT Kód, Avg(Ár) AS [Átlagos ár] FROM Terméklista GROUP BY Kód HAVING (Avg(Ár)>15000);",
    "options": [
      "Megadja azokat a szállító kódokat, akik által szállított termékek átlagos ára 15000 forint fölött van",
      "Megadja azokat a termékeket, amelyek átlagos ára 15000 forint fölött van",
      "Átlagos árat ad meg a szállítókra",
      "Megadja azokat a termékeket nevükkel, ahol az ár 15000 forint fölött van"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "A GROUP BY Kód kód (szállító) szerint csoportosít, az Avg(Ár) a csoportátlagot számítja, a HAVING (Avg(Ár)>15000) pedig csak a 15 000 Ft feletti átlagárú csoportokat hagyja meg."
  },
  {
    "id": "ru-2020-52",
    "years": [
      2020
    ],
    "source": "exam",
    "topic": "Programozás és adatbázis-kezelés",
    "prompt": "Mely állítások igazak? Jelölje be az összes helyes választ!",
    "options": [
      "A while ciklusban a feltétel teljesülése esetén végrehatódik a ciklusmag",
      "A dowhile ciklusban a ciklusmag után egy kilépési feltétel van",
      "A do és while kulcsszavak közötti egyetlen utasítást nem kell blokkba tenni",
      "A while ciklus feltételét zárójelbe kell tenni"
    ],
    "correct": [
      0,
      2,
      3
    ],
    "multi": true,
    "explanation": "A while ciklus elöltesztelő: csak igaz feltétel esetén fut a ciklusmag, a feltételt zárójelbe kell tenni, a do és while közötti egyetlen utasításhoz nem kötelező blokk. A do-while ciklus végén benntartási (folytatási), nem kilépési feltétel áll."
  },
  {
    "id": "ru-2020-53",
    "years": [
      2020
    ],
    "source": "exam",
    "topic": "Programozás és adatbázis-kezelés",
    "prompt": "Melyik HAMIS állítás a JAVA technológiára? (2020)",
    "options": [
      "Mobiltelefonon futó alkalmazásai is vannak",
      "Microsoft által fejlesztett programozási platform",
      "Kéziszámítógépen futó alkalmazásai is vannak",
      "Az osztály alapvető építőeleme az objektumorientált nyelveknek"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "Ez az állítás hamis: a Java technológiát eredetileg a Sun Microsystems fejlesztette ki (jelenleg az Oracle gondozza), nem a Microsoft. A többi állítás igaz a Javára és az objektumorientált programozásra."
  },
  {
    "id": "ru-2020-55",
    "years": [
      2020
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Milyen második rétegbeli támadás ellen nyújt védelmet ha a switch portjain korlátozzuk a maximálisan engedélyezett MAC címek számát?",
    "options": [
      "Double tagging",
      "VLAN hopping",
      "DHCP starvation"
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "A DHCP starvation támadás sok hamis forrás MAC-címmel meríti ki a DHCP-készletet egy portról, ezért a portonkénti maximális MAC-címek korlátozása (port security) megvédi ettől a hálózatot. A double tagging és a VLAN hopping trönk/VLAN-címkézési támadások."
  },
  {
    "id": "ru-2020-56",
    "years": [
      2020
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Az alábbiak közül melyik belső forgalomirányító protokoll esetén a legkisebb az adminisztratív távolság?",
    "options": [
      "OSPFv2",
      "OSPFv3",
      "RIP",
      "EIGRP"
    ],
    "correct": [
      3
    ],
    "multi": false,
    "explanation": "A belső forgalomirányító protokollok alapértelmezett adminisztratív távolsága: EIGRP (belső) 90, OSPFv2 és OSPFv3 110, RIP 120. Kisebb érték megbízhatóbb forrást jelent, így az EIGRP a legkisebb."
  },
  {
    "id": "ru-2020-57",
    "years": [
      2020
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "HSRPv1 esetén hány másodperc a hello időzítő alapértelmezett értéke? (2020)",
    "options": [
      "2 sec",
      "3 sec",
      "5 sec",
      "10 sec"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "A HSRPv1 alapértelmezett hello időzítője 3 másodperc, a hold időzítője pedig 10 másodperc (ennyi idő után tekinti kiesettnek a készenléti router az aktív eszközt)."
  },
  {
    "id": "ru-2020-58",
    "years": [
      2020
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Az alábbiak közül mi jellemző egy ACL-re?",
    "options": [
      "Nem korlátozza a hálózati forgalmat",
      "Alkalmasak a forgalom típus szerinti szétválogatására",
      "Nem korlátozható az útvonalfrissítések továbbítása",
      "A forgalomirányítókon alap ACL konfigurációk vannak"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "Az ACL (hozzáférési lista) csomagszűrő és forgalomosztályozó szabályok sorozata: alkalmas a forgalom típus (protokoll, port, IP) szerinti szétválogatására és korlátozására. Útvonalfrissítések is szűrhetők vele, és alapértelmezés szerint nincs előre konfigurálva."
  },
  {
    "id": "ru-2020-59",
    "years": [
      2020
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Az alábbiak közül melyik jellemző nem az OSPF protokollt írja le?",
    "options": [
      "A legjobb útvonal meghatározásához ugrásszámot használ",
      "A legjobb útvonal meghatározásához költségmértéket használ",
      "Gyors konvergenciát tesz lehetővé",
      "Nagy, hierarchikus hálózatok esetén jól használható"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "Az OSPF kapcsolatállapot-alapú protokoll, amely sávszélesség-alapú költségmértéket (cost) használ, nem ugrásszámot. Az ugrásszám a RIP metrikája; a gyors konvergencia és a hierarchikus felépítés valóban az OSPF jellemzői."
  },
  {
    "id": "ru-2020-60",
    "years": [
      2020
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Milyen időközönként küldenek az OSPF forgalomirányítók egymásnak \"Hello\" üzeneteket? (2020)",
    "options": [
      "5 sec",
      "10 sec",
      "20 sec",
      "30 sec"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "A szórásos (Ethernet) és pont-pont típusú hálózatokon az OSPF forgalomirányítók alapértelmezés szerint 10 másodpercenként küldenek Hello üzeneteket a szomszédság fenntartásához (NBMA esetén 30 másodperc)."
  },
  {
    "id": "ru-2020-61",
    "years": [
      2020
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "OSPF protokoll esetén a következő hálózatot szeretnénk hírdetni: 172.16.1.10/28 Ebben az esetben milyen lesz az OSPF network parancs?",
    "options": [
      "Router(config-router)#network 172.16.1.10 0.0.0.0",
      "Router(config-router)#network 172.16.1.10 0.0.0.15",
      "Router(config-router)#network 172.16.1.10 0.0.0.240",
      "Router(config-router)#network 172.16.1.10 0.0.0.255"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "A /28-as prefix (255.255.255.240) helyettesítő (wildcard) maszkja 255.255.255.255 mínusz 255.255.255.240, vagyis 0.0.0.15. A 0.0.0.0 csak egyetlen címet, a 0.0.0.255 pedig /24-es tartományt jelölne."
  },
  {
    "id": "ru-2020-63",
    "years": [
      2020
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Mely képlet tartozik az OSPF költségszámításhoz?",
    "options": [
      "100.000 / az összeköttetés sávszélessége [bit/s]",
      "100.000.000 / az összeköttetés sávszélessége [Kbit/s]",
      "100.000 / az összeköttetés sávszélessége [Kbit/s]",
      "100.000.000 / az összeköttetés sávszélessége [bit/s]"
    ],
    "correct": [
      3
    ],
    "multi": false,
    "explanation": "Cisco eszközökön az OSPF alapértelmezett költsége: referencia-sávszélesség (alapértelmezetten 100 Mbit/s, azaz 100 000 000 bit/s) osztva az interfész sávszélességével bit/s-ban."
  },
  {
    "id": "ru-2020-64",
    "years": [
      2020
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Melyik érték nem lehet kapcsolóknál gyökérponti prioritás érték?",
    "options": [
      "0",
      "2048",
      "4096",
      "8192",
      "32768"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "Az STP gyökérhíd-prioritás csak 4096 egész számú többszöröse lehet (0, 4096, 8192, ..., 32768, ..., 61440) a kibővített rendszerazonosító (VLAN ID) miatt. A 2048 nem osztható 4096-tal, ezért érvénytelen."
  },
  {
    "id": "ru-2020-65",
    "years": [
      2020
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Milyen kapcsolatot emulál a VPN?",
    "options": [
      "Üzenetszórás",
      "Pont-pont",
      "Nem-szórásos, többszörös hozzáférésű",
      "Cellakapcsolt"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "A VPN egy nyilvános hálózaton (például az interneten) keresztül titkosított alagutat épít ki, amely logikailag egy zárt pont-pont (point-to-point) kapcsolatot emulál a két végpont között."
  },
  {
    "id": "ru-2020-66",
    "years": [
      2020
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Mi a natív VLAN?",
    "options": [
      "Segít szétválasztani az adat VLAN és a hang VLAN adatait",
      "A címkézetlen forgalmat teszi lehetővé",
      "Az idegen nem ismert VLAN-okból jövő forgalmat kezeli",
      "A forgalomirányító al interfészeit kezelő mechanizmus"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "A natív VLAN (alapértelmezetten VLAN 1) az IEEE 802.1Q trönkportokon a címkézetlen keretek kezelését és továbbítását teszi lehetővé. A hang- és adat-VLAN elkülönítését külön voice VLAN biztosítja."
  },
  {
    "id": "ru-2020-67",
    "years": [
      2020
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Melyik forgalomirányítási protokoll jellemzői az alábbiak? • Frissítésekhez az UDP 520-as portját használják • Az üzenet fejrésze maximum 25 hitelesítés nélküli útvonalat tartalmaz • A TTL értéke 16",
    "options": [
      "EIGRP",
      "OSPF",
      "BGP",
      "RIPv2"
    ],
    "correct": [
      3
    ],
    "multi": false,
    "explanation": "A RIPv2 az UDP 520-as portját használja, hitelesítés nélkül üzenetenként legfeljebb 25 útvonalat továbbít, a 16-os érték pedig a maximális (elérhetetlenséget jelző) ugrásszám (a kérdés szövege TTL-ként említi)."
  },
  {
    "id": "ru-2020-68",
    "years": [
      2020
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "A dot1q szabvány hány bájtos mezőt szúr be az Ethernet keretbe?",
    "options": [
      "2",
      "4",
      "6",
      "8"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "Az IEEE 802.1Q (dot1q) szabvány egy 4 bájtos címkét szúr be az Ethernet-keret fejlécébe (2 bájtos TPID azonosító és 2 bájtos vezérlőmező, amely a 12 bites VLAN-azonosítót is tartalmazza)."
  },
  {
    "id": "ru-2020-69",
    "years": [
      2020
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Melyik alhálózati maszk segítségével darabolhatunk C osztályú tartományt 8 egyenlőnagyságú alhálózatra?",
    "options": [
      "255.255.255.240",
      "255.255.252.0",
      "255.255.255.224"
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "Egy C osztályú (/24) hálózat 8 egyenlő alhálózatra bontásához 3 bites kölcsönzés kell (2^3 = 8). Így /27-es prefixet kapunk, amelynek alhálózati maszkja 255.255.255.224."
  },
  {
    "id": "ru-2020-70",
    "years": [
      2020,
      2017
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Mely paranccsal érhetjük el biztosan, hogy az adott eszköz minden esetben STP gyökérponti híd legyen?",
    "options": [
      "spanning-tree vlan 1 priority 0",
      "spanning-tree vlan 1 priority 4096",
      "spanning-tree vlan 1 priority 61440",
      "spanning-tree vlan 1 root secondary"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "A legkisebb érvényes STP hídprioritás a 0, ezért a spanning-tree vlan 1 priority 0 biztosítja a legesélyesebb gyökérhíd-szerepet (azonos 0 prioritásnál már a kisebb MAC-cím dönt). A 61440 a legnagyobb érték, a root secondary tartalékhíd."
  },
  {
    "id": "ru-2020-71",
    "years": [
      2020,
      2017
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Működését tekintve melyik támadástípushoz hasonlítható a szórási vihar?",
    "options": [
      "Man-in-the-middle",
      "Bruteforce",
      "DOS",
      "Spoofing"
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "A szórási vihar (broadcast storm) elárasztja a teljes 2. rétegű hálózatot, lefoglalva a sávszélességet és a processzoridőt, így szolgáltatáskiesést okoz, működését tekintve a DoS (szolgáltatásmegtagadásos) támadáshoz hasonlít."
  },
  {
    "id": "ru-2020-72",
    "years": [
      2020
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Hány cím áll rendelkezésre az alábbi konfiguráció alapján címfordításra? R1(config)# ip nat pool A 10.10.170.33 10.10.170.43 netmaszk 255.255.255.240",
    "options": [
      "16",
      "15",
      "11",
      "10"
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "A 10.10.170.33 és 10.10.170.43 közötti tartomány mindkét végponttal együtt 43 - 33 + 1 = 11 IP-címet tartalmaz, és mindegyik érvényes állomáscím a 10.10.170.32/28 alhálózatban (.33-tól .46-ig)."
  },
  {
    "id": "ru-2020-73",
    "years": [
      2020,
      2017
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Az alábbiak közül melyik parancs jeleníti meg az EtherChannel interfész általános státuszát?",
    "options": [
      "show etherchannel summary",
      "show interface port-channel",
      "show etherchannel port-channel",
      "show interface summary"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "A show interface port-channel parancs jeleníti meg az összefogott logikai interfész általános állapotát (vonalprotokoll, sávszélesség, számlálók). A show etherchannel summary rövid táblázatos összesítést ad a csatornacsoportokról és tagportokról."
  },
  {
    "id": "ru-2020-74",
    "years": [
      2020
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "STP esetén a gyökérponti híd az az eszköz lesz, aminek: (2020)",
    "options": [
      "A legnagyobb a MAC címe",
      "A legnagyobb az azonosítója (Bridge ID)",
      "A legkisebb a MAC címe",
      "A legkisebb az azonosítója (Bridge ID)"
    ],
    "correct": [
      3
    ],
    "multi": false,
    "explanation": "Az STP gyökérponti hídnak (root bridge) mindig azt a kapcsolót választja, amelynek a legkisebb a Bridge ID azonosítója. Ez a prioritásból (plusz VLAN ID) és a MAC-címből áll; a MAC-cím csak prioritásegyezésnél dönt."
  },
  {
    "id": "ru-2020-75",
    "years": [
      2020
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Melyik hozzáférési lista engedélyezi a 10.1.17.18-nak a 195.199.1.18-as IP című WEBkiszolgáló elérését?",
    "options": [
      "access-list 10 permit 10.1.17.18 0.0.0.17 any eq www",
      "access-list 100 permit tcp host 10.1.17.18 195.199.1.18 0.0.0.0 eq 80",
      "access-list 100 permit udp 10.1.17.18 0.0.0.0 195.199.1.18 0.0.0.0 eq 80",
      "access-list 100 permit ip host 10.1.17.18 195.199.1.18 eq 80"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "A HTTP webkiszolgálás TCP 80-as porton fut, forrás és cél szerinti szűréshez pedig kiterjesztett ACL (100-199) kell. A 10-es lista szabványos, az UDP téves protokoll, az ip kulcsszó mellett pedig nem használható portszám (eq 80)."
  },
  {
    "id": "ru-2020-76",
    "years": [
      2020
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Melyek nincsenek egy forgalomirányító irányítótáblájában?",
    "options": [
      "Összetartozó IP-címek és MAC-címek",
      "Összetartozó IP-címek és alhálózati maszk párosok",
      "Összetartozó alhálózatok és kimenő interfészek",
      "Összetartozó IP-címek és portok"
    ],
    "correct": [
      0,
      1,
      3
    ],
    "multi": true,
    "explanation": "Az irányítótábla célalhálózatokat és kimenő interfészeket (vagy következő ugrás címeket) tárol. Nem szerepelnek benne IP-MAC párok (az az ARP-tábla), egyedi gazdagép IP-maszk párok, sem IP-port párok (azok a NAT/munkamenet-táblához tartoznak)."
  },
  {
    "id": "ru-2020-78",
    "years": [
      2020
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Milyen eszköznek a segítségével lehetne növelni egy LAN teljesítményét, amely növelné az ütközési tartományok számát?",
    "options": [
      "Hálózati kártya",
      "Állomás",
      "Hub",
      "Kapcsoló"
    ],
    "correct": [
      3
    ],
    "multi": false,
    "explanation": "A kapcsoló (switch) minden portja külön ütközési tartományt képez, ezért növeli az ütközési tartományok számát és teljes duplex módban a LAN teljesítményét. A hub minden portját egyetlen közös ütközési tartományba fogja össze."
  },
  {
    "id": "ru-2020-79",
    "years": [
      2020
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Milyen hatása lesz a switchport access vlan 10 parancs kiadásának a Fa0/18 porton egy olyan kapcsolón, amelynek nincs ilyen vlanja?",
    "options": [
      "A 10-es vlan automatikusan létrejön",
      "A parancsnak nem lesz hatása a kapcsolón",
      "Az Fa0/18 port le fog állni"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "Cisco IOS-ben, ha egy hozzáférési portot olyan VLAN-hoz rendelünk (switchport access vlan 10), amely még nem szerepel a VLAN-adatbázisban, a kapcsoló automatikusan létrehozza a 10-es VLAN-t."
  },
  {
    "id": "ru-2020-80",
    "years": [
      2020
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Milyen típusú cím szükséges legalább egy IPv6-interface-en? (2020)",
    "options": [
      "Visszahurkolásos (loopback cím)",
      "Globális egyedi (global unicast)",
      "Egyedi hely (unique local)",
      "Link-local",
      "Statikus"
    ],
    "correct": [
      3
    ],
    "multi": false,
    "explanation": "Minden IPv6-képes interfészen kötelező legalább egy link-local cím (fe80::/10), mert ezen zajlik többek között a szomszédfelderítés és a dinamikus útválasztási kommunikáció. A globális vagy unique local cím opcionális."
  },
  {
    "id": "ru-2020-81",
    "years": [
      2020
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Hány darab kiosztható állomáscím van a 172.16.128.0 hálózatban, ha a maszk 255.255.252.0?",
    "options": [
      "512",
      "1022",
      "1024",
      "2048"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "A 255.255.252.0 maszk /22-es prefixet jelent, így 32 - 22 = 10 állomásbit marad. A kiosztható állomáscímek száma 2^10 - 2 = 1024 - 2 = 1022 (a hálózati és szórási cím kivételével)."
  },
  {
    "id": "ru-2020-82",
    "years": [
      2020
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Adott a következő hálózatcím: 192.168.5.0. Hány címet nem tudunk felhasználni abban az esetben, ha minden hálózathoz a 255.255.255.224 maszkot alkalmazzuk?",
    "options": [
      "60",
      "68",
      "72",
      "64"
    ],
    "correct": [
      3
    ],
    "multi": false,
    "explanation": "A 192.168.5.0/24-es címteret a 255.255.255.224 (/27) maszk 8 darab 32 címes alhálózatra osztja. A régi, subnet-zero nélküli számítás szerint az első és az utolsó alhálózat nem használható fel (2 x 32 = 64 cím); modern CIDR hálózatokban viszont csak a 8 x 2 = 16 hálózati és szórási cím vész el."
  },
  {
    "id": "ru-2020-83",
    "years": [
      2020
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Melyik protokoll biztosítja a folyamatos multimédia (videó és hang) adatok gyors továbbítását? (2020)",
    "options": [
      "RTP",
      "PoE",
      "SNMP",
      "TCP"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "Az RTP (Real-time Transport Protocol) kifejezetten valós idejű multimédiás adatfolyamok (hang, videó) alacsony késleltetésű továbbítására szolgál. A PoE tápellátás, az SNMP menedzsmentprotokoll, a TCP pedig újraküldései miatt kevésbé ideális élő médiához."
  },
  {
    "id": "ru-2020-84",
    "years": [
      2020
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Melyik állítás igaz a szolgáltatás azonosítóra (SSID)?",
    "options": [
      "Azonos WLAN-on lévő eszközöknek azonos SSID-vel kell rendelkezniük",
      "Megadja, hogy egy vezetéknélküli eszköz melyik WLAN-hoz tartozik",
      "Vezetéknélküli hálózaton átküldött adatok titkosítására használják"
    ],
    "correct": [
      0,
      1
    ],
    "multi": true,
    "explanation": "Az SSID (Service Set Identifier) egy vezeték nélküli hálózat azonosítóneve: megmutatja, melyik WLAN-hoz tartozik az eszköz, és azonos WLAN-on minden eszköznek ugyanazt kell használnia. Titkosításra nem szolgál, azt például a WPA2/WPA3 végzi."
  },
  {
    "id": "ru-2020-85",
    "years": [
      2020
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Mely protokollok működnek az OSI nodell alkalmazási rétegében?",
    "options": [
      "ARP",
      "FTP",
      "TCP",
      "DSL"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "Az FTP (File Transfer Protocol) az OSI modell alkalmazási (7.) rétegében működik. A TCP szállítási, az ARP 2/3. rétegbeli feloldási, a DSL pedig fizikai és adatkapcsolati rétegbeli technológia."
  },
  {
    "id": "ru-2020-86",
    "years": [
      2020
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Egy hálózati rendszergazda különböző méretű alkálózatokat hoz létre. A legkissebb alhálózat maszkja 255.255.255.248. Hány darab állomáscím lesz ebben az alhálózatban?",
    "options": [
      "4",
      "6",
      "8",
      "10"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "A 255.255.255.248 maszk /29-es prefixet jelent, ami 3 állomásbitet hagy (32 - 29 = 3). A kiosztható állomáscímek száma 2^3 - 2 = 8 - 2 = 6 (mínusz a hálózati és szórási cím)."
  },
  {
    "id": "ru-2020-87",
    "years": [
      2020
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Mi jellemző a konvergens hálózatra?",
    "options": [
      "Ugyanazt az infrastruktúrát használja hang-, adat- és videojelek továbbítására",
      "Nagyméretű, rugalmatlan hálózati kialakítás",
      "Külön infrastruktúra van kialakítva a különböző kommunikációs formáknak"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "A konvergens hálózat egyetlen közös IP-infrastruktúrán továbbítja a hang-, adat- és videóforgalmat, szemben a korábbi különálló hálózatokkal, ami csökkenti a költségeket és egyszerűsíti az üzemeltetést."
  },
  {
    "id": "ru-2020-88",
    "years": [
      2020
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Melyik VLAN-ok engedélyezettek egy trönk kapcsolaton alapértelmezés szerint? (2020)",
    "options": [
      "Csak a VLAN 1 engedélyezett a trönkön",
      "Az összes VLAN engedélyezett a trönkön",
      "Csak a natív VLAN engedélyezett a trönkön"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "Cisco kapcsolókon egy újonnan létrehozott 802.1Q trönkporton alapértelmezés szerint az összes létező VLAN forgalma engedélyezett, amíg azt a switchport trunk allowed vlan paranccsal nem szűkítjük."
  },
  {
    "id": "ru-2020-89",
    "years": [
      2020
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Melyik állítás nem igaz a CDP-ről Cisco hálózati eszközön?",
    "options": [
      "A CDP letiltható globálisan vagy egy adott interface-en",
      "A CDP globális tiltásához a no cdp enable parancsot kell használni",
      "A CDP protokoll csak kapcsolókon valósítható meg",
      "A show cdp neighbor detail parancs csak akkor mutatja meg a szomszédos eszköz ip címét ha létezik közöttük 3. rétegbeli kapcsolat"
    ],
    "correct": [
      1,
      2,
      3
    ],
    "multi": true,
    "explanation": "Az első állítás igaz (CDP tiltható globálisan és interfészenként is), a többi három hamis: globális tiltáshoz a no cdp run kell (a no cdp enable csak interfészszintű), routereken és más Cisco eszközökön is fut, és 2. rétegű protokollként 3. rétegű kapcsolat nélkül is megjeleníti a hirdetett IP-címet."
  },
  {
    "id": "ru-2020-90",
    "years": [
      2020
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Biztonság szempontjából milyen előnye van a NAT-nak egy hálózatban?",
    "options": [
      "Elrejti a belső ip címeket a külső felhasználók elöl",
      "Eldobja a privát ip címről érkező csomagokat",
      "Elrejti a külső ip címeket a belső felhasználók elől",
      "Megtiltja az összes belső állomás kommunikációját a sajátján kívüli hálózatokkal"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "A NAT (hálózati címfordítás) a belső privát IP-címeket egy vagy több külső publikus címre fordítja, így elrejti a belső hálózat címzését és topológiáját a külső felhasználók elől."
  },
  {
    "id": "ru-2020-91",
    "years": [
      2020
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Melyik parancs segítségével lehet ellenőrizni egy forgalomirányító konfigurációs regiszterének az értékét?",
    "options": [
      "show version",
      "show logging",
      "show trace",
      "how running-status"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "Cisco forgalomirányítón a show version parancs kimenetének alján látható a konfigurációs regiszter értéke (például 0x2102), amely a rendszerindítási sorrendet és a startup-config használatát szabályozza."
  },
  {
    "id": "ru-2020-92",
    "years": [
      2020
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Melyik parancs menti le az NVRAM-ban tárolt konfigurációt egy TFTP-szerverre?",
    "options": [
      "copy tftp running-config",
      "copy startup-config tftp",
      "copy startup-config"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "Az NVRAM-ban tárolt indítási konfiguráció (startup-config) TFTP-szerverre mentéséhez a forrás, majd cél sorrendjét követő copy startup-config tftp parancsot kell használni. A copy tftp running-config épp az ellenkező irányba másol."
  },
  {
    "id": "ru-2020-93",
    "years": [
      2020
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Hálózattervezési szempontból melyik tényező lehet a legfontosabb egy nagy cég esetében?",
    "options": [
      "Tűzfal",
      "Kis portsűrűségű kapcsoló",
      "Redundancia",
      "Internet forgalomirányító"
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "Nagyvállalati hálózattervezésnél a redundancia kulcsfontosságú a magas rendelkezésre állás és a hibatűrés biztosítása miatt, hogy egyetlen eszköz vagy vonal meghibásodása ne bénítsa meg a hálózatot."
  },
  {
    "id": "ru-2020-94",
    "years": [
      2020
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Melyik WLAN biztonsági protokoll generál mindannyiszor új dinamikus kulcsot, valahányszor az ügyfél kapcsolatot létesít a hozzáférési ponttal?",
    "options": [
      "WEP",
      "WPA",
      "PSK",
      "EAP"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "A WPA (a TKIP révén) minden kapcsolatnál és csomagnál dinamikusan új titkosítási kulcsot generál, kiküszöbölve a WEP statikus kulcsának gyengeségét. A PSK előre megosztott kulcsos mód, az EAP pedig hitelesítési keretrendszer."
  },
  {
    "id": "ru-2020-95",
    "years": [
      2020
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Milyen előnye van egy moduláris felépítésű kapcsolónak a fix kiépítésűekhez képest?",
    "options": [
      "Kisebb késleltetés",
      "Kapcsolónkénti alacsonyabb költség",
      "Jobb méretezhetőség"
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "A moduláris kapcsolók cserélhető bővítőkártyákat (line card) fogadnak, ezért igény szerint bővíthetők portokkal és interfésztípusokkal, így sokkal jobb méretezhetőséget kínálnak a fix kiépítésűeknél."
  },
  {
    "id": "ru-2019-1",
    "years": [
      2019
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Melyik összetevő vezérli a CPU és az alaplap többi összetevője közötti kommunikációt és interakciókat?",
    "options": [
      "RAM.",
      "BIOS.",
      "Chipset.",
      "CMOS."
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "Az alaplapi lapkakészlet (chipset) koordinálja az adatforgalmat és a kommunikációt a processzor, a memória, a háttértárak és a bővítőkártyák között. A BIOS/CMOS az indítási és alapszintű beállításokat kezeli."
  },
  {
    "id": "ru-2019-2",
    "years": [
      2019
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Melyik cloud computing lehetőség biztosítja hálózati hardverek használatát, például útválasztókat és kapcsolókat egy adott vállalat számára?",
    "options": [
      "IaaS.",
      "SaaS.",
      "WaaS.",
      "BaaS."
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "Az IaaS (Infrastructure as a Service) felhőmodell virtuális vagy fizikai infrastruktúrát, például szervereket, tárolókat és hálózati eszközöket (útválasztókat, kapcsolókat) biztosít szolgáltatásként. A SaaS kész szoftvert kínál."
  },
  {
    "id": "ru-2019-3",
    "years": [
      2019
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Windows operációs rendszerben melyik eszköz biztosít hozzáférést a lemezek inicializálásához és partíciók létrehozásához?",
    "options": [
      "A meghajtók optimalizálása.",
      "Lemez tisztítás.",
      "Lemezkezelés.",
      "Scandisk."
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "Windowsban a Lemezkezelés (Disk Management) szolgál új lemezek inicializálására, partíciók (kötetek) létrehozására, átméretezésére és betűjelének kezelésére. A lemeztisztítás és az optimalizálás karbantartó eszközök."
  },
  {
    "id": "ru-2019-4",
    "years": [
      2019
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Melyik alaplapi-bővítőhelynek van 4 típusa az x1-től x16-ig terjedő tartományban, és különböző hosszúságú bővítőhelye?",
    "options": [
      "PCIe.",
      "AGP.",
      "Sata.",
      "PCI."
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "A PCIe (PCI Express) soros bővítősín négy gyakori sávszélességű és eltérő hosszúságú csatlakozóval létezik: x1, x4, x8 és x16. Az AGP és a PCI elavultabb, a SATA pedig háttértár-csatoló."
  },
  {
    "id": "ru-2019-5",
    "years": [
      2019
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Mi a BIOS funkciója?",
    "options": [
      "Lehetővé teszi a számítógép számára a hálózathoz való csatlakozást.",
      "Ideiglenes adattárolást biztosít a CPU számára.",
      "Ellenőrzi az összes belső összetevőt.",
      "Grafikus képességeit kínálja játékok és alkalmazások számára."
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "A BIOS indításkor a POST (Power-On Self-Test) folyamat révén ellenőrzi a számítógép alapvető belső hardverelemeit (RAM, CPU, videó, vezérlők), mielőtt betölti az operációs rendszert."
  },
  {
    "id": "ru-2019-6",
    "years": [
      2019
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Mely adatfajtáról kell biztonsági másolatot készíteni, mielőtt egy ügyféllel kapcsolatos hibaelhárítást végezne?",
    "options": [
      "BIOS rendszerfájl.",
      "A merevlemez meghajtófájljai.",
      "A webböngésző kedvencek.",
      "Windows operációs rendszer fájlok."
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "Hibaelhárítás előtt a felhasználó egyedi, nem pótolható adatairól (például webböngésző-kedvencek, dokumentumok) kell biztonsági mentést készíteni. A rendszer-, meghajtó- és BIOS-fájlok szükség esetén újratelepíthetők vagy letölthetők."
  },
  {
    "id": "ru-2019-7",
    "years": [
      2019
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Mi a legkedveltebb módszer egy lemez eltávolítására olyan optikai meghajtóból, amely nem képes a lemez kiadására?",
    "options": [
      "Helyezzen be egy csapot a meghajtó elején lévő kis lyukba.",
      "Használjon egy kis csavarhúzót, és nyissa ki a meghajtó ajtaját.",
      "Távolítsa el a meghajtó burkolatát.",
      "Küldje el a meghajtót egy hivatalos javítóhelyre."
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "Elakadt tálcájú optikai meghajtónál a biztonságos módszer egy kiegyenesített iratkapocs vagy vékony csap benyomása az előlapon lévő kis vésznyitó nyílásba, amely mechanikusan kioldja a reteszt."
  },
  {
    "id": "ru-2019-8",
    "years": [
      2019
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Melyik kifejezés utal a számítógép azon képességére, hogy egyszerre több alkalmazást futtasson?",
    "options": [
      "Többfelhasználós.",
      "Többfeladatos.",
      "Multimédia.",
      "Többprocesszoros."
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "A többfeladatos (multitasking) működés lehetővé teszi, hogy az operációs rendszer időosztással egyszerre több alkalmazást tartson futásban. A többprocesszoros több CPU-ra, a többfelhasználós több fiókra utal."
  },
  {
    "id": "ru-2019-9",
    "years": [
      2019
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Mi a helyreállítási partíció célja?",
    "options": [
      "A C: partíció és az utolsó biztonsági mentés másolatát biztosítja hiba esetén.",
      "A BIOS-ról biztonsági másolat legyen.",
      "Visszatérjen a rendszer egy korábbi állapotába, hogy helyreálljon egy sikertelen frissítésből.",
      "Visszaállítsa a számítógépet a gyári állapotba a felhasználói fájlok törlése nélkül.",
      "Visszaállítsa a számítógépet gyári állapotába."
    ],
    "correct": [
      4
    ],
    "multi": false,
    "explanation": "A helyreállítási (recovery) partíció a gyártó által elhelyezett telepítőképet tartalmazza, amellyel a gép visszaállítható gyári alapállapotba komoly rendszerhiba esetén."
  },
  {
    "id": "ru-2019-10",
    "years": [
      2019
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Melyik Windows eszköz teszi lehetővé a rendszergazdának, hogy egy helyen kezelje a számítógépkezelő eszközöket a kényelmes használathoz?",
    "options": [
      "Feladat ütemező.",
      "Szolgáltatások konzol.",
      "Teljesítmény Monitor konzol.",
      "Microsoft Management konzol."
    ],
    "correct": [
      3
    ],
    "multi": false,
    "explanation": "A Microsoft Management Console (MMC) egyetlen közös keretrendszerbe és ablakba fogja össze a Windows beépülő felügyeleti eszközeit (például Szolgáltatások, Eseménynapló, Lemezkezelés)."
  },
  {
    "id": "ru-2019-11",
    "years": [
      2019
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "A technikusnak olyan alkalmazást kell használnia, amelyet a Windows operációs rendszere nem támogat a számítógépen. Hogyan tudja a szakember ezt az alkalmazást futtatni a számítógépen?",
    "options": [
      "Használja a Windows kompatibilitási módot.",
      "Hozzon létre virtuális gépet olyan operációs rendszerrel, amely támogatja az alkalmazást.",
      "Telepítse az alkalmazást biztonságos módban.",
      "Telepítse az alkalmazást emelt engedélyekkel rendszergazdaként."
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "Ha az aktuális operációs rendszer nem támogat egy alkalmazást, virtuális gép (VM) segítségével futtatható egy kompatibilis vendég operációs rendszer, amelyen a program gond nélkül működik."
  },
  {
    "id": "ru-2019-12",
    "years": [
      2019
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Egy eszköz IPv6-os címe: 2001:0DB8:75A3:0214:0607:1234:AA10:BA01/64. Mi az eszköz interfész azonosítója?",
    "options": [
      "2001:0DB8:75A3.",
      "BA01.",
      "2001:0DB8.",
      "0607:1234:AA10:BA01."
    ],
    "correct": [
      3
    ],
    "multi": false,
    "explanation": "A /64-es prefix azt jelzi, hogy az első 64 bit (négy 16 bites csoport: 2001:0DB8:75A3:0214) a hálózati előtag, a második 64 bit (0607:1234:AA10:BA01) pedig az eszköz interfészazonosítója."
  },
  {
    "id": "ru-2019-13",
    "years": [
      2019
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Mi segíthet megóvni személyes adatainkat, ha ellopnak egy mobil eszközt?",
    "options": [
      "Az eszköz kikapcsolása, amikor éppen nem használjuk.",
      "A háttértároló titkosítása.",
      "Hozzáférési jelszó használata.",
      "Az eszköz lezárása, amikor éppen nem használjuk."
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "A háttértároló titkosítása lopás esetén is védi a személyes adatokat, mert a tároló kiszerelve vagy másik gépbe téve sem olvasható kulcs nélkül. A puszta jelszó vagy képernyőzár ezt önmagában nem akadályozza meg."
  },
  {
    "id": "ru-2019-14",
    "years": [
      2019
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Mire használjuk a visszacsatoló (loopback) adaptert?",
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
    "explanation": "A visszacsatoló (loopback) adapter a kimenő jeleket közvetlenül a bemenetre vezeti vissza, így tesztelhető vele egy hálózati kártya vagy aljzat hardveres működőképessége."
  },
  {
    "id": "ru-2019-15",
    "years": [
      2019
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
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
    "explanation": "A fájlrendszerekben a klaszter (cluster) a legkisebb címezhető fájlallokációs egység, amely egy vagy több egymás melletti lemezszektorból áll."
  },
  {
    "id": "ru-2019-16",
    "years": [
      2019
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Melyik protokoll működik a TCP/IP modell alkalmazási rétegében?",
    "options": [
      "FTP.",
      "TCP.",
      "IP.",
      "ICMP."
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "A TCP/IP modellben az FTP az alkalmazási rétegben működik. A TCP a szállítási, az IP és az ICMP pedig az internet (hálózati) réteg protokolljai."
  },
  {
    "id": "ru-2019-17",
    "years": [
      2019
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Mi a célja a Sysprep eszköznek?",
    "options": [
      "Telepíti egy hardver legújabb illesztőprogramját.",
      "Létrehozza egy konfigurált számítógép lemezképét.",
      "Lehetővé teszi ugyanannak az operációs rendszernek több gépre történő telepítését és beállítását.",
      "Lehetővé teszi a Windows frissítések terjesztését a hálózat többi számítógépére."
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "A Sysprep (System Preparation Tool) általánosítja a Windows-telepítést (eltávolítja az egyedi azonosítókat, például a SID-et), így ugyanaz a lemezkép biztonságosan telepíthető és beállítható több gépen."
  },
  {
    "id": "ru-2019-18",
    "years": [
      2019
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Mi teszi lehetővé a CPU feszültség beállítását?",
    "options": [
      "Vezérlőpult, rendszerbeállítások.",
      "Vezérlőpult, teljesítmény beállítások.",
      "Vezérlőpult, eszközkezelő.",
      "BIOS beállítások."
    ],
    "correct": [
      3
    ],
    "multi": false,
    "explanation": "A CPU magfeszültsége alaplap-/firmware-szintű paraméter, ezért csak a BIOS/UEFI beállításokban módosítható. A Windows Vezérlőpult és az Eszközkezelő nem enged közvetlen feszültségállítást."
  },
  {
    "id": "ru-2019-19",
    "years": [
      2019
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Mi jellemzi a vékony klienseket? (2019)",
    "options": [
      "Egyidejűleg több operációs rendszert futtathatnak.",
      "Nagy mennyiségű gyors RAM-ot igényelnek.",
      "Hálózati kapcsolatot igényelnek a tároló- és processzorforrások eléréséhez.",
      "Minden feladatot helyileg végeznek."
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "A vékony kliensek (thin client) korlátozott helyi hardverrel rendelkeznek, és hálózati kapcsolaton keresztül érik el a központi szerveren futó számítási és tárolóforrásokat."
  },
  {
    "id": "ru-2019-20",
    "years": [
      2019
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Egy ügyfél kérte egy eSATA-t támogató PC építését. Melyik összetevőt kell ellenőrizni annak biztosítása érdekében, hogy ezt a funkciót támogassa?",
    "options": [
      "Lapkakészlet.",
      "CPU.",
      "RAM.",
      "HDD."
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "Az eSATA támogatás az alaplapra integrált vezérlőtől, vagyis a lapkakészlettől (chipset) függ. A CPU, a RAM és maga a merevlemez nem határozza meg az eSATA csatoló meglétét."
  },
  {
    "id": "ru-2019-21",
    "years": [
      2019
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Biztonsági okokból a hálózati rendszergazdának gondoskodnia kell arról, hogy a helyi számítógépek ne tudják egymást pingelni. Mely beállításokkal végezheti el ezt a feladatot?",
    "options": [
      "Smartcard beállítások.",
      "Tűzfalbeállítások.",
      "MAC cím beállítások.",
      "Fájlrendszer beállítások."
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "Az ICMP echo kérések (ping) tiltása hálózati szűréssel, vagyis tűzfalbeállításokkal végezhető el. A fájlrendszer-, MAC- és kártyabeállítások nem szűrik az ICMP forgalmat."
  },
  {
    "id": "ru-2019-22",
    "years": [
      2019
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Mi a különbség az egyenes- és a keresztkötésű kábel között?",
    "options": [
      "A maximális hossza a keresztkötésűnek rövidebb.",
      "Az egyenes kábel két végét A-A, a keresztkötésűt B-B szabvány szerint kell bekötni.",
      "Egyenes kábelt csak Cisco forgalomirányítók konzoljához használunk.",
      "A keresztkötésű kábel a küldő és fogadó érpárakat megcseréli."
    ],
    "correct": [
      3
    ],
    "multi": false,
    "explanation": "A keresztkötésű (crossover) UTP-kábel egyik vége T568A, a másik T568B bekötésű, így felcseréli az adó és vevő érpárokat (1-3 és 2-6). Az egyenes kábel mindkét vége azonos szabványú."
  },
  {
    "id": "ru-2019-23",
    "years": [
      2019
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Mit jelent a CSMA/CD rövidítés CD része? (2019)",
    "options": [
      "Szomszéd felderítés.",
      "Ütközés detektálás.",
      "Automatikus kábeltípus felismerés.",
      "A használt token típusára utal."
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "A CSMA/CD rövidítés feloldása Carrier Sense Multiple Access with Collision Detection, ahol a CD ütközésdetektálást jelent a megosztott Ethernet-közegen."
  },
  {
    "id": "ru-2019-24",
    "years": [
      2019
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Melyik állítás helyes az átviteli közegekre?",
    "options": [
      "Az optikai átvitel érzékenyebb az EMI-re, mint a réz alapú.",
      "Az optikai átvitel egyik legnagyobb problémája az áthallás.",
      "A rézkábel végződtetéséhez drágább berendezések szükségesek.",
      "A rézkábel jobban tűri a fizikai behatásokat, mint az optikai."
    ],
    "correct": [
      3
    ],
    "multi": false,
    "explanation": "A rézkábel mechanikailag strapabíróbb, jobban bírja a hajlítást és fizikai behatásokat, míg az optikai üvegszál sérülékenyebb és drágább a szerelése, viszont érzéketlen az EMI-re és az áthallásra."
  },
  {
    "id": "ru-2019-25",
    "years": [
      2019
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Melyik a legalsó TCP/IP modellbeli réteg?",
    "options": [
      "Adatkapcsolati.",
      "Hálózati.",
      "Hálózatelérési.",
      "Fizikai."
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "A négyszintű TCP/IP modell legalsó rétege a hálózatelérési (Network Access / Link) réteg. A fizikai és az adatkapcsolati réteg különállóan a hétrétegű OSI modellhez tartozik."
  },
  {
    "id": "ru-2019-26",
    "years": [
      2019
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Mit tárol el egy kapcsoló a MAC-címekhez? (2019)",
    "options": [
      "IP-címet.",
      "Portot.",
      "A szomszéd kapcsoló MAC-címét.",
      "Állomásnevet."
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "A 2. rétegű kapcsoló a MAC-cím táblájában (CAM-tábla) minden megtanult forrás MAC-címhez hozzárendeli azt a switchportot, amelyen keresztül az eszköz elérhető."
  },
  {
    "id": "ru-2019-27",
    "years": [
      2019
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "A rendszergazda egy munkaállomás beállításakor elírta az alapértelmezett átjáró IP-címét. Mi igaz ebben az esetben?",
    "options": [
      "Az állomás semelyik másik gépet nem éri el.",
      "Az állomás bizonyos gépeket elér a hálózatán.",
      "Ilyen eset nem lehetséges.",
      "Az állomás az alhálózati maszkból kiszámítja."
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "Elírt alapértelmezett átjáró mellett a távoli hálózatok nem érhetők el, de a saját alhálózaton belüli gépek közvetlenül (ARP és 2. rétegű címzés segítségével) továbbra is kommunikálni tudnak."
  },
  {
    "id": "ru-2019-28",
    "years": [
      2019
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Melyik IP-cím osztályba tartozik a 62.49.199.5 cím?",
    "options": [
      "A.",
      "B.",
      "C.",
      "D."
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "Az osztályos IPv4-címzésben az A osztály az 1-126 közötti első oktettet öleli fel. Mivel a 62 ebbe a tartományba esik, a 62.49.199.5 egy A osztályú IP-cím."
  },
  {
    "id": "ru-2019-29",
    "years": [
      2019
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Mik vannak egy forgalomirányító irányítótáblájában? (2019)",
    "options": [
      "TCP portok és IP-címek.",
      "Alhálózatok és következő ugrás címek.",
      "IP-címek és MAC-címek.",
      "Alhálózatok és MAC-címek."
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "A forgalomirányító irányítótáblája a célalhálózatokat (prefixeket) és a hozzájuk tartozó következő ugrás (next-hop) IP-címeket vagy kimenő interfészeket tárolja. MAC-címek és portszámok nem kerülnek bele."
  },
  {
    "id": "ru-2019-30",
    "years": [
      2019
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Melyik protokoll-port páros helyes?",
    "options": [
      "DNS - 69",
      "DHCP - 80",
      "FTP - 22",
      "SMTP - 25"
    ],
    "correct": [
      3
    ],
    "multi": false,
    "explanation": "Az SMTP alapértelmezett portja a TCP 25. A többi pár hibás: a DNS az 53-as port (a 69 a TFTP), a DHCP a 67/68 (a 80 a HTTP), az FTP pedig a 20/21 (a 22 az SSH)."
  },
  {
    "id": "ru-2019-31",
    "years": [
      2019
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Mi igaz a DTP protokollra?",
    "options": [
      "Kapcsolók használják trönk kapcsolatok egyeztetésére.",
      "Kapcsolók használják VLAN információk cseréjére.",
      "Forgalomirányítók használják irányítási információk cseréjére.",
      "Forgalomirányítók és kapcsolók használják egymás azonosítására."
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "A DTP (Dynamic Trunking Protocol) Cisco-saját fejlesztésű protokoll, amellyel a kapcsolók automatikusan egyeztetik a trönk kapcsolatok létrehozását. A VLAN-információkat a VTP osztja meg."
  },
  {
    "id": "ru-2019-32",
    "years": [
      2019
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Hogyan működik a tárol-és-továbbít kapcsolási mód?",
    "options": [
      "A kapcsoló annyi keretet tárol el, amekkora memóriája van, majd egy löketként továbbítja őket.",
      "A kapcsoló az egész keretet elfogadja és utána kezdi továbbítani.",
      "A kapcsoló eltárolja a keret forrás IP-címét, hogy a következő csomagokat gyorsabban tudja továbbítani.",
      "A kapcsoló eltárolja a keretet későbbi továbbítás céljából."
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "A tárol-és-továbbít (store-and-forward) kapcsolási módnál a switch a teljes keretet beolvassa, ellenőrzi az FCS hibaellenőrző összeget, és csak hibátlan keretet továbbít a célportra."
  },
  {
    "id": "ru-2019-33",
    "years": [
      2019
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Hány ütközési tartományt képez egy kapcsolóból és a beledugott 4 PC-ből álló hálózat?",
    "options": [
      "0",
      "1",
      "4",
      "5"
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "A kapcsoló minden portja külön ütközési tartományt alkot, ezért 4 PC csatlakoztatásakor 4 különálló ütközési tartomány jön létre a hálózatban."
  },
  {
    "id": "ru-2019-34",
    "years": [
      2019
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Mire használjuk a natív VLAN-t egy kapcsolón?",
    "options": [
      "Ennek a VLAN-nak adunk IP-címet.",
      "Csak ezt a VLAN-t továbbítják a trönkportok.",
      "A címkézetlen forgalom ebbe a VLAN-ba kerül.",
      "A natív VLAN mindig az 1-es VLAN és nem lehet letörölni."
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "A 802.1Q trönkportokon a natív VLAN kezeli a címkézetlen kereteket (alapértelmezetten az 1-es VLAN, de módosítható biztonsági okokból egy másikra)."
  },
  {
    "id": "ru-2019-35",
    "years": [
      2019
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Milyen vírus- vagy támadás fajta: a támadó telefonon felhívja a cég egy alkalmazottját és rendszergazdának kiadva magát elkéri tőle a jelszavát?",
    "options": [
      "Social engineering.",
      "DOS támadás.",
      "VOIP attack.",
      "Brute force."
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "A telefonos megszemélyesítéssel történő jelszó-kicsalás az emberi hiszékenységet használja ki, ezért social engineering (társadalmi manipuláció, ezen belül vishing) támadásnak nevezzük."
  },
  {
    "id": "ru-2019-36",
    "years": [
      2019
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Mit használ irányítási mértéknek alapértelmezés szerint a RIPv2 protokoll?",
    "options": [
      "Késleltetés.",
      "Sávszélesség.",
      "Megbízhatóság.",
      "Ugrásszám."
    ],
    "correct": [
      3
    ],
    "multi": false,
    "explanation": "A RIPv2 távolságvektor-alapú protokollként kizárólag az ugrásszámot (hop count) használja útválasztási metrikának; a sávszélességet és késleltetést figyelmen kívül hagyja."
  },
  {
    "id": "ru-2019-37",
    "years": [
      2019
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Milyen IPv6-cím az FE80::1?",
    "options": [
      "Érvénytelen (túl rövid).",
      "Localhost.",
      "Link-local.",
      "Multicast."
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "Az FE80::/10 tartományba tartozó címek az IPv6 link-local címek, ezért az FE80::1 egy érvényes, csak az adott helyi szegmensen belüli kommunikációra használt link-local cím."
  },
  {
    "id": "ru-2019-38",
    "years": [
      2019
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Mi az a lebegő statikus útvonal?",
    "options": [
      "Az alapértelmezettnél nagyobb adminisztratív távolsággal bevitt statikus útvonal.",
      "Szomszéd forgalomirányítón létrehozott statikus útvonal, dinamikus protokoll hozta át.",
      "Rejtett statikus útvonal, a forgalomirányító alapbeállításai közül nem törölhető.",
      "Kimenő interfész nélkül megadott statikus útvonal."
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "A lebegő statikus útvonal (floating static route) az alapértelmezett 1-nél nagyobb adminisztratív távolsággal beállított tartalékútvonal, amely csak az elsődleges útvonal kiesésekor kerül az irányítótáblába."
  },
  {
    "id": "ru-2019-39",
    "years": [
      2019
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Melyik az az üzenet, amelyet akkor küld egy állomás, ha ismert MAC-címhez keres IP-címet? (2019)",
    "options": [
      "ARP.",
      "SNMP.",
      "RARP.",
      "BOOTP."
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "A RARP (Reverse Address Resolution Protocol) egy ismert fizikai MAC-cím alapján kérdez le IP-címet. Az ellentétes irányú feloldást (IP-ből MAC-cím) az ARP végzi."
  },
  {
    "id": "ru-2019-40",
    "years": [
      2019
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Mivel kapcsolatos egy hálózati eszköz tulajdonságai között a \"WPS\" szöveg?",
    "options": [
      "Szülői felügyelet.",
      "Gombnyomásos egyszerű párosítás.",
      "Több hozzáférési pont közös SSID-t sugároz.",
      "Wifi titkosítási eljárás, a WPA2-nál fejlettebb, de processzorigényes."
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "A WPS (Wi-Fi Protected Setup) a vezeték nélküli eszközök gyors, gombnyomásos (vagy PIN-kódos) párosítását teszi lehetővé bonyolult kulcsbegépelés nélkül."
  },
  {
    "id": "ru-2019-41",
    "years": [
      2019
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Melyik üzenettel keres DHCP-szervert egy éppen bekapcsolt munkaállomás?",
    "options": [
      "DHCPREQUEST.",
      "DHCPSEARCH.",
      "DHCPQUERY.",
      "DHCPDISCOVER."
    ],
    "correct": [
      3
    ],
    "multi": false,
    "explanation": "A DHCP-folyamat (DORA) első lépéseként a kliens egy szórásos DHCPDISCOVER üzenetet küld a hálózatra, hogy megtalálja az elérhető DHCP-szervereket."
  },
  {
    "id": "ru-2019-42",
    "years": [
      2019
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Mi az alapszabály a kiterjesztett (extended) hozzáférési listák alkalmazására, hol helyezzük el őket?",
    "options": [
      "A forráshoz legközelebb.",
      "A hálózat legszűkebb pontján.",
      "A célhoz legközelebb.",
      "Az internetkapcsolat megosztását végző forgalomirányítón."
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "A kiterjesztett ACL-eket a forráshoz legközelebb érdemes elhelyezni, hogy a nem kívánt forgalmat már az elején eldobjuk és ne terhelje feleslegesen a hálózatot (a szabványos ACL a célhoz közel kerül)."
  },
  {
    "id": "ru-2019-43",
    "years": [
      2019
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Melyik internetkapcsolatot jellemezzük: hagyományos telefonvonalat használ, de telefonálhatunk is az internetezéssel egyszerre, a letöltési sebessége általában nagyobb, mint a feltöltési?",
    "options": [
      "Betárcsázós.",
      "ADSL.",
      "ISDN.",
      "VPN."
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "Az ADSL frekvenciaosztással lehetővé teszi a telefonálással egyidejű internetezést hagyományos réz telefonvonalon, és aszimmetrikus: a letöltési sebesség jóval nagyobb, mint a feltöltési."
  },
  {
    "id": "ru-2019-44",
    "years": [
      2019
    ],
    "source": "exam",
    "topic": "Programozás és adatbázis-kezelés",
    "prompt": "Melyik NEM algoritmus tulajdonság?",
    "options": [
      "Az adatok és a rajtuk végzett műveletek egy zárt rendszert alkotnak.",
      "Véges sok lépésből áll.",
      "Ugyanarra a bemenetre mindig ugyanazt az eredményt adja.",
      "Programozási nyelvtől független."
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "A véges lépésszám, az egyértelműség (determinizmus) és a nyelvfüggetlenség mind az algoritmus alaptulajdonságai. Az adatok és műveletek zárt rendszere inkább adattípusokra vagy algebrai struktúrákra jellemző, nem az algoritmusra."
  },
  {
    "id": "ru-2019-45",
    "years": [
      2019
    ],
    "source": "exam",
    "topic": "Programozás és adatbázis-kezelés",
    "prompt": "Melyik állítás igaz a következő kettes, tízes és tizenhatos számrendszerbeli számokra? (2019)",
    "options": [
      "10010 = 6516",
      "22210 > 110111102",
      "111100002 < EE16",
      "11010 > 6616"
    ],
    "correct": [
      3
    ],
    "multi": false,
    "explanation": "A számrendszerbeli indexekkel ellenőrizve: 110(10) > 66(16) = 102(10), tehát ez igaz. A többi hamis: 100(10) = 64(16) nem 65(16), 222(10) = 11011110(2), és 11110000(2) = 240 > EE(16) = 238."
  },
  {
    "id": "ru-2019-46",
    "years": [
      2019
    ],
    "source": "exam",
    "topic": "Programozás és adatbázis-kezelés",
    "prompt": "Mi lesz a hexadecimális eredmény, ha a decimális 222-höz hozzáadjuk a bináris 111 számot?",
    "options": [
      "E2.",
      "E3.",
      "E4.",
      "E5."
    ],
    "correct": [
      3
    ],
    "multi": false,
    "explanation": "A bináris 111 értéke tízes számrendszerben 4 + 2 + 1 = 7. Összeadva: 222 + 7 = 229. Hexadecimálisan 229 = 14 x 16 + 5, ami E5-nek felel meg."
  },
  {
    "id": "ru-2019-47",
    "years": [
      2019
    ],
    "source": "exam",
    "topic": "Programozás és adatbázis-kezelés",
    "prompt": "Mit jelent a FIRMWARE elnevezés?",
    "options": [
      "Egy adott programozási nyelven írt forráskódot egy másik programozási nyelvre lefordító segédprogram.",
      "Egy vállalat környezetére, belső működésére és a vállalat - környezet tranzakcióira vonatkozó hardver- és szoftvereszközök összessége.",
      "Olyan szoftvertípus, amely a hardvereszközbe van beépítve, és a hardver működtetéséhez szükséges legalapvetőbb feladatokat látja el.",
      "Hardvereszközöket közvetlenül kezelő, internetről frissíthető rövid program."
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "A firmware olyan, jellemzően nem felejtő memóriában (ROM/Flash) tárolt, hardverbe ágyazott szoftver, amely az eszköz legalapvetőbb indítási és működési feladatait látja el."
  },
  {
    "id": "ru-2019-48",
    "years": [
      2019
    ],
    "source": "exam",
    "topic": "Programozás és adatbázis-kezelés",
    "prompt": "Melyik szám a bináris megfelelője a következő MAC című: 00-40-F4-43-04-F4 hálózati kártyának?",
    "options": [
      "0100 0000 1111 0100 0100 0011 0000 0100 1111 0011 1111 0100",
      "0000 0000 0111 1010 0010 0001 1000 0010 0111 1001 1111 0100",
      "0000 0000 0100 0000 1111 0100 0100 0011 0000 0100 1111 0100",
      "0001 0000 0011 1101 0000 1000 0000 1010 0000 0100 1111 0100"
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "Hexadecimális jegyenként 4 bitre bontva: 00 = 0000 0000, 40 = 0100 0000, F4 = 1111 0100, 43 = 0100 0011, 04 = 0000 0100, F4 = 1111 0100. Ez pontosan a harmadik sorozattal egyezik meg."
  },
  {
    "id": "ru-2019-49",
    "years": [
      2019
    ],
    "source": "exam",
    "topic": "Programozás és adatbázis-kezelés",
    "prompt": "Mi lesz a következő logikai kifejezés eredménye? (A or (not (B xor C))) and (D or (not (A xor C)))), ha: A=0, B=0, C=0, D=0",
    "options": [
      "0.",
      "1.",
      "Hamis.",
      "Nem értelmezhető."
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "Behelyettesítve A=B=C=D=0 értéket: (B xor C) = 0, negáltja 1, így (0 or 1) = 1. Hasonlóan (A xor C) = 0, negáltja 1, így (0 or 1) = 1. Végül (1 and 1) = 1."
  },
  {
    "id": "ru-2019-50",
    "years": [
      2019
    ],
    "source": "exam",
    "topic": "Programozás és adatbázis-kezelés",
    "prompt": "Melyik a Huffmann-kódolás jellemzője?",
    "options": [
      "Veszteséges tömörítési eljárás.",
      "Minél gyakrabban fordul elő egy kódolandó szimbólum, annál hosszabb a kódja.",
      "A tömörítés és visszafejtés bináris fa adatszerkezet segítségével történik.",
      "Állandó kódhosszúságú."
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "A Huffman-kódolás veszteségmentes, változó kódhosszúságú eljárás, amely bináris fával épít prefixkódokat: a gyakoribb szimbólumok rövidebb, a ritkábbak hosszabb kódot kapnak."
  },
  {
    "id": "ru-2019-51",
    "years": [
      2019
    ],
    "source": "exam",
    "topic": "Programozás és adatbázis-kezelés",
    "prompt": "Melyik állítás IGAZ az Ön által tanult adatbázis-kezelő rendszerben?",
    "options": [
      "A redundancia az adatintegritás megszüntetését eredményezi.",
      "Elsődleges kulcs nélkül nem lehet táblákat létrehozni, de van lehetőség az elsődleges kulcsot idegen kulccsal helyettesíteni.",
      "A redundancia fölösleges adatismétlődést jelent.",
      "Egy törlő lekérdezéssel eltávolított adatok később még visszaállíthatók."
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "Adatbázisokban a redundancia felesleges adatismétlődést jelent, ami növeli a tárigényt és anomáliákhoz vezethet. Táblát elvileg elsődleges kulcs nélkül is létre lehet hozni, a törlő lekérdezés pedig tranzakció nélkül végleges."
  },
  {
    "id": "ru-2019-52",
    "years": [
      2019
    ],
    "source": "exam",
    "topic": "Programozás és adatbázis-kezelés",
    "prompt": "Mit végez el a következő SQL utasítássor? SELECT név, [cím város], átlag, ösztöndíj FROM diákok WHERE ([cím város]<>\"Budapest\") AND (ösztöndíj<=45000) AND (fiú=Yes) ORDER BY ösztöndíj;",
    "options": [
      "A 45.000 Ft alatti ösztöndíjjal rendelkező, nem budapesti fúk nevét, címét, átlagát adja meg, ösztöndíj szerinti csökkenő sorrendben.",
      "A 45.000 Ft és az alatti ösztöndíjjal rendelkező, nem budapesti fúk nevét, címét, átlagát adja meg, ösztöndíj szerinti növekvő sorrendben.",
      "A 45.000 Ft alatti ösztöndíjjal rendelkező, nem budapesti diákok nevét, címét, átlagát adja meg, ösztöndíj szerinti növekvő sorrendben.",
      "A 45.000 Ft alatti ösztöndíjjal rendelkező, nem budapesti fúk nevét, címét, átlagát adja meg, ösztöndíj szerinti növekvő sorrendben."
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "A <= operátor miatt a 45 000 Ft és az alatti ösztöndíjak is bekerülnek, a fiú=Yes szűri a fiúkat, a <>\"Budapest\" kizárja a budapestieket, az alapértelmezett ORDER BY pedig növekvő sorrendet ad."
  },
  {
    "id": "ru-2019-53",
    "years": [
      2019
    ],
    "source": "exam",
    "topic": "Programozás és adatbázis-kezelés",
    "prompt": "Mit végez el pontosan a következő programlista szerinti program? double r, m, A, V; do { Console.Write(\"r: \"); r = double.Parse(Console.ReadLine()); } while (r <= 0 || r > 100); m = 100; A = 2 * r* Math.PI*(r+m); V = Math.Pow(r,2) * Math.PI*m; Console.WriteLine(\"Felszín: \" + A); Console.WriteLine(\"Térfogat: \" + V); Console.ReadKey();",
    "options": [
      "Kiszámolja a henger felszínét és kiírja az eredményt.",
      "Kiszámolja és kiírja a henger térfogatát 2 tizedes pontossággal.",
      "Egy minimum 100 sugarú hengernek számolja és írja ki a felszínét és a térfogatát.",
      "Egy maximum 100 sugarú hengernek számolja és írja ki a felszínét és a térfogatát."
    ],
    "correct": [
      3
    ],
    "multi": false,
    "explanation": "A do-while ciklus addig kér be új sugarat, amíg r <= 0 vagy r > 100, vagyis csak 0 < r <= 100 (legfeljebb 100) értéket enged tovább. Ezután kiszámolja és kiírja a 100 magasságú henger felszínét (A) és térfogatát (V)."
  },
  {
    "id": "ru-2019-54",
    "years": [
      2019
    ],
    "source": "exam",
    "topic": "Programozás és adatbázis-kezelés",
    "prompt": "Melyik állítás igaz a NULL mezőre?",
    "options": [
      "A NULL mező az a mező, amely nem tartalmaz karaktereket. Ugyanaz, mint a nulla hosszú karakterlánc, de nem ugyanaz, mint a 0 értékű mező.",
      "A NULL mező az a mező, amely nem tartalmaz karaktereket. Ugyanaz, mint a nulla hosszú karakterlánc, vagy a 0 értékű mező.",
      "A NULL mező az a mező, amely nem tartalmaz karaktereket. Ugyanaz, mint a nulla hosszú mező, de nem ugyanaz, mint a 0 értékű karakterlánc.",
      "A NULL mező az a mező, amely nem tartalmaz karaktereket. Nem ugyanaz, mint a nulla hosszú karakterlánc, vagy a 0 értékű mező."
    ],
    "correct": [
      3
    ],
    "multi": false,
    "explanation": "SQL-ben és adatbázisokban a NULL érték hiányzó vagy ismeretlen adatot jelöl, ezért nem azonos sem a nulla hosszú karakterlánccal (\"\"), sem a 0 számértékkel."
  },
  {
    "id": "ru-2019-55",
    "years": [
      2019
    ],
    "source": "exam",
    "topic": "Programozás és adatbázis-kezelés",
    "prompt": "Mit ad meg a következő SQL lekérdezés? SELECT Szállítókód, Avg(Egységár) AS [Átlagos egységár] FROM Termékek GROUP BY Szállítókód HAVING (Avg(Egységár)>10.000);",
    "options": [
      "Megadja azokat a szállítókat, akik által szállított termékek átlagos egységára 10.000 forint fölött van.",
      "Megadja azokat a termékeket, melyek átlagos egységára 10.000 forint fölött van.",
      "Megadja azokat a termékeket, ahol az átlagos egységárak 10.000 forint fölött vannak, és megadja a nevüket.",
      "Átlagos egységárakat ad meg a szállítókra."
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "A GROUP BY Szállítókód szállítónként csoportosítja a termékeket, az Avg(Egységár) kiszámítja az átlagos egységárat, a HAVING pedig csak azokat a szállítókat hagyja meg, ahol ez az átlag 10 000 Ft felett van."
  },
  {
    "id": "ru-2019-57",
    "years": [
      2019
    ],
    "source": "exam",
    "topic": "Programozás és adatbázis-kezelés",
    "prompt": "Melyik HAMIS állítás a JAVA technológiára? (2019)",
    "options": [
      "Mobiltelefonon, kéziszámítógépen futó alkalmazásai is vannak.",
      "Az osztály (class) alapvető építőeleme az objektumorientált nyelveknek.",
      "Microsoft által fejlesztett programozási platform.",
      "A Java platform tartalmaz API-t (Application Programming Interface) a 2D és 3D grafikához."
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "Ez az állítás hamis: a Java platformot a Sun Microsystems fejlesztette ki (ma az Oracle birtokolja), nem a Microsoft (a Microsoft a .NET és a C# alkotója). A többi kijelentés igaz."
  },
  {
    "id": "ru-2019-58",
    "years": [
      2019
    ],
    "source": "exam",
    "topic": "Programozás és adatbázis-kezelés",
    "prompt": "Melyik az IGAZ a ciklusokra vonatkozóan általában?",
    "options": [
      "A ciklusmag az a rész, melyet ismételten futtat a ciklus.",
      "A ciklusokat végeselem analízisnél használjuk a leggyakrabban.",
      "Az ismételhetőség szempontjából van elől és középen tesztelő típusú ciklus.",
      "Feltételes ciklusnál pontosan ismerjük az ismétlések számát."
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "A ciklusmag az ismételten végrehajtott utasításblokk. A többi állítás hamis: a ciklusok tesztelés szerint elöl- vagy hátultesztelők, feltételes ciklusnál pedig előre nem tudjuk biztosan az ismétlések számát."
  },
  {
    "id": "ru-2019-59",
    "years": [
      2019
    ],
    "source": "exam",
    "topic": "Programozás és adatbázis-kezelés",
    "prompt": "Mit jelent a Virtuális metódus?",
    "options": [
      "Olyan metódus, amelynek a címét a program később, a futási időben oldja fel.",
      "Olyan metódus, amelynek a címét a program szerkesztési időben oldja fel.",
      "Olyan metódus, amelynek a címét a program fordítási időben oldja fel.",
      "Olyan metódus, amelynek a címe a háttértárolóra hivatkozik."
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "A virtuális metódus késői (dinamikus) kötést használ: a futási időben derül ki a tényleges objektumpéldány típusa alapján, hogy az öröklési hierarchia melyik metódusimplementációját kell meghívni."
  },
  {
    "id": "ru-2019-60",
    "years": [
      2019
    ],
    "source": "exam",
    "topic": "Programozás és adatbázis-kezelés",
    "prompt": "Mikor következik be a vírusfertőzések legnagyobb hányada?",
    "options": [
      "A vezérlőprogramok (driver) betöltése alatt.",
      "Fertőzött szoftver letöltésekor és futtatásakor.",
      "Az alkalmazói programok betöltésekor.",
      "A rendszer újraindítási folyamatának az elején."
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "A legtöbb vírusfertőzés úgy történik, hogy a felhasználó megbízhatatlan forrásból fertőzött szoftvert vagy fájlt tölt le, majd elindítja azt. A meghajtók és rendszerindítás során ez sokkal ritkább."
  },
  {
    "id": "ru-2019-61",
    "years": [
      2019
    ],
    "source": "exam",
    "topic": "Programozás és adatbázis-kezelés",
    "prompt": "Mit jelent a „Setup Wizard” kifejezés?",
    "options": [
      "Digitális áramkörökben a töltésléptetést egy sor egymáshoz sorosan kapcsolt áramköri elem közt valósítja meg.",
      "Ennél a módszernél a megvilágítás ideje kézzel állítható be.",
      "Egy olyan felhasználói felület, mely egy sor leegyszerűsített lépésen keresztül vezeti végig a felhasználót a beállítási folyamaton.",
      "Az általunk szerkesztett varázsló felületét állítja be."
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "A Setup Wizard (telepítő- vagy beállítóvarázsló) olyan interaktív felhasználói felület, amely egyszerű, egymást követő lépéseken vezeti végig a felhasználót a telepítés vagy konfigurálás során."
  },
  {
    "id": "ru-2019-62",
    "years": [
      2019
    ],
    "source": "exam",
    "topic": "Programozás és adatbázis-kezelés",
    "prompt": "Melyik szám a 1110 1001 0011 0110 bináris szám hexadecimális megfelelője?",
    "options": [
      "D936.",
      "D954.",
      "E754.",
      "E936."
    ],
    "correct": [
      3
    ],
    "multi": false,
    "explanation": "Négyes bitcsoportonként (nibble) átváltva: 1110 = 14 (E), 1001 = 9, 0011 = 3, 0110 = 6. Összeolvasva a hexadecimális érték E936."
  },
  {
    "id": "ru-2019-63",
    "years": [
      2019
    ],
    "source": "exam",
    "topic": "Programozás és adatbázis-kezelés",
    "prompt": "Mit jelent a dekompozíció művelet? (2019)",
    "options": [
      "A 2NF relációból az 1NF reláció szétbontással lesz előállítható.",
      "A 3NF relációból a 2NF reláció szétbontással lesz előállítható.",
      "Az 1NF relációból a 2NF reláció az úgynevezett szétbontással lesz előállítható.",
      "A 3NF relációból az 1NF reláció szétbontással lesz előállítható."
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "Az adatbázis-normalizálás során az első normálformából (1NF) a részleges funkcionális függőségek megszüntetésével, táblaszétbontással (dekompozícióval) jutunk el a második normálformába (2NF)."
  },
  {
    "id": "ru-2019-64",
    "years": [
      2019
    ],
    "source": "exam",
    "topic": "Programozás és adatbázis-kezelés",
    "prompt": "Melyik állítás igaz a HTML-re? (HyperText Markup Language)?",
    "options": [
      "Aktuális változata a v.7.3.",
      "Leíró nyelv, melyet szöveges formátumok weboldalra transzformálására fejlesztettek ki.",
      "Egy leíró nyelv, melyet weboldalak készítéséhez fejlesztettek ki.",
      "Egy olyan leírónyelv, amelynek segítségével különböző stíluslapokat hozhatunk létre és ágyazhatunk be."
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "A HTML (HyperText Markup Language) weboldalak szerkezetének leírására szolgáló jelölőnyelv. Stíluslapok készítésére a CSS szolgál, és a v.7.3-as verziószám sem valós (az aktuális szabvány a HTML5)."
  },
  {
    "id": "ru-2019-65",
    "years": [
      2019
    ],
    "source": "exam",
    "topic": "Programozás és adatbázis-kezelés",
    "prompt": "Melyik állítás igaz a buborékos rendezésre? (2019)",
    "options": [
      "A tömb elemei közül kiválasztjuk a legnagyobbat és az első helyre tesszük. Ezután a következő legkisebbet tesszük a második helyre, és így tovább.",
      "A rendezendő számok listáját két részre bontja, majd ezeket a részeket rekurzívan rendezi.",
      "A tömb elemei közül kiválasztjuk a legkisebbet és az első helyre tesszük. Ezután a következő legkisebbet tesszük a második helyre, és így tovább.",
      "Mindig 2 szomszédos elemet vizsgálunk meg, növekvő irányban. Ha az aktuális elemnél a következő elem kisebb, akkor felcseréljük a két elemet, majd haladunk tovább. Így növekvő sorrendben rendezünk."
    ],
    "correct": [
      3
    ],
    "multi": false,
    "explanation": "A buborékrendezés minden menetben szomszédos elemeket hasonlít össze, és rossz sorrend esetén felcseréli őket. A legkisebb/legnagyobb kiválasztása a kiválasztásos, a rekurzív kétfelé bontás az összefésüléses vagy gyorsrendezésre jellemző."
  },
  {
    "id": "ru-2019-66",
    "years": [
      2019
    ],
    "source": "exam",
    "topic": "Programozás és adatbázis-kezelés",
    "prompt": "Miért kell a funkcionális függőségek okozta redundanciát csökkenteni? (2019)",
    "options": [
      "Mindhárom válasz (b, c, d) helyes.",
      "Mert törlési anomáliát okozhatnak.",
      "Mert bővítési anomáliát okozhatnak.",
      "Mert módosítási anomáliát okozhatnak."
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "A funkcionális függőségek miatti felesleges adatismétlődés mindhárom klasszikus adatbázis-anomáliát okozhatja: új adat felvitelekor bővítési, átíráskor módosítási, sor törlésekor pedig törlési anomáliát."
  },
  {
    "id": "ru-2019-68",
    "years": [
      2019
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Milyen esetben fordulhatnak elő duplikált egyedi keretek a hálózatban?",
    "options": [
      "Nagymértékben terhelt hálózat esetén.",
      "Megszakadt fizikai kapcsolat helyreállítása során.",
      "Második rétegbeli kapcsoló újraindítása során.",
      "Második rétegbeli hurkot tartalmazó hálózat esetén."
    ],
    "correct": [
      3
    ],
    "multi": false,
    "explanation": "A 2. rétegű Ethernet-keretekben nincs TTL mező, ezért egy kapcsolási hurok (layer 2 loop) esetén a keretek végtelenül keringhetnek és több példányban érkezhetnek meg a célhoz, duplikált egyedi kereteket okozva."
  },
  {
    "id": "ru-2019-69",
    "years": [
      2019
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "OSPFv2 esetén milyen paranccsal konfigurálhat összevont útvonalat a hálózati rendszergazda, ha az area 20-ba tartozó 172.16.16.0/21, 172.16.24.0/22 és 172.16.28.0/22 hálózatokat összevontan szeretné hirdetni az area 0 irányába?",
    "options": [
      "R1(config-if)# ip ospf summary-address 172.16.8.0 0.0.7.255 area 20",
      "R1(config-rtr)# area 20 summary 172.16.8.0 0.0.15.255",
      "R1(config-rtr)# area 0 range 172.16.16.0 255.255.240.0",
      "R1(config-rtr)# area 20 range 172.16.16.0 255.255.240.0"
    ],
    "correct": [
      3
    ],
    "multi": false,
    "explanation": "A 172.16.16.0/21 (.16-.23), 172.16.24.0/22 (.24-.27) és 172.16.28.0/22 (.28-.31) együtt pontosan a 172.16.16.0/20 (255.255.240.0) tartományt fedi le. Az ABR-en a forrásterülethez kell kiadni az area 20 range parancsot alhálózati maszkkal."
  },
  {
    "id": "ru-2019-70",
    "years": [
      2019
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "FHRP használata esetén a virtuális IP címre küldött ARP kérés esetén a válaszban milyen MAC cím fog szerepelni?",
    "options": [
      "Virtuális MAC cím.",
      "Aktív MAC cím.",
      "Fizikai MAC cím.",
      "Tartalék MAC cím."
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "FHRP (például HSRP, VRRP) használatakor az aktív forgalomirányító a virtuális IP-címre érkező ARP-kérésre a virtuális MAC-címmel válaszol, így meghibásodáskor a tartalék router észrevétlenül át tudja venni a szerepét."
  },
  {
    "id": "ru-2019-71",
    "years": [
      2019
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Egy hálózati rendszergazda azt szeretné, hogy az állomások automatikusan generáljanak IPv6-címeket saját maguknak az RA-üzenetek felhasználásával, de a DNS-szerver címét egy DHCPv6-szervertől szerezzék be. Melyik címkiosztási módot kell konfigurálni?",
    "options": [
      "SLAAC.",
      "állapotmentes (stateless) DHCPv6.",
      "állapottartó (stateful) DHCPv6.",
      "Router Advertisement (RA) és EUI-64."
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "Az állapotmentes (stateless) DHCPv6-nál az állomások a SLAAC és az RA üzenetek alapján maguk állítják elő az IPv6-címüket, a kiegészítő paramétereket (például DNS-szerver) pedig a DHCPv6-szervertől kérik le."
  },
  {
    "id": "ru-2019-72",
    "years": [
      2019
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Az R2 forgalomirányítót most konfigurálták és a Gigabit Ethernet 0/0 interfészén csatlakozik az R1-hez. Az R1 konfigurációja helyes, de nem tud szomszédsági kapcsolatot létesíteni az R2-vel. Mi lehet a probléma?",
    "options": [
      "Ki kell adni az ipv6 unicast-routing parancsot router konfigurációs módban.",
      "Nincs megadva IPv6 cím a GigabitEthernet 0/1 interfészen.",
      "Nincs bekapcsolva az EIGRPv6 folyamat a GigabitEthernet 0/0 interfészen.",
      "A passive-interface parancs megakadályozza a \"hello\" csomagok küldését."
    ],
    "correct": [
      3
    ],
    "multi": false,
    "explanation": "Ha egy interfészen engedélyezve van a passive-interface parancs, a dinamikus forgalomirányító protokoll nem küld és nem fogad hello csomagokat azon a vonalon, így nem tud szomszédsági kapcsolatot kialakítani az R1-gyel."
  },
  {
    "id": "ru-2019-73",
    "years": [
      2019
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "A hálózati rendszergazda OSPFv3-protokollt konfigurál az Rtr1 forgalomirányítón. Milyen parancsokat kell kiadni ahhoz, hogy a forgalomirányító a Gi0/0 interfészéhez csatlakozó hálózatot hirdesse?",
    "options": [
      "Rtr1(config)# interface GigabitEthernet 0/0 Rtr1(config-if)# ipv6 ospf network area 0",
      "Rtr1(config)# interface GigabitEthernet 0/0 Rtr1(config-if)# ipv6 ospf 3 area 0",
      "Rtr1(config)# router ospf 3 Rtr1(config-rtr)# network 2001:db8:acad:A::/64 area 0",
      "Rtr1(config)# ipv6 router ospf 3 Rtr1(config-rtr)# ipv6 ospf neighbor 2001:db8:acad:A::/64 area 0"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "OSPFv3-ban az interfész bekapcsolása közvetlenül interfész-konfigurációs módban történik az ipv6 ospf <folyamat-id> area <terület> paranccsal, nem pedig a régebbi IPv4-es network utasítással."
  },
  {
    "id": "ru-2019-74",
    "years": [
      2019
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Egy rendszergazda a következő parancsokat adta ki az R1 forgalomirányítón: R1(config)# logging 192.168.10.2 R1(config)# logging trap 4 Milyen következtetés vonható le ebből a beállításból?",
    "options": [
      "Csak azok az üzenetek jelennek meg a syslog szerveren, amelyek fontossági szintje 4 vagy annál kisebb.",
      "A 3 vagy annál nagyobb fontossági szintű üzenetek nem jelennek meg a syslog szerveren, csak a forgalomirányító konzol kimenetén.",
      "A syslog szerveren csak a 4-es fontossági szintű üzenetek jelennek meg.",
      "Csak a 4 vagy annál kisebb fontossági szintű üzenetek jelennek meg a konzol kimeneten és továbbítódnak a syslog szerverhez."
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "A logging trap 4 parancs a 0-tól (emergencies) 4-ig (warnings) terjedő, tehát a 4-es vagy annál súlyosabb (kisebb sorszámú) naplóüzeneteket továbbítja a syslog szerverre; a konzol naplózási szintjét ez nem módosítja."
  },
  {
    "id": "ru-2019-75",
    "years": [
      2019
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Második rétegbeli redundancia megvalósítása érdekében két kapcsolót két keresztkötésű kábellel csatlakoztattak egymáshoz, és az STP protokollt letiltották. Mi történhet ebben az esetben?",
    "options": [
      "A később csatlakoztatott kábel szoftveresen automatikusan letiltásra kerül hurok kialakulásának elkerülése miatt.",
      "Az auto-mdix tulajdonság miatt a hálózat hiba nélkül, megfelelően működik.",
      "Szórási viharok fordulhatnak elő a hálózatban.",
      "A kapcsolók kiválasztják a kisebb portszámú összeköttetést és a továbbiakban azt használják."
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "Redundáns kapcsolatoknál STP nélkül 2. rétegbeli hurok jön létre, így a szórási (broadcast) keretek végtelenül köröznek és szórási vihart okozva megbénítják a hálózatot."
  },
  {
    "id": "ru-2019-77",
    "years": [
      2019
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Egy 000A.4172.6D52 fizikai című kliens PC EUI-64 módszer használatával generál magának IPv6 link-local címet. Mi lesz a generált link-local cím?",
    "options": [
      "FE80::A:41FF:FE72:6D52",
      "FE80::010A:41FF:FE72:6D52",
      "FE80::20A:41FF:FE72:6D52",
      "FE80::20A:41FE:FE72:6D52"
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "Az EUI-64 eljárás a 000A.4172.6D52 MAC-cím közepébe FFFE-t szúr (000A:41FF:FE72:6D52), majd invertálja a 7. (U/L) bitet, így az első oktett 00 helyett 02 lesz; a bevezető nullák elhagyásával FE80::20A:41FF:FE72:6D52 adódik."
  },
  {
    "id": "ru-2019-78",
    "years": [
      2019
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Melyik az az STP port típus, mely képes a forgalom továbbítására, de nem a gyökérponti hídhoz legközelebbi port?",
    "options": [
      "Gyökérport.",
      "Kijelölt port.",
      "Alternatív port.",
      "Tartalék port."
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "A kijelölt port (Designated Port) aktívan továbbítja a forgalmat egy adott szegmensen, míg a gyökérhídhoz legközelebbi port a gyökérport (Root Port); az alternatív és tartalék portok blokkolt állapotban vannak."
  },
  {
    "id": "ru-2019-79",
    "years": [
      2019
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Egy rendszergazda a következő parancsot adta ki az R1 forgalomirányítón: R1(config)#login block-for 600 attempts 2 within 30 Mit ért el a rendszergazda ezzel a beállítással?",
    "options": [
      "R1-re történő távoli bejelentkezéskor, ha egy felhasználó fél percen belül 2-szer hibásan jelentkezik be, akkor az ő távoli bejelentkezése 10 percig zárolva lesz.",
      "R1-re történő konzol vonali bejelentkezéskor, ha egy felhasználó fél percen belül 2-szer hibásan jelentkezik be, akkor az ő konzol vonali bejelentkezése 10 percig zárolva lesz.",
      "R1-re történő távoli bejelentkezéskor, ha egy felhasználó fél percen belül 2-szer hibásan jelentkezik be, akkor a távoli bejelentkezés mindenki számára 10 percig zárolva lesz.",
      "R1-re történő konzol vonali bejelentkezéskor, ha egy felhasználó fél percen belül 2-szer hibásan jelentkezik be, akkor a konzol vonali bejelentkezés mindenki számára 10 percig zárolva lesz."
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "A login block-for parancs 30 másodpercen belüli 2 sikertelen távoli (VTY) bejelentkezés után 600 másodpercre (10 percre) mindenki számára zárolja a távoli belépést; a konzol vonalra ez a védelem nem vonatkozik."
  },
  {
    "id": "ru-2019-80",
    "years": [
      2019
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Az alábbiak közül melyik az a biztonsági beállítás, mely során a kapcsoló portja err-disabled állapotba kerülhet?",
    "options": [
      "Portvédelem alkalmazása a porton protect vagy restrict mód használatával.",
      "PortFast és BPDU guard alkalmazása a porton.",
      "Root guard alkalmazása STP esetén.",
      "A port védett (protected) beállítása."
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "Ha egy PortFast és BPDU guard funkcióval védett porton BPDU keret érkezik, a kapcsoló biztonsági okból azonnal err-disabled állapotba helyezi azt; a protect és restrict módok nem tiltják le a portot, a root guard pedig root-inconsistent állapotot használ."
  },
  {
    "id": "ru-2019-81",
    "years": [
      2019
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Az alábbiak közül mely paramétereknek nem kell megegyezni két kapcsoló portjain, hogy közöttük EtherChannel jöhessen létre?",
    "options": [
      "Interfészek típusa (FastEthernet, GigabitEthernet).",
      "Interfészek MAC címe.",
      "Interfészek sebessége.",
      "VLAN-információ."
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "Az EtherChannel tagportjainak azonos típusúnak, sebességűnek és VLAN-beállításúnak kell lenniük, azonban az egyes fizikai interfészek saját MAC-címei eleve egyediek, így azoknak nem kell megegyezniük."
  },
  {
    "id": "ru-2019-82",
    "years": [
      2019
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "A 10.10.10.0/24 LAN állomásai nem kapnak IPv4-címet a vállalati DHCP-szervertől, amelynek címe 10.10.100.10/24. Hogyan tudja legegyszerűbben megoldani ezt a problémát a rendszergazda?",
    "options": [
      "Kiadja az ip helper-address 10.10.100.10 parancsot a forgalomirányító 10.10.10.0/24 hálózathoz tartozó interfészén.",
      "Kiadja a default-router 10.10.100.10 DHCP konfigurációs parancsot a 10.10.10.0/24 helyi hálózat átjáró forgalomirányítóján (gateway router).",
      "Kiadja az ip helper-address 10.10.10.0 parancsot a forgalomirányító 10.10.100.0/24 hálózathoz tartozó interfészén.",
      "Kiadja a network 10.10.100.0 255.255.255.0 DHCP konfigurációs parancsot a 10.10.10.0/24 helyi hálózat átjáró forgalomirányítóján (gateway router)."
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "Mivel a DHCP Discover szórásos üzenet és a router nem továbbítja más alhálózatba, a kliensek 10.10.10.0/24-es interfészén kiadott ip helper-address 10.10.100.10 parancs unicastként továbbítja a kérést a DHCP-szerver felé."
  },
  {
    "id": "ru-2019-83",
    "years": [
      2019
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Melyik protokoll vagy szolgáltatás állítható be úgy, hogy automatikusan küldjön üzenetet a rendszergazdának egy hálózati eseményről, például egy forgalomirányító túlzott CPU- használatáról?",
    "options": [
      "SNMP.",
      "Syslog.",
      "NTP.",
      "NetFlow."
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "Az SNMP protokoll trap üzenetekkel képes automatikus riasztást küldeni a menedzsmentrendszernek hálózati eseményekről (például magas CPU-terhelésről), míg a Syslog naplózásra, az NTP időszinkronra, a NetFlow forgalomelemzésre szolgál."
  },
  {
    "id": "ru-2019-84",
    "years": [
      2019
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Melyik három mérték paraméter alapértelmezett értéke 0 az EIGRP költségszámítás során?",
    "options": [
      "k1, k2, k3",
      "k2, k4, k5",
      "k1, k4, k5",
      "k2, k3, k5"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "Az EIGRP metrikaszámításában alapértelmezés szerint k1=1 (sávszélesség) és k3=1 (késleltetés), míg a k2, k4 és k5 súlyok értéke 0, ezért csak sávszélesség és késleltetés vesz részt a számításban."
  },
  {
    "id": "ru-2019-85",
    "years": [
      2019
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Miért csökkentik 1500 bájtról 1492-re az MTU-értéket egy PPPoE DSL-konfigurációjában?",
    "options": [
      "A CHAP-hitelesítés engedélyezéséhez.",
      "A torlódás csökkentése érdekében a DSL-vonalon.",
      "A PPPoE-fejléc befogadása miatt.",
      "Biztonságos csatorna létrehozásához."
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "A szabványos 1500 bájtos Ethernet MTU-ból 8 bájtot foglal el a PPPoE (6 bájt) és a PPP (2 bájt) fejléc, ezért a felesleges töredezettség elkerülésére 1492 bájtra csökkentik az MTU-értéket."
  },
  {
    "id": "ru-2019-86",
    "years": [
      2019
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Egy csak IPv6-os címekkel rendelkező forgalomirányítón OSPFv3 forgalomirányítást konfigurál a hálózati rendszergazda. Mi lesz az alábbi kiadott parancsok eredménye? Rtr1(config)#ipv6 unicast-routing Rtr1(config)#ipv6 router ospf 5 Rtr1(config-rtr)#exit Rtr1(config)#interface GigabitEthernet0/0 Rtr1(config-if)#no ip address Rtr1(config-if)#ipv6 address FE80::1 link-local Rtr1(config-if)#ipv6 address 2001:DB8:ACAD:1::1/64 Rtr1(config-if)#ipv6 ospf 5 area 0 Rtr1(config-if)#no shutdown Rtr1(config-if)#exit Rtr1(config)#interface GigabitEthernet0/1 Rtr1(config-if)#no ip address Rtr1(config-if)#ipv6 address FE80::1 link-local Rtr1(config-if)#ipv6 address 2001:DB8:ACAD:2::1/64 Rtr1(config-if)#ipv6 ospf 5 area 0 Rtr1(config-if)#no shutdown",
    "options": [
      "Az OSPFv3 folyamat nem indul el, mert nincs az eszköznek router-ID beállítva, és nem is tud magának választani.",
      "Az OSPFv3 folyamat nem indul el, mert több interfészen is egyforma link-local IPv6 cím szerepel.",
      "Az OSPFv3 folyamat elindul, és megfelelően működik.",
      "Az OSPFv3 folyamat elindul, de nem megfelelően fog működni, mert a network parancsokkal nem lettek felsorolva a hálózatok."
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "Az OSPFv3 működéséhez 32 bites Router ID kell, amelyet automatikusan csak aktív IPv4-címekből választ ki; tiszta IPv6-os eszközön kézi router-id beállítás nélkül a folyamat nem indul el (a közös link-local cím más interfészeken megengedett)."
  },
  {
    "id": "ru-2017-1",
    "years": [
      2017
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Mi jellemzi a 64 bites Windows operációs rendszert?",
    "options": [
      "Csak 16 GB RAM-ot képes kezelni.",
      "Beépített virtualizációs móddal rendelkező operációs rendszer.",
      "Memóriakezelési rendszere az eszköz teljesítményét javítja.",
      "RISC architektúrára épülő processzorokon fut."
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "A 64 bites Windows lényegesen nagyobb memóriaterületet képes megcímezni és hatékonyabb memóriakezelést biztosít (nem korlátozódik 16 GB-ra), ami javítja az eszköz teljesítményét; x86-64 architektúrán is fut, nem csak RISC-en."
  },
  {
    "id": "ru-2017-2",
    "years": [
      2017
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Melyik funkció billentyűvel tudjuk az utoljára működő beállításokkal elindítani a Windows operációs rendszerünket?",
    "options": [
      "F1.",
      "F8.",
      "F12.",
      "Alt-Z.",
      "Windows gomb."
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "A hagyományos Windows-verziókban indításkor az F8 billentyűvel hívható elő a speciális indítási menü, ahol kiválasztható az utolsó helyes konfigurációval való rendszerindítás."
  },
  {
    "id": "ru-2017-3",
    "years": [
      2017
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Virtuális gépek futtatásához mely hardver komponensek megfelelő megválasztása a legfontosabb?",
    "options": [
      "HDD típusa.",
      "RAM mérete.",
      "CPU típusa.",
      "Videókártya típusa."
    ],
    "correct": [
      1,
      2
    ],
    "multi": true,
    "explanation": "Több virtuális gép egyidejű futtatásánál a fizikai RAM mérete és a processzor (magok száma, hardveres virtualizációs támogatás) a legmeghatározóbb erőforrások a vendégrendszerek teljesítményéhez."
  },
  {
    "id": "ru-2017-4",
    "years": [
      2017
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Mivel lehet biztosítani hálózat kimaradás esetén a számítógép megfelelő leállítását?",
    "options": [
      "UPS",
      "ESD",
      "SPU",
      "RFI"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "A szünetmentes tápegység (UPS) áramszünet esetén akkumulátorról biztosít ideiglenes tápellátást, így a számítógép adatvesztés nélkül, szabályosan leállítható; az ESD elektrosztatikus kisülést, az RFI rádiófrekvenciás zavart jelöl."
  },
  {
    "id": "ru-2017-5",
    "years": [
      2017
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Melyik billentyű vagy billentyűkombináció lenyomásával léphetünk be a BIOS-ba leggyakrabban? (2017)",
    "options": [
      "Ctrl-Alt-Del.",
      "F8.",
      "Delete.",
      "F6.",
      "Ctrl-Break."
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "Asztali számítógépeken a BIOS/UEFI beállításaiba indításkor leggyakrabban a Delete billentyűvel léphetünk be; a Ctrl-Alt-Del újraindít, az F8 pedig a Windows indítási menüjét nyitja meg."
  },
  {
    "id": "ru-2017-6",
    "years": [
      2017
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Hibás hálózati kártya illesztőprogram telepítése után hogyan állítható vissza az előző verzió?",
    "options": [
      "A beállításjegyzékből (registry) törli a hibás illesztőprogramot.",
      "Új visszaállítási pontot hoz létre.",
      "Az Eszközkezelőben a hálózati kártya tulajdonságai ablakban kiválasztja az Illesztőprogram fület majd a Visszaállítást.",
      "A Vezérlőpult programok eltávolítása ablakban törli a hibás illesztőprogramot."
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "A Windows Eszközkezelőjében az adott eszköz Illesztőprogram fülén elérhető Visszaállítás funkció biztonságosan helyreállítja a korábban működő driververziót, kockázatos kézi beállításjegyzék-szerkesztés nélkül."
  },
  {
    "id": "ru-2017-7",
    "years": [
      2017
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Melyik állítás helyes az NTFS fájlrendszerre? (2017)",
    "options": [
      "Az NTFS észleli a hibás szektorokat.",
      "Könnyebb konfigurálni.",
      "4GB-nál nagyobb fájlokat is kezel.",
      "Partíció átméretezhetősége.",
      "Gyorsabb formázás."
    ],
    "correct": [
      2,
      3
    ],
    "multi": true,
    "explanation": "A FAT32-vel ellentétben az NTFS támogatja a 4 GB-nál nagyobb fájlokat és a partíciók rugalmas átméretezését is; emellett a hibás szektorok kezelését is támogatja, bár a hivatalos kulcs ezt a két jellemzőt emeli ki."
  },
  {
    "id": "ru-2017-8",
    "years": [
      2017
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Melyik állítás igaz a DDR2 és DDR3 RAM modulokra?",
    "options": [
      "Ugyanakkora feszültséggel működnek.",
      "Különböző számú érintkezővel rendelkeznek.",
      "Egyforma működési frekvenciát igényelnek az FSB-n.",
      "Különböző típusú DIMM foglalatot igényelnek."
    ],
    "correct": [
      3
    ],
    "multi": false,
    "explanation": "Bár az asztali DDR2 és DDR3 modulok egyaránt 240 érintkezősek, a csatlakozóbevágás eltérő helye miatt különböző típusú DIMM foglalatot igényelnek, és üzemi feszültségük valamint frekvenciájuk is eltér."
  },
  {
    "id": "ru-2017-9",
    "years": [
      2017
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Melyik interfész biztosítja, hogy a számítógép kikapcsolása nélkül külső eszközt csatlakoztassunk? (legalább kettő helyes válasz jelölendő)",
    "options": [
      "PS2",
      "RS232",
      "Firewire",
      "E-Sata",
      "PCIe"
    ],
    "correct": [
      1,
      2,
      3
    ],
    "multi": true,
    "explanation": "A FireWire és az eSATA szabványosan támogatja a működés közbeni csatlakoztatást (hot-plug), és a hivatalos vizsgakulcs az RS232 portot is elfogadja (míg a PS/2 és a belső PCIe nem csatlakoztatható kikapcsolás nélkül)."
  },
  {
    "id": "ru-2017-10",
    "years": [
      2017
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Egy rendszergazda hozzáférést kap az ügyfelek személyes adataihoz. Milyen kötelessége van ezzel kapcsolatban?",
    "options": [
      "Dokumentáljon mindent egy titkos naplófájlba.",
      "Küldje el a felettesének.",
      "Kezelje bizalmasan az adatokat.",
      "Készítsen biztonsági másolatot."
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "Az adatvédelmi és szakmai etikai szabályok szerint a rendszergazda kötelessége az ügyfelek személyes adatait szigorúan bizalmasan kezelni, és azokat jogosulatlanul harmadik félnek nem továbbítani."
  },
  {
    "id": "ru-2017-11",
    "years": [
      2017
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Milyen kábellel csatlakoztathatunk monitort a számítógéphez? (2017)",
    "options": [
      "HDMI",
      "Firewire",
      "VGA",
      "PS2",
      "USB"
    ],
    "correct": [
      0,
      2
    ],
    "multi": true,
    "explanation": "A HDMI digitális (kép és hang), a VGA pedig analóg videocsatlakozó monitorhoz; a FireWire adatátvitelre, a PS/2 billentyűzetre és egérre, az USB alapvetően perifériák csatlakoztatására szolgál."
  },
  {
    "id": "ru-2017-12",
    "years": [
      2017
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Melyik típusú internet kapcsolat képes a leggyorsabb átvitelre?",
    "options": [
      "Betárcsázós.",
      "ADSL.",
      "ISDN.",
      "Kábelmodem."
    ],
    "correct": [
      3
    ],
    "multi": false,
    "explanation": "A felsorolt technológiák közül a koaxiális kábeltévé-hálózaton működő kábelmodem kínálja a legnagyobb elérhető átviteli sebességet, megelőzve az ADSL-t, az ISDN-t és a betárcsázós modemet."
  },
  {
    "id": "ru-2017-13",
    "years": [
      2017
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Mely technológiá(ka)t használjuk PAN-hoz (személyes hálózat) való csatlakoztatás- kor?",
    "options": [
      "Infravörös.",
      "WIFI.",
      "WIMAX.",
      "Bluetooth.",
      "USB kábel."
    ],
    "correct": [
      0,
      3
    ],
    "multi": true,
    "explanation": "A személyes hálózatok (PAN) jellemző kis hatótávú vezeték nélküli technológiái a Bluetooth és az infravörös (IrDA); a Wi-Fi inkább LAN, a WiMAX pedig MAN szabvány."
  },
  {
    "id": "ru-2017-14",
    "years": [
      2017
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Feltéve, hogy az eszközeink nem támogatják az automatikus felismerést, mely esetben kell egyenes kötésű kábelt használnunk?",
    "options": [
      "Kapcsoló konzol bemenete és a PC soros portja között.",
      "Két kapcsoló között.",
      "Két PC között.",
      "Kapcsoló és forgalomirányító között."
    ],
    "correct": [
      3
    ],
    "multi": false,
    "explanation": "Automatikus felismerés (auto-MDIX) nélkül eltérő típusú hálózati eszközök, például kapcsoló és forgalomirányító összekötéséhez egyenes kötésű kábel kell; azonos eszközök közé keresztkötésű, konzolhoz pedig rollover kábel szükséges."
  },
  {
    "id": "ru-2017-15",
    "years": [
      2017
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Melyik érpárakat használja az 1000BaseT átvitel?",
    "options": [
      "1-2 és 3-6, de egyszerre ad és vesz is.",
      "Mind a 4 párt.",
      "3-4 és 5-6.",
      "Egy pár optikai kábelt."
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "Az 1000Base-T (Gigabit Ethernet) szabvány mind a négy csavart érpárt egyszerre használja kétirányú adatátvitelre, szemben a 10/100Base-TX-szel, amely csak az 1-2 és 3-6 párokat alkalmazza."
  },
  {
    "id": "ru-2017-16",
    "years": [
      2017
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Mi található a kapcsoló kapcsolótáblájában?",
    "options": [
      "Összetartozó IP-címek és MAC-címek.",
      "Összetartozó IP-címek és alhálózati maszk párosok.",
      "Összetartozó alhálózatok és kimenő interfészek.",
      "Összetartozó MAC-címek és portok."
    ],
    "correct": [
      3
    ],
    "multi": false,
    "explanation": "A 2. rétegbeli kapcsoló MAC-táblája (kapcsolótáblája) az eszközök MAC-címeit rendeli össze a kapcsoló megfelelő fizikai portjaival; az IP-címek és alhálózatok a 3. rétegbeli eszközök tábláiban szerepelnek."
  },
  {
    "id": "ru-2017-17",
    "years": [
      2017
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "A rendszergazda egy munkaállomás beállításakor elírta az alapértelmezett átjáró IP- címét. Mi igaz ebben az esetben?",
    "options": [
      "Az operációs rendszer figyelmeztet a hibára.",
      "A munkaállomás hálózata működni fog, de lassabban, mert fölösleges kéréseket kell küldenie.",
      "A forgalomirányító hibaüzenetet generál a rendszernaplóba.",
      "A munkaállomás az alhálózatán belüli eszközöket eléri."
    ],
    "correct": [
      3
    ],
    "multi": false,
    "explanation": "A helyi alhálózaton belüli kommunikáció közvetlenül, alapértelmezett átjáró nélkül zajlik (ARP és MAC-címek alapján), ezért hibás átjáró esetén is elérhetők maradnak a helyi eszközök, csak a külső hálózatok válnak elérhetetlenné."
  },
  {
    "id": "ru-2017-18",
    "years": [
      2017
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Melyik IP-cím osztályba tartozik a 152.66.130.2 cím?",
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
    "explanation": "A B osztályú IPv4-címek első oktettje 128 és 191 közé esik (binárisan 10 előtaggal), így a 152.66.130.2 cím B osztályba tartozik."
  },
  {
    "id": "ru-2017-19",
    "years": [
      2017
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "A forgalomirányító melyik memóriájában tárolódik az indító konfiguráció?",
    "options": [
      "ROM",
      "RAM",
      "NVRAM",
      "flash"
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "A Cisco forgalomirányítók a nem felejtő NVRAM memóriában tárolják az indító konfigurációt (startup-config), míg a RAM a futó konfigurációt, a flash az IOS-t, a ROM pedig az alapvető indítókódot őrzi."
  },
  {
    "id": "ru-2017-20",
    "years": [
      2017
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Mire használunk VLAN-okat?",
    "options": [
      "Vezeték nélküli kliensek csatlakoztatására.",
      "Kapcsoló szórási tartományokra darabolására.",
      "Forgalomirányítók egymás közötti információcseréjére.",
      "Számítógépek összekötésére kapcsoló nélkül."
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "A VLAN-ok logikailag több független szórási (broadcast) tartományra osztják a kapcsoló portjait, ezzel csökkentve a felesleges szórási forgalmat és növelve a hálózat biztonságát."
  },
  {
    "id": "ru-2017-21",
    "years": [
      2017
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Mely protokoll segítségével cserélnek a kapcsolók VLAN adatbázist?",
    "options": [
      "DTP",
      "NTP",
      "STP",
      "VTP"
    ],
    "correct": [
      3
    ],
    "multi": false,
    "explanation": "A VTP (VLAN Trunking Protocol) gondoskodik a VLAN-adatbázis szinkronizálásáról a kapcsolók között; a DTP a trönk egyeztetésére, az STP a hurkok elkerülésére, az NTP időszinkronizálásra való."
  },
  {
    "id": "ru-2017-22",
    "years": [
      2017
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Melyik a leggyorsabb kapcsolási mód?",
    "options": [
      "Indirekt kapcsolás.",
      "Közvetlen kapcsolás.",
      "Tárol és továbbít kapcsolás.",
      "Töredékmentes kapcsolás."
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "A közvetlen (cut-through) kapcsolás már a cél MAC-cím beolvasása után elkezdi a keret továbbítását, így ez a leggyorsabb mód; a töredékmentes 64 bájtot, a tárol és továbbít mód a teljes keretet ellenőrzi továbbítás előtt."
  },
  {
    "id": "ru-2017-23",
    "years": [
      2017
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Hogyan változik az ütközési zónák száma, ha egy kapcsolót forgalomirányítóra cserélünk?",
    "options": [
      "Nem változik.",
      "Csökken.",
      "Nő.",
      "Az egész hálózat egyetlen ütközési zóna lesz."
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "Mivel mind a kapcsoló, mind a forgalomirányító minden egyes interfésze külön ütközési tartományt képez, egy kapcsoló routerre cserélése azonos portszám mellett nem változtatja meg az ütközési zónák számát."
  },
  {
    "id": "ru-2017-24",
    "years": [
      2017
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Melyik hitelesítő protokollnak van jelszóvisszajátszások ellen is mechanizmusa?",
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
    "explanation": "A CHAP véletlenszerű kihívást és hash-elt választ használó háromutas kézfogása véd a jelszóvisszajátszásos (replay) támadások ellen, míg a PAP nyílt szövegként továbbítja a hitelesítési adatokat."
  },
  {
    "id": "ru-2017-25",
    "years": [
      2017
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Melyik rövidítés takar elsősorban vállalati rendszerekben használt hitelesítési funkciót?",
    "options": [
      "WPA-PSK",
      "SSID",
      "DMZ",
      "RADIUS"
    ],
    "correct": [
      3
    ],
    "multi": false,
    "explanation": "A RADIUS központi vállalati hitelesítési, jogosultság-ellenőrzési és naplózási (AAA) protokoll; a WPA-PSK előre megosztott kulcsot használ, az SSID hálózatnév, a DMZ pedig biztonsági hálózati zóna."
  },
  {
    "id": "ru-2017-26",
    "years": [
      2017
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Mi igaz a kapcsolók trönk kapcsolataira?",
    "options": [
      "Alapbeállítás szerint csak az 1-es VLAN-t továbbítják.",
      "A DTP protokoll trönk kapcsolatok egyeztetését végzi.",
      "A trönk kapcsolat legfeljebb egy felhasználói és egy hang VLAN-t továbbíthat.",
      "A trönk kapcsolat több natív VLAN továbbítására is képes, de biztonsági okokból nem ajánlott."
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "A DTP protokoll a kapcsolóportok trönk kapcsolatainak dinamikus egyeztetését végzi; alapértelmezetten a trönk minden VLAN-t továbbít (nem csak az 1-est), és pontosan egy natív VLAN-ja van."
  },
  {
    "id": "ru-2017-27",
    "years": [
      2017
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Két számítógép egy kapcsoló különböző portjaira csatlakozik, azonos VLAN-ba helyeztük a két portot, de a számítógépek nem tudják egymást pingelni. Mi lehet a baj?",
    "options": [
      "Az IP-címeik azonos alhálózatban vannak.",
      "Nem azonos operációs rendszer fut rajtuk.",
      "Egy portbiztonsági szabály letiltotta valamelyik portot.",
      "Valamelyik számítógép operációs rendszere nem támogatja a VLAN-okat."
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "Azonos kapcsolón és azonos VLAN-ban lévő gépek közötti kommunikációt egy aktiválódott portbiztonsági (port-security) szabály megszakíthat a port letiltásával; az azonos alhálózat éppen feltétele a közvetlen pingelésnek."
  },
  {
    "id": "ru-2017-28",
    "years": [
      2017
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Mit használ irányítási mértéknek alapesetben az EIGRP protokoll?",
    "options": [
      "Késleltetés és sávszélesség.",
      "Adminisztratív távolság.",
      "Ugrások száma.",
      "Sávszélesség, terhelés, költség."
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "Az EIGRP alapértelmezett súlyai (k1=1, k3=1, a többi 0) alapján a kompozit irányítási metrikáját kizárólag a sávszélesség és a késleltetés értékéből számítja ki."
  },
  {
    "id": "ru-2017-29",
    "years": [
      2017
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Milyen IPv6-cím az FF02::2?",
    "options": [
      "Szórásos cím.",
      "Csoportcím.",
      "Link-local cím.",
      "Localhost."
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "Az FF00::/8 előtagú IPv6-címek csoportcímek (multicast); konkrétan az FF02::2 a helyi link összes forgalomirányítóját megszólító csoportcím."
  },
  {
    "id": "ru-2017-30",
    "years": [
      2017
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Hogyan védekezhetünk konfigurálható kapcsolón a DHCP-kiéheztetéses támadások ellen? (2017)",
    "options": [
      "Megbízható portok beállítása dhcp snooping opcióval.",
      "Titkosított jelszavak használatával a DHCP-kiszolgálón.",
      "A kapcsoló beépített DHCP-kiszolgálójának kikapcsolásával.",
      "Ssh használatával telnet helyett."
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "A DHCP snooping funkcióval csak a megbízható (trusted) portokon engedélyezhetők a DHCP-szerver válaszai, a többi porton pedig szűrhetők és korlátozhatók a kérések, megakadályozva a DHCP-kiéheztetéses támadásokat."
  },
  {
    "id": "ru-2017-31",
    "years": [
      2017
    ],
    "source": "exam",
    "topic": "Programozás és adatbázis-kezelés",
    "prompt": "Mit jelent a dekompozíció művelet? (2017)",
    "options": [
      "A 3NF relációból a 2NF reláció szétbontással lesz előállítható.",
      "Az 1NF relációból 2NF reláció az úgynevezett szétbontással lesz előállítható.",
      "A 2NF relációból az 1NF reláció szétbontással lesz előállítható.",
      "A 3NF relációból az 1NF reláció szétbontással lesz előállítható."
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "A relációs adatbázisok normalizálásakor a dekompozíció (szétbontás) során az 1NF relációból a részleges függőségek külön táblákba választásával állítunk elő 2NF relációkat."
  },
  {
    "id": "ru-2017-32",
    "years": [
      2017
    ],
    "source": "exam",
    "topic": "Programozás és adatbázis-kezelés",
    "prompt": "Mit végez el a következő SQL utasítás? UPDATE dolgozók SET dolgozók.pótlékösszeg = [pótlékösszeg]*1.2 WHERE dolgozók.pótlékotkap=True AND dolgozók.férfi=True;",
    "options": [
      "20% pótlékemelésben részesíti a dolgozókat.",
      "20%-kal megemeli minden férfi dolgozó pótlékát.",
      "A pótlékban részesülő férfiak pótlékát megemeli 20%-kal.",
      "A pótlékalapot a férfiak részére megemeli 20%-kal."
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "Az 1.2-es szorzó 20%-os emelést jelent, a WHERE feltételben szereplő AND kapcsolat pedig csak azokra a férfiakra szűkíti a frissítést, akik valóban kapnak pótlékot."
  },
  {
    "id": "ru-2017-33",
    "years": [
      2017
    ],
    "source": "exam",
    "topic": "Programozás és adatbázis-kezelés",
    "prompt": "Mit lát el a következő SQL lekérdezés? SELECT Szállítókód, Avg(Egységár) AS [Átlagos egységár] FROM Termékek GROUP BY Szállítókód HAVING (Avg(Egységár)>55);",
    "options": [
      "Átlagos egységárakat ad meg a szállítókra.",
      "Kikeresi azokat a termékeket, melyek átlagos egységára 55 EUR fölött van.",
      "Kikeresi azokat a termékeket, ahol az átlagos egységárak 55 EUR fölött vannak, és megadja a nevüket.",
      "Kikeresi azokat a szállítókat, akik által szállított termékek átlagos egységára 55 EUR fölött van."
    ],
    "correct": [
      3
    ],
    "multi": false,
    "explanation": "A GROUP BY Szállítókód csoportosítja a termékeket szállítónként, az Avg(Egységár) átlagot számít csoportonként, a HAVING feltétel pedig kiszűri azokat a szállítókat, akiknél az átlagos egységár meghaladja az 55-öt (a feladat szerint EUR-ban)."
  },
  {
    "id": "ru-2017-34",
    "years": [
      2017
    ],
    "source": "exam",
    "topic": "Programozás és adatbázis-kezelés",
    "prompt": "Mit végez el a következőkben megadott program lista? using System; class Program { static public void Main() { int szam, oszto; do { Console.Write(\"szám: \"); szam = int.Parse(Console.ReadLine()); } while (szam < 0); oszto = 2; while (szam > 1) { while (szam % oszto == 0) { Console.WriteLine(oszto); szam = szam / oszto; } oszto = oszto + 1; } Console.ReadKey(); } }",
    "options": [
      "A bekért számig kiírja a prímszámokat.",
      "A megadott számról megállapítja, hogy prímszám-e.",
      "Az adott tartományból kiírja a bekért számmal osztható számokat.",
      "Prímtényezős szorzatra bontja fel a megadott számot."
    ],
    "correct": [
      3
    ],
    "multi": false,
    "explanation": "A belső ciklus 2-től növelve az osztót addig írja ki és osztja le vele a számot, amíg az maradék nélkül osztható, így a többszörös tényezőket is felsorolva prímtényezős szorzatra bontja a megadott számot."
  },
  {
    "id": "ru-2017-35",
    "years": [
      2017
    ],
    "source": "exam",
    "topic": "Programozás és adatbázis-kezelés",
    "prompt": "Melyik állítás igaz a következő kettes, tízes és tizenhatos számrendszerbeli számokra? (kettő jó megoldás van, de egyszerre csak az egyik jelölhető)",
    "options": [
      "18010 > B416",
      "101101002 < 18010",
      "19010 < BA16",
      "101110102 = BA16"
    ],
    "correct": [
      2,
      3
    ],
    "multi": true,
    "explanation": "A bináris 10111010 és a hexadecimális BA egyaránt 186-nak felel meg decimálisan, így a negyedik állítás igaz; a BA=186 és 190>186 miatt a harmadik állítás matematikailag hamis, bár a hivatalos vizsgakulcs (valószínűleg elírás miatt) azt is elfogadja."
  },
  {
    "id": "ru-2017-36",
    "years": [
      2017
    ],
    "source": "exam",
    "topic": "Programozás és adatbázis-kezelés",
    "prompt": "Mi a Compiler feladata?",
    "options": [
      "A szintaktikai és a szemantikai hibák kiszűrése.",
      "A szintaktikai és a szemantikai szabályok meghatározása.",
      "Magas szintű programozási nyelven írt programot értelmez a számítógép számára.",
      "A magas szintű programozási nyelven írt programkódot lefordítja a számítógép számára értelmezhető formátumra."
    ],
    "correct": [
      3
    ],
    "multi": false,
    "explanation": "A fordítóprogram (compiler) feladata, hogy a magas szintű programozási nyelven írt forráskódot előre lefordítsa a számítógép által értelmezhető gépi vagy köztes tárgykódú formátumra."
  },
  {
    "id": "ru-2017-37",
    "years": [
      2017
    ],
    "source": "exam",
    "topic": "Programozás és adatbázis-kezelés",
    "prompt": "A feltétel eredményétől függően, két különböző szekvencia végrehajtása között dönt a program.",
    "options": [
      "változó, kétszeres szelekció, állandó, többszörös szelekció",
      "állandó, kétszeres szelekció, változó, többszörös szelekció",
      "állandó, többszörös szelekció, változó, kétszeres szelekció",
      "változó, többszörös szelekció, állandó, kétszeres szelekció"
    ],
    "correct": [
      3
    ],
    "multi": false,
    "explanation": "Amikor a program egy feltétel eredményétől függően két különböző utasítássorozat közül választ, az kétszeres (kétágú) szelekció; a feladat hiányos szövege miatt a kétszeres szelekcióval végződő opció a helyes kulcs."
  },
  {
    "id": "ru-2017-38",
    "years": [
      2017
    ],
    "source": "exam",
    "topic": "Programozás és adatbázis-kezelés",
    "prompt": "Melyik kétoperandusú logikai művelet igazságtáblájában található egy HAMIS eredmény?",
    "options": [
      "XNOR",
      "OR",
      "AND",
      "XOR"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "A kétoperandusú OR (VAGY) művelet csak akkor ad hamis értéket, ha mindkét bemenete hamis, így igazságtáblájában pontosan egy HAMIS eredmény szerepel (AND: 3 hamis, XOR és XNOR: 2 hamis)."
  },
  {
    "id": "ru-2017-39",
    "years": [
      2017
    ],
    "source": "exam",
    "topic": "Programozás és adatbázis-kezelés",
    "prompt": "Melyik állítás IGAZ a tanult adatbázis-kezelő alkalmazásban? (2017, 39. feladat)",
    "options": [
      "Az SQL nézet a táblák nézetéből választható.",
      "Az INSERT INTO a frissítő lekérdezés SQL utasítása.",
      "Feltétel szerkesztésénél, tartományt a BETWEEN utasítással is megadhatunk.",
      "A „csoportszint hozzáadása” az űrlapoknál értelmezett művelet."
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "Az SQL/Access feltételekben a BETWEEN operátorral kényelmesen adható meg zárt értéktartomány; az INSERT INTO új rekordot szúr be, a frissítés az UPDATE, a csoportszint pedig jelentéseknél használatos."
  },
  {
    "id": "ru-2017-40",
    "years": [
      2017
    ],
    "source": "exam",
    "topic": "Programozás és adatbázis-kezelés",
    "prompt": "Melyik állítás IGAZ a tanult adatbázis-kezelő alkalmazásban? (2017, 40. feladat)",
    "options": [
      "Az 1:M:N kapcsolattípus a leggyakoribb a kapcsolatokban.",
      "Az elsődleges kulcs bizonyos esetekben tartalmazhat azonos értékeket.",
      "A frissítő lekérdezés (UPDATE) nem változtat a tárolt adatokon.",
      "Összegzéseket a GROUP BY záradékkal tudunk végezni."
    ],
    "correct": [
      3
    ],
    "multi": false,
    "explanation": "A GROUP BY záradék segítségével a rekordok csoportosíthatók és összesítő függvényekkel (SUM, AVG, COUNT) összegezhetők; az elsődleges kulcs mindig egyedi, az UPDATE módosít adatokat, a leggyakoribb kapcsolat az 1:N."
  },
  {
    "id": "ru-2017-41",
    "years": [
      2017
    ],
    "source": "exam",
    "topic": "Programozás és adatbázis-kezelés",
    "prompt": "Melyik állítás HAMIS a makro-vírusokra vonatkozóan?",
    "options": [
      "Főleg a DOC és XLS file-okat támadja meg.",
      "Amikor olyan elektronikus levelet próbálunk elolvasni, amely visual basic kódot tartalmaz, az Outlook lefuttatja a kódot és ezzel aktiválja a makró-vírust.",
      "Olyan vírusfajta, amely a számítógép erőforrásait olyan mértékben leterheli, hogy az komoly működési zavarokat okoz.",
      "Elsősorban E-mail-ek csatolt állományaival terjednek."
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "Hamis az az állítás, hogy a makrovírus lényege az erőforrások végzetes leterhelése (az inkább túlterheléses támadás vagy féreg sajátossága); a makrovírus dokumentumokba (DOC, XLS) ágyazott makrókódként terjed és hajt végre kártékony műveleteket."
  },
  {
    "id": "ru-2017-42",
    "years": [
      2017
    ],
    "source": "exam",
    "topic": "Programozás és adatbázis-kezelés",
    "prompt": "Melyik az IGAZ állítás az eljárásokra vonatkozóan?",
    "options": [
      "Paraméter nélküli eljárás nem létezik.",
      "Paraméterátadásban létezhet érték szerinti és cím szerinti.",
      "Egy érték előállítása a feladata.",
      "Közvetlen módon felszabadíthatók."
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "Az eljárásoknál érték szerinti (másolatátadó) és cím szerinti (referencia) paraméterátadás is létezhet; létezik paraméter nélküli eljárás, és egyetlen visszatérési érték előállítása a függvény feladata."
  },
  {
    "id": "ru-2017-43",
    "years": [
      2017
    ],
    "source": "exam",
    "topic": "Programozás és adatbázis-kezelés",
    "prompt": "Melyik a HAMIS állítás a JAVA technológiára vonatkozóan?",
    "options": [
      "Mobiltelefonon, kéziszámítógépen futó alkalmazásai is vannak.",
      "Microsoft által fejlesztett programozási platform.",
      "Az osztály (class) alapvető építőeleme az objektumorientált nyelveknek.",
      "A Java platform tartalmaz API-t a 2D és 3D grafikához. (Application Programming Interface)"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "Hamis, hogy a Java a Microsoft platformja lenne: a Java technológiát a Sun Microsystems fejlesztette ki (ma az Oracle birtokolja), míg a Microsoft a .NET/C# ökoszisztéma fejlesztője."
  },
  {
    "id": "ru-2017-44",
    "years": [
      2017
    ],
    "source": "exam",
    "topic": "Programozás és adatbázis-kezelés",
    "prompt": "Melyik állítás IGAZ a BitTorrent protokollra vonatkozóan?",
    "options": [
      "2P2 alapú fájlcserélő rendszer.",
      "A fájlok átviteléhez központi szervert használ.",
      "A kliensek a leggyakoribb fájldarabokat töltik le először.",
      "A hiányzó részhez, minden csomópont megkeresi a lehető leggyorsabb kapcsolatot, miközben ő is letöltésre kínálja fel a már letöltött fájldarabokat."
    ],
    "correct": [
      3
    ],
    "multi": false,
    "explanation": "A BitTorrent P2P (peer-to-peer) protokollként központi fájlszerver nélkül működik: minden kliens a leggyorsabb elérhető partnerektől tölti le a hiányzó fájldarabokat, miközben saját letöltött darabjait is megosztja másokkal."
  },
  {
    "id": "ru-2017-45",
    "years": [
      2017
    ],
    "source": "exam",
    "topic": "Programozás és adatbázis-kezelés",
    "prompt": "Mit jelent a SHAREWARE elnevezés?",
    "options": [
      "Jelképes áron terjeszthető program, mert már nem tervezik a továbbfejlesztését.",
      "A különböző fejlesztői környezetekben a Compilerek gyűjtőneve.",
      "Ingyenesen, de csak korlátozott mértékben és ideig terjeszthető, birtokolható és felhasználható szoftver.",
      "Egy olyan szoftverfajta, amely a hardvereszközbe van beépítve."
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "A shareware olyan üzleti modell, ahol a szoftver ingyenesen kipróbálható és terjeszthető, de korlátozott ideig vagy funkcionalitással, a teljes használathoz pedig licencvásárlás kell; a hardverbe épített kód a firmware."
  },
  {
    "id": "ru-2017-47",
    "years": [
      2017
    ],
    "source": "exam",
    "topic": "Programozás és adatbázis-kezelés",
    "prompt": "Melyik állítás igaz a buborékos rendezésre? (2017)",
    "options": [
      "A tömb elemei közül kiválasztjuk a legnagyobbat és az első helyre tesszük. Ezután a következő legkisebbet tesszük a második helyre, és így tovább.",
      "A rendezendő számok listáját két részre bontja, majd ezeket a részeket rekurzívan rendezi.",
      "A tömb elemei közül kiválasztjuk a legkisebbet és az első helyre tesszük. Ezután a következő legkisebbet tesszük a második helyre, és így tovább.",
      "Mindig 2 szomszédos elemet vizsgálunk meg, növekvő irányban. Ha az aktuális elemnél a következő elem kisebb, akkor felcseréljük a két elemet, majd így haladunk tovább. Így növekvő sorrendben rendezünk."
    ],
    "correct": [
      3
    ],
    "multi": false,
    "explanation": "A buborékrendezés szomszédos elempárokat hasonlít össze, és csere útján rendez növekvő sorrendbe, így minden körben a legnagyobb elem a tömb végére kerül; a két részre bontás rekurzívan a gyors- vagy összefésüléses rendezés."
  },
  {
    "id": "ru-2017-48",
    "years": [
      2017
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "A hálózati rendszergazda azt a feladatot kapta, hogy készítsen egy összevont útvonalat, melybe az alábbi alhálózatokat vonja össze: 10.0.128.0 10.0.129.0 10.0.130.0 10.0.131.0 10.0.132.0 10.0.133.0 10.0.134.0 10.0.135.0 Mi lesz az összevont hálózat azonosítója és netmaszkja? (2 jó válasz van)",
    "options": [
      "hálózat azonosító: 10.0.128.0",
      "hálózat azonosító: 10.0.132.0",
      "hálózat azonosító: 10.0.0.0",
      "netmaszk: 255.255.0.0",
      "netmaszk: 255.255.192.0",
      "netmaszk: 255.255.248"
    ],
    "correct": [
      0,
      4
    ],
    "multi": true,
    "explanation": "A 10.0.128.0 és 10.0.135.0 közötti 8 alhálózat kezdőcíme 10.0.128.0; legszűkebb összevont maszkjuk /21 (255.255.248.0) lenne, ám a hivatalos kulcs a hiányos 255.255.248 opció helyett a 255.255.192.0 (/18) maszkot fogadja el."
  },
  {
    "id": "ru-2017-49",
    "years": [
      2017
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Melyik két hálózat része a 192.168.32.0/22 összevont útvonalnak? (2 jó válasz van)",
    "options": [
      "192.168.35.0/24",
      "192.168.36.0/24",
      "192.168.33.0/24",
      "192.168.31.0/24",
      "192.168.37.0/24",
      "192.168.38.0/24"
    ],
    "correct": [
      0,
      2
    ],
    "multi": true,
    "explanation": "A 192.168.32.0/22 összevont útvonal 4 darab /24-es hálózatot fog össze a 3. oktett 32-35 tartományában (192.168.32.0/24-től 192.168.35.0/24-ig), így a 33.0/24 és a 35.0/24 tartozik bele."
  },
  {
    "id": "ru-2017-50",
    "years": [
      2017
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Miért nem jutnak érvényre az SW3 kapcsolón az SW2-n létrehozott VLAN-beli változások?",
    "options": [
      "A verziószámok megegyeznek.",
      "Hibás a VTP domain név vagy jelszó.",
      "SW3 transzparens módban van.",
      "A VTP V2 nincs engedélyezve."
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "A VTP transparent (transzparens) módban működő kapcsoló nem alkalmazza a saját VLAN-adatbázisára a kapott VTP-frissítéseket, csak továbbítja őket, ezért nem jelennek meg rajta az SW2-n létrehozott VLAN-ok."
  },
  {
    "id": "ru-2017-51",
    "years": [
      2017
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Miért szükséges VLSM-et használni? (2 jó válasz van)",
    "options": [
      "Kevés IP címet pazarol el.",
      "Megoldja a nem folytonos hálózatok problémáját.",
      "Így elegendő ugyanazt az alhálózati maszkot használni az egész hálózatban.",
      "Támogatja a hierarchikus címzési rendszert, és ezzel könnyen csökkenthetjük az irányítótáblák méretét.",
      "A csapkodó útvonalak csupán a VLSM felhasználásának köszönhetően nem okozzák az irányítótáblák gyakori megváltozását."
    ],
    "correct": [
      0,
      3
    ],
    "multi": true,
    "explanation": "A VLSM az igényekhez igazított alhálózatméretekkel csökkenti az elpazarolt IP-címek számát, és hierarchikus címzési felépítéssel támogatja az útvonal-összevonást, kisebb irányítótáblákat eredményezve."
  },
  {
    "id": "ru-2017-52",
    "years": [
      2017
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Hány cím áll rendelkezésre az alábbi konfiguráció alapján címfordításra? 2 pont R1(config)# ip nat pool A 10.10.170.33 10.10.170.43 netmaszk 255.255.255.240",
    "options": [
      "16",
      "15",
      "11",
      "10",
      "8"
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "A 10.10.170.33 és 10.10.170.43 közötti címkészlet a két végponttal együtt 43 - 33 + 1 = 11 felhasználható IP-címet tartalmaz címfordításra (mindegyik a /28-as alhálózaton belül van)."
  },
  {
    "id": "ru-2017-54",
    "years": [
      2017
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Mit takar a NULL0 bejegyzés az irányítótáblában?",
    "options": [
      "Ez egy saját fizikai interfész, amelyen keresztül a hálózat elérhető.",
      "Ez egy logikai interfész, amelynek segítségével a saját útvonalakat hirdetjük.",
      "Ez egy csak a saját routerre vonatkozó összefogás forrása.",
      "Ez egy logikai interfész, amelyen keresztül az összefogott útvonalak kerülnek hirdetésre.",
      "A no auto-summary parancs hatására megjelenő fizikai interfész."
    ],
    "correct": [
      3
    ],
    "multi": false,
    "explanation": "Összevont (summary) útvonalak esetén a router egy Null0 logikai interfészhez tartozó útvonalat hoz létre a hurokmentes működéshez és az összefogott útvonalak hirdetéséhez; az oda irányított, pontosabb egyezés nélküli csomagok eldobásra kerülnek."
  },
  {
    "id": "ru-2017-56",
    "years": [
      2017
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "A két routert OSPFv3 használatára konfigurálták, mégse alakítottak ki egymással szomszédsági viszonyt. Mi okozhatja a problémát?",
    "options": [
      "A routerrek ugyanazzal a router ID-val lettek konfigurálva.",
      "A routerek ugyanazt a prioritást használják.",
      "Mindkét router-t DR-nek választották meg.",
      "A routereknek nincs globális IPv6 címük konfigurálva a kapcsolat során használt FastEthernet 0/0 interfészre."
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "OSPFv3-ban minden forgalomirányítónak egyedi Router ID-val kell rendelkeznie; azonos Router ID esetén nem jön létre szomszédság (a globális IPv6-cím hiánya vagy az azonos prioritás önmagában nem akadály)."
  },
  {
    "id": "ru-2017-58",
    "years": [
      2017
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Mi a következménye a második rétegbeli szórási viharnak?",
    "options": [
      "CSMA/CD használata miatt a kliensek folyamatosan újraküldik a kereteket.",
      "Az ARP szórásos kérések visszakerülnek a küldő host-hoz.",
      "A kapcsolóhoz kerülő új keretek eldobásra kerülnek, mert a kapcsoló képtelen azt továbbítani.",
      "A kapcsolók túlterheltté válnak és a forgalomirányítók veszik át a helyüket a kerettovábbításban."
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "A 2. rétegbeli szórási vihar elárasztja a kapcsoló sávszélességét és puffermemóriáját, ezért az új beérkező kereteket a kapcsoló nem tudja továbbítani és eldobja azokat."
  },
  {
    "id": "ru-2017-59",
    "years": [
      2017
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "STP esetén a gyökérponti híd az az eszköz lesz, aminek: (2017)",
    "options": [
      "A legnagyobb a MAC címe.",
      "A legkisebb a MAC címe.",
      "A legkisebb a távolsága (Path cost).",
      "A legnagyobb az azonosítója (Bridge ID).",
      "A legkisebb az azonosítója (Bridge ID)."
    ],
    "correct": [
      4
    ],
    "multi": false,
    "explanation": "STP-ben a gyökérponti híd (Root Bridge) mindig az a kapcsoló lesz, amelynek a legkisebb a Bridge ID-ja (a prioritás és a MAC-cím együtt); a MAC-cím csak azonos prioritás esetén dönt."
  },
  {
    "id": "ru-2017-60",
    "years": [
      2017
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Mely jellemző a PPP protokollra? (3 jó válasz van)",
    "options": [
      "A Cisco eszközök alapértelmezett WAN protokollja a soros vonalakon.",
      "Támogatja a PAP illetve CHAP hitelesítést.",
      "A link-quality tulajdonsága miatt lekapcsolja azokat a portokat, amelyeken túl sok hibát észlel.",
      "Nem Cisco eszközhöz való csatlakozáskor is használható."
    ],
    "correct": [
      1,
      2,
      3
    ],
    "multi": true,
    "explanation": "A PPP gyártófüggetlen nyílt szabvány, támogatja a PAP és CHAP hitelesítést, valamint a link-quality ellenőrzéssel képes lekapcsolni a túl hibás vonalakat; a Cisco soros vonalak alapértelmezett protokollja viszont a HDLC."
  },
  {
    "id": "ru-2017-61",
    "years": [
      2017
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Ezzel a paranccsal engedélyezhető a Rapid PVST+ használata Cisco kapcsolókon:",
    "options": [
      "spanning-tree mode rapid-pvst",
      "spanning-tree rapid-pvst",
      "spanning-tree mode pvst+",
      "spanning-tree pvst rapid"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "Cisco kapcsolón globális konfigurációs módban a spanning-tree mode rapid-pvst parancs kapcsolja be a gyors konvergenciájú Rapid PVST+ protokollt."
  },
  {
    "id": "ru-2017-62",
    "years": [
      2017
    ],
    "source": "exam",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Melyik hozzáférési lista engedélyezi a 10.1.17.18-nak a 195.199.1.18-as IP című WEB kiszolgáló elérését? (2017)",
    "options": [
      "access-list 10 permit 10.1.17.18 0.0.0.17 any eq www",
      "access-list 100 permit ip host 10.1.17.18 195.199.1.18 eq 80",
      "access-list 100 permit ip host 10.1.17.18 195.199.1.18 0.0.0.0 eq 80",
      "access-list 100 permit tcp host 10.1.17.18 195.199.1.18 0.0.0.0 eq 80",
      "access-list 100 permit udp 10.1.17.18 0.0.0.0 195.199.1.18 0.0.0.0 eq 80"
    ],
    "correct": [
      3
    ],
    "multi": false,
    "explanation": "A webes (80-as portú) forgalom szűréséhez kiterjesztett ACL (100-as tartomány) és tcp protokoll szükséges; a host 10.1.17.18 és a 195.199.1.18 0.0.0.0 pontosan a kért forrás- és célcímet engedélyezi az eq 80 feltétellel."
  },
  {
    "id": "ru-2016-1",
    "years": [
      2016
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Mi jellemzi a 64 bites Windows operációs rendszert? Húzza alá a helyes válaszokat!",
    "options": [
      "Max. 64 GB RAM-ot képes kezelni.",
      "Több mint 128 GB RAM-ot is képes kezelni.",
      "Beépített virtualizációs móddal rendelkező operációs rendszer.",
      "RISC architektúrára épülő processzorokon fut."
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "A 64 bites Windows operációs rendszerek kiadástól függően több mint 128 GB rendszermemóriát is képesek megcímezni és kezelni, szemben a 32 bites változatok 4 GB-os korlátjával."
  },
  {
    "id": "ru-2016-2",
    "years": [
      2016
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Melyik billentyű kombinációval tudunk visszavonást kezdeményezni az operációs rendszerekben? Húzza alá a helyes válaszokat!",
    "options": [
      "SHIFT + Z",
      "CTRL + Z",
      "ALT + Z",
      "TAB + Z",
      "CMD + Z",
      "Windows gomb + Z"
    ],
    "correct": [
      1,
      4
    ],
    "multi": true,
    "explanation": "Operációs rendszerekben a visszavonás (Undo) szabványos billentyűkombinációja Windows és Linux rendszereken a Ctrl + Z, míg macOS környezetben a Cmd + Z."
  },
  {
    "id": "ru-2016-3",
    "years": [
      2016
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Döntse el melyik állítás igaz a RAID rendszerek szoftveres megvalósítására?",
    "options": [
      "Az operációs rendszer nyújt támogatást a megvalósításhoz.",
      "Hátránya, hogy költséges hardver komponenseket igényel a megvalósításhoz.",
      "Előnye, hogy csak a CPU-t terheli.",
      "Speciális driver programot használnak a megvalósításhoz.",
      "Hátránya, hogy a központi memóriát terheli, így nem rontja az számítógépes rendszer teljesítményét"
    ],
    "correct": [
      0,
      3
    ],
    "multi": true,
    "explanation": "A szoftveres RAID-et maga az operációs rendszer vagy speciális illesztőprogram valósítja meg drága vezérlőkártya nélkül; ugyanakkor terheli a processzort és a rendszermemóriát, így befolyásolhatja a teljesítményt."
  },
  {
    "id": "ru-2016-4",
    "years": [
      2016
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Melyik adatátviteli technológiára hat az EMI a legkevésbé?",
    "options": [
      "STP",
      "koaxiális",
      "optikai",
      "UTP",
      "vezetéknélküli átvitel"
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "Az optikai kábel fényjelekkel továbbítja az adatokat elektromos vezető nélkül, ezért gyakorlatilag érzéketlen az elektromágneses interferenciára (EMI), ellentétben a rézkábelekkel és a rádiós átvitellel."
  },
  {
    "id": "ru-2016-5",
    "years": [
      2016
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "A hálózati tápegység feladata: (Húzza alá a megfelelő folytatást!)",
    "options": [
      "Átalakítja a fali csatlakozóból érkező egyenáramot (DC) váltakozó árammá (AC).",
      "Átalakítja a fali csatlakozóból érkező váltakozó áramot (AC) egyenárammá (DC).",
      "Átalakítja a fali csatlakozóból érkező váltóáramot (DC) egyenárammá (AC).",
      "Átalakítja a fali csatlakozóból érkező egyenáramot (AC) váltóárammá (DC)."
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "A számítógép hálózati tápegysége a fali aljzatból érkező váltakozó áramot (AC) alakítja át a belső alkatrészek működéséhez szükséges kisfeszültségű egyenárammá (DC)."
  },
  {
    "id": "ru-2016-6",
    "years": [
      2016
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Virtuális gépek futtatására alkalmas munkaállomást akar az iskolai rendszergazda összeállítani. Ehhez mely hardver komponensek megfelelő megválasztása a legfontosabb? Húzza alá a megfelelő válaszokat!",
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
    "explanation": "Virtuális gépek futtatásához a bőséges operatív tár (RAM) és a virtualizációt támogató, elegendő maggal és sebességgel rendelkező processzor megválasztása a legfontosabb."
  },
  {
    "id": "ru-2016-7",
    "years": [
      2016
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Melyik meghatározások igazak a szubsztraktív színkeverésre?",
    "options": [
      "Alapszínei a vörös, zöld, kék.",
      "Alapszínei a cián, bíbor, sárga, fekete.",
      "Monitoroknál használt színkeverési eljárás",
      "Alapszínei a türkizkék, bíbor, sárga, kék",
      "Nyomdaiparban, nyomtatóknál használt színkeverési eljárás",
      "összeadó színkeverést jelent"
    ],
    "correct": [
      1,
      4
    ],
    "multi": true,
    "explanation": "A szubsztraktív (kivonó) színkeverés alapszínei a cián, bíbor, sárga és fekete (CMYK), és ezt a nyomdaiparban, nyomtatóknál alkalmazzák; az RGB additív színkeverés monitoroknál használatos."
  },
  {
    "id": "ru-2016-8",
    "years": [
      2016
    ],
    "source": "exam",
    "topic": "Információtechnológiai alapok",
    "prompt": "Az alábbi RAID szintek közül, melyek valós RAID szintek? Húzza alá a megfelelő válaszokat!",
    "options": [
      "RAID 0+1",
      "RAID 1+2",
      "RAID 1+0",
      "RAID 3+4"
    ],
    "correct": [
      0,
      2
    ],
    "multi": true,
    "explanation": "A RAID 0+1 (csíkozott tömbök tükrözése) és a RAID 1+0 (tükrözött párok csíkozása) létező, elterjedt kombinált RAID szintek; RAID 1+2 és RAID 3+4 nem létezik."
  },
  {
    "id": "ru-2016-9",
    "years": [
      2016
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Feltéve, hogy az eszközeink nem támogatják az automatikus felismerést, mely esetben NEM kell keresztkötésű kábelt használnunk?",
    "options": [
      "számítógép-kapcsoló között",
      "két kapcsoló között",
      "számítógép és a forgalomirányító RS232 konzol bemenete között",
      "forgalomirányító és hub között"
    ],
    "correct": [
      0,
      2,
      3
    ],
    "multi": true,
    "explanation": "Eltérő rétegbeli eszközök (számítógép-kapcsoló, router-hub) közé egyenes kötésű, a router RS-232 konzolportjához pedig rollover kábel kell; keresztkötésű kábel csak két azonos típusú eszköz (két kapcsoló) közé szükséges."
  },
  {
    "id": "ru-2016-10",
    "years": [
      2016
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Melyik ereket használja a félduplex 10BaseT átvitel?",
    "options": [
      "két érpárt: 1-2 és 3-6",
      "mind a négy érpárt, de felváltva",
      "a két szélső eret: 1-8",
      "a két középső eret: 4-5"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "A 10Base-T Ethernet két érpárt használ: az 1-2 és 3-6 vezetékeket (egyet adásra, egyet vételre), és félduplex módban egyszerre csak egyik irányban zajlik az átvitel."
  },
  {
    "id": "ru-2016-11",
    "years": [
      2016
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Mi alapján végzi kerettovábbítási döntéseit egy Ethernet kapcsoló?",
    "options": [
      "a csomag fejlécében szereplő cél IP-cím",
      "a keret fejléc TTL mezőjének értéke",
      "a keret fejlécének elején levő MAC-cím",
      "a kapcsoló saját MAC-címe"
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "Az Ethernet kapcsoló a 2. rétegben működik, így kerettovábbítási döntéseit a keret fejlécének elején szereplő cél MAC-cím és a belső MAC-táblája alapján hozza meg."
  },
  {
    "id": "ru-2016-12",
    "years": [
      2016
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Egy felhasználói operációs rendszert futtató munkaállomás IP-csomagot szeretne küldeni. Mikor van ehhez szüksége az alapértelmezett átjáróra?",
    "options": [
      "minden esetben",
      "akkor, ha az IP-csomag célja az alhálózaton kívül van",
      "akkor, ha az IP-csomag célja az alhálózaton belül van",
      "akkor, ha a keret célja a szórási MAC-cím"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "Az azonos alhálózaton lévő célállomásokat a gép közvetlenül eléri; az alapértelmezett átjáróra csak akkor van szükség, ha az IP-csomag célja a helyi alhálózaton kívül található."
  },
  {
    "id": "ru-2016-13",
    "years": [
      2016
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Mik vannak egy forgalomirányító irányítótáblájában? (2016)",
    "options": [
      "MAC-címek",
      "portok",
      "IP-alhálózatok",
      "bejövő interfészek"
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "A forgalomirányító irányítótáblája (routing table) az ismert IP-alhálózatokat és a hozzájuk vezető kimeneti interfészeket vagy következő ugrás címeket tárolja; a MAC-címek a kapcsolóban vannak."
  },
  {
    "id": "ru-2016-14",
    "years": [
      2016
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Mi igaz IPv6 használata esetén az üzenetszórásra?",
    "options": [
      "nincs, egyedi címzéses üzeneteket használ helyette",
      "nincs, csoportos címzéses üzeneteket használ helyette",
      "van, ugyanúgy működik, mint IPv4-ben, csak más a cím, mert az IPv6-cím hosszabb",
      "van, de ritkán használják"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "Az IPv6 teljesen megszüntette a szórásos (broadcast) címzést, és helyette célzottabb, kisebb hálózati terhelésű csoportos (multicast) üzeneteket használ."
  },
  {
    "id": "ru-2016-15",
    "years": [
      2016
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "A TCP protokoll melyik tulajdonsága valósít meg adatfolyamvezérlést?",
    "options": [
      "ablakozás",
      "háromfázisú kézfogás",
      "portszámok használata",
      "ütközésdetektálás"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "A TCP az ablakozás (sliding window) mechanizmusával valósít meg adatfolyamvezérlést, dinamikusan szabályozva a nyugtázás nélkül elküldhető adatmennyiséget a vevő fogadóképességéhez igazodva."
  },
  {
    "id": "ru-2016-16",
    "years": [
      2016
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Egy alkalmazás fejlesztője mikor választ TCP alapú átvitelt UDP helyett?",
    "options": [
      "amikor az UDP kapcsolatkiépítési folyamata túl lassú lenne",
      "amikor fontos, hogy az adatok egésze átérjen",
      "amikor portok használatára van szükség",
      "amikor nagyon alacsony sebességű az internetkapcsolat"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "A TCP kapcsolat-orientált és megbízható átvitelt nyújt nyugtázással, sorrendezéssel és újraküldéssel, ezért akkor választják UDP helyett, amikor elengedhetetlen, hogy minden adat hiánytalanul megérkezzen."
  },
  {
    "id": "ru-2016-17",
    "years": [
      2016
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Melyik NEM alkalmazási rétegbeli protokoll a felsoroltak közül?",
    "options": [
      "TCP",
      "ICMP",
      "IMAP",
      "RARP"
    ],
    "correct": [
      0,
      1,
      3
    ],
    "multi": true,
    "explanation": "Az IMAP az alkalmazási réteg levelezési protokollja; ezzel szemben a TCP szállítási, az ICMP hálózati, a RARP pedig adatkapcsolati rétegbeli protokoll."
  },
  {
    "id": "ru-2016-18",
    "years": [
      2016
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Melyik rövidítés kapcsolódik WLAN-ok biztonságához?",
    "options": [
      "WAP",
      "VLAN",
      "WEP",
      "VTP"
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "A WEP (Wired Equivalent Privacy) vezeték nélküli hálózatok (WLAN) régi titkosítási és biztonsági szabványa; a VLAN és VTP kapcsolási fogalmak, a WAP pedig általában a hozzáférési pont rövidítése."
  },
  {
    "id": "ru-2016-19",
    "years": [
      2016
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Melyik alhálózati maszk segítségével darabolhatunk C osztályú tartományt 4 egyenlő nagyságú alhálózatra? (2016)",
    "options": [
      "/26",
      "255.255.255.240",
      "255.255.252.0",
      "255.255.255.192"
    ],
    "correct": [
      0,
      3
    ],
    "multi": true,
    "explanation": "Egy C osztályú (/24) tartomány 4 egyenlő alhálózatra osztásához 2 bitet kell kölcsönözni (2^2=4), így /26-os prefixet és decimálisan 255.255.255.192-es maszkot kapunk."
  },
  {
    "id": "ru-2016-20",
    "years": [
      2016
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Mi igaz arra, amikor Cisco forgalomirányítóhoz konzolkapcsolatot szeretnénk csatlakoztatni?",
    "options": [
      "az ssh vagy a telnet protokollt engedélyeznünk kell a forgalomirányítón",
      "helyesen kell kiválasztanom a csatlakozás paramétereit, legelőször is a bitsebességet",
      "ez egy tipikus sávon belüli csatlakozási módszer",
      "a kapcsolat létrehozásakor a forgalomirányító IP-címét kell megadni"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "A konzolkapcsolat sávon kívüli (out-of-band) soros elérés, nem igényel IP-címet vagy SSH/Telnet beállítást, viszont a terminálprogramban helyesen kell megadni a soros paramétereket, elsőként a bitsebességet (általában 9600 bps)."
  },
  {
    "id": "ru-2016-21",
    "years": [
      2016
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Mi a hiba az alábbi IPv6-címmel: 2001:0DB8::ABCD::1234?",
    "options": [
      "0DB8 helyett DB8-at kell írni, így nem érvényes a cím",
      "két helyen van benne dupla kettőspont",
      "nem FE80-val kezdődik",
      "mindenhol dupla kettőspontnak kellene szerepelnie"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "Egy IPv6-címben a dupla kettőspont (::) csupán egyszer szerepelhet a csupa nulla blokkok rövidítésére; két helyen alkalmazva nem lenne egyértelműen visszaállítható a cím eredeti hossza."
  },
  {
    "id": "ru-2016-22",
    "years": [
      2016
    ],
    "source": "exam",
    "topic": "Számítógép-hálózatok",
    "prompt": "Mi az EUI-64? (2016)",
    "options": [
      "az IPv6 elődje 64 bites címekkel, amelyet nem vezettek be végül",
      "IPv6-címek interfész részének előállítása fizikai címből",
      "az IPv6 fejlécének neve (címek nélkül 64 bit hosszú)",
      "egy WAN-oknál használatos, 64 byte-os csomagokkal dolgozó pont-pont összeköttetés európai szabványa"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "Az EUI-64 eljárás a hálózati kártya 48 bites MAC-címéből (FFFE beszúrásával és a 7. bit invertálásával) képezi az IPv6-cím 64 bites interfész-azonosító részét."
  },
  {
    "id": "ru-2016-23",
    "years": [
      2016
    ],
    "source": "exam",
    "topic": "Programozás és adatbázis-kezelés",
    "prompt": "Melyik állítás NEM igaz a következő kettes, tízes és tizenhatos számrendszerbeli számokra?",
    "options": [
      "20010 > 110010002",
      "25510 = 10016",
      "18010 > AA16",
      "10100002 < 5016"
    ],
    "correct": [
      0,
      1,
      3
    ],
    "multi": true,
    "explanation": "Mivel 11001000(2)=200, 100(16)=256 és 1010000(2)=50(16)=80, a 200>200, 255=256 és 80<80 állítások mind hamisak; egyedül a 180>AA(16)=170 állítás igaz."
  },
  {
    "id": "ru-2016-24",
    "years": [
      2016
    ],
    "source": "exam",
    "topic": "Programozás és adatbázis-kezelés",
    "prompt": "Mit jelent a FIRMWARE elnevezés?",
    "options": [
      "Egy adott programozási nyelven írt forráskódot egy másik programozási nyelvre lefordító segédprogram.",
      "Egy vállalat környezetére, belső működésére és a vállalat - környezet tranzakcióira vonatkozó hardver- és szoftvereszközök összessége.",
      "Hardvereszközöket közvetlenül kezelő, internetről frissíthető rövid program.",
      "Olyan szoftvertípus, amely a hardvereszközbe van beépítve, és a hardver működtetéséhez szükséges legalapvetőbb feladatokat látja el."
    ],
    "correct": [
      3
    ],
    "multi": false,
    "explanation": "A firmware a hardvereszközök nem felejtő memóriájában tárolt alacsony szintű beépített szoftver, amely az eszköz alapvető működtetéséhez és inicializálásához szükséges feladatokat látja el."
  },
  {
    "id": "ru-2016-25",
    "years": [
      2016
    ],
    "source": "exam",
    "topic": "Programozás és adatbázis-kezelés",
    "prompt": "Mi lesz a hexadecimális eredmény, ha a decimális 200-ból levonjuk a bináris 1010 számot?",
    "options": [
      "BA",
      "BE",
      "CA",
      "CE"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "A bináris 1010 decimálisan 10, így 200 - 10 = 190; a 190 hexadecimális alakja 11*16 + 14 = BE."
  },
  {
    "id": "ru-2016-26",
    "years": [
      2016
    ],
    "source": "exam",
    "topic": "Programozás és adatbázis-kezelés",
    "prompt": "A felsoroltak közül melyik algoritmus tulajdonság?",
    "options": [
      "Véges számú lépésből áll.",
      "Programozási nyelvtől független.",
      "Ugyanarra a bemenetre mindig ugyanazt az eredményt adja.",
      "Az adatok és a rajtuk végzett műveletek egy zárt rendszert alkotnak."
    ],
    "correct": [
      0,
      1,
      2
    ],
    "multi": true,
    "explanation": "Az algoritmus alapvető tulajdonsága a végesség (véges számú lépés), a programozási nyelvtől való függetlenség és a determinizmus (azonos bemenetre mindig azonos eredmény); a zárt rendszer nem algoritmusjellemző."
  },
  {
    "id": "ru-2016-27",
    "years": [
      2016
    ],
    "source": "exam",
    "topic": "Programozás és adatbázis-kezelés",
    "prompt": "Melyik állítás NEM igaz a buborékos rendezésre?",
    "options": [
      "A tömb elemei közül kiválasztjuk a legnagyobbat és az első helyre tesszük. Ezután a következő legkisebbet tesszük a második helyre, és így tovább.",
      "A rendezendő számok listáját két részre bontja, majd ezeket a részeket rekurzívan rendezi.",
      "A tömb elemei közül kiválasztjuk a legkisebbet és az első helyre tesszük. Ezután a következő legkisebbet tesszük a második helyre, és így tovább.",
      "A tömb első elemét összehasonlítjuk az összes mögötte lévő tömb elemmel. Ha a következő tömb elem kisebb, akkor felcseréljük a két elemet, majd így haladunk a tömb végéig. Így növekvő sorrend alakul ki."
    ],
    "correct": [
      0,
      1,
      2
    ],
    "multi": true,
    "explanation": "Az első és harmadik opció kiválasztásos, a második pedig két részre bontó rekurzív rendezést ír le, ezért biztosan nem igazak buborékrendezésre; a hivatalos kulcs a negyedik opciót fogadja el (noha az szigorúan inkább cserés rendezést ír le)."
  },
  {
    "id": "ru-2016-28",
    "years": [
      2016
    ],
    "source": "exam",
    "topic": "Programozás és adatbázis-kezelés",
    "prompt": "Mi lesz a következő logikai kifejezés eredménye? (D and (not (A xor C))) xor (A and (not (B or C))), ha:A=1, B=1, C=1, D=0",
    "options": [
      "Nulla",
      "Igaz",
      "1",
      "Nem értelmezhető."
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "Behelyettesítve A=1, B=1, C=1, D=0: a bal oldal 0 and (not 0) = 0, a jobb oldal 1 and (not 1) = 0; a kettő kizáró vagy (xor) kapcsolata 0 xor 0 = 0 (nulla)."
  },
  {
    "id": "ru-2016-29",
    "years": [
      2016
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
    "explanation": "Minden hexadecimális jegyet 4 bitre átváltva (0=0000, 4=0100, F=1111, 3=0011) a 00-40-F4-43-04-F3 MAC-cím pontos bináris megfelelője: 0000 0000 0100 0000 1111 0100 0100 0011 0000 0100 1111 0011."
  },
  {
    "id": "ru-2016-30",
    "years": [
      2016
    ],
    "source": "exam",
    "topic": "Programozás és adatbázis-kezelés",
    "prompt": "Milyen feladatot lát el a következő algoritmus? Eljárás Ker: E:=1 V:=N L:=Hamis Ciklus amíg (E<=V) és Nem(L) I:=(E+V) Div 2 Elágazás A[I]>K esetén E:=I+1 A[I]<K esetén V:=I-1 A[I]=K esetén L:=Igaz Ind:=I Elágazás vége Ciklus vége Eljárás vége",
    "options": [
      "gyors rendezés",
      "gyors keresés",
      "logaritmikus keresés",
      "buborékos rendezés"
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "Az algoritmus a keresési tartomány középső elemét (I=(E+V) Div 2) vizsgálja, és minden lépésben megfelezi a vizsgált szakaszt, így ez a logaritmikus (bináris) keresés (bár az elágazás relációja csökkenő rendezettséghez illeszkedik)."
  },
  {
    "id": "ru-2016-31",
    "years": [
      2016
    ],
    "source": "exam",
    "topic": "Programozás és adatbázis-kezelés",
    "prompt": "Mit jelent a dekompozíció művelet? (2016)",
    "options": [
      "A 2NF relációból az 1NF reláció szétbontással lesz előállítható.",
      "A 3NF relációból az 2NF reláció szétbontással lesz előállítható.",
      "Az 1NF relációból 2NF reláció az úgynevezett szétbontással lesz előállítható.",
      "A 3NF relációból az 1NF reláció szétbontással lesz előállítható."
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "Normalizáláskor a dekompozíció (szétbontás) műveletével választjuk szét a részleges függőségeket tartalmazó táblát, így 1NF relációból állítunk elő 2NF relációkat."
  },
  {
    "id": "ru-2016-32",
    "years": [
      2016
    ],
    "source": "exam",
    "topic": "Programozás és adatbázis-kezelés",
    "prompt": "Mit végez el a következő SQL utasítás? UPDATE dolgozók SET dolgozók.pótlékösszeg = [pótlékösszeg]*1.15 WHERE dolgozók.pótlékotkap=True AND dolgozók.férfi=True;",
    "options": [
      "15% pótlékemelésben részesíti a dolgozókat.",
      "15%-kal megemeli minden férfi dolgozó pótlékát.",
      "A pótlékban részesülő férfiak pótlékát megemeli 15%-kal.",
      "A pótlékalapot a férfiak részére megemeli 15%-kal."
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "Az 1.15-tel való szorzás 15%-os növelést eredményez, a WHERE feltétel AND kapcsolata pedig csak a pótlékot kapó férfi dolgozókra korlátozza a módosítást."
  },
  {
    "id": "ru-2016-33",
    "years": [
      2016
    ],
    "source": "exam",
    "topic": "Programozás és adatbázis-kezelés",
    "prompt": "Mit lát el a következő SQL lekérdezés? SELECT Szállítókód, Avg(Egységár) AS [Átlagos egységár] FROM Termékek GROUP BY Szállítókód HAVING (Avg(Egységár)>100);",
    "options": [
      "Átlagos egységárakat ad meg a szállítókra.",
      "Kikeresi azokat a termékeket, melyek átlagos egységára 100 EUR fölött van.",
      "Kikeresi azokat a szállítókat, akik által szállított termékek átlagos egységára 100 EUR fölött van.",
      "Kikeresi azokat a termékeket, ahol az átlagos egységárak 100 EUR fölött vannak, és megadja a nevüket."
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "A GROUP BY Szállítókód szállítók szerint csoportosít, az Avg(Egységár) átlagárat számol csoportonként, a HAVING feltétel pedig a 100 fölötti átlagú szállítókat adja vissza (a vizsgafeladat szerint EUR-ban)."
  },
  {
    "id": "ru-2016-34",
    "years": [
      2016
    ],
    "source": "exam",
    "topic": "Programozás és adatbázis-kezelés",
    "prompt": "Mit végez el a következőkben megadott program lista? using System; class Program { static public void Main() { int szam, oszto; do { Console.Write(\"szám: \"); szam = int.Parse(Console.ReadLine()); } while (szam < 0); oszto = 2; while (szam > 1) { while (szam % oszto == 0) { Console.WriteLine(oszto); szam = szam / oszto; } oszto = oszto + 1; } Console.ReadKey(); } }",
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
    "explanation": "A beágyazott while ciklusok 2-től növelve az osztót addig írják ki és osztják le vele a számot, amíg az maradék nélkül osztható, így előállítják a szám prímtényezős felbontását."
  },
  {
    "id": "ru-2016-35",
    "years": [
      2016
    ],
    "source": "exam",
    "topic": "Programozás és adatbázis-kezelés",
    "prompt": "Melyik állítás igaz a következő kettes, tízes és tizenhatos számrendszerbeli számokra? (2016)",
    "options": [
      "101010102 < 17010",
      "17010 > AA16",
      "101110112 = BB16",
      "20010 > CC16"
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "A bináris 10111011 értéke 128+32+16+8+2+1 = 187, a hexadecimális BB pedig 11*16+11 = 187, így a kettő egyenlő; a többi állítás hamis (170<170, 170>170, 200>204)."
  },
  {
    "id": "ru-2016-36",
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
    "explanation": "A compiler (fordítóprogram) a magas szintű programozási nyelven írt forráskódot előre lefordítja a számítógép által végrehajtható gépi vagy köztes tárgykódú formátumra."
  },
  {
    "id": "ru-2016-37",
    "years": [
      2016
    ],
    "source": "exam",
    "topic": "Programozás és adatbázis-kezelés",
    "prompt": "A feltétel eredményétől függően, két különböző szekvencia végrehajtása között dönt a program.",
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
    "explanation": "Amikor a program egy feltétel eredményétől függően két eltérő utasítássorozat közül választ, azt kétszeres (kétágú) szelekciónak nevezzük; a csonkolt feladatban ezért a kétszeres szelekcióra végződő opció a helyes."
  },
  {
    "id": "ru-pred-01",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "Információtechnológiai alapok",
    "prompt": "Melyik memóriatípus használ fedélzeti hibajavító kódot (on-die ECC), és melyik szabvány vezette be ezt kötelezően a kliens moduloknál?",
    "options": [
      "DDR3",
      "DDR4",
      "DDR5",
      "SDRAM"
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "A DDR5 szabvány kötelezően tartalmaz on-die ECC hibajavítást a nagyobb cellasűrűség miatti belső bithibák javítására. Ez nem helyettesíti teljes mértékben a szerveroldali end-to-end ECC-t, de javítja a lapkaszintű megbízhatóságot."
  },
  {
    "id": "ru-pred-02",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "Információtechnológiai alapok",
    "prompt": "Melyik PCIe interfészgeneráció biztosít sávonként (x1) közel 4 GB/s egyirányú sávszélességet?",
    "options": [
      "PCIe 3.0",
      "PCIe 4.0",
      "PCIe 5.0",
      "PCIe 2.0"
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "A PCIe 5.0 32 GT/s jelátvitellel és 128b/130b kódolással sávonként kb. 3,94 GB/s egyirányú sebességet ad. A PCIe 4.0 ennek a fele (~1,97 GB/s), a PCIe 3.0 pedig a negyede (~0,985 GB/s)."
  },
  {
    "id": "ru-pred-03",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "Információtechnológiai alapok",
    "prompt": "Mi a TPM 2.0 biztonsági modul fő szerepe egy vállalati munkaállomáson?",
    "options": [
      "A grafikus kártya órajelének automatikus növelése",
      "Kriptográfiai kulcsok hardveres tárolása és rendszerintegritás-mérés",
      "A merevlemez szektorainak fizikai töredezettségmentesítése",
      "A hálózati kábelek elektromos túlfeszültség elleni védelme"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "A TPM 2.0 (Trusted Platform Module) elkülönített hardverben tárolja a titkosítási kulcsokat (például BitLockerhez) és PCR regiszterekben méri a rendszerindítási láncot. Szoftveresen nem másolható ki belőle a kulcs."
  },
  {
    "id": "ru-pred-04",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "Információtechnológiai alapok",
    "prompt": "Melyik biztonsági mentési szabály javasolja 3 másolat tárolását 2 eltérő adathordozón, ebből legalább 1 helyszínen kívüli példánnyal?",
    "options": [
      "RAID 0+1 stratégia",
      "3-2-1 mentési szabály",
      "CIA biztonsági hármas",
      "RPO-0 replikáció"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "A 3-2-1 szabály szerint legyen legalább 3 adatpéldány (1 éles és 2 mentés), 2 különböző médiatípuson, és legalább 1 külső helyszínen vagy felhőben. Így tűz, lopás vagy zsarolóvírus esetén is marad visszaállítható példány."
  },
  {
    "id": "ru-pred-05",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "Információtechnológiai alapok",
    "prompt": "Mit jelöl az RPO (Recovery Point Objective) mutató az üzletmenet-folytonossági tervezésben?",
    "options": [
      "A rendszer helyreállítására rendelkezésre álló maximális időt",
      "Az utolsó mentés óta elfogadható maximális adatvesztés időablakát",
      "A szerverterem éves rendelkezésre állási százalékát",
      "A mentési tároló teljes kapacitását terabájtban"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "Az RPO azt adja meg, legfeljebb mennyi időnyi adat veszhet el egy kieséskor (ez határozza meg a mentési gyakoriságot). Az RTO (Recovery Time Objective) ezzel szemben a leállás megengedett maximális időtartama."
  },
  {
    "id": "ru-pred-06",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "Információtechnológiai alapok",
    "prompt": "Melyik NVMe SSD méret- és csatlakozóformátum terjedt el leginkább modern alaplapokon PCIe x4 sávokkal?",
    "options": [
      "M.2 2280 (M-key)",
      "SATA Express",
      "IDE 40-tűs szalagkábel",
      "mSATA 2.5"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "Az M.2 2280 (22 mm széles, 80 mm hosszú) M-key modul négy PCIe sávot használ az NVMe protokollhoz, és kompakt mérete ellenére sokkal gyorsabb a SATA III (6 Gbit/s) határánál."
  },
  {
    "id": "ru-pred-07",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "Információtechnológiai alapok",
    "prompt": "Melyik állítás igaz az USB4 (és Thunderbolt 4) szabványokra? (Több válasz is helyes.)",
    "options": [
      "USB-C csatlakozót használnak",
      "Képesek PCIe és DisplayPort jelek egyidejű alagutazására",
      "Kizárólag USB 1.1 perifériákkal kompatibilisek",
      "Akár 40 Gbit/s adatátviteli sebességet támogatnak"
    ],
    "correct": [
      0,
      1,
      3
    ],
    "multi": true,
    "explanation": "Az USB4 és a Thunderbolt 4 egyaránt USB-C csatlakozóra épül, támogatja a 40 Gbit/s sávszélességet, valamint képes PCIe és DisplayPort forgalom alagutazására. Emellett visszafelé kompatibilisek a régebbi USB-szabványokkal is."
  },
  {
    "id": "ru-pred-08",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "Információtechnológiai alapok",
    "prompt": "Mi az UEFI Secure Boot elsődleges feladata a rendszerindítás során?",
    "options": [
      "A merevlemez titkosítási jelszavának automatikus megjegyzése",
      "Csak digitálisan aláírt, megbízható rendszerbetöltők indításának engedélyezése",
      "A hálózati interfész automatikus DHCP konfigurációja",
      "A CPU energiafogyasztásának felére csökkentése"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "A Secure Boot a firmware-ben tárolt tanúsítványokkal ellenőrzi a bootloaderek digitális aláírását, így megakadályozza a bootkit és aláíratlan kártevők betöltődését még az operációs rendszer indulása előtt."
  },
  {
    "id": "ru-pred-09",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "Információtechnológiai alapok",
    "prompt": "Melyik 80 PLUS tápegység-minősítés garantálja a legmagasabb hatásfokot a felsoroltak közül?",
    "options": [
      "80 PLUS Bronze",
      "80 PLUS Gold",
      "80 PLUS Platinum",
      "80 PLUS Titanium"
    ],
    "correct": [
      3
    ],
    "multi": false,
    "explanation": "A 80 PLUS sorrend alulról felfelé: Standard, Bronze, Silver, Gold, Platinum, Titanium. A Titanium 50%-os terhelésen akár 94-96%-os hatásfokot ér el, kevesebb hőveszteséggel és áramfogyasztással."
  },
  {
    "id": "ru-pred-10",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "Információtechnológiai alapok",
    "prompt": "Mire használják az S.M.A.R.T. technológiát háttértárak (HDD/SSD) üzemeltetésekor?",
    "options": [
      "A hálózati kártya VLAN címkézésére",
      "A meghajtó állapotának és közelgő meghibásodásainak előrejelzésére",
      "A partíciók automatikus tömörítésére",
      "A fájljogosultságok titkosítására"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "A Self-Monitoring, Analysis and Reporting Technology figyeli a hibás szektorokat, a hőmérsékletet, a kopási szintet és az írt adatmennyiséget (TBW), így időben jelezheti a csere szükségességét adatvesztés előtt."
  },
  {
    "id": "ru-pred-11",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "Számítógép-hálózatok",
    "prompt": "Melyik frekvenciasávot vezette be a Wi-Fi 6E és a Wi-Fi 7 (IEEE 802.11be) a 2,4 GHz és 5 GHz mellé?",
    "options": [
      "900 MHz",
      "6 GHz",
      "12 GHz",
      "60 GHz"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "A Wi-Fi 6E és a Wi-Fi 7 a 6 GHz-es (5,925-6,425 GHz Európában) sávot használja, amely kevésbé zsúfolt és szélesebb csatornákat (160/320 MHz) kínál alacsonyabb késleltetéssel."
  },
  {
    "id": "ru-pred-12",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "Számítógép-hálózatok",
    "prompt": "Mi a Wi-Fi 7 (802.11be) MLO (Multi-Link Operation) funkciójának lényege?",
    "options": [
      "Egyszerre több frekvenciasávon és csatornán keresztül képes adatot továbbítani",
      "Kötelezővé teszi a WEP titkosítás használatát minden kliensnél",
      "Korlátozza a kapcsolat sebességét 54 Mbit/s értékre",
      "Kizárólag vezetékes Ethernet kapcsolaton működik"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "Az MLO lehetővé teszi, hogy a kliens és az AP párhuzamosan használja például az 5 GHz-es és 6 GHz-es linkeket, ami növeli az áteresztőképességet és csökkenti a késleltetést interferencia esetén."
  },
  {
    "id": "ru-pred-13",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "Számítógép-hálózatok",
    "prompt": "Hány használható állomáscím (hoszt) címezhető egy 10.20.40.0/26 IPv4 alhálózatban?",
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
    "explanation": "A /26 maszk 32 - 26 = 6 hosztbitet hagy. Ez 2^6 = 64 címet jelent, amelyből levonva a hálózati és a szórási (broadcast) címet 62 használható állomáscím marad."
  },
  {
    "id": "ru-pred-14",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "Számítógép-hálózatok",
    "prompt": "Melyik szállítási rétegbeli protokollra épül a HTTP/3?",
    "options": [
      "TCP (TLS 1.2-vel)",
      "QUIC (UDP alapon, beépített TLS 1.3-mal)",
      "ICMPv6",
      "SCTP"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "A HTTP/3 az UDP-re épülő QUIC protokollt használja, amely beépített TLS 1.3 titkosítással, gyorsabb kapcsolatkiépítéssel (0-RTT/1-RTT) és streamenkénti függetlenséggel csökkenti a head-of-line blokkolást."
  },
  {
    "id": "ru-pred-15",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "Számítógép-hálózatok",
    "prompt": "Mi a WPA3-Personal (SAE) kulcsegyeztetés legfontosabb előnye a WPA2-PSK-hoz képest?",
    "options": [
      "Eltörli a jelszavak használatát minden hálózaton",
      "Védelmet nyújt az offline szótáralapú támadások ellen",
      "Csak a 2,4 GHz-es sávon működik",
      "Nyílt, titkosítatlan csatornán továbbítja az adatokat"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "A Simultaneous Authentication of Equals (SAE, Dragonfly) kézfogás megakadályozza, hogy a lehallgatott kézfogásból offline szótártámadással visszafejtsék a jelszót, és forward secrecy tulajdonságot is ad."
  },
  {
    "id": "ru-pred-16",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "Számítógép-hálózatok",
    "prompt": "Melyik IEEE 802.3 szabvány biztosít akár 90 W tápellátást egyetlen csavart érpáron (4PPoE / PoE++ Type 4)?",
    "options": [
      "IEEE 802.3af",
      "IEEE 802.3at",
      "IEEE 802.3bt",
      "IEEE 802.3u"
    ],
    "correct": [
      2
    ],
    "multi": false,
    "explanation": "A 802.3af legfeljebb 15,4 W, a 802.3at (PoE+) 30 W, míg a 802.3bt mind a négy érpárt használva Type 3 esetén 60 W, Type 4 esetén 90 W (PSE oldali) teljesítményt ad le."
  },
  {
    "id": "ru-pred-17",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "Számítógép-hálózatok",
    "prompt": "Melyik IPv6-cím prefix jelöli az egyedi helyi címeket (ULA, Unique Local Address)?",
    "options": [
      "fe80::/10",
      "fc00::/7",
      "ff00::/8",
      "2000::/3"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "Az fc00::/7 (gyakorlatban fd00::/8) az IPv6 privát tartományának megfelelő ULA prefix. Az fe80::/10 link-local, az ff00::/8 multicast, a 2000::/3 pedig globális unicast cím."
  },
  {
    "id": "ru-pred-18",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "Számítógép-hálózatok",
    "prompt": "Melyik két módszer biztosít titkosított DNS-lekérdezéseket a lehallgatás és hamisítás ellen? (Több válasz is helyes.)",
    "options": [
      "DoH (DNS over HTTPS, TCP/443)",
      "DoT (DNS over TLS, TCP/853)",
      "Plain DNS (UDP/53)",
      "NetBIOS (UDP/137)"
    ],
    "correct": [
      0,
      1
    ],
    "multi": true,
    "explanation": "A DoH (TCP/443 port) és a DoT (TCP/853 port) TLS-szel titkosítja a DNS-kéréseket és válaszokat. A hagyományos UDP/53 alapú DNS nyílt szövegű."
  },
  {
    "id": "ru-pred-19",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "Számítógép-hálózatok",
    "prompt": "Mi a WireGuard VPN fő előnye a hagyományos, régebbi OpenVPN vagy IPsec konfigurációkkal szemben?",
    "options": [
      "Nem használ kriptográfiai kulcsokat",
      "Kicsi, gyors kódbázis modern titkosítással és alacsony késleltetéssel",
      "Kizárólag TCP 80-as porton működik",
      "Csak Windows 98 rendszeren támogatott"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "A WireGuard kernelmodulként, nagyon rövid kódbázissal, UDP alapon és modern algoritmusokkal (ChaCha20, Poly1305, Curve25519) működik, ezért gyorsabb és könnyebben auditálható."
  },
  {
    "id": "ru-pred-20",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "Számítógép-hálózatok",
    "prompt": "Melyik szabványosítási portot és protokollt használja az SSH, illetve a NetConf (RFC 6241) hálózati menedzsment?",
    "options": [
      "SSH: TCP/22, NetConf SSH felett: TCP/830",
      "SSH: UDP/23, NetConf: UDP/161",
      "SSH: TCP/80, NetConf: TCP/443",
      "SSH: TCP/21, NetConf: TCP/25"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "Az SSH alapértelmezett portja a TCP/22, a NetConf pedig biztonságos SSH-csatornán a TCP/830 porton fut XML-alapú konfigurációkezeléshez."
  },
  {
    "id": "ru-pred-21",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Melyik Cisco IOS parancspár szükséges ahhoz, hogy egy interfészen elinduljon a DHCP Snooping mellett az ARP-hamisítás elleni DAI (Dynamic ARP Inspection) védelem?",
    "options": [
      "ip dhcp snooping és ip arp inspection vlan <id>",
      "no spanning-tree és ip route 0.0.0.0 0.0.0.0",
      "cdp run és lldp run",
      "switchport mode dynamic auto és no shutdown"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "A Dynamic ARP Inspection (DAI) a DHCP Snooping binding táblára támaszkodva ellenőrzi az ARP-csomagokat a nem megbízható (untrusted) portokon, ezért a DHCP Snooping engedélyezése előfeltétel."
  },
  {
    "id": "ru-pred-22",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Melyik Cisco IOS interfészparancs állítja be a Rapid-PVST+ környezetben a végpontokra néző portok azonnali Forwarding állapotát?",
    "options": [
      "spanning-tree portfast",
      "spanning-tree root primary",
      "switchport trunk encapsulation dot1q",
      "channel-group 1 mode active"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "A spanning-tree portfast parancs kihagyja a Listening és Learning várakozást hozzáférési portokon, így a kliensek azonnal kapnak DHCP-címet. BPDU Guarddal együtt érdemes használni."
  },
  {
    "id": "ru-pred-23",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "LACP (IEEE 802.3ad) linkaggregáció (EtherChannel) beállításakor melyik két módkombináció hoz létre sikeresen köteget? (Több válasz is helyes.)",
    "options": [
      "active és active",
      "active és passive",
      "passive és passive",
      "desirable és auto"
    ],
    "correct": [
      0,
      1
    ],
    "multi": true,
    "explanation": "Az LACP csak akkor épít fel EtherChannelt, ha legalább az egyik oldal active módban kezdeményez (active-active vagy active-passive). A passive-passive nem indít egyeztetést, a desirable/auto pedig a Cisco PAgP módja."
  },
  {
    "id": "ru-pred-24",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Melyik szabványos hálózati vezérlő és menedzsment-architektúra választja szét a vezérlősíkot (control plane) és az adatsíkot (data plane)?",
    "options": [
      "SDN (Software-Defined Networking)",
      "RIPv1",
      "Token Ring",
      "CSMA/CD"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "Az SDN központi vezérlőbe helyezi a döntéshozatalt (control plane), míg a kapcsolók és routerek a továbbításra (data plane) koncentrálnak. Ez automatizálható, programozható hálózatkezelést tesz lehetővé."
  },
  {
    "id": "ru-pred-25",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "OSPFv2 finomhangolásakor melyik parancs igazítja a referencia-sávszélességet 10 Gbit/s-os interfészek helyes költségszámításához?",
    "options": [
      "auto-cost reference-bandwidth 10000",
      "network 10.0.0.0 0.0.0.255 area 0",
      "passive-interface default",
      "default-information originate"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "Alapértelmezetten az OSPF referencia-sávszélessége 100 Mbit/s, ezért az 1 Gbit/s és 10 Gbit/s linkek is egyaránt 1-es költséget kapnak. A 10000 (Mbit/s) érték megkülönbözteti a gyorsabb linkeket."
  },
  {
    "id": "ru-pred-26",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Miért javasolt az SNMPv3 használata az SNMPv1/v2c helyett vállalati hálózatfelügyeletben?",
    "options": [
      "Csak a UDP/80 porton működik tűzfalbarát módon",
      "Hitelesítést és titkosítást (authPriv) nyújt a community string helyett",
      "Teljesen kiváltja az IP-címzést",
      "Kizárólag ICMP pinget küld"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "Az SNMPv1 és v2c nyílt szövegű community stringgel dolgozik, könnyen lehallgatható. Az SNMPv3 authPriv módban felhasználóalapú hitelesítést (SHA) és AES titkosítást alkalmaz."
  },
  {
    "id": "ru-pred-27",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Egy VLAN-ok közötti forgalomirányítást végző Layer 3 switchen melyik globális parancs aktiválja a tényleges csomagtovábbítást az SVI-k között?",
    "options": [
      "ip routing",
      "ip default-gateway",
      "spanning-tree mode rapid-pvst",
      "vtp mode transparent"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "Multilayer Cisco switchen az ip routing globális parancs kapcsolja be a 3. rétegbeli forgalomirányítást. Enélkül az SVI interfészek csak menedzsmentcímként működnek."
  },
  {
    "id": "ru-pred-28",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Mi történik Cisco switchen a BPDU Guard aktiválása után, ha egy PortFast hozzáférési porton egy másik switch BPDU kerete érkezik be?",
    "options": [
      "A port automatikusan trunk módba vált",
      "A port err-disabled állapotba kerül a hurok megakadályozására",
      "A switch törli az összes VLAN-t a VLAN-adatbázisból",
      "A csomagot továbbítja a root bridge irányába módosítás nélkül"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "A BPDU Guard azonnal letiltja (err-disabled) a PortFast portot, ha BPDU-t észlel rajta, így védi az STP topológiát a jogosulatlanul csatlakoztatott kapcsolóktól."
  },
  {
    "id": "ru-pred-29",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Melyik alapelv jellemzi a Zero Trust hálózati biztonsági modellt?",
    "options": [
      "A belső hálózatról érkező minden kapcsolat automatikusan megbízható",
      "Soha ne bízz alapból, minden kérést folyamatosan hitelesíts és jogosíts",
      "Minden szervert tűzfal nélkül közvetlenül az internetre kell tenni",
      "Elegendő egyetlen közös rendszergazdai jelszó az egész cégnél"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "A Zero Trust szerint a hálózati elhelyezkedés (LAN/VPN) önmagában nem jelent bizalmat: minden felhasználót, eszközt és erőforrás-hozzáférést ellenőrizni kell a legkisebb jogosultság elve alapján."
  },
  {
    "id": "ru-pred-30",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "Hálózatok konfigurálása és üzemeltetése",
    "prompt": "Melyik két összetevő csökkenti a jogosulatlan SSH-támadások kockázatát Cisco hálózati eszközökön? (Több válasz is helyes.)",
    "options": [
      "Telnet letiltása a VTY vonalakon (transport input ssh)",
      "VTY hozzáférés korlátozása ACL-lel (access-class)",
      "Az SSHv1 engedélyezése SHA helyett",
      "Közös, titkosítatlan enable password használata"
    ],
    "correct": [
      0,
      1
    ],
    "multi": true,
    "explanation": "A transport input ssh kikapcsolja a nyílt szövegű Telnetet, az access-class pedig csak a kijelölt menedzsment alhálózatról enged SSH-bejelentkezést. Emellett SSHv2 és enable secret ajánlott."
  },
  {
    "id": "ru-pred-31",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "Programozás és adatbázis-kezelés",
    "prompt": "Miért veszélyes a felhasználói bemenet közvetlen összefűzése SQL lekérdezésekbe, és mi a helyes védekezés?",
    "options": [
      "Lassítja a CPU-t; helyette nagybetűs SQL kulcsszavak kellenek",
      "SQL injection támadáshoz vezethet; helyette paraméterezett lekérdezéseket (prepared statement) kell használni",
      "Túl sok memóriát foglal; helyette CSV fájlba kell menteni mindent",
      "Elrontja a karakterkódolást; helyette Base64 kell a jelszóhoz"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "Összefűzéskor a támadó SQL-kódot injektálhat a lekérdezésbe. A paraméterezett lekérdezés (prepared statement) elválasztja az SQL szerkezetét a bemeneti adatoktól, így semlegesíti az injekciót."
  },
  {
    "id": "ru-pred-32",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "Programozás és adatbázis-kezelés",
    "prompt": "Melyik HTTP válaszkód jelzi REST API esetén, hogy egy új erőforrás sikeresen létrejött a POST kérés eredményeként?",
    "options": [
      "201 Created",
      "301 Moved Permanently",
      "401 Unauthorized",
      "503 Service Unavailable"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "A 201 Created szabványos REST válasz új erőforrás létrehozásakor (gyakran Location fejléccel). A 301 átirányítás, a 401 hiányzó/érvénytelen hitelesítés, az 503 pedig ideiglenes elérhetetlenség."
  },
  {
    "id": "ru-pred-33",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "Programozás és adatbázis-kezelés",
    "prompt": "Pythonban melyik blokk zárja le biztosan a megnyitott fájlt akkor is, ha feldolgozás közben kivétel történik?",
    "options": [
      "with open('adat.txt', 'r', encoding='utf-8') as f:",
      "for f in open('adat.txt'):",
      "if open('adat.txt'):",
      "import open('adat.txt')"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "A with kontextuskezelő automatikusan meghívja a fájlobjektum close() metódusát a blokk elhagyásakor, még hiba (kivétel) esetén is, így elkerülhető a fájlleírók szivárgása."
  },
  {
    "id": "ru-pred-34",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "Programozás és adatbázis-kezelés",
    "prompt": "Melyik Git parancs mutatja meg a munkakönyvtár és a staging terület (index) állapotát módosított vagy nem követett fájlokkal?",
    "options": [
      "git status",
      "git init",
      "git clone",
      "git push --force"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "A git status kilistázza, mely fájlok módosultak, melyek vannak commitra előkészítve (staged), és melyek nincsenek még nyilvántartásba véve (untracked) a tárolóban."
  },
  {
    "id": "ru-pred-35",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "Programozás és adatbázis-kezelés",
    "prompt": "Melyik SQL művelet egyesít két táblát úgy, hogy a bal oldali tábla összes sora megjelenik akkor is, ha nincs párja a jobb oldali táblában?",
    "options": [
      "INNER JOIN",
      "LEFT JOIN",
      "CROSS JOIN",
      "DROP TABLE"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "A LEFT (OUTER) JOIN megtartja a bal tábla minden rekordját, és NULL értéket ad a jobb tábla oszlopainak ott, ahol nincs egyezés. Az INNER JOIN csak az egyező sorokat tartja meg."
  },
  {
    "id": "ru-pred-36",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "Programozás és adatbázis-kezelés",
    "prompt": "Mire használják az SQL adatbázisban a tranzakciók ACID tulajdonságai közül az Atomicity (atomiság) elvét?",
    "options": [
      "A tranzakció műveletei vagy mind teljesülnek, vagy egyik sem lép érvénybe",
      "Minden táblát szöveges fájlként ment a merevlemezre",
      "Egyetlen adatbázis-felhasználót engedélyez egyszerre",
      "Automatikusan tömöríti az SQL parancsokat"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "Az atomiság garantálja a mindent vagy semmit végrehajtást: ha a tranzakció bármely lépése elbukik, ROLLBACK állítja vissza a korábbi konzisztens állapotot."
  },
  {
    "id": "ru-pred-37",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "Programozás és adatbázis-kezelés",
    "prompt": "Melyik állítás igaz a JSON adatformátumra modern webes és hálózati API-knál? (Több válasz is helyes.)",
    "options": [
      "Kulcs-érték párokra és tömbökre épül",
      "Emberileg olvasható, nyelvfüggetlen szöveges formátum",
      "A kulcsneveket kötelező kettős idézőjelbe tenni",
      "Megjegyzéseket (// vagy /* */) szabványosan támogat"
    ],
    "correct": [
      0,
      1,
      2
    ],
    "multi": true,
    "explanation": "A JSON objektumokból (kulcs-érték párok) és listákból álló szöveges formátum, amelyben a kulcsokat dupla idézőjelbe kell tenni. A szabványos JSON nem engedélyez megjegyzéseket."
  },
  {
    "id": "ru-pred-38",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "Programozás és adatbázis-kezelés",
    "prompt": "Miért nem célszerű a jelszavakat közönséges MD5 vagy SHA-256 hashként tárolni só (salt) nélkül?",
    "options": [
      "Az MD5 és a sima SHA-256 túl gyorsak, ezért szivárványtáblákkal és brute-force módszerrel könnyen törhetők",
      "A só használata lelassítja a HTTPS titkosítást",
      "A SHA-256 csak számjegyeket képes feldolgozni",
      "Egy adatbázis mező legfeljebb 8 karakter hosszú lehet"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "Jelszavakhoz egyedi, véletlen sóval kombinált, szándékosan lassú és memóriaigényes függvényeket (például Argon2id, bcrypt vagy scrypt) kell használni, amelyek hatékonyan fékezik a találgatást."
  },
  {
    "id": "ru-pred-39",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "Programozás és adatbázis-kezelés",
    "prompt": "Mi a célja a CI/CD folyamatban futtatott automatizált egységteszteknek (unit test)?",
    "options": [
      "Az egyes függvények, modulok helyes működésének gyors ellenőrzése minden módosítás után",
      "A fizikai szerverek tápegységének terheléses tesztelése",
      "A DNS-zónák kézi frissítése havonta",
      "A felhasználói jelszavak automatikus megosztása e-mailben"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "Az egységtesztek elszigetelten ellenőrzik a kód kis részeit, így még az élesítés (deployment) előtt gyorsan kiszűrik a regressziós hibákat."
  },
  {
    "id": "ru-pred-40",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "Programozás és adatbázis-kezelés",
    "prompt": "Melyik SQL záradékkal szűrhetjük a GROUP BY által képzett csoportok összesített (aggregált) értékeit?",
    "options": [
      "WHERE",
      "HAVING",
      "ORDER BY",
      "DISTINCT"
    ],
    "correct": [
      1
    ],
    "multi": false,
    "explanation": "A WHERE a csoportosítás előtt szűri az egyes sorokat, míg a HAVING a GROUP BY után az aggregált értékekre (például HAVING COUNT(*) > 5) alkalmaz feltételt."
  },
  {
    "id": "ru-pred-41",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "Hálózati operációs rendszerek",
    "prompt": "Melyik Linux parancs jeleníti meg egy systemd szolgáltatás (például nginx) állapotát és legutóbbi naplóbejegyzéseit?",
    "options": [
      "systemctl status nginx",
      "ls -la nginx",
      "chmod 755 nginx",
      "ip addr show nginx"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "A systemctl status <szolgáltatás> kiírja, hogy az egység fut-e (active), mi a PID-je, valamint az utolsó néhány journald naplósort."
  },
  {
    "id": "ru-pred-42",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "Hálózati operációs rendszerek",
    "prompt": "Linuxon milyen hozzáférést jelent a chmod 640 konfig.conf jogosultságbeállítás?",
    "options": [
      "Tulajdonos: olvasás és írás, csoport: olvasás, mások: semmi",
      "Mindenki szabadon olvashatja, írhatja és futtathatja",
      "Csak a tulajdonos futtathatja, mások semmit nem tehetnek",
      "Tulajdonos: csak olvasás, csoport és mások: írás"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "Oktális jelölésben a 6 (4+2) olvasást és írást, a 4 csak olvasást, a 0 pedig jogosultságmegvonást jelent (tulajdonos: rw, csoport: r, mások: nincs jog). Konfigurációs fájloknál gyakori biztonságos beállítás."
  },
  {
    "id": "ru-pred-43",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "Hálózati operációs rendszerek",
    "prompt": "Melyik parancs listázza ki egy Linux szerveren a jelenleg figyelő (LISTENING) TCP portokat és a hozzájuk tartozó folyamatokat?",
    "options": [
      "ss -tlnp",
      "cat /etc/fstab",
      "df -h",
      "uptime"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "Az ss (socket statistics) a netstat modern utódja: a -t TCP, -l figyelő socketek, -n numerikus portok, -p pedig a folyamat neve és PID-je."
  },
  {
    "id": "ru-pred-44",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "Hálózati operációs rendszerek",
    "prompt": "PowerShellben melyik cmdlet adja vissza a jelenleg futó (Running) Windows szolgáltatások listáját?",
    "options": [
      "Get-Service | Where-Object {$_.Status -eq 'Running'}",
      "Get-ChildItem -Recurse",
      "Test-Connection localhost",
      "Clear-Host"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "A Get-Service lekéri a szolgáltatásokat objektumként, a Where-Object pedig az objektum Status tulajdonsága alapján csak a futó példányokat szűri ki."
  },
  {
    "id": "ru-pred-45",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "Hálózati operációs rendszerek",
    "prompt": "Active Directory környezetben mi a különbség a gMSA (Group Managed Service Account) és egy sima felhasználói szolgáltatásfiók között?",
    "options": [
      "A gMSA jelszavát az Active Directory automatikusan kezeli és rendszeresen cseréli",
      "A gMSA csak USB meghajtóról indítható el",
      "A gMSA nem használható Windows Serveren",
      "A gMSA kikapcsolja a Kerberos hitelesítést"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "A gMSA erős, komplex jelszavát az AD automatikusan rotálja és több kiszolgáló között is biztonságosan megosztja, így csökken a lejáró vagy kiszivárgó szolgáltatásjelszavak kockázata."
  },
  {
    "id": "ru-pred-46",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "Hálózati operációs rendszerek",
    "prompt": "Melyik Linux konfigurációs fájlban tiltjuk le a közvetlen root SSH-bejelentkezést a biztonság növelésére?",
    "options": [
      "/etc/ssh/sshd_config (PermitRootLogin no)",
      "/etc/resolv.conf",
      "/etc/hosts",
      "/etc/crontab"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "Az /etc/ssh/sshd_config fájlban a PermitRootLogin no beállítással (majd az sshd újratöltésével) megakadályozható a közvetlen root bejelentkezés, így sudo-s saját fiókkal kell belépni."
  },
  {
    "id": "ru-pred-47",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "Hálózati operációs rendszerek",
    "prompt": "Melyik Linux tűzfal-eszköz váltotta le alapértelmezettként az iptables csomagot a legtöbb modern disztribúcióban (Debian, RHEL)?",
    "options": [
      "nftables",
      "telnetd",
      "cron",
      "grub"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "Az nftables egységesíti az IPv4/IPv6, ARP és bridge szűrést, gyorsabb szabálykiértékelést és atomi szabályfrissítést kínál az iptables/ip6tables pároshoz képest."
  },
  {
    "id": "ru-pred-48",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "Hálózati operációs rendszerek",
    "prompt": "Melyik két előnyt kínálja a Windows LAPS (Local Administrator Password Solution) tartományba léptetett gépeken? (Több válasz is helyes.)",
    "options": [
      "Minden munkaállomásnak egyedi, automatikusan forgatott helyi admin jelszava lesz",
      "A jelszavak központilag, védetten tárolhatók Active Directoryban vagy Entra ID-ban",
      "Lehetővé teszi a jelszó nélküli szabad bejelentkezést bárkinek",
      "Eltávolítja a tűzfalat minden gépről"
    ],
    "correct": [
      0,
      1
    ],
    "multi": true,
    "explanation": "A Windows LAPS megszünteti a minden gépen azonos helyi admin jelszó miatti laterális mozgást, mivel automatikusan egyedi jelszót generál és biztonságosan menti AD/Entra ID-ba."
  },
  {
    "id": "ru-pred-49",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "Hálózati operációs rendszerek",
    "prompt": "Linuxon melyik parancs jeleníti meg a systemd journald naplókat csak egy adott szolgáltatásra (sshd) szűrve?",
    "options": [
      "journalctl -u sshd",
      "ping sshd",
      "mount -t sshd",
      "mkfs.ext4 sshd"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "A journalctl -u <egység> kiszűri az adott systemd szolgáltatás naplóbejegyzéseit; a -f kapcsolóval valós időben követhető, a -b pedig az aktuális boot naplóját mutatja."
  },
  {
    "id": "ru-pred-50",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "Hálózati operációs rendszerek",
    "prompt": "Windows Server környezetben mire szolgál a Group Policy (GPO) feldolgozásánál a gpupdate /force parancs?",
    "options": [
      "A csoportházirendek azonnali, kényszerített újratöltésére és alkalmazására",
      "A tartományvezérlő azonnali újraindítására",
      "A DNS gyorsítótár végleges törlésére",
      "A merevlemez formázására"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "A gpupdate /force nem várja meg a háttérbeli frissítési ciklust, hanem azonnal újraalkalmazza a módosult és változatlan csoportházirend-beállításokat a gépen."
  },
  {
    "id": "ru-pred-51",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "Felhőszolgáltatások",
    "prompt": "A megosztott felelősségi modellben (Shared Responsibility Model) SaaS szolgáltatásnál ki felel az alkalmazáskód frissítéséért és az alatta futó operációs rendszer javításáért?",
    "options": [
      "Kizárólag a felhőszolgáltató",
      "Kizárólag az ügyfél",
      "A helyi internetszolgáltató",
      "Az ügyfél végfelhasználói böngészője"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "SaaS (például Microsoft 365, Google Workspace) esetén a szolgáltató kezeli a fizikai infrastruktúrát, a virtualizációt, az operációs rendszert és magát az alkalmazást is; az ügyfél a felhasználói adatokért és hozzáférésekért felel."
  },
  {
    "id": "ru-pred-52",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "Felhőszolgáltatások",
    "prompt": "Melyik fogalom írja le azt az infrastruktúrát, ahol szerverek, hálózatok és tűzfalak deklaratív szöveges fájlokkal (például Terraform, Bicep) hozhatók létre?",
    "options": [
      "IaC (Infrastructure as Code)",
      "BYOD (Bring Your Own Device)",
      "SMTP (Simple Mail Transfer Protocol)",
      "DHCP Relay"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "Az Infrastructure as Code lehetővé teszi az infrastruktúra verziókövetett, megismételhető és automatizált kiépítését emberi kattintgatási hibák nélkül."
  },
  {
    "id": "ru-pred-53",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "Felhőszolgáltatások",
    "prompt": "Mi a fő különbség egy Docker konténer és egy hagyományos virtuális gép (VM) között?",
    "options": [
      "A konténer megosztja a gazdagép operációsrendszer-kerneljét, míg a VM saját vendég kernelt futtat",
      "A konténer lassabban indul el és sokkal több RAM-ot igényel",
      "A konténer csak Windows XP rendszeren működik",
      "A VM nem használ virtuális hálózati kártyát"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "A konténerek kernel-szintű izolációval (namespaces, cgroups) futnak, ezért sokkal könnyebbek és gyorsabban indulnak, mint a teljes vendég operációs rendszert futtató VM-ek."
  },
  {
    "id": "ru-pred-54",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "Felhőszolgáltatások",
    "prompt": "Melyik többtényezős hitelesítési (MFA) megoldás nyújtja a legerősebb védelmet az adathalászat (phishing) ellen?",
    "options": [
      "FIDO2 / WebAuthn biztonsági kulcs vagy passkey",
      "SMS-ben küldött 4 jegyű kód",
      "E-mailben küldött statikus PIN",
      "Biztonsági kérdés (anyja leánykori neve)"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "A FIDO2/WebAuthn és a passkey kriptográfiai aláírást köt a valódi domain névhez (origin-bound), ezért egy hamisított adathalász oldalon sem használható fel a hitelesítés."
  },
  {
    "id": "ru-pred-55",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "Felhőszolgáltatások",
    "prompt": "Kubernetes klaszterben mi a legkisebb telepíthető és skálázható egység, amely egy vagy több szorosan kapcsolódó konténert tartalmaz?",
    "options": [
      "Pod",
      "Hypervisor",
      "VLAN",
      "Szektor"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "Kubernetesben a Pod az alapegység: a benne lévő konténerek osztoznak a hálózati névtéren (IP-címen) és a csatolt tárolóköteteken (volume)."
  },
  {
    "id": "ru-pred-56",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "Felhőszolgáltatások",
    "prompt": "Melyik felhős tárolási kategória tárol fájlokat sík névtérben objektumként és metaadatokkal, HTTP/REST API-n keresztül (pl. AWS S3, Azure Blob)?",
    "options": [
      "Objektumtárolás (Object Storage)",
      "Blokktárolás (Block Storage)",
      "Helyi CPU gyorsítótár (L1 Cache)",
      "Optikai lemez (DVD-RW)"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "Az objektumtárolás nagy mennyiségű strukturálatlan adat (mentések, médiafájlok, statikus webes fájlok) költséghatékony, REST API-val elérhető tárolására ideális."
  },
  {
    "id": "ru-pred-57",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "Felhőszolgáltatások",
    "prompt": "Melyik két előnyt kínál a több rendelkezésre állási zónába (Multi-AZ) történő telepítés a felhőben? (Több válasz is helyes.)",
    "options": [
      "Nagyobb rendelkezésre állás egy adatközpont-kiesés esetén",
      "Hibatűrő replikáció fizikailag elkülönített, de alacsony késleltetésű zónák között",
      "Teljes mentesség minden biztonsági frissítés alól",
      "Ingyenes, korlátlan kimenő internetes adatforgalom"
    ],
    "correct": [
      0,
      1
    ],
    "multi": true,
    "explanation": "A rendelkezésre állási zónák (AZ) külön áram- és hálózatellátású létesítmények egy régión belül. Multi-AZ használatával egy teljes csarnok kiesése sem állítja le a szolgáltatást."
  },
  {
    "id": "ru-pred-58",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "Felhőszolgáltatások",
    "prompt": "Mi a serverless (FaaS, például AWS Lambda, Azure Functions) futtatási modell legfontosabb jellemzője?",
    "options": [
      "Eseményvezérelt futtatás, ahol a fizetés tényleges futási időre és hívásszámra történik, szerverkezelés nélkül",
      "A szolgáltatónak nincsenek fizikai szerverei az adatközpontban",
      "Csak asztali PC-n futtatható offline módban",
      "Kötelező saját hypervisort telepíteni"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "Serverless környezetben természetesen vannak szerverek, de a felhőszolgáltató teljesen elfedi őket: a kód csak eseményre fut, automatikusan skálázódik (akár 0-ra is)."
  },
  {
    "id": "ru-pred-59",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "Felhőszolgáltatások",
    "prompt": "Mi a szerepe az IAM (Identity and Access Management) rendszerben a legkisebb jogosultság elvének (Least Privilege)?",
    "options": [
      "Minden felhasználó és szolgáltatás csak a feladatához minimálisan szükséges jogokat kapja meg",
      "Minden új felhasználó automatikusan teljes rendszergazda lesz",
      "A jelszavak sosem járhatnak le",
      "A naplózást ki kell kapcsolni az erőforrások védelmében"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "A legkisebb jogosultság elve korlátozza a kárt (blast radius), ha egy fiók vagy API-kulcs kompromittálódik, hiszen a támadó csak a szűken engedélyezett erőforrásokhoz fér hozzá."
  },
  {
    "id": "ru-pred-60",
    "years": [
      "Előrejelzés"
    ],
    "source": "predicted",
    "topic": "Felhőszolgáltatások",
    "prompt": "Mire való a felhőköltség-optimalizálási (FinOps) gyakorlat és a költségkeret-riasztás (Budget Alert)?",
    "options": [
      "A váratlanul megugró felhős erőforrás-fogyasztás korai észlelésére és a kiadások tervezhetővé tételére",
      "A konténerek hálózati késleltetésének csökkentésére",
      "A TLS tanúsítványok automatikus megújítására",
      "A VLAN azonosítók titkosítására"
    ],
    "correct": [
      0
    ],
    "multi": false,
    "explanation": "A használatalapú számlázás miatt egy elszabadult ciklus vagy feleslegesen futó VM nagy számlát okozhat. A FinOps és a Budget Alert időben jelez, mielőtt a költségkeret kimerülne."
  }
];
  if (typeof module !== "undefined" && module.exports) {
    module.exports = { SZAKMASZTAR_RENDSZER_QUESTIONS };
  }
  if (root) {
    root.SZAKMASZTAR_RENDSZER_QUESTIONS = SZAKMASZTAR_RENDSZER_QUESTIONS;
  }
})(typeof window !== "undefined" ? window : globalThis);
