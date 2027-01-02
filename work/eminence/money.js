// The book of a made-up church, and a few plain rules that read a sentence about money. Today is Sunday 20 December.
const r=(m,l,n,o,w)=>({m,l,n,o,w});
export const M=['Sep','Oct','Nov','Dec'],book=[r(0,'Offering',6250),r(0,'Tithes',2900),r(0,'New roof',400,0,'Ada Cole'),r(0,'New roof',250,0,'Ben Hart'),r(0,'Rent',2400,1),r(0,'Salaries',3200,1),r(0,'Power',610,1),r(0,'Flowers',290,1),r(0,'Sound desk',600,1),
r(1,'Offering',7100),r(1,'Tithes',3050),r(1,'New roof',650,0,'Mara Ivens'),r(1,'New roof',400,0,'Ada Cole'),r(1,'Rent',2400,1),r(1,'Salaries',3200,1),r(1,'Power',640,1),r(1,'Flowers',310,1),r(1,'Van repair',1850,1),
r(2,'Offering',6700),r(2,'Tithes',3000),r(2,'New roof',300,0,'Ben Hart'),r(2,'New roof',500,0,'Tom Vale'),r(2,'Rent',2400,1),r(2,'Salaries',3200,1),r(2,'Power',590,1),r(2,'Flowers',360,1),r(2,'Harvest lunch',1350,1),
r(3,'Offering',6375),r(3,'Tithes',3100),r(3,'New roof',1200,0,'Mara Ivens'),r(3,'Rent',2400,1),r(3,'Salaries',3200,1),r(3,'Power',670,1),r(3,'Toys for the fair',1450,1),r(3,'Choir robes',1100,1)];
export const START=12240,sum=(f)=>book.filter(f).reduce((a,x)=>a+x.n,0),month=(m,o)=>sum(x=>x.m==m&&!x.o==!o),bank=()=>START+sum(x=>!x.o)-sum(x=>x.o);
export const $=n=>'$'+(Math.round(n*100)/100).toLocaleString('en-US',{minimumFractionDigits:n%1?2:0,maximumFractionDigits:2});
const OUT=/\b(paid|pay|paying|spent|spend|bought|buy|cost|costs|bill|rent|fuel|petrol|gas|salary|salaries|wages|repair|repairs|fixed|repaired|hired|owed?|withdrew|refund(ed)?|went out|gave .* to|sent .* to)\b/i,IN=/\b(offerings?|tithes?|received?|got|came in|comes in|gave|given|gives|gift|gifts|donat\w*|collect\w*|collection|sold|sales?|raised|deposit\w*|pledged?|brought in|from)\b/i;
const DAY=['sunday','monday','tuesday','wednesday','thursday','friday','saturday'],N=/(?:[$£€]\s?)?(\d{1,3}(?:,\d{3})+(?:\.\d{1,2})?|\d+(?:\.\d{1,2})?)\s?(k|thousand)?\b(?!\s?(?:st|nd|rd|th|am|pm|%|people|members|families|kids|children|guests|weeks?|days?|months?|o'clock))/gi;
const num=m=>{const v=parseFloat(m[1].replace(/,/g,''))*(m[2]?1000:1);return v};
export function read(text){const parts=text.replace(/\s+/g,' ').split(/\s*(?:;|\.(?=\s|$)|,(?!\d{3}\b)|\n|\band then\b|\bthen\b|\bplus\b|\bbut\b|\band\b|&)\s*/i).filter(Boolean),L=[];let hold='',last=null;
 for(const p of parts){const c=(hold?hold+' and ':'')+p,ms=[...c.matchAll(N)].filter(m=>num(m)>0);if(!ms.length){hold=c;continue}hold='';
  const m=ms.find(x=>/[$£€]/.test(x[0]))||ms.reduce((a,b)=>num(b)>num(a)?b:a),n=Math.min(num(m),9999999);
  const o=OUT.test(c)?1:IN.test(c)?0:null,dir=o==null?last:o;if(dir!=null)last=dir;
  const how=(c.match(/\b(cash|transfer|card|cheque|check|bank|online)\b/i)||[])[1],d=DAY.findIndex(x=>new RegExp('\\b'+x+'\\b','i').test(c)),day=/\byesterday\b/i.test(c)?19:d>0?13+d:20;
  let who=(c.match(/\b([a-z]+(?:\s[A-Z][a-z]+)?)\s(?:gave|donated|pledged|brought)\b/)||c.match(/\b([A-Z][a-z]+(?:\s[A-Z][a-z]+)?)\s(?:gave|donated|pledged|brought)\b/)||c.match(/\bfrom\s([A-Z][a-z]+(?:\s[A-Z][a-z]+)?)/)||[])[1];if(who&&/^(we|they|he|she|i|someone|somebody|people|also|who|and|it)$/i.test(who))who=null;
  let l=c.replace(m[0],' ');if(who)l=l.replace(who,' ');const to=l.match(/\b(?:towards?|for|on)\s+(?:the|a|an|our|some|new(?=\s))?\s*(.+)$/i);if(to&&to[1].replace(CLEAN,' ').trim())l=/\bnew\b/i.test(to[0])&&!/\bnew\b/i.test(to[1])?'new '+to[1]:to[1];
  l=l.replace(CLEAN,' ').replace(/[^\p{L}\p{N}' -]/gu,' ').replace(/\s+/g,' ').trim().replace(/^(and|of|in|to|at|by|with)\s/i,'').replace(/\s(and|of|in|to|at|by|with)$/i,'').slice(0,34);
  if(/^tithe$/i.test(l))l='Tithes';if(!l)l=dir==0?'Gift':dir?'Expense':'Money';if(who&&dir!==1){who=who.replace(/(^|\s)\w/g,x=>x.toUpperCase())}else who=null;
  L.push({m:3,l:l[0].toUpperCase()+l.slice(1),n,o:dir,w:who,how:how?{check:'Cheque',bank:'Bank'}[how.toLowerCase()]||how[0].toUpperCase()+how.slice(1).toLowerCase():'',day})}
 if(hold&&L.length&&L.length<2&&/^(tithes?|offering|flowers|rent)$/i.test(hold))L[0].l+=' and '+hold;return L}
const CLEAN=/\b(we|i|they|he|she|it|was|were|is|are|paid|pay|spent|spend|bought|buy|cost|costs|us|gave|given|got|received|receive|came in|comes in|collected|collect|donated|raised|deposited|the|a|an|our|some|today|yesterday|this morning|tonight|this|last|week|cash|transfer|by card|card|cheque|check|bank|online|sunday|monday|tuesday|wednesday|thursday|friday|saturday|s|for|on|towards?|from|also|another|about|around|dollars?|usd|in total|total|had|have|made|brought in|went out)\b|'s\b/gi;
// questions it can answer from the book
export function ask(t){const s=t.toLowerCase(),q=/\?|^(how|what|who|show|when|which|where|can|do|did|is|are|give me|tell)\b|last four|last 4|months?\b|chart|balance/.test(s);if(!q)return null;
 if(/who|gave|given|donor/.test(s)){const k=/roof/.test(s)?'New roof':null,x={};for(const e of book)if(e.w&&(!k||e.l==k))x[e.w]=(x[e.w]||0)+e.n;const a=Object.entries(x).sort((p,q)=>q[1]-p[1]),tot=a.reduce((p,q)=>p+q[1],0);return{t:`${a.length} people have given ${$(tot)}${k?' towards the new roof':''} since September.`,list:a}}
 if(/four|months?|chart|how are we|how.*doing|best/.test(s)){const k=M.map((_,i)=>month(i,0)-month(i,1)),b=k.indexOf(Math.max(...k));return{t:`${['September','October','November','December'][b]} is your best month so far. You kept ${$(k[b])} after spending.`,chart:1,list:M.map((m,i)=>[m,k[i]]),h:'Kept each month'}}
 const labels=[...new Set(book.map(e=>e.l))].sort((a,b)=>b.length-a.length),hit=labels.find(l=>s.includes(l.toLowerCase())||l.toLowerCase().split(' ').some(w=>w.length>3&&new RegExp('\\b'+w.replace(/s$/,'')).test(s)));
 if(hit){const x=book.filter(e=>e.l==hit),by=M.map((m,i)=>[m,x.filter(e=>e.m==i).reduce((a,e)=>a+e.n,0)]).filter(e=>e[1]);return{t:`${hit} ${x[0].o?'cost':'brought in'} ${$(x.reduce((a,e)=>a+e.n,0))} since September.`,list:by}}
 if(/balance|have|bank|left|money/.test(s))return{t:`There’s ${$(bank())} in the bank.`};
 if(/spen|spend|cost|out/.test(s)){const x=book.filter(e=>e.m==3&&e.o).sort((a,b)=>b.n-a.n);return{t:`${$(month(3,1))} went out in December.`,list:x.slice(0,5).map(e=>[e.l,e.n])}}
 if(/come in|came in|receiv|income|in december|offering/.test(s))return{t:`${$(month(3,0))} came in during December.`,list:book.filter(e=>e.m==3&&!e.o).sort((a,b)=>b.n-a.n).slice(0,5).map(e=>[e.l,e.n])};
 return{t:'On this page I can answer about the last four months, the bank, who gave, and what something cost.'}}
