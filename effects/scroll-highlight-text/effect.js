(function () {
  'use strict';

  var roots = Array.prototype.slice.call(document.querySelectorAll('[data-fx-sht]'));
  var motionQuery = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;

  roots.forEach(function (root) {
    var text = root.querySelector('[data-sht-text]');
    var bar = root.querySelector('[data-sht-bar]');
    var pct = root.querySelector('[data-sht-pct]');
    if (!text) return;

    var raw = (text.textContent || '').trim();
    var words = raw.split(/\s+/);
    var accentFrom = Math.max(0, words.length - 6);
    text.setAttribute('aria-label', raw);
    text.textContent = '';

    var spans = words.map(function (word, index) {
      var span = document.createElement('span');
      span.className = 'fx-sht__word' + (index >= accentFrom ? ' fx-sht__word--accent' : '');
      span.setAttribute('aria-hidden', 'true');
      span.textContent = word;
      text.appendChild(span);
      if (index < words.length - 1) text.appendChild(document.createTextNode(' '));
      return span;
    });

    function showAll() {
      spans.forEach(function (span) { span.classList.add('is-on'); });
      if (bar) bar.style.transform = 'scaleX(1)';
      if (pct) pct.textContent = '100%';
    }

    if (motionQuery && motionQuery.matches) {
      showAll();
      return;
    }

    var ticking = false;

    function update() {
      ticking = false;
      var max = Math.max(1, root.offsetHeight - window.innerHeight);
      var rect = root.getBoundingClientRect();
      var progress = Math.min(1, Math.max(0, -rect.top / max));
      var active = Math.round(progress * spans.length);
      spans.forEach(function (span, index) {
        span.classList.toggle('is-on', index < active);
      });
      if (bar) bar.style.transform = 'scaleX(' + progress.toFixed(3) + ')';
      if (pct) pct.textContent = String(Math.round(progress * 100)).padStart(2, '0') + '%';
    }

    function requestUpdate() {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(update);
    }

    window.addEventListener('scroll', requestUpdate, { passive: true });
    window.addEventListener('resize', requestUpdate);
    update();
  });
})();
