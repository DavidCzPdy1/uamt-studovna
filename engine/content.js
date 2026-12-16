/* Studovna – content components shared by all subjects.
   Examples of everything: engine/components.html. Rules: CONTRIBUTING.md → „Konvence obsahu“.

   Studovna.typeset(root)   – walks root and brings content to life: math, code, images,
                              declarative plots (.ctrl[data-plot]), block and timing diagrams.
                              Idempotent – safe to call repeatedly (the drill calls it after every question).
   Studovna.need(name)      – lazily loads a library ('katex' | 'hljs'), returns a Promise.
   Studovna.color(name)     – actual colour of a token (--ink, --c1 …) for <canvas>.
   Studovna.fmt(x, digits)  – number in Czech typography (decimal comma, minus sign).
   Studovna.blocks(el,spec) – block diagram (control loops etc.) as SVG.
   Studovna.wave(el,spec)   – timing diagram of logic signals (PLC, digital circuits).

   Order: content.js must run BEFORE the glossary (glossary.js) – math is first wrapped
   synchronously in <span class="tex"> so the glossary does not touch it. */
(()=>{
const S=window.Studovna,D=document;
const CS=D.currentScript,BASE=((CS&&CS.src)||'').replace(/[^/]*$/,''),IN_BODY=!!(CS&&D.body&&D.body.contains(CS));
S.base=BASE;S.typesetHooks=S.typesetHooks||[];

/* ---------- lazy library loading ---------- */
const jsP={},cssP={};
const js=src=>jsP[src]||(jsP[src]=new Promise((res,rej)=>{const s=D.createElement('script');s.src=src;s.onload=res;s.onerror=()=>rej(new Error('Nepodařilo se načíst '+src));D.head.appendChild(s)}));
const css=href=>cssP[href]||(cssP[href]=new Promise(res=>{const l=D.createElement('link');l.rel='stylesheet';l.href=href;l.onload=l.onerror=res;D.head.appendChild(l)}));
const LIBS={
 katex:()=>Promise.all([css(BASE+'vendor/katex/katex.min.css'),js(BASE+'vendor/katex/katex.min.js')]).then(()=>Promise.all([js(BASE+'vendor/katex/mhchem.min.js'),js(BASE+'vendor/katex/copy-tex.min.js')])),
 hljs:()=>js(BASE+'vendor/highlight/highlight.min.js').then(regLangs)
};
const needP={};
S.need=name=>needP[name]||(needP[name]=LIBS[name]().catch(e=>{console.warn(e.message);delete needP[name];throw e}));

/* ---------- colours for canvas ---------- */
let probe=null,cCache={};
S.color=name=>{if(cCache[name])return cCache[name];
 if(!probe){probe=D.createElement('span');probe.style.cssText='position:absolute;width:0;height:0;overflow:hidden;visibility:hidden';(D.body||D.documentElement).appendChild(probe)}
 probe.style.color=name.startsWith('#')||name.startsWith('rgb')?name:'var(--'+name+')';return cCache[name]=getComputedStyle(probe).color};
D.addEventListener('studovna:theme',()=>{cCache={}});

/* ---------- numbers in Czech format ---------- */
/* Stable numbers for live results: always d decimals, Czech comma, true minus, never "−0".
   o.sign:true → explicit "+" for positive values (for quantities that are naturally ±, e.g. an error or an angle);
   o.w → pad to at least w characters with figure spaces, so the text after the number does not move.
   Thousands are grouped only from 10 000, with a figure space (as wide as a digit), so padding stays exact. */
S.num=(v,d=2,o={})=>{if(typeof v!=='number'||!isFinite(v))return S.fmt(v);let r=+v.toFixed(d);if(Object.is(r,-0)||r===0)r=0;
 let s=Math.abs(r).toFixed(d).replace('.',',');const [ip,fp]=s.split(',');s=(ip.length>4?ip.replace(/\B(?=(\d{3})+(?!\d))/g,'\u2007'):ip)+(fp!=null?','+fp:'');s=(r<0?'−':o.sign&&r>0?'+':o.sign?'\u2007':'')+s;
 return o.w&&s.length<o.w?'\u2007'.repeat(o.w-s.length)+s:s};
/* The same number as a value chip for result lines (HTML; assign with innerHTML): every number that changes with a control
   is shown this way, so the eye finds it and it stays at the same place. Never inside canvas/SVG text. */
S.nv=(v,d=2,o={})=>{const t=S.num(v,d,o);return `<b class="nv" style="min-width:${t.length}ch">${t}</b>`};
/* the box is at least as wide as its characters (in ch, right-aligned): even if a font draws some glyph narrower, the words around stay put */
S.nvNone=(w=4)=>`<b class="nv" style="min-width:${w}ch">\u2012</b>`;
/* Live results ([aria-live]) only grow: their height is kept at the largest seen until the width changes,
   so a line that wraps differently does not make the page below jump. */
(()=>{if(typeof MutationObserver==='undefined')return;const grow=el=>{if(!el||el.id==='toast')return;const h=el.offsetHeight;if(h>160)return;if(h>(+el.dataset.mh||0)){el.dataset.mh=h;el.style.minHeight=h+'px'}};
 new MutationObserver(ms=>{for(const m of ms){const t=m.target.nodeType===1?m.target:m.target.parentElement;grow(t&&t.closest('[aria-live]'))}}).observe(document.documentElement,{subtree:true,childList:true,characterData:true});
 let w=innerWidth;addEventListener('resize',()=>{if(Math.abs(innerWidth-w)<4)return;w=innerWidth;document.querySelectorAll('[aria-live][data-mh]').forEach(el=>{el.style.minHeight='';el.dataset.mh=0;grow(el)})})})();
S.fmt=(v,dig=3)=>{if(typeof v!=='number'||isNaN(v))return '–';if(!isFinite(v))return (v<0?'−':'')+'∞';
 const a=Math.abs(v);let s;
 if(a!==0&&(a>=1e6||a<1e-3)){const e=Math.floor(Math.log10(a));let m=+(v/10**e).toPrecision(dig);s=String(m).replace('.',',')+' · 10^'+e}
 else s=String(+v.toPrecision(dig)).replace('.',',');
 return s.replace(/^-/,'−').replace(/\^-/,'^−')};

/* ---------- math (KaTeX) ----------
   In text:  \( … \) inline,  \[ … \] or $$ … $$ on a line of its own.
   Elements: <span class="tex">x^2</span>, <div class="tex d">…</div> (d = display).
   Macros:   shared ones below + Studovna.meta.texMacros from the subject's subject.js. */
/* \odv{id}{symbol}: a symbol derived elsewhere – dotted, hover shows where it comes from, click jumps there (with a way back).
   Only these two KaTeX commands are trusted; nothing else in a formula can add HTML. */
S.texTrust=c=>c.command==='\\htmlData'||c.command==='\\htmlClass';
S.texMacros={'\\odv':'\\htmlClass{odv}{\\htmlData{odv=#1}{#2}}',
 '\\R':'\\mathbb{R}','\\C':'\\mathbb{C}','\\N':'\\mathbb{N}','\\Z':'\\mathbb{Z}',
 '\\e':'\\mathrm{e}','\\j':'\\mathrm{j}','\\dd':'\\mathrm{d}','\\diff':'\\,\\mathrm{d}',
 '\\Lap':'\\mathcal{L}','\\Ztr':'\\mathcal{Z}','\\Fou':'\\mathcal{F}',
 '\\tg':'\\operatorname{tg}','\\cotg':'\\operatorname{cotg}','\\arctg':'\\operatorname{arctg}','\\sgn':'\\operatorname{sgn}',
 '\\vb':'\\boldsymbol{#1}','\\mat':'\\mathbf{#1}','\\T':'^{\\mathsf{T}}',
 '\\unit':'\\,\\mathrm{#1}','\\abs':'\\left|#1\\right|','\\norm':'\\left\\lVert#1\\right\\rVert',
 '\\dB':'\\,\\mathrm{dB}'
};
const NOTEX='script,style,textarea,pre,code,select,option,svg,.tex,.katex,[data-no-tex],kbd';
const OPEN=[['\\(','\\)',false],['\\[','\\]',true],['$$','$$',true]];
function wrapMath(root){
 if(!root||!/\\\(|\\\[|\$\$/.test(root.textContent||''))return;
 const w=D.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:n=>{const p=n.parentElement;if(!p||p.closest(NOTEX))return NodeFilter.FILTER_REJECT;return /\\\(|\\\[|\$\$/.test(n.nodeValue)?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_SKIP}});
 const nodes=[];while(w.nextNode())nodes.push(w.currentNode);
 for(const n of nodes){const t=n.nodeValue,frag=D.createDocumentFragment();let i=0,last=0,hit=false;
  while(i<t.length){let best=null;for(const o of OPEN){const k=t.indexOf(o[0],i);if(k>=0&&(!best||k<best[0]))best=[k,o]}
   if(!best)break;const [k,[op,cl,disp]]=best,e=t.indexOf(cl,k+op.length);if(e<0)break;
   if(k>last)frag.appendChild(D.createTextNode(t.slice(last,k)));
   const sp=D.createElement('span');sp.className='tex'+(disp?' d':'');sp.textContent=t.slice(k+op.length,e);frag.appendChild(sp);
   last=i=e+cl.length;hit=true}
  if(!hit)continue;if(last<t.length)frag.appendChild(D.createTextNode(t.slice(last)));n.parentNode.replaceChild(frag,n)}
}
function renderMath(root){
 const els=[...root.querySelectorAll('.tex:not([data-done])')];if(root.matches&&root.matches('.tex:not([data-done])'))els.push(root);
 if(!els.length){if(root.querySelector&&root.querySelector('.katex'))S.need('katex').catch(()=>{});return}
 for(const el of els)if(!el.dataset.tex)el.dataset.tex=el.textContent;
 S.need('katex').then(()=>{const macros=Object.assign({},S.texMacros,(S.meta&&S.meta.texMacros)||{});
  for(const el of els){if(el.dataset.done)continue;
   try{katex.render(el.dataset.tex,el,{displayMode:el.classList.contains('d'),throwOnError:false,strict:'ignore',macros:Object.assign({},macros),trust:S.texTrust})}catch(e){el.textContent=el.dataset.tex}
   el.dataset.done='1';const err=el.querySelector('.katex-error');if(err){el.classList.add('tex-err');console.warn('Chyba v matematice:',el.dataset.tex,'–',err.title)}}
 }).catch(()=>{for(const el of els)el.classList.add('tex-raw')});
}

/* ---------- code (highlight.js) ----------
   <pre><code class="language-python" data-file="regulator.py">…</code></pre>
   Languages: c, cpp, csharp, python, matlab, st (IEC 61131-3), vhdl, verilog, bash, json, …
   Without a language-… class the language is not guessed (plaintext). */
const LANG={c:'C',cpp:'C++',csharp:'C#',cs:'C#',python:'Python',py:'Python',matlab:'MATLAB',m:'MATLAB',scilab:'Scilab',julia:'Julia',
 st:'ST (IEC 61131-3)',iecst:'ST (IEC 61131-3)',scl:'SCL',vhdl:'VHDL',verilog:'Verilog',arduino:'Arduino',armasm:'ARM asm',x86asm:'x86 asm',
 bash:'Bash',shell:'Shell',json:'JSON',yaml:'YAML',xml:'XML',sql:'SQL',javascript:'JavaScript',js:'JavaScript',java:'Java',rust:'Rust',latex:'LaTeX',cmake:'CMake',plaintext:'Text',text:'Text'};
function regLangs(){const h=window.hljs;if(!h||h.getLanguage('st'))return;
 h.registerLanguage('st',x=>({name:'Structured Text',aliases:['iecst','scl'],case_insensitive:true,
  keywords:{keyword:'IF THEN ELSIF ELSE END_IF CASE OF END_CASE FOR TO BY DO END_FOR WHILE END_WHILE REPEAT UNTIL END_REPEAT EXIT RETURN CONTINUE PROGRAM END_PROGRAM FUNCTION END_FUNCTION FUNCTION_BLOCK END_FUNCTION_BLOCK METHOD END_METHOD VAR VAR_INPUT VAR_OUTPUT VAR_IN_OUT VAR_GLOBAL VAR_TEMP VAR_STAT VAR_EXTERNAL CONSTANT RETAIN PERSISTENT END_VAR AT TYPE END_TYPE STRUCT END_STRUCT ARRAY',
   literal:'TRUE FALSE',type:'BOOL BYTE WORD DWORD LWORD SINT INT DINT LINT USINT UINT UDINT ULINT REAL LREAL TIME LTIME DATE TOD DT STRING WSTRING',
   built_in:'AND OR XOR NOT MOD TON TOF TP CTU CTD CTUD R_TRIG F_TRIG SR RS ABS SQRT SIN COS TAN ASIN ACOS ATAN EXP LN LOG MIN MAX LIMIT SEL MUX MOVE'},
  contains:[x.COMMENT('\\(\\*','\\*\\)'),x.C_LINE_COMMENT_MODE,x.C_BLOCK_COMMENT_MODE,x.APOS_STRING_MODE,x.QUOTE_STRING_MODE,
   {className:'variable',begin:/%[IQM][XBWDL]?\d+(?:\.\d+)?/},
   {className:'number',begin:/\b(?:T|TIME|LT)#[\w.]+|\b\d+#[0-9A-Fa-f_]+|\b\d[\d_]*(?:\.\d+)?(?:[eE][+-]?\d+)?\b/},
   {className:'operator',begin:/:=|=>|<>|>=|<=/}]}))}
function code(root){
 const els=[...root.querySelectorAll('pre>code:not([data-done])')];if(!els.length)return;
 let todo=[];
 for(const c of els){c.dataset.done='1';const pre=c.parentElement;
  const m=(c.className.match(/language-([\w+#-]+)/)||[])[1]||'plaintext';
  if(!pre.parentElement.classList.contains('code')){const box=D.createElement('div');box.className='code';box.setAttribute('data-no-gloss','');
   const bar=D.createElement('div');bar.className='code-bar';
   bar.innerHTML=`<span class="code-lang">${LANG[m]||m}</span>${c.dataset.file?`<span class="code-file">${c.dataset.file.replace(/[<>&"]/g,'')}</span>`:''}<button type="button" class="code-copy">Kopírovat</button>`;
   pre.replaceWith(box);box.append(bar,pre)}
  if(m!=='plaintext'&&m!=='text')todo.push([c,m])}
 if(todo.length)S.need('hljs').then(()=>{for(const [c,m] of todo){if(hljs.getLanguage(m)){c.classList.add('language-'+m);hljs.highlightElement(c)}else console.warn('Neznámý jazyk kódu:',m)}}).catch(()=>{});
}
D.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('.code-copy');if(!b)return;
 const t=b.closest('.code').querySelector('pre code').textContent;
 const ok=()=>{b.textContent='Zkopírováno';setTimeout(()=>b.textContent='Kopírovat',1400)};
 if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(t).then(ok,()=>{});
 else{const a=D.createElement('textarea');a.value=t;D.body.appendChild(a);a.select();try{D.execCommand('copy');ok()}catch(_){}a.remove()}});

/* ---------- images ---------- */
let lb=null;
function figs(root){for(const img of root.querySelectorAll('figure.fig img:not([data-done])')){img.dataset.done='1';
 if(!img.hasAttribute('loading'))img.loading='lazy';img.decoding='async';
 if(!img.hasAttribute('alt'))console.warn('Obrázek bez alt:',img.getAttribute('src'));
 if(!img.closest('.nozoom')){img.tabIndex=0;img.setAttribute('role','button');img.setAttribute('aria-label','Zvětšit: '+(img.alt||'obrázek'))}}}
function zoom(img){if(!lb){lb=D.createElement('dialog');lb.className='lb';lb.innerHTML='<button type="button" class="lb-x" aria-label="Zavřít">×</button><img alt=""><p></p>';D.body.appendChild(lb);
 lb.addEventListener('click',e=>{if(e.target===lb||e.target.closest('.lb-x')||e.target.tagName==='IMG')lb.close()})}
 const f=img.closest('figure'),cap=f&&f.querySelector('figcaption');const im=lb.querySelector('img');im.src=img.currentSrc||img.src;im.alt=img.alt;
 lb.querySelector('p').innerHTML=cap?cap.innerHTML:'';lb.classList.toggle('paper',!!(f&&f.classList.contains('paper')));lb.classList.toggle('inv',!!(f&&f.classList.contains('inv')));lb.showModal()}
D.addEventListener('click',e=>{const i=e.target.closest&&e.target.closest('figure.fig img');if(i&&!i.closest('.nozoom'))zoom(i)});
D.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.matches&&e.target.matches('figure.fig img[role=button]')){e.preventDefault();zoom(e.target)}});

/* ---------- SVG helpers ---------- */
const NS='http://www.w3.org/2000/svg';
const el=(n,a,p)=>{const e=D.createElementNS(NS,n);for(const k in a||{})if(a[k]!=null)e.setAttribute(k,a[k]);if(p)p.appendChild(e);return e};
/* text with simple notation: F_R(p), x^2, \omega_n, K_{p} */
const GREEK={alpha:'α',beta:'β',gamma:'γ',delta:'δ',Delta:'Δ',epsilon:'ε',zeta:'ζ',eta:'η',theta:'θ',lambda:'λ',mu:'μ',xi:'ξ',pi:'π',rho:'ρ',sigma:'σ',Sigma:'Σ',tau:'τ',phi:'φ',varphi:'φ',psi:'ψ',omega:'ω',Omega:'Ω'};
function stext(parent,str,attrs){const t=el('text',attrs,parent);str=String(str).replace(/\\([A-Za-z]+)/g,(m,g)=>GREEK[g]||m);
 /* recursive, so an index inside an exponent works too: e^{-\tau p}, \omega_n^2 */
 const put=(host,s)=>{let i=0;while(i<s.length){const c=s[i];
   if((c==='_'||c==='^')&&i+1<s.length){let v,j;if(s[i+1]==='{'){let d=1;j=i+2;while(j<s.length&&d){if(s[j]==='{')d++;else if(s[j]==='}')d--;j++}v=s.slice(i+2,j-1)}else{v=s[i+1];j=i+2}
    put(el('tspan',{'baseline-shift':c==='_'?'sub':'super','font-size':'72%'},host),v);i=j;continue}
   let j=i;while(j<s.length&&s[j]!=='_'&&s[j]!=='^')j++;if(j===i)j++;const ts=el('tspan',{},host);ts.textContent=s.slice(i,j);i=j}};
 put(t,str);return t}
S.svg={el,text:stext};

/* ---------- block diagram ----------
   Studovna.blocks(el,{w:640,h:220,
     nodes:{w:{x:30,y:90,t:'io',label:'w(t)'}, s:{x:110,y:90,t:'sum'}, R:{x:230,y:90,label:'F_R(p)'},
            S:{x:400,y:90,label:'F_S(p)'}, b:{x:520,y:90,t:'pt'}, y:{x:610,y:90,t:'io',label:'y(t)',side:'right'}},
     edges:[['w','s',{sign:'+'}],['s','R',{label:'e'}],['R','S',{label:'u'}],['S','b'],['b','y'],
            ['b','s',{via:[[520,170],[110,170]],sign:'−'}]]})
   t: 'blk' (default, optional w/h) | 'sum' | 'pt' (branch point) | 'io' (input/output without a box)
      Simulink-like blocks (label = caption above the block):
      'int' integrator 1/p | 'der' derivative p | 'tf' transfer function (num, den) | 'gain' triangle (k, dir: right/left/up/down)
      'sat' saturation | 'dz' dead zone | 'relay' relay with hysteresis | 'step' step source | 'const' constant (text)
      'scope' scope | 'mul' product | 'delay' transport delay (text, default e^{-τp}) | 'zoh' zero-order hold
   label, num, den, text may contain _ and ^ (F_R(p)) and Greek letters (\omega). */
S.blocks=(host,spec)=>{
 const W=spec.w||640,H=spec.h||220,N=spec.nodes||{};host.classList.add('dg-host');
 const svg=el('svg',{viewBox:`0 0 ${W} ${H}`,width:W,height:H,class:'dg blocks',role:'img','aria-label':spec.alt||'Blokové schéma'});
 host.replaceChildren(svg);const id='ar'+Math.random().toString(36).slice(2,8);
 const defs=el('defs',{},svg),mk=el('marker',{id,viewBox:'0 0 10 10',refX:9,refY:5,markerWidth:8,markerHeight:8,orient:'auto-start-reverse'},defs);el('path',{d:'M0,1 L10,5 L0,9 z',class:'dg-arrow'},mk);
 const tl=v=>String(v==null?'':v).replace(/\\[A-Za-z]+/g,'x').replace(/[_^{}]/g,'').length;
 const ICON={sat:'M-14,9H-6L6,-9H14',dz:'M-14,9L-5,0H5L14,-9',relay:'M-14,8H4V-8M-4,8V-8H14',step:'M-13,9H-2V-9H13',zoh:'M-14,9H-7V3H0V-3H7V-9H14',scope:'M-12,-9H12V9H-12ZM-9,4L-4,-3L1,2L5,-5L9,0'};
 /* sizes: one standard block (52×44) for everything short – integrator, derivative, gain, icons, constant, product –
    and a block grows only when its text needs it. Text is measured in the page (fallback: estimate), so a letter
    with an index (K_p, T_d) always fits inside. */
 const meas=str=>{const t=stext(svg,str,{class:'dg-txt',x:0,y:-999});let w=0;try{w=t.getBBox().width}catch(e){}t.remove();return w>0?w:tl(str)*9};
 const MW={},mw=(k,str)=>MW[k]!=null?MW[k]:(MW[k]=meas(str));
 const BW=52,BH=44,txt=(n,t)=>t==='der'?(n.text||'p'):t==='mul'?'×':t==='delay'?(n.text||'e^{-\\tau p}'):t==='const'?(n.text!=null?n.text:'1'):t==='gain'?(n.k!=null?n.k:'K'):'';
 const box=n=>{const t=n.t||'blk',k=n.id;if(t==='sum')return {r:13};if(t==='pt'||t==='io')return {r:0};let w=BW,h=BH;
  if(t==='blk')w=Math.max(70,mw(k,n.label!=null?n.label:k)+24);
  else if(t==='int'||t==='tf'){const a=mw(k+'n',n.num!=null?n.num:'1'),c=mw(k+'d',n.den||'p');w=Math.max(t==='tf'?60:BW,Math.max(a,c)+24);h=t==='tf'?56:52}
  else if(t==='gain'){const v=n.dir==='up'||n.dir==='down',tw=mw(k,txt(n,t));const L=Math.max(BW+4,tw/.45+12),S=Math.max(BH+4,tw*.9+22);w=v?S:L;h=v?L:S}
  else if(txt(n,t))w=Math.max(BW,mw(k,txt(n,t))+22);
  return {w:n.w||w,h:n.h||h}};
 for(const [k,n] of Object.entries(N))n.id=n.id||k;
 const clip=(n,px,py)=>{const b=box(n),dx=px-n.x,dy=py-n.y;if(!dx&&!dy)return [n.x,n.y];
  if(b.r!=null){const L=Math.hypot(dx,dy);return [n.x+dx/L*b.r,n.y+dy/L*b.r]}
  const sx=dx?(b.w/2)/Math.abs(dx):1e9,sy=dy?(b.h/2)/Math.abs(dy):1e9,s=Math.min(sx,sy);return [n.x+dx*s,n.y+dy*s]};
 for(const [a,b,o={}] of spec.edges||[]){const A=N[a],B=N[b];if(!A||!B){console.warn('blocks: neznámý uzel',a,b);continue}
  const via=o.via||[];const p0=clip(A,...(via[0]||[B.x,B.y])),p1=clip(B,...(via.length?via[via.length-1]:[A.x,A.y]));
  const pts=[p0,...via,p1];el('polyline',{points:pts.map(p=>p.join(',')).join(' '),class:'dg-wire'+(o.dash?' dash':''),'marker-end':B.t==='pt'?null:`url(#${id})`},svg);
  if(o.label){let bi=0,bl=-1;for(let i=0;i<pts.length-1;i++){const l=Math.hypot(pts[i+1][0]-pts[i][0],pts[i+1][1]-pts[i][1]);if(l>bl){bl=l;bi=i}}
   const [x1,y1]=pts[bi],[x2,y2]=pts[bi+1],hor=Math.abs(y2-y1)<Math.abs(x2-x1);
   stext(svg,o.label,{x:(x1+x2)/2+(hor?0:8),y:(y1+y2)/2+(hor?-7:4),class:'dg-lbl','text-anchor':hor?'middle':'start'})}
  if(o.sign&&B.t==='sum'){const q=pts[pts.length-2],dx=q[0]-B.x,dy=q[1]-B.y,L=Math.hypot(dx,dy)||1,ux=dx/L,uy=dy/L;
   /* sign beside the arrowhead, never on it: above a horizontal input, right of a vertical one */
   const hor=Math.abs(ux)>=Math.abs(uy),r=13;
   el('text',{x:hor?B.x+ux*(r+9):B.x+11,y:hor?B.y-9:B.y+uy*(r+9)+5,class:'dg-sign','text-anchor':'middle'},svg).textContent=o.sign.replace('-','−')}}
 for(const [k,n] of Object.entries(N)){const t=n.t||'blk',b=box(n);
  if(t==='blk'){el('rect',{x:n.x-b.w/2,y:n.y-b.h/2,width:b.w,height:b.h,rx:3,class:'dg-blk'},svg);stext(svg,n.label!=null?n.label:k,{x:n.x,y:n.y+6,class:'dg-txt','text-anchor':'middle'})}
  else if(t==='gain'){const dir=n.dir||'right',a={right:0,down:90,left:180,up:270}[dir]||0,v=dir==='up'||dir==='down',hw=(v?b.h:b.w)/2,hh=(v?b.w:b.h)/2;
   el('path',{d:`M${-hw},${-hh}L${hw},0L${-hw},${hh}Z`,class:'dg-blk',transform:`translate(${n.x},${n.y}) rotate(${a})`},svg);
   const o=(v?hh:hw)*.3,vx=dir==='right'?-o:dir==='left'?o:0,vy=dir==='down'?-o:dir==='up'?o:0;stext(svg,txt(n,t),{x:n.x+vx,y:n.y+vy+6,class:'dg-txt','text-anchor':'middle'})}
  else if(t!=='sum'&&t!=='pt'&&t!=='io'){el('rect',{x:n.x-b.w/2,y:n.y-b.h/2,width:b.w,height:b.h,rx:3,class:'dg-blk'},svg);
   const fr=(num,den)=>{stext(svg,num,{x:n.x,y:n.y-8,class:'dg-txt','text-anchor':'middle'});el('path',{d:`M${n.x-b.w/2+7},${n.y+1}H${n.x+b.w/2-7}`,class:'dg-wire thin'},svg);stext(svg,den,{x:n.x,y:n.y+19,class:'dg-txt','text-anchor':'middle'})};
   if(t==='int')fr(n.num||'1',n.den||'p');else if(t==='tf')fr(n.num!=null?n.num:'1',n.den||'p');
   else if(t==='der'||t==='const'||t==='delay'||t==='mul')stext(svg,txt(n,t),{x:n.x,y:n.y+6,class:'dg-txt','text-anchor':'middle'});
   else if(ICON[t]){if(t!=='scope'&&t!=='step'&&t!=='zoh')el('path',{d:'M-15,0H15M0,-12V12',class:'dg-grid',transform:`translate(${n.x},${n.y})`},svg);el('path',{d:ICON[t],class:'dg-wire',transform:`translate(${n.x},${n.y})`},svg)}}
  else if(t==='sum'){el('circle',{cx:n.x,cy:n.y,r:b.r,class:'dg-blk'},svg);const d=b.r*.7071;el('path',{d:`M${n.x-d},${n.y-d}L${n.x+d},${n.y+d}M${n.x+d},${n.y-d}L${n.x-d},${n.y+d}`,class:'dg-wire thin'},svg)}
  else if(t==='pt')el('circle',{cx:n.x,cy:n.y,r:3.5,class:'dg-dot'},svg);
  if(t==='io'&&n.label!=null){const r=n.side==='right';stext(svg,n.label,{x:n.x+(r?6:-6),y:n.y+5,class:'dg-txt','text-anchor':r?'start':'end'})}
  else if(t!=='blk'&&n.label)stext(svg,n.label,{x:n.x,y:(b.r!=null?n.y-b.r:n.y-b.h/2)-7,class:'dg-lbl','text-anchor':'middle'})}
 return svg};

/* ---------- timing diagram ----------
   Studovna.wave(el,{tick:'t [s]', signals:[{name:'START',d:'0111000011'},{name:'Q',d:'0011111000',c:2},
                                          {name:'CV',d:'=.=..=....',data:['0','1','2']}]})
   characters: 0 / 1 level, x unknown, = new bus value (labels in data), . continues the previous one. */
S.wave=(host,spec)=>{const sig=spec.signals||[],n=Math.max(...sig.map(s=>s.d.length),1),cw=spec.cell||34,lw=spec.labelW||90,rh=34,H=sig.length*rh+(spec.tick?26:8),W=lw+n*cw+8;
 const svg=el('svg',{viewBox:`0 0 ${W} ${H}`,width:W,height:H,class:'dg wave',role:'img','aria-label':spec.alt||'Časový diagram'});
 for(let i=0;i<=n;i++)el('line',{x1:lw+i*cw,x2:lw+i*cw,y1:2,y2:sig.length*rh,class:'dg-grid'},svg);
 sig.forEach((s,r)=>{const y0=r*rh+rh-8,y1=r*rh+8,cls='dg-sig c'+(s.c||1);stext(svg,s.name,{x:lw-10,y:r*rh+rh/2+5,class:'dg-txt','text-anchor':'end'});
  let prev=null,path='',di=0,bus=[];
  for(let i=0;i<s.d.length;i++){let ch=s.d[i];if(ch==='.')ch=prev==='='?'B':prev||'x';const x=lw+i*cw;
   if(ch==='0'||ch==='1'){const y=ch==='1'?y1:y0;path+=(path?`L${x},${y}`:`M${x},${y}`)+`L${x+cw},${y}`}
   else{if(ch==='=')bus.push([x,s.data?s.data[di++]:'']);if(bus.length&&ch!=='x')bus[bus.length-1][2]=x+cw;
    if(ch==='x')el('rect',{x,y:y1,width:cw,height:y0-y1,class:'dg-x'},svg);path&&(el('path',{d:path,class:cls},svg),path='')}
   prev=ch==='B'?'=':ch}
  if(path)el('path',{d:path,class:cls},svg);
  for(const [a,t,b] of bus){const e=b||a+cw,m=(y0+y1)/2,k=5;el('path',{d:`M${a},${m}L${a+k},${y1}L${e-k},${y1}L${e},${m}L${e-k},${y0}L${a+k},${y0}Z`,class:cls+' bus'},svg);
   el('text',{x:(a+e)/2,y:m+5,class:'dg-lbl','text-anchor':'middle'},svg).textContent=t}});
 if(spec.tick){for(let i=0;i<=n;i+=spec.every||1)el('text',{x:lw+i*cw,y:H-6,class:'dg-lbl','text-anchor':'middle'},svg).textContent=String(i*(spec.dt||1)).replace('.',',');
  el('text',{x:lw-10,y:H-6,class:'dg-lbl','text-anchor':'end'},svg).textContent=spec.tick}
 host.replaceChildren(svg);return svg};

/* ---------- electrical symbols (ČSN EN 60617) ----------
   One shared set for every <svg class="sch">: <use href="#sch-no" x="400" y="116"/> puts the symbol with its upper pin at (400,116).
   Every symbol is drawn vertically, 40 units long, pins at y = 0 and y = 40 (except sch-gnd and sch-term); rotate the <use> for horizontal ones.
   Colours come from the <use> (CSS in content.css), so symbols follow the light / dark mode. */
const SCH={
 'sch-no':'<path fill="none" d="M0 0V12M0 40V28L-10 13"/>',
 'sch-nc':'<path fill="none" d="M0 0V12H9M0 40V28L11 10"/>',
 'sch-btn-no':'<path fill="none" d="M0 0V12M0 40V28L-10 13"/><path fill="none" stroke-dasharray="3 2.5" d="M-5 20.5H-17"/><path fill="none" d="M-20 15V26M-20 15H-17M-20 26H-17"/>',
 'sch-btn-nc':'<path fill="none" d="M0 0V12H9M0 40V28L11 10"/><path fill="none" stroke-dasharray="3 2.5" d="M5 19H-12"/><path fill="none" d="M-15 14V24M-15 14H-12M-15 24H-12"/>',
 'sch-coil':'<path fill="none" d="M0 0V11M0 29V40"/><rect x="-12" y="11" width="24" height="18"/>',
 'sch-fuse':'<rect x="-5" y="8" width="10" height="24"/><path fill="none" d="M0 0V40"/>',
 'sch-ol':'<path fill="none" d="M0 0V11M0 29V40"/><rect x="-10" y="11" width="20" height="18"/><path fill="none" d="M0 11V15H-4V20H4V25H0V29"/>',
 'sch-lamp':'<path fill="none" d="M0 0V10M0 30V40"/><circle cy="20" r="10"/><path fill="none" d="M-7 13L7 27M7 13L-7 27"/>',
 'sch-res':'<path fill="none" d="M0 0V8M0 32V40"/><rect x="-5" y="8" width="10" height="24"/>',
 'sch-cap':'<path fill="none" d="M0 0V18M0 22V40M-10 18H10M-10 22H10"/>',
 'sch-diode':'<path fill="none" d="M0 0V40M-8 26H8"/><path fill="currentColor" d="M-8 14H8L0 26Z"/>',
 'sch-motor':'<path fill="none" d="M0 0V4M0 36V40"/><circle cy="20" r="16"/>',
 'sch-gnd':'<path fill="none" d="M0 0V10M-11 10H11M-7 15H7M-3 20H3"/>',
 'sch-term':'<circle r="3.2"/>',
 'sch-breaker':'<path fill="none" d="M0 0V12M0 40V28L-10 13M-3.5 8.5L3.5 15.5M3.5 8.5L-3.5 15.5"/>',
 'sch-limit-no':'<path fill="none" d="M0 0V12M0 40V28L-10 13M-6 19L-15 14V25Z"/>',
 'sch-limit-nc':'<path fill="none" d="M0 0V12H9M0 40V28L11 10M5 20.5L14 16V25Z"/>',
 'sch-prox-no':'<path fill="none" d="M0 0V12M0 40V28L-10 13"/><path fill="none" stroke-dasharray="3 2.5" d="M-5 20.5H-13"/><path fill="none" d="M-21 13.5L-14 20.5L-21 27.5L-28 20.5Z"/>',
 /* pneumatic symbols (ISO 1219-1), same <svg class="sch">; anchor points are listed on the components page */
 'pn-cyl2':'<rect x="-10" y="-40" width="100" height="30"/><path fill="none" d="M0 -10V0M80 -10V0"/><rect x="18" y="-40" width="6" height="30"/><rect x="24" y="-28" width="96" height="6"/>',
 'pn-cyl1':'<rect x="-10" y="-40" width="100" height="30"/><path fill="none" d="M0 -10V0"/><rect x="18" y="-40" width="6" height="30"/><rect x="24" y="-28" width="96" height="6"/><path fill="none" d="M27 -25L33 -37L41 -13L49 -37L57 -13L65 -37L73 -13L81 -37L87 -25"/><path fill="none" d="M80 -40V-46"/><path fill="none" d="M74 -46H86L80 -53Z"/>',
 'pn-v32':'<rect x="0" y="0" width="40" height="40"/><rect x="40" y="0" width="40" height="40"/><path fill="none" d="M60 0V-10M52 40V50M68 40V50"/><path fill="none" d="M12 40L18.3 8.3M60 0L66.3 31.7M28 40V31M23 31H33M52 40V31M47 31H57"/><path fill="currentColor" d="M19.8 1L21.6 9.5L14.9 8.2Z"/><path fill="currentColor" d="M67.8 39L62.9 31.8L69.6 30.5Z"/>',
 'pn-v52':'<rect x="0" y="0" width="50" height="40"/><rect x="50" y="0" width="50" height="40"/><path fill="none" d="M62 0V-10M88 0V-10M58 40V50M75 40V50M92 40V50"/><path fill="none" d="M25 40L14.6 8.1M38 0L41.2 31.5M75 40L85.4 8.1M62 0L58.8 31.5M8 40V32M3 32H13M92 40V32M87 32H97"/><path fill="currentColor" d="M12.3 1L18 7.5L11.5 9.6Z"/><path fill="currentColor" d="M41.9 39L37.7 31.4L44.5 30.7Z"/><path fill="currentColor" d="M87.7 1L88.5 9.6L82 7.5Z"/><path fill="currentColor" d="M58.1 39L55.5 30.7L62.3 31.4Z"/>',
 'pn-sol':'<path fill="none" d="M0 12H-12V28H0M-12 28L0 12"/>',
 'pn-spring':'<path fill="none" d="M0 20L-3 12L-7 28L-11 12L-15 28L-18 20"/>',
 'pn-btn':'<path fill="none" d="M0 20H-10M-10 11V29M-10 11A9 9 0 0 0 -10 29"/>',
 'pn-roller':'<path fill="none" d="M0 20H-8L-13 12"/><circle cx="-15.5" cy="8" r="4.5"/>',
 'pn-src':'<path fill="none" d="M0 0V8"/><circle cy="18" r="10"/><circle cy="18" r="2.6" fill="currentColor"/>',
 'pn-exh':'<path fill="none" d="M0 0V3M-7 3H7L0 14Z"/>',
 'pn-throttle':'<path fill="none" d="M0 0V40M-5 13Q0 20 -5 27M5 13Q0 20 5 27M0 5H22V11.5M22 21V35H0M16 27L22 21L28 27"/><circle cx="22" cy="16.5" r="4.5"/><path fill="none" d="M-12 31L6.1 14.4"/><path fill="currentColor" d="M11.6 9.3L8 17.2L3.4 12.2Z"/><rect x="-16" y="1" width="50" height="38" fill="none" stroke-dasharray="6 3 2 3"/>'};
S.SCH=Object.keys(SCH);
S.schematic=()=>{if(D.getElementById('sch-defs'))return;const h=D.createElementNS(NS,'svg');h.id='sch-defs';h.setAttribute('aria-hidden','true');
 h.setAttribute('style','position:absolute;width:0;height:0;overflow:hidden');
 h.innerHTML='<defs>'+Object.entries(SCH).map(([id,g])=>`<symbol id="${id}" overflow="visible">${g}</symbol>`).join('')+'</defs>';(D.body||D.documentElement).appendChild(h)};
S.typesetHooks.push(root=>{if(root.querySelector&&root.querySelector('svg.sch'))S.schematic()});

/* ---------- typeset ---------- */
S.typeset=root=>{root=root||D.body;if(!root)return;
 wrapMath(root);renderMath(root);code(root);figs(root);
 for(const h of S.typesetHooks)try{h(root)}catch(e){console.warn(e)}};
/* declarative, no JS: <div data-blocks='{…JSON…}'></div>, <div data-wave='{…}'></div> */
S.typesetHooks.push(root=>{for(const [a,f] of [['blocks',S.blocks],['wave',S.wave]])for(const e of root.querySelectorAll(`[data-${a}]:not([data-done])`)){e.dataset.done='1';try{f(e,JSON.parse(e.getAttribute('data-'+a)))}catch(err){console.warn('Chybný data-'+a,err.message);e.textContent='Chyba v data-'+a+': '+err.message}}});
/* script at the end of <body> → the content above already exists, process it now (before the glossary) */
if(IN_BODY||D.readyState!=='loading')S.typeset(D.body);
D.addEventListener('DOMContentLoaded',()=>S.typeset(D.body));
})();
