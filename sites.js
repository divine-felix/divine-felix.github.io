import{$,el,pic,T,clip,vis,words,stage,cl,seg,L,io,out,out5,inn,back,bell}from'./kit.js?v=13';
const LEN=1.16;
export function sitesStory(root){stage(root,S=>{const st=S.st,ly=[...root.querySelectorAll('.ly')],tx=ly.map(e=>words($('.wt',e))),idx=[...root.querySelectorAll('.idx a')];const A=n=>$('.art',ly[n]);const cx=c=>{const e=el('<canvas class="cv"></canvas>',c);return[e,e.getContext('2d')]};
 // 1 the car
 const car=pic('n-poster','fill',A(0)),parts=pic('n-exploded','fill',A(0)),shade=el('<canvas class="shade" width="160" height="100"></canvas>',A(0)),hc=shade.getContext('2d');
 // 2 the pots
 const COL=['blueberry','tomato','yolk','pea','milk'],pots=COL.map(c=>{const a=el('<div class="fill"></div>',A(1));pic('c-'+c,'fill wd',a);pic('cm-'+c,'fill nw',a);return a});
 // 3 the tide
 const tide=Array.from({length:11},(_,i)=>pic('e-'+(10-i),'fill',A(2))),[tcv,tc]=cx(A(2));
 // 4 the strings
 const [pcv,pc]=cx(A(3)),h1=$('.wob',ly[3]),g1=$('.ghost',ly[3]),lever=$('.lever',ly[3]);
 // 5 the sun
 const HR=[6.5,8.5,11,14,17,18,19,20,21],HT=[6.5,8,9.5,11.5,14,16.5,18,19.5,21],nm=h=>String(Math.floor(h)).padStart(2,'0')+'-'+(h%1?'50':'00');const room=HR.map(h=>pic('s-'+nm(h),'fill wd',A(4))),roomT=HT.map(h=>pic('st-'+nm(h),'fill nw',A(4))),sun=$('.sunb',ly[4]),hour=$('.hour',ly[4]);
 // 6 the kites
 const KT=[['gooseberry',.50,.17,.19,-9,.7],['nightbus',.90,.28,.22,8,.8],['postie',.475,.62,.20,6,.6],['sunday',.985,.62,.24,-6,.95],['fairground',.60,.20,.20,-4,.75],['lido',.72,.40,.60,5,1]],kt=KT.map(k=>pic('k-'+k[0],'kite',A(5))),[kcv,kc]=cx(A(5));A(5).insertBefore(kcv,kt[0]);
 S.size=()=>{for(const c of[tcv,pcv,kcv]){c.width=S.W;c.height=S.H}};
 const mixin=(a,i,q)=>{a.forEach((e,j)=>{const o=j==i?1:j==i+1?q:0;vis(e,o>0);e.style.opacity=j==i+1?q:1;e.style.zIndex=j==i+1?1:0})};
 return(p,dt,now,max)=>{const{W,H,wide}=S,at=i=>(p-i*LEN);let cur=0;
  ly.forEach((e,i)=>{const q=at(i);if(q>=-.15)cur=i;const on=i==0?q<LEN+.12:q>-.34&&(q<LEN+.12||i==5);vis(e,on);if(on&&i)tx[i](seg(q,-.06,.26),i<5?seg(q,LEN-.30,LEN-.10):0);if(on&&!i)tx[0](seg(q,-.25,.2),seg(q,LEN-.30,LEN-.10))});
  idx.forEach((a,i)=>a.classList.toggle('on',i==cur));if(root._c!==cur){root._c=cur;root.dataset.cur=cur}
  {const q=at(0);if(q<LEN+.2){const s=io(seg(q,-.5,.34)),x=L(-25,76,s),k=io(seg(q,.44,.80));car.style.opacity=1;car.style.transform=`scale(${1.10-.06*s})`;parts.style.transform=`scale(${1.16-.10*k})`;parts.style.opacity=seg(q,.42,.66);{const g=L(.3,1.5,seg(q,0,.5)),X=x*1.6;hc.setTransform(1,0,0,1,0,0);hc.clearRect(0,0,160,100);const r=(a,c)=>gr.addColorStop(a,c),gr=hc.createRadialGradient(0,0,0,0,0,1);r(0,'#0000');r(.55,'#0009');r(1,'#000');hc.fillStyle=gr;hc.translate(X,56);hc.scale(128*g,81*g);hc.fillRect(-X/(128*g)-.1,-56/(81*g)-.1,160/(128*g)+.2,100/(81*g)+.2)}shade.style.opacity=1-.75*seg(q,.3,.6)}}
  {const q=at(1);if(q>-.4&&q<LEN+.2){const c=seg(q,-.30,.02),R=Math.hypot(W,H)*1.05;clip(ly[1],c>=1?'none':`circle(${(R*Math.pow(c,1.7)).toFixed(1)}px at ${W*.74}px ${H*.5}px)`);const at_=[[.74,.5],[.70,.72],[.92,.24],[.60,.36],[.88,.72]];pots.forEach((e,i)=>{const t=i?seg(q,.14+(i-1)*.165,.14+(i-1)*.165+.20):1;vis(e,t>0);clip(e,t>=1?'none':`circle(${(R*Math.pow(t,1.8)).toFixed(1)}px at ${W*at_[i][0]}px ${H*at_[i][1]}px)`);const z=1.06-.04*seg(q,-.2,1);e.style.transform=`scale(${z})`});{const k=q>.14+3*.165+.12;if(ly[1]._k!==k){ly[1]._k=k;ly[1].classList.toggle('ink',k)}const z=k&&q<LEN-.1;if(root._z!==z){root._z=z;root.classList.toggle('milk',z)}}}}
  {const q=at(2);if(q>-.4&&q<LEN+.2){const c=io(seg(q,-.32,.06));if(c>=1)clip(ly[2],'none');else{const y=H*(1.06-1.16*c);let s=`polygon(0 ${H}px`;for(let i=0;i<=24;i++){const x=i/24;s+=`,${(x*W).toFixed(0)}px ${(y+Math.sin(x*7+q*14)*H*.022+Math.sin(x*17-q*20)*H*.010).toFixed(1)}px`}clip(ly[2],s+`,${W}px ${H}px)`)}
   const k=io(seg(q,.10,.92))*10,i=Math.min(9,Math.floor(k));mixin(tide,i,k-i);
   tc.clearRect(0,0,W,H);const ty=x=>H*.86-Math.cos(x*Math.PI*2.2-.25)*H*.045,ux=L(.06,.94,seg(q,.0,1.0));tc.lineWidth=2;tc.strokeStyle='#ffffff80';tc.beginPath();for(let i=0;i<=90;i++){const x=i/90;tc.lineTo(W*x,ty(x))}tc.stroke();tc.fillStyle='#d2431b';const X=W*ux,Y=ty(ux);tc.fillRect(X-1.5,Y-46,3,46);tc.beginPath();tc.moveTo(X+1,Y-46);tc.lineTo(X+32,Y-37+Math.sin(now*3)*2);tc.lineTo(X+1,Y-26);tc.fill()}}
  {const q=at(3);if(q>-.4&&q<LEN+.2){const c=io(seg(q,-.32,.04));clip(ly[3],c>=1?'none':`inset(0 0 0 ${((1-c)*100).toFixed(2)}%)`);
   const tune=io(seg(q,.22,.80)),d=1-tune,beat=Math.sin(S.ph=(S.ph||0)+dt*9*(.25+d)),fz=parseFloat(getComputedStyle(h1).fontSize),of=fz*.05*d;h1.style.transform=`translate(${(of*beat).toFixed(2)}px,${(of*.5*Math.cos(now*7)).toFixed(2)}px)`;g1.style.transform=`translate(${(-of*1.25*beat).toFixed(2)}px,${(-of*.75*Math.cos(now*7)).toFixed(2)}px)`;
   pc.clearRect(0,0,W,H);const y0=H*(wide?.60:.56),x1=W*(wide?.73:.80),sp=H*.033;[0,1,2].forEach(i=>{pc.beginPath();const am=(i==1?H*.017:H*.0035)*d+(i==1?.6:.4);for(let j=0;j<=140;j++){const u=j/140,x=u*(x1+sp*(1-i));pc.lineTo(x,y0+(i-1)*sp+Math.sin(u*Math.PI*9)*Math.sin(now*(17+i)+i)*am*Math.sin(u*Math.PI))}pc.lineWidth=2.6;pc.strokeStyle='#fff';pc.stroke()});
   lever.style.height=H*(wide?.36:.24)+'px';lever.style.left=x1+'px';lever.style.top=y0+'px';lever.style.transform=`translate(-50%,-10%) rotate(${L(-34,0,tune).toFixed(2)}deg)`;ly[3].classList.toggle('tuned',tune>.97)}}
  {const q=at(4);if(q>-.4&&q<LEN+.2){const c=seg(q,-.32,.04),sx=u=>W*L(.06,.94,u),sy=u=>H*(.90-Math.sin(u*Math.PI)*.0),u=seg(q,.02,1.02),h=L(6.5,21,u);clip(ly[4],c>=1?'none':`circle(${(Math.hypot(W,H)*1.1*Math.pow(c,1.7)).toFixed(1)}px at ${sx(0)}px ${H*.86}px)`);
   const go=(a,hs)=>{let i=0;while(i<hs.length-2&&h>=hs[i+1])i++;mixin(a,i,cl((h-hs[i])/(hs[i+1]-hs[i])))};if(wide){go(room,HR);roomT.forEach(e=>vis(e,false))}else{go(roomT,HT);room.forEach(e=>vis(e,false))}
   T(sun,sx(u),H*.86-Math.sin(u*Math.PI)*H*(wide?.40:.30),1,0,1);const m=Math.round(h*12)*5,hh=Math.floor(m/60),t=`${(hh+11)%12+1}:${String(m%60).padStart(2,'0')} ${hh<12?'am':'pm'}`;if(hour._x!==t){hour._x=t;hour.textContent=t}ly[4].classList.toggle('eve',h>18.6)}}
  {const q=at(5);if(q>-.4){const c=io(seg(q,-.32,.06));clip(ly[5],c>=1?'none':`inset(${((1-c)*100).toFixed(2)}% 0 0 0)`);kc.clearRect(0,0,W,H);KT.forEach((k,i)=>{const main=i==5,t=out5(seg(q,main?-.24:.24+i*.07,main?.42:.80+i*.07)),e=kt[i],X=W*(wide?k[1]:main?.60:k[1]*.9)+Math.sin(now*.8*k[5]+i*2)*W*.012,Yt=H*(wide?k[2]:main?.56:k[2]*.32+.29),Y=Yt+(1-t)*H*1.15+Math.sin(now*1.1+i)*H*.012,h=H*k[3]*(wide?1.15:.8),r=k[4]+Math.sin(now*.9+i*1.3)*3+(1-t)*(i%2?24:-24);e.style.height=h+'px';e.style.width='auto';e.style.zIndex=main?3:1;vis(e,t>0);e.style.transform=`translate3d(${(X-h*e.width/e.height/2).toFixed(1)}px,${(Y-h*.2).toFixed(1)}px,0) rotate(${r.toFixed(2)}deg)`;
    if(t>0){kc.beginPath();kc.moveTo(X,Y);kc.quadraticCurveTo(L(X,W*.5,.45),L(Y,H*1.2,.72),W*(main?.44:.40+i*.05),H*1.06);kc.strokeStyle=main?'#ffffffe0':'#ffffff90';kc.lineWidth=main?2:1.2;kc.stroke()}})}}
 }})}
export const SITE_LEN=LEN;
