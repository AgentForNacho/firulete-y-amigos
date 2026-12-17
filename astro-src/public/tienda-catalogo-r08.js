(()=>{'use strict';
const inventory=[
 ['quitapelos','limpieza','Kit quitapelos para telas','Para retirar pelo doméstico. Compatibilidad en evaluación.','perro gato pelos sillón cama tapizado','estrella-limpieza-r08.webp'],
 ['cepillo','higiene','Cepillo suave','Idea de cepillado cotidiano. Cerdas por confirmar.','perro gato aseo pelo','categoria-higiene-r07.webp'],
 ['base-bowl','comida','Base para comederos','Una base lavable para ordenar el rincón de comida.','perro gato agua bowl bebedero','categoria-comida-r07.webp'],
 ['organizador','paseo','Organizador de paseo','Para llevar bolsitas y lo básico a mano.','perro correa caminata','categoria-paseo-r07.webp'],
 ['manta','descanso','Manta para su rincón','Lavado y materiales todavía en evaluación.','perro gato manta camita descanso','estrella-descanso-r08.webp'],
 ['almohadon','descanso','Almohadón de descanso','Buscamos una funda lavable. Sin validación hipoalergénica.','perro gato almohadón cama descanso','categoria-descanso-r07.webp'],
 ['juguete','juego','Juguete de búsqueda','Para olfatear y buscar durante el juego.','perro juguete juguetes olfato juego enriquecimiento','categoria-juego-r07.webp']];
const app=document.querySelector('[data-shop]');if(!app)return;
const key='firulete.cart.demo.v1', m=new Map(inventory.map(p=>[p[0],p]));let state={};let storageOK=true;
function read(){try{const a=JSON.parse(localStorage.getItem(key)||'{}');state=Object.fromEntries(inventory.filter(p=>Number.isInteger(a?.[p[0]])&&a[p[0]]>0).map(p=>[p[0],Math.min(20,a[p[0]])]));}catch{storageOK=false;}}
function refresh(){window.dispatchEvent(new Event('firulete-cart'));}
function count(){return Object.values(state).reduce((a,b)=>a+b,0)}
function change(id,d){if(!m.has(id))return;const n=Math.max(0,Math.min(20,(state[id]||0)+d));if(n)state[id]=n;else delete state[id];try{localStorage.setItem(key,JSON.stringify(state))}catch{storageOK=false}refresh()}
function el(tag,txt,cls){const n=document.createElement(tag);if(txt!=null)n.textContent=txt;if(cls)n.className=cls;return n;}
const norm=t=>t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
read();refresh();
if(app.dataset.shop==='productos'){
 const box=document.querySelector('#shop-grid'), status=document.querySelector('#shop-status'), alert=document.querySelector('#shop-alert'), f=document.querySelector('#shop-filter'),input=document.querySelector('#shop-search'),cat=document.querySelector('#shop-cat'),pet=document.querySelector('#shop-pet');
 const u=new URLSearchParams(location.search);
 const more=document.querySelector('.fr-more-filters');
 if(more)more.addEventListener('click',()=>{const open=more.getAttribute('aria-expanded')==='false';more.setAttribute('aria-expanded',String(open));more.textContent=open?'Menos filtros':'Más filtros';});
 const radios=[...cat.querySelectorAll('input[type=radio]')];
 input.value=(u.get('q')||'').slice(0,100);(radios.find(x=>x.value===(u.get('categoria')||''))||radios[0]).checked=true;pet.value=u.get('mascota')||'';
 function render(update=false){const q=input.value.trim().slice(0,100),category=radios.find(x=>x.checked)?.value||'',species=pet.value;const terms=norm(q).split(/\s+/).filter(Boolean);
  const matched=inventory.filter(p=>(!category||category===p[1])&&(!species||p[4].split(' ').includes(species))&&terms.every(t=>norm(p.slice(1,5).join(' ')).includes(t)));
  if(update){const sp=new URLSearchParams();if(q)sp.set('q',q);if(category)sp.set('categoria',category);if(species)sp.set('mascota',species);history.replaceState(null,'',location.pathname+(sp.size?'?'+sp:''));}
  box.replaceChildren();status.textContent=matched.length?matched.length+(matched.length===1?' producto':' productos'):'No encontramos productos con esos filtros.';
  for(const [id,c,title,desc,tags,asset] of matched){const item=el('article',null,'shop-card');const img=el('img');img.src='../assets/'+asset;img.alt='';img.loading='lazy';img.width=540;img.height=540;
   const btn=el('button','Guardar en prueba','pill');btn.type='button';btn.setAttribute('aria-label','Guardar '+title+' en carrito de prueba');btn.addEventListener('click',()=>{change(id,1);alert.textContent=title+(storageOK?' quedó en tu carrito de prueba.':' no se pudo guardar entre páginas.');});
   const categoryLabel=radios.find(x=>x.value===c)?.nextElementSibling?.textContent||c;item.append(img,el('p',categoryLabel+' · No a la venta','label'),el('h2',title),el('p',desc),btn);box.append(item);}
 }
 f.addEventListener('submit',e=>{e.preventDefault();render(true)});f.addEventListener('reset',()=>queueMicrotask(()=>{input.value='';pet.value='';radios[0].checked=true;render(true)}));input.addEventListener('input',()=>render(true));cat.addEventListener('change',()=>render(true));pet.addEventListener('change',()=>render(true));render();
}
if(app.dataset.shop==='carrito'){
 const list=document.querySelector('#shop-cart'),sum=document.querySelector('#shop-total');
 function draw(id='',verb=''){list.replaceChildren();let next;sum.textContent=count()?count()+' unidades guardadas.':'El carrito está vacío.';if(!storageOK)sum.textContent+=' El navegador no pudo guardar la selección.';
 for(const [k,n] of Object.entries(state)){const p=m.get(k);if(!p)continue;const line=el('li');const ctl=el('div',null,'cart-actions');const qty=el('output',String(n));qty.setAttribute('aria-label','Cantidad');
 function btn(txt,label,d){const b=el('button',txt);b.type='button';b.setAttribute('aria-label',label+' '+p[2]);if(k===id&&label===verb)next=b;b.addEventListener('click',()=>{change(k,d);draw(k,label)});return b;}
 ctl.append(btn('−','Restar',-1),qty,btn('+','Sumar',1),btn('Quitar','Quitar',-n));line.append(el('strong',p[2]),el('p','Concepto · No a la venta','label'),ctl);list.append(line);
 }if(id)(next??list.querySelector('button')??app.querySelector('.pill'))?.focus();}
 draw();window.addEventListener('storage',e=>{if(e.key===key){read();refresh();draw()}});
}
})();
