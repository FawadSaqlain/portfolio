// --- Dynamic Certifications Rendering ---
function renderAwardItems(containerId, items, detailType) {
  const container = document.getElementById(containerId);
  if (!container) return;
  container.innerHTML = items.map(item => `
    <div class="col-lg-4 col-md-6 award-item ${detailType}-item" data-category="${item.category || ''}" data-aos="fade-up">
      <article class="award-card h-100">
        <div class="award-image">
          ${item.images && item.images.length ? buildLazyImage(item.images[0], `${item.title} ${detailType === 'achievement' ? 'award' : 'certificate'}`) : `<div class="lazy-image-wrapper d-flex align-items-center justify-content-center"><span class="text-muted">${detailType === 'achievement' ? 'Achievement' : 'Certificate'} image unavailable</span></div>`}
        </div>
        <div class="award-card-body">
          <span class="award-category">${detailType === 'achievement' ? 'Award & recognition' : item.category}</span>
          <h3>${item.title}</h3>
          <p>${item.description}</p>
          <a class="award-detail-link" href="certification-details.html?type=${detailType}&id=${item.id}" aria-label="View details for ${item.title}">
            View details<i class="bi bi-arrow-up-right" aria-hidden="true"></i>
          </a>
        </div>
      </article>
    </div>`).join('');
  observeLazyImages(container);
}

function renderCertifications() {
  if (!window.certificationsData) return;
  renderAwardItems('certifications-content', window.certificationsData, 'certification');
  const filters = document.getElementById('certifications-filters');
  const container = document.getElementById('certifications-content');
  if (!filters || !container) return;

  const categories = [...new Set(window.certificationsData.map(item => item.category).filter(Boolean))];
  filters.innerHTML = ['All', ...categories].map((category, index) => `
    <button type="button" class="award-filter${index === 0 ? ' is-active' : ''}" data-category="${index === 0 ? '*' : category}" aria-pressed="${index === 0}">
      ${category === 'Experience' ? 'Internships' : category}
    </button>`).join('');

  filters.addEventListener('click', event => {
    const button = event.target.closest('.award-filter');
    if (!button) return;
    filters.querySelectorAll('.award-filter').forEach(filter => {
      const active = filter === button;
      filter.classList.toggle('is-active', active);
      filter.setAttribute('aria-pressed', String(active));
    });
    container.querySelectorAll('.award-item').forEach(card => {
      card.hidden = button.dataset.category !== '*' && card.dataset.category !== button.dataset.category;
    });
  });
}

function renderAchievements() {
  if (!window.achievementsData) return;
  renderAwardItems('achievements-content', window.achievementsData, 'achievement');
}

const LAZY_PLACEHOLDER = 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///ywAAAAAAQABAAACAUwAOw==';

const lazyImageObserver = ('IntersectionObserver' in window) ? new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const img = entry.target;
    const src = img.getAttribute('data-src');
    if (!src) return;

    img.addEventListener('load', () => {
      const wrapper = img.closest('.lazy-image-wrapper');
      if (wrapper) wrapper.classList.add('loaded');
      if (portfolioIsotope && typeof portfolioIsotope.layout === 'function') {
        portfolioIsotope.layout();
      }
    }, { once: true });

    img.addEventListener('error', () => {
      const wrapper = img.closest('.lazy-image-wrapper');
      if (wrapper) wrapper.classList.add('loaded');
      if (portfolioIsotope && typeof portfolioIsotope.layout === 'function') {
        portfolioIsotope.layout();
      }
    }, { once: true });

    img.src = src;
    img.removeAttribute('data-src');
    observer.unobserve(img);
  });
}, {
  rootMargin: '400px 0px',
  threshold: 0.01
}) : null;

function buildLazyImage(src, alt = '', extraClasses = '') {
  return `<div class="lazy-image-wrapper">
    <img src="${LAZY_PLACEHOLDER}" data-src="${src}" class="img-fluid lazy-load ${extraClasses}" alt="${alt}" loading="lazy" decoding="async" onerror="this.onerror=null;this.src='https://placehold.co/400x300?text=Image+Not+Found'; this.closest('.lazy-image-wrapper')?.classList.add('loaded');">
  </div>`;
}

function observeLazyImages(root = document) {
  const images = root.querySelectorAll('img[data-src]');
  images.forEach((img) => {
    if (lazyImageObserver) {
      lazyImageObserver.observe(img);
    } else {
      const src = img.getAttribute('data-src');
      if (src) {
        img.src = src;
        img.removeAttribute('data-src');
      }
    }
  });
}

// --- Dynamic Certification Details Loader ---
function loadCertificationDetails() {
  const id = parseInt(getQueryParam('id'));
  const detailType = getQueryParam('type') === 'achievement' ? 'achievement' : 'certification';
  const items = detailType === 'achievement' ? window.achievementsData : window.certificationsData;
  if (!id || !items) return;
  const data = items.find(item => item.id === id);
  if (!data) return;
  const detailLabel = detailType === 'achievement' ? 'Achievement' : 'Certification';
  const pageTitle = document.querySelector('.page-title h1');
  const breadcrumb = document.querySelector('.breadcrumbs .current');
  if (pageTitle) pageTitle.textContent = data.title;
  if (breadcrumb) breadcrumb.textContent = data.title;
  document.title = `${data.title} | M. Fawad Saqlain`;
  // Slides
  const sliderContainer = document.querySelector('.certification-details-slider');
  const slider = document.querySelector('.certification-details-slider .swiper-wrapper');
  if (slider && sliderContainer) {
    let images = data.images;
    if (!images.length) {
      sliderContainer.classList.remove('init-swiper');
      slider.innerHTML = '<div class="swiper-slide"><div class="lazy-image-wrapper d-flex align-items-center justify-content-center"><span class="text-muted">Certificate image unavailable</span></div></div>';
      const pagination = sliderContainer.querySelector('.swiper-pagination');
      if (pagination) pagination.style.display = 'none';
    }
    // If only one image, disable swiper and show single image
    else if (images.length === 1) {
      sliderContainer.classList.remove('init-swiper');
      slider.innerHTML = `<div class="swiper-slide">${buildLazyImage(images[0], `${data.title} ${detailType} image`)}</div>`;
      // Hide pagination
      const pagination = sliderContainer.querySelector('.swiper-pagination');
      if (pagination) pagination.style.display = 'none';
      observeLazyImages(slider);
    } else {
      sliderContainer.classList.add('init-swiper');
      slider.innerHTML = images.map((img, index) => `<div class="swiper-slide">${buildLazyImage(img, `${data.title} ${detailType} image ${index + 1}`)}</div>`).join('');
      // Show pagination
      const pagination = sliderContainer.querySelector('.swiper-pagination');
      if (pagination) pagination.style.display = 'block';
      observeLazyImages(slider);
    }
  }
  // Info
  const infoDiv = document.getElementById('certification-info');
  if (infoDiv) {
    infoDiv.innerHTML = `<h3>${detailLabel} Information</h3><ul><li><strong>Title</strong>: ${data.title}</li></ul>`;
  }
  // Description
  const descDiv = document.getElementById('certification-description');
  if (descDiv) {
    descDiv.innerHTML = `<h2>${data.title}</h2><p>${data.details}</p>`;
  }
}
// --- Dynamic Portfolio Rendering ---
// --- Isotope instance holder ---
let portfolioIsotope = null;

// --- Dynamic Portfolio Rendering with Isotope re-init ---
function renderPortfolio() {
  if (!window.portfolioData) return;
  const container = document.getElementById('portfolio-content');
  if (!container) return;
  let html = '';
  const categoryFilters = {
    'web app': 'filter-web-app',
    'mobile app': 'filter-mobile-app',
    'machine learning': 'filter-machine-learning',
    'data analysis': 'filter-data-analysis',
    'data visualization': 'filter-data-analysis',
    'data science': 'filter-data-science',
    'ai': 'filter-ai',
    'generative ai': 'filter-ai',
    'cybersecurity': 'filter-cybersecurity',
    'networking': 'filter-networking'
  };
  window.portfolioData.forEach(item => {
    const categoryTokens = (item.category || '').split(',').map(category => category.trim().toLowerCase());
    const filterClasses = new Set(categoryTokens.map(category => categoryFilters[category]).filter(Boolean));
    if ((item.client || '').toLowerCase().includes('final year')) filterClasses.add('filter-final-year');
    const filterClass = [...filterClasses].map(category => ` ${category}`).join('');
    const projectLinks = [
      `<a class="project-card-link" href="portfolio-details.html?id=${item.id}"><i class="bi bi-arrow-up-right" aria-hidden="true"></i><span>Project details</span></a>`,
      item.url ? `<a class="project-card-link project-external-link" href="${item.url}" target="_blank" rel="noopener noreferrer"><i class="bi bi-github" aria-hidden="true"></i><span>Source code</span></a>` : '',
      item.liveUrl ? `<a class="project-card-link project-external-link" href="${item.liveUrl}" target="_blank" rel="noopener noreferrer"><i class="bi bi-box-arrow-up-right" aria-hidden="true"></i><span>Live demo</span></a>` : ''
    ].filter(Boolean).join('');
    html += `<div class="col-lg-4 col-md-6 portfolio-item isotope-item${filterClass}">
      <article class="portfolio-content project-card h-100">
        ${item.images && item.images.length ? buildLazyImage(item.images[0], item.title) : '<div class="lazy-image-wrapper d-flex align-items-center justify-content-center"><span class="text-muted">Project image unavailable</span></div>'}
        <div class="project-card-body">
          <span class="project-category">${item.category.split(',')[0]}</span>
          <h3>${item.title}</h3>
          <p>${item.description}</p>
          <div class="project-card-links">${projectLinks}</div>
        </div>
      </article>
    </div>`;
  });
  container.innerHTML = html;
  observeLazyImages(container);

  // --- Isotope initialization immediately, then relayout on image load ---
  const isotopeLayout = container.closest('.isotope-layout');
  if (!isotopeLayout) return;
  const isotopeContainer = isotopeLayout.querySelector('.isotope-container');
  if (!isotopeContainer) return;

  if (portfolioIsotope && typeof portfolioIsotope.destroy === 'function') {
    portfolioIsotope.destroy();
    portfolioIsotope = null;
  }

  portfolioIsotope = new Isotope(isotopeContainer, {
    itemSelector: '.isotope-item',
    layoutMode: isotopeLayout.getAttribute('data-layout') ?? 'masonry',
    filter: isotopeLayout.getAttribute('data-default-filter') ?? '*',
    sortBy: isotopeLayout.getAttribute('data-sort') ?? 'original-order'
  });

  imagesLoaded(isotopeContainer, function() {
    if (portfolioIsotope && typeof portfolioIsotope.layout === 'function') {
      portfolioIsotope.layout();
    }
  });

  isotopeLayout.querySelectorAll('.isotope-filters li').forEach(function(filters) {
  const applyFilter = function() {
    const activeFilter = isotopeLayout.querySelector('.isotope-filters .filter-active');
    activeFilter?.classList.remove('filter-active');
    activeFilter?.setAttribute('aria-pressed', 'false');
    this.classList.add('filter-active');
    this.setAttribute('aria-pressed', 'true');
    portfolioIsotope.arrange({ filter: this.getAttribute('data-filter') });
    if (typeof aosInit === 'function') aosInit();
  };
  filters.addEventListener('click', applyFilter, false);
  filters.addEventListener('keydown', event => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      applyFilter.call(filters);
    }
  });
  });
}

// --- Dynamic Services Rendering ---
function renderServices() {
  if (!window.serviceData) return;
  const container = document.getElementById('services-content');
  if (!container) return;
  container.innerHTML = window.serviceData.map((item, idx) => `
    <div class="col-lg-6 col-md-6 service-item" data-aos="fade-up" data-aos-delay="${100 + idx * 100}">
      <article class="service-card h-100">
        <div class="service-card-image">
          ${buildLazyImage(item.image, `${item.name} project illustration`)}
          <span class="service-card-icon" aria-hidden="true"><i class="bi ${item.icon}"></i></span>
        </div>
        <div class="service-card-body">
          <h3><a href="service-details.html?id=${item.id}">${item.name}</a></h3>
          <p>${item.short}</p>
          <ul class="service-feature-list">${item.features.map(feature => `<li><i class="bi bi-check2" aria-hidden="true"></i>${feature}</li>`).join('')}</ul>
          <a class="service-detail-link" href="service-details.html?id=${item.id}">Explore this area<i class="bi bi-arrow-right" aria-hidden="true"></i></a>
        </div>
      </article>
    </div>`).join('');
  observeLazyImages(container);
}
/**
* Template Name: iPortfolio
* Template URL: https://bootstrapmade.com/iportfolio-bootstrap-portfolio-websites-template/
* Updated: Jun 29 2024 with Bootstrap v5.3.3
* Author: BootstrapMade.com
* License: https://bootstrapmade.com/license/
*/

// --- Dynamic Detail Page Loader ---
function getQueryParam(param) {
  const urlParams = new URLSearchParams(window.location.search);
  return urlParams.get(param);
}

function loadPortfolioDetails() {
  const id = parseInt(getQueryParam('id'));
  if (!id || !window.portfolioData) return;
  const data = window.portfolioData.find(item => item.id === id);
  if (!data) return;
  const pageTitle = document.querySelector('.page-title h1');
  const breadcrumb = document.querySelector('.breadcrumbs .current');
  if (pageTitle) pageTitle.textContent = data.title;
  if (breadcrumb) breadcrumb.textContent = data.title;
  document.title = `${data.title} | M. Fawad Saqlain`;
  // Slides
  // Find the .swiper-wrapper inside .portfolio-details-slider
  const sliderContainer = document.querySelector('.portfolio-details-slider');
  const slider = document.querySelector('.portfolio-details-slider .swiper-wrapper');
  if (slider && sliderContainer) {
    let images = data.images;
    if (!images.length) {
      sliderContainer.classList.remove('init-swiper');
      slider.innerHTML = '<div class="swiper-slide"><div class="lazy-image-wrapper d-flex align-items-center justify-content-center"><span class="text-muted">Project image unavailable</span></div></div>';
      const pagination = sliderContainer.querySelector('.swiper-pagination');
      if (pagination) pagination.style.display = 'none';
    }
    // If only one image, disable swiper and show single image
    else if (images.length === 1) {
      sliderContainer.classList.remove('init-swiper');
      slider.innerHTML = `<div class="swiper-slide">${buildLazyImage(images[0], `${data.title} project image`)}</div>`;
      // Hide pagination
      const pagination = sliderContainer.querySelector('.swiper-pagination');
      if (pagination) pagination.style.display = 'none';
      observeLazyImages(slider);
    } else {
      sliderContainer.classList.add('init-swiper');
      slider.innerHTML = images.map((img, index) => `<div class="swiper-slide">${buildLazyImage(img, `${data.title} project image ${index + 1}`)}</div>`).join('');
      // Show pagination
      const pagination = sliderContainer.querySelector('.swiper-pagination');
      if (pagination) pagination.style.display = 'block';
      observeLazyImages(slider);
    }
  }
  // Info
  const infoDiv = document.getElementById('portfolio-info');
  if (infoDiv) {
    const links = [];
    if (data.url) links.push(`<a href="${data.url}" target="_blank" rel="noopener noreferrer">GitHub Repository</a>`);
    if (data.liveUrl) links.push(`<a href="${data.liveUrl}" target="_blank" rel="noopener noreferrer">Live Demo</a>`);
    infoDiv.innerHTML = `<h3>Project information</h3><ul><li><strong>Category</strong>: ${data.category}</li><li><strong>Client</strong>: ${data.client}</li><li><strong>Project date</strong>: ${data.date}</li><li><strong>Project links</strong>: ${links.length ? links.join(' | ') : 'No public links currently provided'}</li></ul>`;
  }
  // Description
  const descDiv = document.getElementById('portfolio-description');
  if (descDiv) {
    descDiv.innerHTML = `<h2>${data.title}</h2><p>${data.details}</p>`;
  }
}

function loadServiceDetails() {
  const id = parseInt(getQueryParam('id'));
  if (!id) {
    console.warn('[ServiceDetails] No id in query param');
    return;
  }
  if (!window.serviceData) {
    console.warn('[ServiceDetails] window.serviceData is not defined');
    return;
  }
  const data = window.serviceData.find(item => item.id === id);
  if (!data) {
    console.warn('[ServiceDetails] No service found for id', id);
    return;
  }
  // Services list (optional: highlight current)
  const listDiv = document.getElementById('services-list');
  if (listDiv) {
    listDiv.innerHTML = window.serviceData.map(item => `<a href=\"service-details.html?id=${item.id}\"${item.id===id?' class=\"active\"':''}>${item.name}</a>`).join('');
  }
  // Short
  const shortDiv = document.getElementById('service-short');
  if (shortDiv) {
    shortDiv.textContent = data.short;
  }
  // Details
  const detailsDiv = document.getElementById('service-details-text');
  if (detailsDiv) {
    detailsDiv.textContent = data.details;
  }
  // Image
  const img = document.getElementById('service-image');
  if (img) {
    img.src = data.image;
    img.loading = 'lazy';
    img.decoding = 'async';
    img.alt = `${data.name} illustration`;
  }
  // Title
  const title = document.getElementById('service-title');
  if (title) {
    title.textContent = data.name;
  }
  const pageTitle = document.querySelector('.page-title h1');
  const breadcrumb = document.querySelector('.breadcrumbs .current');
  if (pageTitle) pageTitle.textContent = data.name;
  if (breadcrumb) breadcrumb.textContent = data.name;
  document.title = `${data.name} | M. Fawad Saqlain`;
  // More
  const more = document.getElementById('service-more');
  if (more) {
    more.textContent = data.more;
  }
  // Features
  const features = document.getElementById('service-features');
  if (features) {
    features.innerHTML = data.features.map(f => `<li><i class=\"bi bi-check-circle\"></i> <span>${f}</span></li>`).join('');
  }
}


// --- Dynamic Rendering Functions ---
function renderSkills() {
  if (!Array.isArray(window.skillsData)) return;
  const container = document.getElementById('skills-content');
  if (!container) return;
  container.innerHTML = window.skillsData.map(category => {
    const skills = Array.isArray(category.skills) ? category.skills : [];
    const meters = skills.filter(skill => Number.isFinite(skill.value));
    const chips = skills.filter(skill => !Number.isFinite(skill.value));

    return `<div class="col-md-6 col-xl-4">
      <article class="skill-category-card">
        <div class="skill-category-heading">
          <span class="skill-category-icon" aria-hidden="true"><i class="bi ${category.icon}"></i></span>
          <div>
            <h3>${category.title}</h3>
            <p>${category.description}</p>
          </div>
        </div>
        ${meters.length ? `<div class="skill-meters">
          ${meters.map(skill => `<div class="skill-meter">
            <div class="skill-meter-label"><span>${skill.name}</span><span>${skill.value}%</span></div>
            <div class="skill-meter-track">
              <div class="progress-bar" role="progressbar" aria-label="${skill.name} proficiency" aria-valuenow="${skill.value}" aria-valuemin="0" aria-valuemax="100"></div>
            </div>
          </div>`).join('')}
        </div>` : ''}
        ${chips.length ? `<ul class="skill-chips" aria-label="${category.title} skills">
          ${chips.map(skill => `<li>${skill.name}</li>`).join('')}
        </ul>` : ''}
      </article>
    </div>`;
  }).join('');
}

function renderResume() {
  if (!window.resumeData) return;
  const downloadActions = document.getElementById('resume-download-actions');
  if (downloadActions && window.resumeData.downloads) {
    const { general, tailored = [] } = window.resumeData.downloads;
    downloadActions.innerHTML = `
      <a class="resume-main-download" href="${general.href}" download="${general.download}">
        <i class="bi bi-download" aria-hidden="true"></i>
        <span>${general.label}</span>
      </a>
      ${tailored.length ? `<details class="resume-tailored-downloads">
        <summary>Other CV versions</summary>
        <ul>${tailored.map(cv => `<li><a href="${cv.href}" download="${cv.download}">${cv.label}</a></li>`).join('')}</ul>
      </details>` : ''}`;
  }
  const container = document.getElementById('resume-content');
  if (!container) return;
  const contactMarkup = window.resumeData.summary.contact.map(item => {
    const isEmail = item.includes('@');
    const isPhone = /^\+?[\d\s()-]+$/.test(item);
    const icon = isEmail ? 'bi-envelope' : isPhone ? 'bi-telephone' : 'bi-geo-alt';
    const href = isEmail ? `mailto:${item}` : isPhone ? `tel:${item.replace(/[^\d+]/g, '')}` : '';
    const content = href
      ? `<a href="${href}">${item}</a>`
      : `<span>${item}</span>`;
    return `<li><i class="bi ${icon}" aria-hidden="true"></i>${content}</li>`;
  }).join('');

  const timelineMarkup = (entries, title, icon, getHeading, getSubheading) => `
    <section class="resume-group">
      <h3 class="resume-group-title"><i class="bi ${icon}" aria-hidden="true"></i>${title}</h3>
      <div class="resume-timeline">
        ${entries.map(entry => `
          <article class="resume-timeline-item">
            <div class="resume-timeline-heading">
              <h4>${getHeading(entry)}</h4>
              <span class="resume-date">${entry.years}</span>
            </div>
            <p class="resume-timeline-subheading">${getSubheading(entry)}</p>
            <p>${entry.details}</p>
            ${entry.document ? `
              <a class="resume-document-link" href="${entry.document.href}" download="${entry.document.download}">
                <i class="bi bi-file-earmark-pdf" aria-hidden="true"></i>
                <span>${entry.document.label}</span>
              </a>` : ''}
          </article>`).join('')}
      </div>
    </section>`;

  const projectsMarkup = window.resumeData.projects.map(proj => `
    <article class="resume-project-card">
      <h4>${proj.title}</h4>
      <ul class="resume-tech-list">
        ${proj.tech.split(', ').map(tech => `<li>${tech}</li>`).join('')}
      </ul>
      <ul class="resume-project-details">
        ${proj.details.map(detail => `<li>${detail}</li>`).join('')}
      </ul>
    </article>`).join('');

  container.innerHTML = `
    <div class="col-lg-4" data-aos="fade-up" data-aos-delay="100">
      <div class="resume-profile-card">
        <span class="resume-eyebrow">Professional profile</span>
        <h3>${window.resumeData.summary.name}</h3>
        <p>${window.resumeData.summary.description}</p>
        <ul class="resume-contact-list">${contactMarkup}</ul>
      </div>
      ${timelineMarkup(
        window.resumeData.experience || [],
        'Experience',
        'bi-briefcase',
        entry => entry.role,
        entry => entry.organization
      )}
      ${timelineMarkup(
        window.resumeData.education,
        'Education',
        'bi-mortarboard',
        entry => entry.degree,
        entry => entry.school
      )}
    </div>
    <div class="col-lg-8" data-aos="fade-up" data-aos-delay="200">
      <section class="resume-group resume-projects">
        <h3 class="resume-group-title"><i class="bi bi-kanban" aria-hidden="true"></i>Selected Projects</h3>
        <div class="resume-project-list">${projectsMarkup}</div>
        <a class="resume-projects-link" href="#portfolio">Explore all projects<i class="bi bi-arrow-right" aria-hidden="true"></i></a>
      </section>
    </div>`;
}


document.addEventListener('DOMContentLoaded', function() {
  if (document.body.classList.contains('portfolio-details-page')) {
    loadPortfolioDetails();
  }
  if (document.body.classList.contains('service-details-page')) {
    loadServiceDetails();
  }
  if (document.body.classList.contains('certification-details-page')) {
    loadCertificationDetails();
  }
  // Render dynamic homepage sections
  renderSkills();
  renderResume();
  renderPortfolio();
  renderServices();
  renderCertifications();
  renderAchievements();
});

(function() {
  "use strict";

  /**
   * Header toggle
   */
  const headerToggleBtn = document.querySelector('.header-toggle');
  const header = document.querySelector('#header');

  function headerToggle() {
    if (!header || !headerToggleBtn) return;
    const isExpanded = headerToggleBtn.getAttribute('aria-expanded') === 'true';
    header.classList.toggle('header-show', !isExpanded);
    headerToggleBtn.classList.toggle('bi-list', isExpanded);
    headerToggleBtn.classList.toggle('bi-x', !isExpanded);
    headerToggleBtn.setAttribute('aria-expanded', String(!isExpanded));
    headerToggleBtn.setAttribute('aria-label', isExpanded ? 'Open navigation' : 'Close navigation');
  }
  if (headerToggleBtn) headerToggleBtn.addEventListener('click', headerToggle);

  /**
   * Hide mobile nav on same-page/hash links
   */
  document.querySelectorAll('#navmenu a').forEach(navmenu => {
    navmenu.addEventListener('click', () => {
      if (document.querySelector('.header-show')) {
        headerToggle();
      }
    });

  });

  /**
   * Toggle mobile nav dropdowns
   */
  document.querySelectorAll('.navmenu .toggle-dropdown').forEach(navmenu => {
    navmenu.addEventListener('click', function(e) {
      e.preventDefault();
      this.parentNode.classList.toggle('active');
      this.parentNode.nextElementSibling.classList.toggle('dropdown-active');
      e.stopImmediatePropagation();
    });
  });

  /**
   * Preloader
   */
  const preloader = document.querySelector('#preloader');
  if (preloader) {
    window.addEventListener('load', () => {
      preloader.remove();
    });
  }

  /**
   * Scroll top button
   */
  let scrollTop = document.querySelector('.scroll-top');

  function toggleScrollTop() {
    if (scrollTop) {
      window.scrollY > 100 ? scrollTop.classList.add('active') : scrollTop.classList.remove('active');
    }
  }
  if (scrollTop) {
    scrollTop.addEventListener('click', (e) => {
      e.preventDefault();
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  window.addEventListener('load', toggleScrollTop);
  document.addEventListener('scroll', toggleScrollTop);

  /**
   * Animation on scroll function and init
   */
  function aosInit() {
    AOS.init({
      duration: 600,
      easing: 'ease-in-out',
      once: true,
      mirror: false
    });
  }
  window.addEventListener('load', aosInit);

  /**
   * Init typed.js
   */
  const selectTyped = document.querySelector('.typed');
  if (selectTyped) {
    let typed_strings = selectTyped.getAttribute('data-typed-items');
    typed_strings = typed_strings.split(',');
    new Typed('.typed', {
      strings: typed_strings,
      loop: true,
      typeSpeed: 100,
      backSpeed: 50,
      backDelay: 2000
    });
  }

  /**
   * Initiate Pure Counter
   */
  new PureCounter();

  /**
   * Animate the skills items on reveal
   */
  let skillsAnimation = document.querySelectorAll('.skills-animation');
  skillsAnimation.forEach((item) => {
    new Waypoint({
      element: item,
      offset: '80%',
      handler: function(direction) {
        let progress = item.querySelectorAll('.skill-meter .progress-bar');
        progress.forEach(el => {
          el.style.width = el.getAttribute('aria-valuenow') + '%';
        });
      }
    });
  });

  /**
   * Initiate glightbox
   */
  const glightbox = GLightbox({
    selector: '.glightbox'
  });

  /**
   * Init swiper sliders
   */
  function initSwiper() {
    document.querySelectorAll(".init-swiper").forEach(function(swiperElement) {
      let config = JSON.parse(
        swiperElement.querySelector(".swiper-config").innerHTML.trim()
      );

      if (swiperElement.classList.contains("swiper-tab")) {
        initSwiperWithCustomPagination(swiperElement, config);
      } else {
        new Swiper(swiperElement, config);
      }
    });
  }

  window.addEventListener("load", initSwiper);

  /**
   * Correct scrolling position upon page load for URLs containing hash links.
   */
  window.addEventListener('load', function(e) {
    if (window.location.hash) {
      if (document.querySelector(window.location.hash)) {
        setTimeout(() => {
          let section = document.querySelector(window.location.hash);
          let scrollMarginTop = getComputedStyle(section).scrollMarginTop;
          window.scrollTo({
            top: section.offsetTop - parseInt(scrollMarginTop),
            behavior: 'smooth'
          });
        }, 100);
      }
    }
  });

  /**
   * Navmenu Scrollspy
   */
  let navmenulinks = document.querySelectorAll('.navmenu a');

  function navmenuScrollspy() {
    navmenulinks.forEach(navmenulink => {
      if (!navmenulink.hash) return;
      let section = document.querySelector(navmenulink.hash);
      if (!section) return;
      let position = window.scrollY + 200;
      if (position >= section.offsetTop && position <= (section.offsetTop + section.offsetHeight)) {
        document.querySelectorAll('.navmenu a.active').forEach(link => link.classList.remove('active'));
        navmenulink.classList.add('active');
      } else {
        navmenulink.classList.remove('active');
      }
    })
  }
  window.addEventListener('load', navmenuScrollspy);
  document.addEventListener('scroll', navmenuScrollspy);

})();