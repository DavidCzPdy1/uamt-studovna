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
S.fmt=(v,dig=3)=>{if(typeof v!=='number'||isNaN(v))return '–';if(!isFinite(v))return (v<0?'−':'')+'∞';
 const a=Math.abs(v);let s;
 if(a!==0&&(a>=1e6||a<1e-3)){const e=Math.floor(Math.log10(a));let m=+(v/10**e).toPrecision(dig);s=String(m).replace('.',',')+' · 10^'+e}
 else s=String(+v.toPrecision(dig)).replace('.',',');
 return s.replace(/^-/,'−').replace(/\^-/,'^−')};

/* ---------- math (KaTeX) ----------
   In text:  \( … \) inline,  \[ … \] or $$ … $$ on a line of its own.
   Elements: <span class="tex">x^2</span>, <div class="tex d">…</div> (d = display).
   Macros:   shared ones below + Studovna.meta.texMacros from the subject's subject.js. */
S.texMacros={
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
   try{katex.render(el.dataset.tex,el,{displayMode:el.classList.contains('d'),throwOnError:false,strict:'ignore',macros:Object.assign({},macros),trust:false})}catch(e){el.textContent=el.dataset.tex}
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
 const re=/([_^])(\{[^}]*\}|.)/g;let i=0,m;
 const add=(s,shift)=>{if(!s)return;const ts=el('tspan',shift?{'baseline-shift':shift,'font-size':'72%'}:{},t);ts.textContent=s};
 while((m=re.exec(str))){add(str.slice(i,m.index));let v=m[2];if(v[0]==='{')v=v.slice(1,-1);add(v,m[1]==='_'?'sub':'super');i=re.lastIndex}
 add(str.slice(i));return t}
S.svg={el,text:stext};

/* ---------- block diagram ----------
   Studovna.blocks(el,{w:640,h:220,
     nodes:{w:{x:30,y:90,t:'io',label:'w(t)'}, s:{x:110,y:90,t:'sum'}, R:{x:230,y:90,label:'F_R(p)'},
            S:{x:400,y:90,label:'F_S(p)'}, b:{x:520,y:90,t:'pt'}, y:{x:610,y:90,t:'io',label:'y(t)',side:'right'}},
     edges:[['w','s',{sign:'+'}],['s','R',{label:'e'}],['R','S',{label:'u'}],['S','b'],['b','y'],
            ['b','s',{via:[[520,170],[110,170]],sign:'−'}]]})
   t: 'blk' (default, optional w/h) | 'sum' | 'pt' (branch point) | 'io' (input/output without a box)
   label may contain _ and ^ (F_R(p)) and Greek letters (\omega). */
S.blocks=(host,spec)=>{
 const W=spec.w||640,H=spec.h||220,N=spec.nodes||{};host.classList.add('dg-host');
 const svg=el('svg',{viewBox:`0 0 ${W} ${H}`,width:W,height:H,class:'dg blocks',role:'img','aria-label':spec.alt||'Blokové schéma'});
 const id='ar'+Math.random().toString(36).slice(2,8);
 const defs=el('defs',{},svg),mk=el('marker',{id,viewBox:'0 0 10 10',refX:9,refY:5,markerWidth:8,markerHeight:8,orient:'auto-start-reverse'},defs);el('path',{d:'M0,1 L10,5 L0,9 z',class:'dg-arrow'},mk);
 const box=n=>{const t=n.t||'blk';return t==='blk'?{w:n.w||Math.max(70,String(n.label||'').length*9+24),h:n.h||42}:t==='sum'?{r:13}:{r:0}};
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
  else if(t==='sum'){el('circle',{cx:n.x,cy:n.y,r:b.r,class:'dg-blk'},svg);const d=b.r*.7071;el('path',{d:`M${n.x-d},${n.y-d}L${n.x+d},${n.y+d}M${n.x+d},${n.y-d}L${n.x-d},${n.y+d}`,class:'dg-wire thin'},svg)}
  else if(t==='pt')el('circle',{cx:n.x,cy:n.y,r:3.5,class:'dg-dot'},svg);
  if(t==='io'&&n.label!=null){const r=n.side==='right';stext(svg,n.label,{x:n.x+(r?6:-6),y:n.y+5,class:'dg-txt','text-anchor':r?'start':'end'})}
  else if(t!=='blk'&&n.label)stext(svg,n.label,{x:n.x,y:n.y-16,class:'dg-lbl','text-anchor':'middle'})}
 host.replaceChildren(svg);return svg};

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
