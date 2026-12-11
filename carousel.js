const carousel = document.querySelector('.hero-art');
const slides = [...carousel.querySelectorAll('.carousel-images img')];
const controls = carousel.querySelector('.carousel-controls');
const count = carousel.querySelector('.carousel-count');
const toggle = carousel.querySelector('.carousel-toggle');
const openViewer = carousel.querySelector('.carousel-images');
const viewer = document.querySelector('.carousel-viewer');
const viewerImage = viewer.querySelector('.viewer-image img');
const viewerCount = viewer.querySelector('.viewer-count');
const viewerToggle = viewer.querySelector('.viewer-toggle');
let current = 0;
let paused = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function updateViewer() {
  viewerImage.src = slides[current].src;
  viewerImage.alt = slides[current].alt;
  viewerCount.textContent = count.textContent;
}

function showSlide(index) {
  slides[current].hidden = true;
  current = (index + slides.length) % slides.length;
  slides[current].hidden = false;
  count.textContent = `${String(current + 1).padStart(2, '0')} / ${String(slides.length).padStart(2, '0')}`;
  if (viewer.open) updateViewer();
}

function updateToggle() {
  for (const button of [toggle, viewerToggle]) {
    button.textContent = paused ? 'Play' : 'Pause';
    button.setAttribute('aria-label', paused ? 'Play slideshow' : 'Pause slideshow');
  }
}

carousel.querySelector('.carousel-previous').addEventListener('click', () => showSlide(current - 1));
carousel.querySelector('.carousel-next').addEventListener('click', () => showSlide(current + 1));
function togglePlayback() {
  paused = !paused;
  updateToggle();
}
toggle.addEventListener('click', togglePlayback);
viewerToggle.addEventListener('click', togglePlayback);
openViewer.addEventListener('click', () => {
  updateViewer();
  viewer.showModal();
});
viewer.querySelector('.viewer-close').addEventListener('click', () => viewer.close());
viewer.querySelector('.viewer-previous').addEventListener('click', () => showSlide(current - 1));
viewer.querySelector('.viewer-next').addEventListener('click', () => showSlide(current + 1));
viewer.addEventListener('keydown', event => {
  if (event.key === 'Escape') {
    event.preventDefault();
    viewer.close();
  } else if (event.key === 'ArrowLeft') {
    event.preventDefault();
    showSlide(current - 1);
  } else if (event.key === 'ArrowRight') {
    event.preventDefault();
    showSlide(current + 1);
  }
});

updateToggle();
controls.hidden = false;
openViewer.disabled = false;
carousel.querySelector('.carousel-hint').hidden = false;
setInterval(() => {
  if (!paused && !document.hidden && (viewer.open || (!carousel.matches(':hover') && !carousel.contains(document.activeElement)))) {
    showSlide(current + 1);
  }
}, 6000);
