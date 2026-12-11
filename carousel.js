const carousel = document.querySelector('.hero-art');
const slides = [...carousel.querySelectorAll('.carousel-images img')];
const controls = carousel.querySelector('.carousel-controls');
const count = carousel.querySelector('.carousel-count');
const toggle = carousel.querySelector('.carousel-toggle');
let current = 0;
let paused = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function showSlide(index) {
  slides[current].hidden = true;
  current = (index + slides.length) % slides.length;
  slides[current].hidden = false;
  count.textContent = `${String(current + 1).padStart(2, '0')} / ${String(slides.length).padStart(2, '0')}`;
}

function updateToggle() {
  toggle.textContent = paused ? 'Play' : 'Pause';
  toggle.setAttribute('aria-label', paused ? 'Play slideshow' : 'Pause slideshow');
}

carousel.querySelector('.carousel-previous').addEventListener('click', () => showSlide(current - 1));
carousel.querySelector('.carousel-next').addEventListener('click', () => showSlide(current + 1));
toggle.addEventListener('click', () => {
  paused = !paused;
  updateToggle();
});

updateToggle();
controls.hidden = false;
setInterval(() => {
  if (!paused && !document.hidden && !carousel.matches(':hover') && !carousel.contains(document.activeElement)) {
    showSlide(current + 1);
  }
}, 6000);
