(function () {
  'use strict';

  var roots = Array.prototype.slice.call(document.querySelectorAll('[data-fx-am]'));
  var motionQuery = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
  var pointerFine = window.matchMedia ? window.matchMedia('(hover: hover) and (pointer: fine)').matches : true;
  if ((motionQuery && motionQuery.matches) || !pointerFine) return;

  roots.forEach(function (root) {
    var ticking = false;
    var targetX = 0;
    var targetY = 0;

    function apply() {
      ticking = false;
      root.style.setProperty('--mx', targetX.toFixed(3));
      root.style.setProperty('--my', targetY.toFixed(3));
    }

    root.addEventListener('pointermove', function (event) {
      if (event.pointerType === 'touch') return;
      var rect = root.getBoundingClientRect();
      targetX = ((event.clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1;
      targetY = ((event.clientY - rect.top) / Math.max(1, rect.height)) * 2 - 1;
      targetX = Math.max(-1, Math.min(1, targetX));
      targetY = Math.max(-1, Math.min(1, targetY));
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(apply);
      }
    });

    root.addEventListener('pointerleave', function () {
      targetX = 0;
      targetY = 0;
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(apply);
      }
    });
  });
})();
