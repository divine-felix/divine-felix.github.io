import{$,el,pic,T,clip,vis,words,stage,cl,seg,L,io,out,out5,inn,back,bell}from'./kit.js?v=14';
export function eminStory(root){stage(root,S=>{const st=S.st,say={};for(const e of root.querySelectorAll('.say'))say[e.dataset.k]=words(e);
 const dark=$('.dark',root),hi=words($('.hi1',root)),bub=$('.bub',root),q=bub.textContent,ph=el('<div class="phn"><div class="scr"></div></div>',st),sc=ph.firstChild,im=['m-start','m-draft','m-chart','m-dark'].map(n=>pic(n,'',sc)),ring=el('<div class="ring"></div>',sc),bub2=$('.bub2',root),q2=bub2.textContent,rows=[...root.querySelectorAll('.row')];
 const ch=(b,t)=>{b.innerHTML=[...t].map(c=>`<i>${c}</i>`).join('');return[...b.children]},c1=ch(bub,q),c2=ch(bub2,q2);const type=(cs,b,k)=>{const n=Math.round(k*cs.length);if(b._n===n)return;b._n=n;cs.forEach((c,i)=>{c.style.opacity=i<n?1:0;c.classList.toggle('cur',i==n-1&&n<cs.length)})};
 st.append(bub,bub2,...rows);for(const e of root.querySelectorAll('.say'))st.append(e);
 return(p,dt,now,max)=>{const{W,H,wide}=S;
  hi(seg(p,-.62,-.1),seg(p,.22,.42));
  const phh=Math.min(H*(wide?.84:.66),880),phw=phh*.4773;if(ph._h!==phh){ph._h=phh;ph.style.height=phh+'px';ph.style.width=phw+'px'}
  // one sentence, as big as the room, typed out as you scroll
  const a=out5(seg(p,.20,.50)),k=seg(p,.34,.94),f=io(seg(p,1.06,1.46)),px=wide?W*.72:W/2,py=wide?H*.53:H*.63;type(c1,bub,k);
  const bw=bub.offsetWidth,bs=phw*.942*.64/bw,tx=px+phw*.942*.145,ty=py-phh*.5+phh*.0135+phh*.973*.152;T(bub,L(W/2,tx,f),L(H*.52+(1-a)*H*.5,ty,f),L(1,bs,f),0,a*(1-seg(p,1.44,1.5)));
  const up=out5(seg(p,1.0,1.42));T(ph,px,py+(1-up)*H*1.05,1,0,up>0?1:0);
  const s2=seg(p,1.44,1.5);im[0].style.opacity=1;im[1].style.opacity=s2;const t3=io(seg(p,2.10,2.30));im[2].style.opacity=seg(p,2.10,2.2);
  say.a(seg(p,1.34,1.66),seg(p,1.98,2.1));const fs=wide?1:.8;rows.forEach((r,i)=>{const t=out5(seg(p,1.52+i*.09,1.86+i*.09)),o=io(seg(p,1.94+i*.03,2.08+i*.03));if(wide)T(r,W*.075+r.offsetWidth/2-(1-t)*W*.03+0,H*(.60+i*.115),1,0,t*(1-o));else T(r,W/2,H*(.20+i*.065),1,0,0)});
  {const t=seg(p,1.84,1.92),z=seg(p,1.92,2.04);ring.style.left='21%';ring.style.top='47.6%';ring.style.opacity=t*(1-z);ring.style.transform=`translate(-50%,-50%) scale(${1.7-.9*io(t)+1.1*out(z)})`}
  // the next question, and somebody turns the lights off
  const b=out(seg(p,2.06,2.2));type(c2,bub2,seg(p,2.08,2.24));T(bub2,wide?W*.075+bub2.offsetWidth/2:W/2,H*(wide?.34:.155),1,0,b*(wide?1:1-seg(p,2.34,2.46)));
  const d=seg(p,2.34,2.64),R=Math.hypot(W,H)*1.05*Math.pow(d,1.6);vis(dark,d>0);clip(dark,d>=1?'none':`circle(${R.toFixed(1)}px at ${px.toFixed(0)}px ${(py+phh*.1).toFixed(0)}px)`);im[3].style.opacity=seg(d,.02,.3);if(root._n!==d>.34){root._n=d>.34;root.classList.toggle('night',root._n)};say.b(seg(p,2.58,2.86),0);
 }})}
