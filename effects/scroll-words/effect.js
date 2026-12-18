/* Scroll Swap — vanilla JavaScript. One script handles every .fx-sw on the page. */
(function () {
  'use strict';

  var roots = Array.prototype.slice.call(document.querySelectorAll('[data-fx-sw]'));
  if (!roots.length) return;

  var motionQuery = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;

  roots.forEach(function (root) {
    var track = root.querySelector('.fx-sw__track');
    var stage = root.querySelector('.fx-sw__stage');
    var lines = Array.prototype.slice.call(root.querySelectorAll('[data-sw-line]'));
    var current = root.querySelector('[data-sw-current]');
    var fill = root.querySelector('.fx-sw__meter-fill');
    if (!track || !stage || !lines.length) return;

    var activeIndex = -1;
    var ticking = false;

    function update() {
      ticking = false;
      if (!root.classList.contains('is-ready')) return;

      var distance = track.offsetHeight - stage.offsetHeight;
      if (distance <= 0) return;

      var top = track.getBoundingClientRect().top;
      var progress = Math.min(1, Math.max(0, -top / distance));
      var index = Math.min(lines.length - 1, Math.floor(progress * lines.length));

      if (index !== activeIndex) {
        activeIndex = index;
        lines.forEach(function (line, lineIndex) {
          line.classList.toggle('is-active', lineIndex === index);
          line.classList.toggle('is-past', lineIndex < index);
        });
        if (current) {
          current.textContent = String(index + 1).padStart(2, '0');
        }
      }

      if (fill) {
        fill.style.transform = 'scaleX(' + progress.toFixed(4) + ')';
      }
    }

    function requestUpdate() {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(update);
    }

    function enable() {
      root.classList.add('is-ready');
      activeIndex = -1;
      update();
    }

    function disable() {
      root.classList.remove('is-ready');
      activeIndex = -1;
      lines.forEach(function (line, lineIndex) {
        line.classList.toggle('is-active', lineIndex === 0);
        line.classList.remove('is-past');
      });
      if (fill) fill.style.transform = 'scaleX(0)';
      if (current) current.textContent = '01';
    }

    function applyMotionPreference() {
      if (motionQuery && motionQuery.matches) {
        disable();
      } else {
        enable();
      }
    }

    window.addEventListener('scroll', requestUpdate, { passive: true });
    window.addEventListener('resize', requestUpdate);

    if (motionQuery) {
      if (motionQuery.addEventListener) {
        motionQuery.addEventListener('change', applyMotionPreference);
      } else if (motionQuery.addListener) {
        motionQuery.addListener(applyMotionPreference);
      }
    }

    applyMotionPreference();
    update();
  });
})();
