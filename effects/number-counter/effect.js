/* Count Up Stats — animates each [data-count-to] when the section enters view. */
(function () {
  'use strict';

  var roots = Array.prototype.slice.call(document.querySelectorAll('[data-fx-count]'));
  if (!roots.length) return;

  var motionQuery = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
  var reduceMotion = motionQuery ? motionQuery.matches : false;
  var easeOutCubic = function (t) { return 1 - Math.pow(1 - t, 3); };

  function formatNumber(value, decimals) {
    var rounded = decimals > 0 ? Number(value.toFixed(decimals)) : Math.round(value);
    return rounded.toLocaleString('en-US', {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals
    });
  }

  function animateNumber(element, orderIndex) {
    var target = parseFloat(element.getAttribute('data-count-to'));
    if (!isFinite(target)) return;

    var duration = parseFloat(element.getAttribute('data-count-duration')) || 1600;
    var decimals = parseInt(element.getAttribute('data-count-decimals') || '0', 10);
    if (!isFinite(decimals) || decimals < 0) decimals = 0;

    var startDelay = orderIndex * 120;
    var startTime = null;

    function frame(now) {
      if (startTime === null) startTime = now;
      var elapsed = now - startTime - startDelay;

      if (elapsed < 0) {
        element.textContent = formatNumber(0, decimals);
        window.requestAnimationFrame(frame);
        return;
      }

      var progress = Math.min(1, elapsed / duration);
      element.textContent = formatNumber(target * easeOutCubic(progress), decimals);

      if (progress < 1) {
        window.requestAnimationFrame(frame);
      } else {
        element.textContent = formatNumber(target, decimals);
      }
    }

    window.requestAnimationFrame(frame);
  }

  if (reduceMotion || !('IntersectionObserver' in window)) return;

  roots.forEach(function (root) {
    var numbers = Array.prototype.slice.call(root.querySelectorAll('[data-count-to]'));
    if (!numbers.length) return;
    var played = false;

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting || played) return;
        played = true;
        observer.disconnect();
        numbers.forEach(function (element, index) {
          animateNumber(element, index);
        });
      });
    }, {
      threshold: 0.25
    });

    observer.observe(root);
  });
})();
