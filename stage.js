// Chord Hands' own light, drawn live. Same numbers as the app's Metal code.
const MO=['fibre','cloth','halo','echo','corona','prism','stardust','loom'],POS=[0,1,1,2,2,3,4,4,5,5,6,6],BLK=[0,1,0,1,0,0,1,0,1,0,1,0];
const hx=v=>[(v>>16&255)/255,(v>>8&255)/255,(v&255)/255,1];
const NM=['C','D♭','D','E♭','E','F','G♭','G','A♭','A','B♭','B'];
export const name=n=>NM[n%12];
export class Keys{constructor(o,off,w){this.low=Math.min(120-12*o,36+off);this.high=this.low+12*o;this.width=w;this.nw=0;for(let n=this.low;n<=this.high;n++)if(!BLK[n%12])this.nw++;this.unit=w/this.nw;this.base=POS[this.low%12]}
 x(n){const i=(Math.floor(n/12)-Math.floor(this.low/12))*7+POS[n%12]-this.base;return BLK[n%12]?i*this.unit:(i+.5)*this.unit}}
const Z=()=>new Float32Array(128);
export class Movement{constructor(){this.level=Z();this.since=Z().fill(9);this.press=Z();this.speed=Z();this.shine=Z();this.heard=new Uint8Array(128);this.voice=0;this.all=0;this.grown=0;this.sweep=-1;this.swell=[0,0];this.lag=[0,0];this.rate=[0,0];this.echo=new Float32Array(72*150*2);this.along=0;this.count=0}
 // on: notes that sound, show: notes only pointed at
 step(dt,now,x){const on=new Uint8Array(128),L=new Uint8Array(128);for(const n of x.on){on[n]=1;L[n]=1}for(const n of x.show||[])L[n]=1;const E=Math.exp;
  for(let n=21;n<109;n++){const fresh=on[n]&&!this.heard[n];this.since[n]=fresh?0:Math.min(99,this.since[n]+dt);
   const t=on[n]?.62:0;let v=this.level[n];if(on[n]||v>0){v+=(t-v)*(1-E(-dt*(t>v?30:2.3)));if(v<.003)v=0;this.level[n]=v}
   const w=L[n]?46:17,d=L[n]?.95:.66,h=Math.min(dt,.05)/4;let p=this.press[n],s=this.speed[n];for(let i=0;i<4;i++){s+=(w*w*(L[n]-p)-2*d*w*s)*h;p+=s*h}if(Math.abs(p-L[n])<.002&&Math.abs(s)<.05){p=L[n];s=0}this.press[n]=p;this.speed[n]=s;
   let q=this.shine[n];q+=(L[n]-q)*(1-E(-dt*(L[n]?34:9)));this.shine[n]=Math.abs(q-L[n])<.004?L[n]:q;this.heard[n]=on[n]}
  for(const i of[0,1]){const a=now-x.strike[i];if(a>=0&&a<.05)for(const n of x.on)if((n<x.split)==(i==0))this.level[n]=Math.max(this.level[n],.45+.55*x.force[i])}
  if(this.sweep>=0){this.sweep+=dt;for(let n=21;n<109;n++){const d=this.sweep-.1-(n-36)*.016;if(d>0&&d<.05){this.level[n]=Math.max(this.level[n],.5);if(d<dt)this.since[n]=0}}if(this.sweep>1.6)this.sweep=-1}
  for(const i of[0,1]){const a=now-x.strike[i],hit=a>=0?x.force[i]*E(-10*a):0,to=Math.min(1,hit+(x.voice||0)),h=Math.min(dt,.1)/8;for(let j=0;j<8;j++){const k=to>this.swell[i]?24:6;this.rate[i]+=h*(k*k*(to-this.swell[i])-1.7*k*this.rate[i]);this.swell[i]+=this.rate[i]*h;this.lag[i]+=(this.swell[i]-this.lag[i])*(1-E(-h*7))}}
  const v=Math.min(1,x.voice||0);this.voice+=(v-this.voice)*(1-E(-dt*(v>this.voice?16:5)));if(this.voice<.002)this.voice=0}
 remember(dt,split,K){this.along+=dt/.085;while(this.along>=1){this.along--;this.count++;this.echo.copyWithin(300,0,71*300);this.echo.set(this.row(split,K),0)}}
 row(split,K){const o=new Float32Array(300),sx=K.x(Math.min(K.high,Math.max(K.low,split)));for(let k=0;k<150;k++)o[2*k+1]=k/149*K.width>=sx?1:0;
  for(let m=K.low;m<=K.high;m++)if(this.level[m]>.004){const c=K.x(m)/K.width*149,c0=Math.trunc(c);for(let k=Math.max(0,c0-9);k<=Math.min(149,c0+9);k++)o[2*k]+=this.level[m]*Math.exp(-(((k-c)/2.5)**2))}return o}}
export class Stage{
 constructor(cv,data){const g=cv.getContext('webgl2',{alpha:false,antialias:true,powerPreference:'high-performance',preserveDrawingBuffer:!!window.FILM});if(!g)throw Error('no webgl2');this.g=g;this.cv=cv;this.d=data;this.pr={};this.k=1;
  const B=(n,i)=>{const b=g.createBuffer();g.bindBuffer(g.UNIFORM_BUFFER,b);g.bufferData(g.UNIFORM_BUFFER,n,g.DYNAMIC_DRAW);g.bindBufferBase(g.UNIFORM_BUFFER,i,b);return b};this.u=B(1024,0);this.l=B(2048,1);this.p=B(1024,2);
  this.rows=g.createTexture();g.activeTexture(g.TEXTURE1);g.bindTexture(g.TEXTURE_2D,this.rows);g.texStorage2D(g.TEXTURE_2D,1,g.RG32F,150,72);for(const q of[g.TEXTURE_MIN_FILTER,g.TEXTURE_MAG_FILTER])g.texParameteri(g.TEXTURE_2D,q,g.NEAREST);
  this.names=g.createTexture();g.bindVertexArray(g.createVertexArray());this.U=new Float32Array(256);this.Lb=new Float32Array(512);this.Pb=new Float32Array(256);this.sty={}}
 size(w,h,k){this.w=w;this.h=h;this.k=k;const W=Math.round(w*k),H=Math.round(h*k);if(this.cv.width!=W||this.cv.height!=H){this.cv.width=W;this.cv.height=H}this.W=W;this.H=H;this.g.viewport(0,0,W,H)}
 prog(n){if(this.pr[n])return this.pr[n];const g=this.g,[v,f]=this.d.sh[n],p=g.createProgram();for(const[t,s]of[[g.VERTEX_SHADER,v],[g.FRAGMENT_SHADER,f]]){const o=g.createShader(t);g.shaderSource(o,s);g.compileShader(o);g.attachShader(p,o);p['s'+t]=o}g.linkProgram(p);return this.pr[n]={p,ready:0}}
 warm(names){const e=this.g.getExtension('KHR_parallel_shader_compile');for(const n of names)this.prog(n);return e}
 // The first picture a program draws is the slow one, so each is drawn once, one dot big, before anyone needs it
 prime(o){const g=this.g,q=this.d.looks[o.look],mo=MO.indexOf(q.motion),n=mo==6?'dust6':mo==5?'glass5':'lines'+mo;this.done||={};if(this.done[o.look])return true;const e=this.ext||=g.getExtension('KHR_parallel_shader_compile');for(const z of mo==4?[n,'field4']:[n]){const p=this.prog(z).p;if(e&&!g.getProgramParameter(p,e.COMPLETION_STATUS_KHR))return false}this.done[o.look]=1;this.draw({...o,x0:0,x1:1/this.k,nokeys:1});return true}
 use(n){const g=this.g,o=this.prog(n),p=o.p;if(!o.ready){if(!g.getProgramParameter(p,g.LINK_STATUS))throw Error(n+': '+g.getProgramInfoLog(p)+g.getShaderInfoLog(p['s'+g.VERTEX_SHADER])+g.getShaderInfoLog(p['s'+g.FRAGMENT_SHADER]));
   [['UB',0],['LB',1],['PB',2]].forEach(([b,i])=>{const j=g.getUniformBlockIndex(p,b);if(j!=g.INVALID_INDEX)g.uniformBlockBinding(p,j,i)});g.useProgram(p);for(const[s,i]of[['names',0],['rows_',1]]){const u=g.getUniformLocation(p,s);if(u)g.uniform1i(u,i)}o.size=g.getUniformLocation(p,'size');o.ready=1}
  g.useProgram(p);return o}
 colours(look){if(this.sty[look])return this.sty[look];const q=this.d.looks[look],k=this.d.styles[q.keys],c=[];for(const v of q.hands)c.push(hx(v));for(const a of['metal','paper','ground','lamp'])c.push(hx(q[a]));for(const v of[...k.white,...k.front,...k.black,...k.blackSide])c.push(hx(v));
  const wt=hx(k.whiteText),bt=hx(k.blackText);wt[3]=k.whiteText?.78:.52;bt[3]=.95;c.push([k.radius,k.gap,k.shine,k.clear],[k.pearl?1:0,look=='original'?1:0,0,0],wt,bt);return this.sty[look]={c:c.flat(),flat:k.flat}}
 letter(K,tall,on){const id=[K.low,K.high,K.width|0,tall|0,this.k,on].join();if(id==this.named)return;this.named=id;const g=this.g,c=document.createElement('canvas'),x=c.getContext('2d'),f=this.k;c.width=Math.max(4,Math.round(K.width*f));c.height=Math.max(4,Math.round(tall*f));x.fillStyle='#000';x.fillRect(0,0,c.width,c.height);
  if(on){x.fillStyle='#fff';x.textAlign='center';for(let n=K.low;n<=K.high;n++){const b=BLK[n%12],z=Math.min(1.25,Math.max(.7,K.unit/42));const s=(b?10:11)*z,foot=b?tall*(1-.635)+21*z:20*z;x.font=`500 ${s*f}px Host,Inter,system-ui,sans-serif`;x.fillText(name(n),K.x(n)*f,(tall-foot)*f-s*f*.24)}}
  g.activeTexture(g.TEXTURE0);g.bindTexture(g.TEXTURE_2D,this.names);g.texImage2D(g.TEXTURE_2D,0,g.R8,g.RED,g.UNSIGNED_BYTE,c);for(const q of[g.TEXTURE_MIN_FILTER,g.TEXTURE_MAG_FILTER])g.texParameteri(g.TEXTURE_2D,q,g.LINEAR);for(const q of[g.TEXTURE_WRAP_S,g.TEXTURE_WRAP_T])g.texParameteri(g.TEXTURE_2D,q,g.CLAMP_TO_EDGE)}
 // o: look,m,time,split,oct,off,tall,out,foot(px under the keys),calm,words,head,labels,x0,x1,fade
 draw(o){const g=this.g,k=this.k,q=this.d.looks[o.look],mo=MO.indexOf(o.motion||q.motion),wide=this.w-2*o.out,K=new Keys(o.oct,o.off,wide),above=this.h-o.tall-o.foot,m=o.m,U=this.U,st=this.colours(o.look);
  U.fill(0);let nl=0;const L=this.Lb;L.fill(0);for(let n=K.low;n<=K.high&&nl<64;n++)if(m.level[n]>.004){const x=K.x(n);L.set([x,x/K.width,m.level[n],m.since[n],n<o.split?0:1,n,0,0],nl*8);nl++}
  const hd=o.head||0;U.set([wide,this.h,k,o.time%3600,m.voice,m.all,m.grown,nl,above,o.tall,o.out,K.unit,K.low,K.high,o.split,0,wide*o.calm[0],hd+(above-hd)*o.calm[1],o.words?Math.max(120,(above-hd)*.6)*o.words:1,0]);U.set(st.c,20);let i=20+st.c.length;
  U.set([m.swell[0],m.swell[1],m.lag[0],m.lag[1],hd,st.flat?.31:.30,st.flat?.61:.635,st.flat?1:0,72,150,m.along,m.count],i);
  g.bindBuffer(g.UNIFORM_BUFFER,this.u);g.bufferSubData(g.UNIFORM_BUFFER,0,U);g.bindBuffer(g.UNIFORM_BUFFER,this.l);g.bufferSubData(g.UNIFORM_BUFFER,0,L);this.Pb.set(m.press,0);this.Pb.set(m.shine,128);g.bindBuffer(g.UNIFORM_BUFFER,this.p);g.bufferSubData(g.UNIFORM_BUFFER,0,this.Pb);this.letter(K,o.tall,o.labels!==false);
  const X0=Math.max(0,Math.round((o.x0||0)*k)),X1=Math.min(this.W,Math.round((o.x1??this.w)*k));if(X1<=X0)return K;g.enable(g.SCISSOR_TEST);const part=(a,b)=>{a=Math.max(0,a*k|0);b=Math.min(this.H,Math.ceil(b*k));g.scissor(X0,this.H-b,X1-X0,Math.max(0,b-a))};
  part(0,this.h);const G=hx(q.ground);g.clearColor(G[0],G[1],G[2],1);g.clear(g.COLOR_BUFFER_BIT);g.enable(g.BLEND);
  const light=()=>g.blendFuncSeparate(g.ONE,g.ONE_MINUS_SRC_COLOR,g.ONE,g.ONE_MINUS_SRC_ALPHA),over=()=>g.blendFunc(g.ONE,g.ONE_MINUS_SRC_ALPHA);
  if(above>40&&!o.bare){part(0,above+20);if(mo==4){this.use('field4');light();g.drawArrays(g.TRIANGLES,0,3)}
   const p=this.use(mo==6?'dust6':mo==5?'glass5':'lines'+mo);mo==3?over():light();let sz,vc,ic;if(mo==6){sz=[Math.min(230,Math.max(110,(wide+2*o.out)/8|0)),62];vc=4;ic=sz[0]*sz[1]}else if(mo==5){sz=[240,18];vc=482;ic=54}else{const t={0:[40,K.nw*12,K.nw],1:[200,59,0],2:[72,190,0],3:[260,72,0],4:[14,1100,0],7:[18,K.nw*9,0]}[mo];sz=t;vc=(t[0]+1)*2;ic=t[1]+t[2];if(mo==3){g.activeTexture(g.TEXTURE1);g.pixelStorei(g.UNPACK_ALIGNMENT,1);g.texSubImage2D(g.TEXTURE_2D,0,0,0,150,72,g.RG,g.FLOAT,m.echo)}}
   if(p.size)g.uniform2f(p.size,sz[0],sz[1]);g.drawArraysInstanced(g.TRIANGLE_STRIP,0,vc,ic)}
  if(!o.nokeys)this.piano(o,K,above,X0,X1);g.disable(g.SCISSOR_TEST);return K}
 // The keys cost four times the light, and mostly stand still. So they are painted once, kept, and only the ones that move are painted again.
 piano(o,K,above,X0,X1){const g=this.g,k=this.k,m=o.m,top=Math.max(0,Math.floor((above-60)*k)),hgt=Math.max(1,this.H-top);
  const id=[o.look,this.W,this.H,top,o.tall,o.off,o.oct,o.out,o.split,o.labels].join();let c=(this.kept||=[]).find(x=>x.id==id);
  const now=new Float32Array(384);now.set(m.press,0);now.set(m.shine,128);now.set(m.level,256);const R=Math.min(4.2*K.unit,K.unit*.6+115),bits=[];
  if(!c){c=this.kept.find(x=>x.look==o.look&&x.w==this.W)||(this.kept.length>1?this.kept.sort((a,b)=>a.at-b.at)[0]:null);if(!c){c={tx:g.createTexture(),fb:g.createFramebuffer()};this.kept.push(c)}
   g.activeTexture(g.TEXTURE2);g.bindTexture(g.TEXTURE_2D,c.tx);if(c.w!=this.W||c.h!=hgt){g.texImage2D(g.TEXTURE_2D,0,g.RGBA8,this.W,hgt,0,g.RGBA,g.UNSIGNED_BYTE,null);for(const q of[g.TEXTURE_MIN_FILTER,g.TEXTURE_MAG_FILTER])g.texParameteri(g.TEXTURE_2D,q,g.NEAREST);for(const q of[g.TEXTURE_WRAP_S,g.TEXTURE_WRAP_T])g.texParameteri(g.TEXTURE_2D,q,g.CLAMP_TO_EDGE);g.bindFramebuffer(g.FRAMEBUFFER,c.fb);g.framebufferTexture2D(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0,g.TEXTURE_2D,c.tx,0)}
   c.id=id;c.look=o.look;c.w=this.W;c.h=hgt;bits.push([0,this.w])}
  else for(let n=K.low;n<=K.high;n++)if(Math.abs(now[n]-c.seen[n])>.004||Math.abs(now[n+128]-c.seen[n+128])>.006||Math.abs(now[n+256]-c.seen[n+256])>.008||(now[n+256]==0)!=(c.seen[n+256]==0)){const x=K.x(n)+(o.out||0),z=bits.at(-1);z&&x-R<=z[1]?z[1]=Math.max(z[1],x+R):bits.push([x-R,x+R])}
  c.at=performance.now();
  if(bits.length){c.seen||=new Float32Array(384);for(let n=K.low;n<=K.high;n++)for(const q of[0,128,256])c.seen[n+q]=now[n+q];
   g.bindFramebuffer(g.FRAMEBUFFER,c.fb);g.viewport(0,0,this.W,this.H);g.disable(g.BLEND);this.use('piano0');for(const[x,y]of bits){const a=Math.max(0,Math.floor(x*k)),b=Math.min(this.W,Math.ceil(y*k));if(b>a){g.scissor(a,0,b-a,hgt);g.drawArrays(g.TRIANGLES,0,3)}}g.bindFramebuffer(g.FRAMEBUFFER,null);g.enable(g.BLEND);this.drawn=(this.drawn||0)+1}
  if(!this.copy){const p=this.copy=g.createProgram();for(const[t,s]of[[g.VERTEX_SHADER,'#version 300 es\nvoid main(){gl_Position=vec4(vec2(gl_VertexID&1,gl_VertexID>>1)*4.-1.,0.,1.);}'],[g.FRAGMENT_SHADER,'#version 300 es\nprecision mediump float;uniform mediump sampler2D t;out vec4 o;void main(){o=texelFetch(t,ivec2(gl_FragCoord.xy),0);}']]){const h=g.createShader(t);g.shaderSource(h,s);g.compileShader(h);g.attachShader(p,h)}g.linkProgram(p);g.useProgram(p);g.uniform1i(g.getUniformLocation(p,'t'),2)}
  g.useProgram(this.copy);g.activeTexture(g.TEXTURE2);g.bindTexture(g.TEXTURE_2D,c.tx);g.scissor(X0,0,X1-X0,hgt);g.blendFunc(g.ONE,g.ONE_MINUS_SRC_ALPHA);g.drawArrays(g.TRIANGLES,0,3)}
}
