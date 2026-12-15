(function (global) {
  'use strict';

  function initHeroSlider() {
    const slides = Array.from(document.querySelectorAll('.hero-slide'));
    const dots = Array.from(document.querySelectorAll('.hero-dot'));
    if (slides.length <= 1) return;

    let activeIndex = 0;
    let timer = null;

    function showSlide(index) {
      activeIndex = (index + slides.length) % slides.length;
      slides.forEach(function (slide, idx) {
        slide.classList.toggle('is-active', idx === activeIndex);
      });
      dots.forEach(function (dot, idx) {
        dot.classList.toggle('is-active', idx === activeIndex);
      });
    }

    function startAutoplay() {
      clearInterval(timer);
      timer = setInterval(function () {
        showSlide(activeIndex + 1);
      }, 5500);
    }

    dots.forEach(function (dot, idx) {
      dot.addEventListener('click', function () {
        showSlide(idx);
        startAutoplay();
      });
    });

    startAutoplay();
  }

  function renderAgeStrip() {
    const mount = document.getElementById('age-strip');
    if (!mount) return;
    mount.innerHTML = global.TaffyData.AGE_GROUPS.map(function (age) {
      return (
        '<a href="collections.html?age=' + encodeURIComponent(age.id) + '" class="age-tile">' +
        '  <strong>' + age.label + '</strong>' +
        '  <span>' + age.hint + '</span>' +
        '</a>'
      );
    }).join('');
  }

  function renderCategories() {
    const mount = document.getElementById('category-grid');
    if (!mount) return;
    mount.innerHTML = global.TaffyData.CATEGORIES.map(function (cat) {
      const targetUrl =
        cat.slug === 'Boys'
          ? 'collections.html?gender=Boys'
          : 'collections.html?category=' + encodeURIComponent(cat.slug);
      return (
        '<a href="' + targetUrl + '" class="category-card">' +
        '  <img src="' + cat.image + '" alt="' + cat.title + '" loading="lazy">' +
        '  <div class="category-overlay">' +
        '    <div>' +
        '      <h3>' + cat.title + '</h3>' +
        '      <span>' + cat.subtitle + '</span>' +
        '    </div>' +
        '    <span>&rarr;</span>' +
        '  </div>' +
        '</a>'
      );
    }).join('');
  }

  function renderNewArrivals() {
    const mount = document.getElementById('new-arrivals-grid');
    if (!mount) return;
    const arrivals = global.TaffyData.PRODUCTS.filter(function (p) {
      return p.isNew;
    }).slice(0, 4);
    mount.innerHTML = arrivals.map(global.TaffyProductCard.render).join('');
  }

  function renderTrends() {
    const mount = document.getElementById('trend-grid');
    if (!mount) return;
    mount.innerHTML = global.TaffyData.TRENDS.map(function (trend) {
      return (
        '<a href="collections.html?trend=' + encodeURIComponent(trend.slug) + '" class="trend-card trend-card--' + trend.tone + '">' +
        '  <div>' +
        '    <span class="trend-tag">Trend Edit</span>' +
        '    <h3>' + trend.title + '</h3>' +
        '    <p>' + trend.tagline + '</p>' +
        '  </div>' +
        '  <span class="link-arrow" style="align-self:flex-start; margin-top:1rem;">Shop Edit</span>' +
        '</a>'
      );
    }).join('');
  }

  function renderBestSellers(filterKey) {
    const mount = document.getElementById('bestsellers-grid');
    if (!mount) return;
    const items = global.TaffyData.PRODUCTS.filter(function (p) {
      if (filterKey === 'All') return true;
      if (filterKey === 'Girls' || filterKey === 'Boys') return p.gender === filterKey;
      return p.category === filterKey;
    }).slice(0, 8);
    mount.innerHTML = items.map(global.TaffyProductCard.render).join('');
  }

  function initBestSellerTabs() {
    const tabGroup = document.getElementById('bestseller-tabs');
    if (!tabGroup) return;

    tabGroup.addEventListener('click', function (event) {
      const btn = event.target.closest('[data-tab]');
      if (!btn) return;

      tabGroup.querySelectorAll('[data-tab]').forEach(function (item) {
        item.classList.remove('is-active');
      });
      btn.classList.add('is-active');
      renderBestSellers(btn.getAttribute('data-tab'));
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    global.TaffyShell.mountShell();
    global.TaffyDrawers.init();
    initHeroSlider();
    renderAgeStrip();
    renderCategories();
    renderNewArrivals();
    renderTrends();
    renderBestSellers('All');
    initBestSellerTabs();
    global.TaffyProductCard.bindGridEvents(document);
  });
})(window);
