(() => {
  const progress = document.querySelector('.reading-progress');
  const cards = [...document.querySelectorAll('.story-layout .project-card')];
  const images = [...document.querySelectorAll('.story-image')];
  const count = document.querySelector('.story-count');
  const name = document.querySelector('.story-name');
  const track = document.querySelector('.story-track span');
  const desktop = window.matchMedia('(min-width: 901px)');
  if (cards.length && images.length === cards.length) document.documentElement.classList.add('story-enabled');
  let active = 0;
  let pending = false;

  function update() {
    pending = false;
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    if (progress) progress.style.transform = `scaleX(${scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0})`;
    if (!cards.length) return;

    const center = window.innerHeight * .48;
    let nearest = 0;
    let distance = Infinity;
    cards.forEach((card, index) => {
      const rect = card.getBoundingClientRect();
      const nextDistance = Math.abs(rect.top + rect.height / 2 - center);
      if (nextDistance < distance) {
        nearest = index;
        distance = nextDistance;
      }
    });
    cards.forEach((card, index) => card.classList.toggle('is-current', index === nearest));
    if (!desktop.matches || nearest === active) return;
    active = nearest;
    images.forEach((image, index) => image.classList.toggle('is-active', index === active));
    if (count) count.textContent = `${String(active + 1).padStart(2, '0')} / ${String(cards.length).padStart(2, '0')}`;
    if (name) name.textContent = cards[active].querySelector('h3').textContent;
    if (track) track.style.width = `${(active + 1) / cards.length * 100}%`;
  }

  function schedule() {
    if (!pending) {
      pending = true;
      window.requestAnimationFrame(update);
    }
  }

  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule);
  schedule();
})();
