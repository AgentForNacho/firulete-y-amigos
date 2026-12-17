(()=>{const nav=document.querySelector('.fr-header');if(nav&&'ResizeObserver' in window)new ResizeObserver(()=>document.documentElement.style.setProperty('--header-height',nav.offsetHeight+'px')).observe(nav);
 const root=document.querySelector('[data-fr-count]');const key='firulete.cart.demo.v1';
 function refresh(){if(!root)return;try{const state=JSON.parse(localStorage.getItem(key)||'{}');const total=Object.values(state||{}).reduce((n,v)=>n+(Number.isInteger(v)&&v>0?Math.min(20,v):0),0);root.textContent=total;root.hidden=!total;root.parentElement.setAttribute('aria-label',total?'Carrito de prueba, '+total+' unidades':'Carrito de prueba');}catch{root.hidden=true;}}
 refresh();window.addEventListener('storage',refresh);window.addEventListener('firulete-cart',refresh);
})();
