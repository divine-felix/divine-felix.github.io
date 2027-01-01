// One screen lies on a table. As you scroll it turns over, and the table turns with it: same hinge, same moment.
(()=>{
const box=document.querySelector('.reel'),D=window.REEL;if(!box||matchMedia('(prefers-reduced-motion:reduce)').matches||!CSS.supports('overflow','clip'))return;
const S=D.s,N=S.length,$=(t,c,p)=>{const e=document.createElement(t);if(c)e.className=c;p&&p.append(e);return e},arts=[...box.querySelectorAll('.sc')],ids=arts.map(a=>a.id);arts.forEach(a=>{a.dataset.id=a.id;a.removeAttribute('id')});
const stage=$('div','stage'),shl=$('div','dv'),dvl=$('div','dv');shl.ariaHidden=dvl.ariaHidden='true';box.classList.add('live');
const TH=12*Math.PI/180,SLOT=1.3,REST=.42; // part of each slot where the screen lies still
let W,H,cx,cy,U,DD,narrow,h0;
S.forEach((s,i)=>{const a=s.a=arts[i],n=s.in=$('div','in');n.append(...a.childNodes);a.append(n);stage.append(a);if(s.n==='sunwise')n.classList.add('floor-check');if(s.n==='noctra')n.classList.add('floor-glow');
 const bar=$('div','bar',n);D.ch.forEach(([id,t])=>{const l=$('a',id===s.h?'at':'',bar);l.href='#'+id;l.textContent=t;l.tabIndex=-1});bar.ariaHidden='true';
 s.ob=s.o.map(o=>{const e=$('img','ob');e.alt='';e.decoding='async';n.insertBefore(e,n.querySelector('.w'));return e});
 s.dev=s.s.map(l=>{const sh=$('div','sh',shl),e=$('div','sl',dvl);e.style.setProperty('--b',s.b);sh.style.visibility=e.style.visibility='hidden';
  for(let k=5;k;k--)$('div','ly',e).style.transform=`translateZ(${-k*2.2}px)`;const ex=['t','b','l','r'].map(()=>$('div','ex',e)),st=$('div','st',$('div','gl',$('div','fc',e)));
  return{e,sh,st,ex,n:l.length,im:l.map(()=>{const i=$('img','',st);i.alt='';i.decoding='async';return i})}})});
stage.append(shl,dvl);box.append(stage);
const load=(i,all)=>{const s=S[i];if(!s||s.ld===2||(s.ld&&!all))return;s.ld=all?2:1;s.o.forEach((o,k)=>{if(!s.ob[k].src&&!(narrow&&!o[5]))s.ob[k].src=`img/o/${o[0]}.webp`});s.dev.forEach((d,k)=>d.im.forEach((m,j)=>{if(!m.src&&(all||!j))m.src=`img/r/${s.s[k][j]}.webp`}))};
function size(){const w=document.documentElement.clientWidth;if(w===W&&Math.abs(innerHeight-h0)<140)return;h0=innerHeight;W=w;stage.style.width='';H=stage.clientHeight||innerHeight;const V=Math.min(H,innerHeight);narrow=W<800||(W<1100&&V>W);box.classList.toggle('nar',narrow);
 const keep=box.offsetHeight&&box.style.height?pos():null;box.style.height=Math.round((N*SLOT+1-SLOT*.58)*h0)+'px';
 if(narrow){let m=0;for(const s of S){const w=s.in.querySelector('.w'),h=w.querySelector('h2');s.in.style.width=W+'px';m=Math.max(m,w.offsetHeight-h.offsetTop)}const top=54,sp=V-m-top;U=Math.min(W*1.5/2000,sp/1180);cx=W*.5;cy=top+Math.min(sp*.5,V*.34)}else{U=Math.min(W*.74,V*1.24)/2000;cx=W*.695;cy=V*.5}
 DD=Math.hypot(Math.max(cx,W-cx),Math.max(cy,H-cy))*1.04;
 S.forEach(s=>{Object.assign(s.a.style,{left:cx-DD+'px',top:cy+'px',width:2*DD+'px',height:2*DD+'px'});Object.assign(s.in.style,{left:DD-cx+'px',top:-cy+'px',width:W+'px',height:H+'px',transformOrigin:`${cx}px ${cy}px`});s.in.style.setProperty('--q',Math.round(560*U)+'px');
  s.o.forEach((o,k)=>{const e=s.ob[k];e.style.display=narrow&&!o[5]?'none':'';e.style.width=o[3]*U+'px';e.style.height=o[4]*U+'px';o.x=cx+o[1]*U-o[3]*U/2;o.y=cy+o[2]*U-o[4]*U/2;if(narrow&&o.y<50)o.y=50;o.px=o[1]*U;o.py=o[2]*U});
  const two=s.dev.length>1;s.dev.forEach((d,k)=>{const w=(two?(narrow?510:570):narrow?1210:1400*Math.min(1,s.r/1.6))*U,z=w*(two?.035:.012),h=two?(w-2*z)*844/390+2*z:(w-2*z)/s.r+2*z,r=w*(two?.15:.028);
   d.w=w;d.h=h;d.x=two?(k?1:-1)*w*.585*Math.cos(TH)+(k?-1:1)*0:0;d.y=two?(k?1:-1)*w*.585*Math.sin(TH)+(k?-.06:.03)*h:0;d.g=(two?.9:.62)*(two?w:h);
   for(const e of[d.e,d.sh]){Object.assign(e.style,{left:cx+d.x-w/2+'px',top:cy+d.y-h/2+'px',width:w+'px',height:h+'px'});e.style.setProperty('--r',r+'px');e.style.setProperty('--z',z+'px')}
   d.sw=h-2*z;d.im.forEach(m=>m.style.height=d.sw+'px');const T=12,[t,b,l,q]=d.ex,f=(e,o,x)=>{Object.assign(e.style,o);e.style.transform=x};
   f(t,{left:r+'px',top:0,width:w-2*r+'px',height:T+'px',transformOrigin:'50% 0'},'rotateX(-90deg)');f(b,{left:r+'px',top:h-T+'px',width:w-2*r+'px',height:T+'px',transformOrigin:'50% 100%'},'rotateX(90deg)');
   f(l,{left:0,top:r+'px',width:T+'px',height:h-2*r+'px',transformOrigin:'0 50%'},'rotateY(90deg)');f(q,{left:w-T+'px',top:r+'px',width:T+'px',height:h-2*r+'px',transformOrigin:'100% 50%'},'rotateY(-90deg)')})});
 for(const v of[shl,dvl])Object.assign(v.style,{width:W+'px',height:H+'px',perspectiveOrigin:`${cx}px ${cy}px`});if(keep!=null)scrollTo({top:top0()+keep*SLOT*h0,behavior:'instant'});last='';kick()}
const top0=()=>box.getBoundingClientRect().top+scrollY,pos=()=>Math.max(0,Math.min(N-1+REST,(scrollY-T0)/(SLOT*h0)));let T0=0;
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),sm=x=>x*x*(3-2*x);
// u: whole part = project, fraction below REST = lying still, above = turning to the next one
const split=u=>{const i=Math.min(N-1,Math.floor(u)),f=u-i;return i===N-1||f<=REST?[i,i,0,cl(f/REST)]:[i,i+1,(f-REST)/(1-REST),1]};
let last='',shown=0,tu=0,t1=0,idle=0,jump=null,run=0,cur=-1;
function draw(a,b,p,q){const key=[a,b,p.toFixed(4),q.toFixed(3)].join();if(key===last)return;last=key;
 const near=p>.5?b:a;if(near!==cur){cur=near;load(near,1);load(near-1,1);load(near+1)}
 if(a!==b){load(a,1);load(b)}
 S.forEach((s,i)=>{const on=i===a||(i===b&&p>0);if(s.on!==on){s.on=on;s.a.classList.toggle('gone',!on);if(!on)s.dev.forEach(d=>{d.e.style.visibility=d.sh.style.visibility='hidden'})}});
 const two=S[b].dev.length>1,A=two?TH-Math.PI/2:TH,sx=-Math.sin(A),sy=Math.cos(A),x=1-2*p,L=DD*(.4*x+.6*x*x*x); // L: where the hinge line is, along its own normal. Slow in the middle, so the turn itself gets most of the scroll
 const wipe=(s,l,A,z)=>{s.a.style.zIndex=z;s.a.style.transform=`rotate(${A}rad) translateY(${l}px)`;s.in.style.transform=`translateY(${-l}px) rotate(${-A}rad)`};
 wipe(S[a],-DD,TH,1);if(a!==b)wipe(S[b],L,A,2);
 const objs=(s,l)=>s.ob.forEach((o,k)=>{const d=s.o[k],u=l==null?1:sm(cl(.12+((d.px*sx+d.py*sy)-l)/(DD*.55)));const m=(1-u)*DD*.16;o.style.transform=`translate3d(${d.x+sx*m}px,${d.y+sy*m}px,0) rotate(${(1-u)*(k%2?14:-14)}deg)`});
 objs(S[a]);if(a!==b)objs(S[b],L);
 const dev=(s,out,q)=>s.dev.forEach((d,k)=>{let ph=0;if(out!=null){ph=cl(.5-(L-(d.x*sx+d.y*sy))/(2*d.g))}
  const cut=two&&out!=null?.5+Math.atan2(d.x,1750)/Math.PI:.422,vis=out==null||(out?ph<cut:ph>=cut),v=vis?'visible':'hidden';if(d.v!==v)d.v=v;d.e.style.visibility=d.sh.style.visibility=v;if(!vis)return;
  const f=out==null?0:(out?ph:ph-1)*180,up=Math.sin(Math.min(1,Math.abs(f)/90)*Math.PI/2),c=Math.cos(f*Math.PI/180);
  d.e.style.transform=`translateZ(${up*d.g*.5}px) rotateZ(${TH}rad) rotateX(14deg) ${two&&out!=null?`rotateY(${-f}deg)`:`rotateX(${f}deg)`}`;
  const off=14+up*d.g*.34;d.sh.style.transform=`translate(${off*.8}px,${-off*.35+10}px) rotate(${TH}rad) scale(${two&&out!=null?Math.max(.06,c):1},${(two&&out!=null?1:Math.max(.06,c))*.97})`;d.sh.style.opacity=.34-.16*up;
  const n=d.n-1,y=n>1?sm(cl((q-.3)/.2))+sm(cl((q-.66)/.2)):sm(cl((q-.46)/.24));d.st.style.transform=`translate3d(0,${-(n?y:0)*d.sw}px,0)`});
 if(a===b)dev(S[a],null,q);else{dev(S[a],1,1);dev(S[b],0,0)}}
const settle=u=>{const i=Math.floor(u),f=u-i;if(i>=N-1||f<=REST)return u;return(f-REST)/(1-REST)<.5?i+REST:i+1};
function tick(t){const dt=Math.min(50,t-t1||16);t1=t;
 if(jump){const p=cl((t-jump.t)/1100);draw(jump.a,jump.b,p,jump.q);if(p>=1){shown=tu=jump.b;jump=null}run=requestAnimationFrame(tick);return}
 const u=pos(),r=performance.now()-idle>170?settle(u):u;tu=r;if(Math.abs(tu-shown)>1.6)shown=tu+(shown>tu?1:-1)*.9;
 shown+=(tu-shown)*(1-Math.exp(-dt/(performance.now()-idle>170?190:95)));if(Math.abs(tu-shown)<.0006)shown=tu;draw(...split(shown));
 run=shown===tu&&performance.now()-idle>200?0:requestAnimationFrame(tick)}
const kick=()=>{if(!run){t1=0;run=requestAnimationFrame(tick)}};
addEventListener('scroll',()=>{idle=performance.now();kick()},{passive:true});
const go=(i,j=true)=>{const c=split(shown),from=c[2]>.5?c[1]:c[0];if(j&&from!==i&&scrollY>T0-h0*.5){load(i,1);jump={a:from,b:i,q:c[3],t:performance.now()}}else shown=tu=i;scrollTo({top:T0+(i+.02)*SLOT*h0,behavior:'instant'});last='';kick()};
const at=h=>ids.indexOf(h.slice(1));
document.addEventListener('click',e=>{const l=e.target.closest('a[href^="#"]');if(!l)return;const i=at(l.hash);if(i<0)return;e.preventDefault();history.pushState(null,'',l.hash);const s=scrollY<T0-h0*.5;if(s){scrollTo({top:T0+(i+.02)*SLOT*h0,behavior:'instant'});shown=tu=i;last='';kick()}else go(i)});
addEventListener('popstate',()=>{const i=at(location.hash);if(i>=0)setTimeout(()=>go(i,false))});
box.addEventListener('focusin',e=>{const i=arts.findIndex(a=>a.contains(e.target));if(i>=0&&i!==cur&&e.target.matches(':focus-visible'))go(i)});
const fix=()=>{size();T0=top0()};addEventListener('resize',fix);fix();new ResizeObserver(()=>{T0=top0()}).observe(document.body);
const i=at(location.hash);if(i>=0)go(i,false);shown=pos();load(0,1);load(1);draw(...split(shown));kick();
// the chapters can be jumped to, so their first pictures come early
addEventListener('load',()=>setTimeout(()=>{if(!navigator.connection?.saveData)D.ch.forEach(c=>load(ids.indexOf(c[0])))},1200));
window.__reel={go,load:i=>load(i,1),draw:u=>{cancelAnimationFrame(run);run=1;draw(...split(u))},N,SLOT,get T0(){return T0},get h(){return h0}};
})();
