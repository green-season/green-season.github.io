/* Desktop-only cursor breeze: motion is decorative, never required for use. */
(()=>{
 const scene=document.querySelector('.garden-scene');
 if(!scene)return;
 const enabled=matchMedia('(min-width:791px) and (hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)');
 const fruits=[...scene.querySelectorAll('[data-garden-fruit]')].map(el=>{
  const [x,y]=el.dataset.gardenFruit.split(',').map(Number);
  return {x,y,el:el.querySelector('.fruit-motion'),last:-Infinity,animation:null}
 });
 let previous=null,frame=0,latest=null;
 const animate=()=>{frame=0;if(!enabled.matches||!latest)return;
  const matrix=scene.getScreenCTM();if(!matrix)return;
  const point=scene.createSVGPoint();point.x=latest.x;point.y=latest.y;
  const local=point.matrixTransform(matrix.inverse());
  const dx=previous?local.x-previous.x:7;previous=local;
  const t=performance.now();
  for(const f of fruits){
   if(Math.hypot(f.x-local.x,f.y-local.y)>76||t-f.last<360)continue;
   f.last=t;const d=dx<0?-1:1;
   f.animation?.cancel();
   f.animation=f.el.animate([{transform:'rotate(0deg)'},{transform:'rotate('+d*13+'deg)'},{transform:'rotate('+(-d*8)+'deg)'},{transform:'rotate('+d*4+'deg)'},{transform:'rotate(0deg)'}],{duration:860,easing:'ease-in-out'});
  }
 };
 scene.addEventListener('pointermove',ev=>{
  if(!enabled.matches||ev.pointerType==='touch')return;
  latest={x:ev.clientX,y:ev.clientY};
  if(!frame)frame=requestAnimationFrame(animate)
 },{passive:true});
 scene.addEventListener('pointerleave',()=>{previous=null;latest=null});
 enabled.addEventListener('change',()=>{if(!enabled.matches){for(const f of fruits)f.animation?.cancel();previous=null;latest=null}});
})();
