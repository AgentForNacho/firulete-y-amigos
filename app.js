(() => {
  const menu = document.querySelector('.menu');
  const nav = document.getElementById('nav');
  const top = document.querySelector('.top');
  const mobile = matchMedia('(max-width: 42rem)');
  const collapse = () => {
    menu.setAttribute('aria-expanded', 'false');
    nav.classList.remove('is-open');
    menu.querySelector('span').textContent = '+';
  };
  const layout = () => {
    collapse();
    menu.hidden = !mobile.matches;
    top.classList.toggle('mobile-ready', mobile.matches);
  };
  menu.addEventListener('click', () => {
    if (menu.getAttribute('aria-expanded') === 'true') collapse();
    else {
      menu.setAttribute('aria-expanded', 'true');
      nav.classList.add('is-open');
      menu.querySelector('span').textContent = '−';
    }
  });
  nav.addEventListener('click', e => {
    const link = e.target.closest('a');
    if (!mobile.matches || !link) return;
    collapse();
    const destination = document.getElementById(link.hash.slice(1));
    if (destination) {
      destination.tabIndex = -1;
      destination.focus({ preventScroll: true });
    }
  });
  top.addEventListener('keydown', e => {
    if (e.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
      collapse();
      menu.focus();
    }
  });
  mobile.addEventListener('change', layout);
  layout();

  const openRoutine = () => {
    const id = location.hash.slice(1);
    if (['casa','mesa','paseo'].includes(id)) document.getElementById(id).open = true;
  };
  document.querySelectorAll('[data-routine-link]').forEach(link => link.addEventListener('click', () => {
    document.getElementById(link.dataset.routineLink).open = true;
  }));
  window.addEventListener('hashchange', openRoutine);
  openRoutine();

  document.querySelectorAll('.photo img').forEach(img => {
    const hide = () => img.dataset.missing = 'true';
    img.addEventListener('error', hide);
    if (img.complete && !img.naturalWidth) hide();
  });
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  if ('IntersectionObserver' in window && !reducedMotion.matches) {
    const chapter = document.querySelector('.collection-grid');
    const observer = new IntersectionObserver(entries => {
      if (!entries.some(entry => entry.isIntersecting)) return;
      observer.disconnect();
      if (!reducedMotion.matches && chapter.animate) {
        chapter.animate([
          { opacity: 0.88, transform: 'translateY(12px)' },
          { opacity: 1, transform: 'translateY(0)' }
        ], { duration: 350, easing: 'ease-out' });
      }
    }, { threshold: 0.14 });
    if (chapter) observer.observe(chapter);
  }
})();
