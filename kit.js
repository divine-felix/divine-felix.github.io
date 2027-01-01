import{cl,seg,L,io,out,out5,inn,back,bell,glide}from'./lib.js';export{cl,seg,L,io,out,out5,inn,back,bell,glide};
export const $=(s,e=document)=>e.querySelector(s);let ART;export const setArt=a=>ART=a;
export const el=(h,p)=>{const t=document.createElement('template');t.innerHTML=h.trim();const e=t.content.firstChild;p?.append(e);return e};
// a picture that is never an empty box: a soft copy first, the real one behind it, asked for again if it fails
const load=(i,n,t=0)=>{i.onerror=()=>{if(t<6)setTimeout(()=>load(i,n,t+1),600*2**t)};i.onload=()=>{i.decode?.().catch(()=>{});if(ART[n][3])i.decode?.().catch(()=>{}).then(()=>{i.style.backgroundImage=''})};i.src=`a/${n}.webp${t?'?r='+t:''}`};
export const pic=(n,c='',p)=>{const[w,h,q]=ART[n],i=document.createElement('img');i.alt='';i.width=w;i.height=h;i.className='pc '+c;i.decoding='async';if(q)i.style.backgroundImage=`url(data:image/webp;base64,${q})`;i.dataset.n=n;p?.append(i);return i};
export const arm=(root,rm='220% 0px')=>new IntersectionObserver((e,o)=>{if(e.some(x=>x.isIntersecting)){o.disconnect();for(const i of root.querySelectorAll('img[data-n]'))load(i,i.dataset.n)}},{rootMargin:rm}).observe(root);
// put the middle of a thing at x, y
export const T=(e,x,y,s=1,r=0,o=1,z='')=>{const v=o>.004;if(e._v!==v){e._v=v;e.style.visibility=v?'inherit':'hidden'}if(!v)return;const t=`translate(-50%,-50%) translate3d(${x.toFixed(2)}px,${y.toFixed(2)}px,0) rotate(${r.toFixed(3)}deg) scale(${s.toFixed(5)}) ${z}`;if(e._t!==t){e._t=t;e.style.transform=t}o=Math.round(o*1000)/1000;if(e._o!==o){e._o=o;e.style.opacity=o}};
export const clip=(e,c)=>{if(e._c!==c){e._c=c;e.style.clipPath=c}};
export const vis=(e,v)=>{v=!!v;if(e._v!==v){e._v=v;e.style.visibility=v?'inherit':'hidden'}};
// words that come in one after the other
export const words=e=>{const o=[];const w=n=>{[...n.childNodes].forEach(c=>{if(c.nodeType==3){const f=document.createDocumentFragment();c.textContent.split(/(\s+)/).forEach(t=>{if(!t)return;if(/^\s/.test(t))f.append(' ');else{const i=document.createElement('i');i.textContent=t;f.append(i);o.push(i)}});c.replaceWith(f)}else if(c.nodeType==1&&c.tagName!='A'&&c.tagName!='BUTTON'&&c.tagName!='BR')w(c);else if(c.tagName!='BR')o.push(c)})};w(e);e.classList.add('ws');
 return(a,d=0,up=.5)=>{const v=a>0&&d<1;vis(e,v);if(!v)return;const N=o.length;if(e._a!==a){e._a=a;o.forEach((i,n)=>{const t=out(seg(a,n/(N+2.5),(n+3)/(N+2.5)));i.style.opacity=t;i.style.transform=t<1?`translateY(${((1-t)*up).toFixed(3)}em)`:''})}const q=1-inn(d);if(e._q!==q){e._q=q;e.style.opacity=q;e.style.translate=`0 ${(-28*inn(d)).toFixed(1)}px`}}};
export const stage=(root,fn)=>{const st=$('.st',root),S={st,W:0,H:0,wide:true};const size=()=>{S.W=st.clientWidth;S.H=st.clientHeight;S.wide=S.W>820&&S.W>S.H*.95;root.classList.toggle('nar',!S.wide);S.size?.()};size();addEventListener('resize',size);const f=fn(S);size();arm(root);glide(root,(p,dt,now,max)=>{if(p>-1.05&&p<max+1.05)f(p,dt,now,max)});return S};
