(function () {
  'use strict';

  var roots = Array.prototype.slice.call(document.querySelectorAll('[data-fx-scd]'));
  var motionQuery = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
  if (motionQuery && motionQuery.matches) return;

  roots.forEach(function (root) {
    var cards = Array.prototype.slice.call(root.querySelectorAll('[data-scd-card]'));
    if (cards.length < 2) return;
    var ticking = false;

    function update() {
      ticking = false;
      cards.forEach(function (card, index) {
        if (index === cards.length - 1) {
          card.style.setProperty('--shrink', '1');
          card.style.setProperty('--dim', '1');
          return;
        }
        var cardRect = card.getBoundingClientRect();
        var nextRect = cards[index + 1].getBoundingClientRect();
        var overlap = (cardRect.bottom - nextRect.top) / Math.max(1, cardRect.height);
        overlap = Math.min(1, Math.max(0, overlap));
        card.style.setProperty('--shrink', (1 - overlap * 0.065).toFixed(4));
        card.style.setProperty('--dim', (1 - overlap * 0.26).toFixed(4));
      });
    }

    function requestUpdate() {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(update);
    }

    window.addEventListener('scroll', requestUpdate, { passive: true });
    window.addEventListener('resize', requestUpdate);
    update();
  });
})();
