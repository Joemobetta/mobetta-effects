(function () {
  'use strict';

  var roots = Array.prototype.slice.call(document.querySelectorAll('[data-fx-tlt]'));
  var motionQuery = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;

  roots.forEach(function (root) {
    var card = root.querySelector('.fx-tlt__card');
    if (!card) return;
    var reduce = motionQuery && motionQuery.matches;
    var keyRx = 0;
    var keyRy = 0;

    function setTilt(rx, ry) {
      card.style.setProperty('--rx', rx.toFixed(2) + 'deg');
      card.style.setProperty('--ry', ry.toFixed(2) + 'deg');
    }

    function reset() {
      keyRx = 0;
      keyRy = 0;
      setTilt(0, 0);
      card.style.setProperty('--gx', '50%');
      card.style.setProperty('--gy', '35%');
      root.classList.remove('is-tilting');
    }

    if (!reduce) {
      card.addEventListener('pointermove', function (event) {
        if (event.pointerType === 'touch') return;
        var rect = card.getBoundingClientRect();
        var px = Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width));
        var py = Math.max(0, Math.min(1, (event.clientY - rect.top) / rect.height));
        var rx = (py - 0.5) * -12;
        var ry = (px - 0.5) * 15;
        keyRx = rx;
        keyRy = ry;
        root.classList.add('is-tilting');
        setTilt(rx, ry);
        card.style.setProperty('--gx', (px * 100).toFixed(1) + '%');
        card.style.setProperty('--gy', (py * 100).toFixed(1) + '%');
      });

      card.addEventListener('pointerenter', function () {
        root.classList.add('is-tilting');
      });

      card.addEventListener('pointerleave', reset);

      card.addEventListener('focus', function () {
        root.classList.add('is-tilting');
        if (!card.matches(':hover')) setTilt(-4, 6);
      });

      card.addEventListener('blur', reset);

      card.addEventListener('keydown', function (event) {
        var step = event.shiftKey ? 6 : 3;
        var handled = true;
        if (event.key === 'ArrowLeft') keyRy = Math.max(-16, keyRy - step);
        else if (event.key === 'ArrowRight') keyRy = Math.min(16, keyRy + step);
        else if (event.key === 'ArrowUp') keyRx = Math.max(-14, keyRx - step);
        else if (event.key === 'ArrowDown') keyRx = Math.min(14, keyRx + step);
        else if (event.key === 'Escape') reset();
        else handled = false;
        if (!handled) return;
        event.preventDefault();
        root.classList.add('is-tilting');
        setTilt(keyRx, keyRy);
      });
    }
  });
})();
