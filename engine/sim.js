/* Studovna – interactive 2D simulations and 3D views. Examples: engine/components.html.

   Studovna.ui.controls(el, defs, onChange) → object with the current values
     defs: [{id, label, min, max, step, value, unit, digits}            slider
            {id, label, options:[[value,'label'],…], value}             select
            {id, label, type:'check', value:true}]                       checkbox
     label may contain \( … \) – typeset with KaTeX.

   Studovna.sim(el, spec) – 2D simulation / interactive drawing on <canvas>
     spec = { world:[xmin,xmax,ymin,ymax], h (px), controls:[…], dt:0.01, speed:1, tmax,
              init(p) → state, step(state, dt, p, t) → (mutates state or returns a new one), resetOnChange: true | ['id',…] (restart when that control changes),
              draw(g, state, p, t), trace:{label, y:[{label, f:(state,p,t)=>number, c}], window:10} }
     side:true → drawing on the left, controls on the right (one column on narrow screens); returned api.side = that
       right pane, append own buttons and status text there (good for square worlds, which would leave the sides empty)
     Without step = static drawing, redrawn whenever a control changes.
     g (world coordinates, y up): line, poly, circle, rect, arrow, text, frame, spring, ground, grid, dot
       style: {c:'ink'|'mut'|'acc'|'acc2'|'c1'…'c6'|'x'|'y'|'z', w:width, fill, dash:[…], size, align, alpha:0–1 (opacity)}

   Studovna.view3d(el, spec) – 3D view rotated by mouse / finger (z axis up)
     spec = { controls, draw(g, p, state, t), init, step (optional animation), view:{az, el, zoom, dist (perspective)},
              grid: floor size (0 = none), axes: world axis length }
     g: line(a,b,st), poly([…]), point(a,st), frame(T, length, label), box(T, sx,sy,sz, st),
        cyl(T, r, h, st), arrow(a,b,st), text(a,str,st)        (points = [x,y,z], T = 4×4 matrix)

   Studovna.m3 – 4×4 matrices (row-major): I(), mul(A,B,…), rotX/rotY/rotZ(angle in rad), trans(x,y,z),
     apply(T,[x,y,z]), pos(T), dh(θ, d, a, α) – standard Denavit–Hartenberg, deg(°) → rad */
(()=>{
const S=window.Studovna,D=document,fmt=S.fmt;

/* ---------- controls ---------- */
S.ui=S.ui||{};
/* a control with when:(values)=>bool is shown only while it applies (e.g. a threshold slider only for the manual method) */
S.ui.controls=(host,defs,onChange0)=>{const v={},labs=[];host.classList.add('sim-ctl');host.replaceChildren();
 const vis=()=>{for(const [d,l] of labs)if(d.when)l.style.display=d.when(v)?'':'none'},onChange=(vv,id)=>{vis();onChange0&&onChange0(vv,id)};
 for(const d of defs){const lab=D.createElement('label');labs.push([d,lab]);v[d.id]=d.value;
  if(d.options){lab.innerHTML=`<span>${d.label}</span>`;const s=D.createElement('select');s.innerHTML=d.options.map(([k,t])=>`<option value="${k}">${t}</option>`).join('');s.value=d.value;
   s.addEventListener('change',()=>{const o=d.options.find(x=>String(x[0])===s.value);v[d.id]=o?o[0]:s.value;onChange&&onChange(v,d.id)});lab.appendChild(s)}
  else if(d.type==='check'){lab.className='chk';const c=D.createElement('input');c.type='checkbox';c.checked=!!d.value;lab.append(c);lab.insertAdjacentHTML('beforeend',`<span>${d.label}</span>`);
   c.addEventListener('change',()=>{v[d.id]=c.checked;onChange&&onChange(v,d.id)})}
  else{lab.innerHTML=`<span>${d.label}</span><output></output>`;const r=D.createElement('input');r.type='range';Object.assign(r,{min:d.min,max:d.max,step:d.step||(d.max-d.min)/100,value:d.value});
   const out=lab.querySelector('output'),show=()=>out.textContent=fmt(v[d.id],d.digits||3)+(d.unit?' '+d.unit:'');show();
   r.addEventListener('input',()=>{v[d.id]=+r.value;show();onChange&&onChange(v,d.id)});lab.appendChild(r)}
  host.appendChild(lab)}
 vis();S.typeset&&S.typeset(host);return v};

/* ---------- shared core: canvas, loop, buttons ---------- */
const col=n=>S.color(n==='x'?'ax-x':n==='y'?'ax-y':n==='z'?'ax-z':n||'ink');
/* text halo in the canvas colour, so labels stay readable over links and axes (same idea as .halo in SVG) */
const halo=(ctx,t,x,y)=>{ctx.save();ctx.strokeStyle=S.color('bg');ctx.lineWidth=3.5;ctx.lineJoin='round';ctx.fillStyle='transparent';ctx.strokeText(t,x,y);ctx.restore()};
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
function core(host,spec,mode){host.classList.add('sim');if(mode==='3d')host.classList.add('s3d');host.replaceChildren();
 const cv=D.createElement('canvas');cv.tabIndex=0;cv.setAttribute('role','img');cv.setAttribute('aria-label',spec.alt||(mode==='3d'?'3D zobrazení – táhni myší pro otočení':'Simulace'));host.appendChild(cv);
 const ctx=cv.getContext('2d');const anim=!!spec.step;let st=null,t=0,run=false,raf=0,last=0,W=0,H=0,dpr=1;
 const bar=D.createElement('div');bar.className='sim-bar';host.appendChild(bar);
 let tr=null,trData=[],trPlot=null,trLast=0;
 const ctlHost=D.createElement('div');let p={};
 if(spec.controls&&spec.controls.length){host.appendChild(ctlHost);p=S.ui.controls(ctlHost,spec.controls,(v,id)=>{if(spec.onControl)spec.onControl(st,v,id);const roc=spec.resetOnChange;if(!anim||roc===true||(Array.isArray(roc)&&roc.includes(id)))reset();else if(!run)paint()})}
 if(spec.trace&&S.plot){tr=D.createElement('div');host.appendChild(tr)}
 function size(){const w=Math.round(cv.clientWidth||host.clientWidth||600);dpr=Math.min(2,window.devicePixelRatio||1);
  const h=spec.h||(mode==='3d'?Math.round(Math.min(420,Math.max(260,w*.62))):Math.round(Math.min(380,Math.max(220,w*((spec.world[3]-spec.world[2])/(spec.world[1]-spec.world[0]))))));
  if(w===W&&h===H)return;W=w;H=h;cv.width=W*dpr;cv.height=H*dpr;cv.style.height=H+'px'}
 function reset(){t=0;st=spec.init?spec.init(p):{};trData=[];trLast=-1;paint();traceUpd(true);tlab()}
 const tlab=()=>{if(tl)tl.textContent=anim?'t = '+fmt(t,3).replace(/(,\d)$/,'$1')+' s':''};
 function traceUpd(force){if(!tr||!spec.trace)return;const T=spec.trace,win=T.window||10;
  if(force||t-trLast>=(T.every||win/300)){trLast=t;trData.push([t,...T.y.map(s=>s.f(st,p,t))]);while(trData.length>2&&trData[0][0]<t-win)trData.shift()}
  const now=performance.now();if(!force&&now-(traceUpd.l||0)<120)return;traceUpd.l=now;
  const sp={h:T.h||170,x:{label:'t [s]',min:Math.max(0,t-win),max:Math.max(win,t)},y:{label:T.label,min:T.min,max:T.max},tip:!run,legend:T.y.length>1,
   series:T.y.map((s,i)=>({data:trData.map(r=>[r[0],r[i+1]]),c:s.c||i+1,label:s.label}))};
  if(trPlot)trPlot.update(sp);else trPlot=S.plot(tr,sp)}
 function frame(ts){if(!run)return;const dt=spec.dt||.01,sp=(spec.speed||1)*(p.speed||1);let el=Math.min(.1,(ts-last)/1000)*sp;last=ts;
  while(el>1e-9){const h=Math.min(dt,el);const r=spec.step(st,h,p,t);if(r!==undefined&&r!==null)st=r;t+=h;el-=h;if(tr)traceUpd()}
  if(spec.tmax&&t>=spec.tmax){stop();}paint();tlab();traceUpd();raf=requestAnimationFrame(frame)}
 function start(){if(run)return;if(spec.tmax&&t>=spec.tmax)reset();run=true;last=performance.now();pb.textContent='❚❚';pb.setAttribute('aria-label','Pozastavit');raf=requestAnimationFrame(frame)}
 function stop(){run=false;cancelAnimationFrame(raf);pb.textContent='▶';pb.setAttribute('aria-label','Spustit');traceUpd(true)}
 let pb=null,tl=null;
 if(anim){pb=D.createElement('button');pb.type='button';pb.textContent='▶';pb.setAttribute('aria-label','Spustit');pb.onclick=()=>run?stop():start();
  const rb=D.createElement('button');rb.type='button';rb.textContent='↺';rb.setAttribute('aria-label','Znovu od začátku');rb.title='Znovu od začátku';rb.onclick=()=>{stop();reset()};
  const sb=D.createElement('button');sb.type='button';sb.textContent='+1 krok';sb.onclick=()=>{stop();const n=Math.max(1,Math.round(.05/(spec.dt||.01)));for(let i=0;i<n;i++){const r=spec.step(st,spec.dt||.01,p,t);if(r!=null)st=r;t+=spec.dt||.01;traceUpd()}paint();tlab();traceUpd(true)};
  bar.append(pb,rb,sb)}
 if(mode==='3d'){const rv=D.createElement('button');rv.type='button';rv.textContent='Výchozí pohled';rv.onclick=()=>{api.resetView()};bar.appendChild(rv);
  const h=D.createElement('span');h.className='sim-hint';h.textContent='táhni = otočit, kolečko / dva prsty = přiblížit';bar.appendChild(h)}
 tl=D.createElement('span');tl.className='sim-t';bar.appendChild(tl);
 bar.hidden=!anim&&mode!=='3d';
 const api={cv,ctx,get W(){return W},get H(){return H},get dpr(){return dpr},get p(){return p},get st(){return st},get t(){return t},paint:()=>paint(),reset,start,stop,resetView(){}};
 let paint=()=>{};api.setPaint=f=>{paint=()=>{size();ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,W,H);f()}};
 if(window.ResizeObserver)new ResizeObserver(()=>{const w=Math.round(cv.clientWidth);if(w&&w!==W)paint()}).observe(cv);
 D.addEventListener('studovna:theme',()=>{paint();traceUpd(true)});
 /* stop when the simulation scrolls off screen */
 if(window.IntersectionObserver)new IntersectionObserver(es=>{for(const e of es)if(!e.isIntersecting&&run)stop()}).observe(cv);
 /* side:true – drawing on the left, controls and api.side (own buttons, text) on the right; one column when narrow */
 if(spec.side){host.classList.add('sim-side');const main=D.createElement('div');main.className='sim-main';main.append(cv,bar);if(tr)main.append(tr);
  const pane=D.createElement('div');pane.className='sim-pane';if(ctlHost.parentNode===host)pane.append(ctlHost);host.append(main,pane);api.side=pane}
 api.init=()=>{reset();if(anim&&spec.autoplay&&!reduce)start()};
 return api}

/* ---------- 2D ---------- */
S.sim=(host,spec)=>{spec.world=spec.world||[-1,1,-1,1];const A=core(host,spec,'2d'),ctx=A.ctx;
 const view=()=>{const [x0,x1,y0,y1]=spec.world,k=Math.min(A.W/(x1-x0),A.H/(y1-y0)),ox=(A.W-(x1-x0)*k)/2,oy=(A.H-(y1-y0)*k)/2;return {k,X:x=>ox+(x-x0)*k,Y:y=>A.H-oy-(y-y0)*k}};
 let V=null;
 const sty=(o={})=>{ctx.globalAlpha=o.alpha!=null?o.alpha:1;ctx.strokeStyle=col(o.c);ctx.fillStyle=o.fill===true?col(o.c):o.fill?col(o.fill):'transparent';ctx.lineWidth=o.w||2;ctx.setLineDash(o.dash||[]);ctx.lineJoin='round';ctx.lineCap='round'};
 const g={
  get k(){return V.k},px:x=>V.X(x),py:y=>V.Y(y),ctx,
  line(x1,y1,x2,y2,o){sty(o);ctx.beginPath();ctx.moveTo(V.X(x1),V.Y(y1));ctx.lineTo(V.X(x2),V.Y(y2));ctx.stroke()},
  poly(pts,o={}){if(!pts.length)return;sty(o);ctx.beginPath();pts.forEach(([x,y],i)=>i?ctx.lineTo(V.X(x),V.Y(y)):ctx.moveTo(V.X(x),V.Y(y)));if(o.close!==false&&o.fill)ctx.closePath();if(o.fill)ctx.fill();if(o.stroke!==false)ctx.stroke()},
  path(pts,o={}){g.poly(pts,{...o,close:false,fill:null})},
  circle(x,y,r,o={}){sty(o);ctx.beginPath();ctx.arc(V.X(x),V.Y(y),Math.max(.5,r*V.k),0,2*Math.PI);if(o.fill)ctx.fill();if(o.stroke!==false)ctx.stroke()},
  dot(x,y,o={}){sty({...o,fill:o.c||'ink'});ctx.beginPath();ctx.arc(V.X(x),V.Y(y),o.size||4,0,2*Math.PI);ctx.fill()},
  rect(x,y,w,h,o={}){g.poly([[x,y],[x+w,y],[x+w,y+h],[x,y+h]],{...o,close:true})},
  arrow(x1,y1,x2,y2,o={}){sty(o);const a=V.X(x1),b=V.Y(y1),c=V.X(x2),d=V.Y(y2),an=Math.atan2(d-b,c-a),hl=o.head||10;
   ctx.beginPath();ctx.moveTo(a,b);ctx.lineTo(c-Math.cos(an)*hl*.6,d-Math.sin(an)*hl*.6);ctx.stroke();ctx.setLineDash([]);ctx.fillStyle=col(o.c);
   ctx.beginPath();ctx.moveTo(c,d);ctx.lineTo(c-hl*Math.cos(an-.4),d-hl*Math.sin(an-.4));ctx.lineTo(c-hl*Math.cos(an+.4),d-hl*Math.sin(an+.4));ctx.closePath();ctx.fill()},
  text(x,y,s,o={}){ctx.fillStyle=col(o.c);ctx.font=`${o.bold?'600 ':''}${o.size||14}px ${o.serif?'"Source Serif 4",Georgia,serif':'Inter,system-ui,sans-serif'}`;ctx.textAlign=o.align||'left';ctx.textBaseline=o.base||'middle';halo(ctx,s,V.X(x)+(o.dx||0),V.Y(y)+(o.dy||0));ctx.fillText(s,V.X(x)+(o.dx||0),V.Y(y)+(o.dy||0))},
  frame(x,y,a=0,len=.3,o={}){g.arrow(x,y,x+len*Math.cos(a),y+len*Math.sin(a),{c:'x',w:2.5});g.arrow(x,y,x-len*Math.sin(a),y+len*Math.cos(a),{c:'y',w:2.5});
   if(o.label)g.text(x,y,o.label,{c:'mut',dx:-6,dy:12,align:'right',size:12})},
  spring(x1,y1,x2,y2,o={}){const n=o.coils||8,wd=o.width||.08,dx=x2-x1,dy=y2-y1,L=Math.hypot(dx,dy),ux=dx/L,uy=dy/L,nx=-uy,ny=ux,e=.12,pts=[[x1,y1],[x1+dx*e,y1+dy*e]];
   for(let i=0;i<=2*n;i++){const f=e+(1-2*e)*i/(2*n),s=i===0||i===2*n?0:(i%2?1:-1)*wd;pts.push([x1+dx*f+nx*s,y1+dy*f+ny*s])}pts.push([x2,y2]);g.path(pts,{w:1.6,...o})},
  damper(x1,y1,x2,y2,o={}){const dx=x2-x1,dy=y2-y1,L=Math.hypot(dx,dy),ux=dx/L,uy=dy/L,nx=-uy,ny=ux,wd=o.width||.07,m=x1+dx*.45,n=y1+dy*.45;
   g.line(x1,y1,m,n,o);g.path([[m+nx*wd+ux*.0,n+ny*wd],[m-nx*wd,n-ny*wd]],o);const p=x1+dx*.4,q=y1+dy*.4,r=x1+dx*.62,s=y1+dy*.62;
   g.path([[r+nx*wd*1.3,s+ny*wd*1.3],[p+nx*wd*1.3,q+ny*wd*1.3],[p-nx*wd*1.3,q-ny*wd*1.3],[r-nx*wd*1.3,s-ny*wd*1.3]],o);g.line(x1+dx*.52,y1+dy*.52,x2,y2,o)},
  ground(x1,x2,y,o={}){g.line(x1,y,x2,y,{w:2,...o});const st=(x2-x1)/Math.max(4,Math.round((x2-x1)*V.k/12));for(let x=x1;x<x2-1e-9;x+=st)g.line(x+st,y,x+st*.3,y-st*.7,{w:1,c:'mut'})},
  grid(step=1,o={}){const [x0,x1,y0,y1]=spec.world;for(let x=Math.ceil(x0/step)*step;x<=x1;x+=step)g.line(x,y0,x,y1,{c:'line',w:1,...o});for(let y=Math.ceil(y0/step)*step;y<=y1;y+=step)g.line(x0,y,x1,y,{c:'line',w:1,...o})},
  color:col};
 A.setPaint(()=>{V=view();spec.draw(g,A.st,A.p,A.t)});A.init();return A};

/* ---------- 4×4 matrices ---------- */
const M={I:()=>[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],
 mul:(...Ms)=>Ms.reduce((A,B)=>{const R=new Array(16).fill(0);for(let i=0;i<4;i++)for(let j=0;j<4;j++){let s=0;for(let k=0;k<4;k++)s+=A[i*4+k]*B[k*4+j];R[i*4+j]=s}return R}),
 rotX:a=>{const c=Math.cos(a),s=Math.sin(a);return [1,0,0,0,0,c,-s,0,0,s,c,0,0,0,0,1]},
 rotY:a=>{const c=Math.cos(a),s=Math.sin(a);return [c,0,s,0,0,1,0,0,-s,0,c,0,0,0,0,1]},
 rotZ:a=>{const c=Math.cos(a),s=Math.sin(a);return [c,-s,0,0,s,c,0,0,0,0,1,0,0,0,0,1]},
 trans:(x,y,z)=>[1,0,0,x,0,1,0,y,0,0,1,z,0,0,0,1],
 apply:(T,[x,y,z])=>[T[0]*x+T[1]*y+T[2]*z+T[3],T[4]*x+T[5]*y+T[6]*z+T[7],T[8]*x+T[9]*y+T[10]*z+T[11]],
 pos:T=>[T[3],T[7],T[11]],
 dh:(th,d,a,al)=>M.mul(M.rotZ(th),M.trans(0,0,d),M.trans(a,0,0),M.rotX(al)),
 deg:x=>x*Math.PI/180};
S.m3=M;

/* ---------- 3D ---------- */
S.view3d=(host,spec)=>{const A=core(host,spec,'3d'),ctx=A.ctx,v0={az:spec.view&&spec.view.az!=null?spec.view.az:-35,el:spec.view&&spec.view.el!=null?spec.view.el:22,dist:spec.view&&spec.view.dist||4,zoom:spec.view&&spec.view.zoom||1};
 let cam={...v0},prims=[],tgt=spec.target||[0,0,0];A.resetView=()=>{cam={...v0};A.paint()};
 const proj=p=>{const az=M.deg(cam.az),el=M.deg(cam.el),x=p[0]-tgt[0],y=p[1]-tgt[1],z=p[2]-tgt[2];
  const x1=x*Math.cos(az)-y*Math.sin(az),y1=x*Math.sin(az)+y*Math.cos(az);/* y1 = depth before the elevation rotation */
  const d=y1*Math.cos(el)-z*Math.sin(el),up=y1*Math.sin(el)+z*Math.cos(el),dep=cam.dist+d,f=Math.min(A.W,A.H)*.9/2.2*cam.zoom*cam.dist/Math.max(.1,dep);/* zoom scales the image; dist only sets the (mild) perspective */
  return [A.W/2+x1*f,A.H/2-up*f,dep]};
 const push=(kind,pts,o={})=>{const P=pts.map(proj);if(P.some(q=>q[2]<=.05))return;prims.push({kind,P,o,z:(o.z!=null?o.z:P.reduce((s,q)=>s+q[2],0)/P.length)+(o.bias||0)})};
 /* camera position in world coordinates (for back-face culling) */
 const camPos=()=>{const az=M.deg(cam.az),el=M.deg(cam.el),y1=-cam.dist*Math.cos(el);return [tgt[0]+y1*Math.sin(az),tgt[1]+y1*Math.cos(az),tgt[2]+cam.dist*Math.sin(el)]};
 const g={line:(a,b,o)=>push('l',[a,b],o),poly:(pts,o)=>push('p',pts,o),point:(a,o)=>push('d',[a],o),text:(a,s,o={})=>push('t',[a],{...o,s,bias:-.01}),
  arrow(a,b,o={}){push('l',[a,b],o);push('h',[a,b],o)},
  frame(T,len=.3,label,o={}){const p=M.pos(T);for(const [k,c] of [[0,'x'],[1,'y'],[2,'z']]){const e=[T[k],T[4+k],T[8+k]];g.arrow(p,[p[0]+e[0]*len,p[1]+e[1]*len,p[2]+e[2]*len],{c,w:o.w||2.5,bias:o.bias})}if(label)g.text(p,label,{c:'mut',dx:6,dy:-6,size:12,bias:o.bias})},
  /* opaque box: only the faces turned to the camera, all at the depth of the box centre – boxes that touch (wing on a fuselage)
     sort as whole bodies and do not flicker; do not let boxes intersect. Translucent box (alpha) keeps all faces. */
  box(T,sx,sy,sz,o={}){const h=[sx/2,sy/2,sz/2],V=[];for(const i of [-1,1])for(const j of [-1,1])for(const k of [-1,1])V.push(M.apply(T,[i*h[0],j*h[1],k*h[2]]));
   const F=[[0,1,3,2],[4,6,7,5],[0,4,5,1],[2,3,7,6],[0,2,6,4],[1,5,7,3]],st={fill:o.fill||'pan',c:o.c||'ink',w:o.w||1.3,alpha:o.alpha,bias:o.bias};
   if(o.alpha!=null&&o.alpha<1){for(const f of F)g.poly(f.map(i=>V[i]),st);return}
   const C=M.pos(T),cz=proj(C)[2],E=camPos();
   for(const f of F){const [a,b,c]=f.map(i=>V[i]),u=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],v=[c[0]-b[0],c[1]-b[1],c[2]-b[2]],n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]];
    const m=f.reduce((s,i)=>s.map((x,k)=>x+V[i][k]/4),[0,0,0]);if(n[0]*(E[0]-m[0])+n[1]*(E[1]-m[1])+n[2]*(E[2]-m[2])<=0)continue;g.poly(f.map(i=>V[i]),{...st,z:cz})}},
  cyl(T,r,h,o={}){const n=o.n||18,a=[],b=[];for(let i=0;i<n;i++){const t=2*Math.PI*i/n;a.push(M.apply(T,[r*Math.cos(t),r*Math.sin(t),0]));b.push(M.apply(T,[r*Math.cos(t),r*Math.sin(t),h]))}
   for(let i=0;i<n;i++){const j=(i+1)%n;g.poly([a[i],a[j],b[j],b[i]],{fill:o.fill||'pan',c:o.fill||'pan',w:.5,alpha:o.alpha})}g.poly(a,{fill:o.fill||'pan',c:o.c||'ink',w:1.2});g.poly(b,{fill:o.fill||'pan',c:o.c||'ink',w:1.2})},
  color:col};
 const draw=()=>{prims=[];
  if(spec.grid!==0){const n=spec.grid||1,st=n/4;for(let i=-4;i<=4;i++){g.line([i*st,-n,0],[i*st,n,0],{c:'line',w:1,bias:50});g.line([-n,i*st,0],[n,i*st,0],{c:'line',w:1,bias:50})}}
  if(spec.axes!==0){const L=spec.axes||.5;for(const [k,c] of [[0,'x'],[1,'y'],[2,'z']]){const e=[0,0,0];e[k]=L;g.arrow([0,0,0],e,{c,w:2});g.text(e,c,{c,bold:true,dx:4,dy:-4})}}
  spec.draw(g,A.p,A.st,A.t);prims.sort((a,b)=>b.z-a.z);
  for(const q of prims){const o=q.o;ctx.strokeStyle=col(o.c);ctx.lineWidth=o.w||2;ctx.setLineDash(o.dash||[]);ctx.lineCap='round';ctx.lineJoin='round';
   if(q.kind==='l'){ctx.beginPath();ctx.moveTo(q.P[0][0],q.P[0][1]);ctx.lineTo(q.P[1][0],q.P[1][1]);ctx.stroke()}
   else if(q.kind==='h'){const [a,b]=q.P,an=Math.atan2(b[1]-a[1],b[0]-a[0]),hl=o.head||9;ctx.fillStyle=col(o.c);ctx.beginPath();ctx.moveTo(b[0],b[1]);ctx.lineTo(b[0]-hl*Math.cos(an-.4),b[1]-hl*Math.sin(an-.4));ctx.lineTo(b[0]-hl*Math.cos(an+.4),b[1]-hl*Math.sin(an+.4));ctx.closePath();ctx.fill()}
   else if(q.kind==='p'){ctx.beginPath();q.P.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.closePath();if(o.fill){ctx.globalAlpha=o.alpha||1;ctx.fillStyle=col(o.fill);ctx.fill();ctx.globalAlpha=1}if(o.w!==0)ctx.stroke()}
   else if(q.kind==='d'){ctx.fillStyle=col(o.c);ctx.beginPath();ctx.arc(q.P[0][0],q.P[0][1],o.size||4,0,2*Math.PI);ctx.fill()}
   else if(q.kind==='t'){ctx.fillStyle=col(o.c);ctx.font=`${o.bold?'700 ':''}${o.size||13}px Inter,system-ui,sans-serif`;ctx.textAlign=o.align||'left';ctx.textBaseline='middle';halo(ctx,o.s,q.P[0][0]+(o.dx||0),q.P[0][1]+(o.dy||0));ctx.fillText(o.s,q.P[0][0]+(o.dx||0),q.P[0][1]+(o.dy||0))}}};
 A.setPaint(draw);
 /* rotation and zoom */
 const cv=A.cv,pts=new Map();let pinch=0;
 cv.addEventListener('pointerdown',e=>{cv.setPointerCapture(e.pointerId);pts.set(e.pointerId,[e.clientX,e.clientY]);if(pts.size===2){const [a,b]=[...pts.values()];pinch=Math.hypot(a[0]-b[0],a[1]-b[1])}});
 cv.addEventListener('pointermove',e=>{if(!pts.has(e.pointerId))return;const pr=pts.get(e.pointerId);pts.set(e.pointerId,[e.clientX,e.clientY]);
  if(pts.size===2){const [a,b]=[...pts.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(pinch){cam.zoom=Math.min(6,Math.max(.25,cam.zoom*d/pinch))}pinch=d}
  else{/* grab-and-turn: the side facing you follows the pointer */cam.az+=(e.clientX-pr[0])*.4;cam.el=Math.max(-89,Math.min(89,cam.el+(e.clientY-pr[1])*.4))}A.paint()});
 const up=e=>{pts.delete(e.pointerId);pinch=0};cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
 cv.addEventListener('wheel',e=>{e.preventDefault();cam.zoom=Math.min(6,Math.max(.25,cam.zoom*(e.deltaY>0?1/1.1:1.1)));A.paint()},{passive:false});
 cv.addEventListener('dblclick',()=>A.resetView());
 cv.addEventListener('keydown',e=>{const k={ArrowLeft:[-5,0],ArrowRight:[5,0],ArrowUp:[0,5],ArrowDown:[0,-5]}[e.key];if(k){e.preventDefault();cam.az+=k[0];cam.el=Math.max(-89,Math.min(89,cam.el+k[1]));A.paint()}
  else if(e.key==='+'||e.key==='-'){cam.zoom=Math.min(6,Math.max(.25,cam.zoom*(e.key==='+'?1.1:1/1.1)));A.paint()}});
 A.init();return A};
})();
