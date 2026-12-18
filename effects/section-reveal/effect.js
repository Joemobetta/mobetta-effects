/* Reveal on Scroll — uses IntersectionObserver. Shows everything when motion is reduced. */
(function () {
  'use strict';

  var roots = Array.prototype.slice.call(document.querySelectorAll('[data-fx-reveal]'));
  if (!roots.length) return;
  if (!('IntersectionObserver' in window)) return;

  var motionQuery = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;

  roots.forEach(function (root) {
    var items = Array.prototype.slice.call(root.querySelectorAll('[data-reveal-item]'));
    if (!items.length) return;

    var observer = null;

    function showAll() {
      items.forEach(function (item) {
        item.classList.add('is-visible');
      });
    }

    function enable() {
      if (root.classList.contains('is-ready')) return;
      root.classList.add('is-ready');

      observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        });
      }, {
        rootMargin: '0px 0px -6% 0px',
        threshold: 0.12
      });

      items.forEach(function (item) {
        observer.observe(item);
      });
    }

    function disable() {
      if (observer) {
        observer.disconnect();
        observer = null;
      }
      root.classList.remove('is-ready');
      items.forEach(function (item) {
        item.classList.remove('is-visible');
      });
    }

    function applyMotionPreference() {
      if (motionQuery && motionQuery.matches) {
        disable();
      } else {
        enable();
      }
    }

    if (motionQuery) {
      if (motionQuery.addEventListener) {
        motionQuery.addEventListener('change', applyMotionPreference);
      } else if (motionQuery.addListener) {
        motionQuery.addListener(applyMotionPreference);
      }
    }

    applyMotionPreference();
  });
})();
