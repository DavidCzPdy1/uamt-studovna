/* BPC-PPA – data for the shared parts of the guide (engine/guide.js) and the subject's widgets */
Studovna.guide={
/* required (penzum from the course notice 2026): [group, [[item, anchor], …]] */
required:[
 ['Řízení podniku',[['Schéma (pyramida) řízení výrobního podniku','pyramida'],['Co je HMI a jaká je typická integrace do systému','hmi'],['Co je MES a co je jeho základní funkce','mes'],['Co je ERP a co je jeho základní funkce','mes']]],
 ['Snímače a spínací prvky',[['Typy výstupů snímačů a jejich typické meze','vystupy'],['Jak funguje relé a stykač','rele']]],
 ['Motory',[['Jak funguje asynchronní motor','asynchronni'],['Možnosti zapojení (ovládání) asynchronního motoru','asynchronni-ovladani'],['Jak funguje DC motor','dc'],['Možnosti zapojení (ovládání) DC motoru','dc-rizeni'],['Možnosti zapojení (ovládání) krokového motoru','krokovy-zapojeni']]],
 ['Pneumatika',[['Jak funguje pneumatický válec','pneumatika'],['Jakým způsobem se ovládá chod pneumatického válce','pneumatika-ventily']]],
 ['Komunikační sítě',[['Rozhraní (fyzická vrstva) komunikačních sítí','site-fyzicka'],['Způsoby přenášení dat: topologie sítě a relace mezi účastníky','site-topologie']]],
 ['PLC',[['Jak funguje PLC (blokový diagram)','plc-struktura'],['Typy vstupů a výstupů PLC','plc-io'],['Jakým způsobem zajišťuje PLC chod programu','plc-cyklus']]],
 ['Bezpečnost',[['Typické komponenty funkční bezpečnosti pro stroje a linky','bezpecnost']]]],
/* lectures and labs → chapters (no official question list besides the penzum) */
exam:[
 ['1 · Úvod',[['Pojmy, tři stupně automatizace, druhy prostředků','zaklady'],['Parametry komponent linky, rozvaděč','zaklady-linka'],['Struktura řídicího systému podniku','pyramida']]],
 ['2 · Senzorika',[['Názvosloví a dělení snímačů','snimace'],['Parametry a principy snímačů','snimace-parametry'],['Binární a pulzní výstupy, PNP a NPN','vystupy'],['Analogová rozhraní 0–10 V a 4–20 mA','vystupy-analog'],['AD převod, reprezentace, standardizace','analog']]],
 ['3 · Motory',[['DC motor a BLDC','dc'],['Krokový motor','krokovy'],['Asynchronní motor a frekvenční měnič','asynchronni'],['Synchronní motor, servopohon, lineární motor','pohony'],['Zátěž, kvadranty, dimenzování','pohony-zatez']]],
 ['4 · Pneumatika a elektroschémata',[['Válce, ventily, pneumatický obvod','pneumatika'],['Pneumatické schéma, štípačka','pneumatika-schema'],['Hydraulika','pneumatika-hydraulika'],['Značky, silové a liniové schéma, elektro projekt','elektro']]],
 ['5 · Komunikační sítě',[['Model ISO/OSI','site-osi'],['Fyzická vrstva: RS-232, RS-485, CAN, Ethernet','site-fyzicka'],['Topologie, relace, přístup k médiu','site-topologie'],['Fieldbusy a průmyslový Ethernet','sbernice'],['Bezdrátová komunikace','sbernice-bezdrat']]],
 ['6 · Řídicí prostředky',[['Regulátor, IPC, procesní stanice, PLC','plc-prostredky'],['Struktura PLC, vstupy a výstupy, cyklus, tasky','plc'],['Jazyky IEC 61131-3, datové typy, adresace','programovani']]],
 ['8 · Rozhraní člověk–stroj',[['HMI a jeho začlenění','hmi'],['SCADA','hmi-scada'],['OPC a OPC UA','hmi-opc']]],
 ['9 · Řízení výroby a podniku',[['MES, ERP a jejich spolupráce','mes'],['ISA-95, MOM, B2MML','mes-spoluprace'],['PLM','mes-plm']]],
 ['10 · Bezpečnost',[['Riziko, SIL, komponenty funkční bezpečnosti','bezpecnost'],['Spolehlivost, RBD, FTA, FMEA','bezpecnost-spolehlivost'],['Kyberbezpečnost','bezpecnost-kyber']]],
 ['11–12 · Moderní metody a reálný čas',[['Virtuální zprovoznění, digitální dvojče, Průmysl 4.0','trendy'],['Typy údržby','trendy-udrzba'],['Supersmyčka, RTOS, plánování','realtime']]],
 ['Cvičení 1–3',[['1 · DC motory a relé: reverzace, PWM, otáčky, automatické dveře','dc-pwm'],['2 · Krokové motory: unipolárně, bipolárně, driver, mikrokroky','krokovy-sekvence'],['3 · Asynchronní motor a frekvenční měnič: panel, svorky, Modbus, dopravník','asynchronni-menic']]],
 ['Cvičení 4–6 a projekt',[['4 · Snímače: PNP/NPN, 4–20 mA, AD převod, nejistota','vystupy-pnp'],['5 · Pneumatika: ventily 3/2 a 5/2, štípačka','pneumatika-interaktivne'],['6 · Regulace: DataLab, přechodová charakteristika, PID','regulace'],['Samostatný projekt: PLC a HMI v TwinCAT 3','programovani-automat']]]],
cardTopics:{zaklady:'Základy a pyramida',snimace:'Snímače a signály',prvky:'Relé a motory',pneu:'Pneumatika',site:'Sítě',plc:'PLC',rizeni:'HMI, MES, ERP',bezp:'Bezpečnost',reg:'Regulace',rt:'Reálný čas, Průmysl 4.0'},
cards:[
 ['zaklady',1,'Nakresli pyramidu řízení podniku a popiš úrovně.','Zdola: procesní úroveň (snímače, akční členy) → řídicí buňky (PLC, IPC, regulátor; ms) → operátorská úroveň (SCADA, HMI) → řízení výroby (MES) → řízení podniku (ERP; dny). Dolů jdou plány a povely, nahoru data.'],
 ['zaklady',1,'Proč má řízení podniku tvar pyramidy?','Dole je mnoho zařízení a signálů s rychlými reakcemi (ms); směrem nahoru se data agregují a rozhoduje se v delším horizontu (dny) jedním podnikovým systémem.'],
 ['zaklady',0,'Jaké jsou tři stupně automatizace?','Automatické ovládání (bez zpětné vazby), automatická regulace (se zpětnou vazbou), automatické řízení (rozhodování podle dat ze snímačů).'],
 ['zaklady',0,'Čím se liší mechanizace od automatizace?','Mechanizace nahrazuje fyzickou práci člověka strojem, automatizace nahrazuje i řídicí činnost člověka technickými zařízeními.'],
 ['zaklady',0,'Spojitý vs nespojitý proces?','Spojitý: produkt není ohraničený (elektřina, plyn), mnoho analogových veličin, regulace, výroba na sklad. Nespojitý: diskrétní (kusová výroba) nebo dávkový (receptury); převážně digitální I/O.'],
 ['zaklady',0,'Co obsahuje rozvaděč?','Silovou část (stykače, měniče), řídicí část (PLC, relé) a jisticí prvky (jistič, pojistka, proudový chránič, stop okruh).'],
 ['zaklady',0,'Co znamená IT a OT?','IT – informační technologie horních úrovní (databáze, ERP, MES); OT – operační technologie řízení v reálném čase (PLC, SCADA).'],
 ['snimace',1,'Jaké jsou typy výstupů snímačů?','Binární (24 V DC, PNP/NPN, NO/NC), pulzní (enkodér; HTL, TTL, otevřený kolektor, RS-422), analogový (0–10 V, ±10 V, 4–20 mA), případně komunikační (sběrnice).'],
 ['snimace',1,'Logické úrovně průmyslové logiky 24 V DC?','Log. 0 = −30 až +5 V, log. 1 = +13 až +30 V; mezi nimi je nedefinované pásmo.'],
 ['snimace',1,'Jaký je rozdíl mezi PNP a NPN výstupem?','PNP (sourcing) připíná na zátěž kladný pól, zátěž je mezi výstupem a 0 V. NPN (sinking) připíná zem, zátěž je mezi +24 V a výstupem.'],
 ['snimace',1,'Jaký snímač patří na sinking vstup PLC?','Sourcing, tedy PNP: společná svorka vstupu je na 0 V a snímač na vstup přivádí +24 V.'],
 ['snimace',1,'Proč 4–20 mA, a ne 0–20 mA?','Živá nula: 4 mA je začátek rozsahu, proud pod ~3,6 mA znamená poruchu nebo přerušené vedení. A 2vodičový snímač se může ze smyčky napájet.'],
 ['snimace',1,'Výhody proudové smyčky oproti napěťovému signálu?','Proud je v celé smyčce stejný, odpor vedení nevadí; odolnost proti rušení, dosah až ~1 km, detekce přerušení, napájení ze smyčky.'],
 ['snimace',1,'Co nese enkodér v signálech A, B a Z?','A a B jsou pulzy posunuté o čtvrt periody: frekvence = rychlost, pořadí = směr. Z je nulová značka jednou za otáčku.'],
 ['snimace',1,'Typické meze pulzních výstupů?','HTL: 1 = 3–30 V, 0 = 0–1 V (push-pull, ~100 m). TTL: 1 = 2–5 V, 0 = 0–0,5 V. Otevřený kolektor: 0 = 0–0,5 V, ~10 m. RS-422: diferenčně, až 1 km.'],
 ['snimace',0,'Co znamená NO, NC, FO, FC, FL?','NO v klidu rozepnuto, NC v klidu sepnuto; při poruše FO rozepne, FC sepne, FL zůstane v posledním stavu.'],
 ['snimace',0,'Aktivní vs pasivní snímač?','Aktivní se chová jako zdroj energie (termočlánek, piezo, tachodynamo), pasivní potřebuje napájení (odporový, kapacitní, indukčnostní).'],
 ['snimace',0,'Jak funguje indukčnostní snímač přítomnosti?','Kovový předmět změní indukčnost cívky oscilátoru (nebo indukované napětí) a elektronika to vyhodnotí jako sepnutí. Bezkontaktní, jen kovy, krátký dosah.'],
 ['snimace',0,'Co detekuje kapacitní snímač?','Změnu kapacity elektrod, i od nekovů: hladinu vody, oleje, sypkých hmot i přes stěnu nádrže, přítomnost výrobků.'],
 ['snimace',0,'Časová konstanta vs doba náběhu snímače?','Časová konstanta: čas do 63 % ustálené hodnoty. Doba náběhu: z 10 % na 90 %.'],
 ['snimace',0,'Co je standardizace analogové hodnoty?','Převod periferní hodnoty (čísla z AD převodníku) lineární interpolací na inženýrské jednotky v mezích MIN … MAX.'],
 ['snimace',0,'Jmenovitý rozsah analogové hodnoty u Siemens S7-1200/1500?','0 až 27 648 unipolárně, −27 648 až 27 648 bipolárně; nad tím rezerva překročení a přetečení (32 767).'],
 ['snimace',0,'Jaké typy AD převodníků znáš?','Komparační (paralelní; rychlý, drahý), kompenzační (postupná aproximace), integrační (průměr za dobu, potlačí 50 Hz; sigma-delta).'],
 ['snimace',0,'Proč 3- a 4vodičové připojení Pt100?','Odpor přívodů se přičte k odporu čidla; 3vodičové zapojení ho kompenzuje, 4vodičové měří napětí přímo na čidle zvláštními vodiči.'],
 ['snimace',0,'Teploměr 4 mA = −50 °C, 20 mA = 150 °C ukazuje 9,84 mA. Teplota?','t = (9,84 − 4)/16 · 200 − 50 = 23 °C.'],
 ['prvky',1,'Jak funguje elektromagnetické relé?','Proud cívkou (A1–A2) vytvoří magnetický tok, ten přitáhne kotvu proti pružině a přepne kontakty (C–NC rozpojí, C–NO spojí). Bez proudu je pružina vrátí.'],
 ['prvky',1,'Čím se stykač liší od relé?','Stejný princip na velké proudy: 3 hlavní silové kontakty pro motor + pomocné kontakty, mechanismus pro odtržení přivařených kontaktů. Sám nechrání – potřebuje jištění.'],
 ['prvky',1,'Jak funguje samodržný obvod?','START (NO) je přemostěný vlastním NO kontaktem relé: po stisku relé sepne a drží se samo. STOP (NC) v sérii obvod přeruší.'],
 ['prvky',1,'Proč je tlačítko STOP rozpínací (NC)?','Přerušený vodič pak působí jako stisk STOP – porucha vede do bezpečného stavu.'],
 ['prvky',0,'Výhody a nevýhody polovodičového relé (SSR)?','+ bez opotřebení, malé, rychlé (zvládne PWM). − větší úbytek napětí, potřebuje chladit.'],
 ['prvky',1,'Co je vzájemné blokování (interlock)?','NC kontakt jednoho stykače v obvodu cívky druhého – nikdy nesepnou oba (vpřed × vzad).'],
 ['prvky',1,'Jak funguje DC motor?','Na smyčku s proudem v poli statoru působí moment; komutátor s kartáči obrací proud ve smyčce vždy po překlopení, takže moment působí stále stejným směrem.'],
 ['prvky',1,'Jak se ovládá DC motor?','Velikostí napětí (otáčky ~ U), přepólováním (směr), PWM se střídou (střední napětí D·U), H-můstkem, driverem se signály PWM a DIR nebo komunikací.'],
 ['prvky',1,'Střední napětí PWM se střídou 30 % ze zdroje 24 V?','U_s = D·U = 0,3 · 24 = 7,2 V.'],
 ['prvky',1,'Co je H-můstek?','Čtyři spínače kolem motoru: diagonální dvojice pustí proud jedním nebo druhým směrem, dvojice dolních spínačů motor zkratuje (brzda). Oba spínače jedné větve najednou = zkrat zdroje.'],
 ['prvky',0,'Typy DC motoru podle buzení?','S permanentními magnety, s cizím buzením, se sériovým buzením.'],
 ['prvky',0,'Čím se liší BLDC od DC motoru?','Magnet je na rotoru, cívky na statoru, komutaci dělá elektronika podle Hallových senzorů (6 kroků). Bez kartáčů, tichý, bez údržby, potřebuje driver.'],
 ['prvky',1,'Kolik vývodů může mít krokový motor a jak ho lze budit?','4 – jen bipolárně; 5 – jen unipolárně; 6 – unipolárně i bipolárně; 8 – vše (bipolárně sériově i paralelně, unipolárně).'],
 ['prvky',1,'Unipolární vs bipolární řízení krokového motoru?','Unipolární: proud jedním směrem v polovině vinutí, jednoduchý budič, menší moment. Bipolární: proud oběma směry celým vinutím přes H-můstek, větší moment, složitější elektronika.'],
 ['prvky',1,'Wave drive, full step, half step, mikrokrok?','Wave: vždy jedna fáze. Full step: dvě fáze naráz (větší moment). Half step: střídá 1 a 2 fáze, dvojnásobné rozlišení. Mikrokrok: plynulé proudy, krok dělený 2ⁿ.'],
 ['prvky',1,'Signály driveru krokového motoru?','STEP (impulz = krok), DIR (směr), ENABLE (povolení koncového stupně); jinak komunikace (EtherCAT, Profinet, SPI, Modbus).'],
 ['prvky',0,'Úhel kroku motoru s 200 kroky na otáčku?','360° / 200 = 1,8°.'],
 ['prvky',0,'Typy krokových motorů?','Reluktanční (zubový železný rotor, velký krok, bez přídržného momentu), s permanentním magnetem, hybridní (1,8°, velký moment, nejdražší, nejrozšířenější).'],
 ['prvky',0,'Výhody a nevýhody krokového motoru?','+ polohování v otevřené smyčce, přesnost, drží polohu, levný. − nízká rychlost, rezonance, ztráta kroku při přetížení.'],
 ['prvky',1,'Jak funguje asynchronní motor?','Trojfázové vinutí statoru vytvoří točivé pole (n_s = 60f/p), pole indukuje proud v kleci rotoru a vzniklá síla roztáčí rotor; ten se točí o skluz pomaleji, jinak by se nic neindukovalo.'],
 ['prvky',1,'Možnosti ovládání asynchronního motoru?','Stykačem (přímé připojení, reverzace prohozením dvou fází s blokováním, rozběh Y/Δ), frekvenčním měničem (otáčky, rampy; panel, svorky, komunikace), motorovým spouštěčem.'],
 ['prvky',1,'Jak se otočí směr asynchronního motoru?','Prohozením dvou libovolných fází – druhý stykač s prohozenými fázemi a vzájemným blokováním.'],
 ['prvky',1,'Motor má štítek Δ 230 V / Y 400 V. Jak ho zapojíš do sítě 400 V?','Do hvězdy – na vinutí je pak 400/√3 = 230 V.'],
 ['prvky',1,'Proč a jak se dělá rozběh hvězda–trojúhelník?','Sníží záběrový proud (3–7·Iₙ) na třetinu: rozběh ve hvězdě, pak přepnutí do trojúhelníku. Jen motory Δ 400 / Y 690 V, rozbíhat bez velké zátěže.'],
 ['prvky',1,'Jak funguje frekvenční měnič?','Usměrňovač → stejnosměrný meziobvod → střídač s PWM, který vytvoří 3f napětí s proměnnou frekvencí a velikostí (U/f). Ze sítě bere skoro jen činný výkon.'],
 ['prvky',0,'Synchronní otáčky čtyřpólového motoru na 50 Hz?','p = 2 pólpáry: n_s = 60 · 50 / 2 = 1 500 ot/min (skutečné o skluz nižší).'],
 ['prvky',0,'Co je skluz?','Poměrný rozdíl otáček pole a rotoru: s = (n_s − n) / n_s.'],
 ['prvky',0,'Co tvoří servopohon?','Motor (obvykle PMSM) + snímač zpětné vazby + regulátor; přesné řízení momentu, rychlosti a polohy.'],
 ['prvky',0,'Pasivní vs aktivní zatěžovací moment?','Pasivní (tření, obrábění) mění smysl se směrem otáčení – vždy brzdí. Aktivní (zdvih břemene) smysl nemění.'],
 ['prvky',0,'Co chrání motor a obvod?','Pojistky nebo jistič (zkrat), tepelné relé (přetížení), motorový spouštěč (obojí + výpadek fáze), termokontakt nebo termistor ve vinutí. Stykač sám nechrání.'],
 ['pneu',1,'Jak funguje pneumatický válec?','Stlačený vzduch tlačí na plochu pístu a vysouvá pístnici silou F = p·A (méně tření, u jednočinného i síla pružiny). Jednočinný se vrací pružinou, dvojčinný vzduchem z druhé strany.'],
 ['pneu',1,'Proč má dvojčinný válec menší sílu při zasouvání?','Vzduch tlačí na mezikruží – plochu pístu zmenšenou o plochu pístnice.'],
 ['pneu',1,'Jak se ovládá chod pneumatického válce?','Rozváděcím ventilem: 3/2 pro jednočinný, 5/2 (5/3) pro dvojčinný. Ventil ovládá elektromagnet, tlačítko, kladka, pružina nebo tlakový signál. Rychlost škrcením odtoku, síla regulátorem tlaku.'],
 ['pneu',1,'Co znamená označení ventilu 5/2?','5 vývodů (cest), 2 polohy.'],
 ['pneu',1,'Monostabilní vs bistabilní ventil?','Monostabilní (cívka + pružina) drží polohu jen po dobu signálu; bistabilní (dvě cívky) si pamatuje poslední impulz.'],
 ['pneu',1,'Jak se nastaví rychlost válce?','Jednosměrným škrticím ventilem – škrcením odtoku vystupujícího vzduchu, které vytvoří protitlak a plynulejší pohyb.'],
 ['pneu',1,'Co znamenají čísla vývodů ventilu 1–5?','1 přívod tlaku, 2 a 4 výstupy k válci, 3 a 5 odfuky.'],
 ['pneu',0,'Jak se snímá poloha pístu?','Magnet v pístu a jazýčkový kontakt na plášti (max. ~100 mA – ne přímo na cívku ventilu), případně kladičkový ventil.'],
 ['pneu',0,'Síla válce Ø 32 mm při 6 bar?','A = π · 0,016² ≈ 8,04 · 10⁻⁴ m², F = 6 · 10⁵ · 8,04 · 10⁻⁴ ≈ 483 N.'],
 ['pneu',0,'Výhody a nevýhody pneumatiky?','+ dostupný a bezpečný vzduch, levné komponenty, rychlé pohyby, přetížitelnost, výbušné prostředí. − omezená síla (do ~1 MPa), stlačitelnost, úprava vzduchu, hluk.'],
 ['pneu',0,'Co obsahuje jednotka úpravy vzduchu?','Filtr, regulátor tlaku s manometrem a maznici (rozprašovač oleje).'],
 ['pneu',0,'Pneumatika vs hydraulika?','Hydraulika: nestlačitelný olej, velké síly a tuhost, plynulý pomalý chod; ale nižší rychlost, potřeba agregátu, teplotní závislost, ekologie.'],
 ['site',1,'Jaké jsou vrstvy ISO/OSI?','Fyzická, spojová, síťová, transportní, relační, prezentační, aplikační. Průmyslové sběrnice používají hlavně 1, 2 a 7.'],
 ['site',1,'Symetrický vs nesymetrický přenos?','Nesymetrický: signál proti zemi, levný, náchylný na rušení (RS-232). Symetrický: rozdíl na páru vodičů, rušení se odečte (RS-485, CAN, Ethernet).'],
 ['site',1,'Vlastnosti RS-232?','Bod–bod, full-duplex, asynchronní, nesymetrický; log. 0 = +5…+15 V, log. 1 = −5…−15 V; minimálně Rx, Tx, GND; ~15 m při 19 200 Bd.'],
 ['site',1,'Vlastnosti RS-485?','Diferenční (A, B, referenční zem), half-duplex, sběrnice multi-leader, 32 jednotkových zátěží na segment, zakončení 120 Ω; 1 200 m při 100 kbit/s.'],
 ['site',1,'Simplex, half-duplex, full-duplex?','Simplex: jedním směrem. Half-duplex: oběma směry, ale střídavě. Full-duplex: oběma směry současně.'],
 ['site',1,'Jaké topologie sítí znáš?','Sběrnice, linie (daisy chain), kruh / dvojitý kruh, hvězda, strom, mesh.'],
 ['site',1,'Jaké relace mezi účastníky znáš?','Leader–follower (master–slave), klient–server, publisher–subscriber, producent–konzument.'],
 ['site',1,'Leader–follower vs klient–server?','Leader řídí sběrnici a followery vyzývá postupně (deterministické). Server naslouchá a poskytuje službu, klient ji vyžádá, kdy potřebuje.'],
 ['site',0,'Jak vypadá znak na sériové lince?','Klid 1, start bit 0, 5–9 datových bitů od LSB, volitelná parita, stop bit(y) 1.'],
 ['site',0,'Co je CSMA?','Listen before talk: stanice vysílá až na volné médium. CSMA/CD detekuje kolize (Ethernet), CSMA/CA se jim vyhýbá (CAN – arbitráž podle identifikátoru).'],
 ['site',0,'Kódování Manchester?','Změna uprostřed bitu: 0 = high→low, 1 = low→high; signál nese hodiny.'],
 ['site',0,'Čím je výjimečný EtherCAT?','Jeden rámec projde všemi zařízeními a každé za letu čte a zapisuje svá data; linie, logický kruh, cyklus od 11 µs, jitter pod 1 µs.'],
 ['site',0,'Profibus DP vs PA?','DP: rychlá cyklická výměna s decentralizovanými periferiemi po RS-485 (výroba). PA: procesní automatizace, MBP 31,25 kbit/s s napájením, výbušné zóny.'],
 ['site',0,'Co je HART?','Digitální komunikace (FSK) po analogové smyčce 4–20 mA – diagnostika a parametrizace přístroje.'],
 ['site',0,'Jak se zajišťuje reálný čas v průmyslovém Ethernetu?','Přepínání a segmentace, oddělení RT provozu, priority, UDP, synchronizace PTP (IEEE 1588), u IRT speciální hardware (Profinet IRT, EtherCAT).'],
 ['plc',1,'Nakresli blokový diagram PLC.','Napájení, CPU (procesor), paměť programu, paměť dat (obrazy I/Q, merkery), vstupní moduly (DI, AI), výstupní moduly (DO, AO), komunikační rozhraní.'],
 ['plc',1,'Jaké typy vstupů a výstupů má PLC?','DI (24 V DC sinking/sourcing, AC), DO (tranzistor, relé, triak), AI (napětí, proud, RTD, termočlánek), AO (0–10 V, 4–20 mA), rychlé čítačové vstupy a pulzní výstupy, komunikační.'],
 ['plc',1,'Jak PLC vykonává program?','Cyklicky: přečte vstupy do obrazu vstupů, vykoná celý program nad obrazy, zpracuje komunikaci a diagnostiku, zapíše obraz výstupů na výstupy – a znovu.'],
 ['plc',1,'Proč PLC pracuje s obrazem vstupů?','Program během cyklu vidí konzistentní snímek, který se uprostřed výpočtu nemění; doba cyklu je předvídatelná.'],
 ['plc',1,'Jaké typy tasků PLC zná?','Kontinuální (běží dokola, nejnižší priorita), periodický (spouští časovač, má prioritu), událostní (spustí ho událost).'],
 ['plc',1,'Tranzistorový vs reléový výstup?','Tranzistor: rychlý, bez opotřebení, jen DC, malý proud (~0,5 A). Relé: AC i DC, galvanicky oddělené, větší proud, pomalé, opotřebí se.'],
 ['plc',0,'Režimy PLC?','STOP (výstupy neaktivní), RUN (řídí proces), ERROR (chyba), MAINT (údržba).'],
 ['plc',0,'Jazyky IEC 61131-3?','LD (ladder), FBD, ST (strukturovaný text), IL (seznam instrukcí), SFC (sekvence kroků).'],
 ['plc',0,'Funkce vs funkční blok?','Funkce nemá paměť (stejný vstup = stejný výstup), funkční blok má instanci s pamětí (časovač, čítač, stavový automat).'],
 ['plc',0,'Co dělá TON a TOF?','TON: výstup sepne, když vstup trvá aspoň PT. TOF: výstup drží ještě PT po pádu vstupu.'],
 ['plc',0,'Co je R_TRIG?','Detekce náběžné hrany – výstup Q je TRUE jen jeden cyklus po změně vstupu z 0 na 1.'],
 ['plc',0,'Co znamená %I0.0, %QW2, %M10.1?','Vstup – bit 0 bajtu 0; výstupní slovo od bajtu 2; merker (vnitřní paměť) bajt 10, bit 1.'],
 ['plc',0,'Co je procesní stanice (remote I/O)?','Vzdálené vstupy a výstupy bez vlastní logiky, ovládané po průmyslové síti.'],
 ['plc',1,'Proč může krátký impulz PLC uniknout?','Vstupy se čtou jen na začátku cyklu; impulz kratší než cyklus mezi dvěma čteními se neobjeví. Řeší čítačový vstup nebo událostní task.'],
 ['rizeni',1,'Co je HMI?','Rozhraní člověk–stroj (panel nebo PC u stroje): vizualizace veličin, stavy a alarmy, nastavení parametrů, ruční ovládání, kvitování.'],
 ['rizeni',1,'Jak je HMI typicky začleněné do systému?','Komunikací k PLC (klient–server, polling 50–300 ms); není v reálném čase, logiku a bezpečnost drží PLC. Nad HMI je SCADA, nahoru OPC UA k MES.'],
 ['rizeni',1,'Co je MES?','Výrobní informační systém (úroveň 3): převádí požadavky ERP na detailní plány a povely, sbírá data z výroby a vrací skutečný stav.'],
 ['rizeni',1,'Základní funkce MES?','Správa zdrojů a postupů, detailní plánování, dispečerské řízení, řízení výroby, sběr dat, genealogie výrobků, řízení jakosti, výkonnostní analýzy.'],
 ['rizeni',1,'Co je ERP?','Podnikový informační systém (úroveň 4) – obchodní část podniku, řídí podnik a výrobu jako celek.'],
 ['rizeni',1,'Základní funkce ERP?','Objednávky, nákup, sklady, prodej a distribuce, lidské zdroje, finance a účetnictví, plánování výroby, vztahy se zákazníky a dodavateli.'],
 ['rizeni',0,'Co si vyměňují ERP a MES?','ERP → MES: plán výroby, definice výrobků, zakázky. MES → ERP: kapacity, skutečná výroba, spotřeba, KPI. Standard ISA-95, formát B2MML.'],
 ['rizeni',0,'MES vs MOM?','MES je konkrétní software, který se dá koupit; MOM (ISA-95) je platforma a způsob myšlení s pilíři výroba, kvalita, sklad, údržba.'],
 ['rizeni',0,'Funkce SCADA?','Provozně-technické (recepty), poruchové (alarmy), statistické (historie), bilanční (spotřeba), logistické.'],
 ['rizeni',0,'Co je OPC UA?','Otevřený multiplatformní standard pro výměnu dat M2M se službami (SOA) a informačním modelem; od PLC po ERP, základ interoperability Průmyslu 4.0.'],
 ['rizeni',0,'Co je PLM?','Systém řízení životního cyklu výrobku (s PDM): od nápadu přes vývoj, uvedení, růst, zralost a pokles po ukončení.'],
 ['bezp',1,'Typické komponenty funkční bezpečnosti stroje?','Vstupy: nouzové STOP, světelná závora, bezpečnostní zámek, bezpečnostní koncový spínač, nožní, souhlasné a dvouruční ovládání. Logika: bezpečnostní relé, monitor, safety PLC. Výstupy: bezpečnostní stykače, měniče se safety funkcemi.'],
 ['bezp',1,'Bezpečnostní relé vs bezpečnostní monitor vs safety PLC?','Relé hlídá jeden STOP okruh (jednoduché stroje), monitor více okruhů, safety PLC je programovatelné pro linky a velké technologie.'],
 ['bezp',0,'Safety vs security?','Safety: bezpečnost lidí a zařízení, funkční bezpečnost. Security: kyberbezpečnost, ochrana dat před útokem.'],
 ['bezp',0,'Co je riziko?','Pravděpodobnost újmy × závažnost následků.'],
 ['bezp',0,'Co je SIL?','Safety Integrity Level – úroveň požadavků na bezpečnostní funkci podle potřebné redukce rizika; čím vyšší redukce, tím vyšší SIL. Měří se PFD nebo PFH.'],
 ['bezp',0,'Vztah MTBF a λ a pravděpodobnost bezporuchového provozu?','MTBF = 1/λ, R(t) = e^(−λt) = e^(−t/MTBF).'],
 ['bezp',0,'Spolehlivost sériového a paralelního zapojení?','Sériově R = ΠRᵢ; paralelně R = 1 − Π(1 − Rᵢ).'],
 ['bezp',0,'FTA vs FMEA?','FTA shora dolů (od nežádoucí události k příčinám, strom); FMEA zdola nahoru (od poruch součástí k následkům, tabulka).'],
 ['bezp',0,'Fault, error, failure?','Fault = závada (příčina), error = chybný stav systému, failure = systém neplní funkci.'],
 ['bezp',0,'Co je model CIA?','Confidentiality, Integrity, Availability – důvěrnost, celistvost a dostupnost dat.'],
 ['reg',0,'Co je regulační odchylka?','e = w − y, rozdíl žádané a regulované veličiny.'],
 ['reg',0,'Parametry setrvačné soustavy 2. řádu z přechodové charakteristiky?','Zesílení K, doba průtahu Tᵤ a doba náběhu Tₙ (z tečny v inflexním bodě).'],
 ['reg',0,'Co dělají složky P, I a D?','P reaguje úměrně odchylce (zůstane trvalá odchylka), I odstraní trvalou odchylku, D tlumí a reaguje na rychlost změny.'],
 ['reg',0,'ZN odhad kritických parametrů z přechodové charakteristiky?','K_krit ≈ π/2 · Tₙ/Tᵤ + 1, T_krit ≈ 4Tᵤ; PID: K = 0,6K_krit, T_I = 0,5T_krit, T_D = 0,125T_krit.'],
 ['reg',0,'Co je windup?','Při saturaci akčního zásahu integrační složka dál roste a pak způsobí velký překmit; řeší se omezením integrace (anti-windup).'],
 ['reg',0,'Princip metody inverzního regulátoru?','Zvolit F_R tak, aby F_R·F_S = K_R K_S / p; uzavřená smyčka je pak 1/(Tp + 1) s T = 1/(K_R K_S) a ladí se jen K_R.'],
 ['reg',0,'Soustava bez autoregulace?','Po skoku vstupu se výstup neustálí, trvale roste nebo klesá (napouštění nádrže, servomotor na polohu).'],
 ['rt',0,'Co je systém reálného času?','Systém, který na podnět reaguje vždy do definovaného času (deadline) – rozhoduje determinismus, ne rychlost.'],
 ['rt',0,'Hard vs soft deadline?','Hard musí být splněna vždy (pozdní data jsou bezcenná až nebezpečná), soft stačí v průměru.'],
 ['rt',0,'Supersmyčka vs RTOS?','Supersmyčka: funkce za sebou v cyklu, jednoduchá a rychlá, ale RT se těžko zaručuje a upravuje. RTOS: vlákna s prioritami a plánovačem, snadné úpravy, větší režie.'],
 ['rt',0,'Stavy úlohy v RTOS?','Ready (připravena), Running (běží), Blocked (čeká na událost).'],
 ['rt',0,'Co je deadlock?','Stav, kdy žádné vlákno nemůže pokračovat a systém stojí (vzájemné čekání na prostředky).'],
 ['rt',0,'Co je virtuální zprovoznění?','Řízení digitálního modelu stroje skutečným nebo simulovaným řídicím systémem – ověření funkcí před stavbou, levnější změny.'],
 ['rt',0,'Principy Průmyslu 4.0?','Interoperabilita, virtualizace, decentralizace, reálný čas, orientace na služby, modularita a rekonfigurovatelnost.'],
 ['rt',0,'Co je digitální dvojče?','Simulační model, který zrcadlí život konkrétního fyzického zařízení nebo výrobku a je s ním propojený daty.'],
 ['rt',0,'Typy údržby?','Reaktivní, intervalová, proaktivní, prediktivní (měření a umělá inteligence odhalí problém předem).']
]};

/* ---------- interactive widgets ---------- */
{
const S=Studovna,D=document,$=s=>D.querySelector(s),$$=s=>[...D.querySelectorAll(s)];
/* fixed number of decimals everywhere (results must not jump while a slider moves) */
const nf=(v,d=2,o)=>S.num(+v,d,o),nv=(v,d=2,o)=>S.nv(+v,d,o);
const on=(id,ev,f)=>{const e=D.getElementById(id);if(e)e.addEventListener(ev,f);return e};
/* button group: sets .on and calls cb(value) */
const group=(sel,cb)=>{const host=$(sel);if(!host)return;host.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||!host.contains(b))return;
 host.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b));cb(b.dataset.v||b.dataset.m)})};
/* press-and-hold button (pointer + keyboard) */
const hold=(id,cb)=>{const b=D.getElementById(id);if(!b)return;let down=false;const set=v=>{if(down===v)return;down=v;b.classList.toggle('on',v);cb(v)};
 b.addEventListener('pointerdown',e=>{e.preventDefault();b.setPointerCapture&&b.setPointerCapture(e.pointerId);set(true)});
 ['pointerup','pointercancel','lostpointercapture'].forEach(t=>b.addEventListener(t,()=>set(false)));
 b.addEventListener('keydown',e=>{if(e.key===' '||e.key==='Enter'){e.preventDefault();set(true)}});b.addEventListener('keyup',e=>{if(e.key===' '||e.key==='Enter')set(false)})};
/* closed contact (straight wire) or open symbol */
const contact=(x,y,closed,sym,hot)=>closed?`<path class="sch-w${hot?' hot':''}" d="M${x} ${y}V${y+40}"/>`:`<use href="#${sym}" x="${x}" y="${y}"${hot?' class="hot"':''}/>`;
const W=(d,hot,extra='')=>`<path class="sch-w${hot?' hot':''}${extra}" d="${d}"/>`;

/* ===== header pyramid ===== */
{const host=$('#pyr'),info=$('#pyrInfo');
 const L=[
  ['Procesní úroveň','Snímače a akční členy přímo na technologii: indukční a optické snímače, vysílače 4–20 mA, motory, ventily, válce.','reakce v ms, signály 24 V, 4–20 mA',[['snimace','Snímače'],['vystupy','Výstupy snímačů'],['dc','Motory'],['pneumatika','Pneumatika']]],
  ['Řídicí buňky','PLC, IPC, regulátory, procesní stanice: bezprostřední řízení v reálném čase, cyklus programu, vstupy a výstupy.','ms, deterministicky',[['plc','PLC'],['programovani','Programování'],['rele','Relé a stykač'],['realtime','Reálný čas']]],
  ['Operátorská úroveň','SCADA a HMI: vizualizace, alarmy a kvitování, žádané hodnoty, ruční ovládání, archivace.','sekundy, polling 50–300 ms',[['hmi','HMI a SCADA'],['site','Komunikační sítě'],['sbernice','Sběrnice']]],
  ['Řízení výroby','MES: detailní plánování, dispečink, sběr dat, genealogie, kvalita a výkonnost výroby.','minuty až směny',[['mes','MES a ERP'],['mes-spoluprace','ISA-95']]],
  ['Řízení podniku','ERP: objednávky, nákup, sklady, finance, plán výroby; PLM pro životní cyklus výrobku.','dny',[['mes','MES a ERP'],['mes-plm','PLM'],['trendy','Průmysl 4.0']]]];
 const show=i=>{host.querySelectorAll('g').forEach(g=>g.classList.toggle('sel',+g.dataset.i===i));const l=L[i];
  info.innerHTML=`<h4>${l[0]}</h4><p>${l[1]}</p><p class="src">Časové měřítko: ${l[2]}</p><p>${l[3].map(([a,t])=>`<a href="#${a}">${t}</a>`).join(' · ')}</p>`};
 host.addEventListener('click',e=>{const g=e.target.closest('g[data-i]');if(g)show(+g.dataset.i)});
 host.addEventListener('keydown',e=>{const g=e.target.closest('g[data-i]');if(g&&(e.key==='Enter'||e.key===' ')){e.preventDefault();show(+g.dataset.i)}});
 show(1)}

/* ===== PNP / NPN sensor with a lamp ===== */
{const sv=$('#pnpSv');if(sv){let type='pnp',logic='no',obj=false;
 const draw=()=>{const act=obj!==(logic==='nc'),pnp=type==='pnp';
  let h=`<path class="sch-w" d="M40 30H420M40 240H420"/><text x="34" y="34" text-anchor="end">+24V</text><text x="34" y="244" text-anchor="end">0V</text>`;
  h+=`<rect class="sch-f${act?' hot':''}" x="70" y="80" width="100" height="110"/><text class="sch-tag" x="112" y="${pnp?170:118}" text-anchor="middle">${pnp?'PNP':'NPN'} ${logic.toUpperCase()}</text><text class="sch-tag" x="64" y="76" text-anchor="end">-B1</text>`;
  h+=`<path class="sch-w" d="M70 120V160" style="stroke-width:4"/>`;
  h+=W('M100 30V80',act&&pnp)+`<text class="sch-note" x="106" y="62">BN</text>`+W('M100 190V240',act&&!pnp)+`<text class="sch-note" x="106" y="222">BU</text>`;
  if(pnp){h+=W('M100 80V92H150V95',act)+contact(150,95,act,'sch-no',act)+W('M150 135H170',act)}
  else{h+=W('M150 135H170',act)+contact(150,135,act,'sch-no',act)+W('M150 175V180H100V190',act)}
  h+=`<path class="sch-w${act?' hot':''}" d="M170 135H300"/><text class="sch-note" x="200" y="128">BK</text><g class="sch-n"><circle cx="300" cy="135" r="2.6"/></g>`;
  if(pnp){h+=W('M300 135V150',act)+(act?'<circle cx="300" cy="170" r="16" fill="var(--acc)" opacity=".28"/>':'')+`<use href="#sch-lamp" x="300" y="150"${act?' class="hot"':''}/>`+W('M300 190V240',act)+`<text class="sch-tag" x="318" y="174">-H1</text>`}
  else{h+=W('M300 30V80',act)+(act?'<circle cx="300" cy="100" r="16" fill="var(--acc)" opacity=".28"/>':'')+`<use href="#sch-lamp" x="300" y="80"${act?' class="hot"':''}/>`+W('M300 120V135',act)+`<text class="sch-tag" x="318" y="104">-H1</text>`}
  h+=obj?`<rect x="22" y="118" width="34" height="44" rx="3" fill="var(--mut)" opacity=".55"/><text class="sch-note" x="39" y="178" text-anchor="middle">kov</text>`:`<rect x="22" y="118" width="34" height="44" rx="3" fill="none" stroke="var(--line)" stroke-dasharray="4 3"/>`;
  sv.innerHTML=h;S.schematic&&S.schematic();
  $('#pnpOut').innerHTML=`Předmět ${obj?'<b>je</b>':'není'} před snímačem → výstup ${logic==='no'?'NO':'NC'} je <b>${act?'sepnutý':'rozepnutý'}</b>, signálka ${act?'<b>svítí</b>':'nesvítí'}. `+(pnp?`PNP připíná na BK <b>+24 V</b>; zátěž je mezi BK a 0 V. Do PLC patří na <b>sinking</b> vstup (společná svorka na 0 V).`:`NPN připíná BK na <b>0 V</b>; zátěž je mezi +24 V a BK. Do PLC patří na <b>sourcing</b> vstup (společná svorka na +24 V).`);
  $('#pnpObj').textContent=obj?'Oddálit předmět':'Přiblížit kovový předmět'};
 group('#pnpType',v=>{type=v;draw()});group('#pnpLogic',v=>{logic=v;draw()});on('pnpObj','click',()=>{obj=!obj;draw()});draw()}}

/* ===== encoder A/B/Z ===== */
{const e=$('#encWave');if(e)S.wave(e,{signals:[{name:'A',d:'0110011001100110'},{name:'B',d:'0011001100110011',c:2},{name:'Z',d:'0000000000001100',c:3}],cell:24,labelW:40,alt:'Signály A, B a Z inkrementálního enkodéru'})}

/* ===== analog chain (blocks) ===== */
{const e=$('#anaChain');if(e)S.blocks(e,{w:700,h:170,alt:'Zpracování analogového signálu v PLC',nodes:{
 s:{x:60,y:45,label:'snímač'},ad:{x:215,y:45,label:'AD převod'},st:{x:385,y:45,label:'standardizace'},p:{x:590,y:45,label:'program (PID)'},
 ds:{x:590,y:130,label:'destandardizace'},da:{x:385,y:130,label:'DA převod'},a:{x:215,y:130,label:'akční člen'}},
 edges:[['s','ad',{label:'4–20 mA'}],['ad','st',{label:'0…27 648'}],['st','p',{label:'°C'}],['p','ds'],['ds','da',{label:'číslo'}],['da','a',{label:'0–10 V'}]]})}

/* ===== standardization calculator ===== */
{const mode=$('#anMode');if(mode){
 const calc=()=>{const [a,b,u]=$('#anSig').value.split(',');const k1=+a,k2=+b,MIN=+$('#anMin').value,MAX=+$('#anMax').value,x=+$('#anIn').value,m=mode.value;
  const isRaw=!u,unit=u||'';
  $('#anInL').firstChild.textContent=(m==='sig'||m==='raw')?(isRaw?'Periferní hodnota':'Signál ['+unit+']'):'Hodnota veličiny';
  let out='',how='';
  const q=(v,d)=>v<0?`(${nf(v,d)})`:nf(v,d),pm=(v,d)=>v<0?` − ${nf(-v,d)}`:` + ${nf(v,d)}`;
  if(m==='sig'||m==='raw'){const y=(x-k1)/(k2-k1)*(MAX-MIN)+MIN;out=`y = ${nf(y,3)}`;how=`y = (${q(x,4)} − ${q(k1,4)}) / (${q(k2,4)} − ${q(k1,4)}) · (${q(MAX,3)} − ${q(MIN,3)})${pm(MIN,3)}`;
   if(x<k1||x>k2)how+=' · pozor: vstup je mimo jmenovitý rozsah'+(unit==='mA'&&k1===4&&x<3.6?' (pod 3,6 mA – přerušení vedení?)':'')}
  else{let v=(x-MIN)/(MAX-MIN)*(k2-k1)+k1;if(isRaw)v=Math.round(v);out=(isRaw?'periferní hodnota ':'signál ')+'= '+nf(v,isRaw?0:3)+(unit?' '+unit:'');how=`x = (${q(x,3)} − ${q(MIN,3)}) / (${q(MAX,3)} − ${q(MIN,3)}) · (${q(k2,4)} − ${q(k1,4)})${pm(k1,4)}`}
  const res=isRaw?`; rozlišitelnost ${nf((MAX-MIN)/(k2-k1),5)} jednotky na 1 krok`:'';
  $('#anOut').textContent=out;$('#anHow').textContent=how+res};
 ['anMode','anSig','anMin','anMax','anIn'].forEach(id=>{on(id,'input',calc);on(id,'change',calc)});calc()}}

/* ===== self-holding relay circuit ===== */
{const sv=$('#selfSv');if(sv){let st=false,sp=false,pwr=true,K=false;
 const draw=()=>{const holdOn=$('#selfHold').checked;K=pwr&&!sp&&(st||(holdOn&&K));const hs=K&&st,hk=K&&holdOn;
  let h=`<path class="sch-w" d="M60 30H440M60 230H440"/><text x="54" y="34" text-anchor="end">+24V</text><text x="54" y="234" text-anchor="end">0V</text>`;
  if(!pwr)h+=`<text class="sch-note" x="250" y="20" text-anchor="middle">výpadek napětí</text>`;
  h+=W('M140 30V40',K)+(sp?`<use href="#sch-btn-no" x="140" y="40"/>`:`<use href="#sch-btn-nc" x="140" y="40"${K?' class="hot"':''}/>`)+`<text class="sch-tag" x="156" y="56">-S1</text><text class="sch-note" x="156" y="70">STOP</text>`;
  h+=W('M140 80V100',K)+(st?W('M140 100V140',hs)+`<path class="sch-w sig" d="M140 120H128"/>`:`<use href="#sch-btn-no" x="140" y="100"/>`)+`<text class="sch-tag" x="152" y="118">-S2</text><text class="sch-note" x="152" y="132">START</text>`;
  if(holdOn){h+=W('M140 90H220V100',hk)+contact(220,100,K,'sch-no',hk)+W('M220 140V150H140',hk)+`<text class="sch-tag" x="230" y="118">-K1</text><text class="sch-note" x="230" y="132">13–14</text><g class="sch-n"><circle cx="140" cy="90" r="2.6"/><circle cx="140" cy="150" r="2.6"/></g>`}
  h+=W('M140 140V170',K)+(K?'<rect x="126" y="179" width="28" height="22" fill="var(--acc)" opacity=".25"/>':'')+`<use href="#sch-coil" x="140" y="170"${K?' class="hot"':''}/>`+W('M140 210V230',K)+`<text class="sch-tag" x="158" y="186">-K1</text><text class="sch-note" x="158" y="200">A1–A2</text>`;
  h+=W('M340 30V90',K)+contact(340,90,K,'sch-no',K)+W('M340 130V160',K)+(K?'<circle cx="340" cy="180" r="16" fill="var(--acc)" opacity=".28"/>':'')+`<use href="#sch-lamp" x="340" y="160"${K?' class="hot"':''}/>`+W('M340 200V230',K)+`<text class="sch-tag" x="350" y="108">-K1</text><text class="sch-note" x="350" y="122">23–24</text><text class="sch-tag" x="358" y="184">-H1</text>`;
  h+=`<g class="sch-n"><circle cx="140" cy="30" r="2.6"/><circle cx="340" cy="30" r="2.6"/><circle cx="140" cy="230" r="2.6"/><circle cx="340" cy="230" r="2.6"/></g>`;
  sv.innerHTML=h;S.schematic&&S.schematic();
  $('#selfOut').innerHTML=!pwr?'Napětí vypadlo – relé odpadlo. Po návratu napětí zůstane vypnuté, dokud znovu nestiskneš START.':K?(st?'START je stisknutý, relé -K1 sepnulo a signálka svítí.':'Relé se drží samo přes vlastní kontakt 13–14 (samodržení), i když START už nedržíš.'):(sp?'STOP rozpojil obvod cívky – relé odpadlo.':'Relé je v klidu. Podrž START.')};
 hold('selfStart',v=>{st=v;draw()});hold('selfStop',v=>{sp=v;draw()});on('selfHold','change',draw);
 on('selfPwr','click',()=>{pwr=false;draw();setTimeout(()=>{pwr=true;draw()},1500)});draw()}}

/* ===== PWM ===== */
{const c=$('#pwmCtl');if(c){const K=250;
 const draw=()=>{const D=v.d/100,U=v.u,pts=[[0,0]];for(let k=0;k<3;k++){const t1=k+D;pts.push([k,U],[t1,U],[t1,0],[k+1,0])}
  const spec={h:200,x:{label:'t [T]',min:0,max:3,step:1},y:{label:'u [V]',min:0,max:26},series:[{data:pts,c:1,label:'PWM'},{data:[[0,D*U],[3,D*U]],c:2,dash:'dash',label:'střední hodnota'}],legend:true};
  S.plot($('#pwmPlot'),spec);
  $('#pwmOut').innerHTML=`U<sub>s</sub> = D · U = ${nv(D,2)} · ${nv(+U,0,{w:2})} V = ${nv(D*U,2,{w:5})} V → otáčky ≈ ${nv(D*U*K,0,{w:5})} ot/min <span class="src">(motor ${K} ot/min na volt)</span>`};
 const v=S.ui.controls(c,[{id:'d',label:'Střída D',min:0,max:100,step:1,value:40,unit:'%'},{id:'u',label:'Napájení U',min:5,max:24,step:1,value:12,unit:'V'}],()=>draw());
 c.addEventListener('change',()=>draw());draw();D.addEventListener('studovna:theme',draw)}}

/* ===== H-bridge ===== */
{const sv=$('#hbSv');if(sv){const T={1:false,2:false,3:false,4:false};
 const draw=()=>{const short=(T[1]&&T[2])||(T[3]&&T[4]),fw=T[1]&&T[4]&&!short,bw=T[3]&&T[2]&&!short,brk=!short&&((T[2]&&T[4])||(T[1]&&T[3]))&&!fw&&!bw;
  const sw=(k,x,y,hot)=>`<g data-k="${k}" style="cursor:pointer" tabindex="0" role="button" aria-label="spínač T${k}"><rect x="${x-22}" y="${y}" width="44" height="40" fill="transparent"/>${contact(x,y,T[k],'sch-no',hot)}<text class="sch-tag" x="${x+(x<150?-14:14)}" y="${y+24}" text-anchor="${x<150?'end':'start'}">T${k}</text></g>`;
  const L=short&&T[1]&&T[2],R=short&&T[3]&&T[4];
  let h=`<path class="sch-w" d="M40 20H260M40 210H260"/><text x="34" y="24" text-anchor="end">+</text><text x="34" y="214" text-anchor="end">−</text>`;
  h+=W('M70 20V40',fw||L||(brk&&T[1]))+W('M70 80V150',fw||bw||L||brk)+W('M70 190V210',bw||L||(brk&&T[2]));
  h+=W('M230 20V40',bw||R||(brk&&T[3]))+W('M230 80V150',fw||bw||R||brk)+W('M230 190V210',fw||R||(brk&&T[4]));
  h+=sw(1,70,40,fw||L||(brk&&T[1]))+sw(2,70,150,bw||L||(brk&&T[2]))+sw(3,230,40,bw||R||(brk&&T[3]))+sw(4,230,150,fw||R||(brk&&T[4]));
  h+=W('M70 115H128',fw||bw||brk)+W('M172 115H230',fw||bw||brk)+`<circle class="sch-f${fw||bw||brk?' hot':''}" cx="150" cy="115" r="22"/><text class="sch-big" x="150" y="121" text-anchor="middle">M</text>`;
  if(fw||bw)h+=`<path d="${fw?'M130 84H170':'M170 84H130'}" stroke="var(--acc)" stroke-width="2.4" fill="none"/><path d="${fw?'M176 84L166 79V89Z':'M124 84L134 79V89Z'}" fill="var(--acc)"/><text class="sch-note" x="150" y="74" text-anchor="middle">proud</text>`;
  h+=`<g class="sch-n"><circle cx="70" cy="115" r="2.6"/><circle cx="230" cy="115" r="2.6"/></g>`;
  sv.innerHTML=h;S.schematic&&S.schematic();
  $('#hbOut').innerHTML=short?'<b>Zkrat!</b> Oba spínače jedné větve spojily + a − přímo. Driver tomu brání „mrtvou dobou“ a logikou.':fw?'T1 a T4: proud teče motorem zleva doprava → <b>vpřed</b>. S PWM na jednom ze spínačů se řídí i rychlost.':bw?'T3 a T2: proud teče opačně → <b>vzad</b>.':brk?'Motor je zkratovaný přes dva spínače na stejné straně → indukované napětí ho <b>brzdí</b>.':'Motor odpojený → <b>volnoběh</b>, dobíhá setrvačností.'};
 sv.addEventListener('click',e=>{const g=e.target.closest('g[data-k]');if(g){T[g.dataset.k]=!T[g.dataset.k];$$('#hbBtns button').forEach(b=>b.classList.remove('on'));draw()}});
 sv.addEventListener('keydown',e=>{const g=e.target.closest('g[data-k]');if(g&&(e.key==='Enter'||e.key===' ')){e.preventDefault();T[g.dataset.k]=!T[g.dataset.k];draw()}});
 const M={fw:[1,4],bw:[3,2],br:[2,4],off:[]};group('#hbBtns',m=>{for(const k in T)T[k]=M[m].includes(+k);draw()});draw()}}

/* ===== stepper motor ===== */
{const sv=$('#stSv');if(sv){const SEQ={wave:[[1,0],[0,1],[-1,0],[0,-1]],full:[[1,1],[-1,1],[-1,-1],[1,-1]],half:[[1,0],[1,1],[0,1],[-1,1],[-1,0],[-1,-1],[0,-1],[1,-1]],
  micro:Array.from({length:16},(_,k)=>[+Math.cos(k*Math.PI/8).toFixed(2),+Math.sin(k*Math.PI/8).toFixed(2)])};
 const NAME={wave:'wave drive',full:'full step',half:'half step',micro:'mikrokrok 1/4'};let mode='wave',i=0,timer=0;
 const sg=v=>v>0.01?'+':v<-0.01?'−':'0';
 const draw=()=>{const q=SEQ[mode],[a,b]=q[i],cx=110,cy=110;const ang=Math.atan2(b,a);/* A up, B right: vector (b, −a) */
  const fx=Math.sin(ang),fy=-Math.cos(ang);
  const pole=(x,y,w,h,cur,lab,lx,ly)=>{const f=Math.abs(cur)<0.01?'var(--pan)':cur>0?'var(--acc)':'var(--acc2)';return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="${f}" fill-opacity="${0.25+0.65*Math.abs(cur)}" stroke="var(--line)"/><text x="${lx}" y="${ly}" font-size="12" font-weight="700" fill="var(--ink)" text-anchor="middle">${lab}</text>`};
  let h=`<circle cx="${cx}" cy="${cy}" r="96" fill="none" stroke="var(--line)" stroke-width="10"/>`;
  h+=pole(96,18,28,34,a,'A',110,13)+pole(96,168,28,34,-a,'A̅',110,216)+pole(168,96,34,28,b,'B',212,114)+pole(18,96,34,28,-b,'B̅',8,114);
  h+=`<g transform="rotate(${ang*180/Math.PI} ${cx} ${cy})"><rect x="${cx-9}" y="${cy-44}" width="18" height="44" fill="var(--acc)" rx="3"/><rect x="${cx-9}" y="${cy}" width="18" height="44" fill="var(--acc2)" rx="3"/><text x="${cx}" y="${cy-26}" font-size="12" font-weight="700" fill="var(--bg)" text-anchor="middle">N</text><text x="${cx}" y="${cy+34}" font-size="12" font-weight="700" fill="var(--bg)" text-anchor="middle">S</text></g>`;
  h+=`<circle cx="${cx}" cy="${cy}" r="4" fill="var(--ink)"/>`;
  sv.innerHTML=h;
  const rows=q.map(([x,y],k)=>`<tr${k===i?' style="background:var(--pan);font-weight:700"':''}><td>${k+1}</td><td>${mode==='micro'?nf(x,2):sg(x)}</td><td>${mode==='micro'?nf(y,2):sg(y)}</td><td>${nf((Math.atan2(y,x)*180/Math.PI+360)%360,1)}°</td></tr>`).join('');
  $('#stTab').innerHTML=`<div class="scroll" style="max-height:230px;overflow:auto"><table><thead><tr><th>krok</th><th>I<sub>A</sub></th><th>I<sub>B</sub></th><th>úhel</th></tr></thead><tbody>${rows}</tbody></table></div>`;
  const nOn=(Math.abs(a)>0.01)+(Math.abs(b)>0.01);
  $('#stOut').innerHTML=`${NAME[mode]}: krok ${nv(i+1,0,{w:2})} z ${q.length} na otáčku modelu, buzené fáze: ${nv(nOn,0)}. `+(mode==='half'?'Střídají se 1 a 2 fáze – poloviční krok, moment kolísá.':mode==='full'?'Vždy dvě fáze – pole mezi póly, větší moment.':mode==='micro'?'Proudy fází se mění po sinu a kosinu – krok je rozdělený na 4 mikrokroky.':'Vždy jen jedna fáze – nejmenší moment.')};
 const step=d=>{const n=SEQ[mode].length;i=(i+d+n)%n;draw()};
 group('#stMode',v=>{mode=v;i=0;draw()});on('stFwd','click',()=>step(1));on('stBack','click',()=>step(-1));
 on('stRun','click',e=>{if(timer){clearInterval(timer);timer=0;e.target.textContent='Spustit'}else{timer=setInterval(()=>step(1),mode==='micro'?180:450);e.target.textContent='Zastavit'}});draw();
 const calc=()=>{const f=+$('#stF').value,z=+$('#stZ').value,n=+$('#stN').value;const mu=f*60/(z*n);$('#stCalc').innerHTML=isFinite(mu)&&mu>0?`μ = ${nv(f,3)} · 60 / (${nv(+z,0)} · ${nv(n,3)}) = ${nv(mu,2)} mikrokroků na krok`:'zadej kladná čísla'};
 ['stF','stZ','stN'].forEach(id=>on(id,'input',calc));calc()}}

/* ===== VFD block diagram ===== */
{const e=$('#vfdBlk');if(e)S.blocks(e,{w:820,h:110,alt:'Struktura frekvenčního měniče',nodes:{
 n:{x:115,y:55,t:'io',label:'síť 3f 50 Hz'},r:{x:255,y:55,label:'usměrňovač'},m:{x:435,y:55,label:'meziobvod DC'},i:{x:615,y:55,label:'střídač PWM'},o:{x:745,y:55,t:'io',label:'M 3~',side:'right'}},
 edges:[['n','r',{label:'~'}],['r','m',{label:'='}],['m','i',{label:'='}],['i','o',{label:'U, f'}]]})}

/* ===== induction motor torque–speed ===== */
{const c=$('#imCtl');if(c){let P;const v=S.ui.controls(c,[{id:'f',label:'Frekvence f',min:5,max:80,step:1,value:50,unit:'Hz'},{id:'p',label:'Pólpáry p',options:[[1,'1 (2 póly)'],[2,'2 (4 póly)'],[3,'3 (6 pólů)'],[4,'4 (8 pólů)']],value:2},{id:'mz',label:'Zátěž M<sub>z</sub> / M<sub>k</sub>',min:0,max:1.2,step:0.01,value:0.35,digits:2}],()=>draw());
 const draw=()=>{const f=v.f,p=+v.p,ns=60*f/p,sk=Math.min(0.9,0.2*50/f),Mk=1;const Mm=s=>s<=0?0:2*Mk/(s/sk+sk/s);
  const nmax=60*80/p,pts=[];for(let k=0;k<=240;k++){const n=ns*k/240;pts.push([n,Mm((ns-n)/ns)])}
  const mz=v.mz;let info,mark=[];
  if(mz>=Mk){info=`Zátěž je větší než moment zvratu – motor se nerozběhne (n_s = ${nv(ns,0,{w:5})} ot/min).`}
  else{const r=Mk/Math.max(mz,1e-6),s=mz<1e-6?0:sk*(r-Math.sqrt(r*r-1)),n=ns*(1-s);mark=[{x:n,y:mz,shape:'o',c:1,label:'pracovní bod'}];
   info=`n_s = 60 · ${nv(+f,0,{w:3})} / ${nv(+p,0)} = ${nv(ns,0,{w:5})} ot/min, pracovní bod n ≈ ${nv(n,0,{w:5})} ot/min, skluz s ≈ ${nv(s*100,1,{w:4})} %.`}
  const spec={h:230,x:{label:'n [ot/min]',min:0,max:nmax*1.05},y:{label:'M / M_k [–]',min:0,max:1.3},series:[{data:pts,c:1,label:'moment motoru'},{data:[[0,mz],[nmax,mz]],c:3,dash:'dash',label:'zátěž'}],lines:[{x:ns,c:2,label:'n_s'}],marks:mark,legend:true};
  P?P.update(spec):(P=S.plot($('#imPlot'),spec));$('#imOut').innerHTML=info};draw();D.addEventListener('studovna:theme',draw)}}

/* ===== pneumatic circuit ===== */
{const sv=$('#pnSv');if(sv){let mode='a',y1=false,y2=false,latch=false,bis='right',pos=0,vo=0,raf=0,last=0,auto=false;
 const ctl=S.ui.controls($('#pnCtl'),[{id:'v',label:'Otevření škrticích ventilů',min:5,max:100,step:1,value:60,unit:'%'}]);
 const actuated=()=>mode==='c'?bis==='left':(auto?latch:y1);
 const capP=()=>actuated();               /* cap side pressurised (extend) */
 const target=()=>capP()?1:0;
 const vTarget=()=>actuated()?(mode==='a'?40:50):0;
 const draw=()=>{const act=actuated(),dbl=mode!=='a',xp=126+pos*120,hotA=act,hotB=dbl&&!act;
  let h='<defs><clipPath id="pnClip"><rect x="0" y="188" width="440" height="44"/></clipPath></defs>';
  /* cylinder */
  h+=`<rect class="sch-f" x="120" y="40" width="160" height="40"/>`;
  if(!dbl){let z='';const x0=xp+8,x1=278,n=6,dx=(x1-x0)/n;for(let k=0;k<=n;k++)z+=(k?'L':'M')+(x0+k*dx).toFixed(1)+' '+(k%2?44:76);h+=`<path class="sch-w" d="${z}" style="stroke-width:1.4"/>`}
  h+=`<rect class="sch-f" x="${xp}" y="40" width="8" height="40"/><rect class="sch-f" x="${xp+8}" y="56" width="170" height="8"/><rect class="sch-f" x="${xp+178}" y="46" width="10" height="28"/>`;
  const b1=pos<0.03,b2=pos>0.97;
  h+=`<rect x="124" y="28" width="18" height="10" rx="2" fill="${b1?'var(--acc2)':'var(--pan)'}" stroke="var(--line)"/><text class="sch-note" x="133" y="22" text-anchor="middle">B1</text>`;
  h+=`<rect x="248" y="28" width="18" height="10" rx="2" fill="${b2?'var(--acc2)':'var(--pan)'}" stroke="var(--line)"/><text class="sch-note" x="257" y="22" text-anchor="middle">B2</text><text class="sch-tag" x="300" y="30">1A1</text>`;
  /* lines */
  if(dbl){h+=W('M140 80V100',hotA)+W('M140 140V160H212V180',hotA)+W('M260 80V100',hotB)+W('M260 140V160H238V180',hotB);
   h+=`<use href="#pn-throttle" x="140" y="100"/><use href="#pn-throttle" x="260" y="100"/>`;
   const X=150+vo;h+=W('M212 180V190M238 180V190M208 230V240M225 230V240M242 230V240');
   h+=`<g clip-path="url(#pnClip)"><use href="#pn-v52" x="${X}" y="190"/></g><use href="#pn-sol" x="${X}" y="190"/>`;
   h+=mode==='c'?`<use href="#pn-sol" x="${-(X+100)}" y="190" transform="scale(-1 1)"/><text class="sch-tag" x="${X+120}" y="186">Y2</text>`:`<use href="#pn-spring" x="${-(X+100)}" y="190" transform="scale(-1 1)"/>`;
   h+=W('M208 240V252')+W('M242 240V252')+W('M225 240V262',true)+`<use href="#pn-exh" x="208" y="252"/><use href="#pn-exh" x="242" y="252"/><use href="#pn-src" x="225" y="262"/>`;
   h+=`<text class="sch-pin" x="207" y="176" text-anchor="end">4</text><text class="sch-pin" x="243" y="176">2</text>`}
  else{h+=W('M140 80V100',hotA)+W('M140 140V160H220V180',hotA)+`<use href="#pn-throttle" x="140" y="100"/>`;
   const X=160+vo;h+=W('M220 180V190M212 230V240M228 230V240');
   h+=`<g clip-path="url(#pnClip)"><use href="#pn-v32" x="${X}" y="190"/></g><use href="#pn-sol" x="${X}" y="190"/><use href="#pn-spring" x="${-(X+80)}" y="190" transform="scale(-1 1)"/>`;
   h+=W('M228 240V252')+W('M212 240V262',true)+`<use href="#pn-exh" x="228" y="252"/><use href="#pn-src" x="212" y="262"/><text class="sch-pin" x="225" y="176">2</text>`}
  h+=`<text class="sch-tag" x="${(dbl?150:160)+vo-18}" y="186" text-anchor="end">Y1</text><text class="sch-tag" x="${(dbl?150:160)+vo+(dbl?124:106)}" y="222">1V1</text>`;
  sv.innerHTML=h;S.schematic&&S.schematic();
  const st=pos>0.97?'vysunutý':pos<0.03?'zasunutý':'v pohybu';
  let t=`Válec je <b>${st}</b>. `;
  if(mode==='a')t+=act?'Ventil 3/2 je přepnutý: 1→2, vzduch tlačí na píst.':'Ventil je v klidu (pružina): válec je přes 2→3 odvětraný a vrací ho pružina.';
  else t+=act?'Ventil 5/2 je v levé poloze: 1→4 tlačí na píst, strana pístnice se odvětrává 2→3 přes škrcení.':'Ventil je v pravé poloze: 1→2 tlačí na stranu pístnice, strana pístu se odvětrává 4→5.';
  if(mode==='c')t+=y1&&y2?' <b>Obě cívky najednou</b> – ventil zůstane, kde byl; takový povel má program vyloučit.':' Bistabilní ventil si polohu pamatuje i po puštění tlačítka.';
  else if(!auto)t+=' Monostabilní ventil: po puštění Y1 se vrátí.';
  if(auto)t+=' Režim štípačka: Y1 spustí pohyb, snímač B2 v koncové poloze vrátí válec.';
  $('#pnOut').innerHTML=t};
 const tick=ts=>{const dt=Math.min(0.05,(ts-(last||ts))/1000);last=ts;const sp=0.25+1.6*ctl.v/100,tg=target();
  const vt=vTarget();vo+=Math.sign(vt-vo)*Math.min(Math.abs(vt-vo),400*dt);
  if(vo===vt)pos+=Math.sign(tg-pos)*Math.min(Math.abs(tg-pos),sp*dt*(mode==='a'&&tg===0?1.4:1));
  if(auto&&pos>0.999){if(mode==='c')bis='right';else latch=false}
  draw();if(Math.abs(target()-pos)>1e-4||vo!==vTarget()){raf=requestAnimationFrame(tick)}else{raf=0;last=0;draw()}};
 const kick=()=>{if(!raf){last=0;raf=requestAnimationFrame(tick)}};
 const upd=()=>{if(mode==='c'){if(y1&&!y2)bis='left';else if(y2&&!y1)bis='right'}if(auto&&y1&&mode!=='c')latch=true;draw();kick()};
 hold('pnY1',v=>{y1=v;upd()});hold('pnY2',v=>{y2=v;upd()});
 on('pnAuto','change',e=>{auto=e.target.checked;latch=false;upd()});
 const btn=()=>{const bi=mode==='c',y2b=$('#pnY2');y2b.hidden=!bi;$('#pnY1').textContent=bi?'Y1 – vysunout (impulz)':'Y1 (podrž)';y2b.textContent='Y2 – zasunout (impulz)'};
 group('#pnMode',v=>{mode=v;latch=false;bis='right';vo=0;y1=y2=false;btn();upd()});btn();draw()}}

/* ===== UART frame + Manchester ===== */
{const c=$('#uartCtl');if(c){const v=S.ui.controls(c,[{id:'ch',label:'Znak',options:[['A','A (0x41)'],['U','U (0x55)'],['0','0 (0x30)'],['K','K (0x4B)'],['z','z (0x7A)']],value:'A'},{id:'db',label:'Datové bity',options:[[8,'8'],[7,'7']],value:8},{id:'par',label:'Parita',options:[['none','žádná'],['even','sudá (even)'],['odd','lichá (odd)']],value:'even'},{id:'sb',label:'Stop bity',options:[[1,'1'],[2,'2']],value:1}],()=>draw());
 const draw=()=>{const code=v.ch.charCodeAt(0),n=+v.db,bits=[];for(let k=0;k<n;k++)bits.push((code>>k)&1);
  const ones=bits.reduce((a,b)=>a+b,0);const pb=v.par==='none'?null:v.par==='even'?ones%2:1-ones%2;
  const fr=[['klid',1],['S',0],...bits.map((b,k)=>['D'+k,b])];if(pb!=null)fr.push(['P',pb]);for(let k=0;k<+v.sb;k++)fr.push(['Stop',1]);fr.push(['klid',1]);
  let tx='',lab='',man='';const data=[];for(const [l,b] of fr){tx+=String(b)+String(b);lab+='=.';data.push(l);const idle=l==='klid';man+=idle?'xx':(b?'01':'10')}
  S.wave($('#uartWave'),{signals:[{name:'pole',d:lab,data,c:3},{name:'TX (NRZ)',d:tx,c:1},{name:'Manchester',d:man,c:2}],cell:15,labelW:96,alt:'Rámec UART a kódování Manchester'});
  const nb=fr.length-2;$('#uartOut').innerHTML=`'${v.ch}' = ${nv(code,0,{w:3})} = <b class="nv">${code.toString(2).padStart(8,'0')}</b>b; posílá se od LSB: <b class="nv">${bits.join('')}</b>. Jedniček v datech: ${nv(ones,0)}`+(pb!=null?`, paritní bit ${nv(pb,0)} (${v.par==='even'?'sudý':'lichý'} počet jedniček včetně parity)`:'')+`. Rámec má ${nv(nb,0,{w:2})} bitů → při 9 600 Bd trvá ${nv(nb/9.6,3)} ms. Na vodiči RS-232 je log. 1 záporné napětí.`};draw()}}

/* ===== topologies ===== */
{const sv=$('#topoSv');if(sv){const TXT={bus:'Sběrnice: jedno vedení s odbočkami, zakončené na koncích. Levná, ale přerušení vedení vyřadí všechny (RS-485, CAN, Profibus).',line:'Linie (daisy chain): každé zařízení má dva porty a posílá data dál. Bez přepínačů, porucha přeruší zbytek linky (EtherCAT, Profinet linie).',ring:'Kruh: data obíhají dokola; dvojitý kruh nebo redundantní kruh vydrží jedno přerušení (redundance v Profinetu).',star:'Hvězda: všichni přes centrální přepínač. Porucha kabelu vyřadí jen jedno zařízení, porucha přepínače všechny (Ethernet).',tree:'Strom: hvězdy pospojované za sebou, hierarchická struktura velkých sítí.',mesh:'Mesh: uzly předávají zprávy přes sousedy, existuje více cest – typické pro bezdrát (WirelessHART, ZigBee).'};
 const nd=(x,y,t,big)=>`<circle cx="${x}" cy="${y}" r="${big?15:12}" fill="${big?'var(--acc2)':'var(--pan)'}" stroke="var(--line)" stroke-width="1.5"/>`+(t?`<text x="${x}" y="${y+4}" font-size="11" text-anchor="middle" fill="${big?'var(--bg)':'var(--ink)'}">${t}</text>`:'');
 const ln=d=>`<path d="${d}" fill="none" stroke="var(--ink)" stroke-width="1.8"/>`;
 const G={bus:()=>ln('M30 100H330')+ln('M70 100V70M140 100V130M210 100V70M280 100V130')+`<rect x="24" y="94" width="6" height="12" fill="var(--ink)"/><rect x="330" y="94" width="6" height="12" fill="var(--ink)"/>`+nd(70,58)+nd(140,142)+nd(210,58)+nd(280,142),
  line:()=>ln('M50 105H310')+[50,115,180,245,310].map(x=>nd(x,105)).join(''),
  ring:()=>{const P=[0,1,2,3,4,5].map(k=>[180+80*Math.cos(k*Math.PI/3-Math.PI/2),105+80*Math.sin(k*Math.PI/3-Math.PI/2)]);return ln('M'+P.map(p=>p.map(v=>v.toFixed(1)).join(' ')).join('L')+'Z')+P.map(p=>nd(p[0],p[1])).join('')},
  star:()=>{const P=[0,1,2,3,4,5].map(k=>[180+85*Math.cos(k*Math.PI/3),105+80*Math.sin(k*Math.PI/3)]);return P.map(p=>ln(`M180 105L${p[0].toFixed(1)} ${p[1].toFixed(1)}`)).join('')+P.map(p=>nd(p[0],p[1])).join('')+nd(180,105,'SW',1)},
  tree:()=>ln('M180 40L100 105M180 40L260 105M100 105L55 170M100 105L100 170M100 105L145 170M260 105L220 170M260 105L300 170')+nd(180,40,'SW',1)+nd(100,105,'SW',1)+nd(260,105,'SW',1)+[55,100,145,220,300].map(x=>nd(x,170)).join(''),
  mesh:()=>{const P=[[60,60],[160,40],[270,60],[110,150],[220,140],[320,160],[40,170]];const E=[[0,1],[1,2],[0,3],[1,3],[1,4],[2,4],[2,5],[3,4],[4,5],[3,6],[0,6]];return E.map(([a,b])=>ln(`M${P[a][0]} ${P[a][1]}L${P[b][0]} ${P[b][1]}`)).join('')+P.map(p=>nd(p[0],p[1])).join('')}};
 const draw=t=>{sv.innerHTML=G[t]();$('#topoOut').textContent=TXT[t]};group('#topoBtns',draw);draw('bus')}}

/* ===== PLC scan cycle ===== */
{const sv=$('#scanSv');if(sv){const v=S.ui.controls($('#scanCtl'),[{id:'T',label:'Doba cyklu T',min:2,max:40,step:1,value:20,unit:'ms'},{id:'t0',label:'Začátek impulzu',min:0,max:80,step:1,value:27,unit:'ms'},{id:'w',label:'Délka impulzu',min:1,max:40,step:1,value:8,unit:'ms'}],()=>draw());
 const draw=()=>{const T=v.T,t0=v.t0,w=v.w,X=t=>60+t*5.6,tmax=100;let h='';
  const rows=[['cyklus',30],['vstup',92],['obraz I',142],['výstup Q',192]];for(const [n,y] of rows)h+=`<text x="54" y="${y+4}" font-size="12" text-anchor="end" fill="var(--ink)">${n}</text>`;
  for(let t=0;t<=tmax;t+=10)h+=`<line x1="${X(t)}" y1="12" x2="${X(t)}" y2="214" stroke="var(--line)" stroke-width="1"/><text x="${X(t)}" y="228" font-size="11" text-anchor="middle" fill="var(--mut)">${t}</text>`;
  const inp=t=>t>=t0&&t<t0+w?1:0;let img=[],first=null,qOn=null;
  for(let k=0;k*T<tmax;k++){const s=k*T,e=Math.min(s+T,tmax),r=s+0.12*T,wr=s+0.88*T;
   h+=`<rect x="${X(s)}" y="20" width="${X(r)-X(s)}" height="20" fill="var(--acc2)" opacity=".75"/><rect x="${X(r)}" y="20" width="${Math.max(0,X(wr)-X(r))}" height="20" fill="var(--pan)" stroke="var(--line)"/><rect x="${X(wr)}" y="20" width="${Math.max(0,X(Math.min(s+T,tmax))-X(wr))}" height="20" fill="var(--acc)" opacity=".75"/>`;
   const val=inp(s);img.push([s,val,wr]);if(val&&first==null){first=s;qOn=wr}}
  const wave=(pts,y,c)=>{let d=`M${X(0)} ${y+12}`,prev=0;for(const [t,val] of pts){if(val!==prev){d+=`H${X(t)}V${y+(val?-12:12)}`;prev=val}}d+=`H${X(tmax)}`;return `<path d="${d}" fill="none" stroke="var(--c${c})" stroke-width="2.2"/>`};
  h+=wave([[t0,1],[Math.min(t0+w,tmax),0]],92,1);
  const ip=[],qp=[];for(const [s,val,wr] of img){ip.push([s,val]);qp.push([wr,val])}
  h+=wave(ip,142,2)+wave(qp,192,3);
  for(const [s] of img)h+=`<circle cx="${X(s)}" cy="${92}" r="3" fill="var(--acc2)"/>`;
  sv.innerHTML=h;
  $('#scanOut').innerHTML=first==null?`<b>Impulz propadl:</b> trval ${nv(w,0)} ms a žádné čtení vstupů (tečky na začátku cyklů) nepadlo do doby, kdy byl vstup sepnutý. Program o něm neví.`:`Impulz zachycen při čtení vstupů v ${nv(first,1)} ms. Výstup se změní až při zápisu na konci cyklu v ${nv(qOn,1)} ms – <b>reakce ${nv(qOn-t0,1)} ms</b> (nejhůř skoro 2 cykly = ${2*T} ms).`};draw()}}

/* ===== TON / TOF / R_TRIG timing ===== */
{const e=$('#tonWave');if(e)S.wave(e,{tick:'cyklus',every:2,cell:26,labelW:96,alt:'Časovač TON, TOF a detekce hrany',signals:[{name:'IN',d:'0111111100111100'},{name:'TON (PT = 3)',d:'0000111100000100',c:2},{name:'TOF (PT = 3)',d:'0111111111111111',c:3},{name:'R_TRIG.Q',d:'0100000000100000',c:4}]})}

/* ===== HMI alarm with acknowledgement ===== */
{const sv=$('#hmiSv');if(sv){let ack=true,was=false;const v=S.ui.controls($('#hmiCtl'),[{id:'l',label:'Hladina',min:0,max:100,step:1,value:55,unit:'%'}],()=>draw());
 const draw=()=>{const l=v.l,alarm=l>=90,warn=l>=80&&!alarm;if(alarm&&!was)ack=false;was=alarm;
  const col=alarm?'var(--st-err)':warn?'var(--st-warn)':'var(--st-ok)';let h=`<rect x="20" y="10" width="70" height="100" rx="6" fill="var(--bg)" stroke="var(--ink)" stroke-width="1.5"/><rect x="22" y="${108-l*0.96}" width="66" height="${l*0.96}" fill="${col}" opacity=".7"/>`;
  h+=`<path d="M14 ${108-80*0.96}H96M14 ${108-90*0.96}H96" stroke="var(--mut)" stroke-dasharray="3 3"/><text x="100" y="${120-80*0.96}" font-size="11" fill="var(--mut)">H 80 %</text><text x="100" y="${105-90*0.96}" font-size="11" fill="var(--mut)">HH 90 %</text>`;
  const state=alarm?(ack?'ALARM – kvitováno':'ALARM – nekvitováno'):(!ack?'odeznělo – nekvitováno':warn?'výstraha':'normální provoz');
  h+=`<rect x="140" y="64" width="94" height="40" rx="6" fill="${alarm||!ack?'var(--st-err)':warn?'var(--st-warn)':'var(--st-ok)'}" opacity="${alarm&&!ack?1:.85}"/><text x="187" y="88" font-size="11" font-weight="700" text-anchor="middle" fill="${warn&&ack?'#1a1a1a':'var(--bg)'}">${alarm?'ALARM':!ack?'KVITUJ':warn?'VÝSTRAHA':'OK'}</text>`;
  sv.innerHTML=h;$('#hmiOut').textContent=`Stav: ${state}. `+(alarm||!ack?'Alarm zůstane v seznamu, dokud ho operátor nekvituje; kvitování jen potvrdí, že o něm ví – příčinu musí odstranit proces.':'')};
 on('hmiAck','click',()=>{ack=true;draw()});draw()}}

/* ===== reliability ===== */
{const c=$('#relCtl');if(c){const v=S.ui.controls(c,[{id:'m',label:'MTBF',min:1,max:50,step:0.1,value:24.6,unit:'let',digits:3},{id:'t',label:'Doba provozu t',min:0,max:40,step:0.5,value:5,unit:'let',digits:3},{id:'n',label:'Počet kusů',min:1,max:50,step:1,value:10}],()=>draw());
 const draw=()=>{const l=1/v.m,R=Math.exp(-l*v.t),F=1-R;$('#relOut').innerHTML=`λ = 1/MTBF = ${nv(l,4)} /rok · R(${nv(v.t,1)}) = e<sup>−t/MTBF</sup> = <b>${nv(R*100,1)} %</b> · F = ${nv(F*100,1)} % · z ${nv(v.n,0)} kusů se porouchá ≈ ${nv(v.n*F,1)}`};draw()}
 const r=$('#rbdCtl');if(r){const v=S.ui.controls(r,[{id:'cfg',label:'Zapojení',options:[['s','3 bloky sériově'],['p','3 bloky paralelně'],['m','(1 ∥ 2) a 3 sériově']],value:'m'},{id:'r1',label:'R₁',min:0.5,max:0.999,step:0.001,value:0.9,digits:3},{id:'r2',label:'R₂',min:0.5,max:0.999,step:0.001,value:0.9,digits:3},{id:'r3',label:'R₃',min:0.5,max:0.999,step:0.001,value:0.95,digits:3}],()=>draw());
 const bx=(x,y,t)=>`<rect x="${x}" y="${y}" width="56" height="30" rx="5" fill="var(--pan)" stroke="var(--line)"/><text x="${x+28}" y="${y+20}" font-size="13" text-anchor="middle" fill="var(--ink)">${t}</text>`,ln=d=>`<path d="${d}" fill="none" stroke="var(--ink)" stroke-width="1.6"/>`;
 const draw=()=>{const {r1,r2,r3}=v;let R,h='',how;
  if(v.cfg==='s'){R=r1*r2*r3;h=ln('M10 70H50M106 70H152M208 70H254M310 70H350')+bx(50,55,'1')+bx(152,55,'2')+bx(254,55,'3');how=`R = R₁·R₂·R₃`}
  else if(v.cfg==='p'){R=1-(1-r1)*(1-r2)*(1-r3);h=ln('M10 70H120M240 70H350M120 25V115M240 25V115M120 25H152M208 25H240M120 70H152M208 70H240M120 115H152M208 115H240')+bx(152,10,'1')+bx(152,55,'2')+bx(152,100,'3');how=`R = 1 − (1−R₁)(1−R₂)(1−R₃)`}
  else{R=(1-(1-r1)*(1-r2))*r3;h=ln('M10 70H60M60 40V100M60 40H90M146 40H176M60 100H90M146 100H176M176 40V100M176 70H230M286 70H350')+bx(90,25,'1')+bx(90,85,'2')+bx(230,55,'3');how=`R = [1 − (1−R₁)(1−R₂)]·R₃`}
  $('#rbdSv').innerHTML=h;$('#rbdOut').innerHTML=`${how} = ${nv(R,4)}`};draw()}}

/* ===== control loop (blocks) ===== */
{const e=$('#loopBlk');if(e)S.blocks(e,{w:730,h:190,alt:'Regulační smyčka',nodes:{
 w:{x:30,y:70,t:'io',label:'w'},s:{x:100,y:70,t:'sum'},R:{x:215,y:70,label:'F_R(p)'},A:{x:355,y:70,label:'akční člen'},v:{x:470,y:18,t:'io',label:'v'},q:{x:470,y:70,t:'sum'},S:{x:575,y:70,label:'F_S(p)'},b:{x:640,y:70,t:'pt'},y:{x:690,y:70,t:'io',label:'y',side:'right'},M:{x:385,y:155,label:'senzor'}},
 edges:[['w','s',{sign:'+'}],['s','R',{label:'e'}],['R','A',{label:'u'}],['A','q'],['v','q',{sign:'+'}],['q','S'],['S','b'],['b','y'],['b','M',{via:[[640,155]]}],['M','s',{via:[[100,155]],sign:'−'}]]})}

/* ===== PID loop simulation ===== */
{const c=$('#pidCtl');if(c){let P;
 const PL={p1:{n:'1. řád: K = 0,6 °C/%, T = 20 s',K:0.6,T:[20],d:0},p2:{n:'2. řád: K = 0,6 °C/%, T₁ = 20 s, T₂ = 5 s',K:0.6,T:[20,5],d:0},p3:{n:'2. řád + dopravní zpoždění τ = 3 s',K:0.6,T:[20,5],d:3}};
 const v=S.ui.controls(c,[{id:'pl',label:'Soustava',options:Object.entries(PL).map(([k,o])=>[k,o.n]),value:'p2'},{id:'kp',label:'K<sub>P</sub> [%/°C]',min:0,max:30,step:0.1,value:3,digits:3},{id:'ki',label:'K<sub>I</sub> [%/(°C·s)]',min:0,max:5,step:0.005,value:0.12,digits:3},{id:'kd',label:'K<sub>D</sub> [%·s/°C]',min:0,max:60,step:0.5,value:0,digits:3},{id:'aw',label:'omezení integrace (anti-windup)',type:'check',value:false}],()=>draw());
 const sim=(o,kp,ki,kd,aw,tEnd=240,dt=0.05)=>{const n=Math.round(tEnd/dt),dn=Math.round(o.d/dt),buf=new Array(dn+1).fill(0);let x1=0,x2=0,I=0,yPrev=20;const Y=[],U=[];
  for(let k=0;k<=n;k++){const t=k*dt,y=20+(o.T.length>1?x2:x1),e=40-y,dy=(y-yPrev)/dt;yPrev=y;
   let u=kp*e+I-kd*(k?dy:0);const us=Math.max(0,Math.min(100,u));
   if(!aw||us===u||(u>100&&e<0)||(u<0&&e>0))I+=ki*e*dt;
   buf.push(us);const ud=buf.shift();
   x1+=dt*(o.K*ud-x1)/o.T[0];if(o.T.length>1)x2+=dt*(x1-x2)/o.T[1];
   if(k%10===0){Y.push([t,y]);U.push([t,us])}}
  return {Y,U}};
 const draw=()=>{const o=PL[v.pl],{Y,U}=sim(o,v.kp,v.ki,v.kd,v.aw);const ymax=Math.max(...Y.map(p=>p[1]));
  const spec={h:250,x:{label:'t [s]',min:0,max:240},y:{label:'y [°C], u [%]',min:0,max:105},series:[{data:Y,c:1,label:'teplota y'},{data:U,c:3,thin:true,label:'akční zásah u'}],lines:[{y:40,c:2,label:'w = 40 °C'}],legend:true};
  P?P.update(spec):(P=S.plot($('#pidPlot'),spec));const yEnd=Y[Y.length-1][1];
  $('#pidOut').innerHTML=`Maximum ${nv(ymax,1,{w:4})} °C (překmit ${nv(Math.max(0,(ymax-40)/20*100),1,{w:4})} % skoku), na konci ${nv(yEnd,2,{w:5})} °C, odchylka ${nv(40-yEnd,2,{sign:true,w:6})} °C.`+(v.ki===0?' Bez I složky zůstává trvalá odchylka.':'')};
 /* ZN from the step response of the plant (tangent at the inflection point) */
 on('pidZN','click',()=>{const o=PL[v.pl],dt=0.01;let x1=0,x2=0,best=0,tb=0,yb=0;const dn=Math.round(o.d/dt),buf=new Array(dn+1).fill(0);
  for(let k=0;k<40000;k++){buf.push(1);const ud=buf.shift();const y0=o.T.length>1?x2:x1;x1+=dt*(ud-x1)/o.T[0];if(o.T.length>1)x2+=dt*(x1-x2)/o.T[1];const y=o.T.length>1?x2:x1,s=(y-y0)/dt;if(s>best){best=s;tb=k*dt;yb=y}}
  const Tu=Math.max(0.05,tb-yb/best),Tn=1/best,Kk=(Math.PI/2*Tn/Tu+1)/o.K,Tk=4*Tu,K=0.6*Kk,TI=0.5*Tk,TD=0.125*Tk;
  setCtl({kp:K,ki:K/TI,kd:K*TD});$('#pidOut').innerHTML+=` <br>ZN: T<sub>u</sub> ≈ ${nv(Tu,2)} s, T<sub>n</sub> ≈ ${nv(Tn,2)} s, K<sub>krit</sub> ≈ ${nv(Kk,3)} %/°C, T<sub>krit</sub> ≈ ${nv(Tk,2)} s → K = ${nv(K,3)}, T<sub>I</sub> = ${nv(TI,2)} s, T<sub>D</sub> = ${nv(TD,2)} s. Návrh je jen výchozí bod – dolaď.`});
 on('pidInv','click',()=>{const o=PL[v.pl],KR=0.2/o.K;const T=o.T;let kp,ki,kd;if(T.length===1){kp=KR*T[0];ki=KR;kd=0}else{kp=KR*(T[0]+T[1]);ki=KR;kd=KR*T[0]*T[1]}
  setCtl({kp,ki,kd});$('#pidOut').innerHTML+=` <br>Inverzní regulátor: K<sub>R</sub> K<sub>S</sub> = 0,2 → uzavřená smyčka 1/(5p + 1)`+(o.d?'; dopravní zpoždění návrh nezná, proto odezva kmitá – zmenši K_R.':'.')});
 const setCtl=o=>{for(const [id,val] of Object.entries(o)){const lab=[...c.querySelectorAll('label')].find(l=>l.querySelector('input[type=range]')&&l.textContent.startsWith(id==='kp'?'KP':id==='ki'?'KI':'KD'));if(!lab)continue;const r=lab.querySelector('input');
   const cl=Math.max(+r.min,Math.min(+r.max,val));r.value=cl;r.dispatchEvent(new Event('input'))}draw()};
 draw();D.addEventListener('studovna:theme',draw)}}
}
