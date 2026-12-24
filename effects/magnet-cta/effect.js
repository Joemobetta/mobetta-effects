/* Magnet CTA — smooth magnetic pull for a button and its three service chips. */
(function () {
  'use strict';

  var roots = Array.prototype.slice.call(document.querySelectorAll('[data-fx-mg]'));
  if (!roots.length) return;

  var motionQuery = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;

  roots.forEach(function (root) {
    var field = root.querySelector('[data-mg-field]');
    var btn = root.querySelector('[data-mg-btn]');
    var ring = root.querySelector('[data-mg-ring]');
    var chips = Array.prototype.slice.call(root.querySelectorAll('[data-mg-chip]'));
    var hint = root.querySelector('[data-mg-hint]');
    if (!field || !btn) return;

    var factors = [
      { x: 46, y: 34 },
      { x: -32, y: 28 },
      { x: 36, y: -30 }
    ];
    var target = { x: 0, y: 0 };
    var current = { x: 0, y: 0 };
    var raf = 0;
    var inView = true;

    function clamp(value) {
      return Math.min(1, Math.max(-1, value));
    }

    function apply() {
      var x = current.x;
      var y = current.y;

      btn.style.transform = 'translate3d(' + (x * 22).toFixed(2) + 'px,' + (y * 17).toFixed(2) + 'px,0) rotate(' + (x * 2.2).toFixed(2) + 'deg)';
      if (ring) {
        ring.style.transform = 'translate3d(' + (x * 10).toFixed(2) + 'px,' + (y * 8).toFixed(2) + 'px,0)';
      }
      chips.forEach(function (chip, index) {
        var f = factors[index] || factors[0];
        chip.style.transform = 'translate3d(' + (x * f.x).toFixed(2) + 'px,' + (y * f.y).toFixed(2) + 'px,0)';
      });
    }

    function tick() {
      raf = 0;
      if (!inView) return;

      current.x += (target.x - current.x) * 0.16;
      current.y += (target.y - current.y) * 0.16;

      if (Math.abs(target.x - current.x) < 0.002 && Math.abs(target.y - current.y) < 0.002) {
        current.x = target.x;
        current.y = target.y;
        apply();
        return;
      }

      apply();
      raf = window.requestAnimationFrame(tick);
    }

    function start() {
      if (!raf && inView) raf = window.requestAnimationFrame(tick);
    }

    function onMove(event) {
      if (motionQuery && motionQuery.matches) return;
      var rect = field.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      target.x = clamp(((event.clientX - rect.left) / rect.width - 0.5) * 2);
      target.y = clamp(((event.clientY - rect.top) / rect.height - 0.5) * 2);
      start();
    }

    function release() {
      target.x = 0;
      target.y = 0;
      start();
    }

    function reset() {
      target.x = 0;
      target.y = 0;
      current.x = 0;
      current.y = 0;
      if (raf) {
        window.cancelAnimationFrame(raf);
        raf = 0;
      }
      apply();
    }

    function enable() {
      root.classList.add('is-ready');
      if (hint) hint.textContent = 'Hover or drag near the button. It leans toward you.';
      field.addEventListener('pointermove', onMove);
      field.addEventListener('pointerleave', release);
      field.addEventListener('pointerup', release);
      field.addEventListener('pointercancel', release);
    }

    function disable() {
      root.classList.remove('is-ready');
      field.removeEventListener('pointermove', onMove);
      field.removeEventListener('pointerleave', release);
      field.removeEventListener('pointerup', release);
      field.removeEventListener('pointercancel', release);
      reset();
      if (hint) hint.textContent = 'No pressure. Just a clean, honest quote.';
    }

    function applyMotionPreference() {
      if (motionQuery && motionQuery.matches) {
        disable();
      } else {
        enable();
      }
    }

    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          inView = entry.isIntersecting;
          if (inView) start();
          else if (raf) {
            window.cancelAnimationFrame(raf);
            raf = 0;
          }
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
  });
})();
