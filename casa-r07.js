(() => {
  const house = document.querySelector('.house');
  if (!house) return;
  const controls = [...house.querySelectorAll('[data-choice]')];
  const stories = [...house.querySelectorAll('[data-story]')];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const options = ['sillon','mesa','paseo','ventana','manta'];
  function choose(next, animate = true) {
    if (!options.includes(next)) return;
    house.dataset.active = next;
    controls.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.choice === next)));
    let active;
    stories.forEach(s => {
      s.hidden = s.dataset.story !== next;
      if (!s.hidden) active = s;
    });
    if (animate && active?.animate && !reduced.matches) {
      active.getAnimations().forEach(animation => animation.cancel());
      active.animate([{opacity:.55, transform:'translateY(6px)'},{opacity:1,transform:'none'}],{duration:240,easing:'ease-out'});
    }
  }
  const messageDeck = house.querySelector('.stories');
  house.querySelector('.scene').append(messageDeck);
  messageDeck.id = 'consejo-escena';
  controls.forEach(button => button.setAttribute('aria-controls', messageDeck.id));
  house.classList.add('interactive');
  choose('sillon', false);
  controls.forEach(button => button.addEventListener('click', () => {
    if (button.dataset.choice !== house.dataset.active) choose(button.dataset.choice);
  }));
  house.querySelectorAll('.selector,.map-controls').forEach(group => {
    group.addEventListener('keydown', event => {
      if (!['ArrowLeft','ArrowRight','Home','End'].includes(event.key) || !event.target.matches('button')) return;
      const current = options.indexOf(event.target.dataset.choice);
      const i = event.key === 'Home' ? 0 : event.key === 'End' ? options.length-1 : (current + (event.key === 'ArrowRight' ? 1 : -1) + options.length) % options.length;
      event.preventDefault();
      choose(options[i]);
      group.querySelectorAll('button')[i].focus();
    });
  });
})();
