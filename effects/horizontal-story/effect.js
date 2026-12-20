(function () {
  'use strict';

  var roots = Array.prototype.slice.call(document.querySelectorAll('[data-fx-hst]'));
  var motionQuery = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
  if (motionQuery && motionQuery.matches) return;

  roots.forEach(function (root) {
    var viewport = root.querySelector('.fx-hst__viewport');
    var track = root.querySelector('[data-hst-track]');
    var count = root.querySelector('[data-hst-count]');
    var bar = root.querySelector('[data-hst-bar]');
    if (!viewport || !track) return;

    var ticking = false;

    function update() {
      ticking = false;
      var maxScroll = Math.max(1, root.offsetHeight - window.innerHeight);
      var rect = root.getBoundingClientRect();
      var progress = Math.min(1, Math.max(0, -rect.top / maxScroll));
      var distance = Math.max(0, track.scrollWidth - viewport.clientWidth);
      track.style.transform = 'translate3d(' + (-distance * progress).toFixed(2) + 'px, 0, 0)';
      if (bar) bar.style.transform = 'scaleX(' + progress.toFixed(3) + ')';
      if (count) {
        var panel = Math.min(2, Math.floor(progress * 3 + 0.0001));
        if (progress > 0.985) panel = 2;
        count.textContent = String(panel + 1).padStart(2, '0');
      }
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
