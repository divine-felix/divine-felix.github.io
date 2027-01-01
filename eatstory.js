import{food}from'./foods.js';import{cl,seg,L,io,out,out5,inn,back,bell,glide}from'./lib.js';
const $=(s,e=document)=>e.querySelector(s);
export function eatStory(root){const st=$('.st',root),ph=$('.ph',root),scr=$('.scr',root),fl=$('.foods',root),huge=$('.huge',root),rooms=$('.rooms',root),ln={};for(const e of root.querySelectorAll('.line'))ln[e.dataset.k]=e;
 const im=['fridge','supper','list','money'].map(n=>{const i=new Image;i.src=`e/${n}.webp`;i.alt='';i.decode?.().catch(()=>{});scr.append(i);return i});
 // where each thing stands on the real screen, in parts of its width and height
 const Ws=.1985,sx=[64,161.5,258.5,356].map(x=>x/420),s1=551/909,s2=718/909,SHELF=[['Berries',0,s1],['Spinach',1,s1],['Cooked rice',2,s1],['Chicken',3,s1],['Tomatoes',0,s2],['Feta',1,s2],['Milk',2,s2],['Yoghurt',3,s2]];
 const patch=(i,x,y,w,h)=>{const d=document.createElement('div');d.className='pt';d.style.cssText=`left:${x*100}%;top:${y*100}%;width:${w*100}%;height:${h*100}%`;d._i=i;scr.append(d);return d};
 const mk=n=>{const d=document.createElement('div');d.className='food';d.innerHTML=food(n);fl.append(d);return d};
 // start places around the room: x and y in parts of the screen, size in parts of its height, lean, depth
 const ST=[[.10,.80,.30,-16,1.25],[.235,.27,.25,9,.8],[.73,.84,.27,12,1.3],[.90,.28,.27,-9,.85],[.075,.30,.24,14,1.05],[.80,.55,.21,-20,1.1],[.30,.86,.28,7,1.0],[.655,.20,.22,18,.95]];
 const A=SHELF.map(([n,c,y],i)=>({n,e:mk(n),x:sx[c],y,p:patch(0,sx[c]-.118,y-.116,.236,.1172),s:ST[i]}));
 const pep=patch(0,.03,.816,.25,.1);pep.style.display='none';
 const SUP=[['Spinach',161.5/420,s1,.30,.79,.32,-7],['Bread',.40,.62,.15,.49,.29,5],['Eggs',.62,.62,.02,.20,.26,-4]].map(([n,x,y,d,X,S,r])=>({n,e:mk(n),x,y,X,S,r}));
 const LST=[['Spring onions',.782,.257,.10,.34,-9],['Lemons',.782,.318,.24,.31,7],['Bread',.782,.386,.385,.32,-4]].map(([n,x,y,X,S,r])=>({n,e:mk(n),x,y,X,S,r,p:patch(2,x-.055,y-.047,.11,.051)}));
 const tap=document.createElement('div');tap.className='tap';scr.append(tap);
 const RC=['#ffe01b','#a9dfb8','#bcdcea','#12492f'],R=RC.map((c,i)=>{const d=document.createElement('div');d.className='room';d.style.background=c;rooms.append(d);return d});
 const bars=document.createElement('canvas');bars.style.cssText='position:absolute;inset:0;width:100%;height:100%';R[3].append(bars);const bc=bars.getContext('2d');
 let W,H,pw,phh,wide;const size=()=>{W=st.clientWidth;H=st.clientHeight;wide=W>800;pw=ph.offsetWidth;phh=ph.offsetHeight;bars.width=W;bars.height=H};size();addEventListener('resize',size);
 const show=(e,v)=>{if(e._v!==v){e._v=v;e.style.visibility=v?'visible':'hidden'}};
 const TABS=[[2.42,.374,1],[3.86,.624,2],[5.24,.874,3]];
 const frame=(p,dt,now,max)=>{if(p<-1||p>max+1.05)return;
  // the phone: up from below, then from side to side as the next screen opens
  const up=out5(seg(p,.06,.86)),D=wide?Math.min(W*.255,W/2-pw/2-40):0,go=(a,b)=>io(seg(p,a,b));
  let x=D*go(1.52,2.1)-2*D*go(2.56,3.2)+2*D*go(4.0,4.64)-2*D*go(5.38,6.0),v=D?(bell(seg(p,1.52,2.1))-1.5*bell(seg(p,2.56,3.2))+1.5*bell(seg(p,4.0,4.64))-1.5*bell(seg(p,5.38,6.0))):0;const y=(1-up)*H*.95+Math.sin(now*.9)*3+(wide?0:H*.135*out5(seg(p,.5,1.4))),ry=-13*v+(D?-7*x/D*(1-Math.abs(v)/1.6):0),rz=1.9*v,sc=1-.055*Math.abs(v);
  const pr=bell(seg(p,TABS[0][0]-.06,TABS[0][0]+.1))+bell(seg(p,TABS[1][0]-.06,TABS[1][0]+.1))+bell(seg(p,TABS[2][0]-.06,TABS[2][0]+.1));
  ph.style.transform=`translate(-50%,-50%) translate3d(${x.toFixed(2)}px,${y.toFixed(2)}px,0) rotateY(${ry.toFixed(3)}deg) rotateZ(${rz.toFixed(3)}deg) scale(${(sc*(1-.008*pr)).toFixed(4)})`;
  const SX=W/2+x-pw/2+pw*.029,SY=H/2+y-phh/2+phh*.0135,sw=pw*.942,sh=phh*.973,at=(u,w)=>[SX+u*sw,SY+w*sh];
  // the screens and the finger
  const cur=p<TABS[0][0]+.05?0:p<TABS[1][0]+.05?1:p<TABS[2][0]+.05?2:3;let tv=0;TABS.forEach(([t,u,n])=>{const s=go(t+.05,t+.3);im[n].style.visibility=s>0?'visible':'hidden';im[n].style.transform=`translate3d(${((1-s)*100).toFixed(2)}%,0,0)`;im[n-1].style.transform=s>0?`translate3d(${(-28*s).toFixed(2)}%,0,0)`:im[n-1].style.transform;im[n-1].style.filter=s>0&&s<1?`brightness(${(1-.25*s).toFixed(3)})`:'';
   const a=seg(p,t-.13,t),z=seg(p,t,t+.13);if(a>0&&z<1){tv=1;tap.style.left=u*100+'%';tap.style.top='95.4%';tap.style.opacity=a*(1-z);tap.style.transform=`scale(${(1.7-.9*io(a)+1.1*out(z)).toFixed(3)})`}});if(!tv)tap.style.opacity=0;
  for(const d of scr.querySelectorAll('.pt'))if(d._i==2){const s=go(TABS[1][0]+.05,TABS[1][0]+.3),s2=go(TABS[2][0]+.05,TABS[2][0]+.3);d.style.transform=`translate3d(${((1-s)*sw-.28*s2*sw).toFixed(1)}px,0,0)`;d._off=s<=0||s2>0}
  // the colour floods in from where the finger pressed
  R.forEach((e,i)=>{if(!i)return;const[t,u]=TABS[i-1],s=seg(p,t,t+.62);if(s<=0){show(e,false);return}show(e,i==3||p<TABS[i][0]+.7);const[a,b]=e._at||(e._at=at(u,.954));if(s>=1)e.style.clipPath='';else e.style.clipPath=`circle(${(Math.hypot(W,H)*1.05*Math.pow(s,1.7)).toFixed(1)}px at ${a.toFixed(1)}px ${b.toFixed(1)}px)`;});if(p<TABS[0][0])R.forEach(e=>e._at=0);
  // the name
  {const o=seg(p,1.36,1.62);show(huge,o<1);huge.style.transform=`translate(-50%,-50%) translateY(${((1-out(seg(p,-1,0)))*H*.1-H*.02-o*H*.2).toFixed(1)}px) scale(${(1+.12*o).toFixed(4)})`;huge.style.opacity=1-o}
  // everything flies onto its shelf
  A.forEach((f,i)=>{const[a,b,S,r,z]=f.s,t0=.70+(i<4?i:i-4)*.05+(i<4?.0:.22),t=seg(p,t0,t0+.44),k=io(t),[tx,ty]=at(f.x,f.y),h0=S*H*(wide?1:.62),fall=out5(seg(p,-1+i*.05,.1+i*.05)),w0=h0/1.22,w1=Ws*sw,X0=a*W,Y0=b*H-(1-fall)*H*1.25*z-(p>0?p*H*.10*z:0)+Math.sin(now*1.1+i*1.7)*7,w=L(w0,w1,k),xx=L(X0,tx,k),yb=L(Y0+h0/2,ty,k)-Math.sin(Math.PI*k)*H*.10,rr=r*(1-k)*(1+.5*Math.sin(now*.8+i));
   const land=t>=1;show(f.e,!land&&p>-.95);show(f.p,!land);if(!land){const sq=1;f.e.style.width=w0+'px';f.e.style.transform=`translate3d(${(xx-w/2).toFixed(2)}px,${(yb-w*1.22).toFixed(2)}px,0) scale(${(w/w0).toFixed(4)}) rotate(${rr.toFixed(2)}deg)`}});
  // supper: three things step out of the fridge and stay while the phone moves away
  const fx=(f,i,t,ex,side)=>{};
  SUP.forEach((f,i)=>{const t0=2.5+i*.06,t=out5(seg(p,t0,t0+.5)),e=seg(p,3.98+i*.05,4.3+i*.05),on=p>t0&&e<1;show(f.e,on);if(!on)return;if(!f.a||p<t0+.02)f.a=at(f.x,f.y);const[a,b]=f.a,S=f.S*H*(wide?1:.6)/1.22,w=L(Ws*sw*.3,S,t),X=L(a,(f.X*.5+.465)*W,t),Y=L(b,H*.90,t)-Math.sin(Math.PI*t)*H*.16+inn(e)*H*.6;f.e.style.width=S+'px';f.e.style.transform=`translate3d(${(X-w/2).toFixed(2)}px,${(Y-w*1.22).toFixed(2)}px,0) scale(${(w/S).toFixed(4)}) rotate(${(f.r*t+(1-t)*-20+Math.sin(now+i)*1.2).toFixed(2)}deg)`});
  // the list: what's missing flies onto its line
  LST.forEach((f,i)=>{const t0=4.24+i*.07,d=out5(seg(p,t0,t0+.44)),t=seg(p,4.84+i*.11,5.16+i*.07),k=io(t),on=p>t0&&t<1;show(f.e,on);show(f.p,!f.p._off&&t<1);if(!on)return;const S=f.S*H*(wide?1:.6)/1.22,w1=.092*sw,[tx,ty]=at(f.x,f.y),X=L((f.X)*W,tx,k),Y=L(H*.92-(1-d)*H*1.1,ty,k)-Math.sin(Math.PI*k)*H*.14,w=L(S,w1,k);f.e.style.width=S+'px';f.e.style.transform=`translate3d(${(X-w/2).toFixed(2)}px,${(Y-w*1.22).toFixed(2)}px,0) scale(${(w/S).toFixed(4)}) rotate(${((1-k)*f.r*(1+.15*Math.sin(now*1.2+i))).toFixed(2)}deg)`});
  // the words, on the free side
  const say=(k,a,b,c,d,side,top)=>{const e=ln[k],i=out5(seg(p,a,b)),o=io(seg(p,c,d)),on=p>a&&o<1;show(e,on);if(!on)return;const lw=e.offsetWidth,lx=wide?(side<0?W*.075:W-W*.055-lw):(W-lw)/2;e.style.opacity=cl(i*1.3)*(1-o);e.style.transform=`translate3d(${(lx+side*(1-i)*W*.10+side*o*W*.06).toFixed(2)}px,${wide?`calc(-50% + ${top*H}px)`:`${-H*.415}px`},0)`};
  say('a',1.74,2.2,2.46,2.66,-1,0);say('b',2.84,3.34,3.84,4.02,1,-.21);say('c',4.2,4.66,5.2,5.42,-1,-.21);say('d',5.66,6.16,9,10,1,0);
  ln.d.style.color='#fff';const q=out(seg(p,5.8,6.45));$('.n1',root).textContent='$'+(52.2*q).toFixed(2);$('.n2',root).textContent='$'+(9.3*q).toFixed(2);
  // the real chart's bars, as big as the room
  if(p>5.2){bc.clearRect(0,0,W,H);const g=[69,133,148,156],b=[29,20,22,22],base=H*.78;for(let i=0;i<4;i++){const t=out5(seg(p,5.5+i*.08,6.2+i*.08)),x=W*(.045+i*.245),w=W*.175;bc.fillStyle='#1b6340';bc.beginPath();bc.roundRect(x,base-g[i]/156*H*.66*t,w,g[i]/156*H*.66*t,[14,14,0,0]);bc.fill();bc.fillStyle='#8f2a1f';bc.beginPath();bc.roundRect(x,base+3,w,b[i]/156*H*.66*t,[0,0,14,14]);bc.fill()}}
 };glide(root,frame)}
