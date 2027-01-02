// The film player. Films come in short pieces at several sizes, and the player takes the size the line can carry.
// While one plays, every scene on the page stands still, so the film gets the whole machine.
const HERE=new URL('./',import.meta.url).href;let Lib,playing=null,moved=0;
addEventListener('scroll',()=>moved=performance.now(),{passive:true});
export const hush=()=>playing&&!playing.paused&&performance.now()-moved>350;
const apple='WebKitPlaybackTargetAvailabilityEvent'in window,mse=window.MediaSource&&MediaSource.isTypeSupported?.('video/mp4;codecs="avc1.640028,mp4a.40.2"');
export const ready=()=>{if(!apple&&mse&&!Lib)Lib=import('./hls.light.min.mjs').then(m=>m.default).catch(()=>null);return Lib};
const ahead=v=>{const t=v.currentTime;for(let i=0;i<v.buffered.length;i++)if(v.buffered.start(i)<=t+.25&&v.buffered.end(i)>t)return v.buffered.end(i)-t;return 0};
export async function film(v,name,box=v.parentNode){
 stop(v);const wait=document.createElement('span');wait.className='fw';wait.setAttribute('role','status');wait.innerHTML='<i></i><b>Loading the film</b>';box.append(wait);box.classList.add('waits');
 const show=on=>box.classList.toggle('waits',on);let dead=false,gate=0,want=true;v._end=()=>{dead=true;clearInterval(gate);v._hls?.destroy();v._hls=null;wait.remove();box.classList.remove('waits');if(playing==v)playing=null};
 v.playsInline=true;v.controls=true;v.preload='auto';
 const on=(e,f)=>v.addEventListener(e,f);if(!v._on){v._on=1;on('play',()=>playing=v);on('pause',()=>{if(playing==v&&!v._hold)playing=null});on('ended',()=>playing=null)}
 // Enough is stored before it starts, and after any gap, so it never plays and stops, plays and stops
 const hold=need=>{clearInterval(gate);v._hold=true;playing=v;show(true);if(!v.paused)v.pause();const t0=performance.now();gate=setInterval(()=>{if(dead)return clearInterval(gate);const left=(v.duration||1e9)-v.currentTime,a=ahead(v),s=(performance.now()-t0)/1000;if(a>=Math.min(need,left-.3)||a>2.5&&a/s>2||a>3&&s>14){clearInterval(gate);v._hold=false;show(false);if(want)v.play().catch(()=>{v.controls=true;playing=null})}},120)};
 v.onwaiting=()=>{if(!v._hold&&!v.seeking)direct?show(true):hold(6)};v.onplaying=()=>{if(!v._hold)show(false)};v.onseeking=()=>{if(!v._hold&&ahead(v)<1)show(true)};v.onseeked=()=>{if(!v._hold)show(false)};
 const whole=()=>{direct=true;v.src=`${HERE}video/${name}.mp4`;v.play().catch(()=>show(false))},list=`${HERE}video/${name}/film.m3u8`;let direct=false;
 if(apple&&v.canPlayType('application/vnd.apple.mpegurl')){direct=true;show(true);v.onerror=()=>{v.onerror=null;whole()};v.src=list;v.play().catch(()=>show(false));return v}
 const H=await ready();if(dead)return v;if(!H||!H.isSupported())return whole(),v;
 const h=v._hls=new H({maxBufferLength:50,maxMaxBufferLength:160,maxBufferSize:90e6,backBufferLength:60,capLevelToPlayerSize:true,startLevel:-1,abrEwmaDefaultEstimate:9e5,abrBandWidthFactor:.8,abrBandWidthUpFactor:.55,fragLoadPolicy:{default:{maxTimeToFirstByteMs:12e3,maxLoadTimeMs:6e4,timeoutRetry:{maxNumRetry:6,retryDelayMs:0,maxRetryDelayMs:0},errorRetry:{maxNumRetry:8,retryDelayMs:800,maxRetryDelayMs:8e3}}}});
 let saved=0;h.on(H.Events.ERROR,(_,d)=>{if(!d.fatal)return;if(d.type=='mediaError'&&saved++<2)return h.recoverMediaError();const t=v.currentTime;v._hls=null;h.destroy();v._hold=false;clearInterval(gate);whole();v.addEventListener('loadedmetadata',()=>v.currentTime=t,{once:true})});
 h.loadSource(list);h.attachMedia(v);hold(7);return v}
export function stop(v){v._end?.();v._end=null;v._hold=false;v.onwaiting=v.onplaying=v.onseeking=v.onseeking=()=>{if(!v._hold&&ahead(v)<1)show(true)};v.onseeked=v.onerror=null;v.pause();if(playing==v)playing=null;v.removeAttribute('src');v.load()}
