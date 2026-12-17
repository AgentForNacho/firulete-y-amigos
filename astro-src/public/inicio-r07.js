(() => {
 const cards=[...document.querySelectorAll('[data-tags]')];
 const links=[...document.querySelectorAll('[data-find]')];
 const form=document.querySelector('.store-search');
 const field=document.querySelector('#buscar');
 const summary=document.querySelector('#estado-filtro');
 const empty=document.querySelector('#sin-resultados');
 const shelf=document.querySelector('#destacados');
 if(!form || !cards.length) return;
 const labels={todo:'Todas las guías',perro:'Perros',gato:'Gatos',limpieza:'Limpieza del hogar',higiene:'Aseo y cepillado',comida:'Comederos y agua',paseo:'Paseo y viaje',descanso:'Descanso'};
 const normalize=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9 ]/g,' ').trim();
 function filter(key,query='') {
   const input=normalize(query);
   const terms=input.split(/\s+/).filter(Boolean);
   let count=0;
   cards.forEach(card=>{
     const haystack=normalize(card.dataset.tags+' '+card.textContent);
     const tags=normalize(card.dataset.tags).split(/\s+/);
     const match=(key==='todo'||key==='buscar'||tags.includes(key))&&terms.every(t=>haystack.includes(t));
     card.hidden=!match;
     if(match) count++; else card.open=false;
   });
   document.querySelectorAll('.filters button').forEach(btn=>btn.setAttribute('aria-pressed',String(btn.dataset.find===key)));
   summary.textContent=key==='buscar'?`Búsqueda: ${query} · ${count} ${count===1?'guía':'guías'}`:`${labels[key]} · ${count} ${count===1?'guía':'guías'}`;
   empty.hidden=count>0;
 }
 links.forEach(link=>link.addEventListener('click',()=>{
   if(link.matches('a[href="#destacados"]')){field.value='';filter(link.dataset.find)}
   else if(link.matches('button')) {field.value='';filter(link.dataset.find)}
 }));
 form.addEventListener('submit',event=>{
   event.preventDefault();
   const search=field.value.trim().slice(0,100);
   filter(search?'buscar':'todo',search);
   if(location.hash!=='#destacados') location.hash='destacados';
   else shelf.scrollIntoView();
 });
 const pet=new URLSearchParams(location.search).get('mascota');
 filter(pet==='perro'||pet==='gato'?pet:'todo');
 const rail=document.querySelector('#guia-carrusel');
 document.querySelectorAll('[data-carousel]').forEach(b=>b.addEventListener('click',()=>{
   if(!rail)return;
   const card=rail.querySelector('.guide-card:not([hidden])');
   if(!card)return;
   rail.scrollBy({left:Number(b.dataset.carousel)*(card.getBoundingClientRect().width+16),behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});
 }));
 if('IntersectionObserver' in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
   const targets=[...document.querySelectorAll('.guide-step .step-layout,.category,.guide-card,.help-banner')];
   const reveal=new IntersectionObserver(entries=>entries.forEach(e=>{
     if(!e.isIntersecting)return;
     e.target.animate([{opacity:.58,transform:'translateY(14px)'},{opacity:1,transform:'none'}],{duration:460,easing:'cubic-bezier(.22,.7,.26,1)'});
     reveal.unobserve(e.target);
   }),{threshold:.2});
   targets.forEach(el=>reveal.observe(el));
 }
 const header=document.querySelector('.store-header');
 if(header&&'ResizeObserver' in window)new ResizeObserver(()=>document.documentElement.style.setProperty('--header-height',header.getBoundingClientRect().height+'px')).observe(header);
})();
