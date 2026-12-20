(function () {
  'use strict';

  var roots = Array.prototype.slice.call(document.querySelectorAll('[data-fx-scr]'));
  var motionQuery = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
  var glyphs = 'ABCDEFGHJKLMNPQRSTUVWXYZ0123456789#%&@?/+=';

  roots.forEach(function (root) {
    var title = root.querySelector('[data-scr-title]');
    var button = root.querySelector('[data-scr-run]');
    if (!title) return;

    var target = (title.getAttribute('aria-label') || title.textContent || '').trim();
    if (!target) return;
    var accentFrom = target.toLowerCase().indexOf('decoded');
    if (accentFrom < 0) accentFrom = target.length;

    title.textContent = '';
    title.setAttribute('aria-label', target);
    var items = [];

    var word = null;
    Array.from(target).forEach(function (char, index) {
      if (char === ' ') {
        word = null;
        title.appendChild(document.createTextNode(' '));
        return;
      }
      if (!word) {
        word = document.createElement('span');
        word.className = 'fx-scr__word';
        title.appendChild(word);
      }
      var span = document.createElement('span');
      span.className = 'fx-scr__char' + (index >= accentFrom ? ' fx-scr__char--accent' : '');
      span.setAttribute('aria-hidden', 'true');
      span.textContent = char;
      word.appendChild(span);
      items.push({ el: span, char: char, index: index });
    });

    function lockAll() {
      items.forEach(function (item) {
        if (item.space) return;
        item.el.textContent = item.char;
        item.el.classList.add('is-locked');
      });
    }

    if (motionQuery && motionQuery.matches) {
      lockAll();
      return;
    }

    var running = false;
    var rafId = 0;
    var duration = 1250;

    function run() {
      if (running) return;
      running = true;
      items.forEach(function (item) {
        if (item.space) return;
        item.el.classList.remove('is-locked');
      });
      var start = performance.now();
      var visible = items.filter(function (item) { return !item.space; });
      var step = duration / Math.max(1, visible.length + 3);

      function frame(now) {
        var elapsed = now - start;
        var frameStep = Math.floor(elapsed / 55);
        visible.forEach(function (item, i) {
          if (elapsed >= i * step + step * 0.6) {
            item.el.textContent = item.char;
            item.el.classList.add('is-locked');
          } else {
            var seed = (item.index + 1) * 17 + frameStep * 13;
            item.el.textContent = glyphs[(seed * 7 + i * 3) % glyphs.length];
          }
        });
        if (elapsed < duration + step) {
          rafId = window.requestAnimationFrame(frame);
        } else {
          running = false;
          lockAll();
        }
      }
      rafId = window.requestAnimationFrame(frame);
    }

    if (button) button.addEventListener('click', run);
    title.addEventListener('pointerenter', run);

    if ('IntersectionObserver' in window) {
      var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            run();
            observer.disconnect();
          }
        });
      }, { threshold: 0.4 });
      observer.observe(root);
    } else {
      run();
    }
  });
})();
