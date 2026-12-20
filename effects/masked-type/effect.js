(function () {
  'use strict';

  var roots = Array.prototype.slice.call(document.querySelectorAll('[data-fx-mt]'));
  var motionQuery = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
  var pointerFine = window.matchMedia ? window.matchMedia('(hover: hover) and (pointer: fine)').matches : true;
  if ((motionQuery && motionQuery.matches) || !pointerFine) return;

  roots.forEach(function (root) {
    var ticking = false;
    var x = 0;
    var y = 0;

    function apply() {
      ticking = false;
      root.style.setProperty('--mx', x.toFixed(3));
      root.style.setProperty('--my', y.toFixed(3));
    }

    root.addEventListener('pointermove', function (event) {
      if (event.pointerType === 'touch') return;
      var rect = root.getBoundingClientRect();
      x = ((event.clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1;
      y = ((event.clientY - rect.top) / Math.max(1, rect.height)) * 2 - 1;
      x = Math.max(-1, Math.min(1, x));
      y = Math.max(-1, Math.min(1, y));
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(apply);
      }
    });

    root.addEventListener('pointerleave', function () {
      x = 0;
      y = 0;
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(apply);
      }
    });
  });
})();
