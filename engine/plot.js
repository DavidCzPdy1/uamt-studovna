/* Studovna – plots and control theory. Examples: engine/components.html.

   Studovna.plot(el, spec) → {update(spec), spec}
     spec = { title, h (height px), equal (same axis scale), legend, tip (true), info (HTML below the plot),
       x:{label, log, min, max, step, ticks:[…], fmt}, y:{…},
       series:[{data:[[x,y],…] | fn:x=>y, n, c:1–6, dash:'dash'|'dot', label, area, step, thin, tip}],
       marks:[{x, y, shape:'x'|'o'|'dot'|'sq'|'arrow', dir:[dx,dy], c, label, size}],
       lines:[{x}|{y}, c, label], areas:[{x0,x1,y0,y1,c}], notes:[{x,y,text,c,anchor,dx,dy}] }
     Axes: label in the form „quantity [unit]“, e.g. 't [s]', '|F| [dB]', 'ω [rad/s]'.

   Studovna.ctrl – transfer functions as in MATLAB: numerator and denominator, coefficients from the highest power.
     const F = ctrl.tf([1], [1, 0.6, 1]);           // or ctrl.tf('1', '1 0.6 1', {delay: 0.5})
     Notation (Czech convention): transfer function F(p), Laplace variable p – axes, ctrl.tex and examples use it.
     ctrl.series(G1, G2), ctrl.parallel(G1, G2), ctrl.feedback(G, H = 1, sign = -1)
     ctrl.poles(G), ctrl.zeros(G), ctrl.dcgain(G), ctrl.margins(G), ctrl.stepinfo(G)
     ctrl.bode(el, G | [G1, G2], {w:[wmin, wmax], margins, asym, labels, hz})
     ctrl.nyquist(el, G, {w, r}),  ctrl.step(el, G | […], {t, labels, info}),  ctrl.impulse(el, …)
     ctrl.pzmap(el, G | […]),  ctrl.rlocus(el, L, {k})
     ctrl.tex(F) → LaTeX for the transfer function in p (for \( … \)); ctrl.tex(F, 's') for another variable
   Declarative (no JS, also in drill questions):
     <div class="ctrl" data-plot="bode|nyquist|step|impulse|pz|rlocus" data-num="1" data-den="1 0.6 1"
          data-delay="0.5" data-feedback="1" data-margins data-asym data-w="0.01 100" data-t="20"
          data-k="2" data-labels="A; B" data-title="…"></div>
     Several systems: data-num="1; 2" data-den="1 1; 1 2 1". */
(()=>{
const S=window.Studovna,D=document,{el,text:stext}=S.svg,fmt=S.fmt;
let uid=0;
S.linspace=(a,b,n=200)=>Array.from({length:n},(_,i)=>a+(b-a)*i/(n-1));
S.logspace=(a,b,n=200)=>Array.from({length:n},(_,i)=>10**(a+(b-a)*i/(n-1)));

/* ---------- axes ---------- */
function nice(x){const e=Math.floor(Math.log10(x)),f=x/10**e;return (f<1.5?1:f<3?2:f<7?5:10)*10**e}
function ticksLin(a,b,step,n=6){const st=step||nice((b-a)/Math.max(2,n-1)),t=[];for(let v=Math.ceil(a/st-1e-9)*st;v<=b+st*1e-9;v+=st)t.push(Math.abs(v)<st*1e-9?0:+v.toPrecision(12));return {t,st}}
function ticksLog(a,b){const e0=Math.floor(Math.log10(a)+1e-9),e1=Math.ceil(Math.log10(b)-1e-9),se=Math.max(1,Math.ceil((e1-e0)/7)),t=[],minor=[];
 for(let e=e0;e<=e1;e++){const v=10**e;if(v>=a*.999&&v<=b*1.001&&(e-e0)%se===0)t.push(v);if(se===1)for(let k=2;k<10;k++){const m=k*v;if(m>a&&m<b)minor.push(m)}}return {t,minor}}
function axRange(vals,ax){let lo=ax.min,hi=ax.max;const lg=ax.log,v=vals.filter(x=>isFinite(x)&&(!lg||x>0));
 if(lo==null||hi==null){let a=v.length?Math.min(...v):(lg?1:0),b=v.length?Math.max(...v):(lg?10:1);
  if(lg){a=10**Math.floor(Math.log10(a)+1e-9);b=10**Math.ceil(Math.log10(b)-1e-9);if(a===b){a/=10;b*=10}}
  else{if(a===b){a-=Math.abs(a)*.5||1;b+=Math.abs(b)*.5||1}const p=(b-a)*.05;a-=p;b+=p}
  if(lo==null)lo=a;if(hi==null)hi=b;
  if(!lg){const st=ax.step||nice((hi-lo)/5);if(ax.min==null)lo=Math.floor(lo/st+1e-9)*st;if(ax.max==null)hi=Math.ceil(hi/st-1e-9)*st}}
 return [lo,hi]}
const tkLabel=(v,lg,f)=>{if(f)return f(v);if(lg){const e=Math.round(Math.log10(v));return e>=-2&&e<=3?fmt(v,3):'10^{'+String(e).replace('-','−')+'}'}return fmt(v,4)};

/* ---------- plot ---------- */
S.plot=(host,spec)=>{const P={spec,update(s){if(s)P.spec=s;draw()}};host.classList.add('pl');const id='pl'+(++uid);let lastW=0;
 function draw(){const sp=P.spec,X=sp.x||{},Y=sp.y||{};
  let W=Math.max(300,Math.round(host.clientWidth||640));lastW=W;
  let H=sp.h||Math.round(Math.min(340,Math.max(220,W*.48)));
  /* data */
  const ser=(sp.series||[]).map((s,i)=>{let d=s.data;if(!d&&s.fn){const [a,b]=[X.min,X.max];const xs=X.log?S.logspace(Math.log10(a),Math.log10(b),s.n||400):S.linspace(a,b,s.n||400);d=xs.map(x=>[x,s.fn(x)])}return {...s,d:d||[],c:s.c||(i%6)+1}});
  const xs=[],ys=[];for(const s of ser)for(const [x,y] of s.d){xs.push(x);ys.push(y)}
  for(const m of sp.marks||[]){xs.push(m.x);ys.push(m.y)}for(const n of sp.notes||[]){if(n.fit!==false){xs.push(n.x);ys.push(n.y)}}
  for(const l of sp.lines||[]){if(l.x!=null)xs.push(l.x);if(l.y!=null)ys.push(l.y)}
  let [x0,x1]=axRange(xs,X),[y0,y1]=axRange(ys,Y);
  const yt0=Y.log?ticksLog(y0,y1):ticksLin(y0,y1,Y.step);const lab=Y.ticks||yt0.t;
  /* left margin: widest tick label + room for the rotated axis title, so they never touch */
  const L=Math.max(40,Math.max(...lab.map(v=>tkLabel(v,Y.log,Y.fmt).replace(/[{}^]/g,'').length))*7+(Y.label?30:18)),R=14,T=10,B=X.label?44:26;
  let pw=W-L-R,narrow=false;
  if(sp.equal&&!X.log&&!Y.log){if(!sp.h)H=Math.round(Math.min(460,Math.max(240,pw*(y1-y0)/(x1-x0)+T+B)));const need=(H-T-B)*(x1-x0)/(y1-y0);if(need<pw-10){pw=Math.round(need);W=L+R+pw;narrow=true}}
  const ph=H-T-B,nx=Math.max(3,Math.min(10,Math.round(pw/90))),ny=Math.max(3,Math.min(8,Math.round(ph/48)));
  if(sp.equal&&!X.log&&!Y.log){const kx=pw/(x1-x0),ky=ph/(y1-y0);if(kx>ky){const c=(x0+x1)/2,h=pw/ky/2;x0=c-h;x1=c+h}else{const c=(y0+y1)/2,h=ph/kx/2;y0=c-h;y1=c+h}}
  const fx=X.log?v=>L+pw*(Math.log10(v)-Math.log10(x0))/(Math.log10(x1)-Math.log10(x0)):v=>L+pw*(v-x0)/(x1-x0);
  const fy=Y.log?v=>T+ph*(1-(Math.log10(v)-Math.log10(y0))/(Math.log10(y1)-Math.log10(y0))):v=>T+ph*(1-(v-y0)/(y1-y0));
  const ix=X.log?p=>10**(Math.log10(x0)+(p-L)/pw*(Math.log10(x1)-Math.log10(x0))):p=>x0+(p-L)/pw*(x1-x0);
  P.fx=fx;P.fy=fy;
  const svg=el('svg',{viewBox:`0 0 ${W} ${H}`,role:'img','aria-label':sp.alt||sp.title||'Graf'});if(narrow)svg.style.maxWidth=W+'px';
  const cp=el('clipPath',{id:id+'c'},el('defs',{},svg));el('rect',{x:L,y:T,width:pw,height:ph},cp);
  /* grid and labels */
  const xt=X.log?ticksLog(x0,x1):ticksLin(x0,x1,X.step,nx),yt=Y.log?ticksLog(y0,y1):ticksLin(y0,y1,Y.step,ny);
  for(const v of xt.minor||[])el('line',{x1:fx(v),x2:fx(v),y1:T,y2:T+ph,class:'pl-grid minor'},svg);
  for(const v of yt.minor||[])el('line',{x1:L,x2:L+pw,y1:fy(v),y2:fy(v),class:'pl-grid minor'},svg);
  for(const v of X.ticks||xt.t){if(v<x0-1e-12||v>x1+1e-12)continue;const p=fx(v);el('line',{x1:p,x2:p,y1:T,y2:T+ph,class:'pl-grid'},svg);stext(svg,tkLabel(v,X.log,X.fmt),{x:p,y:T+ph+16,class:'pl-tk','text-anchor':'middle'})}
  for(const v of Y.ticks||yt.t){if(v<y0-1e-12||v>y1+1e-12)continue;const p=fy(v);el('line',{x1:L,x2:L+pw,y1:p,y2:p,class:'pl-grid'},svg);stext(svg,tkLabel(v,Y.log,Y.fmt),{x:L-7,y:p+4,class:'pl-tk','text-anchor':'end'})}
  if(!X.log&&x0<0&&x1>0)el('line',{x1:fx(0),x2:fx(0),y1:T,y2:T+ph,class:'pl-zero'},svg);
  if(!Y.log&&y0<0&&y1>0)el('line',{x1:L,x2:L+pw,y1:fy(0),y2:fy(0),class:'pl-zero'},svg);
  el('rect',{x:L,y:T,width:pw,height:ph,class:'pl-frame'},svg);
  if(X.label)stext(svg,X.label,{x:L+pw/2,y:H-6,class:'pl-lb','text-anchor':'middle'});
  if(Y.label)stext(svg,Y.label,{x:-(T+ph/2),y:13,transform:'rotate(-90)',class:'pl-lb','text-anchor':'middle'});
  const g=el('g',{'clip-path':`url(#${id}c)`},svg);
  const cx=v=>Math.max(L-pw,Math.min(L+2*pw,fx(v))),cy=v=>Math.max(T-ph,Math.min(T+2*ph,fy(v)));
  for(const a of sp.areas||[]){const ax0=a.x0==null||a.x0===-Infinity?x0:a.x0,ax1=a.x1==null||a.x1===Infinity?x1:a.x1,ay0=a.y0==null||a.y0===-Infinity?y0:a.y0,ay1=a.y1==null||a.y1===Infinity?y1:a.y1;
   el('rect',{x:cx(Math.min(ax0,ax1)),y:cy(Math.max(ay0,ay1)),width:Math.abs(cx(ax1)-cx(ax0)),height:Math.abs(cy(ay1)-cy(ay0)),class:'pl-area c'+(a.c||3)},g)}
  for(const l of sp.lines||[]){const c='pl-ann c'+(l.c||0);if(l.x!=null){const p=fx(l.x);el('line',{x1:p,x2:p,y1:T,y2:T+ph,class:c},g);if(l.label)stext(svg,l.label,{x:p+4,y:T+13,class:'pl-note c'+(l.c||0)})}
   else{const p=fy(l.y);el('line',{x1:L,x2:L+pw,y1:p,y2:p,class:c},g);if(l.label)stext(svg,l.label,{x:L+pw-4,y:p-5,class:'pl-note c'+(l.c||0),'text-anchor':'end'})}}
  for(const s of ser){let d='',pen=false,prev=null;
   for(const [x,y] of s.d){if(!isFinite(x)||!isFinite(y)||(X.log&&x<=0)||(Y.log&&y<=0)){pen=false;continue}
    const px=cx(x).toFixed(1),py=cy(y).toFixed(1);if(s.step&&pen&&prev)d+=`L${px},${prev}`;d+=(pen?'L':'M')+px+','+py;pen=true;prev=py}
   if(s.area&&d){const z=fy(Y.log?y0:Math.max(y0,Math.min(y1,0)));const f=s.d.filter(([x,y])=>isFinite(y));if(f.length)el('path',{d:d+`L${cx(f[f.length-1][0])},${z}L${cx(f[0][0])},${z}Z`,class:'pl-area c'+s.c},g)}
   el('path',{d,class:`pl-s c${s.c}${s.dash?' '+s.dash:''}${s.thin?' thin':''}`},g)}
  const mg=el('g',{},svg);
  for(const m of sp.marks||[]){if(!isFinite(m.x)||!isFinite(m.y))continue;const px=fx(m.x),py=fy(m.y);if(px<L-2||px>L+pw+2||py<T-2||py>T+ph+2)continue;const r=m.size||6,c='pl-mk c'+(m.c||0);
   if(m.shape==='o')el('circle',{cx:px,cy:py,r,class:c},mg);
   else if(m.shape==='dot')el('circle',{cx:px,cy:py,r:r*.65,class:c+' dot'},mg);
   else if(m.shape==='sq')el('rect',{x:px-r,y:py-r,width:2*r,height:2*r,class:c},mg);
   else if(m.shape==='arrow'){const [dx,dy]=m.dir||[1,0],a=Math.atan2(-(fy(m.y+dy*1e-3)-py),fx(m.x+dx*1e-3)-px);const k=r*1.3;
    el('path',{d:`M${px+k*Math.cos(a)},${py-k*Math.sin(a)}L${px+k*Math.cos(a+2.5)},${py-k*Math.sin(a+2.5)}L${px+k*Math.cos(a-2.5)},${py-k*Math.sin(a-2.5)}Z`,class:c+' dot'},mg)}
   else el('path',{d:`M${px-r},${py-r}L${px+r},${py+r}M${px+r},${py-r}L${px-r},${py+r}`,class:c},mg);
   if(m.label)stext(mg,m.label,{x:px+r+4,y:py-r-2,class:'pl-note c'+(m.c||0)})}
  for(const n of sp.notes||[])stext(mg,n.text,{x:fx(n.x)+(n.dx||0),y:fy(n.y)+(n.dy||0),class:'pl-note c'+(n.c||0),'text-anchor':n.anchor||'start'});
  /* hover: values */
  const tipOn=sp.tip!==false,tser=ser.filter(s=>s.tip!==false&&s.d.length>1);
  let tip=null;
  if(tipOn&&tser.length){const ch=el('line',{y1:T,y2:T+ph,class:'pl-cross',visibility:'hidden'},svg),dots=tser.map(s=>el('circle',{r:4,class:'pl-hl c'+s.c,visibility:'hidden'},svg));
   const mono=tser.map(s=>s.d.every((p,i)=>!i||p[0]>=s.d[i-1][0]));
   const hide=()=>{ch.setAttribute('visibility','hidden');dots.forEach(d=>d.setAttribute('visibility','hidden'));if(tip)tip.style.display='none'};
   svg.addEventListener('pointerleave',hide);
   svg.addEventListener('pointermove',e=>{const r=svg.getBoundingClientRect(),k=W/r.width,px=(e.clientX-r.left)*k,py=(e.clientY-r.top)*k;
    if(px<L||px>L+pw||py<T||py>T+ph){hide();return}const xv=ix(px);let rows=[],any=false,hx=null;
    tser.forEach((s,i)=>{let best=null;
     if(mono[i]){let lo=0,hi=s.d.length-1;while(hi-lo>1){const m=(lo+hi)>>1;if(s.d[m][0]<xv)lo=m;else hi=m}best=Math.abs(s.d[lo][0]-xv)<Math.abs(s.d[hi][0]-xv)?s.d[lo]:s.d[hi]}
     else{let bd=1e9;for(const p of s.d){if(!isFinite(p[1]))continue;const d=Math.hypot(fx(p[0])-px,fy(p[1])-py);if(d<bd){bd=d;best=p}}if(bd>30)best=null}
     const dt=dots[i];if(best&&isFinite(best[1])&&fy(best[1])>=T-1&&fy(best[1])<=T+ph+1){dt.setAttribute('cx',fx(best[0]));dt.setAttribute('cy',fy(best[1]));dt.setAttribute('visibility','visible');any=true;if(mono[i])hx=best[0];
      rows.push(`<b class="c${s.c}" style="color:var(--cc)">${s.label?s.label+': ':''}</b>${mono[i]?'':(Y.lab2||'')+fmt(best[0],4)+(sp.sep||'; ')}${(Y.fmt||fmt)(best[1],4)}`)}else dt.setAttribute('visibility','hidden')});
    if(!any){hide();return}
    if(hx!=null){ch.setAttribute('x1',fx(hx));ch.setAttribute('x2',fx(hx));ch.setAttribute('visibility','visible')}else ch.setAttribute('visibility','hidden');
    if(!tip){tip=D.createElement('div');tip.className='pl-tip';host.appendChild(tip)}
    const xn=(X.label||'x').replace(/\s*\[.*$/,'').replace(/[_^{}\\]/g,'');
    tip.innerHTML=(hx!=null?`<div>${xn} = ${(X.fmt||fmt)(hx,4)}</div>`:'')+rows.map(r=>`<div>${r}</div>`).join('');tip.style.display='block';
    const hr=host.getBoundingClientRect(),sr=svg.getBoundingClientRect();let lx=e.clientX-hr.left+14,ly=sr.top-hr.top+e.clientY-sr.top-tip.offsetHeight-10;
    if(lx+tip.offsetWidth>hr.width)lx=e.clientX-hr.left-tip.offsetWidth-14;if(ly<0)ly=e.clientY-hr.top+16;tip.style.left=lx+'px';tip.style.top=ly+'px'})}
  /* assembly */
  const parts=[];if(sp.title){const t=D.createElement('div');t.className='pl-title';t.textContent=sp.title;parts.push(t)}parts.push(svg);
  const lg=ser.filter(s=>s.label&&s.legend!==false);if(sp.legend!==false&&lg.length>(sp.legend?0:1)){const d=D.createElement('div');d.className='pl-leg';d.style.marginLeft=narrow?L+'px':L*100/W+'%';
   d.innerHTML=lg.map(s=>`<span><i class="c${s.c}${s.dash?' dash':''}"></i>${s.label}</span>`).join('');parts.push(d)}
  if(sp.info){const d=D.createElement('div');d.className='pl-info';d.style.marginLeft=narrow?L+'px':L*100/W+'%';d.innerHTML=sp.info;parts.push(d)}
  host.replaceChildren(...parts);tip=null;
  if((sp.title||sp.info||lg.length)&&S.typeset)S.typeset(host)}
 draw();
 if(window.ResizeObserver){let tm;new ResizeObserver(()=>{clearTimeout(tm);tm=setTimeout(()=>{const w=Math.round(host.clientWidth);if(w&&Math.abs(w-lastW)>24)draw()},120)}).observe(host)}
 return P};

/* ================= control theory ================= */
const C={};
const num=v=>typeof v==='string'?v.trim().split(/[\s,]+/).filter(Boolean).map(Number):Array.isArray(v)?v.map(Number):[Number(v)];
C.trim=p=>{p=num(p);let i=0;while(i<p.length-1&&Math.abs(p[i])<1e-14)i++;return p.slice(i)};
C.conv=(a,b)=>{const r=Array(a.length+b.length-1).fill(0);a.forEach((x,i)=>b.forEach((y,j)=>r[i+j]+=x*y));return r};
C.add=(a,b)=>{const n=Math.max(a.length,b.length),A=Array(n-a.length).fill(0).concat(a),B=Array(n-b.length).fill(0).concat(b);return C.trim(A.map((x,i)=>x+B[i]))};
C.polyval=(p,[re,im])=>{let r=0,i=0;for(const c of p){const t=r*re-i*im+c;i=r*im+i*re;r=t}return [r,i]};
const cmul=([a,b],[c,d])=>[a*c-b*d,a*d+b*c],cdiv=([a,b],[c,d])=>{const q=c*c+d*d;return [(a*c+b*d)/q,(b*c-a*d)/q]};
C.roots=p=>{p=C.trim(p);if(p.length<2)return [];let a=p.map(x=>x/p[0]),z=0;while(a.length>1&&Math.abs(a[a.length-1])<1e-14){a.pop();z++}
 const m=a.length-1;let R=[];
 if(m===1)R=[[-a[1],0]];
 else if(m===2){const d=a[1]*a[1]-4*a[2];R=d>=0?[[(-a[1]+Math.sqrt(d))/2,0],[(-a[1]-Math.sqrt(d))/2,0]]:[[-a[1]/2,Math.sqrt(-d)/2],[-a[1]/2,-Math.sqrt(-d)/2]]}
 else if(m>2){const b=1+Math.max(...a.slice(1).map(Math.abs));let x=[],w=[1,0];for(let k=0;k<m;k++){x.push([w[0]*b*.6,w[1]*b*.6]);w=cmul(w,[.4,.9])}
  for(let it=0;it<2000;it++){let mv=0;for(let k=0;k<m;k++){let den=[1,0];for(let j=0;j<m;j++)if(j!==k)den=cmul(den,[x[k][0]-x[j][0],x[k][1]-x[j][1]]);
    const dx=cdiv(C.polyval(a,x[k]),den);x[k]=[x[k][0]-dx[0],x[k][1]-dx[1]];mv=Math.max(mv,Math.hypot(dx[0],dx[1])/(1+Math.hypot(...x[k])))}if(mv<1e-14)break}
  R=x.map(([r,i])=>[r,Math.abs(i)<1e-7*Math.max(1,Math.abs(r))?0:i])}
 for(let k=0;k<z;k++)R.push([0,0]);return R.sort((u,v)=>u[0]-v[0]||v[1]-u[1])};
C.pade=(T,n=3)=>{/* Padé approximation of e^{-sT} */const fac=k=>k<=1?1:k*fac(k-1);const c=k=>fac(2*n-k)*fac(n)/(fac(2*n)*fac(k)*fac(n-k));
 const N=[],Dn=[];for(let k=n;k>=0;k--){N.push(c(k)*(-T)**k);Dn.push(c(k)*T**k)}return {num:N,den:Dn,delay:0}};
C.tf=(n,d,o={})=>{const G={num:C.trim(n),den:C.trim(d),delay:+o.delay||0};if(G.num.length>G.den.length)console.warn('Nevlastní přenos (stupeň čitatele > jmenovatele):',G);return G};
C.series=(...Gs)=>Gs.reduce((A,B)=>({num:C.conv(A.num,B.num),den:C.conv(A.den,B.den),delay:(A.delay||0)+(B.delay||0)}));
C.parallel=(A,B)=>{if(A.delay||B.delay)console.warn('parallel: dopravní zpoždění se nahradí Padéovou aproximací');A=C.rational(A);B=C.rational(B);return {num:C.add(C.conv(A.num,B.den),C.conv(B.num,A.den)),den:C.conv(A.den,B.den),delay:0}};
C.rational=G=>G.delay?C.series({num:G.num,den:G.den,delay:0},C.pade(G.delay)):G;
C.feedback=(G,H={num:[1],den:[1]},sign=-1)=>{if(typeof H==='number')H={num:[H],den:[1]};G=C.rational(G);H=C.rational(H);
 return {num:C.conv(G.num,H.den),den:C.add(C.conv(G.den,H.den),C.conv(C.conv(G.num,H.num),[-sign])),delay:0}};
C.poles=G=>C.roots(C.rational(G).den);C.zeros=G=>C.roots(C.rational(G).num);
C.dcgain=G=>{const a=G.num[G.num.length-1],b=G.den[G.den.length-1];return b===0?(a===0?NaN:Infinity*Math.sign(a)):a/b};
C.freq=(G,w)=>{let v=cdiv(C.polyval(G.num,[0,w]),C.polyval(G.den,[0,w]));if(G.delay)v=cmul(v,[Math.cos(-w*G.delay),Math.sin(-w*G.delay)]);return v};
function phaseFn(G){/* continuous phase from the sum of root-factor angles (correct for integrators and non-minimum-phase systems) */
 const z=C.roots(G.num),p=C.roots(G.den),k=G.num[0]/G.den[0];
 return w=>{let a=k<0?-Math.PI:0;for(const r of z)a+=Math.atan2(w-r[1],-r[0]);for(const r of p)a-=Math.atan2(w-r[1],-r[0]);return (a-w*(G.delay||0))*180/Math.PI}}
C.bodeData=(G,ws)=>{const ph=phaseFn(G);return ws.map(w=>{const [re,im]=C.freq(G,w);return [w,20*Math.log10(Math.hypot(re,im)),ph(w)]})};
function autoW(Gs){let lo=Infinity,hi=0;for(const G of Gs){for(const r of [...C.roots(G.num),...C.roots(G.den)]){const m=Math.hypot(...r);if(m>1e-9){lo=Math.min(lo,m);hi=Math.max(hi,m)}}if(G.delay)hi=Math.max(hi,3/G.delay)}
 if(!isFinite(lo)){lo=1;hi=1}return [10**(Math.floor(Math.log10(lo))-1),10**(Math.ceil(Math.log10(hi))+1)]}
C.margins=(G,w)=>{w=w||autoW([G]);const ws=S.logspace(Math.log10(w[0])-1,Math.log10(w[1])+1,4000),d=C.bodeData(G,ws);let r={gm:Infinity,wpc:NaN,pm:Infinity,wgc:NaN};
 const li=(i,a,b,t)=>{const f=(t-a)/(b-a);return 10**(Math.log10(ws[i])+f*(Math.log10(ws[i+1])-Math.log10(ws[i])))};
 for(let i=0;i<d.length-1;i++){const [,m0,p0]=d[i],[,m1,p1]=d[i+1];
  if(isNaN(r.wgc)&&(m0>=0)!==(m1>=0)){r.wgc=li(i,m0,m1,0);const f=(0-m0)/(m1-m0);r.pm=180+p0+f*(p1-p0)}
  if(isNaN(r.wpc))for(const t of [-180,-540,180]){if((p0>t)!==(p1>t)){r.wpc=li(i,p0,p1,t);const f=(t-p0)/(p1-p0);r.gm=-(m0+f*(m1-m0));break}}}
 return r};
/* state-space realisation (controllable canonical form) and RK4 simulation */
function ss(G){const den=G.den.map(x=>x/G.den[0]),n=den.length-1,b=Array(n+1-G.num.length).fill(0).concat(G.num.map(x=>x/G.den[0]));
 if(b.length>n+1)throw new Error('Nevlastní přenos nelze simulovat');const b0=b[0],c=[];for(let k=1;k<=n;k++)c.push(b[k]-b0*den[k]);
 return {n,a:den.slice(1),c:c.reverse(),d:b0}}/* c[i] multiplies x_{i+1} */
function sim(G,tmax,kind){const R=ss(G),n=R.n,N=Math.min(20000,Math.max(1000,Math.ceil(tmax*40*Math.max(1e-9,...C.roots(G.den).map(r=>Math.hypot(...r))))));
 const dt=tmax/N,f=(x,u)=>{const dx=new Array(n);for(let i=0;i<n-1;i++)dx[i]=x[i+1];let s=u;for(let i=0;i<n;i++)s-=R.a[n-1-i]*x[i];dx[n-1]=s;return dx};
 let x=new Array(n).fill(0);if(kind==='impulse'&&n)x[n-1]=1;const u=kind==='impulse'?0:1,out=[],every=Math.max(1,Math.floor(N/700));
 const y=x=>{let s=kind==='impulse'?0:R.d*u;for(let i=0;i<n;i++)s+=R.c[i]*x[i];return s};
 for(let k=0;k<=N;k++){if(k%every===0||k===N)out.push([k*dt,y(x)]);if(!n)continue;
  const k1=f(x,u),x2=x.map((v,i)=>v+dt/2*k1[i]),k2=f(x2,u),x3=x.map((v,i)=>v+dt/2*k2[i]),k3=f(x3,u),x4=x.map((v,i)=>v+dt*k3[i]),k4=f(x4,u);
  x=x.map((v,i)=>v+dt/6*(k1[i]+2*k2[i]+2*k3[i]+k4[i]))}
 return out}
function autoT(Gs){let t=0;for(const G of Gs){const p=C.roots(G.den);const st=p.filter(r=>r[0]<-1e-9);const bad=p.some(r=>r[0]>=-1e-9);
  let tt=st.length?7/Math.min(...st.map(r=>-r[0])):10;if(bad)tt=Math.max(10,st.length?7/Math.max(...st.map(r=>-r[0])):10);
  t=Math.max(t,Math.min(tt,1e4)+(G.delay||0)*2)}const e=10**Math.floor(Math.log10(t));return Math.ceil(t/e)*e}
C.response=(G,tmax,kind='step')=>{const T=G.delay||0,R=sim({num:G.num,den:G.den},Math.max(tmax-T,tmax*.02),kind);return T?[[0,0],[T,0],...R.map(([t,y])=>[t+T,y])].filter(p=>p[0]<=tmax*1.0001):R};
C.stepinfo=(G,tmax,tol=.02)=>{tmax=tmax||autoT([G]);const r=C.response(G,tmax),stable=C.poles(G).every(p=>p[0]<-1e-9),yf=stable?C.dcgain(G):NaN,o={final:yf,stable};
 if(!stable||!isFinite(yf)||yf===0)return o;const ys=r.map(p=>p[1]),mx=Math.max(...ys.map(y=>y*Math.sign(yf)))*Math.sign(yf);
 o.overshoot=Math.max(0,(mx-yf)/Math.abs(yf)*100);o.peak=mx;o.tpeak=r[ys.indexOf(mx)][0];
 const t10=r.find(p=>p[1]/yf>=.1),t90=r.find(p=>p[1]/yf>=.9);o.rise=t10&&t90?t90[0]-t10[0]:NaN;
 let ts=0;for(let i=r.length-1;i>=0;i--){if(Math.abs(r[i][1]-yf)>tol*Math.abs(yf)){ts=r[Math.min(i+1,r.length-1)][0];break}}o.settling=ts;o.tol=tol;return o};
/* LaTeX output */
const polyTex=(p,v='p')=>{const n=p.length-1;let s='';p.forEach((c,i)=>{if(Math.abs(c)<1e-12)return;const e=n-i,a=Math.abs(c),cs=+a.toPrecision(4);let t=(e===0||cs!==1?String(cs).replace('.','{,}'):'')+(e>0?v+(e>1?'^{'+e+'}':''):'');
 s+=(s?(c<0?' - ':' + '):(c<0?'-':''))+t});return s||'0'};
C.tex=(G,v='p')=>{const d=G.delay?' \\mathrm{e}^{-'+String(+G.delay.toPrecision(4)).replace('.','{,}')+v+'}':'';return G.den.length===1&&G.den[0]===1?polyTex(G.num,v)+d:'\\dfrac{'+polyTex(G.num,v)+'}{'+polyTex(G.den,v)+'}'+d};

/* ---------- control theory plots ---------- */
const arr=G=>Array.isArray(G)?G:[G];
const sub=(host,n)=>{host.classList.add('pl-stack');host.replaceChildren();return Array.from({length:n},()=>{const d=D.createElement('div');host.appendChild(d);return d})};
C.bode=(host,Gs,o={})=>{Gs=arr(Gs);const w=o.w||autoW(Gs),ws=S.logspace(Math.log10(w[0]),Math.log10(w[1]),o.n||500),hz=o.hz,k=hz?1/(2*Math.PI):1;
 const data=Gs.map(G=>C.bodeData(G,ws)),[a,b]=sub(host,2);
 const xl=hz?'f [Hz]':'ω [rad/s]',mag=data.map((d,i)=>({data:d.map(r=>[r[0]*k,r[1]]),c:i+1,label:o.labels&&o.labels[i]})),ph=data.map((d,i)=>({data:d.map(r=>[r[0]*k,r[2]]),c:i+1,label:o.labels&&o.labels[i]}));
 const ma=[],pa=[],ml=[],pl=[],info=[];
 if(o.asym)Gs.forEach((G,i)=>{const z=C.roots(G.num),p=C.roots(G.den);let K=Math.abs(G.num[0]/G.den[0]);for(const r of z){const m=Math.hypot(...r);if(m>1e-9)K*=m}for(const r of p){const m=Math.hypot(...r);if(m>1e-9)K/=m}
  const f=(w,r)=>{const m=Math.hypot(...r);return m<1e-9?20*Math.log10(w):Math.max(0,20*Math.log10(w/m))};
  mag.push({data:ws.map(w=>[w*k,20*Math.log10(K)+z.reduce((s,r)=>s+f(w,r),0)-p.reduce((s,r)=>s+f(w,r),0)]),c:i+1,dash:'dash',thin:true,label:'asymptoty',legend:Gs.length===1,tip:false})});
 if(o.margins){const m=C.margins(Gs[0],w);
  if(isFinite(m.wgc)){ml.push({x:m.wgc*k,c:3});pl.push({x:m.wgc*k,c:3});pa.push({x:m.wgc*k,y:-180+m.pm,shape:'dot',c:3,label:'PM = '+fmt(m.pm,3)+'°'});pl.push({y:-180,c:0})}
  if(isFinite(m.wpc)){ml.push({x:m.wpc*k,c:5});pl.push({x:m.wpc*k,c:5});ma.push({x:m.wpc*k,y:-m.gm,shape:'dot',c:5,label:'GM = '+fmt(m.gm,3)+' dB'})}
  info.push(`Fázová bezpečnost <b>${isFinite(m.pm)?fmt(m.pm,3)+'°':'∞'}</b>${isFinite(m.wgc)?' při '+(hz?'f':'ω')+' = '+fmt(m.wgc*k,3)+(hz?' Hz':' rad/s'):''}, amplitudová bezpečnost <b>${isFinite(m.gm)?fmt(m.gm,3)+' dB':'∞'}</b>${isFinite(m.wpc)?' při '+(hz?'f':'ω')+' = '+fmt(m.wpc*k,3)+(hz?' Hz':' rad/s'):''}`)}
 const pmin=Math.min(...ph.flatMap(s=>s.data.map(p=>p[1]))),pmax=Math.max(...ph.flatMap(s=>s.data.map(p=>p[1]))),pst=pmax-pmin>400?90:45;
 const A=S.plot(a,{title:o.title,h:o.h||220,x:{log:true,min:w[0]*k,max:w[1]*k},y:{label:'|F| [dB]'},series:mag,marks:ma,lines:ml,legend:false});
 const B=S.plot(b,{h:o.h||220,x:{log:true,min:w[0]*k,max:w[1]*k,label:xl},y:{label:'φ [°]',step:pst},series:ph,marks:pa,lines:pl,info:info.join('')||o.info});
 return {mag:A,phase:B}};
C.nyquist=(host,G,o={})=>{const w=o.w||autoW([G]),ws=S.logspace(Math.log10(w[0])-1,Math.log10(w[1])+1,o.n||1500),pts=ws.map(x=>C.freq(G,x));
 const mags=pts.map(p=>Math.hypot(...p)).filter(isFinite).sort((a,b)=>a-b),q=mags[Math.floor(mags.length*.85)]||1,R=o.r||Math.max(1.6,mags[mags.length-1]<=3*q?mags[mags.length-1]*1.05:q*1.3);
 const cl=p=>Math.hypot(...p)<=R*1.5?p:[NaN,NaN],pos=pts.map(cl),neg=pos.map(([x,y])=>[x,-y]);
 const vis=pos.filter(p=>isFinite(p[0])),ar=[.25,.5].map(f=>Math.floor(vis.length*f)).map(i=>{const a=vis[i],b=vis[Math.min(i+3,vis.length-1)];return a&&b?{x:a[0],y:a[1],shape:'arrow',dir:[b[0]-a[0],b[1]-a[1]],c:1,size:6}:null}).filter(Boolean);
 const ext=[...vis,[-1,0],[0,0]];const xr=[Math.min(...ext.map(p=>p[0])),Math.max(...ext.map(p=>p[0]))],yr=Math.max(...ext.map(p=>Math.abs(p[1])));
 return S.plot(host,{title:o.title,h:o.h,equal:true,x:{label:'Re F(jω)',min:xr[0]-(xr[1]-xr[0])*.08,max:xr[1]+(xr[1]-xr[0])*.08},y:{label:'Im F(jω)',min:-yr*1.1,max:yr*1.1},sep:' + j',
  series:[{data:pos,c:1,label:'ω > 0'},{data:neg,c:1,dash:'dash',thin:true,label:'ω < 0',tip:false}],marks:[{x:-1,y:0,shape:'x',c:2,label:'−1'},...ar],info:o.info,legend:o.legend})};
C.step=(host,Gs,o={},kind='step')=>{Gs=arr(Gs);const T=o.t||autoT(Gs),ser=Gs.map((G,i)=>({data:C.response(G,T,kind),c:i+1,label:o.labels&&o.labels[i]}));let info=o.info,lines=[];
 if(kind==='step'&&o.info!==false&&Gs.length===1){const si=C.stepinfo(Gs[0],T);
  if(si.stable&&isFinite(si.final)){lines.push({y:si.final,c:0});info=info||`Ustálená hodnota <b>${fmt(si.final,4)}</b>, překmit <b>${fmt(si.overshoot,3)} %</b>, doba náběhu (10–90 %) <b>${fmt(si.rise,3)} s</b>, doba regulace (±${Math.round(si.tol*100)} %) <b>${fmt(si.settling,3)} s</b>`}
  else if(!si.stable)info=info||'Systém <b>není asymptoticky stabilní</b> – odezva se neustálí.'}
 return S.plot(host,{title:o.title,h:o.h,x:{label:'t [s]',min:0,max:T},y:{label:o.ylabel||(kind==='step'?'h(t)':'g(t)'),min:o.ymin,max:o.ymax},series:ser,lines,info})};
C.impulse=(host,Gs,o={})=>C.step(host,Gs,o,'impulse');
C.pzmap=(host,Gs,o={})=>{Gs=arr(Gs);const marks=[];Gs.forEach((G,i)=>{for(const p of C.poles(G))marks.push({x:p[0],y:p[1],shape:'x',c:Gs.length>1?i+1:2});for(const z of C.zeros(G))marks.push({x:z[0],y:z[1],shape:'o',c:Gs.length>1?i+1:1})});
 const ext=Math.max(1,...marks.map(m=>Math.max(Math.abs(m.x),Math.abs(m.y))))*1.3;
 return S.plot(host,{title:o.title,h:o.h,equal:true,x:{label:'Re p',min:-ext,max:Math.max(ext*.4,...marks.map(m=>m.x*1.3))},y:{label:'Im p',min:-ext,max:ext},areas:[{x1:0,c:3}],marks,info:o.info||'× póly, ○ nuly; zelená polorovina = stabilní oblast',tip:false})};
C.rlocus=(host,L,o={})=>{L=C.rational(L);const n=L.den.length-1,ks=[0,...S.logspace(-4,4,700).map(x=>x*Math.abs(L.den[0]/L.num[0]))];let prev=null;const br=Array.from({length:n},()=>[]);
 for(const k of ks){let r=C.roots(C.add(L.den,L.num.map(x=>x*k)));while(r.length<n)r.push([NaN,NaN]);
  if(prev){const used=new Set(),m=[];for(const p of prev){let bi=-1,bd=Infinity;r.forEach((q,j)=>{if(used.has(j))return;const d=Math.hypot(q[0]-p[0],q[1]-p[1]);if(d<bd){bd=d;bi=j}});used.add(bi);m.push(r[bi])}r=m}
  r.forEach((q,j)=>br[j].push(q));prev=r}
 const marks=[...C.roots(L.den).map(p=>({x:p[0],y:p[1],shape:'x',c:2})),...C.roots(L.num).map(z=>({x:z[0],y:z[1],shape:'o',c:1}))];
 if(o.k!=null)for(const p of C.roots(C.add(L.den,L.num.map(x=>x*o.k))))marks.push({x:p[0],y:p[1],shape:'sq',c:4,size:5});
 const core=marks.length?Math.max(1,...marks.map(m=>Math.max(Math.abs(m.x),Math.abs(m.y)))):1,ext=o.r||core*2.2;
 return S.plot(host,{title:o.title,h:o.h,equal:true,x:{label:'Re p',min:-ext,max:ext*.6},y:{label:'Im p',min:-ext,max:ext},areas:[{x1:0,c:3}],tip:false,
  series:br.map(b=>({data:b,c:1})),marks,info:o.info||('× póly otevřené smyčky, ○ nuly'+(o.k!=null?', ■ póly uzavřené smyčky pro K = '+fmt(o.k,3):''))})};
S.ctrl=C;

/* declarative plots */
S.typesetHooks.push(root=>{for(const e of root.querySelectorAll('.ctrl[data-plot]:not([data-done])')){e.dataset.done='1';
 try{const sp=a=>(e.getAttribute('data-'+a)||'').split(';').map(s=>s.trim()).filter(Boolean),ns=sp('num'),ds=sp('den'),dl=+(e.dataset.delay||0);
  let Gs=ds.map((d,i)=>C.tf(ns[i]||ns[0]||'1',d,{delay:dl}));if(e.hasAttribute('data-feedback'))Gs=Gs.map(G=>C.feedback(G,1));
  const two=s=>s?s.split(/[\s,]+/).map(Number):undefined,o={title:e.dataset.title,labels:e.dataset.labels?sp('labels'):undefined,w:two(e.dataset.w),t:e.dataset.t?+e.dataset.t:undefined,
   margins:e.hasAttribute('data-margins'),asym:e.hasAttribute('data-asym'),k:e.dataset.k!=null?+e.dataset.k:undefined,hz:e.hasAttribute('data-hz'),h:e.dataset.h?+e.dataset.h:undefined};
  const k=e.dataset.plot;
  if(k==='bode')C.bode(e,Gs,o);else if(k==='nyquist')C.nyquist(e,Gs[0],o);else if(k==='step')C.step(e,Gs,o);else if(k==='impulse')C.impulse(e,Gs,o);
  else if(k==='pz')C.pzmap(e,Gs,o);else if(k==='rlocus')C.rlocus(e,Gs[0],o);else throw new Error('neznámý data-plot „'+k+'“')}
 catch(err){console.warn('Graf .ctrl:',err);e.textContent='Chyba grafu: '+err.message}}});
if(D.body)S.typeset&&S.typeset(D.body);
})();
