(()=>{'use strict';
const inventory=[
 ['quitapelos','limpieza','Kit quitapelos','Idea para levantar pelo del sillón y llegar a las costuras. Compatibilidad en evaluación.'],
 ['cepillo','higiene','Cepillo suave','Idea para una rutina de cepillado. Cerdas y medidas pendientes.'],
 ['base-bowl','comida','Base para comederos','Idea de base lavable para el rincón de comida y agua. Material pendiente.'],
 ['organizador','paseo','Organizador de paseo','Idea para llevar bolsitas y lo básico a mano. Tamaño y material pendientes.'],
 ['manta','descanso','Manta de descanso','Idea de manta lavable para un rincón de perros y gatos. Cuidados pendientes.']];
const app=document.querySelector('[data-shop]');if(!app)return;
const key='firulete.cart.demo.v1', m=new Map(inventory.map(p=>[p[0],p]));let state={};let storageOK=true;
function read(){try{const a=JSON.parse(localStorage.getItem(key)||'{}');state=Object.fromEntries(inventory.filter(p=>Number.isInteger(a?.[p[0]])&&a[p[0]]>0).map(p=>[p[0],Math.min(20,a[p[0]])]));}catch{storageOK=false;}}
function refresh(){document.querySelectorAll('[data-count]').forEach(a=>{a.textContent='('+count()+')'});}
function count(){return Object.values(state).reduce((a,b)=>a+b,0)}
function change(id,d){if(!m.has(id))return;const n=Math.max(0,Math.min(20,(state[id]||0)+d));if(n)state[id]=n;else delete state[id];try{localStorage.setItem(key,JSON.stringify(state))}catch{storageOK=false}refresh()}
function el(tag,txt,cls){const n=document.createElement(tag);if(txt!=null)n.textContent=txt;if(cls)n.className=cls;return n;}
const norm=t=>t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
read();refresh();
if(app.dataset.shop==='productos'){
 const box=document.querySelector('#shop-grid'), status=document.querySelector('#shop-status'), alert=document.querySelector('#shop-alert'), f=document.querySelector('#shop-filter'),input=document.querySelector('#shop-search'),cat=document.querySelector('#shop-cat');
 const u=new URLSearchParams(location.search);
 input.value=(u.get('q')||'').slice(0,100);cat.value=u.get('categoria')||'';
 function render(update=false){const q=input.value.trim().slice(0,100), category=cat.value;const terms=norm(q).split(/\s+/).filter(Boolean);const matched=inventory.filter(p=>(!category||category===p[1])&&terms.every(t=>norm(p.join(' ')).includes(t)));
  if(update){const sp=new URLSearchParams();if(q)sp.set('q',q);if(category)sp.set('categoria',category);history.replaceState(null,'',location.pathname+(sp.size?'?'+sp:''))}
  box.replaceChildren();status.textContent=matched.length?matched.length+(matched.length===1?' concepto encontrado':' conceptos encontrados'):'No encontramos conceptos con esos filtros.';
  for(const [id,c,title,desc] of matched){const item=el('article',null,'shop-card');const img=el('img');img.src='../assets/categoria-'+c+'-r07.webp';img.alt='';img.loading='lazy';img.width=450;img.height=450;
  const btn=el('button','Guardar en carrito de prueba','pill');btn.type='button';btn.setAttribute('aria-label','Guardar '+title+' en carrito de prueba');btn.addEventListener('click',()=>{change(id,1);alert.textContent=title+(storageOK?' se guardó en tu carrito de prueba.':' no se pudo guardar entre páginas.');});item.append(img,el('p','Concepto · No a la venta','label'),el('h2',title),el('p',desc),btn);box.append(item);}
 }
 f.addEventListener('submit',e=>{e.preventDefault();render(true)});input.addEventListener('input',()=>render(true));cat.addEventListener('change',()=>render(true));render();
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
