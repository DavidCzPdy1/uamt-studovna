/* Drill questions.
   add(topic, required 0/1, weight, guide anchor, ()=>question)
   – topic: key from topics(), weight: how often the type should appear (1 = rarely, 5 = often),
   – anchor: id in guide.html that the “Výklad v příručce” link points to (add its name to sections()).
   The generator runs anew every time – randomise items, numbers and order so answers cannot be memorised.
   Building blocks: engine/drill-api.js, described in CONTRIBUTING.md. */
{
const {R,pick,shuf,sample,uniq,fmt,texn,plotFig,esc,S,SA,M,TF,MT,OR,NU,cls,tfPool,svg,add,topics,sections}=Studovna.drill;

/* topics (drill filter buttons) */
topics({tema1:'Téma 1'});

/* anchor names for the “Výklad v příručce” link */
sections({tema1:'Téma 1','tema1-detail':'Podkapitola','tema1-definice':'Definice'});

/* Single choice: correct answer + wrong options (3 are drawn). */
const TERMS=[['Pojem A','význam A'],['Pojem B','význam B'],['Pojem C','význam C'],['Pojem D','význam D'],['Pojem E','význam E']];
add('tema1',1,3,'tema1',()=>{const p=pick(TERMS);return S(`Co znamená <b>${p[0]}</b>?`,p[1],TERMS.map(x=>x[1]),`${p[0]} = ${p[1]}.`)});

/* Classify: cls() alternates “single choice” and “match” from the same data. */
const CATEGORIES=[['Položka 1','kategorie X'],['Položka 2','kategorie Y'],['Položka 3','kategorie X'],['Položka 4','kategorie Z']];
add('tema1',0,2,'tema1-detail',()=>cls(CATEGORIES,['kategorie X','kategorie Y','kategorie Z'],x=>`Kam patří <i>${x}</i>?`,p=>`${p[0]} → ${p[1]}`,{keep:true}));

/* True / false: draws one statement from the pool; the third item = explanation. */
add('tema1',0,2,'tema1',()=>tfPool([['Pravdivé tvrzení.',1],['Nepravdivé tvrzení.',0,'Proč to neplatí.']]));

/* Multiple choice: correct + wrong options. */
add('tema1',0,1,'tema1',()=>M('Vyber všechny správné možnosti.',sample(['správně 1','správně 2','správně 3'],2),sample(['špatně 1','špatně 2','špatně 3'],2),'Vysvětlení.'));

/* Order: items in the correct order, the engine shuffles them. */
add('tema1',0,1,'tema1',()=>OR('Seřaď kroky postupu.',['krok 1','krok 2','krok 3','krok 4'],'Pořadí: 1 → 2 → 3 → 4.'));

/* Math: \( … \) in the question text, options and explanation. Double the backslashes in a JS string,
   or write inside String.raw`…` (single ones are enough there). Numbers in formulas via texn() – decimal comma.
   Note: in “match” questions the right side is a dropdown – math cannot be shown there. */
add('tema1',0,2,'tema1-definice',()=>{const K=pick([1,2,5]),T=pick([0.5,2,4,10]);
 return NU(String.raw`Systém \( G(s) = \dfrac{${K}}{${texn(T)}s + 1} \) dostane jednotkový skok. Za jakou dobu dosáhne přibližně 63 % ustálené hodnoty?`,
  T,0.01,'s',String.raw`Časová konstanta \( T = ${texn(T)}\unit{s} \); za dobu \(T\) odezva dosáhne \( 1-\e^{-1} \approx 63\,\% \) ustálené hodnoty.`)});

/* A plot or diagram for the question: the fig property (any HTML), here a pole map. */
const SYS=[['1 2 5','stabilní'],['1 -1 4','nestabilní'],['1 0 4','na mezi stability'],['1 3 2','stabilní'],['1 1 -2','nestabilní']];
add('tema1',0,2,'tema1',()=>{const [den,ans]=pick(SYS);
 return SA('Systém má póly podle obrázku. Jaký je?',ans,['stabilní','nestabilní','na mezi stability'],'Stabilní = všechny póly v levé polorovině; póly na imaginární ose = mez stability.',{keep:true,fig:plotFig('pz','1',den)})});

/* Calculation with random numbers: NU(question, result, tolerance, unit, worked solution). */
add('tema1',0,2,'tema1',()=>{const a=2+R(9),b=3+R(7);return NU(`Kolik je ${a} × ${b}?`,a*b,0.01,'',`${a} × ${b} = <b>${a*b}</b>.`)});
}
