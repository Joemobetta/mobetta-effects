(function () {
  'use strict';

  var roots = Array.prototype.slice.call(document.querySelectorAll('[data-fx-ob]'));
  var motionQuery = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
  if (motionQuery && motionQuery.matches) return;

  roots.forEach(function (root) {
    var outer = root.querySelector('.fx-ob__ring--outer');
    var inner = root.querySelector('.fx-ob__ring--inner');
    if (!outer || !inner) return;

    var outerDeg = 0;
    var innerDeg = 0;
    var last = performance.now();
    var rafId = 0;
    var paused = false;
    var visible = true;

    function frame(now) {
      var dt = Math.min(48, Math.max(0, now - last));
      last = now;
      if (!paused && visible) {
        outerDeg = (outerDeg + dt * 0.007) % 360;
        innerDeg = (innerDeg - dt * 0.011) % 360;
        outer.style.setProperty('--rot', outerDeg.toFixed(2) + 'deg');
        inner.style.setProperty('--rot', innerDeg.toFixed(2) + 'deg');
      }
      rafId = window.requestAnimationFrame(frame);
    }

    root.addEventListener('pointerenter', function () { paused = true; });
    root.addEventListener('pointerleave', function () { paused = false; });
    root.addEventListener('focusin', function () { paused = true; });
    root.addEventListener('focusout', function () { paused = false; });

    if ('IntersectionObserver' in window) {
      var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) { visible = entry.isIntersecting; });
        if (visible && !rafId) {
          last = performance.now();
          rafId = window.requestAnimationFrame(frame);
        }
      }, { threshold: 0.05 });
      observer.observe(root);
    } else {
      rafId = window.requestAnimationFrame(frame);
    }
  });
})();
