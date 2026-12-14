/* Studovna – guide search (Ctrl+K / ⌘K / "/").
   Builds an index from the page on every open (headings, details, text blocks, glossary),
   matches without diacritics and case, and jumps to the nearest anchor via Studovna.goto.
   Elements marked [data-no-search] are skipped. Loaded after engine/guide.js. */
(()=>{
const S=window.Studovna,D=document;
const MAC=/Mac|iPhone|iPad/.test(navigator.platform||navigator.userAgent);
S.searchKey=MAC?'⌘K':'Ctrl+K';

/* normalisation that keeps a 1:1 index mapping with the original string */
const norm=s=>{let o='';for(let i=0;i<s.length;i++){const c=s[i];o+=((c.normalize('NFD')[0]||c).toLowerCase()[0])||c}return o};
const clean=s=>String(s||'').replace(/\s+/g,' ').trim();
const esc=s=>s.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

/* ---------- index ---------- */
const SKIP='nav,script,style,svg,canvas,.code,dialog,#glTip,.theme-fab,.sim-ctl,[data-no-search],[hidden]';
const BLOCKS='h2,h3,h4,h5,summary,p,li,td,th,dt,dd,figcaption,blockquote,label,.big';
function anchorOf(el){
 for(let n=el;n&&n!==D.body;n=n.parentElement){
  if(n.id&&!/^(top|main)$/.test(n.id))return n;
  for(let p=n.previousElementSibling;p;p=p.previousElementSibling){
   if(/^H[2-5]$/.test(p.tagName)&&p.id)return p;
   if(p.tagName==='DETAILS'||p.tagName==='SECTION')break}}
 return null}
const titleOf=a=>{if(!a)return '';if(a.tagName==='SECTION'){const h=a.querySelector('h2');return clean(h?h.textContent:a.id)}
 if(a.tagName==='DETAILS'){const s=a.querySelector('summary');return clean(s?s.textContent:a.id)}
 if(/^H[1-5]$/.test(a.tagName))return clean(a.textContent);
 const h=a.querySelector('h2,h3,h4,summary');return clean(h?h.textContent:'')};
function build(){
 const recs=[],root=D.querySelector('main')||D.body;
 for(const el of root.querySelectorAll(BLOCKS)){
  if(el.closest(SKIP))continue;
  /* skip containers whose text is fully covered by child blocks */
  if((el.tagName==='LI'||el.tagName==='TD')&&el.querySelector('p,li'))continue;
  const text=clean(el.textContent);if(text.length<2)continue;
  let a=anchorOf(el);
  /* a block with a single in-page link (required topics, exam questions) points to that target */
  let jump=false;const links=el.querySelectorAll('a[href^="#"]');if(links.length===1){const t=D.getElementById(decodeURIComponent(links[0].getAttribute('href').slice(1)));if(t){a=t;jump=true}}
  if(!a)continue;
  const sec=a.closest('section[id]')||el.closest('section[id]');
  const heading=/^H[2-5]$|SUMMARY/.test(el.tagName);
  recs.push({k:heading?'h':'t',a:a.id,el:jump?null:el,title:heading?text:(titleOf(a)||titleOf(sec)),chap:sec&&sec!==a?titleOf(sec):'',text:heading?'':text})}
 for(const [term,def] of Object.entries(S.glossary||{}))recs.push({k:'gl',a:null,term,title:term,chap:'Slovníček',text:clean(String(def).replace(/<[^>]+>/g,''))});
 for(const r of recs){r.nt=norm(r.title);r.nx=norm(r.text)}
 return recs}

/* ---------- matching ---------- */
/* light Czech stemming: drop a common ending so „receptura“ also finds „receptury“, „recepturu“ */
const stem=w=>{if(w.length<5)return w;const s=w.replace(/(ami|ach|ech|emi|ich|ych|ymi|eho|emu|ove|ovy|ova|ou|em|um|ym|a|e|i|o|u|y)$/,'');return s.length>=4?s:w};
const isStart=(s,i)=>i===0||/[\s\-–(/,.:;„"'·]/.test(s[i-1]);
function score(r,q,words){let sc=0;
 for(const w of words){const s=stem(w),it=r.nt.indexOf(s),ix=r.nx.indexOf(s);if(it<0&&ix<0)return 0;
  if(it>=0)sc+=10+(isStart(r.nt,it)?4:0)+(r.nt.includes(w)?3:0);if(ix>=0)sc+=2+(isStart(r.nx,ix)?2:0)+(r.nx.includes(w)?1:0)}
 if(words.length>1){if(r.nt.includes(q))sc+=15;else if(r.nx.includes(q))sc+=6}
 if(r.nt===q)sc+=20;if(r.k==='h')sc+=5;if(r.k==='gl')sc+=r.nt===q?25:-6;
 return sc-Math.min(4,r.text.length/400)}
function marks(orig,n,words){const R=[];for(const w of words.map(stem)){let i=n.indexOf(w);while(i>=0){R.push([i,i+w.length]);i=n.indexOf(w,i+w.length)}}
 R.sort((x,y)=>x[0]-y[0]);const M=[];for(const r of R){const l=M[M.length-1];if(l&&r[0]<=l[1])l[1]=Math.max(l[1],r[1]);else M.push([...r])}
 let o='',p=0;for(const [a,b] of M){o+=esc(orig.slice(p,a))+'<mark>'+esc(orig.slice(a,b))+'</mark>';p=b}return o+esc(orig.slice(p))}
function snippet(r,words){if(!r.text)return '';let i=-1;for(const w of words){const k=r.nx.indexOf(stem(w));if(k>=0&&(i<0||k<i))i=k}
 if(i<0)return marks(r.text.slice(0,160),r.nx.slice(0,160),words)+(r.text.length>160?'…':'');
 const a=Math.max(0,i-60),b=Math.min(r.text.length,i+150);
 return (a?'…':'')+marks(r.text.slice(a,b),r.nx.slice(a,b),words)+(b<r.text.length?'…':'')}

/* ---------- dialog ---------- */
let dlg,inp,list,recs=[],res=[],act=0,lastQ='';
function ui(){if(dlg)return;
 dlg=D.createElement('dialog');dlg.className='srch';dlg.setAttribute('aria-label','Hledat v příručce');dlg.setAttribute('data-no-gloss','');
 dlg.innerHTML=`<div class="srch-in"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/></svg>
<input type="search" placeholder="Hledat v příručce a ve slovníčku…" aria-label="Hledat" autocomplete="off" spellcheck="false" role="combobox" aria-expanded="true" aria-controls="srchList" aria-autocomplete="list">
<kbd>Esc</kbd></div><ul id="srchList" role="listbox"></ul><div class="srch-ft"><span><kbd>↑</kbd><kbd>↓</kbd> výběr</span><span><kbd>Enter</kbd> otevřít</span><span><kbd>Esc</kbd> zavřít</span></div>`;
 D.body.appendChild(dlg);inp=dlg.querySelector('input');list=dlg.querySelector('ul');
 inp.addEventListener('input',run);
 inp.addEventListener('keydown',e=>{if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();setAct(act+(e.key==='ArrowDown'?1:-1))}
  else if(e.key==='Enter'){e.preventDefault();pick(act)}});
 list.addEventListener('click',e=>{const li=e.target.closest('li[data-i]');if(li)pick(+li.dataset.i)});
 list.addEventListener('mousemove',e=>{const li=e.target.closest('li[data-i]');if(li&&+li.dataset.i!==act)setAct(+li.dataset.i,true)});
 dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close()});
 dlg.addEventListener('close',()=>{lastQ=inp.value})}
function setAct(i,noScroll){if(!res.length)return;act=(i+res.length)%res.length;
 list.querySelectorAll('li[data-i]').forEach(li=>{const on=+li.dataset.i===act;li.classList.toggle('on',on);li.setAttribute('aria-selected',on)});
 const el=list.querySelector(`li[data-i="${act}"]`);if(el){inp.setAttribute('aria-activedescendant',el.id);if(!noScroll)el.scrollIntoView({block:'nearest'})}}
function run(){const q=norm(clean(inp.value)),words=q.split(' ').filter(Boolean);
 if(!words.length){/* empty query: chapter list for quick navigation */
  res=recs.filter(r=>r.k==='h'&&D.getElementById(r.a)&&D.getElementById(r.a).tagName==='SECTION').map(r=>({r,s:0}))
   .concat([...D.querySelectorAll('section[id]')].filter(s=>!recs.some(r=>r.a===s.id&&r.k==='h')).map(s=>({r:{k:'h',a:s.id,title:titleOf(s),chap:'',text:''},s:0})));
  const seen=new Set();res=res.filter(x=>!seen.has(x.r.a)&&seen.add(x.r.a));
  list.innerHTML=res.length?`<li class="srch-h" role="presentation">Kapitoly</li>`+res.map((x,i)=>`<li id="sr${i}" data-i="${i}" role="option"><div class="sr-t">${esc(x.r.title)}</div></li>`).join(''):'';
  act=0;setAct(0);return}
 const best=new Map();
 for(const r of recs){const s=score(r,q,words);if(s<=0)continue;const key=r.k==='gl'?'gl:'+r.term:r.a+'|'+r.title+'|'+r.text;const o=best.get(key);if(!o||s>o.s)best.set(key,{r,s})}
 /* at most 3 hits per anchor so one long chapter does not flood the list */
 const per={};res=[...best.values()].sort((x,y)=>y.s-x.s).filter(x=>x.r.k==='gl'||(per[x.r.a]=(per[x.r.a]||0)+1)<=3).slice(0,50);
 if(!res.length){list.innerHTML=`<li class="srch-empty" role="presentation">Nic nenalezeno pro „${esc(inp.value.trim())}“.</li>`;return}
 list.innerHTML=res.map(({r},i)=>`<li id="sr${i}" data-i="${i}" role="option">
<div class="sr-t">${r.k==='gl'?'<span class="sr-b">Slovníček</span>':''}${marks(r.title,r.nt,words)}</div>
${r.chap&&r.k!=='gl'?`<div class="sr-p">${esc(r.chap)}</div>`:''}${r.text?`<div class="sr-s">${snippet(r,words)}</div>`:''}</li>`).join('');
 act=0;setAct(0)}
function flash(el){el.classList.remove('hlx');void el.offsetWidth;el.classList.add('hlx')}
function pick(i){const x=res[i];if(!x)return;dlg.close();const r=x.r;
 if(r.k==='gl'){const g=[...D.querySelectorAll('.gl')].find(e=>e.dataset.k===r.term);
  if(g){for(let p=g;p;p=p.parentElement)if(p.tagName==='DETAILS')p.open=true;g.scrollIntoView({block:'center'});flash(g)}return}
 /* a text block: scroll to the block itself; headings and links: go to the anchor (updates the address) */
 if(r.el&&r.el.isConnected&&r.k==='t'){for(let p=r.el;p;p=p.parentElement)if(p.tagName==='DETAILS')p.open=true;r.el.scrollIntoView({block:'center'});flash(r.el);return}
 if(S.goto)S.goto(r.a);else location.hash=r.a}
S.openSearch=()=>{ui();recs=build();inp.value=lastQ;if(!dlg.open)dlg.showModal();inp.focus();inp.select();run()};
S.onMessage('search',()=>{try{window.focus()}catch(e){}S.openSearch()});

/* search button at the start of the contents ribbon; inside the subject frame the frame header has its own */
const nav=D.querySelector('nav.sec');
if(nav&&!S.inFrame&&!nav.querySelector('.sec-search')){const b=D.createElement('button');b.type='button';b.className='sec-search';b.setAttribute('aria-label','Hledat ('+S.searchKey+')');
 b.innerHTML=`<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/></svg><span>Hledat</span><kbd>${S.searchKey}</kbd>`;
 b.addEventListener('click',S.openSearch);nav.prepend(b)}
})();
