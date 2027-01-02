import{$,el,pic,T,clip,vis,words,stage,cl,seg,L,io,out,out5,inn,back,bell}from'./kit.js?v=14';
export const torn=(s,rough=9)=>{let h=2166136261;for(const c of s)h=Math.imul(h^c.charCodeAt(0),16777619);const r=()=>{h=Math.imul(h^(h>>>15),2246822507);h^=h>>>13;return((h>>>0)%1000)/1000},t=7;return`polygon(${[...Array.from({length:t+1},(_,i)=>`calc(100% - ${(r()*rough).toFixed(1)}px) ${(i/t*100).toFixed(0)}%`),...Array.from({length:t+1},(_,i)=>`${(r()*rough).toFixed(1)}px ${(100-i/t*100).toFixed(0)}%`)].join()})`};
export const strip=(t,p,c='')=>{const e=el(`<div class="tp ${c}"><b style="clip-path:${torn(t)}"></b><span>${t}</span></div>`,p);return e};
export const HAND='<svg viewBox="0 0 28 32"><path d="M9.2 17.600V5.200a2.300 2.300 0 0 1 4.600 0v8.200l.3-.1a2.200 2.200 0 0 1 3.900 1 2.200 2.200 0 0 1 3.700 1.100 2.100 2.100 0 0 1 3.700 1.400v5.400c0 5-3 8.300-7.900 8.300-4 0-6.300-1.600-8-4.700L5.200 19.600c-1.200-2.100 1.500-3.700 2.900-2z" fill="#fff" stroke="#13233e" stroke-width="1.700" stroke-linejoin="round"/><path d="M14 14v5M18 15v4M21.700 16.500v3" stroke="#13233e" stroke-width="1.400" stroke-linecap="round"/></svg>';
// what the real walk found, and where on the page it found it
const F=[['does nothing',.315,.475,-3],['dies on refresh',.17,.10,2.5],['never loads',.235,.90,-2],['secret key',.60,.13,-2.5],['too wide',.70,.72,3],['5.5 seconds',.475,.74,-1.5]];
export function tapeStory(root){stage(root,S=>{const st=S.st,say={};for(const e of root.querySelectorAll('.say'))say[e.dataset.k]=words(e);
 const big=$('.bigtape',root),roll=$('.roll',root),win=el('<div class="win"></div>',st);pic('t-app','',win);const tp=F.map(f=>strip(f[0],st)),hand=el(`<div class="hand">${HAND}</div>`,st),rep=el('<div class="win rep"></div>',st);pic('t-report','',rep);const cnt=$('.cnt',root);for(const e of root.querySelectorAll('.say,.cntw'))st.append(e);st.insertBefore(big,win);st.insertBefore(roll,win);
 return(p,dt,now,max)=>{const{W,H,wide}=S;
  // a strip of blue tape pulled right across the wall
  const u=io(seg(p,-.72,.16)),off=io(seg(p,.62,.98)),th=Math.min(H*.30,W*.24);big.style.height=th+'px';big.style.fontSize=th*.72+'px';clip(big,`inset(-20% ${(100-u*100).toFixed(2)}% -20% 0)`);T(big,W/2-off*W*1.2,H*.40-off*H*.05,1,-2.4,u>0&&off<1?1:0);roll.style.width=roll.style.height=th*1.18+'px';T(roll,W/2+(u-.5)*W*1.06-off*W*1.2,H*.40-(u-.5)*W*.0445-off*H*.05,1,u*900,u>0&&u<1?1:0);
  say.a(seg(p,-.05,.42),seg(p,.6,.82));
  // the app it walks through
  const a=out5(seg(p,.66,1.16)),g=io(seg(p,2.06,2.42)),ww=wide?Math.min(W*.62,H*1.18):W*1.12,wh=ww*740/1366,wx=wide?W-ww/2-W*.05:W*.5,wy=wide?H*.52:H*.56;if(win._w!==ww){win._w=ww;win.style.width=ww+'px'}T(win,wx,wy+(1-a)*H,L(1,.9,g),L(4*(1-a),0,g),a>0?1-g:0);
  say.b(seg(p,.84,1.2),seg(p,1.98,2.14));
  const at=(x,y)=>[wx+(x-.5)*ww,wy+(y-.5)*wh],fs=Math.max(19,ww*.0285);let n=0;
  // the hand goes from one thing to the next, and a strip lands on what's broken
  const H0=1.08,HS=.155,hp=(p-H0)/HS,i0=Math.floor(hp),pt=i=>i<0?at(.5,1.15):i>=F.length?at(1.2,1.1):at(F[i][1]+.04,F[i][2]+.05);const hf=io(seg(hp-i0,0,.62)),[ax,ay]=pt(i0-1),[bx,by]=pt(i0);hand.style.width=ww*.05+'px';T(hand,L(ax,bx,hf),L(ay,by,hf)-Math.sin(Math.PI*hf)*H*.04,1-.16*bell(seg(hp-i0,.62,.86)),0,p>H0-.05&&i0<=F.length?a:0);
  F.forEach((f,i)=>{const e=tp[i],t=seg(p,H0+i*HS+HS*.72,H0+i*HS+HS*1.2),[x,y]=at(f[1],f[2]);e.style.fontSize=fs+'px';if(t>0)n++;const q=seg(p,2.04+i*.035,2.40+i*.035),k=io(q);const X=L(x+ww*.05,wide?W*.17:W*.5,k),Y=L(y,H*(wide?.17:.27)+i*fs*(wide?1.94:0),k);const c=out(t);clip(e,t<1?`inset(-30% ${((1-c)*100).toFixed(1)}% -60% -10%)`:'none');T(e,X,Y-Math.sin(Math.PI*k)*H*.08,L(1+.35*(1-out(t)),wide?1:.9,k),L(f[3],[-1.5,1,-.6,1.4,-1,.7][i],k)+Math.sin(Math.PI*k)*12,t>0?(wide?1-seg(p,9,10):1-seg(k,.5,1)):0)});
  cnt.textContent=Math.round(L(0,21,seg(p,H0+.1,H0+HS*F.length)));const cw=cnt.parentNode;T(cw,wide?W*.055+cw.offsetWidth/2:W/2,wide?H*.80:H*.90,1,0,out(seg(p,1.06,1.2))*(1-seg(p,2.0,2.12)));
  // the report
  const r=out5(seg(p,2.12,2.62)),rw=wide?Math.min(W*.58,H*1.1):W*1.04;rep.style.width=rw+'px';T(rep,wide?W-rw/2-W*.05:W/2,(wide?H*.53:H*.68)+(1-r)*H,1,L(-4,0,r),r>0?1:0);say.c(seg(p,2.3,2.66),0);
 }})}
