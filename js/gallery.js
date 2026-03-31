// gallery.js - Masonry Gallery with Filtering and Lightbox

const galleryData = [];
const categories = ['ss-gates','ms-gates','railings','grills','windows','sheds','custom'];
const categoryLabels = {'ss-gates':'SS Gate','ms-gates':'MS Gate','railings':'Railing','grills':'Grill Design','windows':'Window','sheds':'Shed Work','custom':'Custom Work'};

// Unsplash collection keywords for each category
const unsplashKeywords = {
  'ss-gates': ['steel+gate','stainless+steel+door','metal+gate+design','iron+gate','modern+gate'],
  'ms-gates': ['iron+fence','metal+door','wrought+iron+gate','compound+gate','sliding+gate'],
  'railings': ['steel+railing','balcony+railing','staircase+railing','metal+railing','handrail'],
  'grills': ['window+grill','metal+grill','decorative+iron','security+grill','iron+pattern'],
  'windows': ['steel+window','metal+window+frame','industrial+window','iron+window','casement+window'],
  'sheds': ['steel+shed','metal+roof','industrial+shed','warehouse','factory+building'],
  'custom': ['metal+fabrication','welding','steel+structure','custom+metalwork','iron+art']
};

// Generate 300+ gallery items with varied aspect ratios
function generateGalleryItems() {
  let id = 1;
  // 150 SS gate images
  for(let i = 0; i < 150; i++) {
    const kw = unsplashKeywords['ss-gates'][i % unsplashKeywords['ss-gates'].length];
    const h = [300,350,400,450,500,280,320,380][i % 8];
    galleryData.push({
      id: id++,
      category: 'ss-gates',
      src: `https://source.unsplash.com/600x${h}/?${kw}&sig=${id}`,
      alt: `SS Gate Design ${i+1}`
    });
  }
  // 150 MS gate images
  for(let i = 0; i < 150; i++) {
    const kw = unsplashKeywords['ms-gates'][i % unsplashKeywords['ms-gates'].length];
    const h = [350,300,420,380,450,320,400,280][i % 8];
    galleryData.push({
      id: id++,
      category: 'ms-gates',
      src: `https://source.unsplash.com/600x${h}/?${kw}&sig=${id}`,
      alt: `MS Gate Design ${i+1}`
    });
  }
  // Additional categories: 20 each
  ['railings','grills','windows','sheds','custom'].forEach(cat => {
    for(let i = 0; i < 20; i++) {
      const kw = unsplashKeywords[cat][i % unsplashKeywords[cat].length];
      const h = [320,400,350,380,450,300][i % 6];
      galleryData.push({
        id: id++,
        category: cat,
        src: `https://source.unsplash.com/600x${h}/?${kw}&sig=${id}`,
        alt: `${categoryLabels[cat]} ${i+1}`
      });
    }
  });
}

generateGalleryItems();

// State
let currentFilter = 'all';
let visibleCount = 24; // Show 24 at a time
let lightboxIndex = 0;
let filteredData = [];

const grid = document.getElementById('gallery-grid');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const loadMoreBtn = document.getElementById('load-more');

function getFilteredData() {
  if(currentFilter === 'all') return galleryData;
  return galleryData.filter(item => item.category === currentFilter);
}

function renderGallery() {
  filteredData = getFilteredData();
  const toShow = filteredData.slice(0, visibleCount);
  
  grid.innerHTML = '';
  toShow.forEach((item, idx) => {
    const div = document.createElement('div');
    div.className = 'gallery-item gallery-img-wrap fade-up';
    div.setAttribute('data-category', item.category);
    div.setAttribute('data-index', idx);
    div.innerHTML = `
      <img src="${item.src}" alt="${item.alt}" loading="lazy">
      <div class="gallery-overlay">
        <span class="gallery-tag">${categoryLabels[item.category]}</span>
        <span class="gallery-cta">View Project →</span>
      </div>
    `;
    div.addEventListener('click', () => openLightbox(idx));
    grid.appendChild(div);
  });

  // Show/hide load more
  if(visibleCount >= filteredData.length) {
    loadMoreBtn.style.display = 'none';
  } else {
    loadMoreBtn.style.display = 'block';
  }

  // Re-init scroll animations for new elements
  if(typeof ScrollTrigger !== 'undefined') {
    ScrollTrigger.refresh();
  }
}

// Filter buttons
document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentFilter = btn.dataset.filter;
    visibleCount = 24;
    renderGallery();
  });
});

// Load More
if(loadMoreBtn) {
  loadMoreBtn.addEventListener('click', () => {
    visibleCount += 24;
    renderGallery();
  });
}

// Lightbox
function openLightbox(idx) {
  lightboxIndex = idx;
  lightboxImg.src = filteredData[idx].src;
  lightbox.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  lightbox.classList.remove('active');
  document.body.style.overflow = '';
}

document.getElementById('lightbox-close').addEventListener('click', closeLightbox);
lightbox.addEventListener('click', (e) => { if(e.target === lightbox) closeLightbox(); });

document.getElementById('lightbox-prev').addEventListener('click', (e) => {
  e.stopPropagation();
  lightboxIndex = (lightboxIndex - 1 + filteredData.length) % filteredData.length;
  lightboxImg.src = filteredData[lightboxIndex].src;
});

document.getElementById('lightbox-next').addEventListener('click', (e) => {
  e.stopPropagation();
  lightboxIndex = (lightboxIndex + 1) % filteredData.length;
  lightboxImg.src = filteredData[lightboxIndex].src;
});

// Keyboard navigation
document.addEventListener('keydown', (e) => {
  if(!lightbox.classList.contains('active')) return;
  if(e.key === 'Escape') closeLightbox();
  if(e.key === 'ArrowLeft') { lightboxIndex = (lightboxIndex - 1 + filteredData.length) % filteredData.length; lightboxImg.src = filteredData[lightboxIndex].src; }
  if(e.key === 'ArrowRight') { lightboxIndex = (lightboxIndex + 1) % filteredData.length; lightboxImg.src = filteredData[lightboxIndex].src; }
});

// Initial render
renderGallery();
