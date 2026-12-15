(function (global) {
  'use strict';

  function parseInitialFilters() {
    const params = new URLSearchParams(global.location.search);
    return {
      gender: params.get('gender') || '',
      category: params.get('category') || '',
      age: params.get('age') || '',
      occasion: params.get('occasion') || '',
      trend: params.get('trend') || '',
      onlyNew: params.get('filter') === 'new',
      sort: params.get('sort') || 'featured'
    };
  }

  document.addEventListener('DOMContentLoaded', function () {
    global.TaffyShell.mountShell();
    global.TaffyDrawers.init();
    global.TaffyProductCard.bindGridEvents(document);

    const state = parseInitialFilters();
    const gridEl = document.getElementById('catalog-grid');
    const countEl = document.getElementById('catalog-count');
    const titleEl = document.getElementById('catalog-heading');
    const chipsEl = document.getElementById('active-filter-chips');
    const sortEl = document.getElementById('catalog-sort');
    const clearBtn = document.getElementById('clear-filters-btn');

    function syncFormInputs() {
      document.querySelectorAll('[data-filter-key]').forEach(function (input) {
        const key = input.getAttribute('data-filter-key');
        if (input.type === 'checkbox' && key === 'onlyNew') {
          input.checked = Boolean(state.onlyNew);
        } else {
          input.checked = state[key] === input.value;
        }
      });
      if (sortEl) sortEl.value = state.sort;
    }

    function computeHeading() {
      if (state.onlyNew) return 'New Arrivals';
      if (state.trend) return state.trend + ' Edit';
      if (state.category) return state.category;
      if (state.gender) return state.gender + ' Collection';
      if (state.age) return 'Ages ' + state.age;
      if (state.occasion) return state.occasion + ' Looks';
      return 'All Kidswear';
    }

    function renderChips() {
      if (!chipsEl) return;
      const entries = [];
      if (state.onlyNew) entries.push({ key: 'onlyNew', label: 'New Arrivals' });
      ['gender', 'category', 'age', 'occasion', 'trend'].forEach(function (key) {
        if (state[key]) entries.push({ key: key, label: state[key] });
      });

      chipsEl.innerHTML = entries
        .map(function (entry) {
          return (
            '<button type="button" class="filter-chip" data-clear-key="' + entry.key + '">' +
            entry.label + ' &times;</button>'
          );
        })
        .join('');
    }

    function renderCatalog() {
      let items = global.TaffyData.PRODUCTS.filter(function (p) {
        if (state.onlyNew && !p.isNew) return false;
        if (state.gender && p.gender !== state.gender) return false;
        if (state.category && p.category !== state.category) return false;
        if (state.age && !p.sizes.includes(state.age)) return false;
        if (state.occasion && p.occasion !== state.occasion) return false;
        if (state.trend && p.trend !== state.trend) return false;
        return true;
      });

      if (state.sort === 'price-asc') {
        items = items.slice().sort(function (a, b) { return a.price - b.price; });
      } else if (state.sort === 'price-desc') {
        items = items.slice().sort(function (a, b) { return b.price - a.price; });
      } else if (state.sort === 'newest') {
        items = items.slice().sort(function (a, b) { return Number(b.isNew) - Number(a.isNew); });
      }

      if (titleEl) titleEl.textContent = computeHeading();
      if (countEl) countEl.textContent = items.length + ' style' + (items.length === 1 ? '' : 's');
      renderChips();

      if (!gridEl) return;
      if (items.length === 0) {
        gridEl.innerHTML =
          '<div class="empty-state" style="grid-column: 1 / -1;">' +
          '  <h3>No outfits match those filters</h3>' +
          '  <p>Try clearing one of the filters to explore more Taffykids styles.</p>' +
          '  <button type="button" class="btn btn--primary btn--sm" id="empty-reset-btn">Reset All Filters</button>' +
          '</div>';
      } else {
        gridEl.innerHTML = items.map(global.TaffyProductCard.render).join('');
      }
    }

    document.addEventListener('change', function (event) {
      const input = event.target.closest('[data-filter-key]');
      if (input) {
        const key = input.getAttribute('data-filter-key');
        if (key === 'onlyNew') {
          state.onlyNew = input.checked;
        } else {
          state[key] = input.value;
        }
        renderCatalog();
        return;
      }
      if (event.target === sortEl) {
        state.sort = sortEl.value;
        renderCatalog();
      }
    });

    document.addEventListener('click', function (event) {
      const chip = event.target.closest('[data-clear-key]');
      if (chip) {
        const key = chip.getAttribute('data-clear-key');
        state[key] = key === 'onlyNew' ? false : '';
        syncFormInputs();
        renderCatalog();
        return;
      }

      if (event.target === clearBtn || event.target.id === 'empty-reset-btn') {
        state.gender = '';
        state.category = '';
        state.age = '';
        state.occasion = '';
        state.trend = '';
        state.onlyNew = false;
        state.sort = 'featured';
        syncFormInputs();
        renderCatalog();
      }
    });

    syncFormInputs();
    renderCatalog();
  });
})(window);
