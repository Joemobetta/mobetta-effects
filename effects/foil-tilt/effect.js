/* Foil Tilt Ticket — pointer tilt and a moving foil glare on a 3D card. */
(function () {
  'use strict';

  var roots = Array.prototype.slice.call(document.querySelectorAll('[data-fx-ft]'));
  if (!roots.length) return;

  var motionQuery = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;

  roots.forEach(function (root) {
    var wrap = root.querySelector('[data-ft-wrap]');
    var card = root.querySelector('[data-ft-card]');
    if (!wrap || !card) return;

    var raf = 0;
    var pending = null;

    function clamp(value) {
      return Math.min(1, Math.max(-1, value));
    }

    function paint(x, y) {
      var rx = (-y * 11).toFixed(2) + 'deg';
      var ry = (x * 15).toFixed(2) + 'deg';
      var gx = (50 + x * 42).toFixed(1) + '%';
      var gy = (50 + y * 42).toFixed(1) + '%';
      card.style.setProperty('--rx', rx);
      card.style.setProperty('--ry', ry);
      card.style.setProperty('--gx', gx);
      card.style.setProperty('--gy', gy);
    }

    function tick() {
      raf = 0;
      if (!pending) return;
      paint(pending.x, pending.y);
      pending = null;
    }

    function onMove(event) {
      if (!root.classList.contains('is-ready')) return;
      var rect = wrap.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      var x = clamp(((event.clientX - rect.left) / rect.width - 0.5) * 2.15);
      var y = clamp(((event.clientY - rect.top) / rect.height - 0.5) * 2.15);
      pending = { x: x, y: y };
      root.classList.add('is-tilting');
      if (!raf) raf = window.requestAnimationFrame(tick);
    }

    function rest() {
      root.classList.remove('is-tilting');
      pending = null;
      if (raf) {
        window.cancelAnimationFrame(raf);
        raf = 0;
      }
      card.style.setProperty('--rx', '4deg');
      card.style.setProperty('--ry', '-7deg');
      card.style.setProperty('--gx', '34%');
      card.style.setProperty('--gy', '24%');
    }

    function center() {
      root.classList.remove('is-tilting');
      pending = null;
      if (raf) {
        window.cancelAnimationFrame(raf);
        raf = 0;
      }
      card.style.removeProperty('--rx');
      card.style.removeProperty('--ry');
      card.style.removeProperty('--gx');
      card.style.removeProperty('--gy');
    }

    function enable() {
      root.classList.add('is-ready');
      root.addEventListener('pointermove', onMove);
      root.addEventListener('pointerleave', rest);
      root.addEventListener('pointerup', rest);
      root.addEventListener('pointercancel', rest);
    }

    function disable() {
      root.classList.remove('is-ready');
      root.removeEventListener('pointermove', onMove);
      root.removeEventListener('pointerleave', rest);
      root.removeEventListener('pointerup', rest);
      root.removeEventListener('pointercancel', rest);
      center();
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
