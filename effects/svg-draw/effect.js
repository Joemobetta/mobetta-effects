(function () {
  'use strict';

  var roots = Array.prototype.slice.call(document.querySelectorAll('[data-fx-svg]'));
  var motionQuery = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;

  roots.forEach(function (root) {
    var path = root.querySelector('[data-svg-path]');
    var hint = root.querySelector('[data-svg-hint]');

    function paint(progress) {
      if (path) path.style.strokeDashoffset = (1 - progress).toFixed(4);
      root.style.setProperty('--p', progress.toFixed(4));
      root.classList.toggle('is-done', progress > 0.86);
      if (hint) hint.classList.toggle('is-hidden', progress > 0.55);
    }

    if (motionQuery && motionQuery.matches) {
      paint(1);
      return;
    }

    var ticking = false;

    function update() {
      ticking = false;
      var max = Math.max(1, root.offsetHeight - window.innerHeight);
      var rect = root.getBoundingClientRect();
      var progress = Math.min(1, Math.max(0, -rect.top / max));
      paint(progress);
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
