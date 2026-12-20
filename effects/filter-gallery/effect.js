(function () {
  'use strict';

  var roots = Array.prototype.slice.call(document.querySelectorAll('[data-fx-fg]'));
  var motionQuery = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;

  roots.forEach(function (root) {
    var chips = Array.prototype.slice.call(root.querySelectorAll('[data-filter]'));
    var cards = Array.prototype.slice.call(root.querySelectorAll('[data-fg-card]'));
    var count = root.querySelector('[data-fg-count]');
    var reduce = motionQuery && motionQuery.matches;

    function applyFilter(filter) {
      var firstRects = new Map();
      cards.forEach(function (card) {
        if (!card.classList.contains('is-hidden')) firstRects.set(card, card.getBoundingClientRect());
      });

      cards.forEach(function (card) {
        var show = filter === 'all' || card.getAttribute('data-category') === filter;
        card.classList.toggle('is-hidden', !show);
      });

      var visible = cards.filter(function (card) { return !card.classList.contains('is-hidden'); });
      if (count) count.textContent = 'Showing ' + visible.length + ' project' + (visible.length === 1 ? '' : 's');

      if (reduce || typeof Element === 'undefined' || !Element.prototype.animate) return;

      visible.forEach(function (card) {
        var oldRect = firstRects.get(card);
        var newRect = card.getBoundingClientRect();
        if (oldRect) {
          var dx = oldRect.left - newRect.left;
          var dy = oldRect.top - newRect.top;
          if (Math.abs(dx) > 0.5 || Math.abs(dy) > 0.5) {
            card.animate(
              [{ transform: 'translate(' + dx.toFixed(1) + 'px,' + dy.toFixed(1) + 'px)' }, { transform: 'none' }],
              { duration: 360, easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)' }
            );
          }
        } else {
          card.animate(
            [{ opacity: 0, transform: 'scale(0.95) translateY(8px)' }, { opacity: 1, transform: 'none' }],
            { duration: 300, easing: 'ease-out' }
          );
        }
      });
    }

    chips.forEach(function (chip) {
      chip.addEventListener('click', function () {
        chips.forEach(function (item) {
          var active = item === chip;
          item.classList.toggle('is-active', active);
          item.setAttribute('aria-pressed', active ? 'true' : 'false');
        });
        applyFilter(chip.getAttribute('data-filter') || 'all');
      });
    });
  });
})();
