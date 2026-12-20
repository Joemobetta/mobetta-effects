(function () {
  'use strict';

  var roots = Array.prototype.slice.call(document.querySelectorAll('[data-fx-mv]'));
  var motionQuery = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
  if (motionQuery && motionQuery.matches) return;

  roots.forEach(function (root) {
    var rows = Array.prototype.slice.call(root.querySelectorAll('[data-mv-row]'));
    if (!rows.length) return;

    var groups = [];
    rows.forEach(function (row) {
      var track = row.querySelector('[data-mv-track]');
      var group = row.querySelector('.fx-mv__group');
      if (!track || !group) return;
      var clone = group.cloneNode(true);
      clone.classList.add('fx-mv__group--clone');
      clone.setAttribute('aria-hidden', 'true');
      track.appendChild(clone);
      groups.push({
        row: row,
        track: track,
        group: group,
        dir: Number(row.getAttribute('data-mv-dir') || '1'),
        rot: Number(row.getAttribute('data-mv-rot') || '0')
      });
    });

    var lastY = window.scrollY || 0;
    var velocity = 0;
    var base = 0;
    var lastTime = performance.now();
    var rafId = 0;

    function mod(value, size) {
      return ((value % size) + size) % size;
    }

    window.addEventListener('scroll', function () {
      var y = window.scrollY || 0;
      var delta = y - lastY;
      lastY = y;
      velocity += delta * 0.55;
      velocity = Math.max(-130, Math.min(130, velocity));
    }, { passive: true });

    function frame(now) {
      var dt = Math.min(42, Math.max(0, now - lastTime));
      lastTime = now;
      base += dt * (0.028 + Math.abs(velocity) * 0.0026);
      velocity *= Math.pow(0.92, dt / 16);

      groups.forEach(function (item) {
        var cycle = item.group.offsetWidth || 1;
        var phase = mod(base * item.dir + velocity * 0.34 * item.dir, cycle);
        item.track.style.transform = 'translate3d(' + (-phase).toFixed(2) + 'px, 0, 0)';
        var skew = Math.max(-10, Math.min(10, -velocity * 0.06));
        item.row.style.setProperty('--rot', String(item.rot));
        item.row.style.setProperty('--skew', skew.toFixed(2));
      });

      rafId = window.requestAnimationFrame(frame);
    }

    rafId = window.requestAnimationFrame(frame);
  });
})();
