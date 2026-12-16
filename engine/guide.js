/* Studovna – shared parts of the guide: required topics, exam questions, flashcards,
   jumping to anchors (also from the drill), remembering the scroll position. Data comes from Studovna.guide. */
{
const S=Studovna,D=S.guide||{};
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];

if(D.required&&$('#chk')){
/* ---------- Required-topics checklist ---------- */
const RQ=D.required;
let done=S.store.get('required',{});
/* legacy checkbox ids pz0_1 → rq0_1 */
for(const k of Object.keys(done))if(k.startsWith('pz')){done['rq'+k.slice(2)]=done[k];delete done[k]}
$('#chk').innerHTML=RQ.map((g,gi)=>`<div class="card"><h4>${g[0]}</h4>${g[1].map((it,ii)=>{const id=`rq${gi}_${ii}`;return `<label><input type="checkbox" id="${id}" ${done[id]?'checked':''}><span>${it[0].replace('&','&amp;')}</span><a href="#${it[1]}">výklad</a></label>`}).join('')}</div>`).join('');
function reqUpd(){const all=$$('#chk input'),n=all.filter(c=>c.checked).length;$('#reqBar i').style.width=(100*n/all.length)+'%';$('#reqTxt').textContent=`${n} / ${all.length}`}
$('#chk').addEventListener('change',e=>{if(e.target.type==='checkbox'){done[e.target.id]=e.target.checked;S.store.set('required',done);reqUpd()}});reqUpd();
}

if(D.exam&&$('#qList')){
/* ---------- Exam questions ---------- */
const QS=D.exam;
$('#qList').innerHTML=QS.map(g=>`<div><h4>${g[0]}</h4><ol>${g[1].map(q=>`<li><a href="#${q[1]}">${q[0]}</a></li>`).join('')}</ol></div>`).join('');
}

if(D.cards&&$('#cards')){
/* ---------- Flashcards ---------- */
const T=D.cardTopics||{};
const C=D.cards;
let known=S.store.get('cards',{}),flt='all';
function cards(){const list=C.map((c,i)=>[c,i]).filter(([c])=>flt==='all'||(flt==='req'?c[1]:c[0]===flt));
 $('#cards').innerHTML=list.map(([c,i])=>`<div class="fc ${known[i]?'known':''}" data-i="${i}" data-no-gloss><div class="t">${T[c[0]].replace('&','&amp;')}${c[1]&&!S.req().none?`<em>${S.req().tag}</em>`:''}</div><div class="q">${c[2]}</div><div class="a">${c[3]}</div><div class="b"><button type="button" data-a="o">Odpověď</button><button type="button" data-a="k">${known[i]?'Neumím':'Umím'}</button></div></div>`).join('');
 const n=list.filter(([,i])=>known[i]).length;$('#qStat').textContent=`${list.length} karet, umíš ${n}.`}
$('#qf').innerHTML=[['all','Vše'],...(S.req().none?[]:[['req',S.req().only]]),...Object.entries(T)].map(([k,v])=>`<button type="button" data-f="${k}">${v.replace('&','&amp;')}</button>`).join('');
$('#qf').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;flt=b.dataset.f;$$('#qf button').forEach(x=>x.classList.toggle('on',x===b));cards()});
$('#cards').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const card=b.closest('.fc'),i=+card.dataset.i;
 if(b.dataset.a==='o'){card.classList.toggle('open');const op=card.classList.contains('open');b.textContent=op?'Skrýt':'Odpověď';
  /* glossary only once the answer is shown – same logic as the drill */
  if(op){card.removeAttribute('data-no-gloss');if(S.gloss)S.gloss(card)}
  else{card.setAttribute('data-no-gloss','');if(S.glossHide)S.glossHide();card.querySelectorAll('.gl').forEach(g=>g.replaceWith(g.textContent));card.normalize()}}
 else{known[i]=!known[i];S.store.set('cards',known);card.classList.toggle('known',known[i]);b.textContent=known[i]?'Neumím':'Umím';const vis=$$('#cards .fc'),n=vis.filter(x=>known[+x.dataset.i]).length;$('#qStat').textContent=`${vis.length} karet, umíš ${n}.`}});
$$('#qf button')[0].classList.add('on');cards();
}

/* contents ribbon: highlight the section you are in and scroll it into view */
{const nav=document.querySelector('nav.sec');if(nav){
 const L=[...nav.querySelectorAll('a[href^="#"]')].map(a=>[a,document.getElementById(decodeURIComponent(a.getAttribute('href').slice(1)))]).filter(x=>x[1]);
 let cur=null,raf=0;const INTRO=document.getElementById('top');/* page header = „Úvod“ in the side panel */
 /* during an anchor jump the smooth scroll passes the chapters in between: keep the highlight on the target until the scroll settles */
 let lock=false,lockT=null;const unlock=()=>{clearTimeout(lockT);if(lock){lock=false;upd()}};
 S.spyLock=()=>{lock=true;clearTimeout(lockT);lockT=setTimeout(unlock,400)};
 addEventListener('scroll',()=>{if(lock){clearTimeout(lockT);lockT=setTimeout(unlock,150)}},{passive:true});
 for(const ev of ['wheel','touchstart','keydown','mousedown'])addEventListener(ev,unlock,{passive:true});
 const upd=()=>{raf=0;if(lock||!L.length)return;const vert=getComputedStyle(nav).flexDirection==='column';
  /* the line a section must cross to count as current: never above where an anchor jump lands it (scroll-padding-top), otherwise a jump shows the previous chapter */
  const pad=parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop)||0,off=vert?Math.max(90,pad+24):Math.max(nav.getBoundingClientRect().bottom,pad)+24;let act=null;
  for(const [a,el] of L){if(el.getBoundingClientRect().top<=off)act=a}
  const last=L[L.length-1];if(innerHeight+scrollY>=document.documentElement.scrollHeight-4&&last[1].getBoundingClientRect().top<innerHeight)act=last[0];
  if(act===cur)return;if(cur){cur.classList.remove('on');cur.removeAttribute('aria-current')}cur=act;
  if(act)S.post('tocActive',{a:decodeURIComponent(act.getAttribute('href').slice(1))});else if(INTRO)S.post('tocActive',{a:'top'});
  if(act){act.classList.add('on');act.setAttribute('aria-current','location');const r=act.getBoundingClientRect(),n=nav.getBoundingClientRect();
   /* keep the active link visible: vertical side list (components page) or horizontal ribbon */
   if(vert){if(r.top<n.top+8||r.bottom>n.bottom-8)nav.scrollTo({top:act.offsetTop-(n.height-r.height)/2,behavior:'smooth'})}
   else if(r.left<n.left+8||r.right>n.right-8)nav.scrollTo({left:act.offsetLeft-(n.width-r.width)/2,behavior:'smooth'})}};
 addEventListener('scroll',()=>{if(!raf)raf=requestAnimationFrame(upd)},{passive:true});addEventListener('resize',upd);S.afterLoad(upd);upd();
 /* inside the subject frame the chapter list lives in the frame's side panel */
 const toc=()=>{S.post('toc',{items:(INTRO?[{a:'top',t:'Úvod',req:false}]:[]).concat(L.map(([a])=>({a:decodeURIComponent(a.getAttribute('href').slice(1)),t:a.textContent.trim(),req:a.classList.contains('reql')}))),cur:cur?decodeURIComponent(cur.getAttribute('href').slice(1)):(INTRO?'top':'')})};
 S.onMessage('toc',toc);toc()}}

/* jump to an anchor: open the details block holding the target and briefly highlight it */
const go=()=>{const id=decodeURIComponent(location.hash.slice(1));if(!id)return;const el=document.getElementById(id);if(!el)return;
 for(let p=el;p;p=p.parentElement)if(p.tagName==='DETAILS')p.open=true;
 const tg=el.tagName==='SECTION'?(el.querySelector('h2')||el):el.tagName==='DETAILS'?el.querySelector('summary'):el;
 if(S.spyLock)S.spyLock();
 setTimeout(()=>{el.scrollIntoView({block:'start'});tg.classList.remove('hlx');void tg.offsetWidth;tg.classList.add('hlx')},80)};
addEventListener('hashchange',go);
S.goto=a=>{if(!a)return;if(location.hash==='#'+a)go();else location.hash=a};
S.onMessage('goto',d=>S.goto(d.a));
/* links to derivations: \odv{id}{symbol} in a formula or <a class="odv" href="#id"> in text.
   Hover shows where the value comes from, click jumps there (S.goto) and leaves a "back" button to the formula. */
{const doc=document,tip=doc.createElement('div');tip.id='odvTip';tip.setAttribute('role','tooltip');doc.body.appendChild(tip);
 const bk=doc.createElement('button');bk.type='button';bk.id='odvBack';bk.textContent='↩ Zpět k rovnici';bk.hidden=true;doc.body.appendChild(bk);
 let back=null,cur=null,tm=null;
 const src=e=>e&&e.closest?e.closest('[data-odv],a.odv'):null;
 const tid=el=>el.dataset.odv||(el.getAttribute('href')||'').replace(/^#/,'');
 const head=t=>{for(let n=t;n&&n!==doc.body;n=n.previousElementSibling||n.parentElement){if(/^H[23]$/.test(n.tagName))return n.textContent.trim();
   const h=n.querySelector&&n!==t?[...n.querySelectorAll('h2,h3')].pop():null;if(h)return h.textContent.trim()}return ''};
 const prev=t=>(t.dataset.odvText||(t.querySelector('h4')||{}).textContent||t.textContent).replace(/\s+/g,' ').trim().slice(0,160);
 const show=el=>{const t=doc.getElementById(tid(el));if(!t){tip.classList.remove('on');return}cur=el;const c=t.closest('.card,details'),h4=c&&c!==t&&c.querySelector('h4,summary'),h=[head(t),h4&&h4.textContent.trim()].filter(Boolean).join(' › ');
  tip.innerHTML=(h?'<b>Odvozeno v části „'+h.replace(/</g,'&lt;')+'“</b><br>':'<b>Odvozeno jinde v příručce</b><br>')+prev(t).replace(/</g,'&lt;')+'… <i>klikni pro přechod</i>';tip.classList.add('on');
  const r=el.getBoundingClientRect(),tw=tip.offsetWidth,th=tip.offsetHeight;let x=Math.min(Math.max(8,r.left+r.width/2-tw/2),innerWidth-tw-8),y=r.top-th-8;if(y<8)y=r.bottom+8;tip.style.left=x+'px';tip.style.top=y+'px'};
 const hide=()=>{clearTimeout(tm);cur=null;tip.classList.remove('on')};
 doc.addEventListener('mouseover',e=>{const el=src(e.target);clearTimeout(tm);if(el){if(el!==cur)tm=setTimeout(()=>show(el),120)}else if(cur)hide()});
 doc.addEventListener('click',e=>{const el=src(e.target);if(!el)return;const id=tid(el);if(!doc.getElementById(id))return;e.preventDefault();hide();
  back={y:scrollY,el};bk.hidden=false;S.goto(id)});
 bk.addEventListener('click',()=>{if(!back)return;const {y,el}=back;back=null;bk.hidden=true;scrollTo({top:y,behavior:'instant'});const t=el.closest('.katex-display,.katex,p,li')||el;t.classList.remove('hlx');void t.offsetWidth;t.classList.add('hlx')});
 doc.addEventListener('keydown',e=>{if(e.key==='Escape'&&!bk.hidden){bk.hidden=true;back=null}})}
/* remember the scroll position */
let syT=null;addEventListener('scroll',()=>{clearTimeout(syT);syT=setTimeout(()=>S.store.set('scroll',Math.round(scrollY)),250)},{passive:true});
const start=()=>{if(location.hash)go();else{const y=+S.store.get('scroll',0)||0;if(y)setTimeout(()=>scrollTo({top:y,behavior:'instant'}),60)}};
if(document.readyState==='complete')start();else addEventListener('load',start);
}
