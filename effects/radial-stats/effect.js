(function () {
  'use strict';

  var roots = Array.prototype.slice.call(document.querySelectorAll('[data-fx-rs]'));
  var motionQuery = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
  var reduce = motionQuery && motionQuery.matches;
  var CIRC = 2 * Math.PI * 50;

  roots.forEach(function (root) {
    var stats = Array.prototype.slice.call(root.querySelectorAll('[data-rs-stat]'));
    if (!stats.length) return;

    stats.forEach(function (stat) {
      var fill = stat.querySelector('.fx-rs__fill');
      var numEl = stat.querySelector('[data-rs-num]');
      var suffixEl = stat.querySelector('[data-rs-suffix]');
      if (fill) {
        fill.style.strokeDasharray = CIRC.toFixed(3);
        fill.style.strokeDashoffset = CIRC.toFixed(3);
      }
      if (suffixEl) suffixEl.textContent = stat.getAttribute('data-suffix') || '';
      if (numEl) numEl.textContent = '0';
    });

    function makeRunner(stat) {
      var fill = stat.querySelector('.fx-rs__fill');
      var numEl = stat.querySelector('[data-rs-num]');
      var value = parseFloat(stat.getAttribute('data-value') || '0');
      var max = parseFloat(stat.getAttribute('data-max') || '100');
      var decimals = parseInt(stat.getAttribute('data-decimals') || '0', 10);
      var suffixEl = stat.querySelector('[data-rs-suffix]');
      var rafId = 0;

      function paint(progress) {
        var eased = 1 - Math.pow(1 - progress, 3);
        var current = value * eased;
        if (fill) {
          var offset = CIRC * (1 - (current / max));
          fill.style.strokeDashoffset = Math.max(0, Math.min(CIRC, offset)).toFixed(3);
        }
        if (numEl) numEl.textContent = current.toFixed(decimals);
        if (suffixEl) suffixEl.textContent = stat.getAttribute('data-suffix') || '';
      }

      function run() {
        if (reduce) {
          paint(1);
          return;
        }
        window.cancelAnimationFrame(rafId);
        var start = performance.now();
        var duration = 1400;
        function frame(now) {
          var p = Math.min(1, (now - start) / duration);
          paint(p);
          if (p < 1) rafId = window.requestAnimationFrame(frame);
        }
        rafId = window.requestAnimationFrame(frame);
      }

      function reset() {
        window.cancelAnimationFrame(rafId);
        if (fill) fill.style.strokeDashoffset = CIRC.toFixed(3);
        if (numEl) numEl.textContent = (0).toFixed(decimals);
      }

      return { run: run, reset: reset, paint: paint };
    }

    var runners = stats.map(makeRunner);

    if (reduce) {
      runners.forEach(function (runner) { runner.paint(1); });
      return;
    }

    if ('IntersectionObserver' in window) {
      var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          var index = stats.indexOf(entry.target);
          if (index < 0) return;
          if (entry.isIntersecting) runners[index].run();
          else runners[index].reset();
        });
      }, { threshold: 0.35 });
      stats.forEach(function (stat) { observer.observe(stat); });
    } else {
      runners.forEach(function (runner) { runner.run(); });
    }
  });
})();
