/* Sticky Stack — sticky cards with a light scale and shade as the next card covers them. */
(function () {
  'use strict';

  var roots = Array.prototype.slice.call(document.querySelectorAll('[data-fx-ss]'));
  if (!roots.length) return;

  var motionQuery = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;

  roots.forEach(function (root) {
    var cards = Array.prototype.slice.call(root.querySelectorAll('[data-ss-card]'));
    if (!cards.length) return;

    var ticking = false;
    var inView = true;

    function clamp(value) {
      return Math.min(1, Math.max(0, value));
    }

    function resetCards() {
      cards.forEach(function (card) {
        card.style.transform = '';
        card.style.filter = '';
      });
    }

    function update() {
      ticking = false;
      if (!root.classList.contains('is-ready') || !inView) return;

      var viewport = window.innerHeight || 600;
      var span = Math.max(220, viewport * 0.62);

      cards.forEach(function (card, index) {
        var next = cards[index + 1];
        if (!next) {
          card.style.transform = '';
          card.style.filter = '';
          return;
        }

        var stickyTop = 12 + index * 9;
        var nextTop = next.getBoundingClientRect().top;
        var depth = clamp(1 - (nextTop - stickyTop) / span);
        var eased = depth * depth * (3 - 2 * depth);

        card.style.transform = 'translate3d(0,' + (-eased * 10).toFixed(2) + 'px,0) scale(' + (1 - eased * 0.055).toFixed(4) + ')';
        card.style.filter = 'brightness(' + (1 - eased * 0.28).toFixed(3) + ') saturate(' + (1 - eased * 0.18).toFixed(3) + ')';
      });
    }

    function requestUpdate() {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(update);
    }

    function enable() {
      root.classList.add('is-ready');
      requestUpdate();
    }

    function disable() {
      root.classList.remove('is-ready');
      resetCards();
    }

    function applyMotionPreference() {
      if (motionQuery && motionQuery.matches) {
        disable();
      } else {
        enable();
      }
    }

    window.addEventListener('scroll', requestUpdate, { passive: true });
    window.addEventListener('resize', requestUpdate);

    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          inView = entry.isIntersecting;
          if (inView) requestUpdate();
        });
      }, { rootMargin: '60px 0px', threshold: 0.01 }).observe(root);
    }

    if (motionQuery) {
      if (motionQuery.addEventListener) {
        motionQuery.addEventListener('change', applyMotionPreference);
      } else if (motionQuery.addListener) {
        motionQuery.addListener(applyMotionPreference);
      }
    }

    applyMotionPreference();
    requestUpdate();
  });
})();
