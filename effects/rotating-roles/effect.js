(function () {
  'use strict';

  var roots = Array.prototype.slice.call(document.querySelectorAll('[data-fx-rr]'));
  var motionQuery = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
  var reduce = motionQuery && motionQuery.matches;

  roots.forEach(function (root) {
    var list = root.querySelector('[data-rr-list]');
    if (!list || reduce) return;

    var items = Array.prototype.slice.call(list.children);
    if (items.length < 2) return;

    var originalCount = items.length;
    var clone = items[0].cloneNode(true);
    clone.setAttribute('aria-hidden', 'true');
    list.appendChild(clone);

    var index = 0;
    var paused = false;
    var timer = null;

    root.addEventListener('pointerenter', function () { paused = true; });
    root.addEventListener('pointerleave', function () { paused = false; });

    function roll() {
      if (paused || document.hidden) return;
      var itemHeight = list.children[0].offsetHeight;
      if (!itemHeight) return;
      index += 1;
      list.style.transition = 'transform 0.56s cubic-bezier(0.2, 0.8, 0.2, 1)';
      list.style.transform = 'translateY(' + (-index * itemHeight).toFixed(2) + 'px)';

      window.setTimeout(function () {
        if (index >= originalCount) {
          index = 0;
          list.style.transition = 'none';
          list.style.transform = 'translateY(0)';
          void list.offsetHeight;
        }
      }, 590);
    }

    timer = window.setInterval(roll, 2300);
    window.addEventListener('resize', function () {
      if (index === 0) return;
      var itemHeight = list.children[0].offsetHeight;
      list.style.transition = 'none';
      list.style.transform = 'translateY(' + (-index * itemHeight).toFixed(2) + 'px)';
    });
  });
})();
