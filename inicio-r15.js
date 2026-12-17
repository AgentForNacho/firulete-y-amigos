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
 const captions=['Descanso','Limpieza','Juego'],links=slides.map(s=>s.querySelector('a')?.getAttribute('href'));
 const pictures=slides.map(s=>s.querySelector(':scope > img')),copies=slides.map(s=>s.querySelector(':scope > div'));
 let frame=0, active=0, passed=0, animations=[], token=0;
 function cancel(){token++;animations.forEach(animation=>animation.cancel());animations=[];}
 function position(i,visible,layer){slides[i].style.setProperty('--scene-opacity',visible?'1':'0');slides[i].style.setProperty('--scene-layer',String(layer));}
 function show(index,useMotion){
  const previous=active;
  cancel();
  slides.forEach((slide,i)=>{
    position(i,i===index, i===index?2:0);
    slide.setAttribute('aria-hidden',String(i!==index));
  });
  active=index;section.dataset.activeChapter=String(index);
  buttons.forEach((b,i)=>{if(i===index)b.setAttribute('aria-current','true');else b.removeAttribute('aria-current');});
  cta.setAttribute('href',links[index]||'productos/');
  cta.setAttribute('aria-label','Ver productos de '+captions[index]);
  if(!useMotion||previous===index||!pictures[index]?.animate||!copies[index]?.animate||!copies[previous]?.animate)return;
  position(previous,true,1);
  const round=token;
  animations=[
   pictures[index].animate([{opacity:0},{opacity:1}],{duration:500,easing:'ease-in-out',fill:'both'}),
   copies[previous].animate([{opacity:1},{opacity:0}],{duration:165,easing:'ease-in',fill:'both'}),
   copies[index].animate([{opacity:0},{opacity:1}],{duration:275,delay:165,easing:'ease-out',fill:'both'})
  ];
  Promise.allSettled(animations.map(a=>a.finished)).then(()=>{
   if(round!==token)return;
   position(previous,false,0);
   cancel();
  });
 }
 function bounds(){
  const top=parseFloat(getComputedStyle(stage).top)||0;return {top,travel:Math.max(1,track.offsetHeight-stage.offsetHeight)};
 }
 function render(){
  frame=0;if(!media.matches)return;
  const {top,travel}=bounds(),rect=track.getBoundingClientRect();
  document.documentElement.classList.toggle('fr-story-viewport',rect.top<=top+1 && rect.bottom>=stage.offsetHeight-1);
  if(rect.top>window.innerHeight){if(active!==0||passed!==0){passed=0;show(0,false);}return;}
  const progress=(top-rect.top)/travel;
  const crossed=progress>=.7?2:progress>=.29?1:0;
  if(crossed>passed){passed=crossed;show(crossed,true);}
 }
 function queue(){if(!frame&&media.matches)frame=requestAnimationFrame(render);}
 function init(){
  if(media.matches){section.classList.add('is-story-live');passed=0;show(0,false);queue();}
  else {
    cancel();section.classList.remove('is-story-live');document.documentElement.classList.remove('fr-story-viewport');delete section.dataset.activeChapter;
    slides.forEach(s=>{s.removeAttribute('aria-hidden');s.style.removeProperty('--scene-opacity');s.style.removeProperty('--scene-layer');});
  }
 }
 buttons.forEach((b,i)=>b.addEventListener('click',()=>{
  if(!media.matches||i===active)return;
  const {top,travel}=bounds(),positions=[.03,.44,.84];
  passed=i;show(i,true);
  window.scrollTo({top:window.scrollY+track.getBoundingClientRect().top-top+travel*positions[i],behavior:'instant'});
 }));
 addEventListener('scroll',queue,{passive:true});addEventListener('resize',queue,{passive:true});media.addEventListener('change',init);init();
})();
