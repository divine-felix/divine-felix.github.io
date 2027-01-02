// A small piano: fifteen recorded notes, the ones between are bent to fit. And a band that goes round for ever.
const NS=[33,37,41,45,49,53,57,61,65,69,73,77,81,85,89],B=new URL('./n/',import.meta.url).href;
let ctx,out,raw=null,buf={},bandB=null,bandN=null;const live=new Map();
export const fetchNotes=()=>raw||=Promise.all([...NS.map(n=>fetch(B+n+'.mp3').then(r=>r.arrayBuffer())),fetch(B+'band.mp3').then(r=>r.arrayBuffer())]).catch(()=>{raw=null});
export const wake=()=>{if(!ctx){ctx=new(window.AudioContext||webkitAudioContext)({latencyHint:'interactive'});out=ctx.createDynamicsCompressor();out.threshold.value=-16;out.ratio.value=3;out.connect(ctx.destination);
 // a room to play in
 const len=ctx.sampleRate*1.7,ir=ctx.createBuffer(2,len,ctx.sampleRate);for(const c of[0,1]){const d=ir.getChannelData(c);let l=0;for(let i=0;i<len;i++){l=l*.72+(Math.random()*2-1)*.28;d[i]=l*(1-i/len)**2.6}}const rv=ctx.createConvolver(),g=ctx.createGain();rv.buffer=ir;g.gain.value=.5;out.room=ctx.createGain();out.room.connect(rv);rv.connect(g);g.connect(out);
 fetchNotes()?.then(a=>{if(!a)return;NS.forEach((n,i)=>ctx.decodeAudioData(a[i].slice(0)).then(b=>buf[n]=b).catch(()=>{}));ctx.decodeAudioData(a.at(-1).slice(0)).then(b=>{bandB=b;bandN?.()}).catch(()=>{})})}
 if(ctx.state!='running')ctx.resume();return ctx};
export const press=(n,v=.8)=>{wake();release(n,.05);const s=NS.reduce((a,b)=>Math.abs(b-n)<Math.abs(a-n)?b:a),b=buf[s]||buf[NS.find(x=>buf[x])];if(!b)return;const q=ctx.createBufferSource(),g=ctx.createGain(),t=ctx.currentTime;q.buffer=b;q.playbackRate.value=2**((n-(buf[s]?s:NS.find(x=>buf[x])))/12);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v*.95,t+.004);q.connect(g);g.connect(out);g.connect(out.room);q.start(t);live.set(n,{q,g})};
export const release=(n,t=.32)=>{const l=live.get(n);if(!l)return;live.delete(n);const c=ctx.currentTime;l.g.gain.cancelScheduledValues(c);l.g.gain.setTargetAtTime(0,c,t/3);l.q.stop(c+t*2)};
let src=null,t0=0;
export const band=on=>{wake();if(!on){bandN=null;if(src){const s=src;src=null;s.g.gain.setTargetAtTime(0,ctx.currentTime,.06);s.stop(ctx.currentTime+.4)}return}const go=()=>{if(src||!bandB)return;src=ctx.createBufferSource();src.buffer=bandB;src.loop=true;src.loopStart=.1;src.loopEnd=6.1;src.g=ctx.createGain();src.g.gain.value=1.5;src.connect(src.g);src.g.connect(out);src.start(ctx.currentTime+.03,.1);t0=ctx.currentTime+.03};bandN=go;go()};
// where the band is, in beats, 0 to 8
export const beat=()=>src?(Math.max(0,ctx.currentTime-t0)/.75)%8:-1;
// what these notes are called
const Q=[['',[0,4,7]],['m',[0,3,7]],['7',[0,4,7,10]],['maj7',[0,4,7,11]],['m7',[0,3,7,10]],['m9',[0,2,3,7,10]],['9',[0,2,4,7,10]],['maj9',[0,2,4,7,11]],['sus4',[0,5,7]],['sus2',[0,2,7]],['dim',[0,3,6]],['aug',[0,4,8]],['m7♭5',[0,3,6,10]],['dim7',[0,3,6,9]],['6',[0,4,7,9]],['m6',[0,3,7,9]],['add9',[0,2,4,7]],['m add9',[0,2,3,7]],['13',[0,2,4,7,9,10]],['13',[0,2,4,9,10]],['13',[0,4,9,10]],['11',[0,2,5,7,10]],['7sus4',[0,5,7,10]],['m11',[0,2,3,5,7,10]],['maj7',[0,4,11]],['7',[0,4,10]],['m7',[0,3,10]],['5',[0,7]]],NM=['C','D♭','D','E♭','E','F','G♭','G','A♭','A','B♭','B'];
export const chord=ns=>{const a=[...ns].sort((x,y)=>x-y);if(!a.length)return'';const pc=[...new Set(a.map(n=>n%12))],low=a[0]%12;if(pc.length==1)return NM[low];for(const r of[low,...pc.filter(x=>x!=low)]){const s=pc.map(x=>(x-r+12)%12).sort((x,y)=>x-y).join();const f=Q.find(q=>q[1].join()==s);if(f)return NM[r]+f[0]+(r==low?'':'/'+NM[low])}return a.length<3?a.map(n=>NM[n%12]).join(' '):''};
