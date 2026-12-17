(()=>{const rail=document.querySelector('#guia-carrusel');const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 document.querySelectorAll('[data-carousel]').forEach(button=>button.addEventListener('click',()=>{
   const card=rail?.querySelector('.guide-card');if(card)rail.scrollBy({left:Number(button.dataset.carousel)*(card.getBoundingClientRect().width+16),behavior:reduced.matches?'auto':'smooth'});
 }));
 if('IntersectionObserver' in window&&!reduced.matches){
  const o=new IntersectionObserver(entries=>entries.forEach(e=>{if(!e.isIntersecting)return;e.target.animate([{opacity:.55,transform:'translateY(12px)'},{opacity:1,transform:'none'}],{duration:420,easing:'ease-out'});o.unobserve(e.target);}),{threshold:.17});
  document.querySelectorAll('.category,.fr-help-main,.guide-card').forEach(x=>o.observe(x));
 }
})();

(() => {
 const section=document.querySelector('.fr-stars');
 if(!section)return;
 const track=section.querySelector('.fr-story-track'),stage=section.querySelector('.fr-story-stage');
 const slides=[...section.querySelectorAll('.fr-star-grid article')],buttons=[...section.querySelectorAll('[data-story-jump]')];
 const cta=section.querySelector('.fr-story-cta'),media=matchMedia('(min-width: 56rem) and (min-height: 680px) and (prefers-reduced-motion: no-preference)');
 if(!track||!stage||!cta||slides.length!==3)return;
 const captions=['Descanso','Limpieza','Juego'],links=slides.map(slide=>slide.querySelector('a')?.getAttribute('href'));
 const clamp=(v,lo,hi)=>Math.max(lo,Math.min(hi,v));
 let frame=0, active=-1;
 function bounds(){
  const top=parseFloat(getComputedStyle(stage).top)||0;
  const travel=Math.max(1,track.offsetHeight-stage.offsetHeight);
  return {top,travel};
 }
 function render(){
  frame=0;if(!media.matches)return;
  const {top,travel}=bounds();
  const rect=track.getBoundingClientRect();
  document.documentElement.classList.toggle('fr-story-viewport',rect.top<=top+1 && rect.bottom>=stage.offsetHeight-1);
  const progress=clamp((top-track.getBoundingClientRect().top)/travel,0,1)*(slides.length-1);
  const low=Math.floor(progress),fraction=progress-low;
  const mix=clamp((fraction-.15)/.7,0,1);
  const next=Math.min(low+1,slides.length-1),index=mix>=.5?next:low;
  slides.forEach((slide,i)=>{
   const opacity=i===low?1:i===next?mix:0;
   slide.style.setProperty('--scene-opacity',opacity);
   slide.style.setProperty('--scene-layer',i===next&&next!==low?2:i===low?1:0);
   if(active!==index){slide.setAttribute('aria-hidden',String(i!==index));}
  });
  if(active!==index){
   active=index;
   section.dataset.activeChapter=String(index);
   buttons.forEach((b,i)=>{if(i===index)b.setAttribute('aria-current','true');else b.removeAttribute('aria-current');});
   cta.setAttribute('href',links[index]||'productos/');
   cta.setAttribute('aria-label','Ver productos de '+captions[index]);
  }
 }
 function queue(){if(!frame&&media.matches)frame=requestAnimationFrame(render);}
 function init(){
  if(media.matches){section.classList.add('is-story-live');active=-1;queue();}
  else {
   section.classList.remove('is-story-live');document.documentElement.classList.remove('fr-story-viewport');active=-1;delete section.dataset.activeChapter;
   slides.forEach(slide=>{slide.removeAttribute('aria-hidden');slide.style.removeProperty('--scene-opacity');slide.style.removeProperty('--scene-layer');});
  }
 }
 buttons.forEach((b,i)=>b.addEventListener('click',()=>{
  if(!media.matches)return;
  const {top,travel}=bounds();
  const y=window.scrollY+track.getBoundingClientRect().top-top+travel*i/(slides.length-1);
  window.scrollTo({top:y,behavior:'smooth'});
 }));
 addEventListener('scroll',queue,{passive:true});addEventListener('resize',queue,{passive:true});media.addEventListener('change',init);init();
})();
