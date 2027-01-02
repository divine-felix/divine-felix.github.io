import{$,el,pic,T,clip,vis,words,stage,cl,seg,L,io,out,out5,inn,back,bell}from'./kit.js?v=13';
export function beforeStory(root){stage(root,S=>{const st=S.st,say={};for(const e of root.querySelectorAll('.say'))say[e.dataset.k]=words(e);
 const clock=$('.clock',root),sun=$('.sun',root),dawn=$('.dawn',root),day=$('.day',root),th=$('.thread',root),tc=th.getContext('2d');
 const mk=c=>el(`<div class="sheet ${c}"></div>`,st),W0=mk('wh'),Y0=mk('ye'),P0=mk('pk');pic('b-white','',W0);pic('b-canary','',Y0);pic('b-pink','',P0);
 const cap=['The office','The engineer','The café'].map(t=>el(`<div class="cap">${t}</div>`,st));
 const B=el('<div class="win"></div>',st);const b1=pic('b-board','',B),b2=pic('b-board2','',B);b2.style.position='absolute';b2.style.inset=0;const hole=el('<div class="hole"></div>',B),slip=pic('b-slip','slip',B);
 const Y=el('<div class="leaf ye"><div class="in"></div></div>',st),P=el('<div class="leaf pk"><div class="in"></div></div>',st);const yi=['b-day','b-job','b-parts'].map(n=>pic(n,'',Y.firstChild)),pi=['b-cafe','b-quote'].map(n=>pic(n,'',P.firstChild)),ring=el('<div class="ring"></div>',P),ring2=el('<div class="ring"></div>',Y);
 st.append(th);for(const e of root.querySelectorAll('.say'))st.append(e);
 S.size=()=>{th.width=S.W;th.height=S.H};
 return(p,dt,now,max)=>{const{W,H,wide}=S;
  // the sky gets light
  const s1=seg(p,1.5,3.0),s2=seg(p,3.0,4.4);dawn.style.opacity=s1;day.style.opacity=s2;T(sun,W*.72,H*(1.12-.62*io(seg(p,1.3,4.6))),1,0,seg(p,1.2,1.9));
  if(root._l!==p>3.62){root._l=p>3.62;root.classList.toggle('lit',root._l)};
  // the clock runs to ten to seven
  const KF=[[-1,331],[.9,331],[1.9,348],[2.9,360],[3.8,385],[4.5,410],[9,410]];let m=331;for(let i=0;i<KF.length-1;i++)if(p>=KF[i][0])m=L(KF[i][1],KF[i+1][1],seg(p,KF[i][0],KF[i+1][0]));m=Math.round(m);const t=`${m/60|0}:${String(m%60).padStart(2,'0')}`;if(clock._x!==t){clock._x=t;clock.textContent=t}
  const c0=io(seg(p,.72,1.3)),fin=io(seg(p,4.35,4.75));T(clock,W*.5,H*L(wide?.42:.38,wide?.52:.44,c0),L(.8,1,out(seg(p,-.9,.1)))*L(wide?.9:1,wide?1.18:1.1,c0),0,cl(seg(p,-.95,-.35))*L(1,.20,c0)+.0*fin);
  say.a(seg(p,-.25,.32),seg(p,.66,.86));say.b(seg(p,.98,1.34),seg(p,1.72,1.9));say.c(seg(p,1.98,2.3),seg(p,2.72,2.9));say.d(seg(p,2.94,3.24),seg(p,3.58,3.74));say.e(seg(p,3.78,4.08),seg(p,4.34,4.5));say.f(seg(p,4.56,4.92),0);
  // one sheet, three copies
  {const a=out5(seg(p,.82,1.32)),sp=io(seg(p,1.16,1.58)),h=H*(wide?.60:.40),cy=H*(wide?.60:.60)+(1-a)*H*.95,u=wide?Math.min(W*.25,h*.62):W*.29,g=io(seg(p,1.78,2.2)),off=inn(seg(p,1.78,2.12));
   const k=h/904;const pl=(e,w,x,y,r,o)=>{const ww=w*k;if(e._w!==ww){e._w=ww;e.style.width=ww+'px'}T(e,x,y,1,r,o)};
   pl(P0,346,W/2+u*1.06*sp+off*W*.5,cy+H*.012,L(5,2.4,sp)*a,a>0&&off<1?1:0);pl(Y0,388,W/2+u*.05*sp+u*.0+off*W*.9,cy+H*.005,L(2.5,-1.2,sp)*a,a>0&&off<1?1:0);pl(W0,636,W/2-u*1.16*sp-off*W*.5,cy,L(0,-2,sp)*a,a>0&&off<1?1:0);
   const ca=out(seg(p,1.42,1.58))*(1-seg(p,1.74,1.84));cap.forEach((e,i)=>T(e,W/2+u*[-1.16,.05,1.06][i],cy-h*(wide?.56:.60),1,0,ca))}
  // the office drops it on Nadia
  {const a=out5(seg(p,1.86,2.34)),bw=wide?Math.min(W*.63,H*1.18):W*.94,bh=bw*.625;if(B._w!==bw){B._w=bw;B.style.width=bw+'px'}const gone=io(seg(p,2.86,3.22)),bk=io(seg(p,4.36,4.76));const x=wide?W-bw/2-W*.05:W/2,y=wide?H*.53:H*.60;
    if(bk<=0)T(B,x-gone*W*.95,y+(1-a)*H*.9,1,0,a>0&&gone<1?1:0);else T(B,W*.5,H*(wide?.70:.64)+(1-bk)*H,wide?.74:.86,0,1);
    const g=seg(p,2.34,2.74),f=io(seg(g,0,.9)),up=Math.sin(Math.PI*f);slip.style.width=L(13.58,8.1,f)+'%';slip.style.transform=`translate3d(${(L(.0149,.384,f)*bw).toFixed(1)}px,${((L(.300,.545,f)-.09*up)*bh).toFixed(1)}px,0) rotate(${(-5*up).toFixed(2)}deg) scale(${(1+.45*up).toFixed(3)})`;const on=a>0&&gone<1&&bk<=0;vis(slip,on&&g<1);vis(hole,on&&g>0&&g<1);b2.style.opacity=seg(g,.9,1);slip.style.filter=`drop-shadow(0 ${(16*up).toFixed(1)}px ${(18*up).toFixed(1)}px rgba(20,20,70,.35))`}
  // the engineer's yellow copy, the café's pink one
  {const lh=Math.min(H*(wide?.80:.56),900),lw=lh*.4621;for(const e of[Y,P])if(e._w!==lw){e._w=lw;e.style.width=lw+'px';e.style.height=lh+'px'}
   const a=out5(seg(p,2.9,3.36)),m2=io(seg(p,3.66,4.0)),b=out5(seg(p,3.72,4.14)),f=io(seg(p,4.36,4.78)),cy=wide?H*.54:H*.67;
   const xa=wide?W*.70:W*.5,xb=wide?W*.52:W*.29,xc=wide?W*.80:W*.72,sh=wide?1:.84;
   T(Y,L(L(xa,xb,m2),W*(wide?.175:.17),f),L(cy,H*(wide?.70:.76),f)+(1-a)*H,L(L(1,sh,m2),wide?.62:.5,f),L(L(1.5,-1.5,m2),-4,f),a>0?1:0);T(P,L(xc,W*(wide?.825:.83),f),L(cy,H*(wide?.70:.76),f)+(1-b)*H,L(sh,wide?.62:.5,f),L(1.6,4,f),b>0?1:0);
   const y1=io(seg(p,3.12,3.25)),y2=io(seg(p,3.46,3.62));yi.forEach((e,i)=>{const z=i==0?y1:y2;e.style.transform=i==0?`translate3d(${-30*y1}%,0,0)`:i==1?`translate3d(${100*(1-y1)-30*y2}%,0,0)`:`translate3d(${100*(1-y2)}%,0,0)`});
   const q=io(seg(p,3.98,4.12));pi[0].style.transform=`translate3d(${-30*q}%,0,0)`;pi[1].style.transform=`translate3d(${100*(1-q)}%,0,0)`;
   const tp=(r,a,b,x,y)=>{const i=seg(p,a,a+.09),o=seg(p,a+.09,b);r.style.left=x*100+'%';r.style.top=y*100+'%';r.style.opacity=i*(1-o);r.style.transform=`translate(-50%,-50%) scale(${1.7-.9*io(i)+1.1*out(o)})`};tp(ring,4.14,4.34,.37,.828);tp(ring2,3.66,3.84,.5,.945);
   // the price travels from one to the other
   tc.clearRect(0,0,W,H);tc.fillStyle='rgba(255,255,255,.004)';tc.fillRect(0,0,2,2);const g=seg(p,3.78,4.06);if(wide&&g>0&&p<4.34){const x0=L(xa,xb,m2)+lw*sh*.46,x1=xc-lw*sh*.44,y0=cy+lh*.38*sh,y1_=cy-lh*.1,cx=(x0+x1)/2,N=40,k=io(g);tc.beginPath();for(let i=0;i<=N;i++){const t=i/N*k,u=1-t,X=u*u*x0+2*u*t*cx+t*t*x1,Yy=u*u*y0+2*u*t*(Math.min(y0,y1_)-H*.05)+t*t*y1_;i?tc.lineTo(X,Yy):tc.moveTo(X,Yy)}tc.strokeStyle='#c8281c';tc.lineWidth=3.5;tc.setLineDash([2,9]);tc.lineCap='round';tc.globalAlpha=1-seg(p,4.2,4.34);tc.stroke();tc.setLineDash([]);tc.globalAlpha=1}}
 }})}
