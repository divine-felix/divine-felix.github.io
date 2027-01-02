// what every work's own page shares: pictures in sets, the film, links that go straight there, and the way back
import{film,prime,weighed,hush}from'../film.js?v=14';import{setArt,begin}from'../kit.js?v=14';
export{hush};
const q=s=>document.querySelector(s),ROOT=new URL('../',import.meta.url).href;
export const art=()=>fetch(ROOT+'art.json?v=14').then(r=>r.json()).then(setArt);
export function ready(name,stage){window.ready=1;weighed(300e3);begin();
 document.querySelectorAll('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{const t=q(a.getAttribute('href'));if(!t)return;e.preventDefault();t.scrollIntoView({behavior:'instant'});history.replaceState(null,'',a.getAttribute('href'))}));
 const b=q('.film button'),box=q('.film .box');if(b){b.onpointerenter=()=>prime(name);b.onclick=()=>{box.classList.add('on');film(box.querySelector('video'),name,box)};new IntersectionObserver(([e],o)=>{if(e.isIntersecting){prime(name);o.disconnect()}},{rootMargin:'200% 0px'}).observe(box)}
 addEventListener('pageswap',()=>{const s=q(stage);if(s&&s.getBoundingClientRect().bottom<innerHeight*1.5)s.querySelector('.st').style.viewTransitionName='none'})}
// the header stays for the story, in ink on light pictures, and leaves the page alone after it
export function header(story,light){const h=q('.top');let t=0;const f=()=>{t=0;const on=story.getBoundingClientRect().bottom>70;h.classList.toggle('off',!on);h.classList.toggle('ink',!!light())};addEventListener('scroll',()=>t||=requestAnimationFrame(f),{passive:true});new MutationObserver(f).observe(story,{attributes:true,attributeFilter:['class','data-cur']});f()}
