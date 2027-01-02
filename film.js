// The film player. Films come in short pieces at several sizes, and the player takes the size the line can carry.
// While one plays, every scene on the page stands still, so the film gets the whole machine.
const HERE=new URL('./',import.meta.url).href;let Lib,playing=null,moved=0;const first=new Map();
addEventListener('scroll',()=>moved=performance.now(),{passive:true});
export const hush=()=>playing&&!playing.paused&&performance.now()-moved>350;
const apple='WebKitPlaybackTargetAvailabilityEvent'in window,mse=window.MediaSource&&MediaSource.isTypeSupported?.('video/mp4;codecs="avc1.640028,mp4a.40.2"');
export const ready=()=>{if(!apple&&mse&&!Lib)Lib=import('./hls.light.min.mjs').then(m=>m.default).catch(()=>null);return Lib};
const SET={maxBufferLength:50,maxMaxBufferLength:160,maxBufferSize:90e6,backBufferLength:60,startLevel:-1,abrBandWidthFactor:.8,abrBandWidthUpFactor:.55,fragLoadPolicy:{default:{maxTimeToFirstByteMs:12e3,maxLoadTimeMs:6e4,timeoutRetry:{maxNumRetry:6,retryDelayMs:0,maxRetryDelayMs:0},errorRetry:{maxNumRetry:8,retryDelayMs:800,maxRetryDelayMs:8e3}}}};
const ahead=v=>{const t=v.currentTime;for(let i=0;i<v.buffered.length;i++)if(v.buffered.start(i)<=t+.25&&v.buffered.end(i)>t)return v.buffered.end(i)-t;return 0};
// film(old video element, name, box): gives back the video that plays, which may be one that was made ready before
export async function film(v,name,box=v.parentNode){
 stop(v);const pre=first.get(name);let made=null;if(pre){first.delete(name);made=pre._hls;pre._hls=null;pre.poster=v.poster;v.replaceWith(pre);pre.className=v.className;v=pre}const wait=document.createElement('span');wait.className='fw';wait.setAttribute('role','status');wait.innerHTML='<i></i><b>Loading the film</b>';box.append(wait);
 let sign=0;const show=on=>{clearTimeout(sign);if(on)sign=setTimeout(()=>box.classList.add('waits'),pre?420:120);else box.classList.remove('waits')};let dead=false,gate=0,want=true;v._end=()=>{dead=true;clearTimeout(sign);clearInterval(gate);v._hls?.destroy();v._hls=null;wait.remove();box.classList.remove('waits');if(playing==v)playing=null};
 v.playsInline=true;v.controls=true;v.preload='auto';
 const on=(e,f)=>v.addEventListener(e,f);if(!v._on){v._on=1;on('play',()=>playing=v);on('pause',()=>{if(playing==v&&!v._hold)playing=null});on('ended',()=>playing=null)}
 // Enough is stored before it starts, and after any gap, so it never plays and stops, plays and stops
 const hold=need=>{clearInterval(gate);v._hold=true;playing=v;show(true);if(!v.paused)v.pause();const t0=performance.now();gate=setInterval(()=>{if(dead)return clearInterval(gate);const left=(v.duration||1e9)-v.currentTime,a=ahead(v),s=(performance.now()-t0)/1000;if(a>=Math.min(need,left-.3)||a>2.5&&a/s>2||a>3&&s>14){clearInterval(gate);v._hold=false;show(false);if(want)v.play().catch(()=>{v.controls=true;playing=null})}},120)};
 v.onwaiting=()=>{if(!v._hold&&!v.seeking)direct?show(true):hold(6)};v.onplaying=()=>{if(!v._hold)show(false)};v.onseeking=()=>{if(!v._hold&&ahead(v)<1)show(true)};v.onseeked=()=>{if(!v._hold)show(false)};
 const whole=()=>{direct=true;v.src=`${HERE}video/${name}.mp4`;v.play().catch(()=>show(false))},list=`${HERE}video/${name}/film.m3u8`;let direct=false;
 if(apple&&v.canPlayType('application/vnd.apple.mpegurl')){direct=true;show(v.readyState<3);v.onerror=()=>{v.onerror=null;whole()};if(!pre)v.src=list;v.play().catch(()=>show(false));return v}
 const H=await ready();if(dead)return v;if(!H||!H.isSupported())return whole(),v;
 const h=v._hls=made||new H({...SET,capLevelToPlayerSize:true,abrEwmaDefaultEstimate:speed()});if(made){h.config.maxBufferLength=50;h.config.maxMaxBufferLength=160;h.config.capLevelToPlayerSize=true}
 let saved=0;h.on(H.Events.ERROR,(_,d)=>{if(!d.fatal)return;if(d.type=='mediaError'&&saved++<2)return h.recoverMediaError();const t=v.currentTime;v._hls=null;h.destroy();v._hold=false;clearInterval(gate);whole();v.addEventListener('loadedmetadata',()=>v.currentTime=t,{once:true})});
 if(!made){h.loadSource(list);h.attachMedia(v)}hold(made?4:7);return v}
export function stop(v){v._end?.();v._end=null;v._hold=false;v.onwaiting=v.onplaying=v.onseeking=v.onseeked=v.onerror=null;v.pause();if(playing==v)playing=null;v.removeAttribute('src');v.load()}
// How fast this line is: what the page weighed, and how long it took to come
let took=0;export const weighed=b=>{const t=performance.now()-120;took=t>450?b*8e3/t:0};
const speed=()=>{const d=navigator.connection?.downlink;return Math.min(8e6,took?took*1.25:(d||1.2)*1e6,d?d*1.4e6:8e6)};
export const busy=()=>!!playing||[...first.values()].some(v=>performance.now()-v._at<14e3&&ahead(v)<7.5);
// The first seconds of a film, fetched before anybody asks, so that a press starts it
export async function prime(name){if(first.has(name)||playing)return;const v=document.createElement('video');v._at=performance.now();first.set(name,v);v.muted=false;v.preload='auto';v.playsInline=true;const list=`${HERE}video/${name}/film.m3u8`;
 if(apple&&v.canPlayType('application/vnd.apple.mpegurl')){v.src=list;v.load();return}
 const H=await ready();if(!H||!H.isSupported()||first.get(name)!=v)return first.delete(name);const h=v._hls=new H({...SET,maxBufferLength:9,maxMaxBufferLength:9,capLevelToPlayerSize:false,abrEwmaDefaultEstimate:speed()});h.on(H.Events.ERROR,(_,d)=>{if(d.fatal){h.destroy();first.delete(name)}});h.on(H.Events.MANIFEST_PARSED,()=>{const s=speed(),w=s*.45,l=h.levels.map((x,i)=>[x.bitrate,i]).filter(x=>x[0]<w).sort((a,b)=>b[0]-a[0])[0];h.startLevel=s<9e6?(l?l[1]:h.levels.reduce((a,x,i)=>x.bitrate<h.levels[a].bitrate?i:a,0)):-1});if(window.DBG)window.PV=[v,h,speed()];h.loadSource(list);h.attachMedia(v)}
