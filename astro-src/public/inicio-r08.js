(()=>{const rail=document.querySelector('#guia-carrusel');const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 document.querySelectorAll('[data-carousel]').forEach(button=>button.addEventListener('click',()=>{
   const card=rail?.querySelector('.guide-card');if(card)rail.scrollBy({left:Number(button.dataset.carousel)*(card.getBoundingClientRect().width+16),behavior:reduced.matches?'auto':'smooth'});
 }));
 if('IntersectionObserver' in window&&!reduced.matches){
  const o=new IntersectionObserver(entries=>entries.forEach(e=>{if(!e.isIntersecting)return;e.target.animate([{opacity:.55,transform:'translateY(12px)'},{opacity:1,transform:'none'}],{duration:420,easing:'ease-out'});o.unobserve(e.target);}),{threshold:.17});
  document.querySelectorAll('.fr-star-grid article,.category,.fr-help-main,.guide-card').forEach(x=>o.observe(x));
 }
})();
