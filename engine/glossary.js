/* Studovna – glossary: hovering an abbreviation shows a short definition.
   Data: Studovna.glossary (the subject's glossary.js).
   data-mode="auto" – marks the whole page and watches for changes (guide);
   otherwise call Studovna.gloss(element) manually (drill after answering). */
{
const S=Studovna,D=S.glossary||{};
const MODE=(document.currentScript&&document.currentScript.dataset.mode)||'manual';
const st=document.createElement('div');st.id='glTip';st.setAttribute('role','tooltip');st.setAttribute('aria-hidden','true');document.body.appendChild(st);
const SKIP='svg,script,style,pre,code,select,option,input,textarea,canvas,.gl,#glTip,[data-no-gloss],.tex,.katex,.code,.dg,.pl,.sim,.lb'+(MODE==='auto'?',nav,button,h1,h2,h3':'');
const keys=Object.keys(D).sort((a,b)=>b.length-a.length);
const escR=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
const RX=new RegExp('(?<![\\p{L}\\p{N}_-])('+keys.map(escR).join('|')+')(?![\\p{L}\\p{N}_])','gu');
/* empty glossary: the regex would match the empty string and loop forever */
function run(root){if(!keys.length)return;const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:n=>{const p=n.parentElement;if(!p||p.closest(SKIP))return NodeFilter.FILTER_REJECT;return RX.test(n.nodeValue)?(RX.lastIndex=0,NodeFilter.FILTER_ACCEPT):NodeFilter.FILTER_SKIP}});
 const list=[];while(w.nextNode())list.push(w.currentNode);
 for(const n of list){const t=n.nodeValue;RX.lastIndex=0;let m,last=0,frag=null;
  while((m=RX.exec(t))){const k=m[1];frag=frag||document.createDocumentFragment();frag.append(t.slice(last,m.index));const s=document.createElement('span');s.className='gl';s.dataset.k=k;s.textContent=k;frag.append(s);last=m.index+k.length}
  if(frag){frag.append(t.slice(last));n.replaceWith(frag)}}}
const tip=document.getElementById('glTip');let cur=null,tmr=null;
function show(el){cur=el;tip.innerHTML='<b>'+el.dataset.k.replace(/&/g,'&amp;').replace(/</g,'&lt;')+'</b> – '+D[el.dataset.k];tip.classList.add('on');
 const r=el.getBoundingClientRect(),tw=tip.offsetWidth,th=tip.offsetHeight;let x=Math.min(Math.max(8,r.left+r.width/2-tw/2),innerWidth-tw-8),y=r.top-th-8;if(y<8)y=r.bottom+8;tip.style.left=x+'px';tip.style.top=y+'px'}
function hide(){clearTimeout(tmr);cur=null;tip.classList.remove('on')}
document.addEventListener('mouseover',e=>{const g=e.target.closest&&e.target.closest('.gl');clearTimeout(tmr);if(g){if(g!==cur)tmr=setTimeout(()=>show(g),120)}else if(cur)hide()});
document.addEventListener('click',e=>{const g=e.target.closest&&e.target.closest('.gl');if(g){e.stopPropagation();g===cur?hide():show(g)}else if(cur)hide()},true);
addEventListener('scroll',()=>{if(cur)hide()},{passive:true});
S.gloss=run;S.glossHide=hide;
if(MODE==='auto'){
if(S.typeset)S.typeset(document.body);/* wrap math first so the glossary does not touch it */
run(document.body);
let pend=false;const opt={childList:true,subtree:true,characterData:true};const mo=new MutationObserver(()=>{if(pend)return;pend=true;requestAnimationFrame(()=>{pend=false;mo.disconnect();if(S.typeset)S.typeset(document.body);run(document.body);mo.takeRecords();mo.observe(document.body,opt)})});
mo.observe(document.body,opt);
}
}
