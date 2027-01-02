import{cl,seg,L,io,out,out5,inn,back,bell,glide}from'./lib.js?v=14';import{busy}from'./film.js?v=14';export{cl,seg,L,io,out,out5,inn,back,bell,glide};
export const $=(s,e=document)=>e.querySelector(s);const HERE=new URL('./',import.meta.url).href;let ART;export const setArt=a=>ART=a;
export const el=(h,p)=>{const t=document.createElement('template');t.innerHTML=h.trim();const e=t.content.firstChild;p?.append(e);return e};
// Pictures come in sets, one set to a scene. A set is fetched together, decoded, and shown in one go.
// Until then every picture is its own soft copy, so nothing is ever an empty box.
const sets=[];let going=0;
const one=(i,near,t=0)=>new Promise(ok=>{i.fetchPriority=near?'high':'low';const n=i.dataset.n;i.onerror=()=>t<4?setTimeout(()=>one(i,near,t+1).then(ok),500*2**t):ok();i.onload=()=>(i.decode?.()||Promise.resolve()).catch(()=>{}).then(ok);i.src=`${HERE}${n[1]=='/'?'':'a/'}${n}.webp${t?'?r='+t:''}`});
const showSet=s=>{if(s.shown)return;s.shown=1;requestAnimationFrame(()=>{for(const i of s.im){i.classList.add('ok');if(ART[i.dataset.n][3])i.style.backgroundImage=''}})};
const far=s=>{if(s.late&&getComputedStyle(s.im[0]).display=='none')return 60;const r=s.at.getBoundingClientRect(),h=innerHeight;return r.bottom<0?(-r.bottom/h)*1.5+.5:r.top>h?r.top/h-1:0};
const get=s=>{s.on=1;going++;const late=setInterval(()=>{if(far(s)==0&&(s.seen=(s.seen||0)+1)>12){clearInterval(late);for(const i of s.im)if(!i.complete||!i.naturalWidth)i.addEventListener('load',()=>i.classList.add('ok'));s.shown||s.im.forEach(i=>i.complete&&i.naturalWidth&&i.classList.add('ok'))}},500);Promise.all(s.im.map(i=>one(i,far(s)<1))).then(()=>{clearInterval(late);going--;s.done=1;showSet(s);next()})};
// the nearest scene first, two at a time; while a film plays, only what is on the screen
const next=()=>{const left=sets.filter(s=>!s.on).map(s=>[far(s),s]).sort((a,b)=>a[0]-b[0]);for(const[d,s]of left){if(d<1.6||(going<2&&!busy()&&d<50))get(s);else break}};
export const waiting=root=>sets.some(s=>!s.done&&far(s)<1.2);
export const begin=()=>{next();let q=0;addEventListener('scroll',()=>q||=setTimeout(()=>{q=0;next()},90),{passive:true});setInterval(next,700)};
export const pic=(n,c='',p)=>{const[w,h,q]=ART[n],i=document.createElement('img');i.alt='';i.width=w;i.height=h;i.className='pc '+c;i.decoding='async';if(q)i.style.backgroundImage=`url(data:image/webp;base64,${q})`;i.dataset.n=n;p?.append(i);return i};
export const arm=root=>{const g=root.querySelectorAll('.ly'),add=(at,a)=>{/* a wide and a tall picture of the same thing: the one in use first, the other much later */const im=a.filter(i=>getComputedStyle(i).display!='none'),no=a.filter(i=>!im.includes(i));if(im.length)sets.push({at,im});if(no.length)sets.push({at,im:no,late:1})};if(g.length)g.forEach((l,n)=>add(at(root,n,g.length),[...l.querySelectorAll('img[data-n]')]));else add(root,[...root.querySelectorAll('img[data-n]')])};
// one long section with several scenes: each scene is a slice of it
const at=(root,n,N)=>({getBoundingClientRect(){const r=root.getBoundingClientRect(),h=(r.height-innerHeight)/N;return{top:r.top+h*n,bottom:r.top+h*(n+1)+innerHeight*(n==N-1?1:0)}}});
// put the middle of a thing at x, y
export const T=(e,x,y,s=1,r=0,o=1,z='')=>{const v=o>.004;if(e._v!==v){e._v=v;e.style.visibility=v?'inherit':'hidden'}if(!v)return;const t=`translate(-50%,-50%) translate3d(${x.toFixed(2)}px,${y.toFixed(2)}px,0) rotate(${r.toFixed(3)}deg) scale(${s.toFixed(5)}) ${z}`;if(e._t!==t){e._t=t;e.style.transform=t}o=Math.round(o*1000)/1000;if(e._o!==o){e._o=o;e.style.opacity=o}};
export const clip=(e,c)=>{if(e._c!==c){e._c=c;e.style.clipPath=c}};
export const vis=(e,v)=>{v=!!v;if(e._v!==v){e._v=v;e.style.visibility=v?'inherit':'hidden'}};
// words that come in one after the other
export const words=e=>{const o=[];const w=n=>{[...n.childNodes].forEach(c=>{if(c.nodeType==3){const f=document.createDocumentFragment();c.textContent.split(/(\s+)/).forEach(t=>{if(!t)return;if(/^\s/.test(t))f.append(' ');else{const i=document.createElement('i');i.textContent=t;f.append(i);o.push(i)}});c.replaceWith(f)}else if(c.nodeType==1&&c.tagName!='A'&&c.tagName!='BUTTON'&&c.tagName!='BR')w(c);else if(c.tagName!='BR')o.push(c)})};w(e);e.classList.add('ws');
 return(a,d=0,up=.5)=>{const v=a>0&&d<1;vis(e,v);if(!v)return;const N=o.length;if(e._a!==a){e._a=a;o.forEach((i,n)=>{const t=out(seg(a,n/(N+2.5),(n+3)/(N+2.5)));i.style.opacity=t;i.style.transform=t<1?`translateY(${((1-t)*up).toFixed(3)}em)`:''})}const q=1-inn(d);if(e._q!==q){e._q=q;e.style.opacity=q;e.style.translate=`0 ${(-28*inn(d)).toFixed(1)}px`}}};
export const stage=(root,fn)=>{const st=$('.st',root),S={st,W:0,H:0,wide:true};const size=()=>{S.W=st.clientWidth;S.H=st.clientHeight;S.wide=S.W>820&&S.W>S.H*.95;root.classList.toggle('nar',!S.wide);S.size?.()};size();addEventListener('resize',size);const f=fn(S);size();arm(root);glide(root,(p,dt,now,max)=>{if(p>-1.05&&p<max+1.05)f(p,dt,now,max)});return S};
