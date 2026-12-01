
// ART OF MOTION — SITE INTERACTIONS

const galleryItems = [...document.querySelectorAll('.gallery-item')];

// EXPANDING SEARCH INTERACTION

const searchButton = document.querySelector('.search-toggle');
const searchHeader = searchButton.closest('.site-header');

const searchControl = document.createElement('div');
searchControl.className = 'search-control';

const searchInput = document.createElement('input');
searchInput.type = 'search';
searchInput.className = 'search-input';
searchInput.placeholder = 'SEARCH THE COLLECTION...';
searchInput.setAttribute('aria-label', 'Search the collection');

searchButton.parentNode.insertBefore(searchControl, searchButton);
searchControl.appendChild(searchInput);
searchControl.appendChild(searchButton);

searchButton.setAttribute('aria-expanded', 'false');

function openSearch() {
  searchControl.classList.add('expanded');
  searchButton.setAttribute('aria-expanded', 'true');

  setTimeout(() => searchInput.focus(), 200);
}

function closeSearch() {
  searchControl.classList.remove('expanded');
  searchButton.setAttribute('aria-expanded', 'false');
  searchInput.value = '';

  galleryItems.forEach(item => {
    item.hidden = false;
  });
}

searchButton.addEventListener('click', () => {
  if (searchControl.classList.contains('expanded')) {
    closeSearch();
  } else {
    openSearch();
  }
});

searchInput.addEventListener('input', () => {
  const query = searchInput.value.toLowerCase().trim();

  galleryItems.forEach(item => {
    const image = item.querySelector('img');
    const searchableText = (
      item.textContent + ' ' + image.alt
    ).toLowerCase();

    item.hidden = !searchableText.includes(query);
  });
});

document.addEventListener('click', event => {
  if (
    searchControl.classList.contains('expanded') &&
    !searchControl.contains(event.target)
  ) {
    closeSearch();
  }
});

document.addEventListener('keydown', event => {
  if (event.key === 'Escape' &&
      searchControl.classList.contains('expanded')) {
    closeSearch();
  }
});

// FULLSCREEN PHOTO VIEWER
const lightbox = document.createElement('div');
lightbox.className = 'lightbox';

lightbox.innerHTML = `
  <button class="lightbox-close" aria-label="Close viewer">×</button>
  <button class="lightbox-prev" aria-label="Previous photo">←</button>
  <div class="lightbox-content">
    <img class="lightbox-image" src="" alt="">
    <p class="lightbox-caption"></p>
  </div>
  <button class="lightbox-next" aria-label="Next photo">→</button>
  <div class="lightbox-counter"></div>
`;

document.body.appendChild(lightbox);

const lightboxImage = lightbox.querySelector('.lightbox-image');
const lightboxCaption = lightbox.querySelector('.lightbox-caption');
const lightboxCounter = lightbox.querySelector('.lightbox-counter');

let currentPhotos = [];
let currentIndex = 0;

function showPhoto(index) {
  if (!currentPhotos.length) return;

  currentIndex = (index + currentPhotos.length) % currentPhotos.length;

  const item = currentPhotos[currentIndex];
  const image = item.querySelector('img');

  lightboxImage.src = image.src;
  lightboxImage.alt = image.alt;
  lightboxCaption.textContent =
    item.querySelector('.gallery-caption')?.textContent || '';
  lightboxCounter.textContent =
    `${String(currentIndex + 1).padStart(2, '0')} / ${String(currentPhotos.length).padStart(2, '0')}`;
}

function openLightbox(item) {
  currentPhotos = galleryItems.filter(photo => !photo.hidden);

  currentIndex = currentPhotos.indexOf(item);

  showPhoto(currentIndex);
  lightbox.classList.add('active');
  document.body.classList.add('lightbox-open');
}

function closeLightbox() {
  lightbox.classList.remove('active');
  document.body.classList.remove('lightbox-open');
}

galleryItems.forEach(item => {
  item.addEventListener('click', () => openLightbox(item));
});

lightbox.querySelector('.lightbox-close')
  .addEventListener('click', closeLightbox);

lightbox.querySelector('.lightbox-prev')
  .addEventListener('click', () => showPhoto(currentIndex - 1));

lightbox.querySelector('.lightbox-next')
  .addEventListener('click', () => showPhoto(currentIndex + 1));

lightbox.addEventListener('click', event => {
  if (event.target === lightbox) closeLightbox();
});

// KEYBOARD CONTROLS
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') {
    closeLightbox();
    document.querySelector('.search-panel')?.remove();
  }

  if (lightbox.classList.contains('active')) {
    if (event.key === 'ArrowRight') showPhoto(currentIndex + 1);
    if (event.key === 'ArrowLeft') showPhoto(currentIndex - 1);
  }
});
// START PAGE AT THE TOP ON REFRESH

if ('scrollRestoration' in history) {
  history.scrollRestoration = 'manual';
}

window.addEventListener('load', () => {
  window.scrollTo(0, 0);
});