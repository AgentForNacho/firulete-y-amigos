(() => {
  const showcase = document.querySelector('.fr-showcase');
  if (!showcase) return;
  const rail = showcase.querySelector('.fr-showcase-rail');
  const slides = [...rail.querySelectorAll('.fr-deal')];
  const nav = showcase.querySelector('.fr-showcase-nav');
  const status = showcase.querySelector('[role=status]');
  const count = showcase.querySelector('.fr-showcase-count > span');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  if (slides.length < 2) return;
  let current = 0;
  let pending = null;
  let frame = 0;
  let timer;
  const label = index => String(index + 1).padStart(2, '0');
  function sync() {
    frame = 0;
    const index = Math.min(slides.length - 1, Math.max(0, Math.round(rail.scrollLeft / rail.clientWidth)));
    if (index === current) return;
    current = index;
    count.textContent = label(index) + ' / ' + label(slides.length - 1);
    clearTimeout(timer);
    timer = setTimeout(() => { status.textContent = 'Destacado ' + (current + 1) + ' de ' + slides.length; }, 160);
  }
  function jump(index) {
    pending = (index + slides.length) % slides.length;
    rail.scrollTo({left: rail.clientWidth * pending, behavior: motion.matches ? 'instant' : 'smooth'});
  }
  function step(delta) { jump((pending ?? current) + delta); }
  rail.addEventListener('scroll', () => { if (!frame) frame = requestAnimationFrame(sync); }, {passive:true});
  rail.addEventListener('scrollend', () => { pending = null; });
  rail.addEventListener('pointerdown', () => { pending = null; });
  rail.addEventListener('wheel', () => { pending = null; }, {passive:true});
  showcase.querySelectorAll('[data-deal-step]').forEach(button => button.addEventListener('click', () => step(Number(button.dataset.dealStep))));
  rail.addEventListener('keydown', event => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    if (!['ArrowLeft','ArrowRight','Home','End'].includes(event.key)) return;
    event.preventDefault();
    if (event.key === 'Home') jump(0);
    else if (event.key === 'End') jump(slides.length - 1);
    else step(event.key === 'ArrowRight' ? 1 : -1);
  });
  nav.hidden = false;
})();

(() => {
  const grid=document.querySelector('#shop-grid');
  if(!grid)return;
  const context={
    'Kit quitapelos para telas':['Para el sillón, la cama y otros tapizados','Pasalo sobre la tela para retirar el pelo suelto entre limpiezas. Probalo primero en un rincón poco visible.','A confirmar: telas compatibles y limpieza del accesorio.'],
    'Cepillo suave':['Para una rutina de cepillado en casa','Usalo con pasadas suaves para ordenar el pelaje y retirar el pelo suelto.','A confirmar: cerdas y tipos de pelaje compatibles.'],
    'Base para comederos':['Para ordenar el rincón de comida','Colocala debajo de los bowls para reunir salpicaduras y restos en un solo lugar.','A confirmar: medidas y material.'],
    'Organizador de paseo':['Para tener las bolsitas a mano','Llevá lo básico del paseo junto en lugar de buscarlo a último momento.','A confirmar: capacidad y ajuste a distintos tipos de correa.'],
    'Manta para su rincón':['Para cuidar su lugar favorito','Ponela sobre el sillón o la cama donde tu mascota suele acomodarse.','A confirmar: medidas, material y lavado.'],
    'Almohadón de descanso':['Para armar un rincón cómodo','Ubicalo en un lugar tranquilo y de fácil acceso para tu mascota.','A confirmar: funda lavable y medidas.'],
    'Juguete de búsqueda':['Para juegos de olfato supervisados','Escondé premios adecuados y dejá que tu perro los encuentre a su ritmo.','A confirmar: tamaño y resistencia.'],
  };
  function enhance(card) {
    if (!card?.matches?.('.shop-card') || card.classList.contains('fr-shop-refined')) return;
    const heading=card.querySelector('h2');
    const label=card.querySelector('.label');
    const description=card.querySelector('p:not(.label)');
    const button=card.querySelector('button');
    const details=context[heading?.textContent];
    if (!heading||!label||!description||!button||!details) return;
    const body=document.createElement('div');body.className='fr-product-copy';
    const badge=document.createElement('span');badge.className='fr-product-badge';badge.textContent='NO A LA VENTA';
    label.textContent=label.textContent.split(' · ')[0];label.appendChild(badge);
    const usage=document.createElement('p');usage.className='fr-product-usage';usage.textContent=details[0];
    description.className='fr-product-desc';description.textContent=details[1];
    const spec=document.createElement('p');spec.className='fr-product-spec';spec.textContent=details[2];
    button.textContent='Guardar en carrito demo';
    body.append(label,heading,usage,description,spec,button);
    card.appendChild(body);card.classList.add('fr-shop-refined');
  }
  grid.querySelectorAll('.shop-card').forEach(enhance);
  new MutationObserver(records => {
    for(const record of records) record.addedNodes.forEach(enhance);
  }).observe(grid,{childList:true});
})();
