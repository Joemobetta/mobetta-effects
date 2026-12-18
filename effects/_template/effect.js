/* My Effect — vanilla JavaScript. This template only adds .is-ready.
   Replace it with your behavior, and keep the reduced-motion check. */
(function () {
  'use strict';

  var roots = Array.prototype.slice.call(document.querySelectorAll('[data-fx-my]'));
  if (!roots.length) return;

  var motionQuery = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;

  roots.forEach(function (root) {
    function applyMotionPreference() {
      if (motionQuery && motionQuery.matches) {
        root.classList.remove('is-ready');
      } else {
        root.classList.add('is-ready');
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
