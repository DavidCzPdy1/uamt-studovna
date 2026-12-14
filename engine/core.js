/* Studovna – core shared by every page.
   Studovna.subject   – subject id (from <html data-subject> or ?p=…)
   Studovna.store     – localStorage with keys namespaced per subject
   Studovna.post / onMessage – messages between the subject frame and the guide / drill
   Studovna.load      – sequential script loading (works from disk via file:// too);
                        onError(src) returning true = continue with the next file
   Studovna.theme     – light / dark mode (dark by default, shared by the whole site)
   Studovna.defineSubject – subject metadata: page title, subject colours */
(function(){
const S=window.Studovna=window.Studovna||{};
const ok=v=>typeof v==='string'&&/^[a-z0-9][a-z0-9-]{0,40}$/.test(v);
let p=document.documentElement.dataset.subject;
if(!ok(p)){try{p=new URLSearchParams(location.search).get('p')}catch(e){p=''}}
S.subject=ok(p)?p:'';
S.key=n=>'studovna:'+(S.subject||'_')+':'+n;
/* storage keys renamed to English: read the legacy key once and move it */
const LEGACY={required:'penzum',cards:'karticky',scroll:'pozice'};
S.store={get(k,d){try{let v=localStorage.getItem(S.key(k));if(v==null&&LEGACY[k]){const o=localStorage.getItem(S.key(LEGACY[k]));if(o!=null){v=o;localStorage.setItem(S.key(k),o);localStorage.removeItem(S.key(LEGACY[k]))}}return v?JSON.parse(v):d}catch(e){return d}},set(k,v){try{localStorage.setItem(S.key(k),JSON.stringify(v))}catch(e){}}};
S.inFrame=window.parent!==window;
S.post=(type,data)=>{if(S.inFrame)parent.postMessage(Object.assign({studovna:type},data||{}),'*')};
const H={};S.onMessage=(type,fn)=>{(H[type]=H[type]||[]).push(fn)};
addEventListener('message',e=>{const d=e.data;if(!d||typeof d!=='object'||typeof d.studovna!=='string')return;if(S.inFrame&&e.source!==parent)return;(H[d.studovna]||[]).forEach(f=>f(d,e))});
/* ---------- light / dark mode ---------- */
const TK='studovna:theme',root=document.documentElement;
const SUN='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6"/></svg>';
const MOON='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M20.5 14.2A8.5 8.5 0 0 1 9.8 3.5a8.5 8.5 0 1 0 10.7 10.7z"/></svg>';
const readTheme=()=>{try{const v=localStorage.getItem(TK);return v==='light'?'light':'dark'}catch(e){return 'dark'}};
function paint(){const t=root.dataset.theme==='light'?'light':'dark';document.querySelectorAll('[data-theme-toggle]').forEach(b=>{b.innerHTML=t==='dark'?SUN:MOON;const l=t==='dark'?'Přepnout na světlý režim':'Přepnout na tmavý režim';b.setAttribute('aria-label',l);b.title=l})}
S.theme={get:()=>root.dataset.theme==='light'?'light':'dark',
 set(t,save){t=t==='light'?'light':'dark';const ch=root.dataset.theme!==t;root.dataset.theme=t;if(save!==false){try{localStorage.setItem(TK,t)}catch(e){}}paint();if(ch)document.dispatchEvent(new Event('studovna:theme'))},
 toggle(){S.theme.set(S.theme.get()==='dark'?'light':'dark')}};
root.dataset.theme=readTheme();
/* inside the subject frame the frame controls the theme */
S.onMessage('theme',d=>S.theme.set(d.v||readTheme(),false));
addEventListener('storage',e=>{if(e.key===TK)S.theme.set(readTheme(),false)});
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-theme-toggle]');if(b){e.preventDefault();S.theme.toggle()}});
const fab=()=>{if(!S.inFrame&&!document.querySelector('[data-theme-toggle]')&&root.dataset.page!=='check'){const b=document.createElement('button');b.type='button';b.className='theme-btn theme-fab';b.setAttribute('data-theme-toggle','');document.body.appendChild(b)}paint()};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',fab);else fab();
/* Alt+1 / Alt+2 switches guide and drill even from inside a page */
/* Ctrl+K / ⌘K / "/" opens search: on the page itself (S.openSearch) or via the subject frame */
addEventListener('keydown',e=>{const k=(e.key||'').toLowerCase(),t=e.target,typing=t&&(/^(input|textarea|select)$/i.test(t.tagName)||t.isContentEditable);
 if(((e.ctrlKey||e.metaKey)&&!e.altKey&&!e.shiftKey&&k==='k')||(e.key==='/'&&!typing&&!e.ctrlKey&&!e.metaKey&&!e.altKey)){
  if(S.openSearch){e.preventDefault();e.stopPropagation();S.openSearch()}else if(S.inFrame){e.preventDefault();e.stopPropagation();S.post('search')}}},true);
addEventListener('keydown',e=>{if(S.inFrame&&e.altKey&&(e.key==='1'||e.key==='2')){e.preventDefault();e.stopPropagation();S.post('tab',{t:e.key==='1'?'guide':'drill'})}},true);
/* subject metadata (subjects/<id>/subject.js) */
S.subjects=S.subjects||{};
/* subject colours: colors:{acc:'#…' or ['#light','#dark'], …}; allowed keys ↓ */
S.colorVars={acc:'--acc',acc2:'--acc2',onAcc:'--on-acc',onAcc2:'--on-acc2',bg:'--bg',ink:'--ink',mut:'--mut',pan:'--pan',pan2:'--pan2',line:'--line'};
const okHex=v=>(Array.isArray(v)&&v.length===2?v:[v]).every(x=>typeof x==='string'&&/^#[0-9a-fA-F]{3,8}$/.test(x));
const cv=v=>Array.isArray(v)?'light-dark('+v[0]+','+v[1]+')':v;
S.colorDecls=(c,only)=>Object.entries(c||{}).filter(([k,v])=>S.colorVars[k]&&(!only||only.includes(k))&&okHex(v)).map(([k,v])=>[S.colorVars[k],cv(v)]);
S.defineSubject=m=>{S.subjects[m.id]=m;if(m.id!==S.subject)return;S.meta=m;
 for(const [k,v] of S.colorDecls(m.colors))root.style.setProperty(k,v);
 if(m.colors)document.dispatchEvent(new Event('studovna:theme'));
 const pg=root.dataset.page;if(pg&&pg!=='hub')document.title='UAMT studovna: '+m.name+(pg==='drill'?' – drill':pg==='check'?' – kontrola':'')};
/* sequential script loading */
S.load=(srcs,onError,onDone)=>{const next=i=>{if(i>=srcs.length){if(onDone)onDone();return}const s=document.createElement('script');s.src=srcs[i];s.onload=()=>next(i+1);s.onerror=()=>{if(onError&&onError(srcs[i])===true)next(i+1)};document.body.appendChild(s)};next(0)};
S.afterLoad=fn=>{if(document.readyState==='complete')setTimeout(fn,0);else addEventListener('load',fn)};
/* .stack tables: add cell labels on mobile */
new MutationObserver(()=>{for(const c of document.querySelectorAll('.stack td:not([data-l])')){let i=0,p=c;while(p=p.previousElementSibling)i+=p.colSpan;c.dataset.l=c.closest('table').rows[0].cells[i]?.textContent||''}}).observe(document,{childList:true,subtree:true})
})();
