(function () {
  'use strict';

  var roots = Array.prototype.slice.call(document.querySelectorAll('[data-fx-shp]'));

  roots.forEach(function (root) {
    var panels = Array.prototype.slice.call(root.querySelectorAll('.fx-shp__panel'));
    panels.forEach(function (panel, index) {
      function toggle(event) {
        if (event.type === 'keydown' && event.key !== 'Enter' && event.key !== ' ') return;
        if (event.type === 'keydown') event.preventDefault();
        var wasOpen = panel.classList.contains('is-open');
        panels.forEach(function (item) { item.classList.remove('is-open'); });
        if (!wasOpen) panel.classList.add('is-open');
        if (event.type === 'keydown') panel.focus();
      }
      panel.addEventListener('click', toggle);
      panel.addEventListener('keydown', toggle);
    });
  });
})();
