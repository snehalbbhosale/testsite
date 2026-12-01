import { createOptimizedPicture } from '../../scripts/aem.js';

export default function decorate(block) {
  // Build slide list
  const ul = document.createElement('ul');
  ul.classList.add('carousel-slides');

  [...block.children].forEach((row) => {
    const li = document.createElement('li');
    li.classList.add('carousel-slide');
    const [imageDiv, bodyDiv] = [...row.children];
    if (imageDiv) { imageDiv.classList.add('carousel-slide-image'); li.append(imageDiv); }
    if (bodyDiv) {
      bodyDiv.classList.add('carousel-slide-body');
      const labelP = bodyDiv.querySelector('p:first-child strong');
      if (labelP) labelP.closest('p').classList.add('carousel-label');
      const ctaP = [...bodyDiv.querySelectorAll('p')].find((p) => p.querySelector('a'));
      if (ctaP) ctaP.classList.add('carousel-cta');
      li.append(bodyDiv);
    }
    ul.append(li);
  });

  ul.querySelectorAll('picture > img').forEach((img) => {
    img.closest('picture').replaceWith(createOptimizedPicture(img.src, img.alt, false, [{ width: '750' }]));
  });

  const slides = [...ul.children];
  const total = slides.length;

  // Nav buttons
  const prevBtn = document.createElement('button');
  prevBtn.classList.add('carousel-nav', 'carousel-nav-prev');
  prevBtn.setAttribute('aria-label', 'Previous');
  prevBtn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"/></svg>';

  const nextBtn = document.createElement('button');
  nextBtn.classList.add('carousel-nav', 'carousel-nav-next');
  nextBtn.setAttribute('aria-label', 'Next');
  nextBtn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>';

  // Dots container
  const dotsList = document.createElement('ul');
  dotsList.classList.add('slick-dots');

  const track = document.createElement('div');
  track.classList.add('carousel-track');
  track.append(ul);

  block.replaceChildren(prevBtn, track, nextBtn, dotsList);

  // --- Page-based navigation ---
  let currentPage = 0;
  let dotItems = [];

  const getPerPage = () => {
    if (window.innerWidth >= 900) return 3;
    if (window.innerWidth >= 600) return 2;
    return 1;
  };

  const totalPages = () => Math.ceil(total / getPerPage());

  const updateDots = () => {
    dotItems.forEach((li, i) => li.classList.toggle('slick-active', i === currentPage));
    prevBtn.disabled = currentPage === 0;
    nextBtn.disabled = currentPage >= totalPages() - 1;
  };

  const scrollToPage = (page) => {
    currentPage = Math.max(0, Math.min(page, totalPages() - 1));
    const slideIndex = currentPage * getPerPage();
    const target = slides[slideIndex];
    if (target) ul.scrollTo({ left: target.offsetLeft - ul.offsetLeft, behavior: 'smooth' });
    updateDots();
  };

  const rebuildDots = () => {
    const pages = totalPages();
    dotsList.innerHTML = '';
    dotItems = [];
    for (let i = 0; i < pages; i += 1) {
      const li = document.createElement('li');
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.setAttribute('aria-label', `Go to slide group ${i + 1}`);
      const icon = document.createElement('span');
      icon.classList.add('slick-dot-icon');
      btn.append(icon);
      li.append(btn);
      btn.addEventListener('click', () => scrollToPage(i));
      dotsList.append(li);
      dotItems.push(li);
    }
    updateDots();
  };

  prevBtn.addEventListener('click', () => scrollToPage(currentPage - 1));
  nextBtn.addEventListener('click', () => scrollToPage(currentPage + 1));

  // Sync dot on manual swipe
  ul.addEventListener('scroll', () => {
    const perPage = getPerPage();
    const slideW = (slides[0]?.offsetWidth || 1) + (parseInt(getComputedStyle(ul).gap, 10) || 0);
    currentPage = Math.round(ul.scrollLeft / (slideW * perPage));
    updateDots();
  }, { passive: true });

  window.addEventListener('resize', () => {
    rebuildDots();
    scrollToPage(0);
  });

  setTimeout(rebuildDots, 100);
}
