/* MPC-POV – drill questions.
   add(topic, lab topic 0/1, weight, guide anchor, ()=>question); building blocks: engine/drill-api.js */
{
const {R,pick,shuf,sample,uniq,fmt,esc,S,SA,M,TF,MT,OR,NU,cls,tfPool,svg,add,topics,sections}=Studovna.drill;

/* topics (drill filter buttons) */
topics({uvod:'Základy',svetlo:'Světlo · filtry',ir:'Termovize',optika:'Optika · ostření',snimace:'Snímače · HW',predzpr:'Předzpracování',segm:'Segmentace',mereni:'Měření · Hough',tri:'Triangulace · stereo',popis:'Popis',klas:'Klasifikace',pohyb:'Pohyb',ocr:'OCR · doprava'});

/* guide anchor names for the “Výklad v příručce” link */
sections({pojmy:'Zpracování obrazu × počítačové × strojové vidění',cocky:'Typy čoček',aliasing:'Aliasing',transformace:'Transformace a komprese',"konvoluce-rucne":'Ruční výpočet konvoluce',harris:'Harrisův detektor rohů',"histogram-deskriptory":'Deskriptory histogramu',metriky:'Metriky vzdálenosti',retezec:'Co je počítačové vidění',vetve:'Tradiční řetězec vs. AI',svetlo:'Světlo, spektrum, filtry',fwhm:'Dominantní λ, FWHM, asymetrie',zdroje:'Zdroje světla',filtry:'Filtry',detektory:'Oko vs. křemík',ir:'Termovize',emisivita:'Emisivita',kuze:'Detekce kůže',fuze:'Fúze dat',osvetleni:'Osvětlení','reflexe-transmise':'Reflexní vs. transmisní metoda',geometrie:'Geometrie osvětlení',optika:'Optika',cocka:'Zobrazovací rovnice',clona:'Clona a hloubka ostrosti',objektivy:'Typy objektivů',ostreni:'Automatické ostření',snimace:'Snímače','ccd-cmos':'CCD vs. CMOS',bayer:'Bayerova maska',digitalizace:'Digitalizace',rozhrani:'Rozhraní kamer',hw:'HW zpracování a komprese',predzpr:'Předzpracování',sum:'Šum a zkreslení',jas:'Jasové transformace',filtrace:'Filtry a hrany',konvoluce:'Konvoluce a vyhlazování',hrany:'Detekce hran',geom:'Geometrické transformace',morfologie:'Morfologie',segmentace:'Segmentace',prahovani:'Prahování',hranice:'Hranové metody',oblasti:'Oblasti a shlukování',indexace:'Indexace oblastí',defekt:'Defektoskopie',lokalizace:'Lokalizace osy láhve',mereni:'Měření v rovině',meritko:'Kalibrace měřítka',zkresleni:'Zkreslení',homogenni:'Homogenní souřadnice',subpixel:'Subpixelové měření',hough:'Houghova transformace','hough-primka':'Hough – přímky','hough-kruznice':'Hough – kružnice',triangulace:'Aktivní triangulace','tri-geometrie':'Geometrie triangulace','kalibrace-mnc':'Kalibrace nejmenšími čtverci',stereo:'Stereo','stereo-vzorce':'Stereo – vzorce','stereo-obecne':'Epipolární geometrie',metody3d:'Přehled 3D metod',popis:'Popis objektů',radiometricke:'Radiometrické deskriptory',hranicni:'Deskriptory hranice',fotometricke:'Fotometrické deskriptory a momenty',klasifikace:'Klasifikace',linearni:'Lineární klasifikátor',bayes:'Bayesův klasifikátor',boosting:'AdaBoost, PCA, Markov',pohyb:'Analýza pohybu',rozdilove:'Rozdílové snímky a model pozadí',optickytok:'Optický tok',useky:'Úsekové měření rychlosti',ocr:'OCR','ocr-postup':'Postup OCR',carove:'Čárové kódy',doprava:'Dopravní aplikace',usekove:'Úsekové měření a nejistota',hustota:'Hustota provozu a mýtné'});

/* ---------- INTRO ---------- */
add('uvod',0,1,'retezec',()=>tfPool([
 ['Počítačová grafika vytváří obraz z popisu objektů, počítačové vidění získává popis z obrazu.',true,'Přesně opačné směry; na pomezí je rozšířená realita.'],
 ['Data v počítačovém vidění jsou obvykle bez šumu.',false,'Bez šumu jsou data v grafice; obraz skutečného světa je zatížen šumem a zkreslením.'],
 ['Tradiční řetězec zpracování je lépe interpretovatelný než hluboká neuronová síť.',true,'Každý krok navrhl člověk – je 100% transparentní; síť je „černá skříňka“.'],
 ['Hluboké učení potřebuje menší trénovací dataset než tradiční řetězec.',false,'Naopak – AI větev je silně závislá na velkém datasetu.']]));
add('uvod',0,1,'retezec',()=>{const w=pick([320,512,640,1024,1280]),h=w*3/4|0,c=pick([1,3]),f=pick([10,25,30]);const B=w*h*c,v=B*f/1048576;
 return NU(`Kolik MB/s dat proteče z kamery ${w} × ${h} px, ${c===1?'šedotónové 8 bit':'barevné 3 × 8 bit'}, ${f} snímků/s? (1 MB = 1024 × 1024 B)`,+v.toFixed(2),Math.max(.05,v*.02),'MB/s',`${w}·${h}·${c} B = ${fmt(B/1024,0)} kB na snímek; × ${f} = ${fmt(v,2)} MB/s.`)});

/* ---------- LIGHT ---------- */
add('svetlo',1,2,'fwhm',()=>{const c=400+R(300),a=5+R(25),b=5+R(25),as=(a-b)/Math.min(a,b);const k=pick(['fw','as','dom']);
 if(k==='fw')return NU(`Pík spektra má maximum v ${c} nm. V polovině výšky je levý okraj ${c-a} nm a pravý ${c+b} nm. Jaká je pološířka (FWHM)?`,a+b,.5,'nm',`FWHM = ${c+b} − ${c-a} = ${a+b} nm.`);
 if(k==='as')return NU(`Pík spektra má maximum v ${c} nm, v polovině výšky okraje ${c-a} nm a ${c+b} nm. Spočítej relativní asymetrii (a − b)/min(a, b).`,+as.toFixed(3),.01,'',`a = ${a}, b = ${b} → (${a} − ${b})/${Math.min(a,b)} = ${fmt(as,3)}.`);
 return S('Co je dominantní vlnová délka zdroje?','vlnová délka, kde má emisní spektrum maximum',['střed intervalu FWHM','průměrná vlnová délka spektra','vlnová délka, kde je spektrum nejširší','vlnová délka, na kterou je nejcitlivější oko'],'Dominantní λ = poloha globálního (lokálního) maxima spektra.')});
add('svetlo',1,1,'svetlo',()=>S('Jaký je přibližný rozsah viditelného spektra?','380–780 nm',['10–1000 nm','200–1100 nm','555–900 nm','780–1400 nm'],'VIS ≈ 380–780 nm; 10–1000 nm je rozsah optické spektroskopie, 200–1100 nm rozsah spektrometru USB4000.'));
add('svetlo',1,2,'filtry',()=>pick([
 ()=>S('Který filtr sníží amplitudu všech spektrálních složek, ale zachová tvar spektra?','šedý (neutrální, ND) filtr',['červený filtr','IR-cut filtr','pásmová propust','polarizační filtr'],'ND filtr tlumí všechny vlnové délky stejně.'),
 ()=>S('Barevný vzor snímáš přes červený filtr. Jak vyjde červená plocha vůči bílé?','skoro stejně světlá – splyne s bílou',['výrazně tmavší než bílá','černá','zelená','nezmění se nic, filtr ovlivní jen jas'],'Filtr propustí červenou: červená i bílá dají stejné množství světla, doplňkové barvy (azurová, zelená, modrá) ztmavnou.'),
 ()=>OR('Seřaď kroky měření transmitance filtru spektrometrem.',['uložit spektrum za tmy','uložit spektrum referenčního zdroje bez filtru','vložit filtr a změřit spektrum','spočítat T = (S − D)/(R − D)'],'Tma odstraní offset detektoru, reference normuje zdroj.'),
 ()=>M('Které tvrzení o filtrech platí?',['Výsledná propustnost dvou filtrů za sebou je součin propustností.','IR-cut filtr se používá u barevných kamer, protože křemík je citlivý v IR.','Polarizační filtr může potlačit odlesky.'],['Šedý filtr změní tvar spektra.','Zachycené světlo se ve filtru mění na jinou vlnovou délku.'],'Absorbované světlo se ve filtru mění v teplo.')])());
add('svetlo',1,1,'detektory',()=>MT('Přiřaď detektoru maximum spektrální citlivosti.',[['lidské oko ve dne','~555 nm'],['lidské oko v noci (tyčinky)','~507 nm'],['křemíkový snímač (CCD/CMOS)','~900 nm']],'Křemík je citlivý v blízkém IR, proto IR-cut filtr; oko má fotopickou a skotopickou křivku.'));
add('svetlo',0,1,'zdroje',()=>{const T=pick([300,310,1000,3200,5800]),l=2.898e-3/T;return NU(`Wienův zákon: kde má maximum vyzařování černé těleso o teplotě ${T} K? (b = 2,898·10⁻³ m·K, výsledek v µm)`,+(l*1e6).toFixed(3),.02*l*1e6,'µm',`λmax = b/T = ${fmt(l*1e6,3)} µm.`)});
add('svetlo',0,1,'zdroje',()=>{const I=pick([10,33,50,100]),b=pick([20,40,60,90]),sr=2*Math.PI*(1-Math.cos(b*Math.PI/360));return NU(`Zdroj má svítivost ${I} cd do kužele s vrcholovým úhlem ${b}°. Jaký je světelný tok? (Φ = I·2π(1 − cos β/2))`,+(I*sr).toFixed(2),Math.max(.05,I*sr*.02),'lm',`${I} · ${fmt(sr,3)} sr = ${fmt(I*sr,2)} lm.`)});
add('svetlo',0,1,'zdroje',()=>cls([['Sodíková výbojka','0 % – vše oranžové'],['Klasická žárovka','~95 %'],['Zářivka, horší LED','~80 %']],['0 % – vše oranžové','~95 %','~80 %'],x=>`Jaké má podání barev (CRI) zdroj: <i>${x}</i>?`,p=>`${p[0]} → ${p[1]}`));

/* ---------- THERMAL ---------- */
add('ir',1,2,'ir',()=>pick([
 ()=>S('Na jakém principu funguje bolometr termokamery?','záření ohřeje vrstvu a mění se odpor teplotně závislého meandru',['dopadající fotony uvolní elektrony jako v CCD','měří se fázový posun odraženého světla','termočlánek generuje napětí podle rozdílu teplot okolí','měří se doba letu IR pulzu'],'Bolometr = pyrometrie: celkový vyzářený výkon → ohřátí → změna odporu.'),
 ()=>TF('Lesklý kov s emisivitou 0,1 změřený s nastavenou emisivitou 0,95 vyjde termokameře výrazně chladnější než ve skutečnosti (je-li teplejší než okolí).',true,'Vyzařuje málo a odráží okolí; kamera s ε = 0,95 předpokládá, že vše přijaté je vlastní záření.'),
 ()=>M('Co je potřeba v termokameře nastavit pro správné měření teploty?',['emisivitu povrchu','odraženou (okolní) teplotu','vzdálenost a vlhkost'],['clonové číslo','vyvážení bílé','gama korekci'],'Atmosféra tlumí, povrch s ε < 1 odráží okolí.')])());
add('ir',1,2,'kuze',()=>pick([
 ()=>S('Proč se kůže ve viditelném spektru často segmentuje v YCbCr nebo HSV, ne v RGB?','oddělí jas od barvy, takže model je méně závislý na osvětlení',['RGB nemá dost bitů','YCbCr má vyšší rozlišení','v RGB nejde prahovat','HSV je rychlejší pro kameru'],'Jasová složka (Y, V) se zanedbá a pracuje se jen s barvou (CbCr, HS).'),
 ()=>MT('Přiřaď typ modelu barvy kůže.',[['průměrný model z databáze snímků','fixní model'],['začne minimálním modelem a upravuje ho růstem oblastí','adaptivní model'],['2D histogram proložený Gaussovou funkcí','pravděpodobnostní model']],''),
 ()=>M('Co je potřeba řešit při fúzi IR a VIS snímků?',['rozdílné rozlišení','rozdílné zorné pole','paralaxu (kamery nejsou v jednom bodě)'],['rozdílnou ohniskovou vzdálenost v Hough prostoru','Bayerovu masku termokamery'],'Pak masky spojit logickými operacemi (AND/OR).')])());

/* ---------- OPTICS ---------- */
add('optika',1,3,'cocka',()=>{const k=pick(['v','f','Z']);const f=pick([8,12,16,25,35,50]),u=f*(1.5+R(30)/4);const v=1/(1/f-1/u);
 if(k==='v')return NU(`Objektiv s ohniskem f = ${f} mm, objekt ve vzdálenosti u = ${fmt(u,1)} mm. Kde vznikne obraz (v)?`,+v.toFixed(2),Math.max(.05,v*.01),'mm',`1/v = 1/f − 1/u → v = ${fmt(v,2)} mm.`);
 if(k==='Z')return NU(`f = ${f} mm, u = ${fmt(u,1)} mm. Jaké je příčné zvětšení Z = v/u?`,+(v/u).toFixed(3),Math.max(.002,v/u*.02),'',`v = ${fmt(v,2)} mm, Z = ${fmt(v/u,3)}.`);
 const U=pick([200,300,500,1000]),Zt=pick([.02,.05,.1,.2]);const fr=U*Zt/(Zt+1);return NU(`Objekt je ${U} mm od objektivu a potřebuješ zvětšení Z = ${String(Zt).replace('.',',')}. Jaké ohnisko? (f = uZ/(Z+1))`,+fr.toFixed(2),Math.max(.05,fr*.01),'mm',`f = ${U}·${String(Zt).replace('.',',')}/${String(Zt+1).replace('.',',')} = ${fmt(fr,2)} mm.`)});
add('optika',1,2,'clona',()=>pick([
 ()=>{const st=[1,1.4,2,2.8,4,5.6,8,11,16,22],i=R(6),n=1+R(3);return NU(`Kolikrát méně světla projde při cloně ${String(st[i+n]).replace('.',',')} než při cloně ${String(st[i]).replace('.',',')}?`,2**n,.01,'×',`${n} kroky řady → 2^${n} = ${2**n}×.`)},
 ()=>{const f=pick([25,35,50,85]),d=pick([12.5,17.9,25]);return NU(`Objektiv f = ${f} mm má vstupní otvor d = ${String(d).replace('.',',')} mm. Jaké je clonové číslo?`,+(f/d).toFixed(2),.05,'',`z = f/d = ${fmt(f/d,2)}.`)},
 ()=>S('Jak se změní hloubka ostrosti, když clonu zavřeš (z 2,8 na 11)?','zvětší se',['zmenší se','nezmění se','závisí jen na ohnisku','zmizí úplně'],'Menší otvor = užší svazek paprsků = menší rozptylový kroužek mimo rovinu ostrosti.'),
 ()=>OR('Seřaď clonová čísla od největšího otvoru po nejmenší.',['1,4','2','2,8','4','5,6','8'],'Větší clonové číslo = menší otvor.')])());
add('optika',1,2,'ostreni',()=>pick([
 ()=>S('Na jakém principu funguje pasivní (kontrastní) automatické ostření?','hledá polohu ostření s maximálním kritériem ostrosti (kontrastem hran)',['změří vzdálenost IR paprskem','měří dobu letu ultrazvuku','z ohniskové vzdálenosti a velikosti čipu','z fázového posunu modulovaného světla'],'Aktivní AF vzdálenost měří, pasivní hledá maximum ostrosti v obraze.'),
 ()=>M('Která kritéria jsou vhodná jako míra ostrosti snímku?',['energie gradientu','součet |Laplaciánu|','rozptyl jasu'],['průměrný jas','počet pixelů nad prahem 128','minimum jasu'],'Rozostření ubírá vysoké frekvence – kritérium musí měřit „množství hran“.'),
 ()=>OR('Seřaď kroky automatického ostření z úlohy 5.',['otevřít sériový port','nastavit ostření na další polohu (lfp)','pořídit snímek a spočítat kritérium ostrosti','najít maximum kritéria ve vektoru','nastavit ostření na nejostřejší polohu','zavřít port (delete)'],''),
 ()=>S('Co v úloze 5 znamená příkaz lfp0400 pro modul Canon EF?','nastavit ostření na maximum rozsahu (nekonečno)',['nastavit clonu na 4','posunout ostření o 400 kroků','nastavit ostření na 40 %','vypnout ostření'],'Rozsah 0000–0400, 0200 = polovina.')])());
add('optika',0,1,'objektivy',()=>pick([
 ()=>S('Proč je telecentrický objektiv vhodný pro měření rozměrů?','velikost obrazu nezávisí na vzdálenosti objektu (rovnoběžné promítání)',['má největší hloubku ostrosti ze všech objektivů','nemá žádné zkreslení barev','propustí nejvíc světla','umí automaticky ostřit'],'Clona v ohnisku propustí jen paprsky rovnoběžné s osou.'),
 ()=>MT('Přiřaď vadu objektivu k projevu.',[['soudkovité zkreslení','přímky na okrajích prohnuté ven'],['chromatická aberace','barevné lemy na hranách'],['vinětace','tmavší rohy snímku']],''),
 ()=>S('Čím se liší zoom od varifocal objektivu?','zoom drží zaostření při změně ohniska, varifocal se musí přeostřit',['zoom má pevné ohnisko','varifocal je vždy telecentrický','zoom nemá clonu','není v tom rozdíl'],'')])());

/* ---------- SENSORS & HW ---------- */
add('snimace',1,2,'ccd-cmos',()=>cls([['náboj se vysouvá přes celý čip do jednoho výstupu','CCD'],['přímé adresování – lze číst jen oblast zájmu','CMOS'],['typicky global shutter','CCD'],['procesor a kamera na jednom čipu (smart kamera)','CMOS'],['typicky rolling shutter','CMOS'],['nízký šum díky integraci náboje','CCD']],['CCD','CMOS'],x=>`Který snímač: <i>${x}</i>?`,p=>`${p[0]} → ${p[1]}`,{pm:.4}));
add('snimace',1,1,'ccd-cmos',()=>S('Rychle jedoucí auto natočené CMOS kamerou s rolling shutter má svislé hrany…','šikmé (zkosené)',['dvojité','rozmazané jen vodorovně a jinak rovné','barevně posunuté','zcela ostré a rovné'],'Řádky se exponují postupně, objekt se mezi nimi posune.'));
add('snimace',1,2,'bayer',()=>pick([
 ()=>NU('Kolik procent pixelů barevného snímače s Bayerovou maskou RGGB má zelený filtr?',50,.1,'%','Oko je na zelenou nejcitlivější a nese nejvíc jasové informace.'),
 ()=>S('Jak se v pixelu s červeným filtrem Bayerovy masky získá zelená složka?','interpolací ze 4 sousedních zelených pixelů (kříž)',['z diagonálních sousedů','nijak, zůstane 0','z modrého pixelu','z jasu Y'],'Modrá se tam bere z diagonálních sousedů.'),
 ()=>TF('Pro přesné měření se často volí černobílá kamera místo barevné s Bayerovou maskou.',true,'Plné rozlišení, vyšší citlivost, žádná interpolace.')])());
add('snimace',1,2,'hw',()=>pick([
 ()=>NU('DSP s 8 paralelními jednotkami na 600 MHz umí v každém taktu 8 MAC. Kolik milionů MAC za sekundu?',4800,1,'M/s','8 × 600 MHz = 4800 MMAC/s.'),
 ()=>S('Kdy bude datový tok enkodéru H.264 s proměnným bit rate nejmenší?','statická jednolitá scéna',['scéna s pohybem kamery','scéna s velkým šumem','scéna s mnoha detaily a pohybem','po zvýšení rozlišení'],'Komprese odstraní prostorovou i časovou redundanci; statická scéna jí má nejvíc.'),
 ()=>OR('Seřaď kroky komprese videa (H.264, MPEG-4).',['odstranění prostorové redundance uvnitř snímku','odstranění časové redundance mezi snímky'],'Nejprve jako JPEG, pak rozdíly mezi snímky.'),
 ()=>MT('Přiřaď zpracování obrazu jeho typickou vlastnost.',[['PC','snadné ladění a vizualizace'],['smart kamera','odpadá přenos dat, nejjednodušší úlohy'],['DSP / FPGA','výkon na míru, složité ladění']],''),
 ()=>MT('Přiřaď rozhraní kamery maximální délku kabelu.',[['USB 2.0','5 m'],['Camera Link','10 m'],['Gigabit Ethernet','100 m']],'')])());
add('snimace',0,1,'digitalizace',()=>S('Nejmenší detail, který chceš spolehlivě zachytit, by měl na snímači pokrýt aspoň…','2 pixely',['1 pixel','0,5 pixelu','10 pixelů','tolik pixelů, kolik je bitů A/D převodníku'],'Shannonův–Kotelnikovův teorém.'));

/* ---------- PREPROCESSING ---------- */
add('predzpr',0,2,'konvoluce',()=>pick([
 ()=>S('Obraz je zatížen šumem pepř a sůl. Který filtr ho odstraní a zachová hrany?','medián',['průměr 3×3','Gaussův filtr','Laplacián','Sobel'],'Medián je nelineární – izolovaný extrém nikdy nebude prostřední hodnotou.'),
 ()=>{const v=shuf([R(256),R(256),R(256),R(256),R(256),R(256),R(256),R(256),pick([0,255])]);const s=[...v].sort((a,b)=>a-b)[4],avg=v.reduce((a,b)=>a+b)/9;const k=pick(['med','avg']);
  return NU(`Okolí 3×3 má hodnoty ${v.join(', ')}. Jaký je výsledek ${k==='med'?'mediánového':'průměrovacího'} filtru?`,k==='med'?s:+avg.toFixed(1),k==='med'?.1:.2,'',k==='med'?`Seřazeno: ${[...v].sort((a,b)=>a-b).join(', ')} → prostřední ${s}.`:`Součet / 9 = ${fmt(avg,1)}.`)},
 ()=>TF('Průměrovací filtr vyhlazuje šum, ale rozmazává hrany.',true,''),
 ()=>S('Jak vybírá filtr s rotující maskou hodnotu pro výstupní pixel?','průměr té z 8 poloh masky, která má nejmenší rozptyl jasu',['medián všech 8 poloh','maximum z 8 poloh','průměr všech poloh','polohu s největším gradientem'],'Maska tak nepřekročí hranu a nerozmaže ji.')])());
add('predzpr',0,2,'hrany',()=>pick([
 ()=>MT('Přiřaď hranovému operátoru, co aproximuje.',[['Sobel','první derivaci (směrová maska)'],['Laplacián','druhou derivaci (jedna maska)'],['LoG','druhou derivaci po Gaussově vyhlazení']],''),
 ()=>OR('Seřaď kroky Cannyho detektoru hran.',['potlačení šumu Gaussovým filtrem','výpočet velikosti a směru gradientu','ztenčení – lokální maxima','prahování s hysterezí'],''),
 ()=>S('Který operátor je invariantní vůči rotaci (jedna maska pro všechny směry)?','Laplacián',['Sobel','Prewittové','Roberts','Kirsch'],'Ostatní jsou směrové a používají sadu natočených masek.'),
 ()=>M('Jaká jsou kritéria kvality hranového detektoru (Canny)?',['dobrá detekce (odolnost vůči šumu)','dobrá lokalizace','jediná odezva na hranu'],['invariance vůči jasu','co nejmenší maska'],''),
 ()=>{const a=R(200),b=a+20+R(30);return NU(`Hrana: vlevo jas ${a}, vpravo ${b}. Jaká je odezva masky [−1 0 1] přesně na hraně (pixel vlevo ${a}, vpravo ${b})?`,b-a,.1,'',`−${a} + ${b} = ${b-a}.`)}])());
add('predzpr',0,1,'jas',()=>pick([
 ()=>S('K čemu slouží snímek za tmy (zakrytý objektiv) při jasové korekci?','odstraní offset (temný proud) snímače',['vyrovná nerovnoměrné osvětlení','zvýší kontrast','určí gama','odstraní šum pepř a sůl'],'Ic = M·(I0 − Ib)/(If − Ib); nerovnoměrné osvětlení řeší dělení snímkem bez objektu If.'),
 ()=>TF('Ekvalizace histogramu je bodová transformace, ale její průběh závisí na histogramu celého snímku.',true,'Používá kumulativní histogram.')])());
add('predzpr',0,2,'morfologie',()=>pick([
 ()=>cls([['odstranit malé světlé body a výběžky, velké tvary zachovat','otevření'],['zaplnit malé díry a zálivy v objektu','uzavření'],['objekt zmenšit, malé objekty zmizí','eroze'],['objekt zvětšit, spojit blízké části','dilatace']],['eroze','dilatace','otevření','uzavření'],x=>`Která morfologická operace: <i>${x}</i>?`,p=>`${p[0]} → ${p[1]}`,{keep:true}),
 ()=>S('Otevření je…','eroze následovaná dilatací',['dilatace následovaná erozí','dvakrát eroze','průnik eroze a dilatace','rozdíl dilatace a eroze'],'Uzavření je opačné pořadí.')])());
add('predzpr',0,1,'geom',()=>pick([
 ()=>MT('Přiřaď koeficient afinní transformace x′ = a0 + a1·x + a2·y jeho význam (převážně).',[['a0','posun'],['a1','měřítko (s otočením)'],['a2','zkosení (s otočením)']],''),
 ()=>S('Která interpolace je nejrychlejší, ale dává „schodovité“ hrany?','nejbližší soused',['bilineární','bikubická','Lanczos','B-spline'],'')])());

/* ---------- SEGMENTATION ---------- */
add('segm',0,2,'prahovani',()=>pick([
 ()=>S('Jaký práh vybere Otsuova metoda?','ten, který maximalizuje rozptyl mezi třídami',['minimum histogramu','průměrný jas','ten, při kterém je objekt 50 % plochy','maximum histogramu'],'Ekvivalentně minimalizuje vnitřní rozptyl tříd.'),
 ()=>S('Obraz je nerovnoměrně osvětlený (zleva tmavý, vpravo světlý). Která metoda prahování pomůže?','adaptivní (lokální) prahování',['Otsu','procentní prahování','prahování s více prahy','prahování v RGB'],'Globální práh selže; práh musí být funkcí polohy.'),
 ()=>{const p=pick([10,20,25,30]);return S(`Víš, že text pokrývá ${p} % stránky. Jaká metoda určí práh?`,'procentní prahování (z kumulativního histogramu)',['Otsu','hystereze','Hough','K-means'],'')},
 ()=>{const n0=.4+R(30)/100,m0=40+R(40),m1=150+R(60);const sb=n0*(1-n0)*(m0-m1)**2;return NU(`Pro práh T je podíl pozadí n₀ = ${fmt(n0,2)}, průměr pozadí μ₀ = ${m0}, průměr objektu μ₁ = ${m1}. Spočítej σb² = n₀·n₁·(μ₀ − μ₁)².`,+sb.toFixed(1),Math.max(.5,sb*.01),'',`n₁ = ${fmt(1-n0,2)}; σb² = ${fmt(sb,1)}.`)}])());
add('segm',0,1,'hranice',()=>pick([
 ()=>S('Jak funguje prahování s hysterezí v Cannyho detektoru?','nad TH hrana hned, pod TL nikdy, mezi nimi jen pokud sousedí s uznanou hranou',['dva prahy dají tři třídy objektů','práh se mění podle polohy','vezme se průměr TH a TL','každý pixel se prahuje dvakrát a výsledky se sečtou'],''),
 ()=>MT('Přiřaď metodu segmentace z hran.',[['kontura se iterativně deformuje k minimu energie','aktivní kontury'],['kontura je nulová hladina vícerozměrné funkce','level-set'],['body hlasují v prostoru parametrů','Houghova transformace']],'')])());
add('segm',0,2,'oblasti',()=>pick([
 ()=>OR('Seřaď kroky K-means.',['zvol K počátečních středů','přiřaď každý vzor nejbližšímu středu','přepočítej středy jako průměr přiřazených vzorů','opakuj, dokud se přiřazení mění'],''),
 ()=>MT('Přiřaď segmentační metodu.',[['zaplavování terénu z lokálních minim','watershed'],['posun vzoru do lokálního maxima hustoty','Mean-shift'],['dělení nehomogenních čtverců na 4','štěpení (kvadrantový strom)'],['zadaný počet shluků K','K-means']],''),
 ()=>TF('Mean-shift potřebuje předem zadaný počet shluků.',false,'Počet shluků vyplyne z počtu maxim hustoty; zadává se velikost okna.')])());
add('segm',1,2,'indexace',()=>pick([
 ()=>{const d=pick([[4,2],[8,1]]);return NU(`Dva čtverce se dotýkají jen rohem (diagonálně). Kolik objektů najde indexace v ${d[0]}-okolí?`,d[1],.1,'',d[0]===4?'Ve 4-okolí diagonální soused nesousedí → 2 objekty.':'V 8-okolí je diagonální soused součástí objektu → 1 objekt.')},
 ()=>S('K čemu slouží tabulka ekvivalence v dvouprůchodové indexaci?','zapíší se do ní kolize barev, ve 2. průchodu se podle ní přebarví',['uloží se do ní plochy objektů','určuje prahy segmentace','obsahuje Freemanův kód hranice','uchovává sousedy každého pixelu'],''),
 ()=>S('Která funkce MATLABu indexuje oblasti binárního obrazu?','bwlabel',['regionprops','imfill','bwareaopen','strel'],'regionprops pak změří příznaky oblastí.')])());

/* ---------- DEFECTS ---------- */
add('segm',1,2,'defekt',()=>pick([
 ()=>MT('Láhev: přiřaď část a metodu snímání.',[['hrdlo','reflexní'],['dno','transmisní'],['stěna','transmisní s řízením expozice']],''),
 ()=>S('Jak se v úloze 6 pozná měřicí stav?','stavovým automatem z rozdílových snímků: statická scéna s lahví',['optickou závorou','když je průměrný jas nad prahem','po pevné době od spuštění','Houghovou transformací'],'Stavy: dynamická scéna, statická prázdná, statická s lahví = měřicí.'),
 ()=>S('Proč se pro hrany láhve používá maska [1 1 1 0 −1 −1 −1] a ne [1 −1]?','vyhlazuje a derivuje zároveň → odolnost vůči šumu',['je rychlejší','dává přesnější polohu blízkých hran','nevyžaduje práh','funguje i bez osvětlení'],''),
 ()=>OR('Seřaď kroky lokalizace osy láhve.',['urči meze válcové části','po 10 px najdi gradientem okraje b1, b2','spočítej středy c = (b1 + b2)/2','prolož středy přímkou polyfit y = kx + q'],'')])());

/* ---------- MEASUREMENT & HOUGH ---------- */
add('mereni',1,3,'meritko',()=>{const lp=pick([5,10,20,25]),px=+(10+R(400)/10).toFixed(1),k=pick(['s','mm']);const s=1000/(lp*px);
 if(k==='s')return NU(`Kalibrační vzor má ${lp} dvojic čar na mm, perioda dvojice čar v obraze je ${String(px).replace('.',',')} px. Jaké je měřítko?`,+s.toFixed(3),Math.max(.005,s*.01),'µm/px',`1 dvojice = ${fmt(1000/lp,1)} µm = ${String(px).replace('.',',')} px → ${fmt(s,3)} µm/px.`);
 const n=100+R(800);return NU(`Měřítko je ${fmt(s,3)} µm/px. Objekt má v obraze ${n} px. Jaký má rozměr?`,+(n*s/1000).toFixed(3),Math.max(.002,n*s/1000*.01),'mm',`${n} · ${fmt(s,3)} µm = ${fmt(n*s/1000,3)} mm.`)});
add('mereni',1,1,'meritko',()=>tfPool([
 ['Měřítko získané kalibrací kamery s běžným objektivem platí jen v kalibrované vzdálenosti.',true,'Bez telecentrického objektivu se s vzdáleností mění zvětšení.'],
 ['Měřítko v ose x a y je vždy stejné.',false,'Pixel nemusí být čtvercový nebo digitalizace nemusí odpovídat pixelům čipu.'],
 ['Když měřicí rovina není kolmá k ose kamery, mění se měřítko po ploše snímku.',true,'Perspektiva.']]));
add('mereni',1,3,'hough-primka',()=>pick([
 ()=>{const x=R(100),y=R(100),t=pick([0,30,45,60,90,120,135]),r=x*Math.cos(t*Math.PI/180)+y*Math.sin(t*Math.PI/180);return NU(`Bod (${x}, ${y}) hlasuje v Houghově prostoru. Jaké r odpovídá úhlu θ = ${t}°? (r = x·cosθ + y·sinθ)`,+r.toFixed(2),.05,'px',`r = ${x}·cos ${t}° + ${y}·sin ${t}° = ${fmt(r,2)}.`)},
 ()=>S('Na co se v Houghově prostoru (θ, r) zobrazí jeden bod obrazu?','na sinusoidu',['na bod','na přímku','na kružnici','na elipsu'],'Přímka obrazu se naopak zobrazí na bod – průsečík sinusoid.'),
 ()=>S('Proč se pro Houghovu transformaci přímek nepoužívá tvar y = kx + q?','směrnice k je neomezená (svislá přímka má k = ∞)',['je to nelineární rovnice','neumí popsat vodorovnou přímku','vede na 3D akumulátor','je výpočetně náročnější'],''),
 ()=>M('Které nevýhody má Houghova transformace?',['dává přímky, ne úsečky','blízké rovnoběžky mohou splynout v jedno maximum','tlustá hrana dá více přímek'],['je citlivá na přerušenou hranici','nefunguje při částečném zakrytí'],'Přerušení a zakrytí naopak dobře snáší.'),
 ()=>S('Jak se zjednoduší Houghova transformace kružnic, když znáš poloměr?','akumulátor je jen 2D (střed a, b)',['akumulátor je 1D','není potřeba hranový obraz','stačí 3 body','přejde na detekci přímek'],'Obecně je prostor (a, b, r) třírozměrný.')])());
add('mereni',0,2,'zkresleni',()=>pick([
 ()=>S('Jaký typ zkreslení odpovídá k₁ < 0 v modelu x_d = x(1 + k₁r² + …)?','soudkovité',['poduškovité','tangenciální','žádné','perspektivní'],''),
 ()=>S('Proč se zkreslení objektivu koriguje jako první?','je nelineární; až po korekci lze použít lineární (projektivní) transformace',['zabírá nejvíc výpočetního času','jinak nejde prahovat','kvůli Bayerově masce','aby se zvýšil kontrast'],''),
 ()=>NU('Kolik odpovídajících si bodů je minimálně potřeba pro projektivní transformaci rovina–rovina (homografii)?',4,.1,'','8 neznámých, každý bod dá 2 rovnice.')])());
add('mereni',0,1,'subpixel',()=>pick([
 ()=>{const a=+(R(80)/10+1).toFixed(1),b=+(a+3+R(40)/10).toFixed(1),c=+(R(80)/10+1).toFixed(1),d=a-2*b+c,p=.5*(a-c)/d;return NU(`Derivace jasu v pixelech 9, 10, 11 je ${String(a).replace('.',',')}, ${String(b).replace('.',',')}, ${String(c).replace('.',',')}. Kde je hrana podle paraboly třemi body? (posun δ = ½(a − c)/(a − 2b + c) od pixelu 10)`,+(10+p).toFixed(3),.01,'px',`δ = ${fmt(p,3)} → ${fmt(10+p,3)} px.`)},
 ()=>TF('Průměrování více snímků statické scény zlepšuje subpixelovou přesnost.',true,'Snižuje šum a zvyšuje efektivní bitovou hloubku.')])());

/* ---------- TRIANGULATION & STEREO ---------- */
add('tri',1,3,'tri-geometrie',()=>pick([
 ()=>M('Co zlepší přesnost aktivní triangulace?',['větší báze','vyšší rozlišení kamery (pxl)','delší ohnisko'],['větší čip při stejném počtu pixelů','větší měřená vzdálenost'],'Větší čip = větší pixely, větší vzdálenost = menší úhlová změna.'),
 ()=>{const c=pick([14.3,28.7]),p=pick([1024,2048]),k=R(p);return NU(`Řádková kamera má ${p} pixelů a čip ${String(c).replace('.',',')} mm. Světlý bod je na pixelu ${k}. Jaká je projekce a = c·k/pxl?`,+(c*k/p).toFixed(3),.01,'mm',`a = ${String(c).replace('.',',')}·${k}/${p} = ${fmt(c*k/p,3)} mm.`)},
 ()=>{const b=pick([100,150,200]),al=pick([60,70]),be=pick([95,100,105]),l=b*Math.sin(al*Math.PI/180)*Math.sin(be*Math.PI/180)/Math.sin((180-al-be)*Math.PI/180);return NU(`Báze b = ${b} mm, α = ${al}°, β = ${be}°. Jaká je vzdálenost l = b·sinα·sinβ/sin(180° − α − β)?`,+l.toFixed(1),Math.max(.5,l*.01),'mm',`l = ${fmt(l,1)} mm.`)},
 ()=>S('Co znamená „aktivní“ u aktivní triangulace?','scénu osvětlujeme vlastním zdrojem (laser) se známou geometrií',['kamera se pohybuje','měří se doba letu','používá se aktivní pixelový snímač','objekt se otáčí'],'Pasivní triangulace (stereo) vlastní zdroj nepotřebuje.')])());
add('tri',1,2,'kalibrace-mnc',()=>pick([
 ()=>NU('Kolik kalibračních bodů je minimálně potřeba pro model l = (k·t₁ + t₂)/(k·t₃ + 1)?',3,.1,'','Tři neznámé t₁, t₂, t₃.'),
 ()=>S('Jak vypadá řádek matice B soustavy Bt = L pro kalibrační bod (k, l)?','[k, 1, −l·k]',['[k, l, 1]','[1, k, k²]','[k, 1, l]','[l, k, −1]'],'Z k·t₁ + t₂ − l·k·t₃ = l.'),
 ()=>S('Proč se v úloze 2 používá kalibrace místo výpočtu z geometrie?','geometrie (báze, f, čip) se změří nepřesně a výpočet je náročný',['geometrie se nedá spočítat','kalibrace nepotřebuje měření vzdáleností','řádková kamera nemá ohnisko','kvůli laserové bezpečnosti'],''),
 ()=>S('Jaký je vzorec pro řešení přeurčené soustavy Bt = L nejmenšími čtverci?','t = (BᵀB)⁻¹BᵀL',['t = B⁻¹L','t = BᵀL','t = L/B','t = (BBᵀ)⁻¹L'],'Pseudoinverze B⁺.')])());
add('tri',1,3,'stereo-vzorce',()=>pick([
 ()=>{const f=pick([1200,2580,3000]),b=pick([100,200,300]),p=+(20+R(200)).toFixed(0);return NU(`Stereo s rovnoběžnými osami: f = ${f} px, báze ${b} mm, paralaxa ${p} px. Jaká je hloubka Z?`,+(f*b/p).toFixed(1),Math.max(1,f*b/p*.005),'mm',`Z = f·b/p = ${fmt(f*b/p,1)} mm.`)},
 ()=>{const x1=40+R(200),x2=x1-(20+R(60)),b=pick([100,200]);return NU(`Bod má v levém snímku x′ = ${x1} px, v pravém x″ = ${x2} px, báze ${b} mm. Jaká je souřadnice X = x′·b/p?`,+(x1*b/(x1-x2)).toFixed(1),.5,'mm',`p = ${x1-x2} px; X = ${fmt(x1*b/(x1-x2),1)} mm.`)},
 ()=>S('Co se stane, když u sterea zvětšíš bázi?','zpřesní se hloubka, ale zmenší se společně viditelný prostor',['zhorší se přesnost','zvětší se společné zorné pole','nezmění se nic, jen měřítko','zmenší se paralaxa'],''),
 ()=>{const Z=pick([1000,2000,3000]),f=2580,b=pick([100,300]);return NU(`Stereo: f = ${f} px, báze ${b} mm, vzdálenost ${Z} mm. O kolik mm se změní hloubka při chybě paralaxy 1 px? (ΔZ ≈ Z²/(f·b))`,+(Z*Z/(f*b)).toFixed(2),Math.max(.05,Z*Z/(f*b)*.02),'mm',`${Z}²/(${f}·${b}) = ${fmt(Z*Z/(f*b),2)} mm.`)}])());
add('tri',0,2,'metody3d',()=>pick([
 ()=>MT('Přiřaď metodu 3D měření k principu.',[['dálkoměr měřící dobu letu pulzu','dToF'],['fázový posun modulovaného světla','iToF'],['série snímků při změně zaostření','shape-from-focus'],['interference předmětové a referenční vlny','interferometrie']],''),
 ()=>S('Co popisuje fundamentální matice?','epipolární geometrii dvou kamer (x_Rᵀ F x_L = 0)',['zkreslení objektivu','vnitřní parametry jedné kamery','transformaci barev','Houghův prostor'],''),
 ()=>S('Proč je interferometrie jednoznačná jen v rozsahu λ/2?','z interferogramu nejde poznat, zda řád roste, nebo klesá',['laser má malý výkon','kamera má malé rozlišení','záření se ohýbá','kvůli šumu'],'')])());

/* ---------- DESCRIPTION ---------- */
add('popis',1,2,'popis',()=>pick([
 ()=>MT('Přiřaď požadavek na příznak k popisu.',[['invariantnost','nezávislost na posunu, otočení, měřítku, jasu'],['spolehlivost','stejná třída → podobné hodnoty'],['diskriminabilita','různé třídy → různé hodnoty'],['časová invariance','stabilita v sekvenci snímků']],''),
 ()=>S('Čím se liší extrakce příznaků od selekce?','vytváří nové příznaky jako funkce původních (např. PCA)',['vybírá podmnožinu původních příznaků','přidává další příznaky','normalizuje příznaky','vylučuje šum'],'Selekce zachová význam, extrakce ho ztrácí.'),
 ()=>cls([['plocha','radiometrický'],['kompaktnost','radiometrický'],['průměrný jas','fotometrický'],['entropie histogramu','fotometrický'],['konvexnost','radiometrický'],['rozdíl jasu objektu a okolí','fotometrický']],['radiometrický','fotometrický'],x=>`Jaký je to deskriptor: <i>${x}</i>?`,p=>`${p[0]} → ${p[1]}`)])());
add('popis',1,3,'radiometricke',()=>pick([
 ()=>{const sh=pick([['kruh',4*Math.PI],['čtverec',16],['obdélník 1 × 2',18],['obdélník 1 × 4',25]]);return NU(`Jakou kompaktnost (obvod²/plocha) má ideální ${sh[0]}?`,+sh[1].toFixed(2),.05,'',`${sh[0]} → ${fmt(sh[1],2)}.`)},
 ()=>{const c=1+R(3),h=R(4);return NU(`Objekt má ${c} souvislé části a ${h} díry. Jaké je Eulerovo číslo?`,c-h,.1,'',`${c} − ${h} = ${c-h}.`)},
 ()=>S('Který příznak NENÍ invariantní vůči otočení objektu?','orientace hlavní osy',['plocha','kompaktnost','Eulerovo číslo','výstřednost'],'Proto se hodí ke kontrole správného uložení výrobku.'),
 ()=>{const a=1000+R(4000),h=a+R(2000);return NU(`Objekt má plochu ${a} px a jeho konvexní obal ${h} px. Jaká je konvexnost?`,+(a/h).toFixed(3),.002,'',`${a}/${h} = ${fmt(a/h,3)}.`)},
 ()=>S('Proč se při výpočtu obvodu v 8-okolí diagonální kroky násobí √2?','diagonální přechod mezi středy pixelů je √2 krát delší',['kvůli Bayerově masce','aby byl obvod invariantní na jas','8-okolí má dvojnásobek sousedů','pro normalizaci plochou'],'')])());
add('popis',1,2,'fotometricke',()=>pick([
 ()=>OR('Seřaď kroky, kterými se z geometrických momentů získá invariance na posun, měřítko a otočení.',['centrální momenty vůči těžišti (posun)','normování momentem m00 (měřítko)','momentové invarianty Hu (otočení)'],''),
 ()=>S('Jak se z momentů spočítá těžiště?','x_t = m10/m00, y_t = m01/m00',['x_t = m01/m00, y_t = m10/m00','x_t = m20/m10','x_t = μ11/μ20','x_t = m00/m10'],''),
 ()=>S('Proč jsou absolutní hodnoty Fourierových deskriptorů invariantní na otočení?','otočení posune body hranice cyklicky → změní se jen fáze spektra',['FT je lineární','hranice je uzavřená','normalizují se z(1)','těžiště se nemění'],'Normalizace z(1) řeší měřítko.')])());

/* ---------- CLASSIFICATION ---------- */
add('klas',1,2,'klasifikace',()=>pick([
 ()=>cls([['rozhodovací strom ID3, C4.5','symbolický'],['neuronová síť','subsymbolický'],['genetický algoritmus','subsymbolický'],['Bayesův odhad','statistický'],['IBL – nejbližší soused','paměťový']],['symbolický','subsymbolický','statistický','paměťový'],x=>`Do které skupiny patří klasifikátor: <i>${x}</i>?`,p=>`${p[0]} → ${p[1]}`,{keep:true}),
 ()=>S('Proč se přesnost klasifikátoru ověřuje na jiných datech než na trénovacích?','aby se odhalilo přetrénování a odhadla přesnost na reálných datech',['trénovací data se při učení smažou','je to rychlejší','trénovací data nemají třídy','kvůli normalizaci příznaků'],''),
 ()=>{const n=50+R(150),ok=Math.round(n*(.6+R(40)/100));return NU(`Klasifikátor zařadil správně ${ok} z ${n} testovacích vzorů. Jaká je přesnost?`,+(100*ok/n).toFixed(1),.1,'%',`100·${ok}/${n} = ${fmt(100*ok/n,1)} %.`)},
 ()=>S('Dichotomický klasifikátor má chybu 50 %. Co to znamená?','je nenaučený – odpovídá náhodně',['je dokonalý','je přeučený','má lineárně separabilní prostor','klasifikuje do tří tříd'],''),
 ()=>MT('Přiřaď pojem.',[['pokryje všechny pozitivní případy, možná i negativní','kompletní model'],['nepokryje žádný negativní případ','konzistentní model'],['naučí se i šum trénovací množiny','přetrénování']],'')])());
add('klas',1,2,'linearni',()=>pick([
 ()=>{const e=[[R(10),R(10)],[10+R(10),R(10)],[R(20),10+R(10)]],x=[R(20),R(20)];const d=e.map(v=>Math.hypot(v[0]-x[0],v[1]-x[1]));const i=d.indexOf(Math.min(...d));
  return SA(`Etalony tříd: A = (${e[0]}), B = (${e[1]}), C = (${e[2]}). Do které třídy zařadí klasifikátor podle minimální vzdálenosti vzor X = (${x})?`,'ABC'[i],['A','B','C'],`Vzdálenosti: ${d.map((v,k)=>'ABC'[k]+' '+fmt(v,2)).join(', ')}.`,{keep:true})},
 ()=>S('Jaký tvar má hranice mezi dvěma třídami u klasifikátoru podle minimální Eukleidovské vzdálenosti?','přímka (nadrovina) – osa spojnice etalonů',['kružnice kolem etalonu','parabola','obecná křivka','hranice neexistuje'],''),
 ()=>TF('Bez normalizace příznaků s různým rozsahem rozhoduje u vzdálenostního klasifikátoru hlavně příznak s největším číselným rozsahem.',true,'Proto se příznaky normalizují (např. směrodatnou odchylkou).')])());
add('klas',0,2,'bayes',()=>pick([
 ()=>{const b=pick(['P','W']),k=pick(['C','D']);const N={P:[4,2],W:[3,1],C:[4,1],D:[3,2]},Ti=[7,3];const pc=i=>Ti[i]/10,pcv=(i,v)=>N[v][i]/(N[v][0]+N[v][1]);const p=pc(0)*pcv(0,b)/pc(0)*pcv(0,k)/pc(0);
  return NU(`Bayes – příklad z přednášky (startování auta). Četnosti: baterie P: 4+/2−, W: 3+/1−; kontakty C: 4+/1−, D: 3+/2−; celkem 7+/3−. Jaká je P(+ | ${b}, ${k}) v %?`,+(100*p).toFixed(1),.2,'%',`P(+) = 0,7; P(+|${b}) = ${fmt(pcv(0,b),3)}; P(+|${k}) = ${fmt(pcv(0,k),3)}; 0,7·(${fmt(pcv(0,b),3)}/0,7)·(${fmt(pcv(0,k),3)}/0,7) = ${fmt(100*p,1)} %.`)},
 ()=>S('Jaký předpoklad má naivní Bayesův klasifikátor?','statistickou nezávislost příznaků',['lineární separabilitu','normální rozdělení všech tříd','stejný počet vzorů v každé třídě','binární příznaky'],''),
 ()=>{const e=pick([.1,.2,.3,.4]),a=.5*Math.log((1-e)/e);return NU(`AdaBoost: slabý klasifikátor má váženou chybu ε = ${String(e).replace('.',',')}. Jakou dostane váhu α = ½·ln((1 − ε)/ε)?`,+a.toFixed(3),.005,'',`α = ${fmt(a,3)}.`)},
 ()=>S('Čím se liší LDA od PCA?','LDA využívá informaci o třídách a maximalizuje jejich oddělitelnost',['LDA je nelineární','PCA využívá třídy','LDA zvětšuje dimenzi','není rozdíl'],'PCA zachová největší rozptyl bez ohledu na třídy.'),
 ()=>{const A={D:{D:.4,Z:.3,S:.3},Z:{D:.2,Z:.6,S:.2},S:{D:.1,Z:.1,S:.8}},s=[...'S'+[...Array(3)].map(()=>pick(['D','Z','S'])).join('')];let p=1;for(let i=1;i<s.length;i++)p*=A[s[i-1]][s[i]];
  return NU(`Markovův model počasí (D → D 0,4, D → Z 0,3, D → S 0,3; Z → D 0,2, Z → Z 0,6, Z → S 0,2; S → D 0,1, S → Z 0,1, S → S 0,8). Dnes je S. Jaká je pravděpodobnost posloupnosti ${s.join(' → ')}?`,+p.toFixed(4),.0005,'',`Součin přechodů = ${fmt(p,4)}.`)}])());

/* ---------- MOTION ---------- */
add('pohyb',1,3,'rozdilove',()=>pick([
 ()=>MT('Přiřaď rozdílový snímek k vlastnosti.',[['jednostranný','pohyb jen tam, kde f1 > f2'],['oboustranný','operandy lze zaměnit'],['kumulovaný','nese informaci o směru pohybu']],''),
 ()=>S('Proč rozdíl dvou po sobě jdoucích snímků nenajde celé jednolité auto?','uvnitř jednolité plochy se jas mezi snímky nemění',['auto je příliš rychlé','práh je vždy moc vysoký','kamera má rolling shutter','kvůli Bayerově masce'],'Řešení: rozdíl s modelem pozadí.'),
 ()=>{const a=pick([.01,.05,.1]),b=100+R(50),f=b+20+R(60);const nb=a*f+(1-a)*b;return NU(`Model pozadí má v pixelu hodnotu ${b}, nový snímek ${f}, α = ${String(a).replace('.',',')}. Jaká je nová hodnota modelu?`,+nb.toFixed(2),.02,'',`b = ${String(a).replace('.',',')}·${f} + ${String(1-a).replace('.',',')}·${b} = ${fmt(nb,2)}.`)},
 ()=>OR('Seřaď kroky dynamické aktualizace modelu pozadí (úloha 10).',['rozdíl posledních dvou snímků','scéna dynamická → bez aktualizace, další snímek','scéna statická → rozdíl snímku a modelu','bez lokálních změn → b = α·f + (1 − α)·b'],''),
 ()=>M('Jak lze získat statický model pozadí?',['snímek čisté scény bez objektů','průměr nebo medián série snímků','první snímek sekvence (naivně)'],['rozdíl dvou posledních snímků','maximum série snímků'],''),
 ()=>S('Co se stane s dynamickým modelem pozadí při velkém α?','rychle se přizpůsobí, ale „zapíší“ se do něj i pomalé nebo stojící objekty',['přestane se aktualizovat','bude odolnější vůči šumu','detekce bude citlivější na pomalé změny světla','nic, α ovlivní jen práh'],'')])());
add('pohyb',1,2,'pohyb',()=>pick([
 ()=>S('Ve kterém případě NELZE analyzovat pohyb?','kamera i objekt jsou v klidu',['kamera v klidu, objekt se pohybuje','kamera se pohybuje, objekt v klidu','pohybuje se obojí','objekt se pohybuje ke kameře'],''),
 ()=>S('Co je aperturní problém?','malý výřez obrazu neurčí jednoznačně skutečný směr pohybu',['clona omezuje světlo při pohybu','rozmazání pohybem při dlouhé expozici','objekt se zvětšuje při přibližování','kamera nestihne snímat'],'U hrany vidíme jen složku pohybu kolmou na hranu.'),
 ()=>S('Proč z rovnice optického toku fx·u + fy·v = −ft nejde přímo spočítat rychlost?','je to jedna rovnice pro dvě neznámé (u, v)',['derivace nejdou spočítat','rovnice je nelineární','ft je vždy nula','chybí ohnisková vzdálenost'],'Další předpoklady: Lucas–Kanade, Horn–Schunck.')])());
add('pohyb',1,2,'useky',()=>{const d=pick([.5,.8,1,1.2]),t=+(.4+R(200)/100).toFixed(2);return NU(`Dvě kamery sledují úsek dlouhý ${String(d).replace('.',',')} m, autíčko ho projelo za ${String(t).replace('.',',')} s. Jaká je rychlost?`,+(d/t).toFixed(3),.005,'m/s',`v = ${String(d).replace('.',',')}/${String(t).replace('.',',')} = ${fmt(d/t,3)} m/s.`)});

/* ---------- OCR & TRAFFIC ---------- */
add('ocr',0,2,'carove',()=>{const d=[...Array(12)].map(()=>R(10));const ev=d.filter((_,i)=>i%2===1).reduce((a,b)=>a+b,0),od=d.filter((_,i)=>i%2===0).reduce((a,b)=>a+b,0),K=(10-(3*ev+od)%10)%10;
 return NU(`Jaká je kontrolní číslice EAN-13 pro ${d.join('')}? (sudé pozice × 3 + liché, doplněk do násobku 10)`,K,.1,'',`3·${ev} + ${od} = ${3*ev+od} → K = ${K}.`)});
add('ocr',0,2,'ocr-postup',()=>pick([
 ()=>OR('Seřaď kroky OCR tištěného dokumentu.',['označení bloků textu a tok textu','geometrická a jasová korekce bloku','rozpoznání řádků a slov','segmentace znaků','rozpoznání znaků','slovník pro sporné případy'],''),
 ()=>S('Jaká je hlavní nevýhoda rozpoznávání znaků srovnáním se vzorem?','silná závislost na geometrickém a jasovém zkreslení',['výpočetní náročnost','potřeba neuronové sítě','nutnost trénovat na tisících vzorů','neumí číslice'],''),
 ()=>S('Proč se pro řetězový kód znaku používá diferenciální zápis?','je nezávislý na natočení po 45°',['je kratší','je nezávislý na měřítku','obsahuje i barvu','umožňuje OCR rukopisu'],''),
 ()=>S('Jak se v EAN-13 zakóduje první číslice?','vzorem parit (A/B) šesti číslic levé poloviny',['vlastní skupinou čar na začátku','barvou čar','šířkou okrajových čar','vůbec, je jen v textu pod kódem'],''),
 ()=>S('Proč se na českých RZ nepoužívá písmeno Q?','snadno se zamění s O (vyšší spolehlivost strojového čtení)',['není v české abecedě','je vyhrazeno pro diplomaty','nevejde se do formátu','kvůli kontrolnímu součtu'],'')])());
add('ocr',0,2,'usekove',()=>pick([
 ()=>S('Proč delší úsek zpřesňuje úsekové měření rychlosti?','chyby polohy a okamžiku detekce se dělí delší dobou průjezdu',['vozidlo jede rovnoměrněji','kamery mají víc času na OCR','oscilátor je přesnější','na krátkém úseku nejde přečíst RZ'],'Δv = Δs/t + s/t²·Δt.'),
 ()=>TF('Překročení limitu průměrné rychlosti v úseku znamená, že vozidlo aspoň chvíli překročilo i okamžitou rychlost.',true,'Z věty o střední hodnotě.'),
 ()=>MT('Přiřaď technologii elektronického mýtného.',[['mikrovlnná / IR komunikace brány s OBU','DSRC'],['satelitní navigace + mobilní síť','GNSS/CN'],['DSRC + GNSS + digitální tachograf','LSVA']],''),
 ()=>{const s=pick([200,500,1000,2000]),v=pick([50,80,90,130])/3.6,dt=.04,ds=1,t=s/v,dv=(ds/t+s/(t*t)*dt)*3.6;return NU(`Úsek ${s} m, vozidlo jede ${fmt(v*3.6,0)} km/h, nejistota polohy 1 m a času 0,04 s. Jaká je maximální nejistota rychlosti v km/h? (Δv = Δs/t + s/t²·Δt)`,+dv.toFixed(2),Math.max(.02,dv*.02),'km/h',`t = ${fmt(t,2)} s; Δv = ${fmt(dv,2)} km/h.`)}])());

/* ---------- ADDED FROM THE QUESTION DECK ---------- */
add('uvod',0,1,'pojmy',()=>cls([['filtrace a komprese – vstup i výstup je obraz','zpracování obrazu'],['porozumění obrazu: popis, 3D struktura, třída objektu','počítačové vidění'],['inspekce kvality na lince v reálném čase','strojové vidění'],['navádění robota v průmyslu s důrazem na osvětlení a HW','strojové vidění'],['potlačení šumu a ekvalizace histogramu','zpracování obrazu']],['zpracování obrazu','počítačové vidění','strojové vidění'],x=>`Kam patří: <i>${x}</i>?`,p=>`${p[0]} → ${p[1]}`,{keep:true}));
add('optika',0,1,'cocky',()=>cls([['bikonvexní','spojka'],['plankonvexní','spojka'],['dutovypuklá (meniskus tlustší uprostřed)','spojka'],['bikonkávní','rozptylka'],['plankonkávní','rozptylka'],['vypuklodutá (meniskus tenčí uprostřed)','rozptylka']],['spojka','rozptylka'],x=>`Je čočka <i>${x}</i> spojka, nebo rozptylka?`,p=>`${p[0]} → ${p[1]}`));
add('optika',0,1,'cocky',()=>{const f=pick([10,25,50]),z=pick([5,10,20,40]);return NU(`Newtonův tvar z·z′ = f². Ohnisko ${f} mm, předmět je ${z} mm před předmětovým ohniskem. Jak daleko za obrazovým ohniskem vznikne obraz (z′)?`,+(f*f/z).toFixed(2),.05,'mm',`z′ = f²/z = ${f*f}/${z} = ${fmt(f*f/z,2)} mm.`)});
add('snimace',0,2,'aliasing',()=>{const fs=pick([1,2,10,25]),m=pick([.6,.7,.8,.9,1.2,1.3,1.4]),f=+(m*fs).toFixed(2),k=Math.round(f/fs),fa=Math.abs(f-k*fs);
 return NU(`Signál o frekvenci ${fmt(f,2)} se vzorkuje frekvencí ${fs}. Jakou frekvenci budou vzorky ukazovat (alias)?`,+fa.toFixed(3),.01,'',`f > fs/2 = ${fmt(fs/2,2)} → f_alias = |f − k·fs| = |${fmt(f,2)} − ${k}·${fs}| = ${fmt(fa,3)}.`)});
add('snimace',0,1,'transformace',()=>pick([
 ()=>OR('Seřaď kroky komprese JPEG.',['RGB → YCbCr a podvzorkování barvy','rozdělení na bloky 8×8','2D DCT','kvantování','cik-cak, RLE a Huffman'],'Jediný ztrátový krok je kvantování.'),
 ()=>S('Který krok JPEG je ztrátový?','kvantování koeficientů DCT',['DCT','Huffmanovo kódování','čtení cik-cak','rozdělení na bloky 8×8'],'Ostatní kroky jsou vratné.'),
 ()=>MT('Přiřaď typ snímku v MPEG.',[['I-snímek','kódovaný samostatně'],['P-snímek','předpověď z předchozího'],['B-snímek','obousměrná předpověď']],''),
 ()=>MT('Přiřaď transformaci.',[['DCT','základ JPEG, energie v nízkých frekvencích'],['DWT (vlnková)','lokalizace v prostoru i frekvenci, JPEG 2000'],['FFT','rychlý výpočet DFT, O(N log N)']],'')])());
add('predzpr',0,3,'konvoluce-rucne',()=>{const F=[...Array(3)].map(()=>[...Array(3)].map(()=>R(10)*10)),hz=pick([1,0]),h=hz?[[-1,-2,-1],[0,0,0],[1,2,1]]:[[-1,0,1],[-2,0,2],[-1,0,1]];let v=0;for(let i=0;i<3;i++)for(let j=0;j<3;j++)v+=F[i][j]*h[i][j];
 return NU(`Přilož (bez otočení, korelace) Sobelovu masku pro ${hz?'horizontální':'vertikální'} hrany ${hz?'[−1 −2 −1; 0 0 0; 1 2 1]':'[−1 0 1; −2 0 2; −1 0 1]'} na výřez [${F.map(r=>r.join(' ')).join('; ')}]. Jaký je výsledek?`,v,.1,'',`Součet součinů odpovídajících prvků = ${v}. Při konvoluci (maska otočená o 180°) vyjde ${-v}.`)});
add('predzpr',0,1,'konvoluce-rucne',()=>pick([
 ()=>S('Jakou masku použiješ pro detekci horizontálních (vodorovných) hran?','[−1 −2 −1; 0 0 0; 1 2 1]',['[−1 0 1; −2 0 2; −1 0 1]','[0 1 0; 1 −4 1; 0 1 0]','[1 1 1; 1 1 1; 1 1 1]/9'],'Vodorovná hrana = změna jasu ve svislém směru → derivace podle y.'),
 ()=>TF('Konvoluce se symetrickou maskou (Gauss, průměr) dává stejný výsledek jako korelace.',true,'Otočení o 180° symetrickou masku nezmění.')])());
add('predzpr',0,2,'harris',()=>pick([
 ()=>cls([['λ₁ i λ₂ malá','plocha'],['λ₁ velké, λ₂ malé','hrana'],['λ₁ i λ₂ velká','roh'],['R záporné','hrana'],['R ≫ 0','roh']],['plocha','hrana','roh'],x=>`Harrisův detektor: <i>${x}</i> → co to je?`,p=>`${p[0]} → ${p[1]}`,{keep:true}),
 ()=>{const l1=pick([1,2,5,10]),l2=pick([.1,1,4,9]),k=.05,r=l1*l2-k*(l1+l2)**2;return NU(`Vlastní čísla strukturního tenzoru jsou λ₁ = ${fmt(l1,1)}, λ₂ = ${fmt(l2,1)}. Spočítej R = λ₁λ₂ − 0,05·(λ₁ + λ₂)².`,+r.toFixed(3),.01,'',`R = ${fmt(l1*l2,2)} − 0,05·${fmt((l1+l2)**2,2)} = ${fmt(r,3)} → ${r<0?'hrana':l1>2&&l2>2?'roh':'slabá odezva'}.`)},
 ()=>S('Vůči čemu NENÍ Harrisův detektor invariantní?','změně měřítka',['otočení','posunu jasu','posunu obrazu','přidání konstanty k jasu'],'Invariance na měřítko řeší SIFT nebo SURF.')])());
add('predzpr',0,1,'morfologie',()=>pick([
 ()=>MT('Přiřaď morfologickou operaci.',[['(A ⊖ B1) ∩ (Aᶜ ⊖ B2)','tref či miň'],['A \\ (A ⊛ B)','ztenčování'],['A ∪ (A ⊛ B)','zesilování']],''),
 ()=>S('Co vznikne opakovaným ztenčováním až do ustálení?','kostra objektu šířky 1 px se zachovanou topologií',['konvexní obal','obrys objektu','vyplněný objekt','prázdný obraz'],'')])());
add('segm',0,1,'hranice',()=>tfPool([['Aktivní kontura (snake) se umí sama rozdělit na dvě kontury.',false,'To umí level-set, snakes topologii nemění.'],['Level-set reprezentuje konturu jako nulovou hladinu funkce, a proto zvládne slučování i dělení objektů.',true,''],['Ztenčení v Cannyho detektoru se jmenuje potlačení nemaxim (NMS).',true,'']]));
add('popis',0,2,'histogram-deskriptory',()=>{const h=pick([[0,0,8,0],[4,4,4,4],[2,6,6,2],[0,4,4,0],[8,8,0,0]]),N=h.reduce((a,b)=>a+b,0),p=h.map(v=>v/N),k=pick(['en','et']);
 const en=p.reduce((a,v)=>a+v*v,0),et=-p.reduce((a,v)=>a+(v>0?v*Math.log2(v):0),0);
 return k==='en'?NU(`Histogram objektu má četnosti ${h.join(', ')} (úrovně 0–3). Spočítej energii Σ p(q)².`,+en.toFixed(3),.005,'',`p = ${p.map(v=>fmt(v,3)).join(', ')}; Σ p² = ${fmt(en,3)}.`)
  :NU(`Histogram objektu má četnosti ${h.join(', ')} (úrovně 0–3). Spočítej entropii −Σ p·log₂ p.`,+et.toFixed(3),.01,'bit',`p = ${p.map(v=>fmt(v,3)).join(', ')}; entropie = ${fmt(et,3)} bit.`)});
add('klas',0,2,'metriky',()=>pick([
 ()=>{const dx=pick([1,2,3,4]),dy=pick([.05,.1,.2]),sx=pick([2,4,5]),sy=pick([.05,.1]);const d=Math.sqrt((dx/sx)**2+(dy/sy)**2);return NU(`Příznaky jsou nekorelované se směrodatnými odchylkami σ₁ = ${sx}, σ₂ = ${fmt(sy,2)}. Vzor se od etalonu liší o Δ = (${dx}; ${fmt(dy,2)}). Jaká je Mahalanobisova vzdálenost?`,+d.toFixed(3),.01,'',`√((${dx}/${sx})² + (${fmt(dy,2)}/${fmt(sy,2)})²) = ${fmt(d,3)}. Eukleidovsky by vyšlo ${fmt(Math.hypot(dx,dy),3)} – rozhodla by jen první složka.`)},
 ()=>MT('Přiřaď metriku.',[['√Σ(xᵢ − vᵢ)²','Eukleidovská'],['Σ|xᵢ − vᵢ|','Manhattan'],['max|xᵢ − vᵢ|','Čebyševova'],['√((X − V)ᵀ Σ⁻¹ (X − V))','Mahalanobisova']],'')])());
add('klas',0,1,'boosting',()=>S('Který Markovův model se typicky používá pro rozpoznávání řeči?','levo-pravý (jen přechody vpřed)',['ergodický (každý s každým)','model bez smyček','model s jedním stavem','plně skrytý bez přechodů'],'a_ij = 0 pro j < i.'));
add('ocr',0,1,'carove',()=>S('Jaké osvětlení zvolíš pro strojové čtení Braillova písma?','šikmé směrové (body vrhají stín)',['difúzní kopule','zadní (transmisní)','koaxiální bílé','UV pro fluorescenci'],'Body i papír mají stejnou barvu – rozliší je jen světlo a stín.'));
add('tri',0,1,'metody3d',()=>pick([
 ()=>{const t=pick([2,6.67,10,66.7,200]);return NU(`Pulz ToF se vrátil za ${fmt(t,2)} ns. Jak daleko je objekt? (c = 3·10⁸ m/s, d = c·t/2)`,+(0.15*t).toFixed(3),.01,'m',`d = 3·10⁸ · ${fmt(t,2)}·10⁻⁹ / 2 = ${fmt(.15*t,3)} m.`)},
 ()=>{const l=pick([532,633,850]),n=pick([2,3,5,8]);return NU(`Interferometr s laserem ${l} nm ukáže změnu o ${n} interferenčních řádů. Jaká je deformace? (d = λ/2 · ΔS)`,+(l/2*n/1000).toFixed(4),.0005,'µm',`${l}/2 · ${n} = ${l/2*n} nm = ${fmt(l/2*n/1000,3)} µm.`)}])());
}
