/* Sticky Story — vanilla JavaScript. Lightens the effect when motion is reduced. */
(function () {
  'use strict';

  var roots = Array.prototype.slice.call(document.querySelectorAll('[data-fx-story]'));
  if (!roots.length) return;
  if (!('IntersectionObserver' in window)) return;

  var motionQuery = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;

  roots.forEach(function (root) {
    var steps = Array.prototype.slice.call(root.querySelectorAll('[data-story-step]'));
    var figures = Array.prototype.slice.call(root.querySelectorAll('[data-story-figure]'));
    if (!steps.length || steps.length !== figures.length) return;

    var observer = null;

    function setActive(index) {
      steps.forEach(function (step, stepIndex) {
        var active = stepIndex === index;
        step.classList.toggle('is-active', active);
        if (active) {
          step.setAttribute('aria-current', 'step');
        } else {
          step.removeAttribute('aria-current');
        }
      });
    }

    function enable() {
      if (root.classList.contains('is-ready')) return;
      root.classList.add('is-ready');

      observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var index = figures.indexOf(entry.target);
          if (index !== -1) setActive(index);
        });
      }, {
        rootMargin: '-45% 0px -45% 0px',
        threshold: 0
      });

      figures.forEach(function (figure) {
        observer.observe(figure);
      });

      setActive(0);
    }

    function disable() {
      if (observer) {
        observer.disconnect();
        observer = null;
      }
      root.classList.remove('is-ready');
      steps.forEach(function (step, stepIndex) {
        step.classList.toggle('is-active', stepIndex === 0);
        step.removeAttribute('aria-current');
      });
    }

    function applyMotionPreference() {
      if (motionQuery && motionQuery.matches) {
        disable();
      } else {
        enable();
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
