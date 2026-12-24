/* Scroll Filmstrip — vanilla JavaScript. Vertical scroll moves the strip sideways. */
(function () {
  'use strict';

  var roots = Array.prototype.slice.call(document.querySelectorAll('[data-fx-sf]'));
  if (!roots.length) return;

  var motionQuery = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;

  roots.forEach(function (root) {
    var track = root.querySelector('[data-sf-track]');
    var stage = root.querySelector('[data-sf-stage]');
    var strip = root.querySelector('[data-sf-strip]');
    var fill = root.querySelector('[data-sf-fill]');
    var cards = Array.prototype.slice.call(root.querySelectorAll('[data-sf-card]'));
    var count = root.querySelector('[data-sf-count]');
    var hint = root.querySelector('[data-sf-hint]');
    if (!track || !stage || !strip || !cards.length) return;

    var activeIndex = 0;
    var ticking = false;
    var inView = true;

    function clamp(value) {
      return Math.min(1, Math.max(0, value));
    }

    function maxShift() {
      return Math.max(0, strip.scrollWidth - stage.clientWidth);
    }

    function setActive(index) {
      if (index === activeIndex) return;
      activeIndex = index;
      cards.forEach(function (card, cardIndex) {
        card.classList.toggle('is-active', cardIndex === index);
      });
      if (count) count.textContent = String(index + 1).padStart(2, '0');
    }

    function update() {
      ticking = false;
      if (!root.classList.contains('is-ready') || !inView) return;

      var distance = track.offsetHeight - stage.offsetHeight;
      if (distance <= 0) return;

      var rect = track.getBoundingClientRect();
      var progress = clamp(-rect.top / distance);
      var shift = progress * maxShift();

      strip.style.transform = 'translate3d(' + (-shift).toFixed(2) + 'px, 0, 0)';
      if (fill) fill.style.transform = 'scaleX(' + progress.toFixed(4) + ')';

      var active = Math.min(cards.length - 1, Math.floor(progress * cards.length + 0.0001));
      setActive(active);
    }

    function requestUpdate() {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(update);
    }

    function enable() {
      root.classList.add('is-ready');
      activeIndex = -1;
      setActive(0);
      if (hint) hint.textContent = 'Keep scrolling to glide';
      update();
    }

    function disable() {
      root.classList.remove('is-ready');
      strip.style.transform = '';
      if (fill) fill.style.transform = 'scaleX(0)';
      activeIndex = -1;
      setActive(0);
      if (hint) hint.textContent = 'Swipe the strip';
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

    applyMotionPreference();
    update();
  });
})();
