(() => {
  document.querySelectorAll('.sc-carousel').forEach(carousel => {
    const track = carousel.querySelector('.sc-carousel-track');
    const slides = [...track.children];
    const count = carousel.querySelector('.sc-carousel-count');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    let active = 0;
    function update() {
      const next = Math.max(0, Math.min(slides.length - 1, Math.round(track.scrollLeft / track.clientWidth)));
      if (next !== active) slides[active].querySelector('video')?.pause();
      active = next;
      count.textContent = `${active + 1} / ${slides.length}`;
    }
    function move(delta) {
      const next = (active + delta + slides.length) % slides.length;
      track.scrollTo({left:next * track.clientWidth, behavior:reduced.matches ? 'instant' : 'smooth'});
    }
    carousel.querySelector('[data-carousel-prev]').addEventListener('click', () => move(-1));
    carousel.querySelector('[data-carousel-next]').addEventListener('click', () => move(1));
    track.addEventListener('scroll', update, {passive:true});
    track.addEventListener('keydown', event => {
      if (event.target !== track) return;
      if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
        event.preventDefault(); move(event.key === 'ArrowRight' ? 1 : -1);
      }
    });
    new ResizeObserver(() => track.scrollTo({left:active * track.clientWidth,behavior:'instant'})).observe(track);
    update();
  });
})();
