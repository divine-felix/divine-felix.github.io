import{Stage,Movement,Keys,name}from'../stage.js?v=14';import{cl,seg,L,io,out,out5,inn,back,bell,glide}from'../lib.js?v=14';import{film,ready}from'../film.js?v=14';
const $=(s,e=document)=>e.querySelector(s),css=(v,a=1)=>`rgba(${v>>16&255},${v>>8&255},${v&255},${a})`,mix=(a,b,t)=>[16,8,0].reduce((o,s)=>o|Math.round(L(a>>s&255,b>>s&255,t))<<s,0);
const FM=[41,48,56,60,63,67],F9=[41,48,57,60,63,67],BB=[46,53,56,60,62,67];
const ROOMS=['prism','stardust','loom','original','halo','echo','fibre','corona'],FACE={round:'300 1em Mus,Avn',wide:'300 .8em Mus,Mona',opera:'400 1em Mus,Did',narrow:'600 1.1em Mus,Arc',rounded:'500 .92em Mus,Nun',drawn:'400 .95em Mus,Jos',plain:'300 .96em Mus,Host'};
export function chordStory(root,D,X={}){const st=$('.st',root),cv=$('.gl',root),fx=$('.fx',root),c=fx.getContext('2d'),tx=$('.tx',root),S=(()=>{cv.style.visibility='hidden';const still=()=>{cv.style.display='none';const i=document.createElement('img');i.src=innerWidth<innerHeight?'../a/ch-still-tall.webp':'../a/ch-still.webp';i.alt='';i.style.cssText='position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:50% 100%';cv.before(i);cv._s=i};cv.addEventListener('webglcontextlost',e=>{e.preventDefault();if(cv.style.display!='none')still()});try{return new Stage(cv,D)}catch(e){still();return{size(){},draw(){},warm(){}}}})(),m=new Movement(),q=D.looks.prism,left=mix(q.hands[1],q.hands[0],.35),right=mix(q.hands[3],q.hands[2],.35);
 let W,H,K,tall,oct,A,k=1,heard='',sA=[-9,-9],force=[.7,.7],slow=0,owed=1,primed=0,band0=-1,room=-1,roomT=0,split=54;
 const cal=[.5,.42],E={};for(const e of tx.children)E[e.dataset.k]=e;
 // Words come in one after the other, the way she says them
 const W_={};for(const n in E)if(E[n].classList.contains('big')||E[n].classList.contains('say')){E[n].innerHTML=E[n].textContent.split(' ').map(w=>`<i>${w} </i>`).join('');W_[n]=[...E[n].children]}
 const put=(n,o,x,y,s=1,bl=0)=>{const e=E[n];if(o<=.002){if(e._v){e.style.visibility='hidden';e._v=0}return}if(!e._v){e.style.visibility='visible';e._v=1}e.style.opacity=o;e.style.transform=`translate(-50%,-50%) translate(${x.toFixed(2)}px,${y.toFixed(2)}px) scale(${s.toFixed(4)})`;e.style.filter=bl>.05?`blur(${bl.toFixed(2)}px)`:''};
 const line=(n,p,a,b,c_,d,y)=>{const o=1-inn(seg(p,c_,d));if(p<=a||o<=.002)return put(n,0);put(n,o,0,y-26*inn(seg(p,c_,d)),1,10*inn(seg(p,c_,d)));const w=W_[n],N=w.length;w.forEach((e,i)=>{const t=out(seg(p,a+(b-a)*i/(N+1.5),a+(b-a)*(i+2.5)/(N+1.5)));if(e._t===t)return;e._t=t;e.style.opacity=t;e.style.transform=t<1?`translateY(${(1-t)*.38}em)`:'';e.style.filter=t<1?`blur(${(1-t)*9}px)`:''})};
 const size=()=>{W=st.clientWidth;H=st.clientHeight;oct=W>=1000?4:3;const off=0;tall=Math.min(W/(oct*7+1)*5.1,H*.34);K=new Keys(oct,off,W);A=H-tall-10;k=window.DSF||Math.min(1.5,devicePixelRatio||1,Math.sqrt(2.1e6/(W*H)));if(slow)k=Math.max(.7,k*.72**slow);S.size(W,H,k);const f=Math.min(1.6,devicePixelRatio||1);fx.width=W*f;fx.height=H*f;c.setTransform(f,0,0,f,0,0);root.style.setProperty('--a',A+'px')};
 size();addEventListener('resize',size);X.geo=()=>({K,top:A+16,tall:tall-8});
 // soft light, drawn once
 const glow=col=>{const o=document.createElement('canvas');o.width=o.height=128;const x=o.getContext('2d'),g=x.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,css(col,1));g.addColorStop(.18,css(col,.5));g.addColorStop(.5,css(col,.12));g.addColorStop(1,css(col,0));x.fillStyle=g;x.fillRect(0,0,128,128);return o};
 const GL={l:glow(left),r:glow(right),w:glow(0xffffff),g:glow(0xffcf8a)},dot=(g,x,y,r,a=1)=>{c.globalAlpha=a;c.drawImage(g,x-r,y-r,2*r,2*r);c.globalAlpha=1};
 const HN=D.humNotes,HL=D.hum.map(([t,n])=>[t,n!=null&&n<52.2?null:n]),hx=t=>L(W*.12,W*.88,t/6000),hy=n=>L(A*.80,A*.36,(n-51)/11);
 const pill=(x,y,w,h,r)=>{c.beginPath();c.roundRect(x,y,w,h,r)};
 // a beam of light standing on a key
 const beam=(n,top,a,col)=>{const x=K.x(n),g=c.createLinearGradient(0,top,0,A);g.addColorStop(0,css(col,0));g.addColorStop(.12,css(col,.75*a));g.addColorStop(1,css(col,.12*a));c.fillStyle=g;c.fillRect(x-1,top,2,A-top)};
 const chip=(x,y,t,col,a=1,s=1,fill=1)=>{const r=Math.min(27,K.unit*.56)*s;c.globalAlpha=a;dot(col==left?GL.l:GL.r,x,y,r*2.3,a*.5);c.globalAlpha=a;c.fillStyle=css(mix(col,0x07070c,.55-.3*fill),.96);c.beginPath();c.arc(x,y,r,0,7);c.fill();c.lineWidth=1.5;c.strokeStyle=css(col,.95);c.stroke();c.fillStyle='#fff';c.font=`500 ${r*.95}px Mus,Avn,Host`;c.textAlign='center';c.textBaseline='middle';c.fillText(t,x,y+1);c.globalAlpha=1};
 const frame=(p,dt,now,max)=>{
  if(p<-1||p>max+1.05)return;c.clearRect(0,0,W,H);c.fillStyle='rgba(255,255,255,.004)';c.fillRect(0,0,2,2);const on=new Set,show=[];if(!X.t0)X.t0=now;const po=Math.max(p,-.85+1.4*(window.STILL?1:cl((now-X.t0)/2.6)));X.p=p;if(p<12)for(const n of X.held||[])on.add(n);X.talk=(X.talk||0)+((X.name&&p<.9?1:0)-(X.talk||0))*(1-Math.exp(-dt*(X.name?16:4)));let voice=0,head=0,look='prism',calm=[.5,.42],words=1,quiet=1;
  // ── 0  it opens in the dark
  const rise=1,sink=io(seg(p,10.15,10.8)),y0=A*.46;m.grown=1;
  const t0=seg(po,-.72,.02),o0=io(seg(p,.78,1.12));put('nm',out(t0)*(1-o0)*(1-X.talk),0,y0-A*.06-o0*A*.12,L(1.14,1,out(t0))-.16*o0,16*(1-out(t0))+12*o0);
  const t1=seg(po,-.1,.42),hx_=1-seg(p,.5,.74);put('sub',out(t1)*(1-seg(p,.74,.98))*(1-X.talk),0,y0+A*.155+18*(1-out(t1)),1);if(X.name&&X.shown!=X.name){X.shown=X.name;E.pl.textContent=X.name}put('pl',X.talk*(1-o0),0,y0-A*.02,.96+.04*X.talk);put('hint',out(seg(po,.2,.54))*hx_*(1-X.talk),0,A-34);
  
  // ── 1  the call
  const c1=seg(p,1.02,1.3),c2=io(seg(p,1.44,1.62)),c3=seg(p,2.02,2.2);line('l1',p,1.0,1.38,2.0,2.18,A*.24);
  {const e=E.call,press=bell(seg(p,1.34,1.5));put('call',back(c1)*(1-inn(c3)),0,A*.47-40*inn(c3),(.86+.14*back(c1))*(1-.08*press));if(e._v){const live=c2>.5;if(e._l!==live){e._l=live;e.classList.toggle('on',live);$('span',e).textContent=live?'Aria':'Call Aria';$('.ic',e).style.display=live?'none':'';$('.lv',e).style.display=live?'':'none'}
   e.style.background=live?`linear-gradient(${css(left,.95)},${css(q.hands[0],.95)})`:'#fff';e.style.color=live?'#fff':'#07070c';if(live)[...$('.lv',e).children].forEach((b,i)=>b.style.transform=`scaleY(${(.2+.8*Math.abs(Math.sin(now*(5+i*1.3)+i*2)*Math.sin(now*2.1+i))).toFixed(3)})`)}
   if(c2>0&&c2<1||c2==1&&p<2.1){voice=.55*(1-c3)*(.55+.45*Math.sin(now*3.1)*Math.sin(now*7.3));const r=seg(p,1.44,1.95);for(let i=0;i<3;i++){const z=cl(r*1.5-i*.22);if(z>0&&z<1){c.strokeStyle=css(left,.55*(1-z)**1.6);c.lineWidth=2;const w=E.call.offsetWidth+z*W*.5,h=E.call.offsetHeight+z*A*.62;pill((W-w)/2,A*.47-h/2,w,h,h/2);c.stroke()}}}}
  line('s1',p,1.5,1.92,2.0,2.18,A*.68);
  // ── 2  a hummed line becomes notes
  line('l2',p,2.2,2.6,3.14,3.3,A*.17);line('l3',p,3.3,3.58,4.14,4.3,A*.17);
  {const a=io(seg(p,2.34,3.06))*6000,fade=1-seg(p,3.3,3.62);if(a>0&&fade>0){voice=Math.max(voice,(p<3.1?.5:0));const g=c.createLinearGradient(W*.1,0,W*.9,0);g.addColorStop(0,css(left));g.addColorStop(1,css(right));
    for(const[w,o]of[[16,.10],[7,.22],[2.6,1]]){c.beginPath();let up=1;for(const[t,n]of HL){if(t>a)break;if(n==null){up=1;continue}const x=hx(t),y=hy(n);up?c.moveTo(x,y):c.lineTo(x,y);up=0}c.lineWidth=w;c.globalAlpha=o*fade;c.lineJoin=c.lineCap='round';c.strokeStyle=g;c.stroke()}c.globalAlpha=1;
    if(a<5999){const z=HL.findLast(([t,n])=>t<=a&&n!=null);if(z){dot(GL.w,hx(a),hy(z[1]),34,.9);c.fillStyle='#fff';c.beginPath();c.arc(hx(a),hy(z[1]),4.5,0,7);c.fill()}}}
   HN.forEach(([t0,t1,n],i)=>{const b=out(seg(p,3.08+i*.03,3.3+i*.03));if(b<=0||p>4.5)return;const f=seg(p,3.42+i*.062,3.70+i*.062),x0=(hx(t0)+hx(t1))/2,w0=hx(t1)-hx(t0)-7,y=hy(n),g=io(seg(f,0,.5)),x1=K.x(n),h=L(30,22,g),w=L(w0,22,g),X=L(x0,x1,io(seg(f,.05,.72))),Y=y+(A-4-y)*inn(seg(f,.3,1))-34*bell(seg(f,0,.5)),col=n<55?left:right;
     if(f<1){dot(n<55?GL.l:GL.r,X,Y,30+w*.35,b*.45);c.globalAlpha=b;c.fillStyle=css(mix(col,0xffffff,.12),L(.34,1,g));pill(X-w/2,Y-h/2,w,h,h/2);c.fill();c.strokeStyle=css(col,.95);c.lineWidth=1.6;c.stroke();if(w>34){c.fillStyle='#fff';c.globalAlpha=b*(1-seg(f,.1,.35));c.font='500 15px Mus,Avn,Host';c.textAlign='center';c.textBaseline='middle';c.fillText(name(n),X,Y+1)}c.globalAlpha=1}
     else{const z=seg(p,3.70+i*.062,3.86+i*.062);if(z<1){dot(n<55?GL.l:GL.r,x1,A,70*(.4+z),.9*(1-z));c.strokeStyle=css(col,.7*(1-z));c.lineWidth=1.5;c.beginPath();c.ellipse(x1,A-2,18+60*z,5+14*z,0,Math.PI,0);c.stroke()}if(p<4.34&&(p<3.70+(i+1)*.062+.05||i>3))on.add(n)}})}
  // ── 3  the chord under it, one hand at a time
  const yC=A*.80,inC=p>4.28&&p<7.15;line('l4',p,4.34,4.7,5.66,5.8,A*.17);
  const goC=seg(p,7.0,7.14);if(inC){const slip=io(seg(p,6.44,6.7)),wrong=seg(p,5.86,5.94);FM.forEach((n0,i)=>{const s=4.62+i*.11+(i>1?.12:0),f=inn(seg(p,s-.26,s)),h=i<2,col=h?left:right;const n=n0==56&&wrong>=1&&slip<.5?57:n0;if(f<=0)return;const x=n0==56&&p>5.9?L(K.x(57),K.x(56),slip):K.x(n0);
     if(f<1){const y=L(-120,A,f),g=c.createLinearGradient(0,y-150,0,y);g.addColorStop(0,css(col,0));g.addColorStop(1,css(mix(col,0xffffff,.25),1));c.fillStyle=g;pill(x-10,y-150,20,150,10);c.fill();dot(h?GL.l:GL.r,x,y,46,.7)}
     else if(!(p>5.72&&p<5.94))on.add(n);
     const a=seg(p,s,s+.12)*(1-goC);if(a>0){const bad=n0==56&&p>5.94&&slip<1,yy=yC-26*(1-out(seg(p,s,s+.16)))+(bad?Math.sin(now*26)*2.4*(1-slip)*seg(p,5.96,6.1)*(1-seg(p,6.3,6.42)):0);beam(n,yy+20,a*.8,bad?0xff5b4d:col);chip(x,yy,n0==56&&p>5.9&&slip<.5?'A':name(n0),bad&&slip<.9?mix(0xff4a3d,col,slip):col,a,bad?1.16:1)}})
   const a1=out(seg(p,4.7,4.86))*(1-seg(p,5.66,5.8)),a2=out(seg(p,5.06,5.22))*(1-seg(p,5.66,5.8));put('lh',a1,(K.x(41)+K.x(48))/2-W/2,yC-62);put('rh',a2,(K.x(56)+K.x(67))/2-W/2,yC-62)}else{put('lh',0);put('rh',0)}
  {const a=out(seg(p,5.34,5.54))*(1-inn(seg(p,7.0,7.14))),nine=seg(p,5.9,5.98)*(1-seg(p,6.5,6.58));put('cn',a,0,A*.45,L(.9,1,out(seg(p,5.34,5.6))),12*(1-a));if(a>0){E.cn.children[0].style.width=(1-nine)*(E.cn._w||0)+'px';E.cn.children[0].style.opacity=1-nine;E.cn.style.color=nine>.5?'#ffb3ab':'#fff'}}
  // ── 4  one wrong key
  line('l5',p,5.84,6.18,6.36,6.5,A*.17);line('l6',p,6.5,6.76,7.0,7.14,A*.17);
  // ── 5  the band, going round
  {const a=seg(p,7.12,7.4)*(1-io(seg(p,8.24,8.46)));if(p>7.1&&p<8.5){if(band0<0)band0=now;const B=.75,tt=(now-band0)/B,beat=((tt%8)+8)%8,bar=beat<4?0:1,wideS=W>900,cx=wideS?W*.685:W*.5,cy=wideS?A*.5:A*.6,R=Math.min(A*.44,W*.3)*(.82+.18*out(a)),O=b=>-Math.PI/2+(b-beat)/8*2*Math.PI;calm=[wideS?.685:.5,.5];
    line('l7',p,7.16,7.5,8.2,8.38,wideS?A*.36:A*.14);const bx=-W/2+W*.085;if(E.l7._v&&wideS)E.l7.style.transform=E.l7.style.transform.replace(/translate\([^)]*px,/,x=>`translate(${(bx+E.l7.offsetWidth/2).toFixed(1)}px,`);
    const ring=(r,b0,d,w,col,v,al,gl)=>{const s=O(b0),e=O(b0+d)-.02,rel=((beat-b0)%8+8)%8,hit=Math.exp(-rel*3.2)*(rel<d+1.5?1:0),act=rel<d;c.globalAlpha=al;c.lineCap='round';c.lineWidth=w*(1+.5*hit);c.strokeStyle=css(act?mix(col,0xffffff,.35*hit+.1):mix(col,0x07070c,.42),1);c.beginPath();c.arc(cx,cy,r,s,Math.max(s+.001,e));c.stroke();if(hit>.03&&act){dot(gl,cx,cy-r,26+30*hit*v,al*hit)}c.globalAlpha=1};
    const la=i=>a*out(seg(p,7.3+i*.16,7.52+i*.16));for(const[i,r]of[[0,1],[0,.9],[0,.81],[1,.64],[2,.47],[2,.38]]){c.globalAlpha=la(i)*.13;c.strokeStyle='#fff';c.lineWidth=1;c.beginPath();c.arc(cx,cy,R*r,0,7);c.stroke()}c.globalAlpha=1;
    for(let b=0;b<8;b+=4){for(const o of[0,1.75,2.5])ring(R,b+o,.1,11,0xffcf8a,1,la(0),GL.g);for(const o of[1,3])ring(R*.9,b+o,.1,9,0xffe6c2,.9,la(0),GL.g);for(let o=0;o<4;o+=.5)ring(R*.81,b+o,.03,5,0xc9b394,.5,la(0),GL.g);
     for(const[o,d]of[[0,1.3],[1.75,.3],[2.5,.9],[3.5,.4]])ring(R*.64,b+o,d,13,left,1,la(1),GL.l);for(const[o,d]of[[0,.9],[1.5,.35],[2.5,.92],[3.75,.2]]){ring(R*.47,b+o,d,9,right,1,la(2),GL.r);ring(R*.38,b+o,d,6,mix(right,left,.45),.6,la(2),GL.r)}}
    c.globalAlpha=a*.9;c.strokeStyle='#fff';c.lineWidth=2;c.beginPath();c.moveTo(cx,cy-R*1.09);c.lineTo(cx,cy-R*.29);c.stroke();c.globalAlpha=1;
    c.fillStyle=`rgba(255,255,255,${a})`;c.textAlign='center';c.textBaseline='middle';c.font=`300 ${R*.135}px Mus,Mona`;c.fillText(bar?'B♭13':'Fm9',cx,cy);
    ['Drums','Bass','You'].forEach((t,i)=>{const e='b'+i,l=la(i);put(e,l,wideS?bx+E[e].offsetWidth/2:(i-1)*90,wideS?A*.60+i*A*.088:A*.24,1)});
    const ch=bar?BB:FM;for(const[o,d]of[[0,.9],[1.5,.35],[2.5,.92],[3.75,.2]])if(beat%4>=o&&beat%4<o+d&&la(2)>.4)for(const n of ch.slice(2))on.add(n);for(const[o,d]of[[0,1.4],[2.5,1.3]])if(beat%4>=o&&beat%4<o+d)for(const n of ch.slice(0,2))on.add(n);voice=Math.max(voice,.16*a*Math.exp(-(beat%1)*4))}else{band0=-1;put('l7',0);for(const i of[0,1,2])put('b'+i,0)}}
  // ── 6  eight rooms
  const r0=8.5,rs=.235,rp=(p-r0)/rs;let wipe=null;if(p>8.4&&p<r0+rs*8+.5){const i=Math.min(7,Math.max(0,Math.floor(rp))),f=i<7&&rp>0?io(seg(rp-i,.52,1)):0;look=ROOMS[i];if(f>0)wipe=[ROOMS[i+1],f*(W+2)];
    const now_=rp-i>.76&&i<7?i+1:i;if(now_!=room){room=now_;roomT=now;m.sweep=-1}const cr=[FM,BB,[41,45,48,52,55,60],[43,46,50,53,57,62],[36,43,52,55,59,62],[39,46,55,58,62,65],[41,48,56,60,63,67],FM][room],z=now-roomT;cr.forEach((n,j)=>{if(z>.05+j*.055&&z<2.6)on.add(n)});calm=[.5,.44];}
  else if(p>=8.4)look='corona';else room=-1;
  line('l8',p,8.46,8.72,10.3,10.44,A*.15);
  ['r0','r1'].forEach((n,j)=>{const i=Math.max(0,Math.floor(rp))+j,e=E[n];const a0=seg(p,8.5,8.66)*(1-seg(p,10.3,10.42));if(a0<=0||i>7||p<8.5)return put(n,0);const f=io(seg(rp-Math.max(0,Math.floor(rp)),.52,1))*(Math.floor(rp)<7?1:0);if(e._i!==i){e._i=i;const l=D.looks[ROOMS[i]];e.textContent=l.name;e.style.font=FACE[l.face];e.parentNode.style.setProperty('--x',0);e.style.fontSize=`calc(${FACE[l.face].match(/([\d.]+)em/)[1]} * min(13vw,24vh))`}
    const dx=j?W*.05*(1-f):-W*.05*f;put(n,j?(f>0?a0:0):a0,dx,A*.47);if(e._v){const w=e.offsetWidth,x=f*(W+2)-(W/2+dx-w/2);e.style.clipPath=j?`inset(-20% ${w-x}px -20% -40%)`:(f>0?`inset(-20% -40% -20% ${x}px)`:'')}});
  {const i=room<0?0:room,a=seg(p,8.56,8.7)*(1-seg(p,10.3,10.42))*out(seg(now-roomT,.0,.45));if(E.rw._i!==i){E.rw._i=i;E.rw.textContent=D.looks[ROOMS[i]].words}put('rw',a,0,A*.66)}
  if(wipe&&wipe[1]<W){const g=c.createLinearGradient(wipe[1]-90,0,wipe[1]+40,0);g.addColorStop(0,'rgba(255,255,255,0)');g.addColorStop(.68,'rgba(255,255,255,.16)');g.addColorStop(.7,'rgba(255,255,255,.95)');g.addColorStop(.715,'rgba(255,255,255,.1)');g.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=g;c.fillRect(wipe[1]-90,0,130,H)}
  // ── 7  the path
  line('l9',p,10.72,11.05,12.0,12.16,H*.19);
  if(p>10.55&&p<12.4){const a=seg(p,10.6,10.8)*(1-seg(p,12.05,12.25)),base=H*.84,hh=H*.5,bw=W*.84,bx=W*.08,rim=u=>.30+.62*u*u*(3-2*u),gr=io(seg(p,10.66,11.5)),st8=[[2,2,2,2,2],[2,2,2,2,0],[1,0,0,0],[0,0,0,0,0],[0,0,0,0,0]],gs=[];st8.forEach((z,i)=>z.forEach((v,j)=>gs.push([(i+.08+.84*(j+.5)/z.length)/5,v])));const stand=gs[8][0];
   const Yc=u=>base-hh*rim(u);gs.forEach(([u,v],i)=>{const l=cl(gr*1.8-i/(gs.length-1)*.8);if(l<=0)return;const x=bx+bw*u,y=base-hh*rim(u)*l,g=c.createLinearGradient(0,y,0,base),col=v==2?0xffcf8a:v?left:0xffffff;g.addColorStop(0,css(col,(v?1:.3)*a));g.addColorStop(1,css(col,0));c.strokeStyle=g;c.lineCap='round';if(v){c.globalAlpha=.25;c.lineWidth=9;c.beginPath();c.moveTo(x,base);c.lineTo(x,y);c.stroke();c.globalAlpha=1}c.lineWidth=v?2.6:1.3;c.beginPath();c.moveTo(x,base);c.lineTo(x,y);c.stroke();if(v)dot(v==2?GL.g:GL.l,x,y,22*l,a*.8)});
   for(const[to,o,w]of[[1,.18,2],[stand,1,4]]){const g=c.createLinearGradient(bx,0,bx+bw*stand,0);g.addColorStop(0,css(q.hands[0]));g.addColorStop(1,css(0xffcf8a));c.globalAlpha=o*a;c.strokeStyle=to<1?g:'#fff';c.lineWidth=w;c.beginPath();for(let i=0;i<=90;i++){const u=i/90*to*gr;i?c.lineTo(bx+bw*u,Yc(u)):c.moveTo(bx,Yc(0))}c.stroke()}c.globalAlpha=1;
   const u=stand*gr,x=bx+bw*u,y=Yc(u);dot(GL.w,x,y,46,a*.7);c.fillStyle=`rgba(255,255,255,${a})`;c.beginPath();c.arc(x,y,7.5,0,7);c.fill();put('yo',a*seg(p,11.3,11.45),x-W/2,y-44-((1-out(seg(p,11.3,11.5)))*14));['First sounds','Soul foundations','Gospel colours','Playing with a band','Your own songs'].forEach((t,i)=>{const z=out(seg(p,11.0+i*.07,11.2+i*.07))*a;c.fillStyle=i==0?css(0xffcf8a,z):i==1?`rgba(255,255,255,${z})`:`rgba(200,206,224,${z*.72})`;c.font=`${i==1?600:400} ${Math.max(W>700?11:15,Math.min(20,W*.0128))}px Avn,Host`;c.textAlign='center';if(W>700||i==1)c.fillText(t,bx+bw*(i+.5)/5,base+H*.055)})}else put('yo',0);
  // ── 8  the film
  {const a=seg(p,12.12,12.5),e=E_fr,s=L(.62,1,out(a))*(1-.0*seg(p,max,max+1));if(a<=0){if(e._v){e.style.visibility='hidden';e._v=0}}else{e.style.visibility='visible';e._v=1;e.style.opacity=out(seg(a,0,.5));e.style.transform=`translate(-50%,-50%) translateY(${((1-out(a))*H*.34).toFixed(1)}px) scale(${s.toFixed(4)}) rotateX(${((1-out(a))*16).toFixed(2)}deg)`}
   cp.style.opacity=seg(p,12.44,12.6);skip.style.opacity=seg(p,.5,.8)*(1-seg(p,11.9,12.1));skip.style.pointerEvents=p>.5&&p<12?'':'none'}
  sh.style.opacity=(seg(p,.9,1.2)*(1-.55*seg(p,8.42,8.6))).toFixed(3);
  // ── what the keys and the light do with all that
  const id=[...on].sort().join();if(id!=heard){const old=new Set(heard.split(',').map(Number));for(const n of on)if(!old.has(n)){const h=n<split?0:1;sA[h]=now}heard=id}
  m.step(dt,now,{on,show,split,strike:sA,force,voice});if(look=='echo'||wipe&&wipe[0]=='echo')m.remember(dt,split,K);
  cal[0]+=(calm[0]-cal[0])*(1-Math.exp(-dt*3.2));cal[1]+=(calm[1]-cal[1])*(1-Math.exp(-dt*3.2));const gone=p>12.55,foot=10-(tall+30)*(1-rise)-(tall+40)*sink;if(gone){cv.style.opacity=0;if(cv._s)cv._s.style.opacity=0}if(!gone){const o={m,time:now,split,oct,off:0,tall,out:0,foot,calm:cal,words:1.0,labels:true};owed+=dt;if(!window.FILM&&owed<.0135)return;owed=0; // a 120 picture screen gets the light at 60
  // the light goes out behind the path
   const dim=seg(p,10.7,11.1);if(cv._s)cv._s.style.opacity=1-seg(p,10.15,10.7);cv.style.opacity=1-.75*dim;if(!window.FILM&&!wipe&&S.prime&&now-primed>.25){const n=['prism','stardust','loom','original','halo','echo','fibre','corona'].find(l=>!S.done?.[l]);if(n){primed=now;S.prime({...o,look:n})}}if(wipe){S.draw({...o,look:wipe[0],x0:0,x1:wipe[1]});S.draw({...o,look,x0:wipe[1],x1:W})}else S.draw({...o,look});
   // the still piano stays until the live one is really on the glass
   if(!cv._on&&S.g){const g=S.g;if(!cv._f){if(!S.done||S.done.prism||S.pr){cv._f=g.fenceSync(g.SYNC_GPU_COMMANDS_COMPLETE,0);g.flush()}}else if(g.getSyncParameter(cv._f,g.SYNC_STATUS)==g.SIGNALED){cv._on=1;cv.style.visibility=''}}

   if(!window.FILM){const z=Math.max(0,now-(frame.t||now));frame.t=now;if(z<.2){frame.n=(frame.n??.016)*.96+z*.04;if(frame.n>.0205&&slow<3){slow++;frame.n=.016;size()}}}}
 };
 const sh=$('.sh',root),cp=$('.cp',root),E_fr=$('.fr',root),skip=$('.skip',root)||document.createElement('a');document.fonts.ready.then(()=>{const m_=E.cn.children[0];m_.style.width='';E.cn._w=m_.getBoundingClientRect().width||80});
 S.warm(['glass5','piano0']);const idle=window.requestIdleCallback||(f=>setTimeout(f,300));idle(()=>S.warm(['lines0','lines1','lines2','lines3','lines4','field4','lines7','dust6']));
 $('button',E_fr).onclick=()=>{const v=document.createElement('video');v.poster=$('img',E_fr).currentSrc;E_fr.replaceChildren(v);film(v,'chord-hands',E_fr)};new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){ready();o.disconnect()}}).observe(E_fr);
 glide(root,frame);window.chordFrame=frame}
