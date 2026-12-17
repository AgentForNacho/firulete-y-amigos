(() => {
 const form=document.querySelector('[data-fg-search]');
 if(!form)return;
 const field=form.querySelector('input'), count=form.querySelector('[data-fg-count]');
 const cards=[...document.querySelectorAll('[data-fg-card]')],groups=[...document.querySelectorAll('[data-fg-group]')];
 const norm=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();
 form.hidden=false;
 field.addEventListener('input',()=>{
  const keywords=norm(field.value).split(/\s+/).filter(Boolean);let matches=0;
  cards.forEach(c=>{const text=norm(c.dataset.fgCard);c.hidden=!keywords.every(k=>text.includes(k));if(!c.hidden)matches++;});
  groups.forEach(g=>{g.hidden=!g.querySelector('[data-fg-card]:not([hidden])');});
  count.textContent=keywords.length?(matches===0?'No hay guías para esa búsqueda. Probá con otra palabra.':matches===1?'1 guía encontrada':matches+' guías encontradas'):'';
 });
})();
