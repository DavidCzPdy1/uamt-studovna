/* Studovna – drill (engine). Questions come from the subject's questions.js via Studovna.drill. */
{
const {G,TOP,SEC,R,pick,shuf,sample,uniq,fmt,esc}=Studovna.drill;
const META=Studovna.meta||{};
const GUIDE='../subjects/'+Studovna.subject+'/guide.html';
document.getElementById('dTitle').textContent=(META.code?META.code+': ':'')+'jedna otázka za druhou';
document.getElementById('dGuide').href=GUIDE;

/* ===== LINK TO THE GUIDE ===== */
function guideLink(){if(!cur)return;const g=G[cur.gi],a=g?g.a:cur.t;$('#fb').insertAdjacentHTML('beforeend',`<p data-no-gloss style="margin:.7em 0 0;font-size:14px"><a href="${GUIDE}#${a}" target="_blank" rel="noopener">Výklad v příručce: ${esc(SEC[a]||TOP[cur.t])} →</a></p>`)}

/* ===== ENGINE ===== */
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const store=Studovna.store;
const saved=store.get('drill',{});
let topics=new Set(saved.topics&&saved.topics.length?saved.topics:Object.keys(TOP)),reqOnly=!!(saved.req??saved.pz);
let st=saved.st||{ok:0,n:0,streak:0,per:{}};
let queue=[],recent=[],hist=[],cur=null,done=false,sel=new Set(),ord=[];
const save=()=>store.set('drill',{topics:[...topics],req:reqOnly,st});
const TYP={single:'Vyber jednu',multi:'Vyber více',match:'Přiřaď',order:'Seřaď',num:'Vypočítej'};
if(Studovna.req().none)reqOnly=false;
function eligible(){return G.filter(g=>topics.has(g.t)&&(!reqOnly||g.req))}
function reshuf(q){q=JSON.parse(JSON.stringify(q));if((q.type==='single'&&!q.keep)||q.type==='multi')q.opts=shuf(q.opts);if(q.type==='match')q.rights=shuf(q.rights);if(q.type==='order'){let s;do{s=shuf(q.items)}while(s.every((x,i)=>x===q.items[i]));q.start=s}return q}
function nextQ(){queue.forEach(x=>x.due--);const qi=queue.findIndex(x=>x.due<=0&&topics.has(x.q.t)&&(!reqOnly||x.q.req));
 if(qi>=0){const it=queue.splice(qi,1)[0];const q={...reshuf(it.q),rep:1};hist.push({gi:q.gi,t:q.t,ty:q.type});if(hist.length>10)hist.shift();render(q);return}
 const el=eligible();if(!el.length){topics=new Set(Object.keys(TOP));reqOnly=false;chips();return nextQ()}
 /* weights from recent history: the same question type or topic right after each other is less likely */
 const multi=new Set(el.map(g=>g.t)).size>1;
 const ws=el.map(g=>{const gi=G.indexOf(g);let w=g.w,d=0;for(let j=hist.length-1,k=1;j>=0;j--,k++){if(hist[j].gi===gi){d=k;break}}
  if(d)w*=d===1?.08:d===2?.2:d<=4?.4:d<=7?.7:1;if(multi){const tl=hist.slice(-3).filter(h=>h.t===g.t).length;w*=[1,.75,.5,.35][tl]}return w});
 const tw=ws.reduce((a,b)=>a+b,0);let q,key,tries=0,g;
 do{let r=Math.random()*tw;g=el[el.length-1];for(let i=0;i<el.length;i++){r-=ws[i];if(r<=0){g=el[i];break}}q=g.f();q.t=g.t;q.req=g.req;q.gi=G.indexOf(g);key=(q.q||'')+(q.stmt||'')+JSON.stringify(q.ans??q.pairs??q.items??q.val);tries++}
 while(tries<12&&(recent.includes(key)||(q.type==='num'&&hist.slice(-3).some(h=>h.ty==='num')&&Math.random()<.7)));
 recent.push(key);if(recent.length>25)recent.shift();hist.push({gi:q.gi,t:q.t,ty:q.type});if(hist.length>10)hist.shift();render(q)}
/* typeset math, code and plots (engine/content.js) – always before the glossary */
const TS=r=>{if(Studovna.typeset)Studovna.typeset(r)};
function render(q){cur=q;done=false;sel=new Set();Studovna.glossHide&&Studovna.glossHide();
 $('#meta').innerHTML=`<span class="t">${esc(TOP[q.t])}</span><span>${TYP[q.type]}</span>${q.req&&!Studovna.req().none?`<span class="p">${esc(Studovna.req().tag)}</span>`:''}${q.rep?'<span class="r">↻ opakování chyby</span>':''}`;
 $('#q').innerHTML=q.stmt?esc(q.stmt):q.q;
 $('#hint').textContent=q.stmt?'Pravda, nebo nepravda?':{single:'Vyber jednu odpověď.',multi:'Více správných odpovědí – vyber všechny.',match:'Ke každé položce vyber odpovídající možnost (některé možnosti mohou přebývat).',order:'Seřaď šipkami ↑ ↓.',num:`Zadej číslo${q.unit?' v '+q.unit:''}; tolerance ±${fmt(q.tol,q.tol<1?2:0)}.`}[q.type];
 $('#fig').innerHTML=q.fig||'';
 const A=$('#ans');
 if(q.type==='single'||q.type==='multi')A.innerHTML=q.opts.map((o,i)=>`<button type="button" class="opt" data-i="${i}"><span class="k">${i+1}</span><span>${o}</span></button>`).join('');
 if(q.type==='match')A.innerHTML=q.pairs.map((p,i)=>`<div class="mrow" data-i="${i}"><div>${p[0]}</div><div><select id="m${i}" aria-label="Přiřazení ${i+1}"><option value="">— vyber —</option>${q.rights.map((r,j)=>`<option value="${j}">${esc(r)}</option>`).join('')}</select></div></div>`).join('');
 if(q.type==='order'){ord=[...q.start];drawOrd()}
 if(q.type==='num')A.innerHTML=`<div class="num"><input id="numIn" inputmode="decimal" autocomplete="off" aria-label="Výsledek"><span>${q.unit||''}</span></div>`;
 $('#fb').className='';$('#fb').innerHTML='';$('#check').disabled=false;$('#show').disabled=false;
 TS($('#card'));
 if(q.type==='num')setTimeout(()=>$('#numIn')?.focus({preventScroll:true}),0)}
function drawOrd(){$('#ans').innerHTML=ord.map((x,i)=>`<div class="orow" data-i="${i}"><b>${i+1}.</b><span>${x}</span><button type="button" data-m="-1" aria-label="Posunout nahoru" ${i===0?'disabled':''}>↑</button><button type="button" data-m="1" aria-label="Posunout dolů" ${i===ord.length-1?'disabled':''}>↓</button></div>`).join('')}
$('#ans').addEventListener('click',e=>{if(done)return;const b=e.target.closest('button');if(!b)return;
 if(cur.type==='order'){const i=+b.closest('.orow').dataset.i,j=i+ +b.dataset.m;[ord[i],ord[j]]=[ord[j],ord[i]];drawOrd();const nb=$$('#ans .orow')[j]?.querySelector(`button[data-m="${b.dataset.m}"]`);if(nb&&!nb.disabled)nb.focus();return}
 if(!b.classList.contains('opt'))return;toggle(+b.dataset.i)});
function toggle(i){if(done||i>=cur.opts.length)return;if(cur.type==='single'){sel=new Set([i])}else{sel.has(i)?sel.delete(i):sel.add(i)}$$('#ans .opt').forEach(b=>b.classList.toggle('sel',sel.has(+b.dataset.i)))}
function record(ok){st.n++;if(ok){st.ok++;st.streak++}else{st.streak=0;queue.push({q:cur,due:3+R(4)})}const p=st.per[cur.t]||(st.per[cur.t]={ok:0,n:0});p.n++;if(ok)p.ok++;save();stats()}
function solution(){const q=cur;if(q.type==='single')return `Správná odpověď: <b>${q.ans}</b>`;if(q.type==='multi')return `Správné odpovědi: <b>${q.ans.join(' · ')}</b>`;
 if(q.type==='match')return 'Správně: <br>'+q.pairs.map(p=>`${p[0]} → <b>${esc(p[1])}</b>`).join('<br>');if(q.type==='order')return 'Správné pořadí: <b>'+q.items.join(' → ')+'</b>';return `Správný výsledek: <b>${fmt(q.val,Math.abs(q.val)>=100?0:2)} ${q.unit||''}</b>`}
function mark(reveal){const q=cur;let ok=true;
 if(q.type==='single'||q.type==='multi'){const good=new Set(q.opts.map((o,i)=>[o,i]).filter(([o])=>q.type==='single'?o===q.ans:q.ans.includes(o)).map(x=>x[1]));
  $$('#ans .opt').forEach(b=>{const i=+b.dataset.i,s=sel.has(i),g=good.has(i);b.classList.remove('sel');if(s&&g)b.classList.add('ok');else if(s&&!g){b.classList.add('bad');ok=false}else if(!s&&g){b.classList.add(reveal?'ok':'miss');ok=false}})}
 if(q.type==='match')q.pairs.forEach((p,i)=>{const s=$('#m'+i),v=s.value===''?null:q.rights[+s.value],g=v===p[1];if(!g)ok=false;const row=s.closest('.mrow');row.classList.add(g?'ok':'bad');if(!g)row.lastElementChild.insertAdjacentHTML('beforeend',`<small>→ ${esc(p[1])}</small>`);s.disabled=true});
 if(q.type==='order'){$$('#ans .orow').forEach((r,i)=>{const g=ord[i]===q.items[i];if(!g)ok=false;r.classList.add(g?'ok':'bad');r.querySelectorAll('button').forEach(b=>b.disabled=true)})}
 if(q.type==='num'){const inp=$('#numIn'),v=parseFloat(inp.value.replace(',','.').replace(/\s/g,''));ok=!isNaN(v)&&Math.abs(v-q.val)<=q.tol+1e-9;inp.closest('.num').classList.add(ok?'ok':'bad');inp.disabled=true}
 return ok}
function check(){if(done)return nextQ();const q=cur;
 if((q.type==='single'||q.type==='multi')&&!sel.size){$('#hint').innerHTML='<b style="color:var(--red)">Nejdřív vyber odpověď.</b>';return}
 if(q.type==='num'&&isNaN(parseFloat(($('#numIn').value||'').replace(',','.')))){$('#hint').innerHTML='<b style="color:var(--red)">Zadej číslo.</b>';return}
 const ok=mark(false);done=true;record(ok);
 $('#fb').className=ok?'ok':'bad';$('#fb').innerHTML=`<h3>${ok?'Správně.':'Špatně.'}</h3>${(ok&&q.type!=='num')||q.type==='match'?'':'<p style="margin:.2em 0">'+solution()+'</p>'}${q.expl?'<p style="margin:.4em 0 0">'+q.expl+'</p>':''}`;
 $('#check').disabled=true;$('#show').disabled=true;TS($('#card'));Studovna.gloss&&Studovna.gloss($('#card'));guideLink();$('#next').focus({preventScroll:true})}
function reveal(){if(done)return;mark(true);done=true;record(false);$('#fb').className='sh';$('#fb').innerHTML=`<h3>Řešení</h3>${cur.type==='match'?'':'<p style="margin:.2em 0">'+solution()+'</p>'}${cur.expl?'<p style="margin:.4em 0 0">'+cur.expl+'</p>':''}`;$('#check').disabled=true;$('#show').disabled=true;TS($('#card'));Studovna.gloss&&Studovna.gloss($('#card'));guideLink()}
$('#check').addEventListener('click',check);$('#show').addEventListener('click',reveal);$('#next').addEventListener('click',()=>nextQ());
document.addEventListener('keydown',e=>{if(e.altKey||e.ctrlKey||e.metaKey)return;const tag=e.target.tagName;
 if(e.key==='Enter'){if(tag==='BUTTON'&&e.target.id!=='next'&&!e.target.classList.contains('opt'))return;if(tag==='SELECT')return;e.preventDefault();done?nextQ():check();return}
 if(tag==='INPUT'||tag==='SELECT')return;if(/^[1-9]$/.test(e.key)&&cur&&(cur.type==='single'||cur.type==='multi')){toggle(+e.key-1)}});
function stats(){$('#sOk').textContent=st.ok;$('#sN').textContent=st.n;$('#sP').textContent=st.n?Math.round(100*st.ok/st.n)+' %':'–';$('#sStreak').textContent=st.streak;$('#sQ').textContent=queue.length;publish();
 $('#tstat').innerHTML=Object.keys(TOP).map(t=>{const p=st.per[t]||{ok:0,n:0},pc=p.n?p.ok/p.n:0;return `<div class="tb"><span>${esc(TOP[t])}</span><span><i style="width:${pc*100}%;background:${pc<.6?'var(--red)':'var(--sl)'}"></i></span><span>${p.n?Math.round(pc*100)+' %':'–'} (${p.ok}/${p.n})</span></div>`}).join('')+`<p style="font-size:13px;color:var(--mut)">V generátoru je ${G.length} typů otázek; konkrétní položky, čísla a pořadí odpovědí se pokaždé losují.</p>`}
function chips(){$('#chips').innerHTML=`<button type="button" data-c="all">Vše</button>`+Object.entries(TOP).map(([k,v])=>`<button type="button" data-c="${k}" class="${topics.has(k)?'on':''}" aria-pressed="${topics.has(k)}">${esc(v)}</button>`).join('')+(Studovna.req().none?'':`<button type="button" data-c="req" class="req ${reqOnly?'on':''}" aria-pressed="${reqOnly}">${esc(Studovna.req().only)}</button>`);publish()}
$('#chips').addEventListener('click',e=>{const b=e.target.closest('button');if(b)pickTopic(b.dataset.c)});
/* topic filter: 'all' | 'req' | topic key; also driven from the frame's side panel */
function pickTopic(c){if(c!=='all'&&c!=='req'&&!TOP[c])return;
 if(c==='all'){topics=new Set(Object.keys(TOP));reqOnly=false}else if(c==='req'){reqOnly=!reqOnly}else{if(topics.size===Object.keys(TOP).length){topics=new Set([c])}else{topics.has(c)?topics.delete(c):topics.add(c);if(!topics.size)topics=new Set(Object.keys(TOP))}}
 save();chips();if(!cur||!topics.has(cur.t)||(reqOnly&&!cur.req)||done)nextQ()}
Studovna.onMessage('topic',d=>pickTopic(String(d.c)));
function publish(){if(!Studovna.inFrame)return;Studovna.post('topics',{all:topics.size===Object.keys(TOP).length,req:reqOnly,items:Object.entries(TOP).map(([k,v])=>{const p=st.per[k]||{ok:0,n:0};return {k,t:v,on:topics.has(k),ok:p.ok,n:p.n}})})}
Studovna.onMessage('topics',publish);
$('#reset').addEventListener('click',()=>{st={ok:0,n:0,streak:0,per:{}};queue=[];save();stats()});
/* ===== subject frame: remember the question in progress ===== */
document.addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('a[href^="'+GUIDE+'"]');if(!a||!Studovna.inFrame)return;e.preventDefault();Studovna.post('open',{a:(a.getAttribute('href').split('#')[1]||'')})});
function saveSess(){if(!cur)return;store.set('drill-sess',{cur,done,sel:[...sel],ord,queue,recent,hist,num:$('#numIn')?$('#numIn').value:null,mv:$$('#ans select').map(s=>s.value),fb:done?{c:$('#fb').className,h:$('#fb').innerHTML}:null})}
function restore(){const v=store.get('drill-sess',null);if(!v||!v.cur||!TOP[v.cur.t])return false;
 /* legacy sessions stored the required-flag as pz */
 for(const q of [v.cur,...(v.queue||[]).map(x=>x.q)])if(q&&q.req==null&&q.pz!=null)q.req=q.pz;
 queue=v.queue||[];recent=v.recent||[];hist=v.hist||[];render(v.cur);sel=new Set(v.sel||[]);
 if(cur.type==='order'&&v.ord&&v.ord.length===cur.items.length){ord=v.ord;drawOrd()}
 if(cur.type==='num'&&v.num!=null&&$('#numIn'))$('#numIn').value=v.num;
 if(cur.type==='match')(v.mv||[]).forEach((x,i)=>{const s=$('#m'+i);if(s)s.value=x});
 $$('#ans .opt').forEach(b=>b.classList.toggle('sel',sel.has(+b.dataset.i)));
 if(v.done&&v.fb){mark(v.fb.c==='sh');done=true;$('#fb').className=v.fb.c;$('#fb').innerHTML=v.fb.h;$('#check').disabled=true;$('#show').disabled=true}
 return true}
['click','input','change','keyup'].forEach(ev=>document.addEventListener(ev,()=>setTimeout(saveSess,0)));
addEventListener('pagehide',saveSess);document.addEventListener('visibilitychange',()=>{if(document.hidden)saveSess()});
Studovna.afterLoad(()=>{TS($('#card'));if(done&&Studovna.gloss)Studovna.gloss($('#card'))});
/* a subject without questions yet: say so instead of looping */
if(!G.length){$('#card').innerHTML='<p style="margin:0;font-size:17px">Otázky do drillu k tomuto předmětu zatím nejsou.</p>';chips();stats()}
else{chips();if(!restore())nextQ();stats();saveSess()}
window.__drill={G,TOP,R,get cur(){return cur}};
}
