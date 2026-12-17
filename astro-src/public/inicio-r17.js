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
 const section=document.querySelector('.fr-full-stars');
 if(!section)return;
 const track=section.querySelector('.fr-story-track'),stage=section.querySelector('.fr-story-stage');
 const slides=[...section.querySelectorAll('.fr-star-grid article')],buttons=[...section.querySelectorAll('[data-story-jump]')];
 const cta=section.querySelector('.fr-story-cta'),media=matchMedia('(min-width: 56rem) and (min-height: 680px) and (prefers-reduced-motion: no-preference)');
 if(!track||!stage||!cta||slides.length!==3)return;
 const names=['Descanso','Limpieza','Juego'],links=slides.map(slide=>slide.querySelector('a')?.getAttribute('href'));
 const images=slides.map(slide=>slide.querySelector('img'));
 let raf=0,shown=0,wanted=0,epoch=0,running=false,animation=null,prepared=false;
 const limit=(n,min,max)=>Math.max(min,Math.min(max,n));
 function mount(index){
  shown=index;
  section.dataset.activeChapter=String(index);
  slides.forEach((slide,i)=>{slide.style.setProperty('--scene-opacity',i===index?'1':'0');slide.setAttribute('aria-hidden',String(i!==index));});
  buttons.forEach((button,i)=>{if(i===index)button.setAttribute('aria-current','true');else button.removeAttribute('aria-current');});
  cta.setAttribute('href',links[index]||'productos/');
  cta.setAttribute('aria-label','Ver productos de '+names[index]);
 }
 function stop(){epoch++;animation?.cancel();animation=null;running=false;delete section.dataset.transition;}
 function setImmediate(index){if(running||shown!==index){stop();mount(index);}wanted=index;}
 async function change(index){
  wanted=index;
  if(running||shown===wanted)return;
  if(!slides[shown].animate){setImmediate(index);return;}
  running=true;
  const thisEpoch=++epoch;
  try{
   while(media.matches&&thisEpoch===epoch&&shown!==wanted){
    let leaving=slides[shown];
    section.dataset.transition='out';
    animation=leaving.animate([{opacity:1},{opacity:0}],{duration:145,easing:'ease-in',fill:'forwards'});
    await animation.finished;
    if(thisEpoch!==epoch)return;
    const arrival=wanted;
    // Mount and paint the incoming stage in the same turn, never with two texts.
    mount(arrival);animation.cancel();
    section.dataset.transition='in';
    animation=slides[arrival].animate([{opacity:0},{opacity:1}],{duration:285,easing:'ease-out',fill:'both'});
    await animation.finished;
    if(thisEpoch!==epoch)return;
    animation.cancel();animation=null;
   }
  }catch(error){if(thisEpoch===epoch)mount(wanted);}
  finally{if(thisEpoch===epoch){running=false;delete section.dataset.transition;}}
 }
 function measure(){
  const rect=track.getBoundingClientRect(),height=stage.offsetHeight;
  const span=Math.max(1,track.offsetHeight-height);
  return {rect,height,span,progress:limit(-rect.top/span,0,1)};
 }
 function band(progress,current){
  // Hysteresis: a small bounce on either threshold cannot retrigger a fade.
  let n=current;
  const breaks=[1/3,2/3],back=.035;
  while(n<2&&progress>=breaks[n])n++;
  while(n>0&&progress<breaks[n-1]-back)n--;
  return n;
 }
 function update(){
  raf=0;if(!media.matches)return;
  const {rect,height,progress}=measure();
  const pinned=rect.top<=1&&rect.bottom>=height-1;
  document.documentElement.classList.toggle('fr-story-viewport',pinned);
  if(!prepared&&rect.top<innerHeight*1.65&&rect.bottom>0){
   prepared=true;
   images.forEach(img=>{if(!img)return;img.loading='eager';img.decode?.().catch(()=>{});});
  }
  if(!pinned){setImmediate(rect.top>1?0:2);return;}
  const next=band(progress,wanted);
  if(next!==wanted)change(next);
 }
 function queue(){if(media.matches&&!raf)raf=requestAnimationFrame(update);}
 function init(){
  stop();document.documentElement.classList.remove('fr-story-viewport');
  if(media.matches){section.classList.add('is-story-live');wanted=0;mount(0);queue();}
  else{
   section.classList.remove('is-story-live');delete section.dataset.activeChapter;
   slides.forEach(s=>{s.removeAttribute('aria-hidden');s.style.removeProperty('--scene-opacity');});
  }
 }
 buttons.forEach((button,i)=>button.addEventListener('click',()=>{
  if(!media.matches)return;
  const {rect,span}=measure();
  const middle=[.06,.49,.88][i];
  change(i);window.scrollTo({top:scrollY+rect.top+span*middle,behavior:'instant'});
 }));
 addEventListener('scroll',queue,{passive:true});addEventListener('resize',queue,{passive:true});media.addEventListener('change',init);init();
})();
