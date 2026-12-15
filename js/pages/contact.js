(function (global) {
  'use strict';

  document.addEventListener('DOMContentLoaded', function () {
    global.TaffyShell.mountShell();
    global.TaffyDrawers.init();

    const tabs = document.querySelectorAll('[data-policy-tab]');
    const panels = document.querySelectorAll('.policy-panel');

    function activatePolicy(name) {
      tabs.forEach(function (tab) {
        tab.classList.toggle('is-active', tab.getAttribute('data-policy-tab') === name);
      });
      panels.forEach(function (panel) {
        panel.classList.toggle('is-active', panel.id === name);
      });
    }

    tabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        activatePolicy(tab.getAttribute('data-policy-tab'));
      });
    });

    const hash = (global.location.hash || '').replace('#', '');
    if (hash && document.getElementById(hash)) {
      activatePolicy(hash);
    }

    const contactForm = document.getElementById('contact-support-form');
    const feedback = document.getElementById('contact-form-feedback');
    if (contactForm && feedback) {
      contactForm.addEventListener('submit', function (event) {
        event.preventDefault();
        feedback.textContent = 'Thank you! Our Mumbai care team will reply within 24 working hours.';
        feedback.style.color = 'var(--color-success)';
        contactForm.reset();
        global.TaffyShell.showToast('Support message received');
      });
    }
  });
})(window);
