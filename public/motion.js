(()=>{'use strict';
// Enhance only when supported. Never hide content while waiting for JS.
if(!('IntersectionObserver' in window)||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
const observer=new IntersectionObserver(entries=>{for(const entry of entries){if(!entry.isIntersecting)continue;entry.target.classList.add('motion-enter');observer.unobserve(entry.target)}},{threshold:.12});
const watched=new WeakSet();
function watch(el,delay=0){if(watched.has(el))return;watched.add(el);el.style.setProperty('--stagger',delay+'ms');observer.observe(el)}
document.querySelectorAll('.section h2,.field-row,.lab,.section .article > p').forEach((el,i)=>watch(el,el.matches('.field-row')?(i%3)*45:0));
const list=document.getElementById('cms-list');
if(list){const scan=()=>list.querySelectorAll('.tile').forEach((el,i)=>watch(el,(i%3)*45));scan();new MutationObserver(scan).observe(list,{childList:true})}
})();
