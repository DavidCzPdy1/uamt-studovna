/* Data for the shared parts of the guide (rendered by engine/guide.js).
   The second value of each item is an anchor = element id in guide.html. */
Studovna.guide={
required:[],
exam:[],
cardTopics:{hledani:'Prohledávání',meta:'Metaheuristiky',site:'Neuronové sítě'},
cards:[
 ['hledani',1,'Kdy existuje otevřený eulerovský tah?','Když jsou v souvislém grafu právě dva uzly lichého stupně. V jednom začíná, ve druhém končí.'],
 ['hledani',0,'Euler, nebo Hamilton: co prochází hrany?','Euler hrany (snadné), Hamilton uzly (NP-úplné).'],
 ['hledani',0,'Co znamená NP-úplné?','Řešení se dá ověřit v polynomiálním čase, ale polynomiální algoritmus, který ho vždy najde, není znám. Každou úlohu z NP lze na ni převést.'],
 ['hledani',0,'Co je kostra grafu?','Podgraf se všemi uzly, který je souvislý a nemá kružnice. Má n − 1 hran.'],
 ['hledani',0,'Kolik hran a hamiltonovských kružnic má Kₙ?','n(n − 1)/2 hran a (n − 1)!/2 kružnic.'],
 ['hledani',1,'Co si pamatuje BFS a co IDS?','BFS celé patro, O(b^d). IDS jen aktuální větev, lineárně v hloubce.'],
 ['hledani',0,'Jaká struktura je OPEN u BFS a DFS?','BFS fronta (FIFO), DFS zásobník (LIFO).'],
 ['hledani',1,'Přípustná heuristika?','Nikdy nepřecení: h(n) ≤ h*(n) ve všech uzlech.'],
 ['hledani',1,'Jak rychle ověřím konzistenci v neorientovaném grafu?','Na každé hraně musí být rozdíl h nejvýš cena hrany a h(cíl) = 0.'],
 ['hledani',1,'Co plyne z čeho: přípustná a konzistentní?','Konzistentní je vždy přípustná. Opačně ne.'],
 ['hledani',1,'Kdy testuje A* cíl?','Až když ho vyjímá z OPEN, ne když ho objeví.'],
 ['hledani',0,'Kdy se uzel vrací z CLOSED do OPEN?','U A* s nekonzistentní heuristikou, když se do něj najde levnější cesta.'],
 ['hledani',1,'Která metrika pro 8 směrů s diagonálou √2?','Octile: max + 0,41 · min.'],
 ['meta',1,'Co říká No Free Lunch?','V průměru přes všechny možné funkce jsou si algoritmy rovny. Volím podle typu úlohy.'],
 ['meta',0,'Explorace a exploatace?','Průzkum nových míst a zlepšování už nalezeného.'],
 ['meta',1,'Pořadí kroků GA?','Inicializace → ohodnocení → podmínka → selekce → křížení → mutace → nová generace → zpět na ohodnocení.'],
 ['meta',0,'Která selekce nesnese zápornou fitness?','Ruletová (a SUS). Pořadové a turnajové to nevadí.'],
 ['meta',1,'Gray → binárně: co udělám s 0 a s 1?','První bit opíšu. 0 = opiš předchozí bit výsledku, 1 = otoč ho.'],
 ['meta',0,'Co dělá F a CR v DE?','F je délka kroku, CR podíl složek převzatých z mutanta.'],
 ['meta',0,'Co je bází u DE/best/1?','Nejlepší jedinec celé populace, ne nejlepší z vylosovaných.'],
 ['meta',0,'pbest a gbest?','Nejlepší poloha jedné částice a nejlepší poloha celého hejna.'],
 ['meta',0,'Kolik sousedů má HC12 pro n bitů?','n + n(n − 1)/2.'],
 ['meta',0,'Kdy SA přijme zhoršení?','Když R < exp(−Δf/T), kde R je náhodné číslo mezi 0 a 1.'],
 ['meta',0,'Tři náhradní modely?','Polynomiální plocha odezvy, kriging, RBF.'],
 ['site',1,'Váhy z přímky přes (p; 0) a (0; q)?','w₁ = q, w₂ = p, b = −p·q. Pak zkontroluj stranu bodem.'],
 ['site',1,'Čím se liší ADALINE od perceptronu?','Chybu bere ze součtu před prahem, ne z výstupu 0/1.'],
 ['site',0,'Jak spolu souvisí ADALINE, LMS a Widrow–Hoffovo pravidlo?','ADALINE je model neuronu. LMS je pravidlo, kterým se učí, a Widrow–Hoffovo (delta) pravidlo je jeho jiný název.'],
 ['site',1,'δ výstupního neuronu se sigmoidou?','(y* − y) · y*(1 − y*).'],
 ['site',1,'δ skrytého neuronu?','Součet δ následujících neuronů krát váhy k nim, krát h(1 − h).'],
 ['site',1,'Gradient podle váhy?','δ neuronu krát vstup, který do váhy přichází.'],
 ['site',1,'Proč sigmoida způsobuje mizení gradientu?','Její derivace je nejvýš 0,25 a přes vrstvy se násobí.'],
 ['site',1,'Co udělá softmax, když ke všem logitům přičtu 5?','Nic, výstup se nezmění.'],
 ['site',0,'k v k-means a v k-NN?','Počet shluků a počet sousedů.'],
 ['site',0,'Co se v SOM upravuje?','Vítěz a jeho sousedé na mřížce.'],
 ['site',1,'Rozměr výstupu konvoluce?','⌊(n + 2p − k)/s⌋ + 1, u same ⌈n/s⌉.'],
 ['site',1,'Na čem nezávisí počet parametrů konvoluce?','Na výšce a šířce vstupu.'],
 ['site',0,'Kolik bran má LSTM a GRU?','LSTM tři, GRU dvě.'],
 ['site',0,'Proč attention dělí √d_k?','Aby se softmax nenasytil a gradient nezmizel.'],
 ['site',0,'K tříd s celočíselnými cíli: jaká ztráta v Kerasu?','sparse_categorical_crossentropy a softmax na K neuronech.']
]
};

/* ---------- interactive widgets ---------- */
{
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const ri=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),pick=a=>a[ri(0,a.length-1)];

/* graph search with a trace table (same algorithm as in questions.js) */
const F=(x,d=4)=>{let s=(+x).toFixed(d);if(d>0)s=s.replace(/\.?0+$/,'');if(s==='-0')s='0';return s.replace('.',',').replace('-','−')};
const eq=(a,b)=>Math.abs(a-b)<1e-9;
const MET={
 euklidd:['euklidovská, zaokrouhlená dolů',(a,b)=>Math.floor(Math.hypot(a[0]-b[0],a[1]-b[1])+1e-9)],
 euklid:['euklidovská (na 2 des. místa)',(a,b)=>Math.round(100*Math.hypot(a[0]-b[0],a[1]-b[1]))/100],
 manh:['Manhattan',(a,b)=>Math.abs(a[0]-b[0])+Math.abs(a[1]-b[1])],
 octile:['octile (na 2 des. místa)',(a,b)=>{const x=Math.abs(a[0]-b[0]),y=Math.abs(a[1]-b[1]);return Math.round(100*(Math.max(x,y)+(Math.SQRT2-1)*Math.min(x,y)))/100}],
 ceb:['Čebyšev',(a,b)=>Math.max(Math.abs(a[0]-b[0]),Math.abs(a[1]-b[1]))],
 nula:['h = 0 (A* = UCS)',()=>0]};

function randGraph(){
 const big=Math.random()<.4;
 const pos=big?{S:[0,ri(1,3)],A:[ri(2,3),ri(4,5)],B:[ri(2,3),ri(-1,0)],C:[ri(5,6),ri(3,4)],D:[ri(5,6),ri(-2,-1)],E:[ri(7,8),ri(0,1)],G:[10,ri(2,4)]}
  :{S:[0,ri(1,3)],A:[ri(2,4),ri(4,5)],B:[ri(2,4),ri(-1,0)],C:[ri(6,7),ri(3,4)],D:[ri(6,7),ri(-2,0)],G:[9,ri(1,3)]};
 let ed=big?[['S','A'],['S','B'],['A','B'],['A','C'],['B','D'],['B','C'],['C','E'],['C','G'],['D','E'],['E','G']]
  :[['S','A'],['S','B'],['A','B'],['A','C'],['B','C'],['B','D'],['C','D'],['C','G'],['D','G']];
 const opt=ed.map((x,i)=>i).filter(i=>['AB','BC','CD'].includes(ed[i].join('')));
 if(Math.random()<.5)ed.splice(pick(opt),1);
 return{pos,e:ed.map(([a,b])=>[a,b,Math.ceil(Math.hypot(pos[a][0]-pos[b][0],pos[a][1]-pos[b][1])-1e-9)+pick([0,0,1,1,2,3])])};
}
const nb=(g,u)=>g.e.filter(x=>x[0]===u||x[1]===u).map(x=>[x[0]===u?x[1]:x[0],x[2]]).sort((a,b)=>a[0]<b[0]?-1:1);
function hstar(g){const d={};Object.keys(g.pos).forEach(k=>d[k]=k==='G'?0:Infinity);
 for(let i=0;i<20;i++)g.e.forEach(([a,b,c])=>{d[a]=Math.min(d[a],d[b]+c);d[b]=Math.min(d[b],d[a]+c)});return d}
function hprops(g,h){const hs=hstar(g),bad=Object.keys(h).filter(n=>h[n]>hs[n]+1e-9),inc=[];
 g.e.forEach(([a,b,c])=>{if(h[a]>c+h[b]+1e-9)inc.push([a,b,c]);if(h[b]>c+h[a]+1e-9)inc.push([b,a,c])});
 return{hs,adm:!bad.length,bad,con:!inc.length&&h.G===0,inc}}
/* alg: ucs | greedy | astar; returns the rows of the trace table */
function search(g,alg,h){
 const f=(n,gv)=>alg==='ucs'?gv:alg==='greedy'?h[n]:gv+h[n];
 const open={S:{g:0,p:null}},closed={},steps=[],clo=[],snaps=[],snap=cur=>snaps.push({o:Object.keys(open),c:[...clo],cur});
 const show=()=>Object.keys(open).sort((a,b)=>f(a,open[a].g)-f(b,open[b].g)||(a<b?-1:1)).map(n=>{const o=open[n],p=o.p||'–';
  return alg==='ucs'?`${n} ${F(o.g)}/${p}`:alg==='greedy'?`${n} h=${F(h[n],2)}/${p}`:`${n} ${F(o.g)}+${F(h[n],2)}=${F(o.g+h[n],2)}/${p}`}).join(', ')||'–';
 steps.push(['–','inicializace',show(),'–']);snap(null);
 while(Object.keys(open).length){
  const n=Object.keys(open).sort((a,b)=>{const d=f(a,open[a].g)-f(b,open[b].g);return Math.abs(d)>1e-9?d:(a<b?-1:1)})[0];
  const o=open[n];delete open[n];closed[n]=o;clo.push(n);
  const lab=alg==='ucs'?`${n} (${F(o.g)})`:alg==='greedy'?`${n} (h=${F(h[n],2)})`:`${n} (${F(o.g)} / ${F(o.g+h[n],2)})`;
  if(n==='G'){steps.push([lab,'<b class="or">cíl, konec</b>',show(),'']);snap(n);
   const path=['G'];let q=o.p;while(q){path.unshift(q);q=closed[q].p}
   return{steps,snaps,path,cost:o.g,exp:steps.length-1}}
  const msg=[];
  nb(g,n).forEach(([m,c])=>{const ng=o.g+c;
   if(closed[m]){if(alg==='astar'&&ng<closed[m].g-1e-9){msg.push(`<b class="or">${m}: ${F(ng)} &lt; ${F(closed[m].g)}, vrací se z CLOSED do OPEN</b>`);delete closed[m];clo.splice(clo.indexOf(m),1);open[m]={g:ng,p:n}}return}
   if(!open[m]){open[m]={g:ng,p:n};msg.push(`vloženo ${m} ${F(ng)}`)}
   else if(alg!=='greedy'&&ng<open[m].g-1e-9){msg.push(`<b class="or">${m}: ${F(ng)} &lt; ${F(open[m].g)}, aktualizace</b>`);open[m]={g:ng,p:n}}
   else msg.push(alg==='greedy'?`${m} už je v OPEN`:`${m}: ${F(ng)} ${eq(ng,open[m].g)?'=':'&gt;'} ${F(open[m].g)}, ponechat`)});
  steps.push([lab,msg.join('; ')||'nic nového',show(),clo.join(', ')]);snap(n);
 }
 return{steps,snaps,path:[],cost:Infinity,exp:steps.length-1}}
function svgGraph(g,{axes=true,path=[],snap=null}={}){
 const xs=Object.values(g.pos).map(p=>p[0]),ys=Object.values(g.pos).map(p=>p[1]);
 const x0=Math.min(...xs)-.8,x1=Math.max(...xs)+.8,y0=Math.min(...ys)-.8,y1=Math.max(...ys)+.8,k=44,W=(x1-x0)*k+26,H=(y1-y0)*k+22;
 const X=x=>(x-x0)*k+24,Y=y=>(y1-y)*k+2;let s=`<svg class="uin-g" viewBox="0 0 ${W} ${H}" style="max-width:${W}px" role="img" aria-label="Zadaný graf">`;
 if(axes){for(let x=Math.ceil(x0);x<=x1;x++)s+=`<line class="gr" x1="${X(x)}" x2="${X(x)}" y1="0" y2="${H-20}"/><text class="ax" x="${X(x)}" y="${H-5}">${x}</text>`;
  for(let y=Math.ceil(y0);y<=y1;y++)s+=`<line class="gr" x1="22" x2="${W}" y1="${Y(y)}" y2="${Y(y)}"/><text class="ax" x="9" y="${Y(y)+4}">${y<0?'−'+-y:y}</text>`}
 const on=(a,b)=>path.some((p,i)=>i&&((path[i-1]===a&&p===b)||(path[i-1]===b&&p===a)));
 g.e.forEach(([a,b])=>{const p=g.pos[a],q=g.pos[b];s+=`<line class="ed${on(a,b)?' on':''}" x1="${X(p[0])}" y1="${Y(p[1])}" x2="${X(q[0])}" y2="${Y(q[1])}"/>`});
 g.e.forEach(([a,b,c])=>{if(c==null)return;const p=g.pos[a],q=g.pos[b],mx=X(p[0]*.5+q[0]*.5),my=Y(p[1]*.5+q[1]*.5);s+=`<rect class="lb" x="${mx-10}" y="${my-10}" width="20" height="20" rx="4"/><text class="ec" x="${mx}" y="${my+5}">${c}</text>`});
 Object.entries(g.pos).forEach(([n,p])=>s+=`<circle class="nd ${snap&&snap.cur===n?'cu':snap&&snap.c.includes(n)?'cl':snap&&snap.o.includes(n)?'op':''} ${n==='S'?'st':n==='G'&&g.pos.S?'go':''}" cx="${X(p[0])}" cy="${Y(p[1])}" r="15"/><text class="nt ${(n==='S'||(n==='G'&&g.pos.S))?'w':''}" x="${X(p[0])}" y="${Y(p[1])+5}">${n}</text>`);
 return s+'</svg>'}

if($('#uOut')){let g={pos:{S:[0,2],A:[3,4],B:[4,-1],C:[7,3],D:[7,-1],G:[9,3]},e:[["S","A",6],["S","B",8],["A","B",7],["A","C",8],["B","C",5],["B","D",4],["C","D",7],["C","G",2],["D","G",6]]},shown=1,res;
 const draw=()=>{const alg=$('#uAlg').value,m=$('#uMet').value,h={};for(const n in g.pos)h[n]=MET[m][1](g.pos[n],g.pos.G);res=search(g,alg,h);const p=hprops(g,h),best=hstar(g).S,done=shown>=res.steps.length;
  const N=Object.keys(g.pos),tb=(hd,rows)=>`<div class="scroll"><table><thead><tr>${hd.map(x=>`<th>${x}</th>`).join('')}</tr></thead><tbody>${rows.map(r=>`<tr>${r.map(x=>`<td>${x}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  $('#uMet').disabled=alg==='ucs';
  $('#uOut').innerHTML=`<div class="two"><div>${svgGraph(g,{path:done?res.path:[],snap:res.snaps[Math.min(shown,res.snaps.length)-1]})+'<p class="mut">modrý okraj = v OPEN, vyplněný barevně = právě vybraný, šedý = v CLOSED</p>'}</div><div>${alg==='ucs'?'':tb(['n',...N],[['h(n)',...N.map(n=>F(h[n],2))],['h*(n)',...N.map(n=>F(p.hs[n]))]])+`<p>Přípustná: <b>${p.adm?'ano':'ne'}</b>${p.adm?'':` (přeceňuje ${p.bad.join(', ')})`}, konzistentní: <b>${p.con?'ano':'ne'}</b>.</p>`}${done?`<p class="out">${res.path.join(' → ')}, cena ${F(res.cost)}</p><p>Počet expanzí: ${res.exp}. ${res.cost>best?`Není to optimum, nejlevnější cesta stojí ${best}.`:'Je to nejlevnější cesta.'}</p>`:''}</div></div>`+tb(['Krok','Expanduji','Co se stalo','OPEN po kroku','CLOSED'],res.steps.slice(0,shown).map((s,i)=>[i,...s]))};
 $('#uNext').onclick=()=>{shown=shown>=res.steps.length?1:shown+1;draw()};$('#uAll').onclick=()=>{shown=99;draw()};$('#uNew').onclick=()=>{g=randGraph();shown=1;draw()};$('#uAlg').onchange=$('#uMet').onchange=()=>{shown=1;draw()};draw()}

/* Gray code converter with the rule applied to every bit */
if($('#gOut')){const run=()=>{const s=$('#gIn').value.trim(),toGray=$('#gDir').value==='b',out=$('#gOut');if(!/^[01]{1,12}$/.test(s)){out.innerHTML='<p>Zadej 1 až 12 bitů, jen nuly a jedničky.</p>';return}
 let r=s[0];const why=['opiš'];for(let i=1;i<s.length;i++){if(toGray){r+=s[i-1]^s[i];why.push(`${s[i-1]}, ${s[i]}: ${s[i-1]===s[i]?'stejné':'různé'}`)}else{why.push(s[i]==='1'?'otoč '+r[i-1]:'opiš '+r[i-1]);r+=r[i-1]^s[i]}}
 const tr=(t,a)=>`<tr><th>${t}</th>${a.map(x=>`<td>${x}</td>`).join('')}</tr>`;out.innerHTML=`<div class="scroll"><table class="mx">${tr('Zadání',[...s])}${tr('Postup',why)}${tr('Výsledek',[...r].map(x=>`<b>${x}</b>`))}</table></div><p class="out">${r}</p><p>Desítkově ${parseInt(toGray?s:r,2)}.</p>`};
 $('#gIn').oninput=run;$('#gDir').onchange=run;run()}


/* ===== shared helpers for the new visual widgets (Studovna.sim / Studovna.plot) ===== */
const S=Studovna,fmt=(v,d=2)=>F(v,d);
const rng=seed=>()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296};
const gauss=r=>{let u=0,v=0;while(!u)u=r();while(!v)v=r();return Math.sqrt(-2*Math.log(u))*Math.cos(2*Math.PI*v)};
/* contour lines of f on a grid (marching squares) */
const contours=(g,f,[x0,x1,y0,y1],levels,n=60,c='line')=>{const dx=(x1-x0)/n,dy=(y1-y0)/n,V=[];for(let i=0;i<=n;i++){V.push([]);for(let j=0;j<=n;j++)V[i].push(f(x0+i*dx,y0+j*dy))}
 const ip=(a,b,va,vb,L)=>{const t=(L-va)/(vb-va);return [a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t]};
 for(const L of levels)for(let i=0;i<n;i++)for(let j=0;j<n;j++){const P=[[x0+i*dx,y0+j*dy],[x0+(i+1)*dx,y0+j*dy],[x0+(i+1)*dx,y0+(j+1)*dy],[x0+i*dx,y0+(j+1)*dy]],v=[V[i][j],V[i+1][j],V[i+1][j+1],V[i][j+1]],pts=[];
  for(let k=0;k<4;k++){const a=v[k],b=v[(k+1)%4];if((a<L)!==(b<L))pts.push(ip(P[k],P[(k+1)%4],a,b,L))}
  if(pts.length>=2)g.line(...pts[0],...pts[1],{c,w:1});if(pts.length===4)g.line(...pts[2],...pts[3],{c,w:1})}};
const btnRow=(host,defs,into)=>{const d=document.createElement('div');d.className='btns';d.innerHTML=defs.map(([k,t])=>`<button type="button" data-k="${k}">${t}</button>`).join('');if(into)into.append(d);else host.after(d);return d};
/* status line under a widget, or in its right pane (A.side) – texts that would crowd the drawing go here */
const statLine=(host,into,cls)=>{const d=document.createElement('div');d.className=cls||'res';d.setAttribute('aria-live','polite');if(into)into.append(d);else host.after(d);return d};

/* ===== BFS / DFS / IDS on the tree A–G: frontier, current node, visited ===== */
if($('#bfsW')){const T={A:['B','C'],B:['D','E'],C:['F','G'],D:[],E:[],F:[],G:[]},POS={A:[4,3],B:[2,2],C:[6,2],D:[1,1],E:[3,1],F:[5,1],G:[7,1]},DEP={A:0,B:1,C:1,D:2,E:2,F:2,G:2};
 let alg='bfs',open,closed,cur,lim,log,done;const goal='F';
 const reset=()=>{open=['A'];closed=[];cur=null;lim=0;done=false;log=[alg==='ids'?'IDS: limit hloubky 0, OPEN = [A]':'Inicializace: OPEN = [A], CLOSED = []']};
 const step=()=>{if(done)return;if(!open.length){if(alg==='ids'){lim++;open=['A'];closed=[];cur=null;log.push(`Limit nestačil – nový průchod s limitem ${lim}, začínám znovu od A.`);return}done=true;log.push('OPEN je prázdný, cíl nenalezen.');return}
  cur=alg==='bfs'?open.shift():open.pop();closed.push(cur);if(cur===goal){done=true;log.push(`Vybráno <b>${cur}</b> – je to cíl, konec. Prozkoumáno ${closed.length} uzlů.`);return}
  let ch=T[cur];if(alg==='ids'&&DEP[cur]>=lim)ch=[];const add=alg==='bfs'?ch:[...ch].reverse();open.push(...add);
  log.push(`Vybráno <b>${cur}</b> z ${alg==='bfs'?'začátku fronty':'vrcholu zásobníku'}${ch.length?`, potomci ${ch.join(', ')} do OPEN`:alg==='ids'&&T[cur].length?' – na limitu, potomky nerozvíjím':' – list'}.`)};
 reset();const A=S.sim($('#bfsW'),{world:[0,8,.4,3.6],h:230,draw(g){for(const [p,cs] of Object.entries(T))for(const c of cs)g.line(...POS[p],...POS[c],{c:'mut',w:2});
   for(const [n,p] of Object.entries(POS)){const st=n===cur?'acc':open.includes(n)?'c1':closed.includes(n)?'mut':'line';g.circle(...p,.28,{fill:n===cur?'acc':closed.includes(n)?'pan2':'bg',c:st,w:n===cur||open.includes(n)?3.5:2});
    g.text(...p,n,{c:n===cur?'bg':'ink',bold:true,size:15,align:'center'});if(closed.includes(n))g.text(p[0]+.34,p[1]+.28,String(closed.indexOf(n)+1),{c:'acc2',size:12,bold:true})}
   g.text(.1,3.45,`OPEN (${alg==='bfs'?'fronta':'zásobník'}): [${open.join(', ')}]`,{c:'c1',size:13,bold:true});g.text(.1,.55,`cíl = ${goal}`,{c:'mut',size:12})}});
 const out=document.createElement('div');out.className='res';out.setAttribute('aria-live','polite');const row=btnRow($('#bfsW'),[['bfs','BFS'],['dfs','DFS'],['ids','IDS'],['step','Další krok'],['reset','Znovu']]);row.after(out);
 const upd=()=>{A.paint();out.innerHTML=log.slice(-4).join('<br>')+`<br><span class="mut">Pořadí prozkoumání: ${closed.join(', ')||'–'} · modře = v OPEN, zvýrazněně = právě vybraný, šedě = CLOSED (číslo = pořadí).</span>`};
 row.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const k=b.dataset.k;if(k==='step')step();else{if(k!=='reset')alg=k;reset()}row.querySelectorAll('[data-k=bfs],[data-k=dfs],[data-k=ids]').forEach(x=>x.classList.toggle('on',x.dataset.k===alg));upd()});
 reset();row.querySelector('[data-k=bfs]').classList.add('on');upd()}

/* ===== landscape search (hill climbing, gradient descent, random, grid) – Studovna.sim ===== */
if($('#mW')){const f=x=>x*x+8*(1-Math.cos(Math.PI*x)),d=x=>2*x+8*Math.PI*Math.sin(Math.PI*x),q=x=>f(x)/10;let P=[],k=0,done=false,x=3.3,msg='',cand=[],A_m,A_s,A_o;
 const A=S.sim($('#mW'),{world:[-5.2,5.2,-.6,4.9],
  controls:[{id:'m',label:'Metoda',options:[['hc','horolezec'],['gd','gradientní sestup'],['rs','slepé (náhodné) hledání'],['gr','mřížka']],value:'hc'},{id:'s',label:'Start',min:-4.6,max:4.6,step:.1,value:3.3},{id:'o',label:'Velikost okolí (horolezec)',min:.2,max:2.6,step:.1,value:.4}],
  draw(g,st,p){if(p.m!==A_m||p.s!==A_s||p.o!==A_o){A_m=p.m;A_s=p.s;A_o=p.o;reset(p)}
   if(p.m==='hc')g.rect(Math.max(-5,x-p.o),-.1,Math.min(5,x+p.o)-Math.max(-5,x-p.o),4.9,{fill:'pan',c:'pan'});
   const pts=[];for(let i=0;i<=400;i++){const u=-5+i/40;pts.push([u,q(u)])}g.path(pts,{c:'c1',w:2.5});g.line(-5,0,5,0,{c:'line',w:1});
   for(const v of [-4,-2,0,2,4])g.text(v,-.3,String(v).replace('-','−'),{c:'mut',size:12,align:'center'});
   for(const v of cand)g.dot(v,q(v),{c:'line',size:3});for(const v of P)g.dot(v,q(v),{c:'mut',size:4});
   const z=p.m==='hc'||p.m==='gd'?x:P.length?P.reduce((u,v)=>f(v)<f(u)?v:u):null;if(z!==null){g.dot(z,q(z),{c:'acc',size:8});g.text(z,q(z),p.m==='hc'||p.m==='gd'?'teď':'nejlepší',{c:'acc',bold:true,dy:-16,align:'center'})}}});
 function reset(p){P=[];cand=[];k=0;done=false;x=p.s;if(p.m==='hc'||p.m==='gd')P=[x];msg='Nejnižší bod krajiny je v x = 0. Najde ho metoda?'}
 const end=v=>{done=true;return Math.abs(v)<.3?' Globální minimum nalezeno.':' Uvázl v lokálním minimu.'};
 const next=()=>{if(done)return;const p=A.p;k++;cand=[];
  if(p.m==='rs'){P.push(Math.random()*9.6-4.8);const b=P.reduce((u,v)=>f(v)<f(u)?v:u);msg=`Pokusů ${k}, nejlepší x = ${fmt(b)}, výška ${fmt(f(b))}.`}
  if(p.m==='gr'){P.push(-4.5+(k-1)*.9);const b=P.reduce((u,v)=>f(v)<f(u)?v:u);msg=`Bod mřížky ${k} z 11, nejlepší x = ${fmt(b)}.`;if(k===11){done=true;msg+=' Hotovo – mezi body mřížky mohlo minimum utéct.'}}
  if(p.m==='gd'){const gr=d(x);x-=.008*gr;P.push(x);msg=`Krok ${k}: sklon ${fmt(gr)}, posun proti sklonu na x = ${fmt(x)}.`;if(Math.abs(d(x))<.4)msg+=end(x)}
  if(p.m==='hc'){const n=Math.round(p.o*10);let b=x;for(let i=-n;i<=n;i++){const v=Math.round((x+i/10)*10)/10;if(v>=-5&&v<=5){cand.push(v);if(f(v)<f(b)-1e-9)b=v}}
   if(Math.abs(b-x)<1e-9)msg=`V okolí ±${fmt(p.o,1)} není nic nižšího, konec v x = ${fmt(x)}.`+end(x);else{x=b;P.push(b);msg=`Krok ${k}: z ${cand.length} sousedů (šedé tečky) je nejnižší x = ${fmt(b)}, přesun.`}}
  A.paint();$('#mTxt').textContent=msg};
 $('#mNext').onclick=next;$('#mReset').onclick=()=>{reset(A.p);A.paint();$('#mTxt').textContent=msg};reset(A.p);A.paint();$('#mTxt').textContent=msg}

/* ===== surrogate models – Studovna.plot ===== */
if($('#sW')){const xs=[0,1,3,4,6.5],ys=[8,4,6,3,7],mu=5.6,k=(a,b)=>Math.exp(-((a-b)**2)/2);
 const solve=(A,b)=>{A=A.map((r,i)=>[...r,b[i]]);const m=b.length;for(let i=0;i<m;i++){let p=i;for(let j=i+1;j<m;j++)if(Math.abs(A[j][i])>Math.abs(A[p][i]))p=j;[A[i],A[p]]=[A[p],A[i]];for(let j=0;j<m;j++)if(j!==i){const q=A[j][i]/A[i][i];for(let c=i;c<=m;c++)A[j][c]-=q*A[i][c]}}return A.map((r,i)=>r[m]/r[i])};
 const K=xs.map(a=>xs.map(b=>k(a,b))),w=solve(K,ys.map(y=>y-mu)),Sx=p=>xs.reduce((s,x)=>s+x**p,0),U=p=>xs.reduce((s,x,i)=>s+ys[i]*x**p,0),q=solve([[Sx(0),Sx(1),Sx(2)],[Sx(1),Sx(2),Sx(3)],[Sx(2),Sx(3),Sx(4)]],[U(0),U(1),U(2)]);
 const par=x=>q[0]+q[1]*x+q[2]*x*x,rbf=x=>mu+w.reduce((s,v,i)=>s+v*k(x,xs[i]),0),sd=x=>{const u=xs.map(a=>k(x,a)),z=solve(K,u);return 1.7*Math.sqrt(Math.max(0,1-u.reduce((s,v,i)=>s+v*z[i],0)))};
 const txt=['Polynom (RSM): jedna parabola pro všechno. Body obecně netrefí, jen se k nim přiblíží (nejmenší čtverce).','RBF: čárkované kopečky stojí u změřených bodů, plná křivka je jejich součet a prochází všemi body.','Kriging: podobná křivka a navíc pás nejistoty (±2σ) – u změřených bodů je úzký, mezi nimi a mimo ně široký. Tam se vyplatí měřit příště.'];
 const draw=m=>{const marks=xs.map((x,i)=>({x,y:ys[i],shape:'dot',c:6,size:6}));
  const ser=m===0?[{fn:par,c:1,label:'polynom 2. řádu'}]:m===1?[{fn:rbf,c:1,label:'součet RBF'},...xs.map((c,i)=>({fn:x=>mu+w[i]*k(x,c),c:5,dash:'dash',thin:true,label:i?undefined:'jednotlivé kopečky'}))]:[{fn:rbf,c:1,label:'kriging – odhad'},{fn:x=>rbf(x)+2*sd(x),c:3,dash:'dash',label:'±2σ'},{fn:x=>rbf(x)-2*sd(x),c:3,dash:'dash'}];
  S.plot($('#sW'),{h:280,x:{label:'x',min:-.3,max:7.2},y:{label:'f(x)',min:-1,max:13},legend:true,series:ser,marks});$('#sTxt').textContent=txt[m];$$('[data-sur]').forEach(b=>{b.classList.toggle('on',+b.dataset.sur===m);b.setAttribute('aria-pressed',+b.dataset.sur===m)})};
 $$('[data-sur]').forEach(b=>b.onclick=()=>draw(+b.dataset.sur));draw(0)}

/* ===== genetic algorithm on a 1D landscape ===== */
if($('#gaW')){const L=10,f=x=>{x=x/1023*10;return 6+3*Math.sin(1.3*x)+2*Math.sin(3.1*x+1)+.4*x},X=x=>x/1023*10;const r=Math.random;
 let pop,gen,best,hist,lastMsg,parents=[];
 const bits=n=>n.toString(2).padStart(L,'0'),init=()=>{pop=Array.from({length:10},()=>Math.floor(r()*1024));gen=0;best=Math.max(...pop.map(f));hist=[[0,best]];parents=[];lastMsg='Náhodná počáteční populace 10 jedinců po 10 bitech.'};
 init();const A=S.sim($('#gaW'),{world:[-.3,10.3,-.3,4.2],
  controls:[{id:'sel',label:'Selekce',options:[['rul','ruleta'],['tur','turnaj (t = 2)'],['rank','pořadová']],value:'tur'},{id:'pc',label:'pravděpodobnost křížení',min:0,max:1,step:.05,value:.8},{id:'pm',label:'mutace na bit',min:0,max:.2,step:.01,value:.03},{id:'el',label:'elitismus (nejlepší přežije)',type:'check',value:true}],
  draw(g){const pts=[];for(let i=0;i<=200;i++)pts.push([i/20,.27*f(i/200*1023)]);g.path(pts,{c:'c1',w:2.2});g.line(0,0,10,0,{c:'line',w:1});
   for(const p of parents)g.dot(X(p),.27*f(p),{c:'c5',size:8});for(const p of pop)g.dot(X(p),.27*f(p),{c:'acc',size:5});
   const b=pop.reduce((u,v)=>f(v)>f(u)?v:u);g.text(X(b),.27*f(b),'nejlepší',{c:'acc',bold:true,dy:-16,align:'center'})}});
 const out=document.createElement('div');out.className='res';const row=btnRow($('#gaW'),[['g','Jedna generace'],['g10','10 generací'],['r','Nová populace']]);row.after(out);
 const select=p=>{const fit=pop.map(f);if(p.sel==='rul'){const s=fit.reduce((a,b)=>a+b,0);let t=r()*s;for(let i=0;i<pop.length;i++){t-=fit[i];if(t<=0)return pop[i]}return pop[pop.length-1]}
  if(p.sel==='tur'){const a=Math.floor(r()*pop.length),b=Math.floor(r()*pop.length);return fit[a]>fit[b]?pop[a]:pop[b]}
  const idx=pop.map((v,i)=>i).sort((a,b)=>fit[a]-fit[b]),tot=pop.length*(pop.length+1)/2;let t=r()*tot;for(let k=0;k<idx.length;k++){t-=k+1;if(t<=0)return pop[idx[k]]}return pop[idx[idx.length-1]]};
 const generation=(p,verbose)=>{const nw=[],par=[];let cx=0,mu=0;const elite=pop.reduce((u,v)=>f(v)>f(u)?v:u);if(p.el)nw.push(elite);
  while(nw.length<pop.length){let a=select(p),b=select(p);par.push(a,b);if(r()<p.pc){const c=1+Math.floor(r()*(L-1)),m=(1<<(L-c))-1;[a,b]=[(a&~m)|(b&m),(b&~m)|(a&m)];cx++}
   for(const ch of [a,b]){let v=ch;for(let i=0;i<L;i++)if(r()<p.pm){v^=1<<i;mu++}if(nw.length<pop.length)nw.push(v)}}
  pop=nw;gen++;parents=par;best=Math.max(best,...pop.map(f));hist.push([gen,best]);if(verbose)lastMsg=`Generace ${gen}: vybráno ${par.length} rodičů (fialově), ${cx}× jednobodové křížení, ${mu} mutovaných bitů${p.el?', nejlepší jedinec předán beze změny (elitismus)':''}. Příklad jedince: ${bits(pop[1])} → x = ${fmt(X(pop[1]))}.`};
 const upd=()=>{A.paint();const b=pop.reduce((u,v)=>f(v)>f(u)?v:u);out.innerHTML=`<b>Generace ${gen}</b> · nejlepší fitness ${fmt(f(b))} · průměr ${fmt(pop.reduce((s,v)=>s+f(v),0)/pop.length)}<br>`+lastMsg+`<br><span class="mut">Nejlepší dosud: ${fmt(best)} (globální maximum ≈ ${fmt(Math.max(...Array.from({length:1024},(_, i)=>f(i))))}). Zkus mutaci 0 bez elitismu – populace rychle zdegeneruje do jednoho místa (ztráta diverzity).</span>`};
 row.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const k=b.dataset.k;if(k==='r')init();else for(let i=0;i<(k==='g10'?10:1);i++)generation(A.p,true);upd()});init();upd()}

/* ===== DE: building the mutant and trial vector in 2D ===== */
if($('#deW')){const fn=(x,y)=>x*x+y*y;let pts,seed=3;
 const roll=()=>{const r=rng(seed);pts=Array.from({length:8},()=>[r()*8-4,r()*8-4]);const ix=[...pts.keys()].sort(()=>r()-.5);return {i:ix[0],r1:ix[1],r2:ix[2],r3:ix[3],cr:[r(),r()],jr:Math.floor(r()*2)}};let R=roll();
 const A=S.sim($('#deW'),{world:[-6.5,6.5,-6.5,6.5],side:true,controls:[{id:'F',label:'mutační konstanta F',min:.1,max:1.5,step:.05,value:.5},{id:'CR',label:'práh křížení CR',min:0,max:1,step:.05,value:.7}],
  draw(g,st,p){contours(g,fn,[-6.5,6.5,-6.5,6.5],[1,4,9,16,25,36],60,'line');const P=pts,xi=P[R.i],a=P[R.r1],b=P[R.r2],c=P[R.r3],v=[a[0]+p.F*(b[0]-c[0]),a[1]+p.F*(b[1]-c[1])];
   const u=[0,1].map(j=>R.cr[j]<=p.CR||j===R.jr?v[j]:xi[j]),win=fn(...u)<=fn(...xi);
   for(const q of P)g.dot(...q,{c:'mut',size:4});g.arrow(...c,...b,{c:'c5',w:2,dash:[5,4]});g.arrow(...a,...v,{c:'c5',w:2.5});
   g.dot(...xi,{c:'ink',size:6});g.text(...xi,'xᵢ',{c:'ink',bold:true,dx:8,dy:-8});g.dot(...a,{c:'c1',size:5});g.text(...a,'r1',{c:'c1',dx:8,dy:-8});g.dot(...b,{c:'c1',size:5});g.text(...b,'r2',{c:'c1',dx:8,dy:-8});g.dot(...c,{c:'c1',size:5});g.text(...c,'r3',{c:'c1',dx:8,dy:-8});
   g.dot(...v,{c:'c5',size:6});g.text(...v,'v',{c:'c5',bold:true,size:15,dx:9,dy:14});g.circle(...u,.18,{c:win?'c3':'c2',w:3});g.text(...u,'u',{c:win?'c3':'c2',bold:true,size:15,dx:-12,dy:-14,align:'right'});
   const _o=$('#deOut');if(_o)_o.innerHTML=`v = r1 + F·(r2 − r3) = (${fmt(v[0])}; ${fmt(v[1])}) · křížení: náhodná čísla ${R.cr.map(fmt).join(' a ')} vs. CR = ${fmt(p.CR)}, složka ${R.jr+1} se z v bere vždy → u = (${fmt(u[0])}; ${fmt(u[1])})<br>Selekce: f(u) = ${fmt(fn(...u))} ${win?'≤':'>'} f(xᵢ) = ${fmt(fn(...xi))} → <b>${win?'u nahradí xᵢ':'xᵢ zůstává'}</b>. `}});
 const row=btnRow($('#deW'),[['n','Nové losování']],A.side);const o=statLine(null,A.side);o.id='deOut';statLine(null,A.side,'mut').innerHTML='<b>xᵢ</b> = cílový jedinec, <b>r1, r2, r3</b> = tři další náhodní jedinci, fialová čárkovaná šipka = rozdíl r2 − r3, plná fialová = jeho F-násobek přiložený k r1 → mutant <b>v</b>. Kroužek <b>u</b> = zkušební vektor po křížení (zelený vyhrál nad xᵢ, červený prohrál).';row.onclick=()=>{seed=Math.floor(Math.random()*1e6);R=roll();A.paint()};A.paint()}

/* ===== PSO swarm on a multimodal 2D function ===== */
if($('#psoW')){const fn=(x,y)=>x*x+y*y+6-3*Math.cos(2*x)-3*Math.cos(2*y);
 let psoSt=null;const A=S.sim($('#psoW'),{world:[-5,5,-5,5],side:true,dt:.1,
  controls:[{id:'w',label:'setrvačnost w',min:0,max:1.2,step:.05,value:.7},{id:'c1',label:'c₁ (vlastní zkušenost)',min:0,max:3,step:.1,value:1.5},{id:'c2',label:'c₂ (zkušenost hejna)',min:0,max:3,step:.1,value:1.5}],
  init:()=>{const r=Math.random,P=Array.from({length:14},()=>{const x=[r()*9-4.5,r()*9-4.5];return {x,v:[r()-.5,r()-.5],p:[...x]}});const g=P.reduce((a,b)=>fn(...b.p)<fn(...a.p)?b:a).p;return {P,g:[...g],k:0,acc:0}},
  step(s,dt,p){s.acc+=dt;if(s.acc<.4)return;s.acc=0;s.k++;const r=Math.random;for(const q of s.P){for(let j=0;j<2;j++){q.v[j]=p.w*q.v[j]+p.c1*r()*(q.p[j]-q.x[j])+p.c2*r()*(s.g[j]-q.x[j]);q.v[j]=Math.max(-2,Math.min(2,q.v[j]));q.x[j]=Math.max(-5,Math.min(5,q.x[j]+q.v[j]))}
   if(fn(...q.x)<fn(...q.p))q.p=[...q.x];if(fn(...q.p)<fn(...s.g))s.g=[...q.p]}},
  draw(g,s){contours(g,fn,[-5,5,-5,5],[2,5,9,14,20,28,38],60,'line');for(const q of s.P){g.dot(...q.p,{c:'line',size:3});g.arrow(...q.x,q.x[0]+q.v[0]*.6,q.x[1]+q.v[1]*.6,{c:'c1',w:1.5,head:7});g.dot(...q.x,{c:'c1',size:4})}
   g.dot(...s.g,{c:'acc',size:7});g.text(...s.g,'gbest',{c:'acc',bold:true,dx:8,dy:-8});if(psoSt)psoSt.innerHTML=`<b>Iterace ${s.k}</b> · f(gbest) = ${fmt(fn(...s.g))} (minimum 0 je v počátku)`}});
 psoSt=statLine(null,A.side);statLine(null,A.side,'mut').innerHTML='Modré tečky s šipkou = částice a jejich rychlost, šedé tečky = pbest (nejlepší místo, kde byla daná částice), růžová = gbest hejna. Malé w a velké c₂ → hejno se rychle stáhne (a může uvíznout), velké w → dlouho létá.';A.paint()}

/* ===== simulated annealing on the same landscape ===== */
if($('#saW')){const f=x=>x*x+8*(1-Math.cos(Math.PI*x));
 const saSt=statLine($('#saW'));S.sim($('#saW'),{world:[-5.2,5.2,-.5,4.7],dt:.05,
  controls:[{id:'T0',label:'počáteční teplota T₀',min:1,max:80,step:1,value:30},{id:'a',label:'ochlazování α (T ← αT)',min:.8,max:.99,step:.01,value:.95},{id:'s',label:'velikost kroku',min:.2,max:2,step:.1,value:1}],
  init:p=>({x:4.2,T:p.T0,k:0,last:null,acc:0,best:4.2}),resetOnChange:true,
  step(s,dt,p){s.acc+=dt;if(s.acc<.15)return;s.acc=0;if(s.T<.05)return;const c=Math.max(-5,Math.min(5,s.x+(Math.random()*2-1)*p.s)),df=f(c)-f(s.x),P=df<=0?1:Math.exp(-df/s.T),R=Math.random(),ok=R<P;
   s.last={c,ok,df,P};if(ok)s.x=c;if(f(s.x)<f(s.best))s.best=s.x;s.T*=p.a;s.k++},
  draw(g,s){const pts=[];for(let i=0;i<=400;i++){const u=-5+i/40;pts.push([u,f(u)/10])}g.path(pts,{c:'c1',w:2.2});g.line(-5,0,5,0,{c:'line',w:1});
   if(s.last){g.dot(s.last.c,f(s.last.c)/10,{c:s.last.ok?'c3':'c2',size:6});g.line(s.x,f(s.x)/10,s.last.c,f(s.last.c)/10,{c:s.last.ok?'c3':'c2',w:1,dash:[4,4]})}
   g.dot(s.x,f(s.x)/10,{c:'acc',size:8});saSt.innerHTML=`<b>Krok ${s.k}</b> · T = ${fmt(s.T)} · x = ${fmt(s.x)}${s.last?` · Δf = ${fmt(s.last.df)}, P = ${fmt(s.last.P)} → ${s.last.ok?'přijato':'odmítnuto'}`:''}<br><span class="mut">nejlepší dosud x = ${fmt(s.best)}</span>`},
  trace:{label:'T a f(x)',window:20,min:0,y:[{label:'teplota T',f:s=>s.T,c:4},{label:'f(x)',f:s=>f(s.x),c:1}]}})}

/* ===== perceptron learning in 2D ===== */
if($('#percW')){const D=[[1,1,0],[2,1,0],[1,2,0],[2.5,2,0],[3,1,0],[4,4,1],[5,3,1],[4,5,1],[5,5,1],[3.5,4.5,1]];let w,b,i,ep,msg;
 const reset=()=>{w=[-.5,.5];b=0;i=0;ep=0;msg='Start: w = (−0,5; 0,5), b = 0. Body jdou postupně; váhy se mění jen při chybě.'};
 reset();let hd=null;const A=S.sim($('#percW'),{world:[0,6,0,6],side:true,controls:[{id:'eta',label:'krok učení η',min:.05,max:1,step:.05,value:.2}],
  draw(g){g.grid(1);const yv=p=>w[0]*p[0]+w[1]*p[1]+b>=0?1:0;
   if(Math.abs(w[1])>1e-6){g.line(0,-b/w[1],6,-(b+6*w[0])/w[1],{c:'acc',w:3})}else if(Math.abs(w[0])>1e-6)g.line(-b/w[0],0,-b/w[0],6,{c:'acc',w:3});
   D.forEach((p,k)=>{const bad=yv(p)!==p[2];g.circle(p[0],p[1],.16,{fill:p[2]?'c1':'bg',c:bad?'c2':'c1',w:bad?3.5:2});if(k===(i+D.length-1)%D.length&&(i||ep))g.circle(p[0],p[1],.3,{c:'acc2',w:2})});
   if(hd)hd.innerHTML=`<b>Epocha ${ep}</b> · w = (${fmt(w[0])}; ${fmt(w[1])}), b = ${fmt(b)} · špatně zařazených: ${D.filter(p=>yv(p)!==p[2]).length}`}});
 const step=()=>{const p=D[i],y=w[0]*p[0]+w[1]*p[1]+b>=0?1:0,e=p[2]-y,eta=A.p.eta;if(e){w=[w[0]+eta*e*p[0],w[1]+eta*e*p[1]];b+=eta*e;msg=`Bod (${p[0]}; ${p[1]}) třídy ${p[2]}: výstup ${y} – <b>chyba</b> t − y = ${e}, w ← w + η(t − y)x = (${fmt(w[0])}; ${fmt(w[1])}), b = ${fmt(b)}.`}else msg=`Bod (${p[0]}; ${p[1]}) třídy ${p[2]}: výstup ${y} – správně, nic se nemění.`;i=(i+1)%D.length;if(!i)ep++};
 const row=btnRow($('#percW'),[['s','Další bod'],['e','Celá epocha'],['r','Znovu']],A.side);hd=statLine(null,A.side);const out=statLine(null,A.side);statLine(null,A.side,'mut').innerHTML='Plné body = třída 1, prázdné = třída 0, červený okraj = zatím špatně zařazený, kroužek = naposledy zpracovaný bod. Přímka je hranice w₁x₁ + w₂x₂ + b = 0.';
 row.onclick=e=>{const k=e.target.closest('button')?.dataset.k;if(!k)return;if(k==='r')reset();else if(k==='s')step();else{const e0=ep;do step();while(ep===e0)}A.paint();out.innerHTML=msg};reset();A.paint();out.innerHTML=msg}

/* one neuron: type weights and bias, watch the decision line move */
if($('#nW')){const f=(v,d=2)=>{const s=String(+(+v).toFixed(d));return s.replace('.',',').replace('-','−')},pr=v=>v<0?`(${f(v)})`:f(v),num=s=>{const v=parseFloat(String(s).replace(/−/g,'-').replace(',','.'));return Number.isFinite(v)?v:null};
 const ids=[['#nW1','#nR1'],['#nW2','#nR2'],['#nB','#nR3']],LOG={and:[[0,0,0,1],[1,1,-1.5]],or:[[0,1,1,1],[1,1,-.5]],nand:[[1,1,1,0],[-1,-1,1.5]],xor:[[0,1,1,0],null]};
 let w=[1,1,-2],pts=[],sol=null,lo=0,hi=1,q=null,msg='';
 const z=(x,y)=>w[0]*x+w[1]*y+w[2],out=(x,y)=>z(x,y)>=-1e-9?1:0;
 /* points [x, y, wanted output]; the line task keeps a margin around its hidden line */
 const task=()=>{const t=$('#nTask').value;q=null;msg='';if(LOG[t]){lo=-.5;hi=1.5;pts=[[0,0],[0,1],[1,0],[1,1]].map((p,i)=>[...p,LOG[t][0][i]]);sol=LOG[t][1]}
  else{lo=-1;hi=6;const a=ri(3,6),c=ri(2,5),s=pick([1,1,-1]);sol=[s*c,s*a,-s*a*c];pts=[];for(let i=0;i<900&&pts.length<12;i++){const x=ri(0,11)/2,y=ri(0,11)/2,v=sol[0]*x+sol[1]*y+sol[2],k=v>0?1:0;if(Math.abs(v)<a*c*.15||pts.filter(p=>p[2]===k).length>5||pts.some(p=>Math.hypot(p[0]-x,p[1]-y)<.8))continue;pts.push([x,y,k])}}
  $('#nNew').disabled=!!LOG[t]};
 const clip=()=>{const c=[[lo,lo],[hi,lo],[hi,hi],[lo,hi]],o=[];c.forEach((p,i)=>{const n=c[(i+1)%4],a=z(...p),b=z(...n);if(a>=0)o.push(p);if((a>=0)!==(b>=0)){const t=a/(a-b);o.push([p[0]+t*(n[0]-p[0]),p[1]+t*(n[1]-p[1])])}});return o};
 const edge=()=>{const c=[[lo,lo],[hi,lo],[hi,hi],[lo,hi]],o=[];c.forEach((p,i)=>{const n=c[(i+1)%4],a=z(...p),b=z(...n);if((a>=0)!==(b>=0)){const t=a/(a-b);o.push([p[0]+t*(n[0]-p[0]),p[1]+t*(n[1]-p[1])])}});return o};
 let G=null;const spec={world:[0,1,0,1],alt:'Body, dělicí přímka a vybarvená oblast s výstupem 1',draw(g){G=g;const st=hi-lo>3?1:.5,A=clip(),E=edge();
  if(A.length>2)g.poly(A,{fill:'c6',stroke:false,alpha:.18});g.grid(st);g.line(lo,0,hi,0,{c:'mut',w:1});g.line(0,lo,0,hi,{c:'mut',w:1});
  for(let v=Math.ceil(lo/st)*st+st;v<hi-1e-9;v+=st){g.text(v,0,f(v),{c:'mut',size:11,align:'center',dy:10});if(Math.abs(v)>1e-9)g.text(0,v,f(v),{c:'mut',size:11,align:'right',dx:-5})}
  g.text(hi,0,'x₁',{c:'mut',size:13,align:'right',dx:-4,dy:-10});g.text(0,hi,'x₂',{c:'mut',size:13,dx:6,dy:10});
  if(E.length===2)g.line(...E[0],...E[1],{c:'acc',w:3});
  pts.forEach(([x,y,t])=>{if(out(x,y)!==t)g.circle(x,y,14/g.k,{c:'acc',w:3});if(t)g.dot(x,y,{c:'c6',size:7});else{const r=8/g.k;g.poly([[x,y+r],[x+r,y-.75*r],[x-r,y-.75*r]],{c:'c4',fill:'c4',w:1})}});
  if(q){const r=7/g.k,[x,y]=q;g.path([[x-r,y-r],[x+r,y-r],[x+r,y+r],[x-r,y+r],[x-r,y-r]],{c:'ink',w:2.5})}}};
 let SM=null;const draw=()=>{spec.world=[lo,hi,lo,hi];if(SM)SM.paint();const ok=pts.filter(([x,y,t])=>out(x,y)===t).length;
  $('#nOk').textContent=ok===pts.length?`Všechny body jsou správně.`:`Správně ${ok} z ${pts.length} bodů.`;
  const [a,c,b]=w;$('#nEq').innerHTML=a||c?`<b>Přímka:</b> ${pr(a)}·x₁ + ${pr(c)}·x₂ + ${pr(b)} = 0<br>${a?`osu x₁ protíná v ${f(-b/a)}`:'osu x₁ neprotíná'}, ${c?`osu x₂ v ${f(-b/c)}`:'osu x₂ neprotíná'}`:`Obě váhy jsou 0, přímka neexistuje. Výstup je všude ${b>=0?1:0}.`;
  $('#nPt').innerHTML=q?`<b>Bod (${f(q[0])}; ${f(q[1])}):</b> z = ${pr(a)}·${pr(q[0])} + ${pr(c)}·${pr(q[1])} + ${pr(b)} = ${f(z(...q))} → výstup <b>${out(...q)}</b>`:'<span class="gn">● má dát 1</span>, <span class="or">▲ má dát 0</span>. Špatně zařazené body jsou v kroužku.';
  $('#nMsg').innerHTML=msg};
 const put=(n,skip)=>{w=n;ids.forEach(([t,r],i)=>{if(skip!==t)$(t).value=f(w[i]);$(r).value=w[i]});draw()};
 ids.forEach(([t,r],i)=>{$(t).oninput=()=>{const v=num($(t).value);$(t).setAttribute('aria-invalid',v===null);if(v===null)return;msg='';const n=[...w];n[i]=v;put(n,t)};$(r).oninput=()=>{msg='';const n=[...w];n[i]=+$(r).value;put(n)}});
 $('#nTask').onchange=()=>{task();draw()};$('#nNew').onclick=()=>{task();draw()};
 $('#nSol').onclick=()=>{if(sol){msg='Správný je i každý kladný násobek těchto čísel.';put([...sol])}else{msg='Řešení neexistuje, funkce XOR není lineárně separabilní.';draw()}};
 task();spec.world=[lo,hi,lo,hi];SM=S.sim($('#nW'),spec);SM.cv.style.cursor='crosshair';
 SM.cv.onclick=e=>{const r=SM.cv.getBoundingClientRect(),g=hi-lo>3?10:20,c=v=>Math.round(Math.min(hi,Math.max(lo,v))*g)/g;q=[c((e.clientX-r.left-G.px(0))/G.k),c((G.py(0)-(e.clientY-r.top))/G.k)];draw()};
 put(w)}


/* ADALINE on the same data: LMS, targets -1 / +1 so that net = 0 is the boundary */
if($('#adaW')){const D=[[1,1,0],[2,1,0],[1,2,0],[2.5,2,0],[3,1,0],[4,4,1],[5,3,1],[4,5,1],[5,5,1],[3.5,4.5,1]];let w,b,i,ep,msg,hd=null;const net=p=>w[0]*p[0]+w[1]*p[1]+b,tg=p=>p[2]?1:-1,mse=()=>D.reduce((s,p)=>s+(tg(p)-net(p))**2,0)/D.length,bad=p=>(net(p)>=0?1:0)!==p[2];
 const reset=()=>{w=[-.5,.5];b=0;i=0;ep=0;msg='Start: w = (−0,5; 0,5), b = 0, stejně jako u perceptronu. Požadovaný výstup t je −1 a +1.'};reset();
 const A=S.sim($('#adaW'),{world:[0,6,0,6],side:true,controls:[{id:'eta',label:'krok učení η',min:.005,max:.04,step:.005,value:.02}],
  draw(g){g.grid(1);if(Math.abs(w[1])>1e-6)g.line(0,-b/w[1],6,-(b+6*w[0])/w[1],{c:'acc',w:3});else if(Math.abs(w[0])>1e-6)g.line(-b/w[0],0,-b/w[0],6,{c:'acc',w:3});
   D.forEach((p,k)=>{const e=bad(p);g.circle(p[0],p[1],.16,{fill:p[2]?'c1':'bg',c:e?'c2':'c1',w:e?3.5:2});if(k===(i+D.length-1)%D.length&&(i||ep))g.circle(p[0],p[1],.3,{c:'acc2',w:2})});
   if(hd)hd.innerHTML=`<b>Epocha ${ep}</b> · w = (${fmt(w[0])}; ${fmt(w[1])}), b = ${fmt(b)}<br>průměrná kvadratická chyba: <b>${F(mse(),3)}</b> · špatně zařazených: ${D.filter(bad).length}`}});
 const step=()=>{const p=D[i],n=net(p),t=tg(p),e=t-n,d=A.p.eta*e,ok=!bad(p);w=[w[0]+d*p[0],w[1]+d*p[1]];b+=d;msg=`Bod (${fmt(p[0])}; ${fmt(p[1])}), t = ${fmt(t)}: net = ${fmt(n)}, chyba t − net = ${fmt(e)}. Bod byl zařazen ${ok?'<b>správně</b>, váhy se přesto upraví':'<b>špatně</b>, váhy se upraví'} o η · chyba · vstup.`;i=(i+1)%D.length;if(!i)ep++};
 const row=btnRow($('#adaW'),[['s','Další bod'],['e','Celá epocha'],['t','20 epoch'],['r','Znovu']],A.side);hd=statLine(null,A.side);const o=statLine(null,A.side);statLine(null,A.side,'mut').innerHTML='Plné body = třída 1 (t = +1), prázdné = třída 0 (t = −1), červený okraj = špatně zařazený, kroužek = naposledy zpracovaný bod.';
 row.onclick=x=>{const k=x.target.closest('button')?.dataset.k;if(!k)return;if(k==='r')reset();else if(k==='s')step();else{const e0=ep+(k==='t'?20:1);while(ep<e0)step();msg=`Dokončena epocha ${ep}. Chyba klesá stále pomaleji a ustálí se, na nulu se nedostane: přímka nemůže dát všem bodům přesně −1 nebo +1.`}A.paint();o.innerHTML=msg};A.paint();o.innerHTML=msg}

/* ===== RBF network in 1D: fit measured points with a weighted sum of three bumps ===== */
if($('#rbfW')){const C=[2,5,8],P=[[.6,.6],[1.3,1.2],[2.1,1.5],[3,1],[3.9,-.1],[4.9,-.9],[5.9,-.5],[6.9,.7],[7.8,1.3],[8.7,1],[9.5,.4]],START=[1,.5,.5,.5];let st=null,msg='',auto=false;
 const phi=(x,j,s)=>Math.exp(-((x-C[j])**2)/(2*s*s)),net=(x,p)=>[p.w1,p.w2,p.w3].reduce((a,w,j)=>a+w*phi(x,j,p.s),0),mse=p=>P.reduce((a,[x,y])=>a+(net(x,p)-y)**2,0)/P.length;
 /* least squares for a fixed width: normal equations, Cramer's rule */
 const best=s=>{const M=C.map((_,i)=>C.map((_,j)=>P.reduce((a,[x])=>a+phi(x,i,s)*phi(x,j,s),0))),r=C.map((_,i)=>P.reduce((a,[x,y])=>a+phi(x,i,s)*y,0)),det=m=>m[0][0]*(m[1][1]*m[2][2]-m[1][2]*m[2][1])-m[0][1]*(m[1][0]*m[2][2]-m[1][2]*m[2][0])+m[0][2]*(m[1][0]*m[2][1]-m[1][1]*m[2][0]),d=det(M);return C.map((_,k)=>det(M.map((q,i)=>q.map((v,j)=>j===k?r[i]:v)))/d)};
 const A=S.sim($('#rbfW'),{world:[0,10,-2.2,2.4],side:true,alt:'Naměřené body a výstup RBF sítě se třemi neurony',controls:[{id:'s',label:'šířka σ',min:.3,max:2,step:.1,value:START[0]},...[1,2,3].map(i=>({id:'w'+i,label:'váha w'+'₁₂₃'[i-1],min:-2.5,max:2.5,step:.05,value:START[i]}))],onControl:()=>{if(!auto)msg=''},
  draw(g,_,p){const W=[p.w1,p.w2,p.w3],xs=Array.from({length:201},(_,i)=>i/20);g.grid(1);g.line(0,0,10,0,{c:'mut',w:1.5});
   C.forEach((c,j)=>{g.path(xs.map(x=>[x,W[j]*phi(x,j,p.s)]),{c:['c1','c3','c4'][j],w:2,dash:[5,4]});g.dot(c,0,{c:['c1','c3','c4'][j],size:5});g.text(c,0,'c'+'₁₂₃'[j],{c:'mut',size:12,align:'center',dy:14})});
   P.forEach(([x,y])=>g.line(x,y,x,net(x,p),{c:'c2',w:2}));g.path(xs.map(x=>[x,net(x,p)]),{c:'acc',w:3.5});P.forEach(([x,y])=>g.dot(x,y,{c:'ink',size:5}));
   if(st){const e=mse(p);st.innerHTML=`Průměrná kvadratická chyba: <b>${F(e,3)}</b><br>${msg||(e<.03?'<b>Hotovo:</b> křivka prochází blízko všech bodů.':p.s<.6?'<b>Malá σ:</b> úzké kopečky. Mezi středy je výstup téměř nulový a body tam nelze trefit.':'Uprav váhy tak, aby se křivka přiblížila bodům.')}`}}});
 const set=v=>{auto=true;A.side.querySelectorAll('input[type=range]').forEach((r,i)=>{r.value=v[i];r.dispatchEvent(new Event('input'))});auto=false;A.paint()};
 const row=btnRow($('#rbfW'),[['b','Najít nejlepší váhy'],['r','Znovu']],A.side);st=statLine(null,A.side);{const l=statLine(null,A.cv.parentElement,'mut');l.innerHTML='Tečky = naměřené hodnoty, svislé úsečky = chyba v nich, plná čára = výstup sítě, čárkovaně = odezvy neuronů násobené vahou. Středy c₁ až c₃ jsou pevné.'}
 row.onclick=x=>{const k=x.target.closest('button')?.dataset.k;if(!k)return;if(k==='r'){msg='';set(START)}else{msg=`Nejlepší váhy pro σ = ${fmt(A.p.s)}, spočítané metodou nejmenších čtverců. Zkus jinou σ a spočítej je znovu.`;set([A.p.s,...best(A.p.s)])}};A.paint()}

/* ===== self-organizing map: a lattice of neurons adapts to 2D data; the flat map next to it is the result ===== */
if($('#somW')){const N=6,MAX=2000,FR=[['třešeň','c2',1.3,4.7],['jablko','c3',4.6,4.3],['citron','c5',3.2,1.2]];let D,W,n,last,bmu,mv=null,st=null,map=null;
 const gs=()=>Math.sqrt(-2*Math.log(1-Math.random()))*Math.cos(2*Math.PI*Math.random());
 const data=t=>{const r=Math.random;return Array.from({length:220},(_,q)=>{if(t==='ring'){const a=r()*2*Math.PI,k=1.7+r()*.9;return[3+k*Math.cos(a),3+k*Math.sin(a),-1]}if(t==='fruit'){const f=FR[q%3],c=v=>Math.min(5.8,Math.max(.2,v));return[c(f[2]+.33*gs()),c(f[3]+.33*gs()),q%3]}return[.5+r()*5,.5+r()*5,-1]})};
 const reset=t=>{D=data(t);W=Array.from({length:N*N},()=>[2.6+Math.random()*.8,2.6+Math.random()*.8]);n=0;last=null;bmu=-1;mv=null};reset('fruit');
 const al=()=>.5*Math.pow(.02/.5,Math.min(1,n/MAX)),ra=()=>3*Math.pow(.4/3,Math.min(1,n/MAX)),near=p=>{let b=1e9,k=0;W.forEach((w,q)=>{const d=(w[0]-p[0])**2+(w[1]-p[1])**2;if(d<b){b=d;k=q}});return k};
 /* one cell per neuron: how many inputs it wins, coloured by the prevailing kind */
 const drawMap=()=>{const H=W.map(()=>[0,0,0,0]);D.forEach(p=>H[near(p)][p[2]<0?3:p[2]]++);
  map.innerHTML=H.map((h,q)=>{const k=h.reduce((a,b)=>a+b),m=h.indexOf(Math.max(...h)),f=FR[m];return`<span style="display:grid;place-items:center;aspect-ratio:1;border-radius:4px;border:${q===bmu?'2px solid var(--c4)':'1px solid var(--line)'};font-size:13px;font-weight:600;${k?`background:color-mix(in srgb,var(--${f?f[1]:'c1'}) ${Math.min(65,22+4*k)}%,transparent)`:''}">${k?(f?f[0][0].toUpperCase():k):''}</span>`}).join('')};
 const A=S.sim($('#somW'),{world:[0,6,0,6],side:true,alt:'Data a mřížka neuronů samoorganizační mapy',controls:[{id:'d',label:'data',options:[['fruit','ovoce (tři druhy)'],['sq','čtverec'],['ring','prstenec']],value:'fruit'}],onControl:(s,v)=>reset(v.d),
  draw(g,_,p){D.forEach(q=>g.dot(q[0],q[1],{c:q[2]<0?'mut':FR[q[2]][1],size:3}));for(let i=0;i<N;i++)for(let j=0;j<N;j++){const a=W[i*N+j];if(j<N-1)g.line(...a,...W[i*N+j+1],{c:'c1',w:1.5});if(i<N-1)g.line(...a,...W[(i+1)*N+j],{c:'c1',w:1.5})}
   if(mv)mv.old.forEach((o,q)=>{const w=W[q];if(Math.hypot(w[0]-o[0],w[1]-o[1])>.12)g.line(...o,...w,{c:'c4',w:1.5,dash:[3,3]})});
   W.forEach((w,q)=>g.dot(w[0],w[1],{c:q===bmu?'c4':'c1',size:q===bmu?8:4}));if(last)g.circle(last[0],last[1],.14,{c:'ink',w:2.5});
   if(p.d==='fruit'){g.text(5.9,.15,'velikost →',{c:'mut',size:12,align:'right'});g.text(.1,5.85,'↑ sladkost',{c:'mut',size:12})}
   if(map)drawMap();
   if(st)st.innerHTML=`<b>Vstupů: ${n}</b> · α = ${fmt(al())} · poloměr okolí ${fmt(ra(),1)}`+(n>=MAX?'<br>Učení skončilo.'+(p.d==='fruit'?' Na mapě leží každý druh ovoce pohromadě.':''):!n?'<br>Mapa je zatím neuspořádaná. Zkus nejdřív několikrát Jeden vstup.':mv?`<br><b>1.</b> Předložen vstup${last[2]<0?'':' '+FR[last[2]][0]} (${fmt(last[0])}; ${fmt(last[1])}).<br><b>2.</b> Vítěz je neuron v řádku ${Math.floor(bmu/N)+1}, sloupci ${bmu%N+1}, ležel nejblíž.<br><b>3.</b> Vítěz se posunul o ${Math.round(100*mv.a)} % cesty ke vstupu, jeho sousedé na mřížce o ${Math.round(100*mv.a*Math.exp(-1/(2*mv.r*mv.r)))} %.`:'')}});
 const step=()=>{if(n>=MAX)return;mv={old:W.map(w=>[...w]),a:al(),r:ra()};last=D[Math.floor(Math.random()*D.length)];bmu=near(last);const a=al(),r=ra(),bi=Math.floor(bmu/N),bj=bmu%N;
  W.forEach((w,q)=>{const d=(Math.floor(q/N)-bi)**2+(q%N-bj)**2,h=Math.exp(-d/(2*r*r));w[0]+=a*h*(last[0]-w[0]);w[1]+=a*h*(last[1]-w[1])});n++};
 const row=btnRow(null,[['1','Jeden vstup'],['100','100 vstupů'],['2000','Celé učení'],['r','Znovu']],A.side);st=statLine(null,A.side);
 statLine(null,A.side).innerHTML='<b>Mapa</b> (jedno políčko = jeden neuron)<div id="somM" role="img" aria-label="Mapa 6 krát 6 neuronů obarvená podle dat, která k nim patří" style="display:grid;grid-template-columns:repeat(6,1fr);gap:3px;max-width:230px;margin-top:8px"></div>';map=$('#somM');
 statLine(null,A.cv.parentElement,'mut').innerHTML='V grafu jsou body data a modrá mřížka neurony. Kroužek je právě předložený vstup, oranžově vítěz a čárkovaně posun neuronů. Na mapě písmeno značí druh, který u neuronu převažuje (T třešeň, J jablko, C citron), prázdné políčko nemá žádná data. U čtverce a prstence je na mapě počet dat.';
 row.onclick=e=>{const q=e.target.closest('button')?.dataset.k;if(!q)return;if(q==='r')reset(A.p.d);else{for(let i=0;i<+q;i++)step();if(q!=='1')mv=null}A.paint()};A.paint()}

/* backpropagation on the 2-2-1 example (x1, x2 → h → y*): forward values above the edges, gradients below, one stage per click */
if($('#bpW')){const X=[.5,1],P0={w1:.6,w2:-.2,b:.3,v:.5,c:.1},sg=z=>1/(1+Math.exp(-z));let P,k,it,V,hist,bpSt=null,bpTx=null;
 const N={x1:[1.1,5.3],x2:[1.1,3.3],b1:[1.1,1.3],h:[5.2,3.3],b2:[5.2,.8],o:[8.7,3.3]};
 const reset=()=>{P={...P0};k=0;it=1;V={};hist=[]};reset();
 const STAGES=['start','zh','h','zo','y','E','do','gvc','dh','gw','upd'];
 const calc=t=>{const y=A.p.t,eta=A.p.eta;
  if(t==='zh')V.zh=P.w1*X[0]+P.w2*X[1]+P.b;if(t==='h')V.h=sg(V.zh);if(t==='zo')V.zo=P.v*V.h+P.c;if(t==='y')V.y=sg(V.zo);if(t==='E')V.E=.5*(V.y-y)**2;
  if(t==='do')V.do=(V.y-y)*V.y*(1-V.y);if(t==='gvc'){V.gv=V.do*V.h;V.gc=V.do}if(t==='dh')V.dh=V.do*P.v*V.h*(1-V.h);if(t==='gw'){V.gw1=V.dh*X[0];V.gw2=V.dh*X[1];V.gb=V.dh}
  if(t==='upd'){V.old={...P};P={w1:P.w1-eta*V.gw1,w2:P.w2-eta*V.gw2,b:P.b-eta*V.gb,v:P.v-eta*V.gv,c:P.c-eta*V.gc};hist.push(V.E)}};
 const has=t=>STAGES.indexOf(t)<=k;
 const A=S.sim($('#bpW'),{world:[0,10,0,6.2],side:true,controls:[{id:'t',label:'požadovaný výstup y',min:0,max:1,step:.1,value:0},{id:'eta',label:'rychlost učení η',min:.1,max:3,step:.1,value:1}],
  onControl(){reset()},
  draw(g,s,p){const st=STAGES[k],hot=(...a)=>a.includes(st);
   const edge=(a,b,lab,val,grad,on,gon)=>{const [x1,y1]=N[a],[x2,y2]=N[b],dx=x2-x1,dy=y2-y1,L=Math.hypot(dx,dy),u=[dx/L,dy/L],r=.42;
    g.arrow(x1+u[0]*r,y1+u[1]*r,x2-u[0]*r,y2-u[1]*r,{c:on||gon?'acc':'mut',w:on||gon?3:1.6});
    const mx=x1+dx*.5,my=y1+dy*.5;g.text(mx,my,lab,{c:'ink',bold:true,size:13,align:'center',dy:-14});
    if(val!=null)g.text(mx,my,val,{c:'acc2',size:12,align:'center',dy:2});if(grad!=null)g.text(mx,my,grad,{c:'c2',size:12,align:'center',dy:17})};
   const node=(n,t,sub,on,side,up)=>{const [x,y]=N[n];g.circle(x,y,.42,{c:on?'acc':'ink',fill:'pan',w:on?3:1.8});g.text(x,y,t,{c:'ink',bold:true,align:'center',size:14});if(side)g.text(x-.5,y,side,{c:'ink',size:13,align:'right'});if(sub)g.text(x,up?y+.42:y-.42,sub,{c:'acc2',size:12,align:'center',dy:up?-12:12})};
   const f=v=>v==null?null:F(v,4);
   edge('x1','h',`w₁ = ${F(P.w1,4)}`,has('zh')?`${F(X[0])}·w₁`:null,has('gw')?`∂E/∂w₁ = ${f(V.gw1)}`:null,hot('zh'),hot('gw','upd'));
   edge('x2','h',`w₂ = ${F(P.w2,4)}`,has('zh')?`${F(X[1])}·w₂`:null,has('gw')?`∂E/∂w₂ = ${f(V.gw2)}`:null,hot('zh'),hot('gw','upd'));
   edge('b1','h',`b = ${F(P.b,4)}`,null,has('gw')?`∂E/∂b = ${f(V.gb)}`:null,hot('zh'),hot('gw','upd'));
   edge('h','o',`v = ${F(P.v,4)}`,has('zo')?`h·v`:null,has('gvc')?`∂E/∂v = ${f(V.gv)}`:null,hot('zo'),hot('gvc','dh','upd'));
   edge('b2','o',`c = ${F(P.c,4)}`,null,has('gvc')?`∂E/∂c = ${f(V.gc)}`:null,hot('zo'),hot('gvc','upd'));
   node('x1','x₁',null,false,F(X[0]));node('x2','x₂',null,false,F(X[1]));node('b1','1',null,false);node('b2','1',null,false);
   node('h','h',has('h')?`z = ${f(V.zh)}, h = ${f(V.h)}`:has('zh')?`z = ${f(V.zh)}`:null,hot('zh','h','dh'));
   node('o','y*',has('y')?`z = ${f(V.zo)}, y* = ${f(V.y)}`:has('zo')?`z = ${f(V.zo)}`:null,hot('zo','y','do'),null,true);
   if(has('dh'))g.text(N.h[0],N.h[1]+.42,`δₕ = ${f(V.dh)}`,{c:'c2',bold:true,size:13,align:'center',dy:-12});
   if(has('do'))g.text(N.o[0],N.o[1]-.42,`δₒ = ${f(V.do)}`,{c:'c2',bold:true,size:13,align:'center',dy:14});
   if(has('E'))g.text(N.o[0],N.o[1]+1.15,`E = ${f(V.E)}`,{c:hot('E')?'acc':'ink',bold:true,size:14,align:'center'});
   const T=[`Iterace ${it}. Parametry jsou na hranách, vstupy x₁ = 0,5 a x₂ = 1, požadovaný výstup y = ${F(p.t)}. Začni dopředným průchodem.`,
    `Součet skrytého neuronu: z = w₁x₁ + w₂x₂ + b = ${F(P.w1,4)}·0,5 + ${F(P.w2,4)}·1 + ${F(P.b,4)} = <b>${f(V.zh)}</b>`,
    `Výstup skrytého neuronu: h = σ(z) = σ(${f(V.zh)}) = <b>${f(V.h)}</b>`,
    `Součet výstupního neuronu: z = v·h + c = ${F(P.v,4)}·${f(V.h)} + ${F(P.c,4)} = <b>${f(V.zo)}</b>`,
    `Výstup sítě: y* = σ(${f(V.zo)}) = <b>${f(V.y)}</b>. Dopředný průchod je hotový.`,
    `Chyba: E = ½(y* − y)² = ½(${f(V.y)} − ${F(p.t)})² = <b>${f(V.E)}</b>. Teď zpětný průchod.`,
    `Chyba výstupního neuronu: δₒ = (y* − y) · y*(1 − y*) = ${f(V.y-p.t)} · ${f(V.y*(1-V.y))} = <b>${f(V.do)}</b>`,
    `Gradienty vah do výstupu: ∂E/∂v = δₒ · h = <b>${f(V.gv)}</b>, ∂E/∂c = δₒ · 1 = <b>${f(V.gc)}</b>`,
    `Chyba se vrací přes váhu v: δₕ = δₒ · v · h(1 − h) = ${f(V.do)} · ${F(P.v,4)} · ${f(V.h*(1-V.h))} = <b>${f(V.dh)}</b>. Použije se <b>původní</b> v.`,
    `Gradienty vah do skrytého neuronu: ∂E/∂w₁ = δₕ·x₁ = <b>${f(V.gw1)}</b>, ∂E/∂w₂ = δₕ·x₂ = <b>${f(V.gw2)}</b>, ∂E/∂b = δₕ = <b>${f(V.gb)}</b>`,
    V.old?`Úprava všech parametrů najednou: w ← w − η·∂E/∂w (η = ${F(p.eta)}). Např. v: ${F(V.old.v,4)} − ${F(p.eta)}·${f(V.gv)} = <b>${F(P.v,4)}</b>, w₁: ${F(V.old.w1,4)} → <b>${F(P.w1,4)}</b>.`:''][k];
   if(bpTx)bpTx.innerHTML=T;if(bpSt)bpSt.innerHTML=`<b>Krok ${k} z ${STAGES.length-1}</b>`+(hist.length?` · E po iteracích: ${hist.map(e=>F(e,4)).join(' → ')}`:'')}});
 const row=btnRow($('#bpW'),[['s','Další krok'],['i','Celá iterace'],['r','Znovu']],A.side);bpSt=statLine(null,A.side);bpTx=statLine(null,A.side);
 statLine(null,A.side,'mut').innerHTML='<span style="color:var(--acc2)">Touto barvou</span> hodnoty dopředného průchodu, <span style="color:var(--c2)">touto</span> gradienty zpětného. Zvýrazněné hrany a uzly se právě počítají. Když změníš y nebo η, výpočet začne znovu.';
 const next=()=>{if(k===STAGES.length-1){k=0;it++;V={}}else{k++;calc(STAGES[k])}};
 row.onclick=e=>{const t=e.target.closest('button')?.dataset.k;if(!t)return;if(t==='r')reset();else if(t==='s')next();else{if(k===STAGES.length-1)next();while(k<STAGES.length-1)next()}A.paint()};A.paint()}

/* ===== k-means and k-NN in 2D ===== */
if($('#kmW')){const r0=rng(5),PTS=[];for(const [cx,cy] of [[1.5,1.5],[4.5,2],[3,4.6]])for(let i=0;i<12;i++)PTS.push([cx+gauss(r0)*.55,cy+gauss(r0)*.55]);
 const COL=['c1','c3','c4','c5'];let C,lab,phase,it,trail;
 const reset=k=>{const r=Math.random;C=Array.from({length:k},()=>[...PTS[Math.floor(r()*PTS.length)]]);trail=C.map(c=>[[...c]]);lab=PTS.map(()=>-1);phase=0;it=0};
 const sse=()=>PTS.reduce((s,p,i)=>lab[i]<0?s:s+(p[0]-C[lab[i]][0])**2+(p[1]-C[lab[i]][1])**2,0);
 reset(3);let kmSt=null;const A=S.sim($('#kmW'),{world:[-.2,6.2,-.2,6.2],side:true,controls:[{id:'k',label:'počet shluků k',options:[[2,'2'],[3,'3'],[4,'4']],value:3}],onControl:(s,v)=>reset(+v.k),
  draw(g){g.grid(1);PTS.forEach((p,i)=>g.dot(...p,{c:lab[i]<0?'mut':COL[lab[i]],size:4}));C.forEach((c,j)=>{g.path(trail[j],{c:COL[j],w:1.5,dash:[4,3]});g.rect(c[0]-.13,c[1]-.13,.26,.26,{fill:COL[j],c:'ink',w:1.5})});
   if(kmSt)kmSt.innerHTML=`<b>Kolo ${it}</b>${lab[0]>=0?` · SSE = ${fmt(sse())}`:''}<br>Další krok: ${phase?'<b>posun center</b> do průměru jejich bodů':'<b>přiřazení</b> každého bodu k nejbližšímu centru'}.`}});
 const row=btnRow($('#kmW'),[['s','Další krok'],['r','Nová náhodná centra']],A.side);kmSt=statLine(null,A.side);statLine(null,A.side,'mut').innerHTML='Šedé body ještě nejsou přiřazené, barva bodu = jeho shluk, čtvereček = centrum, čárkovaně cesta centra. Když se přiřazení přestane měnit, algoritmus skončil (SSE už neklesá).';row.onclick=e=>{const k=e.target.closest('button')?.dataset.k;if(!k)return;
  if(k==='r')reset(+A.p.k);else if(!phase){lab=PTS.map(p=>{let b=0,bd=1e9;C.forEach((c,j)=>{const d=(p[0]-c[0])**2+(p[1]-c[1])**2;if(d<bd){bd=d;b=j}});return b});phase=1;it++}
  else{C=C.map((c,j)=>{const m=PTS.filter((p,i)=>lab[i]===j);return m.length?[m.reduce((s,p)=>s+p[0],0)/m.length,m.reduce((s,p)=>s+p[1],0)/m.length]:c});C.forEach((c,j)=>trail[j].push([...c]));phase=0}A.paint()};reset(3);A.paint()}
if($('#knnW')){const r0=rng(9),D=[];for(let i=0;i<14;i++)D.push([1.5+gauss(r0)*.8,1.8+gauss(r0)*.8,'A']);for(let i=0;i<14;i++)D.push([4+gauss(r0)*.8,4+gauss(r0)*.8,'B']);
 let knSt=null;const KA=S.sim($('#knnW'),{world:[-.2,6.2,-.2,6.2],side:true,controls:[{id:'x',label:'nový bod x',min:0,max:6,step:.05,value:2.9},{id:'y',label:'nový bod y',min:0,max:6,step:.05,value:3.1},{id:'k',label:'k',min:1,max:15,step:2,value:3}],
  draw(g,s,p){g.grid(1);const ds=D.map(q=>[Math.hypot(q[0]-p.x,q[1]-p.y),q]).sort((a,b)=>a[0]-b[0]),nn=ds.slice(0,p.k),R=nn[nn.length-1][0],nA=nn.filter(q=>q[1][2]==='A').length,cls=nA>p.k-nA?'A':'B';
   g.circle(p.x,p.y,R,{c:'mut',w:1,dash:[4,4]});for(const [,q] of nn)g.line(p.x,p.y,q[0],q[1],{c:'line',w:1});
   for(const q of D)g.dot(q[0],q[1],{c:q[2]==='A'?'c1':'c4',size:5});for(const [,q] of nn)g.circle(q[0],q[1],.13,{c:'ink',w:2});
   g.circle(p.x,p.y,.17,{fill:cls==='A'?'c1':'c4',c:'ink',w:2});if(knSt)knSt.innerHTML=`<b>k = ${p.k}:</b> mezi sousedy ${nA}× A a ${p.k-nA}× B → <b>třída ${cls}</b>`}});
 knSt=statLine(null,KA.side);statLine(null,KA.side,'mut').innerHTML='Modře třída A, oranžově třída B. Velký bod s černým okrajem je nový bod (barva = přidělená třída), čárkovaná kružnice ohraničuje jeho k nejbližších sousedů. Liché k brání remíze.';KA.paint()}

/* ===== convolution: the kernel slides over the image ===== */
if($('#convW')){const I=[[1,2,0,3,1,0],[0,1,2,1,3,1],[2,0,1,0,2,2],[1,3,0,2,1,0],[0,1,2,3,0,1],[2,2,1,0,1,3]];
 const KER={lap:[[0,1,0],[1,-4,1],[0,1,0]],edge:[[-1,0,1],[-2,0,2],[-1,0,1]],blur:[[1,1,1],[1,1,1],[1,1,1]],sharp:[[0,-1,0],[-1,5,-1],[0,-1,0]]},NAME={lap:'Laplace',edge:'Sobel (svislé hrany)',blur:'součet 3 × 3 (rozmazání)',sharp:'zaostření'};let pos=0,ker='lap';
 const host=$('#convW');host.innerHTML=`<div class="btns conv-ctl"><label>Jádro <select id="convK">${Object.keys(KER).map(k=>`<option value="${k}">${NAME[k]}</option>`).join('')}</select></label><button type="button" id="convN">Posunout okénko</button><button type="button" id="convA">Spočítat vše</button><label style="display:flex;gap:8px;align-items:center"><input type="checkbox" id="convR" style="width:auto;min-height:0"> ReLU na výstupu</label></div><div id="convG"></div><p id="convT" class="res"></p>`;
 let all=false;const val=(r,c)=>{const K=KER[ker];let s=0;for(let i=0;i<3;i++)for(let j=0;j<3;j++)s+=I[r+i][c+j]*K[i][j];return $('#convR').checked?Math.max(0,s):s};
 const draw=()=>{const r=Math.floor(pos/4),c=pos%4,K=KER[ker];
  const cell=(v,on,head)=>`<td style="${on?'background:var(--acc);color:var(--on-acc,#fff);font-weight:700':head?'background:var(--pan2)':''}">${String(v).replace('-','−')}</td>`;
  const img=`<table class="mat">${I.map((row,i)=>`<tr>${row.map((v,j)=>cell(v,i>=r&&i<r+3&&j>=c&&j<c+3)).join('')}</tr>`).join('')}</table>`;
  const kt=`<table class="mat">${K.map(row=>`<tr>${row.map(v=>cell(v,false,true)).join('')}</tr>`).join('')}</table>`;
  const out=`<table class="mat">${[0,1,2,3].map(i=>`<tr>${[0,1,2,3].map(j=>{const k=i*4+j;return cell(all||k<=pos?val(i,j):'·',k===pos)}).join('')}</tr>`).join('')}</table>`;
  $('#convG').innerHTML=`<div><b>Obraz 6 × 6</b>${img}</div><div><b>Jádro 3 × 3</b>${kt}</div><div><b>Výstup 4 × 4</b> (valid, krok 1)${out}</div>`;
  const terms=[];for(let i=0;i<3;i++)for(let j=0;j<3;j++)if(K[i][j])terms.push(`${I[r+i][c+j]}·${K[i][j]<0?'('+String(K[i][j]).replace('-','−')+')':K[i][j]}`);
  $('#convT').innerHTML=`Pozice (${r+1}, ${c+1}): ${terms.join(' + ')} = <b>${String(val(r,c)).replace('-','−')}</b>. Výstup je menší o 2 v každém směru: (6 − 3)/1 + 1 = 4.`};
 $('#convK').onchange=e=>{ker=e.target.value;pos=0;all=false;draw()};$('#convN').onclick=()=>{pos=(pos+1)%16;draw()};$('#convA').onclick=()=>{all=true;draw()};$('#convR').onchange=draw;draw()}

/* ===== activation functions and their derivatives ===== */
if($('#actW')){const fns={sig:['sigmoida',z=>1/(1+Math.exp(-z)),z=>{const s=1/(1+Math.exp(-z));return s*(1-s)}],tanh:['tanh',Math.tanh,z=>1-Math.tanh(z)**2],relu:['ReLU',z=>Math.max(0,z),z=>z>0?1:0],leaky:['leaky ReLU (α = 0,1)',z=>z>0?z:.1*z,z=>z>0?1:.1]};
 const ch=document.createElement('div');$('#actW').before(ch);const v=S.ui.controls(ch,[{id:'f',label:'Funkce',options:Object.entries(fns).map(([k,a])=>[k,a[0]]),value:'sig'},{id:'d',label:'ukázat derivaci',type:'check',value:true}],()=>draw());
 const draw=()=>{const [n,fn,dn]=fns[v.f];S.plot($('#actW'),{h:250,x:{label:'z',min:-5,max:5},y:{label:'',min:-1.2,max:v.f==='relu'||v.f==='leaky'?5:1.2},legend:true,series:[{fn,c:1,label:n},...(v.d?[{fn:dn,c:4,dash:'dash',label:'derivace'}]:[])]})};draw()}

}
