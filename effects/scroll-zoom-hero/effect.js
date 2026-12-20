(function () {
  'use strict';

  var roots = Array.prototype.slice.call(document.querySelectorAll('[data-fx-szh]'));
  var motionQuery = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;

  roots.forEach(function (root) {
    var hint = root.querySelector('[data-szh-hint]');
    if (motionQuery && motionQuery.matches) {
      root.style.setProperty('--p', '0.35');
      return;
    }

    var ticking = false;

    function update() {
      ticking = false;
      var max = Math.max(1, root.offsetHeight - window.innerHeight);
      var rect = root.getBoundingClientRect();
      var progress = Math.min(1, Math.max(0, -rect.top / max));
      root.style.setProperty('--p', progress.toFixed(4));
      if (hint) hint.classList.toggle('is-hidden', progress > 0.55);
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
