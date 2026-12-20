(function () {
  'use strict';

  var roots = Array.prototype.slice.call(document.querySelectorAll('[data-fx-apr]'));
  var motionQuery = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;

  roots.forEach(function (root) {
    var hint = root.querySelector('[data-apr-hint]');

    if (motionQuery && motionQuery.matches) {
      root.style.setProperty('--open', '1.1');
      return;
    }

    var ticking = false;

    function update() {
      ticking = false;
      var max = Math.max(1, root.offsetHeight - window.innerHeight);
      var rect = root.getBoundingClientRect();
      var progress = Math.min(1, Math.max(0, -rect.top / max));
      var open = 0.13 + progress * 1.06;
      root.style.setProperty('--open', open.toFixed(4));
      if (hint) hint.classList.toggle('is-hidden', progress > 0.58);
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
