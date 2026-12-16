/* BPC-RBM – data for the shared parts of the guide (engine/guide.js) and the subject's widgets */
Studovna.guide={
/* required = what the 4 laboratory exercises expect (no official penzum): [group, [[item, anchor], …]] */
required:[
 ['Cvičení 1: transformace a mapa',[['Převést měření lidaru z polárních souřadnic do kartézských','soustavy-prevody'],['Určit soustavy robota, které jsou statické a které dynamické','skener-retezec'],['Sestavit řetěz homogenních transformací lidar → robot → svět','homogenni-retezeni'],['Poznat a opravit levotočivou soustavu','vektory-ruka'],['Vysvětlit chybné body v mapě','chyby'],['Popsat grid mapu a mračno bodů','mapy']]],
 ['Cvičení 2: programování manipulátoru',[['Ovládat robot v systémech Joint a World','programovani-souradnice'],['Rozdíl kloubové (J) a lineární (L) interpolace','programovani-interpolace'],['FINE vs. CNT a rychlost pohybu','programovani-cnt'],['Registry R, PR a pohybová instrukce FANUC','programovani-fanuc'],['Online a offline programování, simulace','programovani-metody'],['Bezpečnost u robotické buňky','programovani-bezpecnost']]],
 ['Cvičení 3: IMU a komunikace',[['Čtení registrů IMU po I²C (adresa, ukazatel, opakovaný START)','komunikace-i2c-cteni'],['Převod surových dat (dvojkový doplněk) na SI jednotky','komunikace-data'],['Doba přenosu po I²C – teorie a měření','komunikace-i2c-cteni'],['Volba rozsahu, ODR a filtru IMU, aliasing','komunikace-cas'],['Protokol se zprávami a kontrolním součtem','komunikace-uart'],['Orientace os IMU vůči robotu (REP-103)','ros2-rep']]],
 ['Cvičení 4: ROS 2 a fúze',[['Node, topic, service, action, parametr – kdy co','ros2-volba'],['Zpráva sensor_msgs/Imu a kovariance','ros2-imu'],['Launch soubor, colcon, ros2 CLI, ros2 bag','ros2-prace'],['TF2, REP-105 a statická transformace','ros2-tf'],['Časové značky a jitter','komunikace-cas'],['Princip fúze dat (Kalmanův filtr)','lokalizace-kalman']]]
],
/* exam areas (6 questions, one per area); items = what to be able to do, not official questions */
exam:[
 ['1 Souřadnicové systémy a transformace (P1–P3)',[['Převést bod mezi kartézskými, polárními, válcovými a sférickými souřadnicemi','soustavy-prevody'],['Rozhodnout, zda je báze pravotočivá, a jak ji převést','vektory-ruka'],['Sestavit rotační matici a transformační rovnici z obrázku dvou soustav','rotace-rovnice'],['Sestavit řetěz homogenních matic ve správném pořadí a spočítat bod','homogenni-poradi'],['Spočítat inverzi homogenní matice','homogenni-inverze'],['Vysvětlit pózu a porovnat reprezentace rotace (úhly, kvaterniony, osa–úhel)','poza-srovnani'],['Vysvětlit gimbal lock na Eulerových a Cardanových úhlech','poza-gimbal'],['Navrhnout transformace pro 3D skener nebo mapu z lidaru','skener']]],
 ['2 Manipulátory (P4–P5)',[['Popsat anatomii manipulátoru, typy kloubů a značení topologií','manipulator-klouby'],['Rozlišit pravdivost, preciznost a přesnost','parametry-presnost'],['Sestavit přímou kinematiku pomocí DH parametrů','kinematika-dh'],['Vyřešit inverzní kinematiku rovinného ramene a vysvětlit víc řešení','kinematika-inverzni'],['Vysvětlit kinematické a souřadnicové singularity a Jakobián','kinematika-singularity'],['Porovnat online a offline programování, interpolace J, L, C a FINE / CNT','programovani-interpolace'],['Vysvětlit TCP, systémy World / Tool / User a bezpečnost buňky','programovani-tcp']]],
 ['3 Mobilní robotika a kinematika (P6–P7)',[['Popsat smyčku vnímání – myšlení – akce a tři otázky mobilní robotiky','mobilni-smycka'],['Spočítat dead reckoning a vysvětlit růst chyby','odometrie-model'],['Fúzovat dvě měření Kalmanovým filtrem v 1D','odometrie-fuze'],['Porovnat typy map a převést mřížku na graf','mapy'],['Určit DOF a holonomnost podvozku','podvozky-holonomie'],['Spočítat kinematiku diferenciálního a Ackermannova podvozku','podvozky-diferencialni'],['Vysvětlit řízení kvadrokoptéry','podvozky-kvadrokoptera']]],
 ['4 Senzory (P8–P9)',[['Rozlišit proprioceptivní a exteroceptivní senzory, sensing a perception','proprio'],['Navrhnout dělič a určit kvantizační chybu ADC','proprio-adc'],['Přepočítat inkrementy enkodéru na úhel a rychlost přes převodovku','proprio-prepocet'],['Vysvětlit princip gyroskopu a akcelerometru','proprio-imu'],['Porovnat metody měření vzdálenosti (ToF, fáze, FMCW, Doppler, triangulace)','extero-metody'],['Spočítat hloubku ze stereo disparity','extero-triangulace'],['Popsat lidar, kameru (K, R, t) a GNSS s RTK','extero-lidar']]],
 ['5 Komunikace a frameworky (P10–P11)',[['Porovnat I²C, SPI, UART, CAN, USB a Ethernet','komunikace-srovnani'],['Spočítat dobu a efektivitu přenosu','komunikace-efektivita'],['Vysvětlit arbitráž CAN a I²C','komunikace-can'],['Vysvětlit latenci, jitter, časové značky a aliasing','komunikace-cas'],['Vybrat topic, service nebo action pro danou úlohu','ros2-volba'],['Popsat TF2, REP-103 a REP-105','ros2-tf'],['Navrhnout architekturu robota z balíčků ROS 2','ros2-ekosystem']]],
 ['6 Algoritmy (P12)',[['Projít Dijkstrův algoritmus a A* na grafu','planovani-dijkstra'],['Vysvětlit přípustnou heuristiku','planovani-astar'],['Popsat RRT, PRM a rozdíl single- / multi-query','planovani-rrt'],['Popsat kroky Kalmanova filtru, EKF a UKF','lokalizace-kalman'],['Popsat částicový filtr a AMCL','lokalizace-castice'],['Vysvětlit SLAM a loop closure','lokalizace-slam'],['Porovnat lokální plánovače DWA, MPPI, TEB, Pure Pursuit','rizeni'],['Vysvětlit základní pojmy učení posilováním','uceni-rl']]]
],
cardTopics:{zaklady:'Robot a souřadnice',transf:'Transformace',rot:'Reprezentace rotace',manip:'Manipulátory',prog:'Programování',mob:'Mobilní roboti',sens:'Senzory',kom:'Komunikace',ros:'ROS 2',alg:'Algoritmy'},
cards:[
 ['zaklady',0,'Tři schopnosti, na kterých se shodují definice robota?','Vnímání (perception), zpracování / rozhodování (decision-making) a akce (působení na okolí). Navíc fyzická existence a cíl.'],
 ['zaklady',0,'Five D\'s – kdy nasadit robota?','Dirty, dull, definite, demanding, dangerous. Činnost musí být častá a opakovaná, aby se investice vrátila.'],
 ['zaklady',0,'Generace robotů?','1. pevný program, 2. senzory a reakce, 3. mění funkce podle prostředí, 4. neznámé prostředí, 5. umělá inteligence si určuje program, (6. emoce?).'],
 ['zaklady',1,'Co je dimenze souřadnicového systému?','Nejmenší počet čísel potřebných k popisu libovolného bodu v systému.'],
 ['zaklady',1,'Převod kartézské → polární?','r = √(x² + y²), φ = atan2(y, x) – atan2 kvůli správnému kvadrantu.'],
 ['zaklady',1,'Sférické → kartézské (θ od osy z)?','x = r sinθ cosφ, y = r sinθ sinφ, z = r cosθ.'],
 ['zaklady',0,'Kde se v robotice používá válcový systém?','Rotační lidary, SLAM.'],
 ['zaklady',0,'Kde se používá sférický systém?','GCS (šířka, délka, výška) – globální plánování a navigace s GNSS.'],
 ['zaklady',0,'Výhoda a nevýhoda kloubových souřadnic?','Jednoznačně popíšou pózu i tam, kde do bodu vede víc konfigurací; jsou ale vázané na konkrétní model robota.'],
 ['zaklady',1,'Vázaný vs. volný vektor?','Vázaný začíná v počátku (poloha bodu), volný na počátku nezávisí (rychlost, zrychlení, směr).'],
 ['zaklady',1,'Co dává ortonormální báze?','Normalita nedeformuje délky, ortogonalita dává regulární matici; dohromady det = 1 a inverze = transpozice.'],
 ['zaklady',1,'Jak poznám pravotočivou soustavu?','Palec pravé ruky ve směru z, prsty se stáčejí od x k y. Algebraicky (a × b) · c > 0.'],
 ['zaklady',1,'Je (b, c, a) pravotočivá, když (a, b, c) je pravotočivá?','Ano – cyklické posunutí zachová smysl. Prohození dvou vektorů (a, c, b) dá levotočivou.'],
 ['zaklady',1,'Jak převést levotočivou soustavu na pravotočivou?','Prohodit dvě osy, nebo obrátit znaménko jedné osy. Pozor – obrátí se i smysl úhlů.'],
 ['transf',1,'Co znamenají indexy v R₂₁, H₂₁?','„Kam, odkud“: převod z báze 1 do báze 2, p₂ = H₂₁ p₁.'],
 ['transf',1,'Transformační rovnice?','p₂ = R₂₁ p₁ + d₂₁; d₂₁ = vektor z počátku 2 do počátku 1 vyjádřený v bázi 2.'],
 ['transf',1,'Co je ve sloupcích rotační matice R₂₁?','Osy báze 1 zapsané v souřadnicích báze 2.'],
 ['transf',1,'Rz(α)?','[[cos α, −sin α, 0], [sin α, cos α, 0], [0, 0, 1]].'],
 ['transf',1,'Proč je u Ry(α) mínus dole?','Plyne z cyklického pořadí os (z → x); kladná rotace kolem y otáčí z do x.'],
 ['transf',1,'Proč homogenní souřadnice?','Rotace i posun v jedné matici 4 × 4 → transformace a řetězení jsou jen násobení.'],
 ['transf',1,'Jak vypadá homogenní matice?','[[R, d], [0 0 0, 1]]; vektor má na konci 1 (bod), u směru 0.'],
 ['transf',1,'Inverze homogenní matice?','[[Rᵀ, −Rᵀ d], [0, 1]]. Není to transpozice.'],
 ['transf',1,'Jak sestavit H_AB z elementárních pohybů?','Hýbu soustavou A, dokud nesplyne s B; pohyby píšu zleva doprava, každý kolem / podél už pohnutých os.'],
 ['transf',1,'H_rotZ(α) H_transX(l), nebo naopak, pro rameno délky l natočené o α?','Nejdřív rotace, pak posun po nové ose x: H_rotZ(α) H_transX(l).'],
 ['transf',1,'Proč H_ES = H_trans H_rot u skeneru?','Posun je znám v osách příruby E, ne v osách skeneru – nejdřív posun, pak natočení.'],
 ['transf',1,'Jak zapsat bod změřený lidarem v soustavě světa?','p₀ = H₀M H_ME H_ES H_SL p_L, p_L = [0 0 d 1]ᵀ; některé matice jsou statické, jiné závisí na čase.'],
 ['transf',1,'Co s levotočivým skenerem v příkladu z přednášky?','Prohodit osy x a y a úhel přepočítat α = 180° − γ.'],
 ['transf',0,'Jak se transformuje póza?','Jako soustava: H_P = H₀₁ … H_nP; osy pózy = H_P aplikovaná na [0 0 0 1], [1 0 0 1], [0 1 0 1], [0 0 1 1].'],
 ['rot',0,'Kolik nezávislých čísel má rotační matice?','9 prvků, 3 nezávislé (3 podmínky normality + 3 ortogonality).'],
 ['rot',0,'Kolik je kombinací úhlových reprezentací?','27 trojic os, bez opakování sousedních 12: 6 Cardanových (všechny osy) a 6 Eulerových (první = poslední).'],
 ['rot',0,'Intrinsická vs. extrinsická rotace?','Intrinsická kolem pohnutých os (častá), extrinsická kolem pevných os. ZYX intrinsicky = XYZ extrinsicky.'],
 ['rot',0,'Co je gimbal lock?','Prostřední rotace srovná první a třetí osu, dvě rotace dělají totéž a ztratí se stupeň volnosti (ZYX při pitch ±90°, ZYZ při β = 0).'],
 ['rot',0,'Výhody kvaternionů?','Bez gimbal locku, 4 čísla, hladká interpolace, levné skládání, skoro unikátní (q a −q). Nevýhoda: neintuitivní, normalizace.'],
 ['rot',0,'Kde se používá osa–úhel?','Koncové efektory manipulátorů, hlavně když rotace kolem osy nástroje není podstatná (laserové řezání).'],
 ['rot',0,'Co se v robotice používá interně a co pro uživatele?','Interně rotační matice nebo kvaterniony; pro uživatele úhly (vozidla) nebo osa–úhel (manipulátory).'],
 ['manip',0,'Definice průmyslového robota (ISO 8373)?','Poháněné zařízení programovatelné ve dvou a více osách s určitou samostatností, pohybující se v omezeném prostředí kvůli úkolu.'],
 ['manip',0,'Části kinematického řetězce?','Rám (base), rameno (poloha, 3 DOF), zápěstí (orientace, 3 DOF), efektor (úchop nebo nástroj).'],
 ['manip',0,'Typy kloubů R, T, V, L, O?','Rotační: R (osa kolmá na ramena), T (podél ramen), V (vstupní v ose, výstupní kolmo). Posuvné: L (ve směru ramene), O (kolmo).'],
 ['manip',0,'Značení SCARA a kartézského robota?','SCARA VRO:T, kartézský LOO; zápěstí za dvojtečkou.'],
 ['manip',0,'Eulerovo vs. Cardanovo zápěstí?','Eulerovo (TRT) jednodušší, ale gimbal lock; Cardanovo (RRT) složitější, gimbal locku se vyhne.'],
 ['manip',0,'Pravdivost vs. preciznost?','Pravdivost = systematická odchylka od požadované polohy (kalibrace pomůže); preciznost = opakovatelnost, rozptyl (výrobcem udávaná, neovlivníme). Přesnost = obojí.'],
 ['manip',0,'PTP vs. CP?','PTP – definované jen body; CP – definovaná i dráha mezi body (přímka, kružnice), někdy nemá řešení.'],
 ['manip',0,'Výhody a nevýhody kobotu?','Bez klece, levná a rychlá integrace; ale až 100× pomalejší, menší síla a přesnost.'],
 ['manip',0,'DH transformace?','A_i = H_rotZ(θ) H_transZ(d) H_transX(a) H_rotX(α); podmínky: x_i kolmá na z_{i−1} a protíná ji.'],
 ['manip',0,'Přímá vs. inverzní kinematika?','Přímá: klouby → póza, vždy jedno řešení. Inverzní: póza → klouby, nelineární, víc nebo žádné řešení.'],
 ['manip',0,'Inverzní kinematika 2R – kolik řešení?','Obvykle dvě (loket nahoře / dole), na hranici dosahu jedno, mimo dosah žádné.'],
 ['manip',0,'Projevy kinematické singularity?','Víc řešení IK, potřeba nekonečné rychlosti kloubu, ztráta stupně volnosti.'],
 ['manip',0,'Co je souřadnicová singularita?','Nespojitost kloubových souřadnic (kloub se nemůže točit dokola) → robot se nečekaně kroutí nebo hlásí nedosažitelnou pózu.'],
 ['manip',0,'K čemu je Jakobián?','Lokální linearizace kinematiky: Ṗ = J q̇; iterační IK, detekce singularit (det J = 0), kartézské rychlosti.'],
 ['manip',0,'det J pro rameno 2R?','l₁ l₂ sin θ₂ – singulární při natažení nebo složení ramene.'],
 ['prog',1,'Online vs. offline programování?','Online teach pendantem na buňce (rychlé, bez modelu, ale odstávka); offline v simulaci (bez odstávky, ale model a kalibrace).'],
 ['prog',1,'Interpolace J, L, C?','J – klouby synchronně, dráha není přímka; L – nástroj po úsečce; C – po oblouku přes průchozí bod.'],
 ['prog',1,'FINE vs. CNT?','FINE robot v bodě zastaví, CNT bodem projede se zaoblením (číslo 0–100 = míra zaoblení).'],
 ['prog',1,'Co je TCP a jak se kalibruje?','Pracovní bod nástroje vůči přírubě; učení 3 pózami (stejná orientace) nebo 6 pózami, dostatečně odlišnými.'],
 ['prog',1,'Systémy World, Tool, User?','World – báze robota / buňky, Tool – vůči efektoru, User – definovaný uživatelem (přípravek).'],
 ['prog',1,'Registry FANUC?','R číselné, PR poziční, AR argumenty, SR řetězcové; nepřímé adresování R[R[2]].'],
 ['prog',1,'Co znamená J P[1] 50% FINE?','Kloubový pohyb na lokální bod P[1] rychlostí 50 % maxima, v bodě zastaví.'],
 ['prog',1,'Povolovací zařízení na teach pendantu?','Třípolohové: pohyb jen ve střední poloze, puštění i stisk naplno zastaví.'],
 ['prog',1,'Kdo zajišťuje bezpečnost robotické aplikace?','Celá buňka podle analýzy rizik (ISO 10218-1/-2): kryty, závory, skenery, safety funkce, E-stop. Kolaborativní je aplikace, ne robot.'],
 ['prog',0,'Co je C-space?','Množina všech konfigurací robota, dimenze = DOF; C-obstacle = kolizní konfigurace.'],
 ['prog',0,'Eye-in-hand vs. eye-to-hand?','Kamera na robotu vs. pevně v buňce.'],
 ['mob',0,'Tři otázky mobilní robotiky?','Kde jsem (lokalizace), kam jedu (cíl a mapa), jak se tam dostanu (plánování a řízení).'],
 ['mob',0,'Proč se chyba dead reckoningu sčítá?','Poloha se skládá z kroků; chyba úhlu se násobí ujetou vzdáleností a bez externí korekce roste neomezeně.'],
 ['mob',0,'Kalman 1D: predikce 10 m (σ 2), měření 12 m (σ 1)?','K = 4/(4+1) = 0,8; odhad 11,6 m; σ ≈ 0,89 m.'],
 ['mob',1,'Typy map?','Grid (occupancy), 3D voxel / octree, topologická (graf), sémantická (význam).'],
 ['mob',1,'Hodnoty occupancy gridu a costmapy?','Occupancy: −1 neznámo, 0 volno, 100 obsazeno. Costmap: 0 volno, 254 lethal, 255 neznámo.'],
 ['mob',1,'Jak z mřížky udělat graf?','Volné buňky = uzly, hrany k 4- nebo 8-sousedům (1, √2), překážky nafouknout o poloměr robota.'],
 ['mob',0,'Kdy je robot holonomní?','DOF rychlosti = DOF polohy (rovina 3). Diferenciální (2) ne, všesměrový (3) ano.'],
 ['mob',0,'Kinematika diferenciálního podvozku?','v = (v_R + v_L)/2, ω = (v_R − v_L)/b, R = v/ω.'],
 ['mob',0,'Proč se u Ackermanna vnitřní kolo natáčí víc?','Aby osy všech kol mířily do jednoho středu otáčení – kola nekloužou.'],
 ['mob',0,'Jak kvadrokoptéra zatočí kolem svislé osy?','Změnou otáček dvojic CW a CCW motorů (reakční momenty).'],
 ['sens',1,'Sensing vs. perception?','Sensing = získat a změřit veličinu; perception = zpracovat, spojit zdroje, odhad stavu, mapy.'],
 ['sens',1,'Proprioceptivní vs. exteroceptivní?','Měří stav těla robota (enkodér, IMU, proud) vs. okolí (lidar, kamera, GNSS).'],
 ['sens',1,'Kvantizační chyba ADC?','Q = ±(V_max − V_min)/(2·2^B), tedy ± půl LSB.'],
 ['sens',1,'Inkrementální vs. absolutní enkodér?','Inkrementální počítá pulzy od reference (kvadratura → směr, 4× rozlišení); absolutní má unikátní kód každé polohy (Grayův kód).'],
 ['sens',1,'Proč Grayův kód?','Mezi sousedními polohami se mění jediný bit – žádné falešné mezistavy.'],
 ['sens',1,'Princip MEMS gyroskopu?','Kmitající hmotička; při rotaci Coriolisova síla kolmo na kmity, výchylka ∼ úhlová rychlost.'],
 ['sens',1,'Co měří akcelerometr v klidu?','Tíhové zrychlení, +9,81 m/s² směrem nahoru.'],
 ['sens',0,'ToF tam a zpět?','d = Δt · c / 2.'],
 ['sens',0,'Hloubka ze stereo?','z = f · b / d (ohnisko, základna, disparita).'],
 ['sens',0,'Problém korespondence?','Najít, které pixely v obou kamerách jsou tentýž bod; selhává na plochách bez textury.'],
 ['sens',0,'Global vs. rolling shutter?','Všechny pixely naráz (typicky CCD) vs. po řádcích (typicky CMOS, deformace při pohybu).'],
 ['sens',0,'Proč GNSS potřebuje 4 družice?','3 souřadnice + neznámá chyba hodin přijímače.'],
 ['sens',0,'Co je RTK?','Měření fáze nosné s korekcemi z base stanice → centimetrová přesnost roveru.'],
 ['sens',0,'Radar vs. lidar?','Radar (mmWave, FMCW, Doppler) odolá prachu a mlze; lidar (laser ToF) přesné 3D mračno, ale vadí mu mlha a lesklé plochy.'],
 ['kom',1,'Open-drain a pull-up u I²C?','Zařízení linku jen stahují k 0, jedničku dělá rezistor; kdo stáhne, vyhrává (wired-AND) – umožní arbitráž bez zkratu.'],
 ['kom',1,'Kdo posílá ACK při čtení z I²C?','Controller; poslední bajt potvrdí NACK.'],
 ['kom',1,'Proč opakovaný START při čtení registru?','Nejdřív zápis ukazatele registru, pak čtení – směr R/W se v transakci nedá otočit a STOP by uvolnil sběrnici.'],
 ['kom',1,'Doba čtení 14 B po I²C při 400 kHz?','(2 + 1 + 14) · 9 = 153 taktů · 2,5 µs ≈ 0,39 ms.'],
 ['kom',1,'0xFF38 jako int16?','65336 − 65536 = −200.'],
 ['kom',1,'Efektivita UART 8N1?','8 / 10 = 80 %; 115 200 Bd → 11 520 B/s.'],
 ['kom',0,'SPI vs. I²C?','SPI: 4 vodiče + CS, push-pull, plný duplex, desítky MHz, bez potvrzení. I²C: 2 vodiče, adresy, open-drain, ACK, pomalejší.'],
 ['kom',0,'Arbitráž CAN?','Dominantní 0 přebije recesivní 1; nižší ID = vyšší priorita; prohrávající přestane vysílat, vítězná zpráva se nepoškodí.'],
 ['kom',0,'Proč 120 Ω na koncích CAN?','Zabrání odrazům a vytvoří recesivní stav.'],
 ['kom',0,'Proč délka omezuje rychlost CAN?','Při arbitráži musí všechny uzly vidět stejný bit; 1 Mb/s ~40 m, 125 kb/s ~500 m.'],
 ['kom',0,'TCP vs. UDP pro data ze senzorů?','UDP – nízká latence, ztracený vzorek nevadí; TCP pro soubory a příkazy.'],
 ['kom',1,'Kdo má dávat časovou značku?','Ten, kdo měří (MCU, senzor), ne ten, kdo přijímá.'],
 ['kom',1,'Proč filtr před vzorkováním?','Aliasing (frekvence nad fs/2 se přeloží dolů) po vzorkování odstranit nejde.'],
 ['kom',0,'Co je reálný čas?','Dodržet termín, ne být rychlý; tvrdý (zmeškání = selhání) a měkký RT.'],
 ['ros',1,'Topic, service, nebo action?','Proud dat → topic; krátký dotaz s odpovědí → service; dlouhá úloha s průběhem a zrušením → action.'],
 ['ros',1,'Jak se v ROS 2 najdou nody?','DDS discovery multicastem podle názvu a typu, bez centrálního serveru; ROS_DOMAIN_ID odděluje skupiny.'],
 ['ros',1,'REP-103?','Robot X dopředu, Y doleva, Z nahoru, pravotočivá; SI jednotky; kamera optical: z dopředu, x doprava, y dolů.'],
 ['ros',1,'REP-105?','map → odom → base_link: map bez driftu, ale se skoky (lokalizace); odom spojitý, ale driftuje (odometrie).'],
 ['ros',1,'Co je ros2 bag?','Záznam a přehrání topiců (MCAP) – ladění na stejných datech.'],
 ['ros',1,'Co dělá colcon build a source install/setup.bash?','Přeloží balíčky ze src do build/install a přidá workspace jako overlay nad instalaci ROS.'],
 ['ros',0,'Tři cesty z MCU do ROS 2?','Vlastní protokol + bridge node, micro-ROS, ros2_control.'],
 ['ros',0,'K čemu Nav2, MoveIt 2, slam_toolbox, robot_localization?','Navigace mobilního robota; plánování manipulátorů; SLAM z 2D lidaru; EKF/UKF fúze odometrie, IMU, GNSS.'],
 ['ros',0,'Proč pozor na licenci YOLO?','Ultralytics je AGPL-3.0 – kód je nutné zveřejnit i při nabídce po síti, nebo koupit licenci.'],
 ['alg',0,'Kdy Dijkstra najde nejkratší cestu?','Když jsou všechny váhy hran nezáporné.'],
 ['alg',0,'f, g, h v A*?','f = g + h: g skutečná cena od startu, h odhad do cíle.'],
 ['alg',0,'Přípustná heuristika?','Nikdy nepřecení skutečnou cenu do cíle; pak A* najde optimum. h = 0 → Dijkstra.'],
 ['alg',0,'Kroky RRT?','Náhodný bod → nejbližší uzel stromu → krok k bodu bez kolize → opakuj do blízkosti cíle.'],
 ['alg',0,'Vlastnosti RRT?','Rychlý ve vysokých dimenzích, pravděpodobnostně úplný, neoptimální (RRT* asymptoticky optimální).'],
 ['alg',0,'PRM vs. RRT?','PRM vytvoří znovupoužitelný graf (multi-query), RRT hledá jednu cestu (single-query).'],
 ['alg',1,'Dvě fáze Kalmanova filtru?','Predikce (model, nejistota roste) a korekce měřením (Kalmanovo zesílení, nejistota klesá).'],
 ['alg',1,'EKF vs. UKF?','EKF linearizuje Jakobiány; UKF protáhne nelinearitou sigma body.'],
 ['alg',0,'Kroky částicového filtru?','Inicializace, predikce, váhy podle měření, resampling, opakování.'],
 ['alg',0,'Proč částicový filtr zvládne robota v chodbě s více dveřmi?','Reprezentuje vícevrcholové rozdělení; Kalman má jen jednu gaussovku.'],
 ['alg',0,'Co je loop closure?','Omezení mezi novou pózou a dříve navštíveným místem v pose grafu – rozpustí drift.'],
 ['alg',0,'Princip DWA?','Dosažitelné (v, ω) v okně, ohodnocení váženými kritérii, vykonat nejlepší.'],
 ['alg',0,'Princip MPPI?','Mnoho predikcí budoucích stavů s mírně jinými povely, posun posloupnosti k nejlevnější, vykonat jen první povel.'],
 ['alg',0,'Pure Pursuit?','Najít bod trasy ve vzdálenosti L a jet po oblouku κ = 2y / L².'],
 ['alg',0,'Q, V a výhoda v RL?','Q – očekávaná návratnost ze stavu a akce, V – ze stavu, A = Q − V.'],
 ['alg',0,'On-policy vs. off-policy?','On-policy (PPO) učí jen z dat aktuální politiky – stabilní, méně efektivní; off-policy (Q-learning, SAC) i ze starších dat v replay bufferu, nasbíraných dřívějšími verzemi politiky. Že SAC politiku má a používá, na tom nic nemění.']
]};

/* ---------- interactive widgets ---------- */
{
const S=Studovna,D=document,$=s=>D.querySelector(s),$$=s=>[...D.querySelectorAll(s)],M=S.m3,r2d=180/Math.PI,d2r=Math.PI/180;
/* fixed number of decimals everywhere (results must not jump while a slider moves) */
const nf=(v,d=2,o)=>S.num(+v,d,o),nv=(v,d=2,o)=>S.nv(+v,d,o);
const on=(id,ev,f)=>{const e=D.getElementById(id);if(e)e.addEventListener(ev,f);return e};
const pad=(s,n)=>{s=String(s);return s.length>=n?s:' '.repeat(n-s.length)+s};
/* matrix as monospace text (row-major array, n×n) */
const mtx=(T,n=4,d=3)=>{const R=[];for(let i=0;i<n;i++){const row=[];for(let j=0;j<n;j++)row.push(pad(nf(T[i*n+j],d),8));R.push('│'+row.join(' ')+' │')}return R.join('\n')};
const vecv=(v,d=3)=>'<b class="nv">'+vec(v,d)+'</b>',vec=(v,d=3)=>'['+v.map(x=>nf(x,d)).join('; ')+']';
const rot3=T=>[T[0],T[1],T[2],T[4],T[5],T[6],T[8],T[9],T[10]];
const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
/* deterministic pseudo-random numbers (same picture after every redraw) */
const rng=seed=>()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296};
const gauss=r=>{let u=0,v=0;while(!u)u=r();while(!v)v=r();return Math.sqrt(-2*Math.log(u))*Math.cos(2*Math.PI*v)};
/* button group: sets .on and calls cb(value) */
const group=(sel,cb)=>{const host=$(sel);if(!host)return;host.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||!host.contains(b))return;
 host.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b));cb(b.dataset.v||b.dataset.m)})};

/* ===== header: map of the six exam areas ===== */
{const sv=$('#amap'),info=$('#amapInfo');if(sv&&info){
 const A=[['Souřadnicové systémy a transformace','Bod a póza v různých soustavách, pravotočivost, rotační a homogenní matice, řetězení a inverze, reprezentace rotace. Základ všeho ostatního – cvičení 1.',[['soustavy','Souřadnice'],['rotace','Rotace a translace'],['homogenni','Homogenní transformace'],['poza','Póza a rotace'],['chyby','Typické chyby']]],
  ['Manipulátory','Anatomie, klouby a topologie, parametry (přesnost), přímá a inverzní kinematika, DH, singularity, Jakobián, programování – cvičení 2.',[['manipulator','Anatomie'],['kinematika','Kinematika'],['programovani','Programování']]],
  ['Mobilní robotika a kinematika','Smyčka vnímání – myšlení – akce, dead reckoning, mapy, podvozky a jejich kinematika, holonomnost, drony.',[['mobilni','Tři otázky'],['odometrie','Odometrie'],['mapy','Mapy'],['podvozky','Podvozky']]],
  ['Senzory','Proprioceptivní (ADC, enkodér, IMU) a exteroceptivní (vzdálenost, kamera, lidar, GNSS) – cvičení 1 a 3.',[['proprio','Vnitřní senzory'],['extero','Vnější senzory']]],
  ['Komunikace a frameworky','I²C, SPI, UART, CAN, USB, Ethernet, čas a jitter, výpočetní jednotky; ROS 2, TF2, ekosystém – cvičení 3 a 4.',[['komunikace','Komunikace'],['ros2','ROS 2']]],
  ['Algoritmy','Kalmanův a částicový filtr, SLAM, Dijkstra, A*, RRT, lokální plánovače, učení posilováním.',[['lokalizace','Odhad stavu'],['planovani','Plánování'],['rizeni','Lokální řízení'],['uceni','Učení']]]];
 const sel=i=>{$$('#amap g').forEach(g=>g.classList.toggle('sel',+g.dataset.i===i));const a=A[i];
  info.innerHTML=`<h4>${i+1}. ${a[0]}</h4><p>${a[1]}</p><p>${a[2].map(([h,t])=>`<a href="#${h}">${t}</a>`).join(' · ')}</p>`};
 sv.addEventListener('click',e=>{const g=e.target.closest('g[data-i]');if(g)sel(+g.dataset.i)});
 sv.addEventListener('keydown',e=>{const g=e.target.closest('g[data-i]');if(g&&(e.key==='Enter'||e.key===' ')){e.preventDefault();sel(+g.dataset.i)}});
 sel(0)}}

/* ===== one point, four notations ===== */
{const host=$('#coordW'),out=$('#coordOut');if(host){
 S.view3d(host,{grid:2,axes:.6,view:{az:-35,el:24,zoom:.9},target:[0,0,.3],
  controls:[{id:'x',label:'x',min:-2,max:2,step:.05,value:1.2},{id:'y',label:'y',min:-2,max:2,step:.05,value:.8},{id:'z',label:'z',min:-1,max:2,step:.05,value:1}],
  draw(g,p){const P=[p.x,p.y,p.z],Q=[p.x,p.y,0],O=[0,0,0];
   g.line(O,Q,{c:'acc2',w:2,dash:[5,4]});g.line(Q,P,{c:'mut',w:1.5,dash:[3,3]});g.line(O,P,{c:'acc',w:2.5});
   const ph=Math.atan2(p.y,p.x),rr=Math.hypot(p.x,p.y),arc=[];for(let i=0;i<=20;i++){const a=ph*i/20;arc.push([.35*Math.cos(a),.35*Math.sin(a),0])}
   for(let i=0;i<20;i++)g.line(arc[i],arc[i+1],{c:'acc2',w:2});g.text(arc[10],'φ',{c:'acc2',dx:4,dy:-4});
   g.point(P,{c:'acc',size:6});g.point(Q,{c:'acc2',size:4});g.text(P,'P',{c:'acc',bold:true,dx:8,dy:-6});
   const r=Math.hypot(p.x,p.y,p.z),th=r?Math.acos(p.z/r):0,deg=a=>nv(a*r2d,1,{w:6})+'°',ok=rr>1e-9;
   if(out)out.innerHTML=`<b>kartézské</b> (x; y; z) = (${nv(p.x,2,{sign:true})}; ${nv(p.y,2,{sign:true})}; ${nv(p.z,2,{sign:true})})<br><b>polární</b> průmětu do xy: r = ${nv(rr,3)}, φ = ${ok?deg(ph):'nedefinováno'}<br><b>válcové</b> (r; φ; z) = (${nv(rr,3)}; ${ok?deg(ph):'?'}; ${nv(p.z,2,{sign:true})})<br><b>sférické</b> (r; θ; φ) = (${nv(r,3)}; ${deg(th)}; ${ok?deg(ph):'?'}) – θ od osy z, elevace = ${deg(Math.PI/2-th)}`}})}}

/* ===== right- or left-handed? ===== */
{const host=$('#handW'),out=$('#handOut');if(host){
 const V={a:[1,0,0],b:[0,1,0],c:[0,0,1]},COL={a:'x',b:'y',c:'z'};
 const P=['abc','bca','cab','acb','bac','cba'];
 S.view3d(host,{grid:1,axes:0,view:{az:-50,el:22,zoom:1.1},target:[.3,.3,.3],
  controls:[{id:'o',label:'Pořadí os (1., 2., 3.)',options:P.map(s=>[s,`(${s.split('').join(', ')})`]),value:'abc'},{id:'f',label:'Obrátit znaménko vektoru c',type:'check',value:false}],
  draw(g,p){const v=k=>k==='c'&&p.f?[0,0,-1]:V[k],o=p.o.split(''),O=[0,0,0];
   for(const k of 'abc'){const e=v(k);g.arrow(O,e,{c:COL[k],w:3});g.text(e,k+(k==='c'&&p.f?' (−)':''),{c:COL[k],bold:true,dx:6,dy:-6})}
   o.forEach((k,i)=>g.text(v(k).map(x=>x*.6),String(i+1)+'.',{c:'mut',size:12,dx:-14,dy:10}));
   const a=v(o[0]),b=v(o[1]),c=v(o[2]),arc=[];for(let i=0;i<=16;i++){const t=Math.PI/2*i/16;arc.push(a.map((x,j)=>.55*(x*Math.cos(t)+b[j]*Math.sin(t))))}
   for(let i=0;i<15;i++)g.line(arc[i],arc[i+1],{c:'acc',w:2.5});g.arrow(arc[14],arc[16],{c:'acc',w:2.5});
   const s=dot(cross(a,b),c);
   if(out)out.innerHTML=`Prsty od 1. osy (<b>${o[0]}</b>) ke 2. (<b>${o[1]}</b>) – zvýrazněný oblouk. Palec ukazuje (${o[0]} × ${o[1]}) = ${vecv(cross(a,b),0)}. Třetí osa <b>${o[2]}</b> = ${vecv(c,0)}.<br>(${o[0]} × ${o[1]}) · ${o[2]} = <b>${nv(s,0)}</b> → báze je <b>${s>0?'pravotočivá':'levotočivá'}</b>${p.f?' (otočené znaménko jedné osy mění smysl)':''}.`}})}}

/* ===== rotation + translation in 2D ===== */
{const host=$('#rotW'),out=$('#rotOut');if(host){
 S.sim(host,{world:[-1,5,-1,4],h:360,
  controls:[{id:'a',label:'Natočení báze 1 vůči 2: α',min:-180,max:180,step:5,value:30,unit:'°'},{id:'dx',label:'\\(d_{21,x}\\)',min:-1,max:4,step:.1,value:2},{id:'dy',label:'\\(d_{21,y}\\)',min:-1,max:3,step:.1,value:1},
   {id:'px',label:'\\(p_{1,x}\\)',min:-2,max:2,step:.1,value:1.2},{id:'py',label:'\\(p_{1,y}\\)',min:-2,max:2,step:.1,value:.6}],
  draw(g,s,p){const a=p.a*d2r,c=Math.cos(a),sn=Math.sin(a),X=p.dx+c*p.px-sn*p.py,Y=p.dy+sn*p.px+c*p.py;
   g.grid(1);g.frame(0,0,0,.8,{label:'2'});g.frame(p.dx,p.dy,a,.8,{label:'1'});
   g.arrow(0,0,p.dx,p.dy,{c:'mut',w:1.5,dash:[5,4]});g.text(p.dx/2,p.dy/2,'d₂₁',{c:'mut',dx:-8,dy:-10,align:'right'});
   g.arrow(p.dx,p.dy,X,Y,{c:'acc2',w:2});g.arrow(0,0,X,Y,{c:'acc',w:2});g.dot(X,Y,{c:'acc',size:5});g.text(X,Y,'P',{c:'acc',bold:true,dx:8,dy:-8});
   if(out)out.innerHTML=`<div class="mx">p₂ = R₂₁ · p₁ + d₂₁\n\n│${pad(nf(c,3),7)} ${pad(nf(-sn,3),7)} │   │${pad(nf(p.px,2),6)} │   │${pad(nf(p.dx,2),6)} │   │${pad(nf(X,3),7)} │\n│${pad(nf(sn,3),7)} ${pad(nf(c,3),7)} │ · │${pad(nf(p.py,2),6)} │ + │${pad(nf(p.dy,2),6)} │ = │${pad(nf(Y,3),7)} │</div>První sloupec R₂₁ = (${nf(c,3)}; ${nf(sn,3)}) je osa x₁ zapsaná v bázi 2 (červená šipka soustavy 1). Fialová šipka = p₁ (v bázi 1), barevná = p₂ (v bázi 2), šedá čárkovaná = d₂₁.`}})}}

/* ===== homogeneous chain builder ===== */
{const host=$('#homW'),out=$('#homOut');if(host){
 const LEN={90:1,45:.5,'-45':-.5,'-90':-1,40:.3};let chain=[{m:'rz',v:45},{m:'tx',v:.5}],P=[.3,.2,0];
 const mat=e=>e.m[0]==='r'?M['rot'+e.m[1].toUpperCase()](e.v*d2r):M.trans(e.m==='tx'?e.v:0,e.m==='ty'?e.v:0,e.m==='tz'?e.v:0);
 const lab=e=>e.m[0]==='r'?`R${e.m[1]}(${nf(e.v,0)}°)`:`T${e.m[1]}(${nf(e.v,2)})`;
 const V=S.view3d(host,{grid:1.5,axes:0,view:{az:-40,el:28,zoom:1.25},target:[.3,.3,0],
  draw(g){let T=M.I();const Ts=[T];for(const e of chain){T=M.mul(T,mat(e));Ts.push(T)}
   let m=1;for(const t of Ts)m=Math.max(m,...M.pos(t).map(Math.abs));const pe=M.apply(T,P);m=Math.max(m,...pe.map(Math.abs));const k=m>1.6?1.6/m:1;
   const sc=t=>{const u=t.slice();u[3]*=k;u[7]*=k;u[11]*=k;return u};
   g.frame(M.I(),.6,'0');for(let i=1;i<Ts.length;i++){g.line(M.pos(Ts[i-1]).map(x=>x*k),M.pos(Ts[i]).map(x=>x*k),{c:'mut',w:1.2,dash:[4,4]});if(i<Ts.length-1)g.frame(sc(Ts[i]),.25,'',{w:1.2})}
   if(chain.length)g.frame(sc(T),.5,'n');g.line(M.pos(T).map(x=>x*k),pe.map(x=>x*k),{c:'acc2',w:1.5,dash:[3,3]});g.point(pe.map(x=>x*k),{c:'acc',size:6});g.text(pe.map(x=>x*k),'P',{c:'acc',bold:true,dx:8,dy:-6});
   if(out)out.innerHTML=`<b>H₀ₙ</b> = ${chain.length?chain.map(lab).join(' · '):'I'}${k<1?` <span class="pill">pohled zmenšen ${nf(k,2)}×</span>`:''}<div class="mx">${mtx(T)}</div>Bod v poslední soustavě pₙ = ${vec(P,2)} → p₀ = H₀ₙ pₙ = <b>${vec(pe,3)}</b>`}});
 const val=()=>+($('#homVal')||{value:45}).value;
 on('homAdd','click',e=>{const b=e.target.closest('button');if(!b)return;const m=b.dataset.m,v=val();chain.push({m,v:m[0]==='r'?v:LEN[v]});V.paint()});
 on('homOps','click',e=>{const b=e.target.closest('button');if(!b)return;const m=b.dataset.m;
  if(m==='rev')chain.reverse();else if(m==='undo')chain.pop();else if(m==='clr'){chain=[];P=[.3,.2,0]}
  else if(m==='ex'){chain=[{m:'rz',v:40},{m:'tx',v:30},{m:'rz',v:-45},{m:'tx',v:20},{m:'rz',v:45},{m:'tx',v:10}];P=[2,3,0]}V.paint()})}}

/* ===== yaw-pitch-roll, gimbal lock, quaternion, axis-angle ===== */
{const host=$('#gimW'),out=$('#gimOut');if(host){
 const quat=R=>{const [a,b,c,d,e,f,g,h,i]=R,tr=a+e+i;let w,x,y,z;
  if(tr>0){const s=Math.sqrt(tr+1)*2;w=s/4;x=(h-f)/s;y=(c-g)/s;z=(d-b)/s}
  else if(a>e&&a>i){const s=Math.sqrt(1+a-e-i)*2;w=(h-f)/s;x=s/4;y=(b+d)/s;z=(c+g)/s}
  else if(e>i){const s=Math.sqrt(1+e-a-i)*2;w=(c-g)/s;x=(b+d)/s;y=s/4;z=(f+h)/s}
  else{const s=Math.sqrt(1+i-a-e)*2;w=(d-b)/s;x=(c+g)/s;y=(f+h)/s;z=s/4}if(w<0){w=-w;x=-x;y=-y;z=-z}return [w,x,y,z]};
 S.view3d(host,{grid:1.2,axes:0,view:{az:-45,el:20,zoom:.95},target:[0,0,.2],
  controls:[{id:'y',label:'yaw ψ (kolem z)',min:-180,max:180,step:1,value:30,unit:'°'},{id:'p',label:'pitch θ (kolem y)',min:-90,max:90,step:1,value:20,unit:'°'},{id:'r',label:'roll φ (kolem x)',min:-180,max:180,step:1,value:0,unit:'°'}],
  draw(g,p){const Rz=M.rotZ(p.y*d2r),Ry=M.rotY(p.p*d2r),Rx=M.rotX(p.r*d2r),T=M.mul(Rz,Ry,Rx),lock=Math.abs(Math.cos(p.p*d2r))<.02;
   /* plane from boxes that only touch (fuselage, two wing halves, fin) – the 3D view sorts them as whole bodies */
   g.box(T,1.1,.18,.12,{fill:'pan',c:'ink'});for(const sy of [-1,1])g.box(M.mul(T,M.trans(-.05,sy*.32,.02)),.3,.46,.04,{fill:'pan2',c:'ink'});g.box(M.mul(T,M.trans(-.45,0,.185)),.15,.04,.25,{fill:'pan2',c:'ink'});
   g.frame(T,.75,null,{bias:-100});
   const ax=(R,k,c,l)=>{const e=[R[k],R[4+k],R[8+k]];g.line(e.map(v=>-1.15*v),e.map(v=>1.15*v),{c,w:2,dash:[6,4],bias:-90});if(l)g.text(e.map(v=>1.22*v),l,{c,size:12,bias:-110})};
   /* world axes on top as well, so they never cut through the plane differently from one orientation to the next */
   for(const [k,c] of [[0,'x'],[1,'y'],[2,'z']]){const e=[0,0,0];e[k]=.9;g.arrow([0,0,0],e,{c,w:2,bias:-80});g.text(e,c,{c,bold:true,dx:4,dy:-4,bias:-110})}
   ax(M.I(),2,'c4',lock?'osa yaw = osa roll':'osa yaw');ax(Rz,1,'c5','osa pitch');ax(M.mul(Rz,Ry),0,lock?'acc':'c6',lock?null:'osa roll');
   const R=rot3(T),q=quat(R),ang=2*Math.acos(Math.min(1,q[0])),sn=Math.sin(ang/2),axis=sn>1e-6?[q[1]/sn,q[2]/sn,q[3]/sn]:[1,0,0];
   if(out)out.innerHTML=`${lock?`<div class="box warning" data-t="Gimbal lock">Pitch = ${nf(p.p,0)}°: osa roll splynula s osou yaw. Yaw a roll teď točí kolem stejné osy – matice závisí jen na ψ ${p.p>0?'−':'+'} φ = ${nf(p.p>0?p.y-p.r:p.y+p.r,0)}°. Jeden stupeň volnosti se ztratil.</div>`:''}<b>R = Rz(ψ) Ry(θ) Rx(φ)</b> (ZYX intrinsicky = XYZ extrinsicky)<div class="mx">${mtx(R,3)}</div><b>kvaternion</b> (w; x; y; z) = ${vec(q,3)} &nbsp; <b>osa–úhel</b>: ${vec(axis,3)}, ${nf(ang*r2d,1)}°`}})}}

/* ===== 3D scanner on a robot arm ===== */
{const host=$('#scanW');if(host){
 const BOX={c:[.2,.35,.18],h:[.35,.25,.18]};
 const hit=(o,d)=>{let tmin=1e9;if(d[2]<-1e-9){const t=-o[2]/d[2];if(t>0)tmin=t}
  let t0=-1e9,t1=1e9;for(let k=0;k<3;k++){const lo=BOX.c[k]-BOX.h[k],hi=BOX.c[k]+BOX.h[k];if(Math.abs(d[k])<1e-12){if(o[k]<lo||o[k]>hi){t0=1e9;break}}else{let a=(lo-o[k])/d[k],b=(hi-o[k])/d[k];if(a>b)[a,b]=[b,a];t0=Math.max(t0,a);t1=Math.min(t1,b)}}
  if(t0<=t1&&t0>0)tmin=Math.min(tmin,t0);return tmin};
 const chain=(xe,gam)=>{const H0M=M.trans(-.2,-1,0),HME=M.trans(xe+.2,1,1.3),HES=M.mul(M.trans(0,0,-.12),M.rotX(Math.PI)),HSL=M.rotX((gam-90)*d2r);
  return {H0E:M.mul(H0M,HME),H0S:M.mul(H0M,HME,HES),H0L:M.mul(H0M,HME,HES,HSL)}};
 S.view3d(host,{grid:1.2,axes:0,view:{az:-55,el:28,zoom:.85},target:[0,0,.5],dt:.004,tmax:6,resetOnChange:['bad'],
  controls:[{id:'bad',label:'chybně: znaménko úhlu paprsku obráceně (bez α = 180° − γ)',type:'check',value:false},{id:'beam',label:'ukázat paprsek',type:'check',value:true}],
  init:()=>({pts:[],xe:-1,gam:90}),
  step(s,dt,p,t){s.xe=-1+t/3;s.gam=90+35*Math.sin(2*Math.PI*6*t);if(s.xe>1)return;const C=chain(s.xe,s.gam),o=M.pos(C.H0L),d=[C.H0L[2],C.H0L[6],C.H0L[10]],dist=hit(o,d);
   if(dist<5){const Cm=p.bad?chain(s.xe,180-s.gam):C;s.pts.push(M.apply(Cm.H0L,[0,0,dist]));if(s.pts.length>2400)s.pts.shift()}},
  draw(g,p,s){g.box(M.trans(...BOX.c),BOX.h[0]*2,BOX.h[1]*2,BOX.h[2]*2,{fill:'pan2',c:'mut',alpha:.55});
   const C=chain(s.xe,s.gam);g.frame(M.I(),.35,'0');g.frame(C.H0E,.25,'E');g.frame(C.H0S,.2,'S');
   const E=M.pos(C.H0E);g.line([E[0],E[1],E[2]],[E[0],E[1],1.8],{c:'acc2',w:6});
   if(p.beam){const o=M.pos(C.H0L),d=[C.H0L[2],C.H0L[6],C.H0L[10]],dist=Math.min(3,hit(o,d));g.line(o,o.map((v,k)=>v+d[k]*dist),{c:'acc',w:1.5})}
   for(const q of s.pts)g.point(q,{c:'c1',size:1.8})}})}}

/* ===== manipulator topologies ===== */
{const host=$('#topoW');if(host){
 let trail=[],last='';
 const TA=S.view3d(host,{grid:1.2,axes:.3,view:{az:-40,el:22,zoom:1.2},target:[0,0,.6],
  controls:[{id:'t',label:'Topologie',options:[['klub','kloubová TRR'],['scara','SCARA VRO'],['valc','válcová TLO'],['polar','polární TRL'],['kart','kartézská LOO']],value:'klub'},
   {id:'q1',label:'kloub 1',min:-100,max:100,step:1,value:20,unit:'%'},{id:'q2',label:'kloub 2',min:-100,max:100,step:1,value:30,unit:'%'},{id:'q3',label:'kloub 3',min:-100,max:100,step:1,value:-20,unit:'%'},{id:'clr',label:'stopa koncového bodu',type:'check',value:true}],
  draw(g,p){if(p.t!==last||!p.clr){trail=[];last=p.t}const q1=p.q1/100,q2=p.q2/100,q3=p.q3/100,L=[],J=[];
   if(p.t==='kart'){const x=q1*.8,y=q2*.8,z=.45+q3*.35;for(const sx of [-1,1])for(const sy of [-1,1])g.line([sx*.9,sy*.9,0],[sx*.9,sy*.9,1.1],{c:'mut',w:2});
    g.line([-.9,y,1.1],[.9,y,1.1],{c:'acc2',w:5});L.push([x,y,1.1],[x,y,z]);J.push([x,y,1.1])}
   else if(p.t==='valc'){const th=q1*Math.PI,z=.25+.6*(q2+1)/2,r=.3+.5*(q3+1)/2;g.cyl(M.I(),.08,1.1,{fill:'pan'});const c=Math.cos(th),s=Math.sin(th);L.push([0,0,z],[r*c,r*s,z]);J.push([0,0,z])}
   else if(p.t==='polar'){const th=q1*Math.PI,el=q2*Math.PI/3,r=.45+.45*(q3+1)/2,b=[0,0,.5];g.cyl(M.I(),.1,.5,{fill:'pan'});L.push(b,[b[0]+r*Math.cos(el)*Math.cos(th),r*Math.cos(el)*Math.sin(th),.5+r*Math.sin(el)]);J.push(b)}
   else if(p.t==='scara'){const a1=q1*2.6,a2=q2*2.6,h=.75,z=h-.5*(q3+1)/2,P1=[.55*Math.cos(a1),.55*Math.sin(a1),h],P2=[P1[0]+.45*Math.cos(a1+a2),P1[1]+.45*Math.sin(a1+a2),h];
    g.cyl(M.I(),.1,h,{fill:'pan'});L.push([0,0,h],P1,P2,[P2[0],P2[1],z]);J.push([0,0,h],P1,P2)}
   else{const a1=q1*Math.PI,a2=q2*Math.PI/2,a3=q3*2.6,b=[0,0,.5],u=[Math.cos(a1),Math.sin(a1)],e=[b[0]+.6*Math.cos(a2)*u[0],.6*Math.cos(a2)*u[1],.5+.6*Math.sin(a2)],w=[e[0]+.5*Math.cos(a2+a3)*u[0],e[1]+.5*Math.cos(a2+a3)*u[1],e[2]+.5*Math.sin(a2+a3)];
    g.cyl(M.I(),.1,.5,{fill:'pan'});L.push(b,e,w);J.push(b,e)}
   for(let i=0;i<L.length-1;i++)g.line(L[i],L[i+1],{c:'acc2',w:7});J.forEach(j=>g.point(j,{c:'ink',size:6}));
   const E=L[L.length-1];g.point(E,{c:'acc',size:6});const k=E.map(v=>v.toFixed(3)).join();if(!trail.length||trail[trail.length-1].k!==k){trail.push({k,E});if(trail.length>600)trail.shift()}
   if(p.clr)for(const t of trail)g.point(t.E,{c:'c1',size:1.6})}});
 const bt=D.createElement('div');bt.className='btns';bt.innerHTML='<button type="button">Smazat stopu</button>';host.append(bt);bt.firstChild.onclick=()=>{trail=[];TA.paint()}}}

/* ===== trueness, precision, accuracy ===== */
{const host=$('#accW');if(host){
 const r=rng(7),N=[];for(let i=0;i<24;i++)N.push([gauss(r),gauss(r)]);
 S.sim(host,{world:[-2.7,1.3,-1.25,1.25],h:300,
  controls:[{id:'b',label:'systematická chyba (pravdivost)',min:0,max:.7,step:.01,value:.45,unit:'mm'},{id:'s',label:'rozptyl (opakovatelnost)',min:.02,max:.35,step:.01,value:.06,unit:'mm'}],
  draw(g,st,p){for(const rr of [1,.66,.33])g.circle(0,0,rr,{c:'line',w:1.5});g.line(-1.1,0,1.1,0,{c:'line',w:1});g.line(0,-1.1,0,1.1,{c:'line',w:1});g.dot(0,0,{c:'ink',size:4});
   const mx=p.b*.7071,my=p.b*.7071;for(const [a,b] of N)g.dot(mx+a*p.s,my+b*p.s,{c:'acc',size:4});g.circle(mx,my,.03,{c:'acc2',w:2});
   const T=p.b<.15,P=p.s<.12;g.text(-2.6,1.12,`pravdivost: ${T?'vysoká':'nízká'}`,{c:T?'c3':'c2',size:13});g.text(-2.6,.98,`preciznost: ${P?'vysoká':'nízká'}`,{c:P?'c3':'c2',size:13});g.text(-2.6,.84,`přesnost: ${T&&P?'vysoká':'nízká'}`,{c:T&&P?'c3':'c2',size:13,bold:true});
   g.text(-2.6,-1.1,'střed terče = požadovaná poloha',{c:'mut',size:12})}})}}

/* ===== DH arm RRR ===== */
{const host=$('#dhW'),out=$('#dhOut');if(host){
 S.view3d(host,{grid:1,axes:.3,view:{az:-40,el:22,zoom:.9},target:[0,0,.5],
  controls:[{id:'q1',label:'\\(\\theta_1\\)',min:-180,max:180,value:30,unit:'°'},{id:'q2',label:'\\(\\theta_2\\)',min:-90,max:90,value:35,unit:'°'},{id:'q3',label:'\\(\\theta_3\\)',min:-150,max:150,value:-60,unit:'°'},{id:'fr',label:'soustavy kloubů',type:'check',value:true}],
  draw(g,p){const dh=[[p.q1,.5,0,90],[p.q2,0,.7,0],[p.q3,0,.6,0]];let T=M.I();const P=[M.pos(T)];g.cyl(M.I(),.12,.5,{fill:'pan'});
   dh.forEach((r,i)=>{T=M.mul(T,M.dh(r[0]*d2r,r[1],r[2],r[3]*d2r));P.push(M.pos(T));if(p.fr)g.frame(T,.22,String(i+1))});g.frame(M.I(),.3,'0');
   for(let i=0;i<P.length-1;i++)g.line(P[i],P[i+1],{c:'acc2',w:7});P.forEach(q=>g.point(q,{c:'ink',size:5}));
   if(out)out.innerHTML=`<div class="scroll"><table class="stack"><thead><tr><th>kloub</th><th>θ</th><th>d</th><th>a</th><th>α</th></tr></thead><tbody>${dh.map((r,i)=>`<tr><td>${i+1}</td><td>${nf(r[0],0)}°</td><td>${nf(r[1],2)}</td><td>${nf(r[2],2)}</td><td>${r[3]}°</td></tr>`).join('')}</tbody></table></div>H₀₃ = A₁ A₂ A₃, Aᵢ = Rz(θᵢ) Tz(dᵢ) Tx(aᵢ) Rx(αᵢ)<div class="mx">${mtx(T)}</div>Koncový bod: ${vec(M.pos(T))}`}})}}

/* ===== planar 2R: FK / IK, two solutions, det J ===== */
{const host=$('#ik2W'),out=$('#ik2Out');if(host){
 const l1=1,l2=.8,fk=(a,b)=>[l1*Math.cos(a),l1*Math.sin(a),l1*Math.cos(a)+l2*Math.cos(a+b),l1*Math.sin(a)+l2*Math.sin(a+b)];
 const ik=(x,y,s)=>{const c=(x*x+y*y-l1*l1-l2*l2)/(2*l1*l2);if(Math.abs(c)>1)return null;const b=s*Math.acos(c);return [Math.atan2(y,x)-Math.atan2(l2*Math.sin(b),l1+l2*Math.cos(b)),b]};
 S.sim(host,{world:[-2.1,2.1,-1.3,2.1],
  controls:[{id:'m',label:'Režim',options:[['ik','inverzní (cíl → klouby)'],['fk','přímá (klouby → poloha)']],value:'ik'},{id:'x',label:'cíl x',min:-1.9,max:1.9,step:.02,value:1.1},{id:'y',label:'cíl y',min:-1.2,max:1.9,step:.02,value:.9},
   {id:'s',label:'řešení',options:[['1','loket dolů (θ₂ > 0)'],['-1','loket nahoru (θ₂ < 0)']],value:'1'},{id:'t1',label:'\\(\\theta_1\\) (přímá)',min:-180,max:180,value:40,unit:'°'},{id:'t2',label:'\\(\\theta_2\\) (přímá)',min:-180,max:180,value:50,unit:'°'}],
  draw(g,st,p){g.grid(.5);g.circle(0,0,l1+l2,{c:'line',w:1.5,dash:[5,5]});g.circle(0,0,l1-l2,{c:'line',w:1.5,dash:[5,5]});g.frame(0,0,0,.4,{label:'0'});
   const arm=(a,b,o)=>{const f=fk(a,b);g.line(0,0,f[0],f[1],{w:o.w,c:o.c,dash:o.dash});g.line(f[0],f[1],f[2],f[3],{w:o.w*.8,c:o.c,dash:o.dash});g.circle(0,0,.06,{fill:'bg'});g.circle(f[0],f[1],.05,{fill:'bg',c:o.c});return f};
   let a,b,txt='';
   if(p.m==='fk'){a=p.t1*d2r;b=p.t2*d2r;const f=arm(a,b,{w:8,c:'acc2'});g.dot(f[2],f[3],{c:'acc',size:5});txt=`Přímá úloha: x = ${nf(f[2],3)}, y = ${nf(f[3],3)} (vždy právě jedno řešení).`}
   else{g.circle(p.x,p.y,.07,{c:'acc',w:2.5});const s=+p.s,A=ik(p.x,p.y,s),B=ik(p.x,p.y,-s);
    if(!A){txt=`Cíl (${nf(p.x)}; ${nf(p.y)}) je <b>mimo dosah</b> (|cos θ₂| &gt; 1) – inverzní úloha nemá řešení.`;a=0;b=0}
    else{arm(B[0],B[1],{w:4,c:'mut',dash:[6,5]});arm(A[0],A[1],{w:8,c:'acc2'});[a,b]=A;txt=`Řešení: θ₁ = ${nf(A[0]*r2d,1)}°, θ₂ = ${nf(A[1]*r2d,1)}° · druhé (čárkovaně): θ₁ = ${nf(B[0]*r2d,1)}°, θ₂ = ${nf(B[1]*r2d,1)}°`}}
   const dj=l1*l2*Math.sin(b),sing=Math.abs(dj)<.08;g.text(-2,1.95,`det J = ${nf(dj,3)}`,{c:sing?'acc':'ink',bold:true,size:14});if(sing)g.text(-2,1.75,'blízko singularity',{c:'acc',size:13});
   if(out)out.innerHTML=txt+`<br>det J = l₁ l₂ sin θ₂ = ${nv(dj,3)}${sing?' – rameno je skoro natažené nebo složené: pohyb ve směru ramene by vyžadoval obrovské rychlosti kloubů.':''}`}})}}

/* ===== joint vs. linear interpolation ===== */
{const host=$('#interpW');if(host){
 const l1=1,l2=.8,fk=(a,b)=>[l1*Math.cos(a)+l2*Math.cos(a+b),l1*Math.sin(a)+l2*Math.sin(a+b),l1*Math.cos(a),l1*Math.sin(a)];
 const ik=(x,y)=>{const c=Math.max(-1,Math.min(1,(x*x+y*y-l1*l1-l2*l2)/(2*l1*l2))),b=Math.acos(c);return [Math.atan2(y,x)-Math.atan2(l2*Math.sin(b),l1+l2*Math.cos(b)),b]};
 const A=[1.45,.35],B=[-.9,1.05],qa=ik(...A),qb=ik(...B),N=60,PJ=[],PL=[];
 for(let i=0;i<=N;i++){const s=i/N;PJ.push(fk(qa[0]+(qb[0]-qa[0])*s,qa[1]+(qb[1]-qa[1])*s));PL.push([A[0]+(B[0]-A[0])*s,A[1]+(B[1]-A[1])*s])}
 S.sim(host,{world:[-1.9,1.9,-.5,2],dt:.01,tmax:2.5,
  controls:[{id:'m',label:'Zobrazit',options:[['both','obě interpolace'],['j','jen kloubovou J'],['l','jen lineární L']],value:'both'}],
  init:()=>({s:0}),step(s,dt){s.s=Math.min(1,s.s+dt/2)},
  draw(g,st,p){g.grid(.5);g.frame(0,0,0,.35,{label:'0'});const s=st.s;
   const draw=(q,c,w)=>{const f=fk(...q);g.line(0,0,f[2],f[3],{c,w});g.line(f[2],f[3],f[0],f[1],{c,w:w*.8});g.circle(f[2],f[3],.04,{fill:'bg',c});g.dot(f[0],f[1],{c,size:5})};
   if(p.m!=='l'){g.path(PJ.map(f=>[f[0],f[1]]),{c:'c1',w:2.5});draw([qa[0]+(qb[0]-qa[0])*s,qa[1]+(qb[1]-qa[1])*s],'c1',6)}
   if(p.m!=='j'){g.path(PL,{c:'c3',w:2.5,dash:[6,4]});draw(ik(A[0]+(B[0]-A[0])*s,A[1]+(B[1]-A[1])*s),'c3',6)}
   g.circle(0,0,.06,{fill:'bg'});g.dot(...A,{c:'acc',size:6});g.dot(...B,{c:'acc',size:6});g.text(A[0],A[1],'A',{c:'acc',bold:true,dx:10});g.text(B[0],B[1],'B',{c:'acc',bold:true,dx:-10,align:'right'});
   g.text(-1.85,1.9,'J – klouby lineárně, nástroj po křivce',{c:'c1',size:13});g.text(-1.85,1.72,'L – nástroj po úsečce, klouby nelineárně',{c:'c3',size:13})}})}}

/* ===== dead reckoning with gyro bias ===== */
{const host=$('#drW'),out=$('#drOut');if(host){
 S.sim(host,{world:[-1.2,3.2,-1.2,3.2],h:320,
  controls:[{id:'b',label:'bias gyroskopu',min:0,max:10,step:.5,value:5,unit:'°/s'},{id:'e',label:'chyba měřítka kol',min:-10,max:10,step:1,value:0,unit:'%'},{id:'n',label:'počet kroků',min:4,max:24,step:1,value:8}],
  draw(g,st,p){g.grid(1);let x=0,y=0,th=0,X=0,Y=0,TH=0;const A=[[0,0]],B=[[0,0]];
   for(let k=1;k<=p.n;k++){x+=Math.cos(th);y+=Math.sin(th);X+=(1+p.e/100)*Math.cos(TH);Y+=(1+p.e/100)*Math.sin(TH);TH+=p.b*d2r;if(k%2===0){th+=Math.PI/2;TH+=Math.PI/2}A.push([x,y]);B.push([X,Y])}
   g.path(A,{c:'c3',w:3});g.path(B,{c:'acc',w:2.5,dash:[6,4]});A.forEach(q=>g.dot(...q,{c:'c3',size:3}));B.forEach(q=>g.dot(...q,{c:'acc',size:3}));
   const err=Math.hypot(X-x,Y-y);g.text(-1.1,3.05,`chyba po ${p.n} s: ${nf(err,2)} m`,{c:'acc',bold:true,size:14});
   if(out)out.innerHTML=`Skutečná poloha (${nv(x)}; ${nv(y)}), vypočtená (${nv(X)}; ${nv(Y)}); úhlová chyba ${nv(p.b*p.n,0)}°. Vzdálenost ${nv(err,2)} m – s každým dalším krokem roste.`}})}}

/* ===== 1D Kalman fusion ===== */
{const host=$('#kf1W'),ch=$('#kf1Ctl');if(host&&ch){
 const pl=D.createElement('div'),res=D.createElement('p');res.className='out';host.append(pl,res);
 const gs=(m,s)=>x=>Math.exp(-.5*((x-m)/s)**2)/(s*Math.sqrt(2*Math.PI));
 const upd=v=>{const K=v.s1**2/(v.s1**2+v.s2**2),m=v.m+K*(v.z-v.m),s=Math.sqrt((1-K)*v.s1**2);
  S.plot(pl,{h:230,x:{label:'poloha [m]',min:2,max:20},y:{label:'hustota',min:0},legend:true,
   series:[{fn:gs(v.m,v.s1),c:1,label:'predikce'},{fn:gs(v.z,v.s2),c:3,label:'měření'},{fn:gs(m,s),c:2,label:'fúze',area:true}]});
  res.innerHTML=`K = ${nv(K,3)} · odhad ${nv(m,2)} m · σ = ${nv(s,2)} m`};
 const v=S.ui.controls(ch,[{id:'m',label:'predikce μ',min:4,max:18,step:.1,value:10,unit:'m'},{id:'s1',label:'σ predikce',min:.2,max:4,step:.1,value:2,unit:'m'},{id:'z',label:'měření z',min:4,max:18,step:.1,value:12,unit:'m'},{id:'s2',label:'σ měření',min:.2,max:4,step:.1,value:1,unit:'m'}],v=>upd(v));upd(v)}}

/* ===== differential drive ===== */
{const host=$('#diffW');if(host){
 S.sim(host,{world:[-3,3,-2.4,2.4],dt:.01,
  controls:[{id:'vl',label:'\\(v_L\\)',min:-1,max:1,step:.05,value:.6,unit:'m/s'},{id:'vr',label:'\\(v_R\\)',min:-1,max:1,step:.05,value:.9,unit:'m/s'},{id:'b',label:'rozchod b',min:.2,max:.8,step:.05,value:.4,unit:'m'}],
  init:()=>({x:0,y:-1,th:0,tr:[[0,-1]]}),
  step(s,dt,p){const v=(p.vr+p.vl)/2,w=(p.vr-p.vl)/p.b;s.x+=v*Math.cos(s.th)*dt;s.y+=v*Math.sin(s.th)*dt;s.th+=w*dt;if(s.x>3.3)s.x-=6.6;if(s.x<-3.3)s.x+=6.6;if(s.y>2.7)s.y-=5.4;if(s.y<-2.7)s.y+=5.4;
   const l=s.tr[s.tr.length-1];if(Math.hypot(l[0]-s.x,l[1]-s.y)>.03){if(Math.hypot(l[0]-s.x,l[1]-s.y)>1)s.tr.push(null);s.tr.push([s.x,s.y]);if(s.tr.length>900)s.tr.shift()}},
  draw(g,s,p){g.grid(1);let seg=[];for(const q of s.tr){if(!q){if(seg.length>1)g.path(seg,{c:'c1',w:2});seg=[];continue}seg.push(q)}if(seg.length>1)g.path(seg,{c:'c1',w:2});
   const c=Math.cos(s.th),sn=Math.sin(s.th),P=(u,v)=>[s.x+u*c-v*sn,s.y+u*sn+v*c],h=p.b/2;
   g.poly([P(-.25,-h*.8),P(.25,-h*.8),P(.3,0),P(.25,h*.8),P(-.25,h*.8)],{fill:'pan',c:'ink'});
   for(const sd of [-1,1]){const a=P(-.12,sd*h),b=P(.12,sd*h);g.line(...a,...b,{c:'ink',w:6})}g.arrow(...P(0,0),...P(.45,0),{c:'x',w:2});
   const v=(p.vr+p.vl)/2,w=(p.vr-p.vl)/p.b;let txt=`v = ${nf(v,2)} m/s · ω = ${nf(w,2)} rad/s · `;
   if(Math.abs(w)>1e-3){const R=v/w,I=P(0,R);txt+=`R = ${nf(R,2)} m`;if(Math.abs(R)<6){g.line(...I.map((q,i)=>q+(i?0:-.1)),...I.map((q,i)=>q+(i?0:.1)),{c:'acc',w:2});g.line(...I.map((q,i)=>q+(i?-.1:0)),...I.map((q,i)=>q+(i?.1:0)),{c:'acc',w:2});g.line(...P(0,0),...I,{c:'acc',w:1,dash:[4,4]})}}else txt+='jede rovně (R → ∞)';
   g.text(-2.9,2.25,txt,{c:'ink',size:13})}})}}

/* ===== Ackermann steering ===== */
{const host=$('#ackW');if(host){
 S.sim(host,{world:[-1.4,4.6,-1.6,7],h:360,
  controls:[{id:'R',label:'poloměr R',min:1.5,max:6,step:.1,value:3,unit:'m'},{id:'L',label:'rozvor L',min:1,max:3,step:.1,value:2,unit:'m'},{id:'w',label:'rozchod w',min:.8,max:1.8,step:.1,value:1.4,unit:'m'}],
  draw(g,st,p){const R=p.R,L=p.L,w=p.w,I=[0,R],di=Math.atan(L/(R-w/2)),dO=Math.atan(L/(R+w/2));
   g.poly([[-.6,-w/2-.15],[L+.6,-w/2-.15],[L+.6,w/2+.15],[-.6,w/2+.15]],{fill:'pan',c:'mut'});g.line(0,-w/2,0,w/2,{c:'ink',w:2});g.line(L,-w/2,L,w/2,{c:'ink',w:2});
   const wheel=(x,y,a)=>{const c=Math.cos(a)*.35,s=Math.sin(a)*.35;g.line(x-c,y-s,x+c,y+s,{c:'ink',w:7})};
   wheel(0,-w/2,0);wheel(0,w/2,0);wheel(L,w/2,di);wheel(L,-w/2,dO);
   g.line(0,-w/2,0,R,{c:'mut',w:1,dash:[4,4]});for(const [y,a] of [[w/2,di],[-w/2,dO]])g.line(L,y,...I,{c:'acc',w:1.2,dash:[5,4]});
   g.dot(...I,{c:'acc',size:5});g.text(I[0],I[1],'střed otáčení',{c:'acc',dx:8,size:12});g.dot(0,0,{c:'acc2',size:4});
   g.text(L+.1,w/2+.55,`vnitřní δ = ${nf(di*r2d,1)}°`,{c:'c1',size:13,bold:true});g.text(L+.1,-w/2-.55,`vnější δ = ${nf(dO*r2d,1)}°`,{c:'c3',size:13,bold:true})}})}}

/* ===== ADC divider and quantization ===== */
{const ch=$('#adcCtl'),out=$('#adcOut');if(ch&&out){
 const upd=v=>{const ua=v.u*v.r2/(v.r1+v.r2),fsr=+v.fsr,lsb=fsr/2**v.bits,res=lsb*(v.r1+v.r2)/v.r2;
  out.innerHTML=`U<sub>ADC</sub> = ${nv(ua,3,{w:6})} V ${ua>fsr?'<span style="color:var(--c2)">– přes rozsah!</span>':''}<br><span style="font-size:15px;color:var(--ink)">LSB = ${nv(lsb*1e6,1)} µV, Q = ±${nv(lsb*5e5,1)} µV → na baterii ±${nv(res*500,3)} mV</span>`};
 const v=S.ui.controls(ch,[{id:'u',label:'napětí baterie',min:30,max:45,step:.5,value:42,unit:'V'},{id:'r1',label:'R₁',min:10,max:200,step:1,value:100,unit:'kΩ'},{id:'r2',label:'R₂',min:1,max:50,step:.5,value:10,unit:'kΩ'},
  {id:'fsr',label:'rozsah ADC',options:[['6.144','0–6,144 V'],['4.096','0–4,096 V'],['2.048','0–2,048 V']],value:'4.096'},{id:'bits',label:'bitů B',min:8,max:16,step:1,value:15}],v=>upd(v));upd(v)}}

/* ===== quadrature encoder ===== */
{const host=$('#quadW');if(host){
 const draw=dir=>{const A=dir>0?'0011001100110011':'0110011001100110',B=dir>0?'0110011001100110':'0011001100110011';let d='',data=[],c=0;
  for(let i=0;i<A.length;i++){if(i&&(A[i]!==A[i-1]||B[i]!==B[i-1])){c+=dir;d+='=';data.push(String(c))}else if(!i){d+='=';data.push('0')}else d+='.'}
  S.wave(host,{tick:'t',every:4,signals:[{name:'A',d:A},{name:'B',d:B,c:2},{name:'čítač (×4)',d,data,c:3}]})};
 draw(1);group('#quadDir',v=>draw(+v))}}

/* ===== encoder increments → angle ===== */
{const ch=$('#encCtl'),out=$('#encOut');if(ch&&out){
 const upd=v=>{const a=2*Math.PI*(v.R+v.P/v.res)/v.g,w=2*Math.PI*v.S/(60*v.g);out.innerHTML=`α = ${nv(a,4,{w:7})} rad = ${nv(a*r2d,2,{w:8})}°<br>ω = ${nv(w,3,{w:7})} rad/s`};
 const v=S.ui.controls(ch,[{id:'P',label:'inkrementy P',min:0,max:4095,step:1,value:1024},{id:'R',label:'celé otáčky R',min:0,max:50,step:1,value:3},{id:'res',label:'rozlišení',options:[[512,'512'],[1024,'1024'],[2048,'2048'],[4096,'4096']],value:4096},{id:'g',label:'převod',min:1,max:100,step:1,value:10},{id:'S',label:'otáčky motoru S',min:0,max:6000,step:50,value:3000,unit:'ot/min'}],v=>upd(v));upd(v)}}

/* ===== stereo depth ===== */
{const ch=$('#stCtl'),out=$('#stOut');if(ch&&out){
 const upd=v=>{const z=v.f*v.b/v.d,z2=v.f*v.b/(v.d-1);out.innerHTML=`z = ${nv(z,3)} m<br><span style="font-size:15px;color:var(--ink)">disparita o 1 px menší → ${nv(z2,3)} m (rozdíl ${nv(z2-z,3)} m)</span>`};
 const v=S.ui.controls(ch,[{id:'f',label:'ohnisko f',min:300,max:1500,step:10,value:700,unit:'px'},{id:'b',label:'základna b',min:.03,max:.5,step:.01,value:.12,unit:'m'},{id:'d',label:'disparita d',min:2,max:120,step:1,value:30,unit:'px'}],v=>upd(v));upd(v)}}

/* ===== lidar scan → map ===== */
{const host=$('#lidW');if(host){
 const W=[[[-2,-1.5],[4,-1.5]],[[4,-1.5],[4,2.5]],[[4,2.5],[-2,2.5]],[[-2,2.5],[-2,-1.5]],[[1.2,.6],[2.2,.6]],[[2.2,.6],[2.2,1.4]],[[2.2,1.4],[1.2,1.4]],[[1.2,1.4],[1.2,.6]],[[-1,-.4],[-.4,-.4]],[[-.4,-.4],[-.4,.2]],[[-.4,.2],[-1,.2]],[[-1,.2],[-1,-.4]]];
 const cast=(o,a)=>{const d=[Math.cos(a),Math.sin(a)];let best=1e9;for(const [p,q] of W){const e=[q[0]-p[0],q[1]-p[1]],den=d[0]*e[1]-d[1]*e[0];if(Math.abs(den)<1e-12)continue;const w=[p[0]-o[0],p[1]-o[1]],t=(w[0]*e[1]-w[1]*e[0])/den,u=(w[0]*d[1]-w[1]*d[0])/den;if(t>0&&u>=0&&u<=1)best=Math.min(best,t)}return best};
 S.sim(host,{world:[-2.3,4.3,-1.8,2.8],h:340,
  controls:[{id:'x',label:'robot x',min:-1.5,max:3.5,step:.05,value:0,unit:'m'},{id:'y',label:'robot y',min:-1,max:2,step:.05,value:.9,unit:'m'},{id:'th',label:'robot θ',min:-180,max:180,step:5,value:20,unit:'°'},
   {id:'off',label:'krok lidar → robot (lidar 0,3 m vpředu)',type:'check',value:true},{id:'pose',label:'krok robot → svět (póza)',type:'check',value:true},{id:'deg',label:'chyba: úhel ve stupních do cos/sin',type:'check',value:false}],
  draw(g,st,p){for(const [a,b] of W)g.line(...a,...b,{c:'mut',w:2.5});const th=p.th*d2r,c=Math.cos(th),s=Math.sin(th),lo=[p.x+.3*c,p.y+.3*s];
   const pts=[];for(let k=-135;k<=135;k+=2){const be=k*d2r,r=cast(lo,th+be);if(r>8)continue;
    const bb=p.deg?k:be,lx=r*Math.cos(bb),ly=r*Math.sin(bb),rx=lx+(p.off?.3:0),ry=ly;pts.push(p.pose?[p.x+rx*c-ry*s,p.y+rx*s+ry*c]:[rx,ry])}
   for(const q of pts)g.dot(...q,{c:'acc',size:2.5});
   g.circle(p.x,p.y,.18,{fill:'pan',c:'ink'});g.frame(p.x,p.y,th,.35,{label:'robot'});g.dot(...lo,{c:'c1',size:4});
   g.text(-2.2,2.65,'šedě skutečné stěny, barevně body z lidaru po transformaci',{c:'mut',size:12})}})}}

/* ===== two bytes → physical value (two's complement) ===== */
{const ch=$('#tcCtl'),out=$('#tcOut');if(ch&&out){
 ch.innerHTML=`<label>vyšší bajt (hex) <input id="tcH" value="FF" maxlength="2" style="width:5em"></label><label>nižší bajt (hex) <input id="tcL" value="38" maxlength="2" style="width:5em"></label><label>rozsah <select id="tcR"><option value="a2">±2 g</option><option value="a4" selected>±4 g</option><option value="a8">±8 g</option><option value="a16">±16 g</option><option value="g250">±250 °/s</option><option value="g2000">±2000 °/s</option></select></label>`;
 const upd=()=>{const h=parseInt($('#tcH').value,16),l=parseInt($('#tcL').value,16);if(isNaN(h)||isNaN(l)||h>255||l>255){out.textContent='Zadej dva bajty 00–FF.';return}
  const u=h*256+l,sgn=u>=32768?u-65536:u,k=$('#tcR').value,fs=+k.slice(1),acc=k[0]==='a',val=sgn*fs/32768;
  out.innerHTML=`0x${$('#tcH').value.toUpperCase().padStart(2,'0')}${$('#tcL').value.toUpperCase().padStart(2,'0')} = ${u} bez znaménka${u>=32768?` → bit 15 = 1, záporné: ${u} − 65536 = <b>${nv(sgn,0)}</b>`:` → kladné: <b>${nv(sgn,0)}</b>`}<br>${nv(sgn,0)} × ${fs} ${acc?'g':'°/s'} / 32768 = <b>${nv(val,4)} ${acc?'g':'°/s'}</b> = ${acc?nv(val*9.80665,3)+' m/s²':nv(val*d2r,4)+' rad/s'}`};
 ch.addEventListener('input',upd);ch.addEventListener('change',upd);upd()}}

/* ===== UART frame ===== */
{const host=$('#uartW'),ch=$('#uartCtl');if(host&&ch){
 const upd=v=>{const b=v.b,bits=[];for(let i=0;i<8;i++)bits.push((b>>i)&1);const ones=bits.reduce((a,x)=>a+x,0);let d='11',lab=['','klid'],L=[];
  d='1'+'0';L=['klid','start'];bits.forEach((x,i)=>{d+=x;L.push('D'+i)});if(v.par!=='N'){const pb=v.par==='E'?ones%2:1-ones%2;d+=pb;L.push('P')}for(let i=0;i<v.st;i++){d+='1';L.push('stop')}d+='1';L.push('klid');
  const n=1+8+(v.par!=='N'?1:0)+(+v.st);let bus='',data=[];for(const x of L){bus+='=';data.push(x)}
  S.wave(host,{signals:[{name:'TX',d},{name:'bit',d:bus,data,c:3}],cell:40,labelW:50});
  host.insertAdjacentHTML('beforeend',`<p class="src">0x${b.toString(16).toUpperCase().padStart(2,'0')} = ${bits.slice().reverse().join('')}₂, posílá se od LSB · rámec ${n} bitů, efektivita 8 / ${n} = ${nf(800/n,1)} %</p>`)};
 const v=S.ui.controls(ch,[{id:'b',label:'bajt',min:0,max:255,step:1,value:0x41},{id:'par',label:'parita',options:[['N','žádná (N)'],['E','sudá (E)'],['O','lichá (O)']],value:'N'},{id:'st',label:'stop bity',options:[[1,'1'],[2,'2']],value:1}],v=>upd(v));upd(v)}}

/* ===== CAN arbitration ===== */
{const ch=$('#canCtl'),out=$('#canOut');if(ch&&out){
 ch.innerHTML=['0x123','0x0F4','0x0F1'].map((v,i)=>`<label>uzel ${'ABC'[i]}: ID <input id="canI${i}" value="${v}" style="width:6em"></label>`).join('');
 const upd=()=>{const ids=[0,1,2].map(i=>parseInt($('#canI'+i).value,16));if(ids.some(x=>isNaN(x)||x<0||x>2047)){out.textContent='ID jsou 11bitová: 0x000–0x7FF.';return}
  let alive=[0,1,2],rows='';for(let b=10;b>=0;b--){const bits=ids.map(x=>(x>>b)&1),bus=Math.min(...alive.map(i=>bits[i])),lost=alive.filter(i=>bits[i]>bus);
   rows+=`<tr><td>${10-b}</td>${bits.map((x,i)=>`<td style="${alive.includes(i)?'':'color:var(--mut);text-decoration:line-through'}">${x?'1 r':'0 d'}</td>`).join('')}<td><b>${bus}</b></td><td>${lost.length?lost.map(i=>'ABC'[i]).join(', ')+' prohrál':''}</td></tr>`;alive=alive.filter(i=>!lost.includes(i))}
  const win=alive.length===1?'ABC'[alive[0]]:'víc uzlů se stejným ID – chyba sítě';
  out.innerHTML=`<div class="scroll"><table class="stack"><thead><tr><th>bit</th><th>A</th><th>B</th><th>C</th><th>sběrnice</th><th></th></tr></thead><tbody>${rows}</tbody></table></div>Vítěz: <b>${win}</b> – nejnižší ID (d = dominantní 0, r = recesivní 1).`};
 ch.addEventListener('input',upd);upd()}}

/* ===== TF tree map → odom → base_link → laser ===== */
{const host=$('#tfW'),out=$('#tfOut');if(host){
 const H2=(x,y,a)=>[Math.cos(a),-Math.sin(a),x,Math.sin(a),Math.cos(a),y,0,0,1],mul=(A,B)=>{const R=[];for(let i=0;i<3;i++)for(let j=0;j<3;j++){let s=0;for(let k=0;k<3;k++)s+=A[i*3+k]*B[k*3+j];R.push(s)}return R},ap=(T,p)=>[T[0]*p[0]+T[1]*p[1]+T[2],T[3]*p[0]+T[4]*p[1]+T[5]];
 S.sim(host,{world:[-1,5,-1,3.6],h:330,
  controls:[{id:'ox',label:'map → odom: posun x (oprava driftu)',min:-1,max:1.5,step:.05,value:1,unit:'m'},{id:'oa',label:'map → odom: natočení',min:-30,max:30,step:1,value:10,unit:'°'},
   {id:'rx',label:'odom → base_link: x',min:0,max:4,step:.05,value:2,unit:'m'},{id:'ry',label:'odom → base_link: y',min:-.5,max:2,step:.05,value:.6,unit:'m'},{id:'ra',label:'odom → base_link: θ',min:-180,max:180,step:5,value:40,unit:'°'},{id:'b',label:'měření laseru: úhel',min:-90,max:90,step:5,value:-30,unit:'°'}],
  draw(g,st,p){g.grid(1);const Tmo=H2(p.ox,0,p.oa*d2r),Tob=H2(p.rx,p.ry,p.ra*d2r),Tbl=H2(.5,0,0),Tmb=mul(Tmo,Tob),Tml=mul(Tmb,Tbl);
   const fr=(T,l,len)=>g.frame(T[2],T[5],Math.atan2(T[3],T[0]),len,{label:l});fr([1,0,0,0,1,0],'map',.6);fr(Tmo,'odom',.5);fr(Tmb,'base_link',.45);fr(Tml,'laser',.3);
   g.line(0,0,Tmo[2],Tmo[5],{c:'mut',w:1,dash:[4,4]});g.line(Tmo[2],Tmo[5],Tmb[2],Tmb[5],{c:'mut',w:1,dash:[4,4]});
   const pl=[1.5*Math.cos(p.b*d2r),1.5*Math.sin(p.b*d2r)],pm=ap(Tml,pl),pb=ap(Tbl,pl),po=ap(Tob,pb);g.line(Tml[2],Tml[5],...pm,{c:'acc',w:1.5});g.dot(...pm,{c:'acc',size:5});g.text(...pm,'P',{c:'acc',bold:true,dx:8});
   if(out)out.innerHTML=`p<sub>laser</sub> = ${vecv(pl,2)} → p<sub>base_link</sub> = T<sub>base,laser</sub> p = ${vecv(pb,2)} → p<sub>odom</sub> = ${vecv(po,2)} → <b>p<sub>map</sub> = ${vecv(pm,2)}</b><br>T<sub>map,laser</sub> = T<sub>map,odom</sub> · T<sub>odom,base_link</sub> · T<sub>base_link,laser</sub>: první publikuje lokalizace, druhou odometrie, třetí je statická z URDF.`}})}}

/* ===== particle filter in a corridor ===== */
{const host=$('#pfW'),out=$('#pfOut');if(host){
 const DOORS=[3,6,14],LEN=20,N=400,r=rng(3);let P=[],Wt=[],x=3,step=0,msg='';
 const door=q=>DOORS.some(d=>Math.abs(q-d)<.5);
 const reset=()=>{P=[];Wt=[];for(let i=0;i<N;i++){P.push(r()*LEN);Wt.push(1/N)}x=3;step=0;msg='Inicializace: robot neví, kde je – částice rovnoměrně po celé chodbě.'};
 const move=()=>{x=Math.min(LEN-.5,x+1);P=P.map(q=>{const n=q+1+.12*gauss(r);return n>LEN?r()*LEN:Math.max(0,n)});msg='Predikce: všechny částice se posunuly o 1 m (s šumem), rozdělení se rozmazalo.'};
 const sense=()=>{const z=door(x);Wt=P.map((q,i)=>Wt[i]*(door(q)===z?.85:.15));const s=Wt.reduce((a,b)=>a+b,0);Wt=Wt.map(w=>w/s);msg=`Měření: robot ${z?'VIDÍ dveře':'nevidí dveře'} – částice, které tomu odpovídají, dostaly vyšší váhu.`};
 const res=()=>{const C=[];let c=0;for(const w of Wt){c+=w;C.push(c)}const NP=[],u0=r()/N;let j=0;for(let i=0;i<N;i++){if(i%33===32){NP.push(r()*LEN);continue}const u=u0+i/N;while(j<N-1&&C[j]<u)j++;NP.push(P[j])}P=NP;Wt=P.map(()=>1/N);msg='Resampling: silné částice se zmnožily, slabé zanikly; ~3 % náhodných pro zotavení.'};
 reset();
 const A=S.sim(host,{world:[-.5,LEN+.5,-.6,2.4],h:230,
  draw(g){g.line(0,0,LEN,0,{c:'ink',w:2});for(const d of DOORS)g.rect(d-.5,0,1,1.2,{fill:'pan2',c:'mut'});
   const bins=new Array(80).fill(0);P.forEach((q,i)=>{const b=Math.min(79,Math.floor(q/LEN*80));bins[b]+=Wt[i]});const mx=Math.max(...bins,.05);
   bins.forEach((v,i)=>{if(v>0)g.rect(i*LEN/80,0,LEN/80*.9,1.9*v/mx,{fill:'c1',c:'c1',w:.5})});
   g.poly([[x-.35,-.45],[x+.35,-.45],[x,-.05]],{fill:'acc',c:'acc'});g.text(x,-.45,'robot',{c:'acc',size:12,dy:10,align:'center',base:'top'})}});
 const est=()=>{const m=P.reduce((a,q,i)=>a+q*Wt[i],0),sd=Math.sqrt(P.reduce((a,q,i)=>a+Wt[i]*(q-m)**2,0));return `${msg}<br>Skutečná poloha ${nf(x,1)} m · vážený průměr částic ${nf(m,2)} m, směrodatná odchylka ${nf(sd,2)} m${sd>2?' (rozdělení je vícevrcholové – průměr nedává smysl)':''}.`};
 const upd=()=>{A.paint();if(out)out.innerHTML=est()};upd();
 on('pfBtns','click',e=>{const b=e.target.closest('button');if(!b)return;const m=b.dataset.m;
  if(m==='move')move();else if(m==='sense')sense();else if(m==='res')res();else if(m==='auto'){move();sense();res();msg='Celý krok: predikce, měření, resampling.'}else if(m==='kid'){x=1+Math.floor(r()*17);msg='Robot byl přenesen jinam – částice o tom nevědí. Pomůže jen pár náhodných částic při resamplingu.'}else reset();upd()})}}

/* ===== grid planner: Dijkstra / A* / greedy ===== */
{const host=$('#planW'),out=$('#planOut');if(host){
 const CW=30,CH=16,S0=[2,8],G0=[27,8];let wall=new Set(),alg='astar',res=null,shown=0,raf=0;
 for(let y=3;y<=13;y++)wall.add(`14,${y}`);for(let x=8;x<=14;x++)wall.add(`${x},3`);for(let x=14;x<=21;x++)wall.add(`${x},13`);
 const run=()=>{const diag=$('#planDiag')?.checked,dirs=diag?[[1,0,1],[-1,0,1],[0,1,1],[0,-1,1],[1,1,Math.SQRT2],[1,-1,Math.SQRT2],[-1,1,Math.SQRT2],[-1,-1,Math.SQRT2]]:[[1,0,1],[-1,0,1],[0,1,1],[0,-1,1]];
  const h=(x,y)=>alg==='dij'?0:(diag?Math.hypot(x-G0[0],y-G0[1]):Math.abs(x-G0[0])+Math.abs(y-G0[1]));const key=(x,y)=>x+','+y,g=new Map([[key(...S0),0]]),prev=new Map(),closed=new Set(),order=[];
  const open=[[h(...S0),...S0]];while(open.length){let bi=0;for(let i=1;i<open.length;i++){const a=open[i],b=open[bi];const fa=alg==='greedy'?h(a[1],a[2]):a[0],fb=alg==='greedy'?h(b[1],b[2]):b[0];if(fa<fb)bi=i}
   const [,x,y]=open.splice(bi,1)[0],k=key(x,y);if(closed.has(k))continue;closed.add(k);order.push([x,y]);if(x===G0[0]&&y===G0[1])break;
   for(const [dx,dy,c] of dirs){const nx=x+dx,ny=y+dy,nk=key(nx,ny);if(nx<0||ny<0||nx>=CW||ny>=CH||wall.has(nk)||closed.has(nk))continue;if(dx&&dy&&(wall.has(key(x+dx,y))||wall.has(key(x,y+dy))))continue;
    const ng=g.get(k)+c;if(!g.has(nk)||ng<g.get(nk)){g.set(nk,ng);prev.set(nk,k);open.push([ng+h(nx,ny),nx,ny])}}}
  const path=[];let k=key(...G0);if(prev.has(k)||k===key(...S0)){while(k){path.push(k.split(',').map(Number));k=prev.get(k)}}
  return {order,path:path.reverse(),cost:g.get(key(...G0))}};
 let geo=null;
 const A=S.sim(host,{world:[0,CW,0,CH],h:330,draw(gr){geo={k:gr.k,x0:gr.px(0),y0:gr.py(0)};
   for(let x=0;x<CW;x++)for(let y=0;y<CH;y++){if(wall.has(x+','+y))gr.rect(x,y,1,1,{fill:'ink',c:'ink',w:.5});else gr.rect(x,y,1,1,{c:'line',w:.5})}
   if(res){for(let i=0;i<Math.min(shown,res.order.length);i++){const [x,y]=res.order[i];gr.rect(x+.08,y+.08,.84,.84,{fill:'c1',c:'c1',w:.5})}
    if(shown>=res.order.length&&res.path.length)gr.path(res.path.map(([x,y])=>[x+.5,y+.5]),{c:'acc',w:4})}
   gr.circle(S0[0]+.5,S0[1]+.5,.4,{fill:'c3',c:'c3'});gr.circle(G0[0]+.5,G0[1]+.5,.4,{fill:'acc',c:'acc'});gr.text(S0[0]+.5,S0[1]+1.4,'start',{c:'c3',size:12,align:'center'});gr.text(G0[0]+.5,G0[1]+1.4,'cíl',{c:'acc',size:12,align:'center'})}});
 const NAME={dij:'Dijkstra',astar:'A*',greedy:'hladový (jen h)'};
 const go=()=>{cancelAnimationFrame(raf);res=run();shown=0;const tick=()=>{shown+=Math.max(2,Math.round(res.order.length/60));A.paint();if(shown<res.order.length)raf=requestAnimationFrame(tick);else if(out)out.innerHTML=`<b>${NAME[alg]}</b>: prozkoumáno ${res.order.length} buněk, ${res.path.length?`cena cesty ${nv(res.cost,2)}`:'cesta neexistuje'}.${alg==='greedy'?' Hladový algoritmus je rychlý, ale cena nemusí být optimální (h není doplněné o g).':''}`};tick()};
 host.querySelector('canvas').addEventListener('click',e=>{if(!geo)return;const rc=e.target.getBoundingClientRect(),x=Math.floor((e.clientX-rc.left-geo.x0)/geo.k),y=Math.floor((geo.y0-(e.clientY-rc.top))/geo.k);
  if(x<0||y<0||x>=CW||y>=CH||(x===S0[0]&&y===S0[1])||(x===G0[0]&&y===G0[1]))return;const k=x+','+y;wall.has(k)?wall.delete(k):wall.add(k);cancelAnimationFrame(raf);res=null;A.paint();if(out)out.textContent='Mapa změněna – spusť hledání znovu.'});
 on('planBtns','click',e=>{const b=e.target.closest('button');if(!b)return;const m=b.dataset.m;if(m==='run')go();else if(m==='clear'){cancelAnimationFrame(raf);wall.clear();res=null;A.paint();if(out)out.textContent='Mapa vyčištěna – spusť hledání znovu.'}else{alg=m;$$('#planBtns button[data-m="dij"],#planBtns button[data-m="astar"],#planBtns button[data-m="greedy"]').forEach(x=>x.classList.toggle('on',x===b));go()}});
 on('planDiag','change',()=>go());if(out)out.textContent='Klikni na ▶ Hledat. Klikáním do mřížky přidáš nebo odebereš zeď.'}}

/* ===== RRT ===== */
{const host=$('#rrtW');if(host){
 const OB=[[2,0,.8,3.2],[4.4,1.8,.8,3.2],[6.6,0,.6,2.6]],ST=[.6,.8],GO=[8.6,4.2];
 const free=(a,b)=>{for(let t=0;t<=1;t+=.05){const x=a[0]+(b[0]-a[0])*t,y=a[1]+(b[1]-a[1])*t;for(const [ox,oy,w,h] of OB)if(x>ox&&x<ox+w&&y>oy&&y<oy+h)return false}return true};
 S.sim(host,{world:[0,9.2,0,5],h:280,dt:.05,
  controls:[{id:'st',label:'krok',min:.15,max:.8,step:.05,value:.35},{id:'gb',label:'směrování k cíli',min:0,max:.3,step:.05,value:.05}],
  init:()=>({N:[{p:ST,par:-1}],done:-1,r:rng(1+Math.floor(Math.random()*1e6))}),
  step(s,dt,p){if(s.done>=0)return;for(let it=0;it<3;it++){const q=s.r()<p.gb?GO:[s.r()*9.2,s.r()*5];let bi=0,bd=1e9;s.N.forEach((n,i)=>{const d=Math.hypot(n.p[0]-q[0],n.p[1]-q[1]);if(d<bd){bd=d;bi=i}});
   const a=s.N[bi].p,L=Math.min(p.st,bd);if(L<1e-6)continue;const nw=[a[0]+(q[0]-a[0])/bd*L,a[1]+(q[1]-a[1])/bd*L];if(!free(a,nw))continue;s.N.push({p:nw,par:bi});
   if(Math.hypot(nw[0]-GO[0],nw[1]-GO[1])<.35){s.done=s.N.length-1;return}}},
  draw(g,s){for(const [x,y,w,h] of OB)g.rect(x,y,w,h,{fill:'pan2',c:'mut'});for(const n of s.N)if(n.par>=0)g.line(...s.N[n.par].p,...n.p,{c:'c1',w:1.2});
   if(s.done>=0){const P=[];let i=s.done;while(i>=0){P.push(s.N[i].p);i=s.N[i].par}g.path(P,{c:'acc',w:3.5})}
   g.circle(...ST,.15,{fill:'c3',c:'c3'});g.circle(...GO,.35,{c:'acc',w:2});g.dot(...GO,{c:'acc',size:4});g.text(.2,4.75,`uzlů: ${s.N.length}${s.done>=0?' · cesta nalezena (není nejkratší)':''}`,{c:'ink',size:13})}})}}

/* ===== pure pursuit ===== */
{const host=$('#ppW');if(host){
 const PATH=[];for(let i=0;i<=200;i++){const x=i*.05;PATH.push([x,1.2*Math.sin(x*.7)+.4*Math.sin(x*1.9)])}
 S.sim(host,{world:[-.5,10.2,-2.4,2.4],h:260,dt:.01,tmax:30,
  controls:[{id:'L',label:'lookahead L',min:.2,max:2.5,step:.05,value:.8,unit:'m'},{id:'v',label:'rychlost v',min:.2,max:1.5,step:.05,value:.6,unit:'m/s'}],
  init:()=>({x:0,y:-1.2,th:.3,tr:[[0,-1.2]],la:null}),
  step(s,dt,p){let ci=0,cd=1e9;PATH.forEach((q,i)=>{const d=Math.hypot(q[0]-s.x,q[1]-s.y);if(d<cd){cd=d;ci=i}});let la=PATH[PATH.length-1];for(let i=ci;i<PATH.length;i++)if(Math.hypot(PATH[i][0]-s.x,PATH[i][1]-s.y)>=p.L){la=PATH[i];break}
   s.la=la;if(s.x>9.8)return;const dx=la[0]-s.x,dy=la[1]-s.y,c=Math.cos(s.th),sn=Math.sin(s.th),ly=-sn*dx+c*dy,L2=dx*dx+dy*dy,k=2*ly/Math.max(L2,1e-6);
   s.th+=p.v*k*dt;s.x+=p.v*Math.cos(s.th)*dt;s.y+=p.v*Math.sin(s.th)*dt;const l=s.tr[s.tr.length-1];if(Math.hypot(l[0]-s.x,l[1]-s.y)>.04)s.tr.push([s.x,s.y])},
  draw(g,s,p){g.path(PATH,{c:'line',w:5});g.path(s.tr,{c:'acc2',w:2});g.circle(s.x,s.y,p.L,{c:'mut',w:1,dash:[4,4]});
   if(s.la){g.line(s.x,s.y,...s.la,{c:'acc',w:1.5,dash:[5,4]});g.dot(...s.la,{c:'acc',size:5})}
   const c=Math.cos(s.th),sn=Math.sin(s.th);g.poly([[s.x+.25*c,s.y+.25*sn],[s.x-.15*c-.12*sn,s.y-.15*sn+.12*c],[s.x-.15*c+.12*sn,s.y-.15*sn-.12*c]],{fill:'acc2',c:'acc2'});
   g.text(-.4,2.2,'šedá = trasa, fialová = stopa robota, barevný bod = lookahead',{c:'mut',size:12})}})}}
}
