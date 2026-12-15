/* MPC-POV – glossary of abbreviations and terms (shown by engine/glossary.js) */
Studovna.glossary={
'VIS':'Visible – viditelná oblast spektra, přibližně 380–780 nm.',
'UV':'Ultraviolet – ultrafialové záření, kratší vlnové délky než fialová (pod ~380 nm).',
'IR':'Infrared – infračervené záření, delší vlnové délky než červená (nad ~780 nm); termovize pracuje typicky v 8–14 µm.',
'FWHM':'Full Width at Half Maximum – pološířka: šířka spektrální čáry nebo píku v polovině jeho výšky.',
'ND':'Neutral Density – šedý filtr, tlumí všechny vlnové délky stejně (zachová tvar spektra).',
'CRI':'Color Rendering Index – index podání barev zdroje proti ideálnímu zdroji, v %.',
'TLCI':'Television Lighting Consistency Index – hodnotí zdroj světla z pohledu digitálních snímačů a monitorů.',
'LED':'Light Emitting Diode – svítivá dioda; úzkopásmová (barevná) nebo s luminoforem (bílá).',
'CCD':'Charge-Coupled Device – snímač, ve kterém se náboj pixelů postupně vysouvá do jednoho výstupu; nízký šum, global shutter.',
'CMOS':'Complementary Metal-Oxide-Semiconductor – snímač s vlastním zesilovačem v každém pixelu, přímé adresování, rychlý a levný.',
'TDI':'Time Delay Integration – řádkový snímač, který sčítá náboj pohybujícího se objektu přes více řádků (vyšší citlivost).',
'RGB':'Red, Green, Blue – aditivní barevný model.',
'RGGB':'Uspořádání Bayerovy masky: v každém čtverci 2×2 jeden červený, dva zelené a jeden modrý filtr.',
'CMYG':'Cyan, Magenta, Yellow, Green – subtraktivní barevné kódování jednočipových kamer.',
'HSV':'Hue, Saturation, Value – barevný model: odstín, sytost, jas. Oddělí jas od barvy.',
'YCbCr':'Barevný model: jas Y a dvě barevné rozdílové složky Cb (modrá) a Cr (červená).',
'DSP':'Digital Signal Processor – signálový procesor optimalizovaný na násobení a sčítání (MAC).',
'FPGA':'Field-Programmable Gate Array – programovatelné hradlové pole, paralelní zpracování v hardwaru.',
'FPOA':'Field-Programmable Object Array – programovatelné pole výpočetních objektů (hrubší granularita než FPGA).',
'ASIC':'Application-Specific Integrated Circuit – zákaznický integrovaný obvod pro jednu úlohu.',
'VLIW':'Very Long Instruction Word – architektura, kde jedna dlouhá instrukce řídí několik výpočetních jednotek najednou.',
'SIMD':'Single Instruction, Multiple Data – jedna instrukce zpracuje více dat současně.',
'MAC':'Multiply–Accumulate – násobení se sečtením v jednom kroku (základ konvoluce a filtrů).',
'GigE':'Gigabit Ethernet – rozhraní kamer, 1 Gbit/s, kabel do 100 m.',
'LVDS':'Low-Voltage Differential Signaling – diferenciální přenos nízkým napětím (fyzická vrstva Camera Link).',
'DMA':'Direct Memory Access – přenos dat do paměti bez zatížení procesoru.',
'VBR':'Variable Bit Rate – proměnný datový tok; množství dat závisí na obsahu scény.',
'CBR':'Constant Bit Rate – konstantní datový tok; mění se místo toho kvalita.',
'AF':'Autofocus – automatické ostření.',
'MF':'Manual Focus – ruční ostření.',
'LoG':'Laplacian of Gaussian – Laplacián Gaussovky (Marr–Hildreth): vyhlazení a druhá derivace v jednom.',
'DoG':'Difference of Gaussians – rozdíl dvou Gaussových filtrů, aproximace LoG.',
'LBP':'Local Binary Pattern – texturní příznak z porovnání pixelu s okolím; textura se popíše histogramem kódů.',
'CNN':'Convolutional Neural Network – konvoluční neuronová síť; učí se konvoluční jádra.',
'YOLO':'You Only Look Once – jednostupňová neuronová síť pro detekci objektů v jednom průchodu.',
'SOM':'Self-Organizing Map – Kohonenova samoorganizující se mapa, učení bez učitele.',
'AAM':'Active Appearance Models – statistický model tvaru a textury objektu z anotovaných snímků.',
'PCA':'Principal Component Analysis – analýza hlavních komponent; otočí souřadnice tak, aby první osy nesly největší rozptyl.',
'LDA':'Linear Discriminant Analysis – lineární diskriminační analýza; maximalizuje rozdíl mezi třídami vůči rozptylu uvnitř tříd.',
'HMM':'Hidden Markov Model – skrytý Markovův model; stavy nejsou přímo pozorovatelné.',
'IBL':'Instance-Based Learning – paměťové učení: ukládá trénovací vzory, klasifikuje podle nejbližších.',
'ID3':'Algoritmus pro učení rozhodovacích stromů (Quinlan); C4.5 je jeho rozšíření.',
'SIFT':'Scale-Invariant Feature Transform – detektor a deskriptor významných bodů invariantní na měřítko a rotaci.',
'RANSAC':'Random Sample Consensus – robustní odhad modelu z dat s odlehlými hodnotami (náhodné vzorky + hlasování).',
'ToF':'Time of Flight – měření vzdálenosti z doby letu světla.',
'dToF':'Direct ToF – přímé měření doby letu pulzu.',
'iToF':'Indirect ToF – vzdálenost z fázového posunu modulovaného světla.',
'LiDAR':'Light Detection and Ranging – laserový dálkoměr, typicky skenující, měří doba letu.',
'NeRF':'Neural Radiance Fields – scéna uložená ve vahách neuronové sítě jako spojitá funkce hustoty a barvy.',
'MVS':'Multi-View Stereo – rekonstrukce 3D z mnoha kalibrovaných snímků.',
'CSG':'Constructive Solid Geometry – těleso z primitiv pomocí množinových operací.',
'OCR':'Optical Character Recognition – strojové čtení znaků.',
'LPR':'License Plate Recognition – strojové čtení registračních značek.',
'RZ':'Registrační značka vozidla (dříve SPZ).',
'AIDC':'Automatic Identification and Data Capture – automatická identifikace a sběr dat (čárové kódy, RFID…).',
'EAN-13':'European Article Number – 13místný čárový kód zboží (12 číslic + kontrolní).',
'QR':'Quick Response – 2D maticový kód.',
'ITS':'Intelligent Transportation Systems – inteligentní dopravní systémy (v Evropě dopravní telematika).',
'ETC':'Electronic Toll Collection – elektronický výběr mýtného.',
'OBU':'On-Board Unit – jednotka ve vozidle pro elektronické mýtné.',
'DSRC':'Dedicated Short Range Communication – krátkodosahová mikrovlnná nebo IR komunikace (mýtné brány).',
'GNSS':'Global Navigation Satellite System – satelitní navigace (GPS, Galileo…).',
'RDS-TMC':'Radio Data System – Traffic Message Channel: dopravní informace vysílané rozhlasem do navigací.',
'ADR':'Evropská dohoda o přepravě nebezpečných věcí; oranžové tabulky na vozidlech.',
'MATLAB':'Výpočetní prostředí používané v laboratořích (Image Processing Toolbox).',
'HW':'Hardware – technické vybavení (kamera, osvětlení, výpočetní deska…).',
'AI':'Artificial Intelligence – umělá inteligence; v předmětu hlavně hluboké učení (neuronové sítě).',
'PC':'Personal Computer – osobní počítač.',
'CPU':'Central Processing Unit – procesor počítače.',
'USB':'Universal Serial Bus – sériová sběrnice; USB 2.0 480 Mbit/s bez DMA, USB 3.0 5 Gbit/s s DMA, kabel do 5 m.',
'FireWire':'IEEE 1394 – sériová sběrnice s DMA, 400/800 Mbit/s, kabel do 4,5 m.',
'CoaXPress':'Rozhraní kamer po koaxiálním kabelu: 6,25 Gbit/s na kabel, desítky metrů, napájení po koaxu.',
'TCP/IP':'Sada síťových protokolů internetu; u GigE kamer zatěžuje procesor (protokolový zásobník).',
'RS-232':'Sériová linka (COM port); v úloze 5 jí MATLAB ovládá objektiv přes modul Canon EF.',
'CRC':'Cyclic Redundancy Check – kontrolní součet pro ověření přenesených dat.',
'LF CR':'Line Feed + Carriage Return (0x0A 0x0D) – znaky konce řádku; v úloze 10 potvrzují příkaz.',
'SNR':'Signal-to-Noise Ratio – poměr signálu a šumu, obvykle v dB.',
'PAL':'Analogová televizní norma (Evropa): 625 řádků, 25 snímků/s prokládaně (půlsnímky).',
'CCIR':'Černobílá varianta analogové televizní normy (Evropa), obdoba PAL.',
'TV':'Televizní (norma, signál).',
'JPEG':'Formát komprese statického obrazu: transformace (DCT) a kvantování vysokých frekvencí.',
'H.264':'Kodek videa (AVC): odstraňuje prostorovou i časovou redundanci; nástupce MPEG-4.',
'MPEG-4':'Standard komprese videa (MPEG-4 Part 2), předchůdce H.264.',
'MPEG-2':'Starší standard komprese videa (DVD, digitální televize).',
'DaVinci':'Řada procesorů Texas Instruments pro zpracování videa (DSP + ARM); v úloze 4 deska DM6446.',
'DM6446':'TI TMS320DM6446 – dvoujádro DSP C64x+ 600 MHz (8 jednotek, VLIW) + ARM9 300 MHz s HW jednotkami pro video.',
'C64x':'Řada signálových procesorů Texas Instruments (VLIW, 8 výpočetních jednotek).',
'ARM9':'Rodina úsporných procesorových jader ARM; v DM6446 řídí systém (Linux), výpočty dělá DSP.',
'PuTTY':'Terminálový program pro připojení přes telnet, SSH nebo sériovou linku.',
'UAMT':'Ústav automatizace a měřicí techniky FEKT VUT.',
'EM':'Elektromagnetické (záření, vlna).',
'CIE':'Mezinárodní komise pro osvětlení; definuje standardního pozorovatele, barevné prostory a CIE diagram (gamut).',
'ITU-R BT.601':'Norma pro digitální video: mimo jiné koeficienty převodu RGB → YCbCr.',
'CbCr':'Dvě barevné (chrominanční) složky modelu YCbCr bez jasu Y: Cb ~ modrá − jas, Cr ~ červená − jas. Rovina CbCr se používá pro barevné modely, např. kůže.',
'HS':'Složky Hue (odstín) a Saturation (sytost) modelu HSV bez jasu V – rovina pro barevné modely nezávislé na osvětlení.',
'GPS':'Global Positioning System – americký satelitní navigační systém (jeden z GNSS).',
'GNSS/CN':'Mýtný systém: poloha ze satelitní navigace (GNSS), přenos dat mobilní sítí (Cellular Network).',
'LSVA':'Švýcarský výkonový mýtný systém těžkých vozidel: DSRC + GNSS + digitální tachograf.',
'HCCB':'High Capacity Color Barcode – barevný maticový kód (Microsoft Tag).',
'AC':'Alternating Current – střídavý proud; žárovka na AC mírně bliká s dvojnásobkem síťové frekvence.',
'VF':'Vysoká frekvence – zářivka buzená VF předřadníkem bliká mimo rozsah snímání.',
'LD':'Low Dispersion – nízkodisperzní sklo, omezuje chromatickou aberaci.',
'C/CS-mount':'Standardní závity objektivů průmyslových kamer (1″ závit; liší se vzdáleností dosedací plochy od snímače: 17,5 mm vs. 12,5 mm).',
'M42':'Závit objektivů M42×1 (starší fotografické objektivy).',
'TS-E':'Canon Tilt-Shift – objektiv s posuvem a náklonem optiky (korekce perspektivy, naklonění roviny ostrosti).',
'Canon EF':'Bajonet objektivů Canon s elektronickým řízením clony a ostření; v úloze 5 modul, který ho ovládá po sériové lince.',
'USB4000':'Spektrometr Ocean Optics USB4000, rozsah 200–1100 nm (úloha 1).',
'GFTB 100':'Přístroj Greisinger na měření teploty, vlhkosti a tlaku okolí (úloha 3).',
'3CCD':'Barevná kamera se třemi CCD čipy a hranolem, který rozdělí světlo na R, G, B – plné barevné rozlišení bez interpolace.',
'SE':'Strukturní element – malá množina bodů (čtverec, disk…), kterou morfologická operace posouvá po obraze.',
'LUT':'Look-Up Table – vyhledávací tabulka (u zobecněné HT relativní polohy bodů hranice vůči referenčnímu bodu).',
'HT':'Houghova transformace.',
'RHT':'Randomized Hough Transform – Houghova transformace s náhodným výběrem bodů (rychlejší).',
'RMS':'Root Mean Square – odmocnina ze střední kvadratické odchylky.',
'FT':'Fourierova transformace – rozklad signálu (obrazu) na frekvence.',
'DFT':'Diskrétní Fourierova transformace.',
'DCT':'Diskrétní kosinová transformace (základ JPEG).',
'CT':'Computed Tomography – výpočetní tomografie; řez se rekonstruuje z rentgenových projekcí (inverzní Radonova transformace).',
'SURF':'Speeded-Up Robust Features – rychlejší obdoba SIFT (detektor a deskriptor významných bodů).',
'ORB':'Oriented FAST and Rotated BRIEF – rychlý binární detektor a deskriptor významných bodů.',
'BRISK':'Binary Robust Invariant Scalable Keypoints – binární deskriptor významných bodů.',
'SfM':'Structure from Motion – rekonstrukce 3D a polohy kamery ze snímků z různých míst.',
'NURBS':'Non-Uniform Rational B-Spline – racionální spline křivky a plochy pro přesný popis tvaru.',
'AlexNet':'Konvoluční síť (2012), která odstartovala hluboké učení v klasifikaci obrazu.',
'VGG':'Konvoluční síť s mnoha vrstvami malých jader 3×3 (Oxford).',
'ResNet':'Hluboká konvoluční síť s reziduálními (přeskakujícími) spoji.',
'SegNet':'Síť enkodér–dekodér pro sémantickou segmentaci.',
'U-Net':'Síť enkodér–dekodér s přeskakujícími spoji pro sémantickou segmentaci (původně medicínské snímky).',
'AdaBoost':'Adaptive Boosting – spojí mnoho slabých klasifikátorů do silného; váží chybně klasifikované vzory.',
'C4.5':'Rozšíření algoritmu ID3 pro rozhodovací stromy (spojité příznaky, prořezávání).',
'AND':'Logický součin – výsledek 1, jen když platí obě podmínky (průnik masek).',
'OR':'Logický součet – výsledek 1, když platí aspoň jedna podmínka (sjednocení masek).'
};
/* Czech terms; several grammatical forms share one definition (the glossary matches whole words exactly) */
{const G=Studovna.glossary,A=(def,...keys)=>keys.forEach(k=>G[k]=def);
A('Senzor IR záření: dopadající záření ohřeje absorpční vrstvu a změní odpor teplotně závislého meandru. Matice mikrobolometrů tvoří čip termokamery.','Bolometr','bolometr','bolometry','bolometrů','bolometrem','mikrobolometry','mikrobolometrů');
A('Emisivita ε (0–1) – kolik povrch vyzařuje proti černému tělesu se stejnou teplotou. Kůže ~0,98, lesklé kovy málo (odrážejí okolí).','emisivita','Emisivita','emisivitu','emisivitou','emisivity');
A('Látka, která pohlcené (obvykle UV nebo modré) světlo vyzáří s delší vlnovou délkou; v zářivkách a bílých LED.','luminofor','luminofory','luminoforů','luminoforu','luminoforem');
A('Vyzařování světla látkou po dodání energie (ne teplem). Fluorescence = odezní hned po buzení, fosforescence = dosvit.','luminiscence','Luminiscence','fluorescence','Fluorescence');
A('Obor zkoumající spektrum záření a jeho interakci s látkou; optická spektroskopie 10–1000 nm (UV, VIS, IR).','spektroskopie','Spektroskopie');
A('Podíl prošlého a dopadajícího záření v závislosti na vlnové délce: T = (S − D)/(R − D).','transmitance','Transmitance','transmitanci');
A('Šířka píku spektra v polovině jeho výšky.','pološířka','Pološířka','pološířkou','pološířku');
A('Měření skutečné energie záření (W, W/sr, W/m²).','Radiometrie','radiometrie');
A('Měření světla vážené citlivostí lidského oka (cd, lm, lx).','Fotometrie','fotometrie');
A('Při ubývání světla převládnou tyčinky; oko je citlivější na modrou a slábne vnímání barev.','Purkyňův');
A('Světlocitlivé buňky sítnice pro jas (citlivější, nerozlišují barvy, ~130 mil.).','tyčinky');
A('Světlocitlivé buňky sítnice pro barvy, tři typy (červená, zelená, modrá), ~7 mil.','čípky','Čípky');
A('Gama korekce: nelineární převod jasu z lineární odezvy snímače na vjem oka (a zobrazovače).','gama');
A('Nastavení zesílení barevných kanálů podle bílého nebo šedého vzoru, aby neutrální barvy vyšly šedé při daném světle.','vyvážení bílé','Vyvážení bílé');
A('Rozptylná (matná) deska za zdrojem světla; dá rovnoměrně svítící plochu pro zadní osvětlení.','matnice','matnicí');
A('Tmavnutí okrajů a rohů snímku (optická vlastnost objektivu, mechanické zaclonění, mikročočky čipu).','vinětace','Vinětace','vinětaci');
A('Různé vlnové délky se lámou různě, na hranách vznikají barevné lemy.','aberace','Chromatická aberace');
A('Clona v ohnisku propustí jen paprsky rovnoběžné s osou → velikost obrazu nezávisí na vzdálenosti (rovnoběžné promítání).','telecentrický','Telecentrický','telecentrické','telecentrického','telecentrickým');
A('Při naklonění snímače vůči objektivu je ostrá šikmá rovina (rovina předmětu, objektivu a snímače se protínají v jedné přímce).','Scheimpflug');
A('Drobné čočky nad pixely čipu, soustředí světlo na citlivou plochu (fill factor ~100 %).','mikročočkám','mikročočky');
A('Podíl světlocitlivé plochy pixelu na jeho celkové ploše.','Fill factor','fill factor');
A('Přetečení náboje přesvíceného pixelu do sousedních (světlé pruhy, typicky u CCD).','blooming');
A('Všechny pixely se exponují ve stejném okamžiku; rychle pohyblivé objekty nejsou zkosené.','global shutter','Global shutter');
A('Řádky se exponují postupně; rychle se pohybující objekty jsou zkosené nebo deformované.','rolling shutter','Rolling shutter');
A('Mozaika barevných filtrů RGGB nad pixely; chybějící barevné složky se dopočítají (demozaikování).','Bayerova','Bayerově','Bayerovy','Bayerovou');
A('Dopočítání chybějících barevných složek každého pixelu z barevných sousedů (Bayerova maska).','demozaikování');
A('Převod spojité hodnoty (jasu) na konečný počet úrovní (8 bit = 256).','kvantování','Kvantování');
A('Falešný vzor, když je detail jemnější než dva pixely (porušen vzorkovací teorém).','moaré','alias','aliasing');
A('Karta v PC, která digitalizuje analogový signál kamery nebo přijímá data z rychlého rozhraní.','frame grabber');
A('Každý výstupní pixel = vážený součet okolí vstupního pixelu (váhy = jádro, maska); základ lineárních filtrů.','konvoluce','konvolucí','Konvoluce');
A('Prostřední hodnota z uspořádané posloupnosti; mediánový filtr odstraní impulsní šum a zachová hrany.','medián','Medián','mediánem','mediánový','mediánového');
A('Součet druhých derivací jasu; hrana = průchod nulou, jedna maska pro všechny směry, citlivý na šum.','Laplacián','Laplaciánu','Laplaciánem');
A('Maska 3×3 aproximující první derivaci (gradient) se zvýšenou váhou středu; směrová.','Sobel','Sobelem','Sobelův');
A('Maska 3×3 pro první derivaci (jako Sobel, ale bez zvýšené váhy středu).','Prewittová','Prewittové');
A('Gauss → gradient → ztenčení na lokální maxima → prahování s hysterezí.','Canny','Cannyho');
A('Dva prahy: nad horním hrana hned, pod dolním nikdy, mezi nimi jen sousedí-li s uznanou hranou.','hystereze','hysterezí');
A('Automatický práh, který maximalizuje rozptyl mezi třídami (pozadí, objekt).','Otsu','Otsuův','Otsuovy','Otsuova');
A('Morfologická operace, která objekt zvětší o strukturní element (zaplní díry, spojí blízké části).','dilatace','Dilatace','dilatací');
A('Morfologická operace, která objekt zmenší o strukturní element (zmizí objekty menší než SE).','eroze','Eroze','erozí');
A('Segmentace zaplavováním „terénu“ jasu z lokálních minim; hranice = hráze mezi povodími.','watershed','Watershed');
A('Posouvá každý vzor do lokálního maxima hustoty v okně; vzory se stejným cílem tvoří shluk.','Mean-shift');
A('Rozdělí vzory do K shluků střídáním: přiřazení k nejbližšímu středu, přepočet středů.','K-means');
A('Rozdělení prostoru na oblasti, kde je daný střed nejbližší.','Voroného');
A('Samoorganizující se neuronová síť, učení bez učitele soutěží neuronů.','Kohonenova');
A('Jak často se v obraze vyskytují dvojice jasů v daném vzájemném posunu; základ Haralickových texturních příznaků.','kookurenční');
A('Texturní příznaky z kookurenční matice: energie, entropie, kontrast, homogenita, korelace.','Haralickovy');
A('Sinusovka modulovaná Gaussovkou; banka filtrů různých směrů a frekvencí popisuje texturu.','Gáborovy');
A('Integrály obrazu podél přímek pod různými úhly (projekce); soubor projekcí = sinogram.','Radonova','Radonovu','sinogram');
A('Pole sčítacích buněk v prostoru parametrů (Houghova transformace); maximum = nalezený tvar.','akumulátor','akumulátoru','Akumulátor');
A('Posun obrazu téhož bodu mezi dvěma snímky; ve stereu p = x′ − x″, Z = f·b/p.','paralaxa','Paralaxa','paralaxy','paralaxu','disparita','disparity');
A('Vzdálenost mezi dvěma pohledy (laser–kamera, kamera–kamera); větší báze = přesnější měření hloubky.','báze','Báze','bázi');
A('Vzdálenost středu promítání od snímače vyjádřená v pixelech (f / velikost pixelu).','zobrazovací konstanta','zobrazovací konstanty','zobrazovací konstantu');
A('Bod z jednoho snímku leží ve druhém snímku na epipolární přímce; hledání korespondence se zúží na 1D.','epipolární','Epipolární','epipolárními','epipolární přímce');
A('Popisuje epipolární geometrii dvou kamer: x_Rᵀ F x_L = 0.','fundamentální');
A('Geometrická transformace snímku do pohledu z jiného směru (např. stereo snímky s korespondencemi ve stejných řádcích).','rektifikace','Rektifikace','rektifikaci');
A('Změna tvaru obrazu podle dvojic odpovídajících si bodů („obraz na gumě“).','warping','Warping');
A('Plynulý přechod mezi dvěma obrazy: postupný warping obou a prolínání.','morphing','Morphing');
A('Bod (x, y) zapsaný jako (wx, wy, w); projektivní transformace jsou pak násobením maticí.','Homogenní souřadnice','homogenní souřadnice','homogenních souřadnicích','homogenních souřadnic');
A('Zobrazení rovina → rovina včetně perspektivy; matice 3×3, 8 parametrů, 4 body.','projektivní','Projektivní');
A('Jas z lineární interpolace čtyř sousedních pixelů (v x a pak v y).','bilineární','Bilineární');
A('Jas z 4×4 sousedních pixelů kubickými polynomy; hladší než bilineární.','bikubická');
A('Pseudoinverze B⁺ = (BᵀB)⁻¹Bᵀ dává řešení přeurčené soustavy metodou nejmenších čtverců.','pseudoinverzní','pseudoinverze');
A('Reprezentant třídy v příznakovém prostoru (vzor); klasifikace podle nejmenší vzdálenosti od etalonu.','etalon','etalony','etalonu','Etalon','etalonů','etalonem');
A('Obvod²/plocha; nejmenší má kruh (4π ≈ 12,6), čím protáhlejší nebo členitější tvar, tím větší.','kompaktnost','Kompaktnost');
A('Plocha objektu / plocha jeho konvexního obalu; 1 = konvexní tvar.','konvexnost','Konvexnost');
A('Excentricita elipsy se stejnými momenty 2. řádu jako objekt; 0 = kruh, → 1 = úsečka.','výstřednost','Výstřednost');
A('Počet souvislých částí objektu minus počet děr; topologický invariant.','Eulerovo');
A('Hranice zapsaná jako posloupnost směrů 0–7 (8-okolí) nebo 0–3 (4-okolí).','Freemanův','Freemanovým','řetězový','Řetězový','řetězovým');
A('Kombinace normovaných centrálních momentů nezávislé na posunu, měřítku a otočení.','invarianty','invariantů');
A('Klasifikátor se naučí i šum trénovacích dat a na nových datech je horší.','Přetrénování','přetrénování','overfitting');
A('Klasifikace do dvou tříd (ano / ne).','dichotomická','dichotomické');
A('Přes malý výřez nelze určit skutečný směr pohybu, vidíme jen složku kolmou na hranu.','aperturní','aperturním');
A('Měření z interference předmětové a referenční vlny; přesnost zlomků vlnové délky, jednoznačná jen v rozsahu λ/2.','interferometrie','Interferometrie');
A('Zrnitý vzor vznikající interferencí koherentního (laserového) světla odraženého od drsného povrchu.','speckle');
A('Geodetický přístroj pro přesné měření vodorovných a svislých úhlů.','teodolity','Teodolity','teodolitů','teodolit');
A('Objemový element 3D mřížky (obdoba pixelu).','voxely','voxel','voxelů');
A('Rekurzivní dělení prostoru na 8 krychlí, jen kde je potřeba; úsporná objemová reprezentace.','oktalové','oktalový');
A('Spojení telekomunikací, informatiky a dopravního inženýrství pro řízení a sledování dopravy.','telematika','Telematika','telematiky');
A('Maximum vyzařování černého tělesa λmax = b/T, b ≈ 2,898·10⁻³ m·K.','Wienův');
A('Spektrum vyzařování černého tělesa v závislosti na teplotě.','Planckův','Plancka');
A('Restaurace obrazu minimalizující střední kvadratickou chybu při známé statistice šumu.','Wienerův');
A('Harrisův detektor rohů: odezva R = det M − k(tr M)² ze strukturního tenzoru; R ≫ 0 roh, R < 0 hrana.','Harrisův','Harrisova','Harrisovu','Harris');
A('Mahalanobisova vzdálenost √((X − V)ᵀ Σ⁻¹ (X − V)) – zohlední rozptyl a korelaci příznaků.','Mahalanobisova','Mahalanobisovou','Mahalanobis');
A('Jádrová (kernel) PCA – PCA po nelineární transformaci příznaků; oddělí i nelineárně uspořádané třídy.','jádrová','kernel PCA');
A('Potlačení nemaxim (non-maximum suppression) – v Cannyho detektoru ponechá jen lokální maxima gradientu ve směru gradientu (hrana šířky 1 px).','NMS');
A('Nyquistova frekvence = polovina vzorkovací frekvence; vyšší frekvence se při vzorkování přeloží (aliasing).','Nyquist','Nyquistova');
A('Run-Length Encoding – bezeztrátové kódování délek běhů stejných hodnot.','RLE');
A('Huffmanovo kódování – bezeztrátové; častější symboly dostanou kratší kód.','Huffman');
A('Diskrétní vlnková (wavelet) transformace – lokalizace v prostoru i frekvenci; JPEG 2000.','DWT');
A('Snímek v MPEG/H.264: I = kódovaný samostatně, P = předpověď z předchozího, B = obousměrná předpověď.','I-snímek','P-snímek','B-snímek','I-snímky','P-snímky','B-snímky');
A('Strukturní tenzor (autokorelační matice) – součty Ix², IxIy, Iy² v okně; vlastní čísla říkají, jak se mění jas ve dvou hlavních směrech.','strukturní tenzor','Strukturní tenzor','strukturního tenzoru');
A('Tref či miň (hit-or-miss) – morfologické hledání přesné konfigurace pixelů: (A ⊖ B₁) ∩ (Aᶜ ⊖ B₂).','hit-or-miss','Tref či miň','tref či miň');
A('Airyho disk – obraz bodu rozmazaný ohybem na kruhovém otvoru clony.','Airyho');
A('Spojka – čočka uprostřed tlustší, f > 0 (sbíhavá).','spojka','spojky','Spojky','spojku');
A('Rozptylka – čočka uprostřed tenčí, f < 0 (rozbíhavá).','rozptylka','rozptylky','Rozptylky','rozptylku');
}
