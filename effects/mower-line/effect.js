/* Mower Route — scroll-scrubbed SVG drawing with a mower that follows the path. */
(function () {
  'use strict';

  var roots = Array.prototype.slice.call(document.querySelectorAll('[data-fx-mr]'));
  if (!roots.length) return;

  var motionQuery = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;

  roots.forEach(function (root) {
    var track = root.querySelector('[data-mr-track]');
    var stage = root.querySelector('[data-mr-stage]');
    var line = root.querySelector('[data-mr-line]');
    var mower = root.querySelector('[data-mr-mower]');
    var dots = Array.prototype.slice.call(root.querySelectorAll('[data-mr-dot]'));
    var steps = Array.prototype.slice.call(root.querySelectorAll('[data-mr-step]'));
    var percent = root.querySelector('[data-mr-percent]');
    var done = root.querySelector('[data-mr-done]');
    if (!track || !stage || !line || !mower) return;

    var length = 0;
    try {
      length = line.getTotalLength();
    } catch (error) {
      length = 0;
    }
    if (!length) return;

    var stopFractions = [0.125, 0.375, 0.625, 0.875];
    var ticking = false;
    var inView = true;
    var lastProgress = -1;

    function clamp(value) {
      return Math.min(1, Math.max(0, value));
    }

    function placeAt(progress) {
      var distance = clamp(progress) * length;
      var point = line.getPointAtLength(distance);
      var ahead = line.getPointAtLength(Math.min(length, distance + 6));
      var behind = line.getPointAtLength(Math.max(0, distance - 6));
      var angle = Math.atan2(ahead.y - behind.y, ahead.x - behind.x) * 180 / Math.PI;
      mower.setAttribute('transform', 'translate(' + point.x.toFixed(2) + ' ' + point.y.toFixed(2) + ') rotate(' + angle.toFixed(1) + ')');
    }

    function setDots(progress) {
      dots.forEach(function (dot, index) {
        var point = line.getPointAtLength(length * stopFractions[index]);
        dot.setAttribute('cx', point.x.toFixed(2));
        dot.setAttribute('cy', point.y.toFixed(2));
        dot.classList.toggle('is-on', progress >= stopFractions[index] - 0.02);
      });
    }

    function setSteps(progress) {
      var active = 0;
      stopFractions.forEach(function (fraction, index) {
        if (progress >= fraction - 0.02) active = Math.min(steps.length - 1, index);
      });
      if (progress >= 0.96) active = steps.length - 1;
      steps.forEach(function (step, index) {
        step.classList.toggle('is-active', index <= active);
      });
    }

    function setStatic() {
      line.style.strokeDasharray = 'none';
      line.style.strokeDashoffset = '0';
      placeAt(1);
      setDots(1);
      steps.forEach(function (step) { step.classList.add('is-active'); });
      if (percent) percent.textContent = '100%';
      if (done) done.classList.add('is-on');
    }

    function update() {
      ticking = false;
      if (!root.classList.contains('is-ready') || !inView) return;

      var distance = track.offsetHeight - stage.offsetHeight;
      if (distance <= 0) return;

      var rect = track.getBoundingClientRect();
      var progress = clamp(-rect.top / distance);
      if (Math.abs(progress - lastProgress) < 0.0005) return;
      lastProgress = progress;

      line.style.strokeDasharray = length.toFixed(2);
      line.style.strokeDashoffset = (length * (1 - progress)).toFixed(2);
      placeAt(progress);
      setDots(progress);
      setSteps(progress);
      if (percent) percent.textContent = Math.round(progress * 100) + '%';
      if (done) done.classList.toggle('is-on', progress >= 0.96);
    }

    function requestUpdate() {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(update);
    }

    function enable() {
      root.classList.add('is-ready');
      lastProgress = -1;
      requestUpdate();
    }

    function disable() {
      root.classList.remove('is-ready');
      setStatic();
    }

    function applyMotionPreference() {
      if (motionQuery && motionQuery.matches) {
        disable();
      } else {
        enable();
      }
    }

    window.addEventListener('scroll', requestUpdate, { passive: true });
    window.addEventListener('resize', function () {
      lastProgress = -1;
      requestUpdate();
    });

    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          inView = entry.isIntersecting;
          if (inView) requestUpdate();
        });
      }, { rootMargin: '40px 0px', threshold: 0.01 }).observe(root);
    }

    if (motionQuery) {
      if (motionQuery.addEventListener) {
        motionQuery.addEventListener('change', applyMotionPreference);
      } else if (motionQuery.addListener) {
        motionQuery.addListener(applyMotionPreference);
      }
    }

    setDots(0);
    applyMotionPreference();
    update();
  });
})();
