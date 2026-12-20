(function () {
  'use strict';

  var roots = Array.prototype.slice.call(document.querySelectorAll('[data-fx-mag]'));
  var motionQuery = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;

  roots.forEach(function (root) {
    var zone = root.querySelector('[data-mag-zone]');
    var btn = root.querySelector('[data-mag-btn]');
    var hint = root.querySelector('[data-mag-hint]');
    if (!zone || !btn) return;

    var originalHint = hint ? hint.textContent : '';
    var pointerFine = window.matchMedia ? window.matchMedia('(hover: hover) and (pointer: fine)').matches : true;
    var reduce = motionQuery && motionQuery.matches;
    var target = { x: 0, y: 0, hx: 0, hy: 0, gx: 50, gy: 50 };
    var current = { x: 0, y: 0, hx: 0, hy: 0, gx: 50, gy: 50 };
    var rafId = 0;

    function apply() {
      btn.style.setProperty('--mx', current.x.toFixed(2) + 'px');
      btn.style.setProperty('--my', current.y.toFixed(2) + 'px');
      btn.style.setProperty('--gx', current.gx.toFixed(1) + '%');
      btn.style.setProperty('--gy', current.gy.toFixed(1) + '%');
      zone.style.setProperty('--hx', current.hx.toFixed(2));
      zone.style.setProperty('--hy', current.hy.toFixed(2));
    }

    function tick() {
      rafId = 0;
      var done = true;
      ['x', 'y', 'hx', 'hy', 'gx', 'gy'].forEach(function (key) {
        current[key] += (target[key] - current[key]) * 0.16;
        if (Math.abs(target[key] - current[key]) > 0.02) done = false;
      });
      apply();
      if (!done) rafId = window.requestAnimationFrame(tick);
    }

    function kick() {
      if (!rafId) rafId = window.requestAnimationFrame(tick);
    }

    if (!reduce && pointerFine) {
      zone.addEventListener('pointermove', function (event) {
        if (event.pointerType === 'touch') return;
        var rect = btn.getBoundingClientRect();
        var zoneRect = zone.getBoundingClientRect();
        var cx = rect.left + rect.width / 2;
        var cy = rect.top + rect.height / 2;
        var dx = event.clientX - cx;
        var dy = event.clientY - cy;
        var reach = Math.max(zoneRect.width, 420) * 0.62;
        var dist = Math.hypot(dx, dy);
        var pull = Math.min(1, Math.max(0, 1 - dist / reach));
        target.x = Math.max(-20, Math.min(20, dx * 0.34 * pull));
        target.y = Math.max(-16, Math.min(16, dy * 0.34 * pull));
        target.hx = Math.max(-70, Math.min(70, dx * 0.24));
        target.hy = Math.max(-42, Math.min(42, dy * 0.24));
        target.gx = Math.max(12, Math.min(88, ((event.clientX - rect.left) / rect.width) * 100));
        target.gy = Math.max(12, Math.min(88, ((event.clientY - rect.top) / rect.height) * 100));
        kick();
      });

      zone.addEventListener('pointerleave', function () {
        target.x = 0;
        target.y = 0;
        target.hx = 0;
        target.hy = 0;
        target.gx = 50;
        target.gy = 50;
        kick();
      });
    }

    btn.addEventListener('click', function () {
      btn.classList.remove('is-popped');
      void btn.offsetWidth;
      btn.classList.add('is-popped');
      if (hint) {
        hint.textContent = 'Nice. Swap this button link for your booking page or phone number.';
        window.setTimeout(function () { hint.textContent = originalHint; }, 2600);
      }
      window.setTimeout(function () { btn.classList.remove('is-popped'); }, 480);
    });
  });
})();
