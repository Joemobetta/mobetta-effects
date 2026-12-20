(function () {
  'use strict';

  var roots = Array.prototype.slice.call(document.querySelectorAll('[data-fx-cr]'));
  var motionQuery = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
  var reduce = motionQuery && motionQuery.matches;

  roots.forEach(function (root) {
    var replay = root.querySelector('[data-cr-replay]');

    function open() {
      root.classList.remove('is-armed');
      root.classList.add('is-open');
    }

    function arm() {
      root.classList.remove('is-open');
      root.classList.add('is-armed');
    }

    if (reduce) {
      root.classList.remove('is-armed');
      return;
    }

    arm();

    if ('IntersectionObserver' in window) {
      var played = false;
      var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting && !played) {
            played = true;
            window.requestAnimationFrame(open);
            observer.disconnect();
          }
        });
      }, { threshold: 0.3 });
      observer.observe(root);
    } else {
      window.requestAnimationFrame(open);
    }

    if (replay) {
      replay.addEventListener('click', function () {
        arm();
        void root.offsetWidth;
        window.requestAnimationFrame(open);
      });
    }
  });
})();
