/* Studovna – question building blocks for the drill. Loaded before the subject's questions.js.
   See CONTRIBUTING.md, section on drill questions. */
(function(){
const R=n=>Math.floor(Math.random()*n),pick=a=>a[R(a.length)];
const shuf=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=R(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
const sample=(a,n)=>shuf(a).slice(0,n);
const uniq=a=>[...new Set(a)];
const fmt=(x,d=1)=>(+x).toFixed(d).replace('.',',');
/* number for a formula (decimal comma without extra space): \( T = ${texn(0.5)} \) */
const texn=(x,d=2)=>String(+(+x).toFixed(d)).replace('.','{,}');
/* plot for a question (engine/plot.js): fig: plotFig('pz', '1', '1 2 5') – kinds: bode, nyquist, step, impulse, pz, rlocus */
const plotFig=(kind,num,den,attrs='')=>`<div class="ctrl" data-plot="${kind}" data-num="${num}" data-den="${den}" ${attrs}></div>`;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
/* question builders */
const S=(q,ans,wrong,expl,o={})=>({type:'single',q,ans,opts:shuf([ans,...sample(uniq(wrong).filter(w=>w!==ans),o.n??3)]),expl,...o});
const SA=(q,ans,all,expl,o={})=>({type:'single',q,ans,opts:o.keep?[...all]:shuf(all),expl,...o});/* show all options */
const M=(q,good,bad,expl,o={})=>({type:'multi',q,ans:[...good],opts:shuf([...good,...bad]),expl,...o});
const TF=(st,v,expl,o={})=>({type:'single',q:'Pravda, nebo nepravda?',stmt:st,ans:v?'Pravda':'Nepravda',opts:['Pravda','Nepravda'],keep:true,expl,...o});
const MT=(q,pairs,expl,extra=[],o={})=>({type:'match',q,pairs,rights:shuf(uniq([...pairs.map(p=>p[1]),...extra])),expl,...o});
const OR=(q,items,expl,o={})=>{let st;do{st=shuf(items)}while(items.length>1&&st.every((x,i)=>x===items[i]));return {type:'order',q,items,start:st,expl,...o}};
const NU=(q,val,tol,unit,expl,o={})=>({type:'num',q,val,tol,unit,expl,...o});
/* classify helper: pool [[item,cat]], ask single or match */
function cls(pool,cats,qf,ef,o={}){
 if(Math.random()<(o.pm??.3)){const it=[];const used=new Set();for(const p of shuf(pool)){if(!used.has(p[1])){used.add(p[1]);it.push(p)}if(it.length>=Math.min(4,cats.length))break}
  return MT(o.mq||'Přiřaď ke každé položce správnou kategorii.',it.map(p=>[p[0],p[1]]),ef?it.map(p=>ef(p)).join('<br>'):'',o.extra?cats:[])}
 const p=pick(pool);return cats.length<=5?SA(qf(p[0]),p[1],cats,ef?ef(p):'',{keep:!!o.keep}):S(qf(p[0]),p[1],cats,ef?ef(p):'')}
const tfPool=(pool)=>{const p=pick(pool);return TF(p[0],p[1],p[2]||'')};
const svg=(inner,vb='0 0 120 80',w=200)=>`<svg viewBox="${vb}" width="${w}" role="img" aria-label="obrázek k otázce">${inner}</svg>`;
const G=[],TOP={},SEC={};
/* add(topic, required 0/1, weight, guide anchor, generator) */
const add=(t,req,w,a,f)=>G.push({t,req,w,a,f});
Studovna.drill={R,pick,shuf,sample,uniq,fmt,texn,plotFig,esc,S,SA,M,TF,MT,OR,NU,cls,tfPool,svg,add,G,TOP,SEC,
 topics:o=>Object.assign(TOP,o),sections:o=>Object.assign(SEC,o)};
})();
