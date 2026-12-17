(() => {
  const house = document.querySelector('.house');
  if (!house) return;
  const controls = [...house.querySelectorAll('[data-choice]')];
  const stories = [...house.querySelectorAll('[data-story]')];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const track=house.querySelector('.fr-house-track');
  const stage=house.querySelector('.fr-house-stage');
  const scrollMotion=matchMedia('(min-width:56rem) and (min-height:700px) and (prefers-reduced-motion:no-preference)');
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
      active.animate([{opacity:.35},{opacity:1}],{duration:240,easing:'ease-out'});
    }
  }
  const messageDeck = house.querySelector('.stories');
  house.querySelector('.scene').append(messageDeck);
  messageDeck.id = 'consejo-escena';
  controls.forEach(button => button.setAttribute('aria-controls', messageDeck.id));
  house.classList.add('interactive');
  choose('sillon', false);
  let raf=0;
  const pinTop=()=>parseFloat(getComputedStyle(stage).top)||0;
  function position(){
    const rect=track.getBoundingClientRect();
    const top=pinTop();
    const span=Math.max(1,track.offsetHeight-stage.offsetHeight);
    return {rect,top,span,passed:top-rect.top};
  }
  function update(){
    raf=0;
    if(!scrollMotion.matches||!track||!stage||messageDeck.contains(document.activeElement))return;
    const {passed,span}=position();
    if(passed<0||passed>span)return;
    const progress=passed/span;
    let step=Math.max(0,options.indexOf(house.dataset.active));
    while(step<options.length-1&&progress >= (step+1)/options.length)step++;
    while(step>0&&progress < step/options.length-.028)step--;
    if(house.dataset.active!==options[step])choose(options[step]);
  }
  function queue(){if(scrollMotion.matches&&!raf)raf=requestAnimationFrame(update);}
  function sync(){
    house.classList.toggle('fr-house-scroll',scrollMotion.matches&&!!track&&!!stage);
    queue();
  }
  function pick(next){
    const i=options.indexOf(next);
    if(i<0)return;
    if(house.dataset.active!==next)choose(next);
    if(!scrollMotion.matches||!track||!stage)return;
    const {rect,top,passed,span}=position();
    if(passed>=-2&&passed<=span+2)
      scrollTo({top:scrollY+rect.top-top+span*(i+.5)/options.length,behavior:'instant'});
  }
  addEventListener('scroll',queue,{passive:true});
  addEventListener('resize',queue,{passive:true});
  scrollMotion.addEventListener('change',sync);
  messageDeck.addEventListener('focusout',queue);
  sync();
  controls.forEach(button => button.addEventListener('click', () => pick(button.dataset.choice)));
  house.querySelectorAll('.selector,.map-controls').forEach(group => {
    group.addEventListener('keydown', event => {
      if (!['ArrowLeft','ArrowRight','Home','End'].includes(event.key) || !event.target.matches('button')) return;
      const current=options.indexOf(event.target.dataset.choice);
      const i=event.key==='Home'?0:event.key==='End'?options.length-1:(current+(event.key==='ArrowRight'?1:-1)+options.length)%options.length;
      event.preventDefault();
      group.querySelectorAll('button')[i].focus({preventScroll:true});
      pick(options[i]);
    });
  });
})();
