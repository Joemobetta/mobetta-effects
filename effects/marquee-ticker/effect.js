/* Service Ticker — duplicates the list for a seamless loop and respects reduced motion. */
(function () {
  'use strict';

  var roots = Array.prototype.slice.call(document.querySelectorAll('[data-fx-marquee]'));
  if (!roots.length) return;

  var motionQuery = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;

  roots.forEach(function (root) {
    var viewport = root.querySelector('.fx-marquee__viewport');
    var list = root.querySelector('.fx-marquee__list');
    if (!viewport || !list) return;

    function enable() {
      if (root.classList.contains('is-ready')) return;

      var track = document.createElement('div');
      track.className = 'fx-marquee__track';

      var clone = list.cloneNode(true);
      clone.classList.add('fx-marquee__list--clone');
      clone.setAttribute('aria-hidden', 'true');

      viewport.textContent = '';
      track.appendChild(list);
      track.appendChild(clone);
      viewport.appendChild(track);
      root.classList.add('is-ready');
    }

    function disable() {
      if (!root.classList.contains('is-ready')) return;

      var track = root.querySelector('.fx-marquee__track');
      root.classList.remove('is-ready');

      if (track) {
        var clone = track.querySelector('.fx-marquee__list--clone');
        if (clone) clone.remove();
        viewport.textContent = '';
        viewport.appendChild(list);
      }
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
