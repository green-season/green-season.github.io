/* Progressive enhancement: content remains fully visible without animations. */
(()=> {
 const motion=window.matchMedia('(prefers-reduced-motion: reduce)');
 if(motion.matches || !('IntersectionObserver' in window))return;
 const mobile=()=>window.matchMedia('(max-width: 790px)').matches || matchMedia('(pointer: coarse)').matches;
 const targets='.category-card,.article-card,.plant-card,.hack-card,.section-head,.season-panel,.trend-strip';
 const processed=new WeakSet();
 const observer=new IntersectionObserver(entries=>{
   entries.forEach(entry=>{
     if(entry.isIntersecting){
       const el=entry.target;
       el.classList.remove('reveal-pending');
       el.classList.add('reveal-in');
       observer.unobserve(el);
     }
   });
 },{threshold:.04,rootMargin:'0px 0px -3% 0px'});
 function prepare(){
   if(motion.matches)return;
   document.querySelectorAll(targets).forEach(el=>{
     if(processed.has(el)||el.closest('[hidden]')||el.offsetWidth===0)return;
     processed.add(el);
     const rect=el.getBoundingClientRect();
     if(rect.top>window.innerHeight+30){
       el.style.setProperty('--reveal-delay',mobile()?'0ms':Math.min(3,[...el.parentElement.children].indexOf(el)%4)*55+'ms');
       el.classList.add('reveal-pending');observer.observe(el);
     }
   });
 }
 let scheduled=false;
 const schedule=()=>{if(scheduled)return;scheduled=true;requestAnimationFrame(()=>{scheduled=false;prepare()})};
 document.documentElement.classList.add('motion-ready');
 requestAnimationFrame(prepare);
 window.addEventListener('hashchange',schedule);
 new MutationObserver(schedule).observe(document.querySelector('main'),{childList:true,subtree:true});
 motion.addEventListener('change',()=>{if(motion.matches){observer.disconnect();document.querySelectorAll('.reveal-pending').forEach(e=>e.classList.remove('reveal-pending'))}});
})();
